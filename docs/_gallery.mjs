// 主题画廊：把当前保留的每一套主题渲染成一张「真实界面小样」，供人眼判断
// 美观性与个性差异。不臆造配色，所有色值都来自 docs/src/02-theme-data.js。
//
// 用法：node docs/_gallery.mjs
// 产物：docs/theme-gallery.html（直接在浏览器里打开）

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(HERE, 'src', '02-theme-data.js');
const OUT = path.join(HERE, 'theme-gallery.html');

// —— 读数据 ——
const src = fs.readFileSync(SRC, 'utf8');
const start = src.indexOf('// 主题数据（');
if (start < 0) { console.error('切不出主题数据段'); process.exit(1); }
const body = src.slice(start);
const names = [...body.matchAll(/^\s*const ([A-Za-z_$][\w$]*) = /gm)].map((m) => m[1]);
const data = new Function(body + '\nreturn {' + names.join(',') + '};')();
const { THEMES, IP_PRESETS, THEME_ZH } = data;

// —— 取色（内置的角色值是 defs 键名或 hex，也可能是 {dark, light}）——
function pick(v, role, mode) {
  const r = v.theme[role];
  if (!r) return '';
  const val = typeof r === 'string' ? r : r[mode];
  if (typeof val !== 'string') return '';
  if (!val.startsWith('#') && v.defs && typeof v.defs[val] === 'string') return v.defs[val];
  return val;
}

