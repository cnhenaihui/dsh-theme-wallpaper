// 主题库体检：把 62 套的配色拉平，量两两相似度，找出「看着像同一个」的簇。
//
// 目的不是评好坏，是回答一个问题：为什么用户觉得「相同性很多」。
// 用 CIELAB 的 ΔE76 量差异 —— 它比 RGB 距离更接近人眼，ΔE < 10 基本
// 是「同一个颜色」，10–20 是同色系深浅之别，> 30 才明确是两种感觉。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(HERE, 'src/02-theme-data.js');
const source = fs.readFileSync(SRC, 'utf8');

// 数据段从「主题数据」注释起，一直到文件尾 —— 02-theme-data.js 整篇都是纯数据。
const start = source.indexOf('// 主题数据（');
const end = source.length;
if (start < 0) {
  console.error('切不出主题数据段');
  process.exit(1);
}
const body = source.slice(start, end);
const names = [...body.matchAll(/^\s*const ([A-Za-z_$][\w$]*) = /gm)].map((m) => m[1]);
const data = new Function(body + '\nreturn {' + names.join(',') + '};')();

// —— 颜色工具 ——
function parseHex(hex) {
  if (typeof hex !== 'string') return null;
  let s = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{3,8}$/.test(s)) return null;
  if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  if (s.length !== 6 && s.length !== 8) return null;
  const n = parseInt(s.slice(0, 6), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function srgbToLab({ r, g, b }) {
  const lin = (v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const R = lin(r), G = lin(g), B = lin(b);
  // sRGB → XYZ (D65)
  let X = (R * 0.4124564 + G * 0.3575761 + B * 0.1804375) / 0.95047;
  let Y = (R * 0.2126729 + G * 0.7151522 + B * 0.0721750) / 1.0;
  let Z = (R * 0.0193339 + G * 0.1191920 + B * 0.9503041) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  X = f(X); Y = f(Y); Z = f(Z);
  return { L: 116 * Y - 16, a: 500 * (X - Y), b: 200 * (Y - Z) };
}

const lab = (hex) => { const c = parseHex(hex); return c ? srgbToLab(c) : null; };
const dE = (x, y) => Math.sqrt((x.L - y.L) ** 2 + (x.a - y.a) ** 2 + (x.b - y.b) ** 2);

function hsl(hex) {
  const c = parseHex(hex);
  if (!c) return null;
  const r = c.r / 255, g = c.g / 255, b = c.b / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
  }
  h *= 60; if (h < 0) h += 360;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  return { h, s: s * 100, l: l * 100 };
}

// —— 收集 ——
const rows = [];
for (const key of names) {
  const v = data[key];
  if (!v || typeof v !== 'object') continue;
  if (v.theme && v.theme.background) {
    const t = v.theme;
    // defs 在顶层（v.defs），主题里的角色值是 defs 的键名或直接 hex。
    // 两种数据形态都要认：{role: {dark, light}}（35 套）和 {role: '色名'}（aura / ayu 扁平）。
    const pick = (role, mode) => {
      const r = t[role];
      if (!r) return '';
      const val = typeof r === 'string' ? r : r[mode];
      if (typeof val !== 'string') return '';
      if (!val.startsWith('#') && v.defs && typeof v.defs[val] === 'string') return v.defs[val];
      return val;
    };
    rows.push({
      id: key,
      kind: 'builtin',
      name: key,
      bg: pick('background', 'dark'),
      panel: pick('backgroundPanel', 'dark'),
      el: pick('backgroundElement', 'dark'),
      text: pick('text', 'dark'),
      primary: pick('primary', 'dark'),
      accent: pick('accent', 'dark'),
      secondary: pick('secondary', 'dark'),
    });
  } else if (v.colors && typeof v.colors === 'object') {
    const c = v.colors;
    const get = (...ks) => {
      for (const k of ks) if (typeof c[k] === 'string' && c[k].startsWith('#')) return c[k];
      return '';
    };
    rows.push({
      id: v.id || key,
      kind: 'preset',
      name: v.name || key,
      appearance: v.appearance || '',
      basePreset: v.basePreset || '',
      bg: get('background', 'backgroundColor'),
      panel: get('backgroundPanel'),
      el: get('backgroundElement'),
      text: get('text', 'foreground'),
      primary: get('primary'),
      accent: get('accent'),
      secondary: get('secondary'),
    });
  }
}

console.log('共 ' + rows.length + ' 套（内置 '
  + rows.filter((r) => r.kind === 'builtin').length + ' + 预置 '
  + rows.filter((r) => r.kind === 'preset').length + '）\n');

// —— 清单 ——
const w = (s, n) => {
  const str = String(s == null ? '' : s);
  const len = [...str].reduce((a, ch) => a + (/[\u4e00-\u9fa5]/.test(ch) ? 2 : 1), 0);
  return str + ' '.repeat(Math.max(0, n - len));
};
console.log(w('id', 24) + w('来源', 8) + w('base', 10) + w('panel', 10)
  + w('primary', 10) + w('accent', 10) + '色相/饱和/明度');
console.log('-'.repeat(96));
for (const r of rows) {
  const h = hsl(r.primary);
  console.log(w(r.id, 24) + w(r.kind === 'preset' ? 'IP' : '内置', 8)
    + w(r.bg, 10) + w(r.panel, 10) + w(r.primary, 10) + w(r.accent, 10)
    + (h ? Math.round(h.h) + '° / ' + Math.round(h.s) + '% / ' + Math.round(h.l) + '%' : '—'));
}

// —— 两两相似度：底色 + 主色 + 强调色 三个锚点平均 ΔE ——
function sig(r) {
  return [r.bg, r.panel, r.primary].map(lab).filter(Boolean);
}
function dist(a, b) {
  const sa = sig(a), sb = sig(b);
  const n = Math.min(sa.length, sb.length);
  if (!n) return 999;
  let sum = 0;
  for (let i = 0; i < n; i += 1) sum += dE(sa[i], sb[i]);
  return sum / n;
}

// 并查集做单链聚类（阈值 12，接近「同一色系」）
const THRESH = 12;
const parent = new Map(rows.map((r) => [r.id, r.id]));
const find = (x) => (parent.get(x) === x ? x : (parent.set(x, find(parent.get(x))), parent.get(x)));
const union = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent.set(ra, rb); };

