'use strict';
/**
 * 每日选题简报：npm run brief
 *   - 焦点位清单（当天必出片）
 *   - 24 小时窗口将过期的选题
 *   - 每个角度的最高分选题
 *   - 输出控制台，并写入 scripts/data/brief.json
 */
const fs = require('fs');
const path = require('path');
const { ANGLES, topics } = require('../server.js');

const OUT_DIR = path.join(__dirname, 'data');
const OUT = path.join(OUT_DIR, 'brief.json');

function pad(s, n) {
  let w = 0;
  for (const ch of String(s)) w += /[\u4e00-\u9fa5]/.test(ch) ? 2 : 1;
  return String(s) + ' '.repeat(Math.max(0, n - w));
}

const sorted = topics.slice().sort((a, b) => b.score - a.score);
const focus = topics.filter((t) => t.focus).sort((a, b) => b.score - a.score);
const expiring = topics.filter((t) => Number(t.windowHours) <= 24 && t.status !== 'published' && t.status !== 'dropped')
  .sort((a, b) => Number(a.windowHours) - Number(b.windowHours));
const byAngle = ANGLES.map((a) => {
  const arr = topics.filter((t) => t.angle === a.key).sort((x, y) => y.score - x.score);
  return { angle: a.key, name: a.name, icon: a.icon, count: arr.length, top: arr[0] || null };
});

console.log('\n════ 壹号引擎 · 每日选题简报 ════');
console.log(`生成时间 ${new Date().toLocaleString('zh-CN')}`);
console.log(`在库 ${topics.length} 条 · 焦点位 ${focus.length} 条 · 平均指数 ${(topics.reduce((s, t) => s + t.score, 0) / (topics.length || 1)).toFixed(1)}\n`);

console.log('【焦点位 · 今天必须出片】');
focus.forEach((t, i) => console.log(`  ${i + 1}. [${t.score}] ${t.title}（${t.platform} · ${t.industry} · ${t.window}）`));
if (!focus.length) console.log('  （无）');

console.log('\n【24 小时内将过期】');
expiring.slice(0, 8).forEach((t) => console.log(`  · [${t.score}] ${t.title} — 剩 ${t.windowHours}h · ${t.owner || '待分配'}`));
if (!expiring.length) console.log('  （无）');

console.log('\n【各角度最高分】');
byAngle.forEach((a) => {
  if (!a.top) { console.log(`  ${pad(a.icon + ' ' + a.name, 14)} —`); return; }
  console.log(`  ${pad(a.icon + ' ' + a.name, 14)} [${a.top.score}] ${a.top.title.slice(0, 32)}`);
});

console.log('\n【TOP 10 爆款指数】');
sorted.slice(0, 10).forEach((t, i) => console.log(`  ${String(i + 1).padStart(2)}. [${t.score}] ${t.title}`));
console.log('');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({
  generatedAt: new Date().toISOString(),
  stats: {
    total: topics.length,
    focus: focus.length,
    avgScore: Number((topics.reduce((s, t) => s + t.score, 0) / (topics.length || 1)).toFixed(1))
  },
  focus, expiring, byAngle, top10: sorted.slice(0, 10)
}, null, 2), 'utf8');
console.log('简报已写入 scripts/data/brief.json\n');
process.exit(0);
