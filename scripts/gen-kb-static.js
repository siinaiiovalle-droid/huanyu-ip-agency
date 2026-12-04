'use strict';
/* 把知识库规则与 data/*.json 编译成浏览器静态数据文件（GitHub Pages 无后端也能完整显示）。
 * 用法: node scripts/gen-kb-static.js
 * knowledge/data.js 或 data/*.json 更新后重新运行一次即可。
 */
const fs = require('fs');
const path = require('path');
const KB = require('../knowledge/data.js');

const root = path.join(__dirname, '..');
const readJson = (name, fallback) => {
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(root, 'data', name), 'utf8'));
    return Array.isArray(raw) ? raw : (raw.items || raw);
  } catch (e) { return fallback; }
};
const DATA = {
  version: '第 1 课 · 2026-12-01',
  metrics: KB.METRICS, ways: KB.WAYS, needState: KB.NEED_STATE, channels: KB.CHANNELS,
  profileDims: KB.PROFILE_DIMS, allocation: KB.ALLOCATION, firstChannel: KB.FIRST_CHANNEL,
  cases: KB.CASES, contentTypes: KB.CONTENT_TYPES, lesson2: KB.L2, lesson3: KB.L3,
  casesList: readJson('cases.json', []),
  topics: readJson('topics.json', []),
  dashboard: readJson('dashboard.json', { ads: null, ip: null })
};
const out = path.join(root, 'public', 'js', 'kb-static.js');
const content = '/* 由 scripts/gen-kb-static.js 自动生成，请勿手改 */\n'
  + 'window.KB_STATIC = ' + JSON.stringify(DATA, null, 2) + ';\n';
fs.writeFileSync(out, content, 'utf8');
console.log('已生成:', out, '(' + Math.round(content.length / 1024) + ' KB)',
  '| 案例', DATA.casesList.length, '条 | 选题', DATA.topics.length, '条');
