'use strict';
/* 把 public/ 静态站点同步到仓库根，供 GitHub Pages 服务（main 分支根目录）。
 * 用法: node scripts/pages-sync.js <github_token>
 * 作用: HTML 内 /xxx 绝对路径改成相对路径，否则 Pages 子路径下 CSS/JS/跳转全失效。
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const REPO = 'siinaiiovalle-droid/huanyu-ip-agency';
/* 优先用 ghp_ 开头的 classic token（oauth gho_ token 对 Contents API 写入会 404） */
let TOKEN = process.argv[2] || '';
if (!TOKEN) {
  try {
    const lines = fs.readFileSync(path.join(process.env.USERPROFILE || '', '.git-credentials'), 'utf8').split(/\r?\n/);
    const classic = lines.find((l) => l.includes('github.com') && l.includes('ghp_'));
    if (classic) TOKEN = classic.replace(/^https:\/\/[^:]+:/, '').replace(/@github\.com.*$/, '');
  } catch (e) { /* 无凭据文件时仍可用命令行传入 */ }
}
const ROOT = __dirname + '/..';
const SRC = path.join(ROOT, 'public');

function api(method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const data = body ? Buffer.from(JSON.stringify(body), 'utf8') : null;
    const req = https.request({
      hostname: 'api.github.com', path: urlPath, method,
      headers: {
        'Authorization': 'token ' + TOKEN,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'huanyu-pages-sync',
        'Content-Length': data ? data.length : 0
      }, timeout: 30000
    }, (res) => {
      let buf = '';
      res.on('data', (c) => buf += c);
      res.on('end', () => resolve({ code: res.statusCode, body: buf }));
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('timeout')); });
    if (data) req.write(data); req.end();
  });
}

function toPagesContent(file, rel) {
  let buf = fs.readFileSync(file);
  if (rel.endsWith('.html')) {
    let html = buf.toString('utf8');
    html = html.replace(/(href|src)="\/([^"]+)"/g, '$1="$2"');
    html = html.replace(/(href|src)="\/"/g, '$1="index.html"'); // 根路径 → 项目首页（否则跳到域名根 404）
    html = html.replace(/url\('\/([^']+)'\)/g, "url('$1')");
    buf = Buffer.from(html, 'utf8');
  }
  return buf.toString('base64');
}

async function putFile(rel) {
  const apiPath = `/repos/${REPO}/contents/${encodeURI(rel).replace(/%2F/g, '/')}`;
  const got = await api('GET', apiPath + '?ref=main');
  let sha;
  if (got.code === 200) { try { sha = JSON.parse(got.body).sha; } catch (e) {} }
  const r = await api('PUT', apiPath, {
    message: 'pages: sync ' + rel, content: toPagesContent(path.join(SRC, rel), rel), branch: 'main', sha
  });
  if (r.code !== 200 && r.code !== 201 && process.env.DEBUG_SYNC) {
    console.log('  PUT 失败', rel, r.code, String(r.body).slice(0, 200));
  }
  return r.code === 200 || r.code === 201;
}

(async () => {
  const files = [];
  (function walk(dir) {
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name);
      const rel = path.relative(SRC, full).replace(/\\/g, '/');
      if (fs.statSync(full).isDirectory()) walk(full);
      else files.push(rel);
    }
  })(SRC);
  console.log('Pages 待同步文件:', files.length);
  let ok = 0; const fail = [];
  for (const rel of files) {
    try { if (await putFile(rel)) { ok++; console.log('  ✓', rel); } else fail.push(rel); }
    catch (e) {
      try { if (await putFile(rel)) { ok++; console.log('  ✓ (retry)', rel); } else fail.push(rel); }
      catch (e2) { fail.push(rel + ':' + e2.message); }
    }
  }
  console.log(`\n同步完成 ${ok}/${files.length}`);
  if (fail.length) console.log('失败:', fail.join(', '));
})();
