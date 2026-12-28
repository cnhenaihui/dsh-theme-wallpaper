// 切主题的性能契约：钉住「一次点击只重装两层、只通知一次」。
//
// 背景：用户反馈壁纸存在时切主题会卡住。实测主题渲染本身只要 3~7ms（见
// docs/_perf_theme.mjs），所以卡不在算色，而在层的重装方式：
//   · 旧实现每次切主题都先撤层再装层 —— 撤的那一瞬间底色令牌失效，
//     引用它的整棵子树先重算一次样式，写回再算一次；
//   · 宿主每次 overrideTokens（含撤销）都会 publish() 并发 theme/change，
//     监听器又把设置页整体重渲染一遍 —— 一次点击算下来是 4 次 publish
//     加 5 次 62 个芯片的全量渲染。
//
// 这个脚本把新契约固定下来，防止以后有人「顺手加个 dispose 更干净」把它改回去。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlugin, tick } from './_harness.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CLIENT = path.resolve(HERE, '../client.js');

let pass = 0;
let fail = 0;
const failures = [];

function ok(name, condition, detail) {
  if (condition) { pass += 1; return true; }
  fail += 1;
  failures.push(name + (detail ? ' — ' + detail : ''));
  return false;
}

const eq = (name, actual, expected) =>
  ok(name, actual === expected, '实际 ' + JSON.stringify(actual) + '，期望 ' + JSON.stringify(expected));

const BG_RECORDS = [{
  id: 'p1',
  name: 'a.png',
  blob: new Blob([new Uint8Array([1, 2, 3])], { type: 'image/png' }),
  thumb: null,
  width: 800,
  height: 600,
  addedAt: 1,
}];

const HOST_COMPUTED = {
  '--dsw-alias-bg-base': '#ffffff',
  '--dsw-specific-sidebar-fill': '#f5f5f7',
  '--dsw-alias-bg-layer-1': '#ffffff',
  '--dsw-alias-bg-layer-2': '#fafafa',
  '--dsw-alias-bg-layer-3': '#f0f0f2',
  '--dsw-alias-bg-overlay': 'rgba(0,0,0,.45)',
  '--dsw-specific-sidebar-fill-text': '#1d1d1f',
};

function findChip(page, id, h) {
  let found = null;
  h.walk(page, (node) => {
    if (node.type === 'button' && node.props && node.props.title
      && typeof node.props.title === 'string'
      && node.props.title.indexOf('（当前使用）') < 0
      && node.props.onClick) {
      // 用色点名字对不上 id，改从 renderSettingsPage 的闭包里拿不到 id，
      // 所以按顺序取：调用方给索引。
      void id;
    }
    if (node.type === 'button' && node.props && node.props.role === 'radio') {
      if (!found) found = [];
      found.push(node);
    }
  });
  return found;
}

console.log('切主题性能契约\n');

