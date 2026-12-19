// 主题库剪裁：从 62 套收到精选集，并且真的把数据删掉（不是 UI 层遮挡）。
//
// 为什么真删：client.js 里这一半的体积就是配色数据。只隐藏不删，用户看到的
// 是「少了」，插件背着的是「还是 62 套」—— 下次有人再问为什么不精简，就得
// 重新翻一遍。真删之后体量和界面一致。
//
// 源文件备份在 docs/_backup/02-theme-data.full.js，想加回来：改下面的白名单，
// 从备份重新生成即可。脚本永远从备份读，不从已剪裁的文件读 —— 否则跑两次
// 就把删掉的主题真的弄丢了。
//
// 用法：node docs/_prune_themes.mjs [--dry]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(HERE, 'src/02-theme-data.js');
const BACKUP_DIR = path.resolve(HERE, '_backup');
const BACKUP = path.join(BACKUP_DIR, '02-theme-data.full.js');

// 内置：按「色相 × 明暗 × 气质」留唯一代表。
//
// 两轮筛：第一轮按 ΔE<12 的簇每簇留一个（62 → 24）；第二轮对留下的 24 套
// 重跑两两距离，把「留下来的之间又撞了」的再收一次（24 → 22）。
// 第二轮删的两套都有硬数据：
//   catppuccin ↔ tokyonight ΔE 5.9（底色 #1e1e2e vs #1a1b26，主色都是蓝）
//   flexoki    ↔ orng      ΔE 6.2（都是近黑 + 橙）
// 柔和调由 kanagawa 的樱粉承担，暖橙由 orng 承担，功能与气质都没丢。
const KEEP_BUILTIN = [
  'lucent-orng',   // 透光橙 —— 画布交给宿主，壁纸从主题里透出来。用户指定不动。
  'tokyonight',    // 深蓝 + 亮蓝。冷调深色里最"有精神"的一套，也是这一族的代表。
  'dracula',       // 紫。性格强，认得出。
  'kanagawa',      // 墨蓝 + 樱粉。唯一有东方水墨气的配色，柔和调归它。
  'github',        // 中性专业。浅色版质量最好（正文 14.7:1）。
  'nord',          // 冷灰蓝极简，最"素"的一套。
  'gruvbox',       // 暖褐灰复古终端。
  'orng',          // 近黑 + 橙。透光橙的不透明搭档，关掉壁纸时用。
  'amoled',        // OLED 纯黑，深黑党刚需。
  'matrix',        // 黑客绿。标志性，不可能和别的混。
  'everforest',    // 低饱和森林绿，唯一适合长读的绿。
  'rosepine',      // 柔和青 + 玫瑰粉，气质最"软"。
];

// IP 预置：按「角色识别度 × 色相覆盖」，深浅各留能一眼认出的。
const KEEP_IP = [
  'cyberpunk-2077', // 黄黑，辨识度天花板
  'harry-potter',   // 深蓝 + 金
  'evangelion',     // 深紫 + 亮绿，EVA 气质
  'marvel',         // 近黑 + 正红
  'transformers',   // 深蓝 + 红金（和 marvel 底色不同）
  'hello-kitty',    // 白 + 粉红，浅色里最抓眼
  'mario',          // 浅蓝白 + 任天堂红
  'doraemon',       // 晴空蓝
  'genshin',        // 米金
  'zelda',          // 米青绿
];

const dry = process.argv.includes('--dry');

// —— 备份（只做一次，之后永远从它读）——
if (!fs.existsSync(BACKUP)) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  fs.copyFileSync(SRC, BACKUP);
  console.log('已备份原始数据 → ' + path.relative(process.cwd(), BACKUP));
}
const source = fs.readFileSync(BACKUP, 'utf8');

