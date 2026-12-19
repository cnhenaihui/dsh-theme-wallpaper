// 主题可读性体检：给每套算 WCAG 对比度，找出「看着好看但字糊」的。
//
// 「美观」有一半是可量的：正文读不读得清、主色能不能当链接色。
// 这几项不达标，配色再漂亮也是废的。这份体检和 _theme_audit.mjs（相似度）
// 一起用：一个管「重复」，一个管「可用」。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const source = fs.readFileSync(path.resolve(HERE, 'src/02-theme-data.js'), 'utf8');
const body = source.slice(source.indexOf('// 主题数据'));
const names = [...body.matchAll(/^\s*const ([A-Za-z_$][\w$]*) = /gm)].map((m) => m[1]);
const data = new Function(body + '\nreturn {' + names.join(',') + '};')();

// —— 颜色 ——
function hexToRgb(hex) {
  if (typeof hex !== 'string') return null;
  const s = hex.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return null;
  const n = parseInt(s, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function luminance({ r, g, b }) {
  const f = (v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrast(a, b) {
  const la = luminance(a), lb = luminance(b);
  const hi = Math.max(la, lb), lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}
function hueOf(hex) {
  const c = hexToRgb(hex);
  if (!c) return -1;
  const r = c.r / 255, g = c.g / 255, b = c.b / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (!d) return 0;
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  h *= 60;
  return h < 0 ? h + 360 : h;
}

// —— 抽色 ——
function resolveRole(v, role, mode) {
  const t = v.theme;
  const r = t[role];
  if (!r) return '';
  const val = typeof r === 'string' ? r : r[mode];
  if (typeof val !== 'string') return '';
  if (!val.startsWith('#') && v.defs && typeof v.defs[val] === 'string') return v.defs[val];
  return val;
}

const rows = [];

for (const key of names) {
  const v = data[key];
  if (!v || typeof v !== 'object') continue;

  if (v.theme && v.theme.background) {
    // 判断是否真有双模式：light 和 dark 是不是同一批值
    const dText = resolveRole(v, 'text', 'dark');
    const lText = resolveRole(v, 'text', 'light');
    const dBg = resolveRole(v, 'background', 'dark');
    const lBg = resolveRole(v, 'background', 'light');
    const dual = dText !== lText || dBg !== lBg;

    for (const mode of dual ? ['dark', 'light'] : ['dark']) {
      rows.push({
        id: key + (dual ? '@' + mode : ''),
        family: key,
        kind: '内置',
        mode,
        bg: resolveRole(v, 'background', mode),
        text: resolveRole(v, 'text', mode),
        muted: resolveRole(v, 'textMuted', mode),
        primary: resolveRole(v, 'primary', mode),
        accent: resolveRole(v, 'accent', mode),
        secondary: resolveRole(v, 'secondary', mode),
        error: resolveRole(v, 'error', mode),
        warning: resolveRole(v, 'warning', mode),
        success: resolveRole(v, 'success', mode),
      });
    }
  } else if (v.colors) {
    const c = v.colors;
    rows.push({
      id: v.id || key,
      family: v.id || key,
      kind: 'IP',
      mode: v.appearance || 'dark',
      bg: c.background || '',
      text: c.text || '',
      muted: c.textMuted || '',
      primary: c.primary || '',
      accent: c.accent || '',
      secondary: c.secondary || '',
      error: c.error || '',
      warning: c.warning || '',
      success: c.success || '',
    });
  }
}

// —— 评分 ——
const w = (s, n) => {
  let len = 0;
  for (const ch of s) len += /[\u4e00-\u9fa5]/.test(ch) ? 2 : 1;
  return s + ' '.repeat(Math.max(0, n - len));
};

const problems = [];
const scored = [];

for (const r of rows) {
  const bg = hexToRgb(r.bg);
  if (!bg) {
    scored.push({ ...r, body: null, mute: null, prim: null, note: '底色非纯色（透光）' });
    continue;
  }
  const bodyC = hexToRgb(r.text) ? contrast(hexToRgb(r.text), bg) : null;
  const muteC = hexToRgb(r.muted) ? contrast(hexToRgb(r.muted), bg) : null;
  const primC = hexToRgb(r.primary) ? contrast(hexToRgb(r.primary), bg) : null;
  const accC = hexToRgb(r.accent) ? contrast(hexToRgb(r.accent), bg) : null;

  const flags = [];
  if (bodyC !== null && bodyC < 7) flags.push('正文<7');
  if (bodyC !== null && bodyC < 4.5) flags.push('正文不合格');
  if (muteC !== null && muteC < 3) flags.push('次要字太淡');
  if (primC !== null && primC < 3) flags.push('主色发暗');
  if (primC !== null && primC > 15) flags.push('主色刺眼');
  if (accC !== null && primC !== null && Math.abs(accC - primC) < 0.8) flags.push('主/强调色几乎同色');

  scored.push({ ...r, body: bodyC, mute: muteC, prim: primC, acc: accC, flags });
  if (flags.length) problems.push({ id: r.id, flags });
}

console.log('展开后 ' + scored.length + ' 个可选外观（' + rows.length + ' 套主题，含双模式拆分）\n');
console.log(w('主题', 30) + w('模式', 7) + w('正文', 7) + w('次要', 7) + w('主色', 7) + w('强调', 7) + '色相  提示');
console.log('-'.repeat(104));

for (const r of scored) {
  const f = (x) => (x === null || x === undefined ? '—' : x.toFixed(1));
  const hue = r.primary ? Math.round(hueOf(r.primary)) : -1;
  console.log(w(r.id, 30) + w(r.mode, 7)
    + w(f(r.body), 7) + w(f(r.mute), 7) + w(f(r.prim), 7) + w(f(r.acc), 7)
    + w(hue >= 0 ? hue + '°' : '—', 6)
    + (r.note || (r.flags && r.flags.length ? r.flags.join('、') : '')));
}

console.log('\n有问题的 ' + problems.length + ' 个：');
for (const p of problems) console.log('  ' + w(p.id, 30) + p.flags.join('、'));