// ——————————————————————————————————————————————
// 1. 一次点击装几次层
// ——————————————————————————————————————————————
{
  const h = loadPlugin({
    bgRecords: BG_RECORDS,
    computed: HOST_COMPUTED,
    storageSeed: {
      'dsh-ios-theme:v1': JSON.stringify({
        v: 2, theme: 'lucent-orng', bgIgnoreTheme: false, bg: { enabled: true },
      }),
    },
  });
  await tick(80);

  const before = h.calls.overrideTokens.length;
  ok('P0 启动后两层已注册', before >= 2, before + ' 次');

  const page = h.renderSettingsPage({ expanded: true });
  const chips = findChip(page, null, h);
  // 下限而不是定值：主题库会调整（2.3.0 从 62 套精选到 24 套）。
  // 这里要确认的是「设置页真的渲染出了主题列表」，不是具体几套。
  ok('P1 设置页渲染出主题芯片', Array.isArray(chips) && chips.length >= 15,
    chips ? chips.length + ' 个' : '未渲染');

  // 挑一个不是当前主题的芯片（当前是 lucent-orng，第一个基本不是它）
  const target = chips && chips.find((c) => c.props.title.indexOf('（当前使用）') < 0);
  ok('P2 找到可点击的目标芯片', !!target, target ? target.props.title : '无');

  if (target) {
    const beforeClick = h.calls.overrideTokens.length;
    const beforeDisposed = h.calls.overrideDisposed.length;
    target.props.onClick();
    const delta = h.calls.overrideTokens.length - beforeClick;
    const disposed = h.calls.overrideDisposed.length - beforeDisposed;

    // 关键契约：壁纸层 + 主题层，各一次。超过 2 说明又出现了「先撤再装」。
    eq('P3 一次点击只重装两层（不撤层再加）', delta, 2);

    // 撤销会在宿主里多触发一次 publish + theme/change（又是一轮全页重算）。
    // 这是「卡」的真正来源，必须为 0。
    eq('P3b 切主题过程中一次都不撤销层', disposed, 0,
      h.calls.overrideDisposed.slice(beforeDisposed).map((x) => x.source).join(','));

    // 撤层会多发一次 publish。这里用「层没有被清空过」间接确认：
    // 每次 overrideTokens 之后应立刻有新的同 source 层，而不是先 delete 再 set。
    const lastTheme = h.calls.overrideTokens[h.calls.overrideTokens.length - 1];
    const lastBg = h.calls.overrideTokens[h.calls.overrideTokens.length - 2];
    ok('P4 主题层后装（seq 更大，压过壁纸层）',
      lastTheme.source === 'dsh-theme-wallpaper:theme'
      && lastBg.source === 'dsh-theme-wallpaper:bg'
      && lastTheme.seq > lastBg.seq,
      '顺序 ' + lastBg.source + '(' + lastBg.seq + ') → '
      + lastTheme.source + '(' + lastTheme.seq + ')');

    // 切主题期间壁纸层的 raw 变量不能被移除：移除会让 color-mix 立刻失效
    const rawAfter = (h.dom.body.style.getPropertyValue('--ios-bg-base-raw') || '').trim();
    ok('P5 切主题后壁纸底色 raw 仍在', !!rawAfter, rawAfter || '（空）');

    const surfaceOn = h.dom.html.dataset.iosBgSurface;
    // 透出开关跟着主题类型走：
    //  · 委托画布主题（透光橙）：开关保持 'on'，壁纸透出；
    //  · 实色主题（青瓷 / 黛蓝 / 玄墨 / 其它内置与 IP）：实色画布应盖住壁纸，开关关闭。
    // 旧实现无条件挂 'on'（带 !important 的 CSS 规则压过主题的实色画布），
    // 会导致侧栏被半透明化、浅色壁纸透进侧栏，浅字压浅底糊成一片 —— 这里钉住修复。
    const targetIsDelegated = /透光橙/.test(String(target.props.title));
    if (targetIsDelegated) eq('P6 透光橙：透出开关仍然开着', surfaceOn, 'on');
    else eq('P6 实色主题：透出开关关闭（壁纸被主题画布盖住）', surfaceOn, undefined);

    const bgLayer = h.layers.get('dsh-theme-wallpaper:bg');
    ok('P7 壁纸层没有被撤掉重建（仍在 layers 里）', !!bgLayer);
    ok('P8 壁纸层仍只覆盖两个令牌',
      bgLayer && Object.keys(bgLayer).sort().join(',')
        === '--dsw-alias-bg-base,--dsw-specific-sidebar-fill',
      bgLayer ? Object.keys(bgLayer).join(',') : '无');
  }
}

