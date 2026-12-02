'use strict';
/* 临时脚本：git push 不可用时，经 GitHub Contents API 上传仓库文件（走 api.github.com） */
const fs = require('fs');
const path = require('path');
const https = require('https');

const REPO = 'siinaiiovalle-droid/huanyu-ip-agency';
const TOKEN = process.argv[2] || '';
const ROOT = __dirname + '/..';

function api(method, urlPath, body) {
  return new Promise((resolve, reject) => {
    const data = body ? Buffer.from(JSON.stringify(body), 'utf8') : null;
    const req = https.request({
      hostname: 'api.github.com', path: urlPath, method,
      headers: {
        'Authorization': 'token ' + TOKEN,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'huanyu-upload',
        'Content-Length': data ? data.length : 0
      },
      timeout: 30000
    }, (res) => {
      let buf = '';
      res.on('data', (c) => buf += c);
      res.on('end', () => resolve({ code: res.statusCode, body: buf }));
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error('timeout')); });
    if (data) req.write(data);
    req.end();
  });
}

async function putFile(p) {
  const full = path.join(ROOT, p);
  const content = fs.readFileSync(full).toString('base64');
  // 查已有文件 sha（存在则需带上才能更新）
  let sha;
  const got = await api('GET', `/repos/${REPO}/contents/${encodeURI(p).replace(/%2F/g, '/')}?ref=main`);
  if (got.code === 200) { try { sha = JSON.parse(got.body).sha; } catch (e) {} }
  const r = await api('PUT', `/repos/${REPO}/contents/${encodeURI(p).replace(/%2F/g, '/')}`, {
    message: 'upload: ' + p,
    content,
    branch: 'main',
    sha
  });
  return r.code === 200 || r.code === 201;
}

(async () => {
  const ignore = new Set(['.git', 'node_modules', '.playwright-cli', 'creative']);
  const files = [];
  (function walk(dir) {
    for (const name of fs.readdirSync(dir)) {
      if (ignore.has(name) || name === '.gitignore' && dir !== ROOT && false) { /* keep */ }
      const full = path.join(dir, name);
      const rel = path.relative(ROOT, full).replace(/\\/g, '/');
      const st = fs.statSync(full);
      if (st.isDirectory()) { if (!ignore.has(name) && !name.startsWith('.')) walk(full); }
      else if (name !== '.env' && !rel.startsWith('creative/') && !rel.startsWith('.playwright') && !rel.startsWith('scripts/data/')) files.push(rel);
    }
  })(ROOT);

  console.log('待上传文件数:', files.length);
  let ok = 0, fail = [];
  for (const p of files) {
    try {
      const done = await putFile(p);
      if (done) { ok++; console.log('  ✓', p); }
      else fail.push(p);
    } catch (e) {
      console.log('  retry 1:', p, e.message);
      try { if (await putFile(p)) { ok++; console.log('  ✓', p); } else fail.push(p); }
      catch (e2) { fail.push(p + ' (' + e2.message + ')'); }
    }
  }
  console.log(`\n完成 ${ok}/${files.length}`);
  if (fail.length) { console.log('失败清单:'); fail.forEach((f) => console.log('  ✗', f)); }
})();
