// 主题切换性能探测：量出「点一下芯片」在 Node 侧要花多少 CPU。
//
// 目的：用户反馈壁纸存在时切主题会卡住。先分清是
//   · 主题渲染本身太慢（resolveThemeColors / repairSemanticContrast / buildColorCss）
//   · 还是壁纸层被牵连（每次切主题都重新绘制 4096×3070 的 canvas）
// 这个脚本只测第一半：纯 CPU，不碰 DOM。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CLIENT = path.resolve(HERE, '../client.js');

function loadEngine() {
  const source = fs.readFileSync(CLIENT, 'utf8');
  const start = source.indexOf('    // 主题数据（62 套');
  const end = source.indexOf('    // —— 主题引擎的模块引用 ——');
  if (start < 0 || end < 0) throw new Error('找不到主题数据/引擎段');
  const body = source.slice(start, end);
  // eslint-disable-next-line no-new-func
  const fn = new Function(body + '\nreturn { THEMES, IP_PRESETS, THEME_ZH, THEME_EN, __mods };');
  return fn();
}

const engine = loadEngine();
const RESOLVE = engine.__mods['resolve'];
const MAP_DSH = engine.__mods['map-dsh'];
const GENERATE = engine.__mods['generate'];
const THEMES = engine.THEMES;
const IP_PRESETS = engine.IP_PRESETS;

// 与 04-theme.js 保持一致的常量
const SEMANTIC_FOREGROUNDS = [
  'markdownStrong',
  'markdownEmph',
  'markdownLink',
  'markdownCode',
  'markdownBlockQuote',
  'markdownHeading',
  'syntaxComment',
  'syntaxKeyword',
  'syntaxFunction',
  'syntaxString',
  'syntaxNumber',
  'syntaxType',
  'syntaxOperator',
];
const SEMANTIC_MIN_CONTRAST = 4.5;
const PUSH_STEP = 0.02;
const SOLID_HEX = /^#[0-9a-fA-F]{6}$/;

const isSolidHex = (v) => typeof v === 'string' && SOLID_HEX.test(v);

function worstContrast(fg, backgrounds) {
  let worst = null;
  for (const bg of backgrounds) {
    const c = RESOLVE.contrastRatio(fg, bg);
    if (typeof c !== 'number' || !isFinite(c)) continue;
    if (worst === null || c < worst) worst = c;
  }
  return worst;
}

function assumedCanvas(colors) {
  const text = colors.markdownText;
  if (!isSolidHex(text)) return null;
  return RESOLVE.relativeLuminance(text) > 0.5 ? '#000000' : '#FFFFFF';
}

// 计数器：看看修复层到底跑了多少次颜色计算
const counters = { contrastRatio: 0, mixHex: 0, luminance: 0 };
const origContrast = RESOLVE.contrastRatio;
const origMix = RESOLVE.mixHex;
const origLum = RESOLVE.relativeLuminance;

function instrument() {
  // 引擎模块导出的可能是 frozen 对象，包一层代理来计数不现实；
  // 直接测总耗时，够用。
}

function repairSemanticContrast(colors, delegated) {
  const out = Object.assign({}, colors);
  const backgrounds = [];
  if (delegated) {
    const assumed = assumedCanvas(out);
    if (assumed) backgrounds.push(assumed);
  } else if (isSolidHex(out.background)) {
    backgrounds.push(out.background);
  }
  if (!backgrounds.length) return out;
  const blackWorst = worstContrast('#000000', backgrounds) || 0;
  const whiteWorst = worstContrast('#FFFFFF', backgrounds) || 0;
  const end = blackWorst >= whiteWorst ? '#000000' : '#FFFFFF';
  const taken = new Set();
  for (const slot of SEMANTIC_FOREGROUNDS) {
    const current = out[slot];
    if (!isSolidHex(current)) continue;
    const worst = worstContrast(current, backgrounds);
    if (worst === null) continue;
    if (worst >= SEMANTIC_MIN_CONTRAST) { taken.add(current.toUpperCase()); continue; }
    let next = null;
    for (let k = PUSH_STEP; k <= 1.0001; k += PUSH_STEP) {
      const candidate = RESOLVE.mixHex(current, end, Math.min(1, k)).toUpperCase();
      if (taken.has(candidate)) continue;
      const c = worstContrast(candidate, backgrounds);
      if (c !== null && c >= SEMANTIC_MIN_CONTRAST) { next = candidate; break; }
    }
    if (!next) next = end;
    out[slot] = next;
    taken.add(next);
  }
  return out;
}