// ——————————————————————————————————————————————
// 2. 连点 5 套主题，累计装层次数
// ——————————————————————————————————————————————
{
  const h = loadPlugin({
    bgRecords: BG_RECORDS,
    computed: HOST_COMPUTED,
    storageSeed: {
      'dsh-ios-theme:v1': JSON.stringify({
        v: 2, theme: 'lucent-orng', bgIgnoreTheme: false, bg: { enabled: true },
      }),
    },
  });
  await tick(80);

  const page = h.renderSettingsPage({ expanded: true });
  const chips = findChip(page, null, h);
  // 取前 5 个不是当前主题的
  const picks = [];
  for (const c of chips || []) {
    if (c.props.title.indexOf('（当前使用）') >= 0) continue;
    picks.push(c);
    if (picks.length >= 5) break;
  }
  ok('P9 能凑出 5 个候选主题', picks.length === 5, picks.length + ' 个');

  const before = h.calls.overrideTokens.length;
  for (const c of picks) {
    const page2 = h.renderSettingsPage({ expanded: true });
    const fresh = findChip(page2, null, h);
    const same = fresh && fresh.find((x) => x.props.title === c.props.title);
    if (same) same.props.onClick();
  }
  const delta = h.calls.overrideTokens.length - before;
  eq('P10 连点 5 次 = 10 次装层（每次 2 次，无额外撤销）', delta, 10);
}

// ——————————————————————————————————————————————
// 3. 切到「跟随系统」必须真的撤掉主题令牌
// ——————————————————————————————————————————————
{
  const h = loadPlugin({
    bgRecords: BG_RECORDS,
    computed: HOST_COMPUTED,
    storageSeed: {
      'dsh-ios-theme:v1': JSON.stringify({
        v: 2, theme: 'gruvbox', bgIgnoreTheme: false, bg: { enabled: true },
      }),
    },
  });
  await tick(80);

  const beforeLayers = h.layers.size;
  ok('P11 启动后有主题层与壁纸层', beforeLayers === 2, beforeLayers + ' 层');

  // 'system' 的 css 与 tokens 都是空的，只能靠撤销回到宿主外观
  const page = h.renderSettingsPage({ expanded: true });
  let systemChip = null;
  h.walk(page, (node) => {
    if (node.type === 'button' && node.props && node.props.role === 'radio'
      && node.props.title && node.props.title.indexOf('跟随系统') >= 0) {
      systemChip = node;
    }
  });
  ok('P12 找得到「跟随系统」芯片', !!systemChip,
    systemChip ? systemChip.props.title : '未找到');

  if (systemChip) {
    systemChip.props.onClick();
    ok('P13 切到 system 后主题层被撤掉（不能留着上一套配色）',
      !h.layers.has('dsh-theme-wallpaper:theme'));
    ok('P14 壁纸层仍然在（壁纸不随主题走）',
      h.layers.has('dsh-theme-wallpaper:bg'));
  }
}

// ——————————————————————————————————————————————
// 4. 关掉壁纸时必须真的撤层
// ——————————————————————————————————————————————
{
  const h = loadPlugin({
    bgRecords: BG_RECORDS,
    computed: HOST_COMPUTED,
    storageSeed: {
      'dsh-ios-theme:v1': JSON.stringify({
        v: 2, theme: 'gruvbox', bgIgnoreTheme: false, bg: { enabled: false },
      }),
    },
  });
  await tick(80);
  ok('P15 壁纸关闭时不起壁纸层', !h.layers.has('dsh-theme-wallpaper:bg'));
  ok('P16 壁纸关闭时主题层照常', h.layers.has('dsh-theme-wallpaper:theme'));
  eq('P17 壁纸关闭时不挂透出开关', h.dom.html.dataset.iosBgSurface, undefined);
}

console.log('');
if (fail === 0) {
  console.log('  全部通过（通过 ' + pass + ' / ' + pass + '）');
} else {
  console.log('  通过 ' + pass + ' / ' + (pass + fail) + '，失败 ' + fail + ' 条：');
  for (const f of failures) console.log('   ✗ ' + f);
  process.exitCode = 1;
}
