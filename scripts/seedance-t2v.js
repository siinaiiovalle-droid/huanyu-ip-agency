#!/usr/bin/env node
'use strict';
/**
 * Seedance 2.0 文生视频 CLI（火山引擎 Ark，零依赖，Node 18+）
 *
 * 用法：
 *   set ARK_API_KEY=ark-xxxx
 *   node scripts/seedance-t2v.js "提示词" [--ratio 9:16] [--dur 5] [--res 1080p]
 *        [--model doubao-seedance-2-0-260128] [--out creative/xxx.mp4] [--max-min 10]
 *
 * 输出：JSON（含本地文件路径与平台 video_url）
 */
const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');
require('./env')();

const args = process.argv.slice(2);
function arg(name, def) {
  const i = args.indexOf('--' + name);
  return i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : def;
}

async function main() {
  const promptArgs = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) { i++; continue; }
    promptArgs.push(args[i]);
  }
  const prompt = promptArgs.join(' ').trim();
  if (!prompt) {
    console.error('缺少提示词。用法: node scripts/seedance-t2v.js "提示词" [--ratio 9:16] [--dur 5] [--res 1080p] [--model id] [--out file]');
    process.exit(1);
  }
  const KEY = process.env.ARK_API_KEY;
  if (!KEY) { console.error('缺少 ARK_API_KEY 环境变量'); process.exit(1); }

  const MODEL = arg('model', 'doubao-seedance-2-0-260128');
  const RATIO = arg('ratio', '9:16');   // 投流默认竖屏
  const DUR = arg('dur', '5');
  const RES = arg('res', '1080p');
  const OUT = path.resolve(arg('out', path.join('creative', `seedance-${Date.now()}.mp4`)));
  const BASE = 'https://ark.cn-beijing.volces.com/api/v3/contents/generations/tasks';

  /* 1. 创建任务 */
  const text = `${prompt} --ratio ${RATIO} --resolution ${RES} --duration ${DUR} --fps 30 --watermark false`;
  let r = await fetch(BASE, {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, content: [{ type: 'text', text }] })
  });
  let j = await r.json().catch(() => ({}));
  if (!r.ok || !j.id) {
    console.error(JSON.stringify({ ok: false, step: 'create', status: r.status, resp: j }, null, 2));
    process.exit(2);
  }
  const taskId = j.id;
  process.stderr.write(`[seedance] 任务已创建: ${taskId}（${MODEL} · ${RATIO} · ${DUR}s · ${RES}）\n`);

  /* 2. 轮询 */
  const start = Date.now();
  const maxMs = Number(arg('max-min', 10)) * 60000;
  let task = null;
  while (Date.now() - start < maxMs) {
    await new Promise((s) => setTimeout(s, 5000));
    r = await fetch(`${BASE}/${taskId}`, { headers: { Authorization: `Bearer ${KEY}` } });
    j = await r.json().catch(() => ({}));
    process.stderr.write(`[seedance] ${Math.round((Date.now() - start) / 1000)}s 状态: ${j.status}\n`);
    if (j.status === 'succeeded') { task = j; break; }
    if (j.status === 'failed' || j.status === 'cancelled') {
      console.error(JSON.stringify({ ok: false, step: 'poll', resp: j }, null, 2));
      process.exit(3);
    }
  }
  if (!task) { console.error('等待超时，可稍后用任务 ID 查询: ' + taskId); process.exit(4); }

  const videoUrl = task.content && task.content.video_url;
  if (!videoUrl) {
    console.error(JSON.stringify({ ok: false, step: 'result', resp: task }, null, 2));
    process.exit(5);
  }

  /* 3. 下载 */
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const dl = await fetch(videoUrl);
  if (!dl.ok) { console.error('下载失败 HTTP ' + dl.status); process.exit(6); }
  await new Promise((resolve, reject) => {
    Readable.fromWeb(dl.body).pipe(fs.createWriteStream(OUT))
      .on('finish', resolve).on('error', reject);
  });
  const size = fs.statSync(OUT).size;
  console.log(JSON.stringify({
    ok: true, file: OUT, sizeMB: Math.round(size / 1048576 * 10) / 10,
    model: MODEL, ratio: RATIO, duration: DUR, resolution: RES,
    video_url: videoUrl, usage: task.usage || null
  }, null, 2));
}

main().catch((e) => { console.error('执行出错: ' + e.message); process.exit(1); });