const pairs = [];
for (let i = 0; i < rows.length; i += 1) {
  for (let j = i + 1; j < rows.length; j += 1) {
    const d = dist(rows[i], rows[j]);
    pairs.push({ a: rows[i].id, b: rows[j].id, d });
    if (d < THRESH) union(rows[i].id, rows[j].id);
  }
}
pairs.sort((x, y) => x.d - y.d);

console.log('\n\n最像的 40 对（ΔE 越小越像）：');
console.log(w('A', 26) + w('B', 26) + 'ΔE');
console.log('-'.repeat(60));
for (const p of pairs.slice(0, 40)) {
  console.log(w(p.a, 26) + w(p.b, 26) + p.d.toFixed(1));
}

const groups = new Map();
for (const r of rows) {
  const root = find(r.id);
  if (!groups.has(root)) groups.set(root, []);
  groups.get(root).push(r.id);
}
const clusters = [...groups.values()].filter((g) => g.length > 1).sort((a, b) => b.length - a.length);
console.log('\n\n簇（ΔE < ' + THRESH + ' 连成一串），共 ' + clusters.length + ' 簇，涉及 '
  + clusters.reduce((a, g) => a + g.length, 0) + ' 套：');
for (const g of clusters) console.log('  [' + g.length + '] ' + g.join('  '));

const singles = [...groups.values()].filter((g) => g.length === 1).map((g) => g[0]);
console.log('\n独立不重复的 ' + singles.length + ' 套：');
console.log('  ' + singles.join('  '));
