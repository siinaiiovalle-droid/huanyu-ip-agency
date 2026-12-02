#!/usr/bin/env node
'use strict';
/**
 * Seedream 5.0 文生图 / 图生图 CLI（火山引擎 Ark，零依赖，Node 18+）
 *
 * 用法：
 *   set ARK_API_KEY=ark-xxxx
 *   node scripts/seedream-t2i.js --check                      # 只验证模型是否已开通
 *   node scripts/seedream-t2i.js "提示词" [--size 2K] [--n 1]
 *        [--model doubao-seedream-5-0-pro-260628] [--ref 图片URL或本地路径,...]
 *        [--out creative/xxx.png] [--format png]
 *
 * 说明：
 *   Seedream 5.0 pro 出图 0.30 元/张（≤261 万像素），0.60 元/张（>261 万像素）
 *   Seedream 5.0 flash 0.12 元/张；审核未通过的图不计费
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
function has(name) { return args.includes('--' + name); }

const ERR_HINT = {
  ModelNotOpen: '该模型未开通 → 方舟控制台「模型广场」找到对应模型点「立即开通」，等 1-2 分钟生效',
  AccountOverdueError: '账户欠费或余额不足 → 费用中心充值后再试',
  AuthenticationError: 'API Key 无效或已删除 → 重新创建 AK 并更新 ARK_API_KEY',
  InvalidParameter: '参数不合法（检查 size / model id / 参考图格式）',
  RateLimitExceeded: '触发限流（pro 版 500 张/分钟）→ 降低并发后重试'
};

function loadRef(v) {
  if (/^https?:\/\//i.test(v) || /^data:/.test(v)) return v;
  const p = path.resolve(v);
  if (!fs.existsSync(p)) throw new Error('参考图不存在: ' + v);
  const ext = (path.extname(p).slice(1) || 'png').toLowerCase();
  const mime = ext === 'jpg' ? 'jpeg' : ext;
  return `data:image/${mime};base64,${fs.readFileSync(p).toString('base64')}`;
}

async function main() {
  const KEY = process.env.ARK_API_KEY;
  if (!KEY) {
    console.error(JSON.stringify({
      ok: false,
      error: '缺少 ARK_API_KEY 环境变量，无法验证开通状态',
      how: 'PowerShell: $env:ARK_API_KEY="ark-xxxx"  （仅当前窗口生效）；如需长期生效用 setx ARK_API_KEY "ark-xxxx"'
    }, null, 2));
    process.exit(1);
  }

  const CHECK = has('check');
  const MODEL = arg('model', 'doubao-seedream-5-0-pro-260628');
  const SIZE = CHECK ? '1K' : arg('size', '2K');
  const N = Number(arg('n', '1'));
  const FORMAT = arg('format', 'png');
  const OUT = path.resolve(arg('out', path.join('creative', `seedream-${Date.now()}.${FORMAT}`)));
  const API = 'https://ark.cn-beijing.volces.com/api/v3/images/generations';

  const promptArgs = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) { i++; continue; }
    promptArgs.push(args[i]);
  }
  let prompt = promptArgs.join(' ').trim();
  if (!prompt) {
    if (!CHECK) {
      console.error('缺少提示词。用法: node scripts/seedream-t2i.js "提示词" [--size 2K] [--n 1] [--ref a.png,b.png]');
      process.exit(1);
    }
    prompt = '一张纯白背景的产品图，居中构图，光线均匀';
  }

  const body = {
    model: MODEL,
    prompt,
    size: SIZE,
    sequential_image_generation: 'disabled',
    response_format: 'url',
    output_format: FORMAT,
    watermark: false
  };
  const refs = (arg('ref', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (refs.length) body.image = refs.map(loadRef);

  const t0 = Date.now();
  const r = await fetch(API, {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const j = await r.json().catch(() => ({}));
  const ms = Date.now() - t0;

  if (!r.ok || !j.data || !j.data.length) {
    const code = (j.error && (j.error.code || j.error.type)) || j.code || '';
    console.error(JSON.stringify({
      ok: false,
      model: MODEL,
      httpStatus: r.status,
      errorCode: code,
      errorMessage: (j.error && j.error.message) || j.message || JSON.stringify(j),
      hint: ERR_HINT[code] || '查看方舟控制台「开通管理 / 用量统计」确认状态',
      raw: j
    }, null, 2));
    process.exit(2);
  }

  if (CHECK) {
    console.log(JSON.stringify({
      ok: true,
      model: MODEL,
      activated: true,
      latencyMs: ms,
      usage: j.usage || null,
      note: `${MODEL} 已开通，可正常出图（本次 1K 测试图约 0.30 元）`
    }, null, 2));
    return;
  }

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  const saved = [];
  for (let i = 0; i < j.data.length; i++) {
    const item = j.data[i];
    const file = j.data.length === 1 ? OUT : OUT.replace(/(\.[a-z]+)$/i, `-${i + 1}$1`);
    if (item.url) {
      const dl = await fetch(item.url);
      if (!dl.ok) throw new Error('下载失败 HTTP ' + dl.status);
      await new Promise((res, rej) => {
        Readable.fromWeb(dl.body).pipe(fs.createWriteStream(file)).on('finish', res).on('error', rej);
      });
    } else if (item.b64_json) {
      fs.writeFileSync(file, Buffer.from(item.b64_json, 'base64'));
    } else {
      throw new Error('返回中没有 url / b64_json');
    }
    saved.push({ file, sizeKB: Math.round(fs.statSync(file).size / 1024), url: item.url || null });
  }

  console.log(JSON.stringify({
    ok: true, model: MODEL, size: SIZE, count: saved.length,
    latencyMs: ms, images: saved, usage: j.usage || null
  }, null, 2));
}

main().catch((e) => { console.error('执行出错: ' + e.message); process.exit(1); });
