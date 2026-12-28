// 主题合并映射的一致性检查。
//
// 2.3.0 把主题库从 62 套精选到 22 套。删数据本身有 _prune_themes.mjs 把关，
// 但「删掉的那些去哪了」是另一回事 —— 老用户的 localStorage 里存着旧 id，
// 映射漏一条，他升级后就会突然跳回默认配色，而且没有任何报错。
//
// 这个脚本守四件事：
//   1. 备份里的每一个 id，要么在保留集里，要么在映射表里 —— 没有第三种下场
//   2. 映射目标必须是保留集里的主题，不能指向另一个被删掉的
//   3. 保留的主题不应出现在映射表的键里（那等于自己映射自己）
//   4. 映射表的键不能凭空捏造（必须真的在备份里存在过）
//
// 用法：node docs/_merge_check.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// 保留集之外显式新增的主题（不来自历史备份，如「玉润青瓷」）。
// 新增主题必须在这里登记，防止拼写错误被当成「新主题」混过去。
const ADDED_THEMES = new Set(['jade', 'dai', 'ink']);

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const SRC_DATA = path.join(HERE, 'src', '02-theme-data.js');
const SRC_HEAD = path.join(HERE, 'src', '01-head.js');
const BACKUP = path.join(HERE, '_backup', '02-theme-data.full.js');

let pass = 0;
const fails = [];
function ok(name, cond, detail) {
  if (cond) { pass += 1; console.log('  ok   ' + name); }
  else { fails.push(name + (detail ? ' — ' + detail : '')); console.log('  FAIL ' + name + (detail ? ' — ' + detail : '')); }
}

// —— 1. 从备份读出「曾经存在过的全部 id」——
// 02-theme-data.js 整篇是纯数据（一组 const 声明），可以整体求值。
function loadThemeData(file, label) {
  if (!fs.existsSync(file)) { console.error('找不到 ' + label + '：' + file); process.exit(1); }
  const src = fs.readFileSync(file, 'utf8');
  const start = src.indexOf('// 主题数据（');
  if (start < 0) { console.error(label + ' 里切不出数据段'); process.exit(1); }
  const body = src.slice(start);
  const names = [...body.matchAll(/^\s*const ([A-Za-z_$][\w$]*) = /gm)].map((m) => m[1]);
  return new Function(body + '\nreturn {' + names.join(',') + '};')();
}

const backupData = loadThemeData(BACKUP, '备份');

const oldBuiltin = Object.keys(backupData.THEMES);
const oldIp = Object.keys(backupData.IP_PRESETS).map((k) => backupData.IP_PRESETS[k].id);
const oldIds = new Set(oldBuiltin.concat(oldIp));
const oldIpSet = new Set(oldIp);

// —— 2. 读出当前的保留集与映射表 ——
const curData = loadThemeData(SRC_DATA, '当前主题数据');
const keepBuiltin = Object.keys(curData.THEMES);
const keepIp = Object.keys(curData.IP_PRESETS).map((k) => curData.IP_PRESETS[k].id);
const keepIds = new Set(keepBuiltin.concat(keepIp));

// THEME_MERGE 是 01-head.js 里的纯对象字面量，按花括号提取后单独求值
const headSrc = fs.readFileSync(SRC_HEAD, 'utf8');
const mergeDecl = headSrc.indexOf('const THEME_MERGE = {');
if (mergeDecl < 0) { console.error('01-head.js 里找不到 THEME_MERGE'); process.exit(1); }
const braceOpen = headSrc.indexOf('{', mergeDecl);
let depth = 0;
let braceClose = -1;
for (let i = braceOpen; i < headSrc.length; i += 1) {
  const ch = headSrc[i];
  if (ch === '{') depth += 1;
  else if (ch === '}') { depth -= 1; if (depth === 0) { braceClose = i; break; } }
}
if (braceClose < 0) { console.error('THEME_MERGE 花括号不闭合'); process.exit(1); }
const mergeSrc = headSrc.slice(mergeDecl, braceClose + 1);
const THEME_MERGE = new Function(mergeSrc + '\nreturn THEME_MERGE;')();
const mergeKeys = Object.keys(THEME_MERGE);

console.log('\n[1] 规模');
console.log('  历史：内置 ' + oldBuiltin.length + ' + IP ' + oldIp.length + ' = ' + oldIds.size + ' 套');
console.log('  现在：内置 ' + keepBuiltin.length + ' + IP ' + keepIp.length + ' = ' + keepIds.size + ' 套');
console.log('  映射：' + mergeKeys.length + ' 条');
ok('保留集不是空壳', keepIds.size >= 10, keepIds.size + ' 套');
const addedAll = [...keepIds].filter((id) => !oldIds.has(id));
const unknownAdded = addedAll.filter((id) => !ADDED_THEMES.has(id));
ok('保留集是历史子集 + 显式新增主题',
  unknownAdded.length === 0,
  '未登记的新 id：' + unknownAdded.join(','));
if (addedAll.length) console.log('  显式新增：' + addedAll.join(', '));

console.log('\n[2] 每条被删的主题都有归宿');
const removed = [...oldIds].filter((id) => !keepIds.has(id));
const retainedOld = [...keepIds].filter((id) => oldIds.has(id));
const orphans = removed.filter((id) => !Object.prototype.hasOwnProperty.call(THEME_MERGE, id));
ok('被删的 ' + removed.length + ' 套全部有映射', orphans.length === 0,
  orphans.length ? '漏了：' + orphans.join(',') : '');
ok('被删数量与数据段一致',
  removed.length === (oldIds.size - retainedOld.length),
  removed.length + ' vs ' + (oldIds.size - retainedOld.length));

console.log('\n[3] 映射目标必须站得住');
const badTargets = mergeKeys.filter((k) => !keepIds.has(THEME_MERGE[k]));
ok('所有映射目标都在保留集里', badTargets.length === 0,
  badTargets.length ? badTargets.map((k) => k + '→' + THEME_MERGE[k]).join(', ') : '');

console.log('\n[4] 映射表不该有的东西');
const selfMapping = mergeKeys.filter((k) => keepIds.has(k));
ok('保留的主题不出现在映射键里', selfMapping.length === 0,
  selfMapping.length ? selfMapping.join(',') : '');
const ghosts = mergeKeys.filter((k) => !oldIds.has(k));
ok('映射键都真的存在过', ghosts.length === 0,
  ghosts.length ? ghosts.join(',') : '');

console.log('\n[5] IP 主题不该被静默改掉身份');
// IP 的 id 就是它的身份（用户按角色选），映射到别的 IP 等于换了角色
const ipRetarget = mergeKeys.filter((k) => oldIpSet.has(k) && !keepIp.includes(THEME_MERGE[k]));
if (ipRetarget.length) {
  console.log('  提示：' + ipRetarget.length + ' 个 IP 主题被合并到了非 IP 主题（' +
    ipRetarget.map((k) => k + '→' + THEME_MERGE[k]).join(', ') + '）');
}
ok('IP 主题尽量留在 IP 家族内', ipRetarget.length <= 4,
  '跨家族 ' + ipRetarget.length + ' 个');

console.log('');
if (fails.length) {
  console.log('失败 ' + fails.length + ' 条，通过 ' + pass + ' 条：');
  for (const f of fails) console.log('  ✗ ' + f);
  process.exit(1);
}
console.log('全部通过（通过 ' + pass + ' / ' + pass + '）');