function rgb(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function luminance({ r, g, b }) {
  const f = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(a, b) {
  const ra = rgb(a); const rb = rgb(b);
  if (!ra || !rb) return null;
  const l1 = luminance(ra); const l2 = luminance(rb);
  const hi = Math.max(l1, l2); const lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

// —— 收集 ——
const cards = [];
for (const key of Object.keys(THEMES)) {
  const v = THEMES[key];
  const c = {
    id: key,
    zh: THEME_ZH[key] || key,
    kind: '内置',
    transparent: false,
  };
  const bg = pick(v, 'background', 'dark');
  if (!bg.startsWith('#') || /transparent/i.test(bg)) {
    c.transparent = true;
    c.bg = '#141416';
    c.panel = '#1c1c1f';
    c.text = pick(v, 'text', 'dark') || '#f2f2f4';
    c.muted = pick(v, 'textMuted', 'dark') || '#a0a0a8';
    c.primary = pick(v, 'primary', 'dark') || '#F07B54';
    c.accent = pick(v, 'accent', 'dark') || '#FFF7F1';
  } else {
    c.bg = bg;
    c.panel = pick(v, 'backgroundPanel', 'dark') || bg;
    c.text = pick(v, 'text', 'dark');
    c.muted = pick(v, 'textMuted', 'dark');
    c.primary = pick(v, 'primary', 'dark');
    c.accent = pick(v, 'accent', 'dark');
  }
  cards.push(c);
}

for (const key of Object.keys(IP_PRESETS)) {
  const v = IP_PRESETS[key];
  const col = v.colors;
  cards.push({
    id: v.id,
    zh: v.name || v.id,
    kind: v.appearance === 'light' ? 'IP · 浅色' : 'IP · 深色',
    transparent: false,
    bg: col.background || '#111',
    panel: col.backgroundPanel || col.background || '#111',
    text: col.text || '#fff',
    muted: col.textMuted || col.text || '#aaa',
    primary: col.primary || col.accent || '#888',
    accent: col.accent || col.primary || '#888',
  });
}

// —— 渲染 ——
const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function card(c) {
  const bodyC = contrast(c.text, c.bg);
  const muteC = contrast(c.muted, c.bg);
  const primC = contrast(c.primary, c.bg);
  const fmt = (n) => (n === null ? '—' : n.toFixed(1));

  // 主色作为按钮底色时，用黑白里更清楚的那个当字色
  const onPrimary = contrast(c.primary, '#ffffff') >= contrast(c.primary, '#111111') ? '#ffffff' : '#111111';

  return `
  <figure class="card" style="--bg:${esc(c.bg)};--panel:${esc(c.panel)};--text:${esc(c.text)};--muted:${esc(c.muted)};--primary:${esc(c.primary)};--accent:${esc(c.accent)};--on-primary:${onPrimary}">
    <div class="swatch">
      <i style="background:var(--bg)" title="底色 ${esc(c.bg)}"></i>
      <i style="background:var(--panel)" title="面板 ${esc(c.panel)}"></i>
      <i style="background:var(--primary)" title="主色 ${esc(c.primary)}"></i>
      <i style="background:var(--accent)" title="强调 ${esc(c.accent)}"></i>
    </div>
    <div class="stage">
      <div class="chrome"><span></span><span></span><span></span></div>
      <div class="screen">
        <p class="h">设置</p>
        <p class="t">外观与壁纸${c.transparent ? ' · 透光' : ''}</p>
        <p class="m">跟随系统 · 上次同步于 2 分钟前</p>
        <div class="row">
          <span class="btn">保存</span>
          <span class="ghost">取消</span>
        </div>
        <pre class="code">const theme = '${esc(c.id)}';</pre>
      </div>
    </div>
    <figcaption>
      <b>${esc(c.zh)}</b>
      <span class="kind">${esc(c.kind)}</span>
      <span class="nums">正文 ${fmt(bodyC)} · 次要 ${fmt(muteC)} · 主色 ${fmt(primC)}</span>
    </figcaption>
  </figure>`;
}

const deep = cards.filter((c) => !c.kind.includes('浅色'));
const light = cards.filter((c) => c.kind.includes('浅色'));

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>主题画廊 · ${cards.length} 套</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 40px 32px 64px;
    background: #08080a; color: #e8e8ec;
    font: 14px/1.6 -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  }
  header { max-width: 1280px; margin: 0 auto 32px; }
  h1 { margin: 0 0 6px; font-size: 22px; font-weight: 600; letter-spacing: .01em; }
  header p { margin: 0; color: #8a8a93; font-size: 13px; }
  h2 {
    max-width: 1280px; margin: 40px auto 16px; font-size: 13px; font-weight: 600;
    color: #8a8a93; letter-spacing: .08em; text-transform: uppercase;
  }
  .grid {
    max-width: 1280px; margin: 0 auto;
    display: grid; gap: 20px;
    grid-template-columns: repeat(auto-fill, minmax(272px, 1fr));
  }
  .card {
    margin: 0; border-radius: 12px; overflow: hidden;
    background: #101013; border: 1px solid #1e1e23;
    transition: border-color .18s ease, transform .18s ease;
  }
  .card:hover { border-color: #2f2f38; transform: translateY(-2px); }
  .swatch { display: grid; grid-template-columns: repeat(4, 1fr); height: 7px; }
  .swatch i { display: block; }
  .stage { padding: 14px 14px 0; }
  .chrome { display: flex; gap: 5px; padding: 9px 11px; background: var(--panel); border-radius: 9px 9px 0 0; }
  .chrome span { width: 7px; height: 7px; border-radius: 50%; background: var(--muted); opacity: .45; }
  .screen {
    background: var(--bg); padding: 15px 15px 17px;
    border-radius: 0 0 9px 9px; min-height: 156px;
  }
  .screen p { margin: 0; }
  .h { color: var(--text); font-size: 14px; font-weight: 600; letter-spacing: .01em; }
  .t { color: var(--text); font-size: 12px; margin-top: 3px !important; opacity: .92; }
  .m { color: var(--muted); font-size: 11px; margin-top: 7px !important; }
  .row { display: flex; gap: 7px; margin-top: 12px; align-items: center; }
  .btn {
    background: var(--primary); color: var(--on-primary);
    font-size: 11px; font-weight: 600; padding: 4px 11px; border-radius: 6px;
  }
  .ghost { color: var(--muted); font-size: 11px; }
  .code {
    margin: 11px 0 0; padding: 7px 9px; border-radius: 6px;
    background: var(--panel); color: var(--primary);
    font: 10.5px/1.5 ui-monospace, "Cascadia Code", Consolas, monospace;
    overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
  }
  figcaption { padding: 11px 14px 13px; display: flex; flex-wrap: wrap; gap: 6px; align-items: baseline; }
  figcaption b { font-size: 13px; font-weight: 600; color: #e8e8ec; }
  .kind { font-size: 10.5px; color: #6d6d78; padding: 1px 6px; border: 1px solid #26262d; border-radius: 3px; }
  .nums {
    flex-basis: 100%; font-size: 10.5px; color: #5f5f6a;
    font-family: ui-monospace, Consolas, monospace;
  }
  footer { max-width: 1280px; margin: 48px auto 0; color: #55555f; font-size: 12px; }
</style>
</head>
<body>
<header>
  <h1>主题画廊</h1>
  <p>${cards.length} 套 · 内置 ${Object.keys(THEMES).length} 套 + IP ${Object.keys(IP_PRESETS).length} 套。色值取自主题数据本身，卡片是模拟界面，不是截图。底部数字是正文/次要/主色相对底色的对比度（WCAG，正文 4.5 起步，7 以上算舒适）。内置主题同时带浅色变体（跟随系统明暗切换），这里展示的是深色主视觉；IP 主题按自身明暗归类。透光橙的底色由宿主画布决定，卡片用中性底占位。</p>
</header>
<h2>深色与特殊</h2>
<div class="grid">${deep.map(card).join('')}
</div>
<h2>浅色</h2>
<div class="grid">${light.map(card).join('')}
</div>
<footer>生成命令：node docs/_gallery.mjs —— 数据源 docs/src/02-theme-data.js</footer>
</body>
</html>
`;

fs.writeFileSync(OUT, html, 'utf8');
console.log('已生成 ' + path.relative(process.cwd(), OUT) + '（' + cards.length + ' 套：深色 ' + deep.length + ' / 浅色 ' + light.length + '）');
