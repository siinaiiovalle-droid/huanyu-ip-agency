'use strict';
/* 从本地服务拉取选题的「一题七看」结果，写入 public/js/views-static.js（供 Pages 静态版使用）。
 * 用法: node scripts/gen-views-static.js [port]
 * 需先启动本地服务（node server.js）；数据更新后重新运行一次。
 */
const fs = require('fs');
const path = require('path');
const PORT = Number(process.argv[2] || 3110);
const BASE = 'http://127.0.0.1:' + PORT;

(async () => {
  const topics = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'topics.json'), 'utf8')).items || [];
  const out = {};
  let ok = 0;
  for (const t of topics) {
    try {
      const r = await fetch(BASE + '/api/topics/' + encodeURIComponent(t.id) + '/views');
      if (!r.ok) continue;
      const j = await r.json();
      if (Array.isArray(j.views) && j.views.length) { out[t.id] = j; ok++; }
    } catch (e) { /* 服务未启动则跳过该条 */ }
  }
  const file = path.join(__dirname, '..', 'public', 'js', 'views-static.js');
  fs.writeFileSync(file, '/* 由 scripts/gen-views-static.js 自动生成，请勿手改 */\nwindow.VIEWS_STATIC = '
    + JSON.stringify(out, null, 2) + ';\n', 'utf8');
  console.log('已生成:', file, '| 七角度结果', ok, '/', topics.length, '条');
})();