// —— 工具：从 '{' 找到配对的 '}'，正确跳过字符串 ——
function matchBrace(src, openIdx) {
  let depth = 0;
  let i = openIdx;
  let inStr = false;
  let quote = '';
  for (; i < src.length; i += 1) {
    const ch = src[i];
    if (inStr) {
      if (ch === '\\') { i += 1; continue; }
      if (ch === quote) inStr = false;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { inStr = true; quote = ch; continue; }
    if (ch === '/' && src[i + 1] === '/') {
      const nl = src.indexOf('\n', i);
      i = nl < 0 ? src.length : nl;
      continue;
    }
    if (ch === '{' || ch === '[' || ch === '(') depth += 1;
    else if (ch === '}' || ch === ']' || ch === ')') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

// —— 解析两个注册表：key → 变量名 ——
function parseRegistry(src, varName) {
  const decl = src.indexOf('const ' + varName + ' = {');
  if (decl < 0) throw new Error('找不到 ' + varName);
  const open = src.indexOf('{', decl);
  const close = matchBrace(src, open);
  const inner = src.slice(open + 1, close);
  const map = new Map();
  for (const m of inner.matchAll(/["']([^"']+)["']\s*:\s*([A-Za-z_$][\w$]*)/g)) {
    map.set(m[1], m[2]);
  }
  return { map, start: decl, open, close };
}

const themes = parseRegistry(source, 'THEMES');
const presets = parseRegistry(source, 'IP_PRESETS');

console.log('原始：内置 ' + themes.map.size + ' 套，IP ' + presets.map.size + ' 套');

// 白名单校验
for (const k of KEEP_BUILTIN) {
  if (!themes.map.has(k)) throw new Error('内置白名单里有不存在的 key: ' + k);
}
for (const k of KEEP_IP) {
  if (!presets.map.has(k)) throw new Error('IP 白名单里有不存在的 key: ' + k);
}

const dropBuiltinKeys = [...themes.map.keys()].filter((k) => !KEEP_BUILTIN.includes(k));
const dropIpKeys = [...presets.map.keys()].filter((k) => !KEEP_IP.includes(k));
const dropVars = new Set([
  ...dropBuiltinKeys.map((k) => themes.map.get(k)),
  ...dropIpKeys.map((k) => presets.map.get(k)),
]);

console.log('将删：内置 ' + dropBuiltinKeys.length + ' 套，IP ' + dropIpKeys.length + ' 套，共 '
  + dropVars.size + ' 个数据块');

// —— 定位每个要删的变量声明块 ——
const ranges = [];
for (const v of dropVars) {
  const re = new RegExp('^[ \\t]*const ' + v + ' = ', 'm');
  const m = re.exec(source);
  if (!m) { console.log('  ！找不到声明 ' + v + '，跳过'); continue; }
  const openBrace = source.indexOf('{', m.index);
  const closeBrace = matchBrace(source, openBrace);
  if (closeBrace < 0) { console.log('  ！括号不配对 ' + v + '，跳过'); continue; }
  // 吃掉结尾的分号与换行
  let end = closeBrace + 1;
  if (source[end] === ';') end += 1;
  while (source[end] === '\r' || source[end] === '\n') {
    if (source[end] === '\r') end += 1;
    if (source[end] === '\n') { end += 1; break; }
  }
  ranges.push({ name: v, start: m.index, end });
}

// 从后往前删，避免索引漂移
ranges.sort((a, b) => b.start - a.start);
let out = source;
for (const r of ranges) out = out.slice(0, r.start) + out.slice(r.end);

// —— 重写两个注册表 ——
function rebuildRegistry(src, varName, map, keepKeys, comment) {
  const decl = src.indexOf('const ' + varName + ' = {');
  if (decl < 0) throw new Error('重写时找不到 ' + varName);
  const open = src.indexOf('{', decl);
  const close = matchBrace(src, open);
  const body = keepKeys
    .filter((k) => map.has(k))
    .map((k) => '      "' + k + '": ' + map.get(k) + ',')
    .join('\n');
  const replacement = 'const ' + varName + ' = {\n' + body + '\n    };';
  return src.slice(0, decl) + replacement + src.slice(close + 1);
}

out = rebuildRegistry(out, 'THEMES', themes.map, KEEP_BUILTIN);
out = rebuildRegistry(out, 'IP_PRESETS', presets.map, KEEP_IP);

// —— 名字表也要跟着瘦身 ——
// THEME_ZH / THEME_EN 是给人看的中文名 / 英文名表，键是内置主题 id（外加 system）。
// 数据段删了 23 套，名字表还留着这些键就是死数据：读的人会以为主题还在。
// 保留集是「内置白名单 + system」，IP 主题本来就不在这两张表里。
const keepNames = new Set(KEEP_BUILTIN.concat(['system']));
function pruneNameTable(src, varName) {
  const decl = src.indexOf('const ' + varName + ' = {');
  if (decl < 0) throw new Error('剪名字表时找不到 ' + varName);
  const open = src.indexOf('{', decl);
  const close = matchBrace(src, open);
  let body = src.slice(open + 1, close);
  const before = body.length;
  // 条目形如  key: "名字",  或  "带-连字符的 key": "名字",  值里不含逗号
  body = body.replace(/(?:"([\w-]+)"|([A-Za-z_$][\w$]*))\s*:\s*"[^"]*"\s*,?/g, (m, quoted, plain) => {
    return keepNames.has(quoted || plain) ? m : '';
  });
  // 删完会留下连续空白和被抽空的行，收拾成一行一条
  body = body
    .split('\n')
    .map((line) => line.replace(/[ \t]{2,}/g, ' ').replace(/^ +| +$/g, ''))
    .filter((line) => line.length > 0)
    .join('\n    ');
  // 尾逗号统一补上，避免最后一条被删后留下悬空逗号
  body = body.replace(/,+$/, '') + ',';
  return src.slice(0, open + 1) + '\n    ' + body + '\n  ' + src.slice(close);
}
out = pruneNameTable(out, 'THEME_ZH');
out = pruneNameTable(out, 'THEME_EN');

// —— 注释里的数量也要跟着改，否则下次读的人被误导 ——
out = out.replace('// 主题数据（62 套，由 docs/_extract_themes.mjs 从 dsh-opencode-palette 2.1.12 提取）',
  '// 主题数据（' + (KEEP_BUILTIN.length + KEEP_IP.length) + ' 套，由 docs/_prune_themes.mjs 从 62 套里精选）');
out = out.replace('// 37 套内置主题：{ defs: {色名→hex}, theme: {角色→{dark,light}} }',
  '// ' + KEEP_BUILTIN.length + ' 套内置主题：{ defs: {色名→hex}, theme: {角色→{dark,light}} }');
out = out.replace('// 25 套 IP 预置：{ appearance, basePreset, colors:{37槽}, id, name, schema, updatedAt }',
  '// ' + KEEP_IP.length + ' 套 IP 预置：{ appearance, basePreset, colors:{37槽}, id, name, schema, updatedAt }');
out = out.replace('// —— 37 套内置主题 ——', '// —— ' + KEEP_BUILTIN.length + ' 套内置主题 ——');
out = out.replace('// —— 25 套 IP 预置（自定义主题的「选基底」来源，不进主列表）——',
  '// —— ' + KEEP_IP.length + ' 套 IP 预置 ——');

// —— 自检：语法能被求值，且注册表恰好等于白名单 ——
try {
  const bodyStart = out.indexOf('// 主题数据（');
  const body = out.slice(bodyStart);
  const names = [...body.matchAll(/^\s*const ([A-Za-z_$][\w$]*) = /gm)].map((m) => m[1]);
  const data = new Function(body + '\nreturn {' + names.join(',') + '};')();
  const builtinKeys = Object.keys(data.THEMES).sort();
  const ipKeys = Object.keys(data.IP_PRESETS).sort();
  const expectB = [...KEEP_BUILTIN].sort();
  const expectI = [...KEEP_IP].sort();
  if (builtinKeys.join(',') !== expectB.join(',')) {
    throw new Error('内置注册表不符合白名单：' + builtinKeys.join(','));
  }
  if (ipKeys.join(',') !== expectI.join(',')) {
    throw new Error('IP 注册表不符合白名单：' + ipKeys.join(','));
  }
  // 名字表必须恰好覆盖「内置白名单 + system」，多一条是死数据，少一条是缺显示名
  const expectN = KEEP_BUILTIN.concat(['system']).sort().join(',');
  const zhKeys = Object.keys(data.THEME_ZH).sort().join(',');
  const enKeys = Object.keys(data.THEME_EN).sort().join(',');
  if (zhKeys !== expectN) throw new Error('THEME_ZH 与白名单不一致：' + zhKeys);
  if (enKeys !== expectN) throw new Error('THEME_EN 与白名单不一致：' + enKeys);
  // 抽查：随机取一个保留主题，确认数据还在
  const probe = data.THEMES['tokyonight'];
  if (!probe || !probe.theme || !probe.theme.background) {
    throw new Error('抽查失败：tokyonight 数据不完整');
  }
  const probeIp = data.IP_PRESETS['zelda'];
  if (!probeIp || !probeIp.colors || !probeIp.colors.background) {
    throw new Error('抽查失败：zelda 数据不完整');
  }
  console.log('自检：注册表符合白名单，抽查数据完整');
} catch (e) {
  console.error('自检失败，不写文件：' + e.message);
  process.exit(1);
}

if (dry) {
  console.log('\n--dry：未写文件。预计新体积 ' + Buffer.byteLength(out, 'utf8') + ' B（原 '
    + Buffer.byteLength(source, 'utf8') + ' B）');
} else {
  fs.writeFileSync(SRC, out);
  console.log('\n已写入 ' + path.relative(process.cwd(), SRC));
  console.log('体积 ' + Buffer.byteLength(source, 'utf8') + ' B → '
    + Buffer.byteLength(out, 'utf8') + ' B（省 '
    + Math.round((1 - Buffer.byteLength(out, 'utf8') / Buffer.byteLength(source, 'utf8')) * 100) + '%）');
}

console.log('\n保留主题：');
console.log('  内置 ' + KEEP_BUILTIN.length + '：' + KEEP_BUILTIN.join('、'));
console.log('  IP   ' + KEEP_IP.length + '：' + KEEP_IP.join('、'));
if (dropBuiltinKeys.length) console.log('\n删掉的内置：' + dropBuiltinKeys.join('、'));
if (dropIpKeys.length) console.log('删掉的 IP：' + dropIpKeys.join('、'));