// —— 渲染一套主题，拆段计时 ——
function renderOne(id) {
  const t = { resolve: 0, repair: 0, tokens: 0, css: 0, total: 0 };
  const t0 = performance.now();

  let result = null;
  if (Object.prototype.hasOwnProperty.call(THEMES, id)) {
    const json = THEMES[id];
    let a = performance.now();
    const darkRaw = RESOLVE.resolveThemeColors(json, 'dark');
    const lightRaw = RESOLVE.resolveThemeColors(json, 'light');
    const delegated = RESOLVE.isDelegatedSurface(darkRaw, lightRaw);
    t.resolve = performance.now() - a;

    a = performance.now();
    const dark = repairSemanticContrast(darkRaw, delegated);
    const light = repairSemanticContrast(lightRaw, delegated);
    t.repair = performance.now() - a;

    a = performance.now();
    const tokens = GENERATE.buildTokens(dark, light, true);
    t.tokens = performance.now() - a;

    a = performance.now();
    const css = GENERATE.buildColorCss(dark, light, tokens, true);
    t.css = performance.now() - a;

    result = { tokens, css, delegated };
  } else {
    const preset = IP_PRESETS[id];
    if (!preset) return null;
    let a = performance.now();
    const norm = MAP_DSH.normalizeThemeColors(preset.colors);
    const fixed = repairSemanticContrast(norm, false);
    t.repair = performance.now() - a;
    a = performance.now();
    const tokens = GENERATE.buildTokens(fixed, fixed, false);
    t.tokens = performance.now() - a;
    a = performance.now();
    const css = GENERATE.buildColorCss(fixed, fixed, tokens, false);
    t.css = performance.now() - a;
    result = { tokens, css, delegated: false };
  }

  t.total = performance.now() - t0;
  result.ms = t;
  result.tokenCount = Object.keys(result.tokens).length;
  result.cssBytes = (result.css || '').length;
  return result;
}

// —— 全量跑一遍 ——
const allIds = [...Object.keys(THEMES), ...Object.keys(IP_PRESETS)];
console.log('主题总数: ' + allIds.length + '（内置 ' + Object.keys(THEMES).length + ' + IP 预置 ' + Object.keys(IP_PRESETS).length + '）');
console.log('');

// 预热，排除 JIT 首次开销
for (const id of allIds.slice(0, 5)) renderOne(id);

const rows = [];
let sumTotal = 0;
let maxTotal = 0;
let maxId = '';
let sumCss = 0;
let maxCss = 0;
let maxCssId = '';

for (const id of allIds) {
  const r = renderOne(id);
  if (!r) { console.log('!! 渲染失败: ' + id); continue; }
  rows.push({
    id,
    totalMs: r.ms.total,
    resolveMs: r.ms.resolve,
    repairMs: r.ms.repair,
    tokensMs: r.ms.tokens,
    cssMs: r.ms.css,
    tokens: r.tokenCount,
    css: r.cssBytes,
    delegated: r.delegated,
  });
  sumTotal += r.ms.total;
  sumCss += r.cssBytes;
  if (r.ms.total > maxTotal) { maxTotal = r.ms.total; maxId = id; }
  if (r.cssBytes > maxCss) { maxCss = r.cssBytes; maxCssId = id; }
}

rows.sort((a, b) => b.totalMs - a.totalMs);

console.log('=== 最慢的 10 套（毫秒）===');
console.log(
  'id'.padEnd(22) + 'total'.padStart(9) + 'resolve'.padStart(9) +
  'repair'.padStart(9) + 'tokens'.padStart(9) + 'css'.padStart(9) +
  'token数'.padStart(8) + 'css字节'.padStart(10),
);
for (const r of rows.slice(0, 10)) {
  console.log(
    String(r.id).padEnd(22) +
    r.totalMs.toFixed(2).padStart(9) +
    r.resolveMs.toFixed(2).padStart(9) +
    r.repairMs.toFixed(2).padStart(9) +
    r.tokensMs.toFixed(2).padStart(9) +
    r.cssMs.toFixed(2).padStart(9) +
    String(r.tokens).padStart(8) +
    String(r.css).padStart(10),
  );
}

console.log('');
console.log('=== 汇总 ===');
console.log('平均单套耗时: ' + (sumTotal / rows.length).toFixed(2) + ' ms');
console.log('最慢单套:     ' + maxTotal.toFixed(2) + ' ms (' + maxId + ')');
console.log('平均 CSS 体积: ' + Math.round(sumCss / rows.length) + ' B');
console.log('最大 CSS 体积: ' + maxCss + ' B (' + maxCssId + ')');

// —— 模拟「连续点 10 个主题」的累计成本 ——
const sample = rows.slice(0, 10).map((r) => r.id);
const t0 = performance.now();
for (const id of sample) renderOne(id);
const burst = performance.now() - t0;
console.log('');
console.log('=== 连续切换 10 套（无缓存，最坏情况）===');
console.log('累计: ' + burst.toFixed(2) + ' ms，平均每次 ' + (burst / sample.length).toFixed(2) + ' ms');

// —— 再跑一遍（模拟 themeCache 命中后）——
const t1 = performance.now();
for (const id of sample) {
  const r = renderOne(id);
  void r;
}
const cached = performance.now() - t1;
console.log('缓存后重跑 10 套: ' + cached.toFixed(2) + ' ms（注意：这里没有 themeCache，仍是重算）');

// —— 单独量 CSS 字符串解析成本的下界：长度 × 主题数 ——
console.log('');
console.log('=== 若每套都要浏览器重新解析 CSS ===');
console.log('平均每套 ' + Math.round(sumCss / rows.length) + ' 字节，62 套全遍历一遍合计 ' + Math.round(sumCss / 1024) + ' KB');
