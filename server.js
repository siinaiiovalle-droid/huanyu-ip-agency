'use strict';
/**
 * 壹号引擎 · IP 孵化与流量投放公司官网
 *   - 零第三方依赖，仅需 Node.js 18+
 *   - 静态站点托管（gzip + Range）
 *   - 选题会 API：多角度选题库 / 爆款榜 / 焦点位 / 投票 / 后台增删改
 *   - 案例库 API
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const { URL } = require('url');

const PORT = Number(process.env.PORT || 3100);
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = path.join(ROOT, 'data');
const TOPICS_FILE = path.join(DATA_DIR, 'topics.json');
const CASES_FILE = path.join(DATA_DIR, 'cases.json');
const DASH_FILE = path.join(DATA_DIR, 'dashboard.json');
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'growth888';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8'
};

/* ---------------- 选题角度定义（多角度选题的核心） ---------------- */
const ANGLES = [
  { key: 'trend', name: '热点势能', icon: '🔥', color: '#ff5c5c', desc: '跟着平台热榜和实时热搜走，抢时效窗口的流量红利。', ask: '这条内容现在发，能不能蹭到正在上涨的搜索量？' },
  { key: 'emotion', name: '情绪共鸣', icon: '💗', color: '#ff6fa5', desc: '戳中一类人的共同情绪：焦虑、治愈、愤怒、自豪、怀旧。', ask: '看完前三秒，用户会不会想"这说的不就是我吗"？' },
  { key: 'conflict', name: '争议对立', icon: '⚔️', color: '#ffa53d', desc: '把话题拆成正反两方，用对立结构天然制造评论与转发。', ask: '这个话题有没有两拨人一定会吵起来？' },
  { key: 'contrast', name: '认知反差', icon: '🔄', color: '#4dd4ff', desc: '打破常识、反转预期，用信息差制造"必须看完"的钩子。', ask: '结论是不是和用户以为的相反？' },
  { key: 'audience', name: '人群细分', icon: '👥', color: '#7c8cff', desc: '锁定具体人群标签做垂直穿透：宝妈、学生、职场、银发、小镇青年。', ask: '这条内容是发给"谁"的？能不能一句话说清人群？' },
  { key: 'scenario', name: '场景刚需', icon: '🎬', color: '#5ce0b0', desc: '绑定高频生活场景：通勤、睡前、厨房、带娃、发工资那天。', ask: '用户在什么时间、什么地点会需要这条内容？' },
  { key: 'conversion', name: '变现导向', icon: '💰', color: '#ffd24d', desc: '从货品和转化目标倒推选题，让内容一开始就是为成交设计的。', ask: '这条内容拍完，用户下一步的动作是什么？' }
];

const WEIGHTS = { spread: 0.3, emotion: 0.25, timing: 0.2, diff: 0.15, money: 0.1 };

/* ---------------- 专业获客知识库（第 1 课结构化数据） ---------------- */
const KB = require('./knowledge/data.js');

/* ---------------- 一题七看：同一条选题的七角度阐述模板 ---------------- */
/** 取标题主干：去掉各类引号书名号，只留破折号前的主句，截断到 16 字 */
function core(t) {
  const raw = String(t.title || '这条选题')
    .replace(/[「」『』《》【】\[\]"'"'“”‘’]/g, '')
    .split(/[—–\-|｜:：]/)[0]
    .trim();
  return (raw || '这条选题').slice(0, 16);
}
function ind(t) { return t.industry || '这个赛道'; }
function plat(t) { return t.platform || '全平台'; }
function win(t) { return t.window || '24 小时'; }
/** 从标题 / 行业 / 标签里猜一个具体人群 */
function audOf(t) {
  const s = [(t.title || ''), (t.industry || ''), (t.tags || []).join(' '), (t.hook || '')].join(' ');
  if (/宝妈|母婴|带娃|育儿|孩子/.test(s)) return '宝妈';
  if (/学生|考研|校园|开学/.test(s)) return '学生党';
  if (/职场|打工|上班|面试|老板|副业|创业/.test(s)) return '打工人';
  if (/银发|老人|中老年|退休|父母/.test(s)) return '银发族';
  if (/小镇|县城|下沉/.test(s)) return '小镇青年';
  if (/健身|减脂|瑜伽/.test(s)) return '健身党';
  if (/美妆|护肤|穿搭/.test(s)) return '爱美党';
  if (/知识付费|课程|报课|培训|考证|学习|提升/.test(s)) return '想提升自己的人';
  if (/副业|兼职|变现|搞钱/.test(s)) return '想搞副业的人';
  if (/美食|餐饮|探店|做饭/.test(s)) return '吃货';
  if (/旅行|旅游|出游|自驾/.test(s)) return '爱出门的人';
  if (/数码|手机|3C|电脑|测评/.test(s)) return '数码党';
  if (/家居|装修|收纳|租房/.test(s)) return '刚搬新家的人';
  if (/宠物|猫|狗/.test(s)) return '铲屎官';
  if (/汽车|车主|新能源|开车/.test(s)) return '车主';
  if (/情感|恋爱|婚姻|相亲/.test(s)) return '在感情里的人';
  return '目标人群';
}
/** 从标题 / 标签里选一个高频生活场景 */
function sceneOf(t) {
  const s = [(t.title || ''), (t.industry || ''), (t.tags || []).join(' '), (t.hook || '')].join(' ');
  if (/通勤|地铁|上班路/.test(s)) return '通勤路上';
  if (/睡前|熬夜|深夜/.test(s)) return '睡前刷手机';
  if (/厨房|做饭|早餐|晚餐/.test(s)) return '在厨房';
  if (/带娃|孩子|辅导/.test(s)) return '带娃的时候';
  if (/发工资|月底|攒钱|省钱/.test(s)) return '发工资那天';
  if (/聚会|饭局|请客/.test(s)) return '朋友聚会';
  if (/换季|冬天|夏天|梅雨/.test(s)) return '换季收拾';
  if (/知识付费|课程|报课|考证|学习|提升/.test(s)) return '刷到课程广告的时候';
  if (/副业|兼职|搞钱|变现/.test(s)) return '月底看余额的时候';
  if (/美食|做饭|餐饮/.test(s)) return '不知道吃什么的时候';
  if (/健身|减脂/.test(s)) return '称体重的时候';
  if (/租房|搬家|装修|收纳/.test(s)) return '收拾屋子的时候';
  if (/情感|恋爱|相亲/.test(s)) return '深夜一个人刷手机';
  return '日常刚需场景';
}

/** 七角度文案模板：每个角度给出改写标题 / 3 秒钩子 / 脚本结构 / 成立理由 */
const ANGLE_COPY = {
  trend: (t) => ({
    headline: `「${core(t)}」还在涨：${ind(t)}这波热点的正确蹭法`,
    hook: '别划走 —— 这波现在上车还来得及，再晚一天流量就归别人了。',
    outline: [
      '前 3 秒：直接抛热点关键词 + 热榜/搜索量截图，证明"正在涨"',
      '中段：给三个"为什么现在必须做"的理由，配一条平台数据',
      '结尾：评论区扣关键词，发完整蹭热点清单，做互动量'
    ],
    why: `热点角度吃的是平台正在上涨的搜索量，胜负全在时效：窗口只剩 ${win(t)}，慢半天就被同类内容淹没。`
  }),
  emotion: (t) => ({
    headline: `为什么${audOf(t)}一看到「${core(t)}」就破防`,
    hook: '如果你也曾经因为这件事半夜睡不着，这条请你看到最后。',
    outline: [
      '前 3 秒：一句"你是不是也这样"的情绪点名，画面要具体到人和场景',
      '中段：三个真实场景还原，让观众自动对号入座',
      '结尾：给一句能被截图转发的话，制造二次传播'
    ],
    why: '情绪角度卖的是共鸣：观众不是被说服的，是在别人的故事里认出了自己，转发即自我表达。'
  }),
  conflict: (t) => ({
    headline: `「${core(t)}」吵起来了：一半人支持，一半人骂`,
    hook: '先把最狠的那句放前面 —— 支持的人，其实根本没看懂这件事。',
    outline: [
      '前 3 秒：明确定站队，抛出一个注定挨骂的观点',
      '中段：正反双方各两条论据，故意留一个站不住的漏洞',
      '结尾：抛问题引战，前 20 条评论逐条回复，把评论区做成第二现场'
    ],
    why: '争议角度吃的是评论率：两拨人一定会吵起来，评论区越吵，推荐越凶，但必须控住边界别越线。'
  }),
  contrast: (t) => ({
    headline: `关于「${core(t)}」，你以为的那一套基本是错的`,
    hook: `做了这么多${ind(t)}的账号才发现，真正有用的方法，恰恰是最没人做的那个。`,
    outline: [
      '前 3 秒：抛出反常识结论，加一句"先别急着反驳"稳住完播',
      '中段：先承认常识没错，再用数据或案例把它推翻',
      '结尾：给一个今天就能做的替代动作，逼出收藏'
    ],
    why: '反差角度卖的是信息差：结论和用户原有认知相反，观众为了验证对错一定会看完。'
  }),
  audience: (t) => ({
    headline: `${audOf(t)}专属：「${core(t)}」的正确打开方式`,
    hook: `这条只给${audOf(t)}看，其他人划走也没关系。`,
    outline: [
      `前 3 秒：一句话点名人群（${audOf(t)}），非目标人群自然划走，人群越纯完播越高`,
      '中段：只讲这一群人的痛点与解法，术语、例子全部对齐他们的生活',
      '结尾：一句"@ 一个你需要的人"，做人群内部裂变'
    ],
    why: `人群角度卖的是精准：把内容做窄，平台反而更好打标签，${plat(t)}上垂直人群的转化远高于泛流量。`
  }),
  scenario: (t) => ({
    headline: `${sceneOf(t)}碰上「${core(t)}」，三步解决`,
    hook: `下次${sceneOf(t)}再遇到这个情况，照着做就行，不用再想。`,
    outline: [
      '前 3 秒：还原一个具体画面（时间 + 地点 + 正在做的动作），让人一眼认出自己',
      '中段：分步骤演示，每一步都要能被照抄',
      '结尾：提示收藏，并说清"什么时候会再用到"，抬高收藏率'
    ],
    why: `场景角度卖的是复用：把内容绑到${sceneOf(t)}这种高频场景，用户每次遇到都会想起你，长尾流量最稳。`
  }),
  conversion: (t) => ({
    headline: `「${core(t)}」背后那笔账：花多少，能回多少`,
    hook: '把钱的事一次讲清楚，你再决定要不要做。',
    outline: [
      '前 3 秒：先给一个具体数字（成本 / 收益 / 省下的时间），数字越大越好',
      '中段：两种选择摆开算账，给出一个明确推荐',
      '结尾：一个不含糊的下一步动作（领资料 / 进群 / 下单），并把动作成本降到最低'
    ],
    why: '变现角度卖的是确定性：内容一开始就是为成交设计的，用可核算的数字替代形容词，ROI 才追得回来。'
  })
};

/** 各角度适配分：用选题的五维分数加权算出这个角度有多成立 */
const ANGLE_FIT = {
  trend: (s, h) => s.spread * 0.5 + s.timing * 0.35 + h * 0.15,
  emotion: (s, h) => s.emotion * 0.6 + s.spread * 0.25 + s.diff * 0.15,
  conflict: (s, h) => s.spread * 0.5 + s.emotion * 0.3 + s.diff * 0.2,
  contrast: (s, h) => s.diff * 0.6 + s.spread * 0.25 + s.emotion * 0.15,
  audience: (s, h) => s.diff * 0.4 + s.emotion * 0.3 + s.spread * 0.3,
  scenario: (s, h) => s.emotion * 0.4 + s.diff * 0.3 + s.money * 0.3,
  conversion: (s, h) => s.money * 0.6 + s.spread * 0.2 + s.emotion * 0.2
};

/** 生成一条选题的七角度阐述（后台若手填 angleViews 则覆盖） */
function buildAngleViews(t, source) {
  const s = t.scores || {};
  const heat = num(t.heat);
  const list = ANGLES.map((a) => {
    const copy = (ANGLE_COPY[a.key] || (() => ({ headline: t.title, hook: t.hook, outline: [], why: '' })))(t);
    const fit = Math.round(ANGLE_FIT[a.key](s, heat));
    return {
      angle: a.key, name: a.name, icon: a.icon, color: a.color, ask: a.ask,
      headline: copy.headline, hook: copy.hook, outline: copy.outline || [], why: copy.why,
      platformTip: t.platform === '知乎'
        ? '知乎形态：结论前置 + 分段小标题 + 结尾引导收藏/评论；选题优先挑长尾问题，老回答可持续产生分成收益。'
        : '',
      fit, isMain: a.key === t.angle, isBest: false, source: source || 'auto'
    };
  });
  const best = list.slice().sort((x, y) => y.fit - x.fit)[0];
  if (best) list.forEach((v) => { if (v.angle === best.angle) v.isBest = true; });
  return list;
}
function angleViewsOf(t) {
  const manual = Array.isArray(t.angleViews) ? t.angleViews : null;
  if (!manual || !manual.length) return buildAngleViews(t, 'auto');
  const auto = buildAngleViews(t, 'manual');
  return auto.map((v) => {
    const m = manual.find((x) => x && x.angle === v.angle);
    if (!m) return v;
    return Object.assign({}, v, {
      headline: m.headline || v.headline,
      hook: m.hook || v.hook,
      outline: Array.isArray(m.outline) && m.outline.length ? m.outline : v.outline,
      why: m.why || v.why,
      fit: m.fit !== undefined && m.fit !== null && m.fit !== '' ? Math.round(num(m.fit)) : v.fit,
      source: 'manual'
    });
  });
}

/* ---------------- 数据 ---------------- */
let topics = [];
let cases = [];
let dash = { ads: null, ip: null };
let meta = { updatedAt: null };
let saveTimer = null;

function readJson(file, fallback) {
  try {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    return Array.isArray(raw) ? raw : (raw.items || fallback);
  } catch (e) {
    return fallback;
  }
}
function loadState() {
  topics = readJson(TOPICS_FILE, []);
  cases = readJson(CASES_FILE, []);
  topics.forEach(normalizeTopic);
  try { dash = JSON.parse(fs.readFileSync(DASH_FILE, 'utf8')); } catch (e) { dash = { ads: null, ip: null }; }
  if (!dash.ads) dash.ads = null;
  if (!dash.ip) dash.ip = null;
}
/** 计算爆款指数：五维加权 */
function normalizeTopic(t) {
  const s = t.scores || {};
  const spread = num(s.spread), emotion = num(s.emotion), timing = num(s.timing), diff = num(s.diff), money = num(s.money);
  const raw = spread * WEIGHTS.spread + emotion * WEIGHTS.emotion + timing * WEIGHTS.timing + diff * WEIGHTS.diff + money * WEIGHTS.money;
  t.scores = { spread, emotion, timing, diff, money };
  t.score = Math.round(raw * 10) / 10;
  t.votes = num(t.votes);
  t.focus = !!t.focus;
  t.status = t.status || 'pending';
  t.views = num(t.views);
  return t;
}
function num(v) { const n = Number(v); return Number.isFinite(n) ? n : 0; }

function saveSoon() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => { saveTimer = null; saveNow(); }, 400);
}
function saveNow() {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  fs.mkdirSync(DATA_DIR, { recursive: true });
  meta.updatedAt = new Date().toISOString();
  fs.writeFileSync(TOPICS_FILE, JSON.stringify({ updatedAt: meta.updatedAt, items: topics }, null, 2), 'utf8');
  fs.writeFileSync(CASES_FILE, JSON.stringify({ updatedAt: meta.updatedAt, items: cases }, null, 2), 'utf8');
}
loadState();

/* ---------------- 鉴权 ---------------- */
const tokens = new Map();
function issueToken() {
  const token = crypto.randomBytes(24).toString('hex');
  tokens.set(token, Date.now() + 1000 * 60 * 60 * 8);
  return token;
}
function checkAuth(req) {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : '';
  const exp = tokens.get(token);
  if (!exp) return false;
  if (exp < Date.now()) { tokens.delete(token); return false; }
  return true;
}

/* ---------------- 工具 ---------------- */
function sendJson(res, code, data) {
  const body = Buffer.from(JSON.stringify(data), 'utf8');
  const acceptsGzip = body.length > 1024 && /\bgzip\b/.test((res.req && res.req.headers['accept-encoding']) || '');
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' };
  if (acceptsGzip) {
    const gz = zlib.gzipSync(body, { level: 6 });
    Object.assign(headers, { 'Content-Encoding': 'gzip', 'Vary': 'Accept-Encoding', 'Content-Length': gz.length });
    res.writeHead(code, headers); res.end(gz); return;
  }
  headers['Content-Length'] = body.length;
  res.writeHead(code, headers);
  res.end(body);
}
function readBody(req, limit = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) { reject(new Error('请求体过大')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
function pick(o, keys) { const r = {}; for (const k of keys) if (o[k] !== undefined) r[k] = o[k]; return r; }

const SORTERS = {
  score: (a, b) => b.score - a.score,
  heat: (a, b) => b.heat - a.heat,
  votes: (a, b) => b.votes - a.votes,
  window: (a, b) => num(a.windowHours) - num(b.windowHours),
  newest: (a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
};

/* ---------------- 获客工具辅助：文本解析与漏斗计算 ---------------- */
/** 从粘贴的文本/报表里提取漏斗数字 */
function parseMetricsText(text) {
  const out = {};
  const patterns = [
    ['spend', /(?:广告费|花费|投入|消耗|spend|预算)[^\d]{0,8}([\d,\.]+(?:万|k|千)?)\s*(?:元|块|¥)?/i],
    ['impressions', /(?:曝光|展示|impressions?|播放)[^\d]{0,8}([\d,\.]+(?:万|k|千)?)\s*(?:次)?/i],
    ['clicks', /(?:点击|clicks?)[^\d]{0,8}([\d,\.]+(?:万|k|千)?)\s*(?:次)?/i],
    ['reach', /(?:到达|访问|落地页|进入)[^\d]{0,8}([\d,\.]+(?:万|k|千)?)/i],
    ['trials', /(?:试用|体验|注册)[^\d]{0,8}([\d,\.]+(?:万|k|千)?)/i],
    ['leads', /(?:留资|线索|咨询|leads?)[^\d]{0,8}([\d,\.]+(?:万|k|千)?)/i],
    ['deals', /(?:成交|订单|新客|单数|转化)[^\d]{0,8}([\d,\.]+(?:万|k|千)?)/i],
    ['price', /(?:客单价|单价|每单)[^\d]{0,8}([\d,\.]+(?:万|k|千)?)\s*(?:元|块|¥)?/i],
    ['grossRate', /(?:毛利率|毛利)[^\d%]{0,6}([\d,\.]+)\s*%/i]
  ];
  for (const [key, re] of patterns) {
    const m = text.match(re);
    if (m) out[key] = parseNumToken(m[1]);
  }
  return out;
}
function parseNumToken(s) {
  if (!s) return 0;
  let v = parseFloat(String(s).replace(/,/g, ''));
  if (/万/.test(s)) v *= 10000;
  else if (/k|千/i.test(s)) v *= 1000;
  return Number.isFinite(v) ? v : 0;
}

/** 漏斗计算：指标 + 每层转化率 + 诊断 + 行动清单 */
function computeFunnel(f) {
  const pct = (v) => Math.round(v * 1000) / 10;
  const safeDiv = (a, b) => (b > 0 ? a / b : null);
  const metrics = [
    { key: 'ctr', value: safeDiv(f.clicks, f.impressions), fmt: 'pct', ref: '≥3%' },
    { key: 'cpc', value: safeDiv(f.spend, f.clicks), fmt: 'yuan', ref: '结合精准度看' },
    { key: 'cvr', value: safeDiv(f.leads, f.reach || f.clicks), fmt: 'pct', ref: '课程案例 10%' },
    { key: 'cpl', value: safeDiv(f.spend, f.leads), fmt: 'yuan', ref: '与客单价毛利对照' },
    { key: 'cpa', value: safeDiv(f.spend, f.deals), fmt: 'yuan', ref: '' },
    { key: 'cac', value: safeDiv(f.spend, f.deals), fmt: 'yuan', ref: '仅广告口径' }
  ];
  const revenue = f.deals * f.price;
  const gross = revenue * (f.grossRate / 100);
  const profit = f.grossRate > 0 ? gross - f.spend : null;
  metrics.push({ key: 'roas', value: f.spend > 0 ? revenue / f.spend : null, fmt: 'x', ref: '只算投放口径' });
  if (f.grossRate > 0) {
    metrics.push({ key: 'gp', value: gross, fmt: 'yuan', ref: '毛利率 ' + f.grossRate + '%' });
    metrics.push({ key: 'profit', value: profit, fmt: 'yuan', ref: '毛利 − 广告费' });
  }
  const rates = {
    ctr: safeDiv(f.clicks, f.impressions),
    reachRate: safeDiv(f.reach, f.clicks),
    trialRate: f.trials ? safeDiv(f.trials, f.reach || f.clicks) : null,
    leadRate: safeDiv(f.leads, f.reach || f.trials || f.clicks),
    closeRate: safeDiv(f.deals, f.leads || f.trials)
  };

  const funnel = Object.assign({}, f, { ctr: rates.ctr || 0, reachRate: rates.reachRate == null ? 1 : rates.reachRate, trialRate: rates.trialRate == null ? 1 : rates.trialRate, leadRate: rates.leadRate || 0, roas: revenue / (f.spend || 1), profit: profit == null ? 0 : profit, problemCount: 0 });
  const diagnostics = [];
  for (const rule of KB.DIAG_RULES) {
    if (rule.id === 'multi') continue;
    let hit = false;
    try { hit = rule.when(funnel); } catch (e) { hit = false; }
    if (hit) diagnostics.push({ level: rule.level, title: rule.title, detail: rule.detail });
  }
  funnel.problemCount = diagnostics.length;

  const actions = [];
  if (f.impressions >= 100 && f.impressions < 1000) actions.push('先把大漏斗开口做大：曝光量级不够，铺量或小额加热（抖加 100 / 薯条 75）先把数据跑起来');
  if (diagnostics.length >= 3) actions.push('多环节异常：按优先级一次只调一件事（先素材/人群，再链路，再价格），验证后再调下一件');
  if (rates.ctr != null && rates.ctr < 0.03) actions.push('换标题钩子或收窄人群包：CTR 低通常是素材与人群不匹配');
  if (rates.reachRate != null && rates.reachRate < 0.7) actions.push('压缩链路：落地页加载、跳转步骤，一步直达转化动作');
  if (rates.leadRate != null && rates.leadRate < 0.1) actions.push('降低体验门槛 / 强化页面价值：先用最小可体验结果留资');
  if (rates.closeRate != null && rates.closeRate < 0.1) actions.push('补信任型与转化型内容：案例、真实过程、直接体验结果');
  if (f.grossRate > 0 && profit != null && profit < 0) actions.push('先算细账再投钱：毛利率或定价有问题，投放优化解决不了产品成本');
  if (f.trials && f.deals && f.deals / f.trials < 0.3) actions.push('检查价格锚点与行动触发点：用户缺一个"现在就买"的理由（抉择/取舍/时间点临近）');
  if (!actions.length) actions.push('漏斗健康：继续放大投放量级，同时保持每天读数（流量/转化/商业三层效率）');
  actions.push('每天拉 10-20 项核心数据看三层效率：流量效率看触达、转化效率看行动、商业效率看回报');

  return {
    metrics: metrics.filter((x) => x.value != null).map((x) => Object.assign({}, x, { display: x.fmt === 'pct' ? pct(x.value) + '%' : (x.fmt === 'yuan' ? '¥' + (Math.round(x.value * 100) / 100) : (x.fmt === 'x' ? Math.round(x.value * 100) / 100 + 'x' : '¥' + Math.round(x.value))) })),
    rates: { ctr: pct(rates.ctr || 0), reachRate: rates.reachRate == null ? null : pct(rates.reachRate), trialRate: rates.trialRate == null ? null : pct(rates.trialRate), leadRate: rates.leadRate == null ? null : pct(rates.leadRate), closeRate: rates.closeRate == null ? null : pct(rates.closeRate) },
    diagnostics,
    actions
  };
}

/* ---------------- API ---------------- */
const api = {
  /** 获客知识库：结构化方法论（指标 / 方式 / 渠道 / 诊断规则 / 画像维度） */
  'GET /api/kb/overview': async (req, res) => {
    sendJson(res, 200, {
      version: '第 1 课 · 2026-12-01',
      metrics: KB.METRICS,
      ways: KB.WAYS,
      needState: KB.NEED_STATE,
      channels: KB.CHANNELS,
      profileDims: KB.PROFILE_DIMS,
      allocation: KB.ALLOCATION,
      firstChannel: KB.FIRST_CHANNEL,
      cases: KB.CASES,
      contentTypes: KB.CONTENT_TYPES,
      lesson2: KB.L2,
      lesson3: KB.L3
    });
  },

  /** 工具A：获客指标分析 —— 输入漏斗数据，自动算指标、定位瓶颈、给优化动作 */
  'POST /api/lead/analyze': async (req, res) => {
    let data = {};
    try { data = JSON.parse((await readBody(req, 512 * 1024)).toString('utf8') || '{}'); } catch (e) { return sendJson(res, 400, { error: 'JSON 格式错误' }); }

    let m = data;
    let parsedFrom = 'form';
    if (data.text || data.raw) { // 从粘贴文本解析
      parsedFrom = 'text';
      m = parseMetricsText(String(data.text || data.raw));
      if (data.spend != null) m.spend = data.spend;
    }

    const f = {
      spend: num(m.spend), impressions: num(m.impressions), clicks: num(m.clicks),
      reach: num(m.reach), leads: num(m.leads), trials: num(m.trials),
      deals: num(m.deals), price: num(m.price), grossRate: num(m.grossRate) || 0
    };
    if (!f.spend || (!f.impressions && !f.clicks && !f.leads && !f.deals)) {
      return sendJson(res, 400, { error: '至少需要：广告费 +（曝光 / 点击 / 线索 / 成交 任意一项）。也可直接粘贴含数字的文本。' });
    }

    const calc = computeFunnel(f);
    sendJson(res, 200, {
      ok: true, parsedFrom, funnel: f,
      metrics: calc.metrics,
      funnelRates: calc.rates,
      diagnostics: calc.diagnostics,
      actions: calc.actions,
      principles: [
        '数据量级太小不支撑优化：曝光 < 1000 时先放大漏斗开口',
        '多环节同时异常时控制变量：一次只调最该调的一件事',
        'CAC 低、ROAS 高都不等于赚钱：毛利率决定成败，要算细账'
      ]
    });
  },

  /** 工具B：获客渠道顾问 —— 输入需求，给出渠道组合与专业打法 */
  'POST /api/lead/channels': async (req, res) => {
    let data = {};
    try { data = JSON.parse((await readBody(req, 128 * 1024)).toString('utf8') || '{}'); } catch (e) { return sendJson(res, 400, { error: 'JSON 格式错误' }); }
    if (!data.product) return sendJson(res, 400, { error: '请描述你的产品/服务' });

    const state = KB.NEED_STATE.find((s) => s.key === data.needState) || null;
    const scored = KB.CHANNELS.map((c) => {
      let s = 50;
      if (state) { if (state.main.includes(c.key)) s += 30; else if (state.second.includes(c.key)) s += 12; }
      const type = data.customerType || '';
      if (type === 'b') { if (['industry', 'kol', 'weixin'].includes(c.key)) s += 18; if (['douyin', 'xhs'].includes(c.key)) s -= 4; }
      if (type === 'c') { if (['douyin', 'xhs', 'seo'].includes(c.key)) s += 15; if (c.key === 'industry') s -= 10; }
      const budget = data.budget || 'low';
      if (budget === 'zero') { if (['weixin', 'xhs', 'seo', 'douyin'].includes(c.key)) s += 14; if (['boost', 'ads'].includes(c.key)) s -= 30; }
      if (budget === 'small') { if (['boost', 'kol'].includes(c.key)) s += 10; if (c.key === 'ads') s -= 20; }
      if (budget === 'mid') { if (['boost', 'kol', 'douyin'].includes(c.key)) s += 8; }
      if (budget === 'big') { if (['ads', 'boost', 'kol'].includes(c.key)) s += 10; }
      const res2 = Array.isArray(data.resources) ? data.resources : [];
      if (res2.includes('network') && ['weixin', 'industry'].includes(c.key)) s += 12;
      if (res2.includes('content') && ['douyin', 'xhs', 'bilibili', 'local'].includes(c.key)) s += 12;
      if (res2.includes('noface') && ['kol', 'seo', 'industry'].includes(c.key)) s += 10;
      if (res2.includes('noface') && c.key === 'local') s -= 25;
      if (data.decision === 'long' && c.key === 'industry') s += 12;
      if (data.decision === 'long' && type === 'b' && c.key === 'industry') s += 8; // 长决策 + B 端：强信任的行业渠道优先
      if (data.decision === 'short' && ['seo', 'douyin', 'xhs'].includes(c.key)) s += 8;
      if (data.industry && /制造|工业|B2B|企业|配件|型材|建材/.test(data.industry) && c.key === 'industry') s += 10;
      if (data.industry && /本地|实体|门店|餐饮|美容/.test(data.industry) && c.key === 'local') s += 15;
      return Object.assign({}, c, { rawScore: s, score: Math.max(5, Math.min(98, Math.round(s))) });
    }).sort((a, b) => b.rawScore - a.rawScore);

    const top = scored.slice(0, 3);
    sendJson(res, 200, {
      ok: true,
      product: String(data.product).slice(0, 200),
      industry: data.industry || '',
      customerType: data.customerType || '',
      needState: state || KB.NEED_STATE[2],
      principle: '先看人 → 再看方式 → 最后看平台。平台是结论，不是选择。',
      fiveOnes: KB.FIRST_CHANNEL.fiveOnes,
      fourQuestions: KB.FIRST_CHANNEL.fourQuestions,
      recommended: top,
      alternates: scored.slice(3, 6),
      verifyTarget: KB.FIRST_CHANNEL.verifyTarget,
      contentPlan: KB.CONTENT_TYPES,
      allocation: KB.ALLOCATION,
      profileDims: KB.PROFILE_DIMS,
      audience: KB.L2,
      lesson3: KB.L3,
      aiPrompt: KB.FIRST_CHANNEL.aiPrompt.replace('___', String(data.product).slice(0, 60)),
      reminders: [
        '获客动作四步必到转化：触达 → 沟通 → 试用 → 转化',
        '内容投流和信息流是最后一步，小额验证跑通后才放大',
        '花钱永远聚焦一个平台，不花钱的分发可以全平台',
        '不建议批量骚扰，定向咨询或建联更稳妥'
      ]
    });
  },

  /** 角度定义：多角度选题的七把尺子 */
  'GET /api/angles': async (req, res) => {
    sendJson(res, 200, { angles: ANGLES, weights: WEIGHTS });
  },

  /** 选题库：支持角度 / 平台 / 行业 / 状态 / 搜索 / 排序 */
  'GET /api/topics': async (req, res, params, u) => {
    const q = (u.searchParams.get('q') || '').trim();
    const angle = u.searchParams.get('angle') || '';
    const platform = u.searchParams.get('platform') || '';
    const industry = u.searchParams.get('industry') || '';
    const status = u.searchParams.get('status') || '';
    const focusOnly = u.searchParams.get('focus') === '1';
    const sort = SORTERS[u.searchParams.get('sort') || ''] ? u.searchParams.get('sort') : 'score';
    const limit = Math.min(Number(u.searchParams.get('limit')) || 200, 500);

    let list = topics.slice();
    if (angle) list = list.filter((t) => t.angle === angle);
    if (platform) list = list.filter((t) => t.platform === platform);
    if (industry) list = list.filter((t) => t.industry === industry);
    if (status) list = list.filter((t) => t.status === status);
    if (focusOnly) list = list.filter((t) => t.focus);
    if (q) {
      const k = q.toLowerCase();
      list = list.filter((t) => [t.title, t.hook, t.industry, (t.outline || []).join(' '), (t.tags || []).join(' ')]
        .filter(Boolean).join(' ').toLowerCase().includes(k));
    }
    list.sort(SORTERS[sort]);
    sendJson(res, 200, { total: list.length, sort, topics: list.slice(0, limit) });
  },

  /** 选题会总览：焦点位 + 爆款榜 + 七角度分布 + 战绩 */
  'GET /api/topics/board': async (req, res) => {
    const sorted = topics.slice().sort(SORTERS.score);
    const byAngle = ANGLES.map((a) => {
      const arr = topics.filter((t) => t.angle === a.key).sort(SORTERS.score);
      return {
        angle: a.key, name: a.name, icon: a.icon, color: a.color,
        count: arr.length,
        avgScore: arr.length ? Math.round(arr.reduce((s, t) => s + t.score, 0) / arr.length * 10) / 10 : 0,
        top: arr[0] || null
      };
    });
    const spot = (topics.filter((t) => t.focus).sort(SORTERS.score)[0]) || sorted[0] || null;
    sendJson(res, 200, {
      updatedAt: meta.updatedAt,
      spotlight: spot
        ? Object.assign({}, pick(spot, ['id', 'title', 'angle', 'score', 'platform', 'industry', 'focus', 'hook', 'window', 'heat']), { views: angleViewsOf(spot) })
        : null,
      stats: {
        total: topics.length,
        focus: topics.filter((t) => t.focus).length,
        approved: topics.filter((t) => t.status === 'approved' || t.status === 'production' || t.status === 'published').length,
        avgScore: topics.length ? Math.round(topics.reduce((s, t) => s + t.score, 0) / topics.length * 10) / 10 : 0,
        totalVotes: topics.reduce((s, t) => s + t.votes, 0),
        hot24h: topics.filter((t) => num(t.windowHours) <= 24).length
      },
      focus: topics.filter((t) => t.focus).sort(SORTERS.score).slice(0, 6),
      hot: sorted.slice(0, 12),
      byAngle
    });
  },

  'GET /api/topics/:id': async (req, res, params) => {
    const t = topics.find((x) => x.id === params.id);
    if (!t) return sendJson(res, 404, { error: '选题不存在' });
    sendJson(res, 200, Object.assign({}, t, { angleViews: angleViewsOf(t) }));
  },

  /** 一题七看：这条选题从七个角度分别怎么切 */
  'GET /api/topics/:id/views': async (req, res, params) => {
    const t = topics.find((x) => x.id === params.id);
    if (!t) return sendJson(res, 404, { error: '选题不存在' });
    const views = angleViewsOf(t);
    sendJson(res, 200, {
      id: t.id, title: t.title, angle: t.angle, score: t.score,
      platform: t.platform, industry: t.industry, focus: t.focus,
      views: views,
      best: views.find((v) => v.isBest) || null,
      main: views.find((v) => v.isMain) || null
    });
  },

  /** 选题会投票：一人一票记在浏览器，服务端只累加 */
  'POST /api/topics/:id/vote': async (req, res, params) => {
    const t = topics.find((x) => x.id === params.id);
    if (!t) return sendJson(res, 404, { error: '选题不存在' });
    let delta = 1;
    try {
      const body = JSON.parse((await readBody(req, 4096)).toString('utf8') || '{}');
      if (body.delta === 'down') delta = -1;
    } catch (e) { /* 空 body 默认 +1 */ }
    t.votes = Math.max(0, t.votes + delta);
    saveSoon();
    sendJson(res, 200, { id: t.id, votes: t.votes });
  },

  /** 首页战报：投流实时数据 + IP 事业群战绩 */
  'GET /api/dashboard': async (req, res) => {
    sendJson(res, 200, {
      updatedAt: meta.updatedAt,
      ads: dash.ads,
      ip: dash.ip,
      topics: {
        total: topics.length,
        focus: topics.filter((t) => t.focus).length,
        approved: topics.filter((t) => t.status !== 'pending' && t.status !== 'dropped').length
      }
    });
  },

  'GET /api/cases': async (req, res, params, u) => {
    const industry = u.searchParams.get('industry') || '';
    let list = cases.slice();
    if (industry) list = list.filter((c) => c.industry === industry);
    sendJson(res, 200, { total: list.length, cases: list });
  },

  'GET /api/cases/:id': async (req, res, params) => {
    const c = cases.find((x) => x.id === params.id);
    if (!c) return sendJson(res, 404, { error: '案例不存在' });
    sendJson(res, 200, c);
  },

  'POST /api/admin/login': async (req, res) => {
    let data = {};
    try { data = JSON.parse((await readBody(req, 64 * 1024)).toString('utf8') || '{}'); } catch (e) { data = {}; }
    if (data.password !== ADMIN_PASSWORD) return sendJson(res, 401, { error: '密码不正确' });
    sendJson(res, 200, { token: issueToken(), expiresIn: 8 * 3600 });
  },
  'GET /api/admin/verify': async (req, res) => {
    const ok = checkAuth(req);
    sendJson(res, ok ? 200 : 401, { ok });
  },

  'POST /api/admin/topics': async (req, res) => {
    if (!checkAuth(req)) return sendJson(res, 401, { error: '未登录或登录已过期' });
    let data = {};
    try { data = JSON.parse((await readBody(req)).toString('utf8') || '{}'); } catch (e) { return sendJson(res, 400, { error: 'JSON 格式错误' }); }
    if (!data.title) return sendJson(res, 400, { error: '缺少选题标题' });
    const t = normalizeTopic(Object.assign({
      id: 't-' + Date.now().toString(36),
      createdAt: new Date().toISOString(),
      votes: 0, views: 0, focus: false, status: 'pending'
    }, pick(data, ['id', 'title', 'angle', 'platform', 'industry', 'hook', 'outline', 'tags', 'heat', 'competition', 'window', 'windowHours', 'scores', 'owner', 'deadline', 'note', 'focus', 'status', 'angleViews'])));
    if (topics.some((x) => x.id === t.id)) t.id = t.id + '-' + Date.now().toString(36).slice(-4);
    topics.unshift(t);
    saveNow();
    sendJson(res, 201, { ok: true, topic: t });
  },
  'PUT /api/admin/topics/:id': async (req, res, params) => {
    if (!checkAuth(req)) return sendJson(res, 401, { error: '未登录或登录已过期' });
    const t = topics.find((x) => x.id === params.id);
    if (!t) return sendJson(res, 404, { error: '选题不存在' });
    let patch = {};
    try { patch = JSON.parse((await readBody(req)).toString('utf8') || '{}'); } catch (e) { return sendJson(res, 400, { error: 'JSON 格式错误' }); }
    const allowed = ['title', 'angle', 'platform', 'industry', 'hook', 'outline', 'tags', 'heat', 'competition', 'window', 'windowHours', 'scores', 'owner', 'deadline', 'note', 'focus', 'status', 'angleViews'];
    for (const k of allowed) if (patch[k] !== undefined) t[k] = patch[k];
    normalizeTopic(t);
    saveNow();
    sendJson(res, 200, { ok: true, topic: t });
  },
  'DELETE /api/admin/topics/:id': async (req, res, params) => {
    if (!checkAuth(req)) return sendJson(res, 401, { error: '未登录或登录已过期' });
    const i = topics.findIndex((x) => x.id === params.id);
    if (i < 0) return sendJson(res, 404, { error: '选题不存在' });
    topics.splice(i, 1);
    saveNow();
    sendJson(res, 200, { ok: true });
  }
};

/* ---------------- 静态文件 ---------------- */
const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.svg', '.txt', '.md', '.xml']);
const gzipCache = new Map();
function gzipFor(filePath, mtimeMs) {
  const hit = gzipCache.get(filePath);
  if (hit && hit.mtimeMs === mtimeMs) return hit.buf;
  try {
    const buf = zlib.gzipSync(fs.readFileSync(filePath), { level: 6 });
    if (gzipCache.size > 200) gzipCache.clear();
    gzipCache.set(filePath, { mtimeMs, buf });
    return buf;
  } catch (e) { return null; }
}
function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/' || rel === '') rel = '/index.html';
  const filePath = path.join(PUBLIC_DIR, path.normalize(rel).replace(/^([/\\])+/, ''));
  if (!filePath.startsWith(PUBLIC_DIR)) { res.writeHead(403); res.end('Forbidden'); return; }
  fs.stat(filePath, (err, st) => {
    if (err || !st.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<h1>404</h1><p>页面不存在 <a href="/">返回首页</a></p>');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const cacheControl = (ext === '.html' || ext === '.css' || ext === '.js') ? 'no-cache' : 'public, max-age=3600';
    if (COMPRESSIBLE.has(ext) && st.size > 1024 && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
      const gz = gzipFor(filePath, st.mtimeMs);
      if (gz) {
        res.writeHead(200, { 'Content-Type': type, 'Content-Encoding': 'gzip', 'Vary': 'Accept-Encoding', 'Content-Length': gz.length, 'Cache-Control': cacheControl });
        res.end(gz); return;
      }
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes', 'Cache-Control': cacheControl });
    fs.createReadStream(filePath).pipe(res);
  });
}

/* ---------------- 路由 ---------------- */
function matchApi(method, pathname) {
  for (const key of Object.keys(api)) {
    const [m, p] = key.split(' ');
    if (m !== method) continue;
    const ks = p.split('/'); const ps = pathname.split('/');
    if (ks.length !== ps.length) continue;
    const params = {}; let ok = true;
    for (let i = 0; i < ks.length; i++) {
      if (ks[i].startsWith(':')) params[ks[i].slice(1)] = decodeURIComponent(ps[i]);
      else if (ks[i] !== ps[i]) { ok = false; break; }
    }
    if (ok) return { handler: api[key], params };
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = u.pathname.replace(/\/+$/, '') || '/';
  try {
    if (pathname.startsWith('/api/')) {
      if (req.method === 'OPTIONS') {
        res.writeHead(204, {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
        });
        res.end(); return;
      }
      const hit = matchApi(req.method, pathname);
      if (!hit) return sendJson(res, 404, { error: '接口不存在' });
      await hit.handler(req, res, hit.params, u);
      return;
    }
    serveStatic(req, res, pathname);
  } catch (e) {
    console.error('[请求异常]', req.method, pathname, e.message);
    if (!res.headersSent) sendJson(res, 500, { error: e.message || '服务器内部错误' });
    else res.end();
  }
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log('');
    console.log('  ┌────────────────────────────────────────────────────┐');
    console.log('  │   壹号引擎 · 做第一的 IP 与流量投放公司              │');
    console.log('  └────────────────────────────────────────────────────┘');
    console.log(`  首页          http://localhost:${PORT}/`);
    console.log(`  IP 建立与咨询 http://localhost:${PORT}/ip.html`);
    console.log(`  流量投放      http://localhost:${PORT}/ads.html`);
    console.log(`  GEO 优化      http://localhost:${PORT}/geo.html`);
    console.log(`  选题会(栏目)  http://localhost:${PORT}/topics.html`);
    console.log(`  业务矩阵      http://localhost:${PORT}/services.html`);
    console.log(`  案例战绩      http://localhost:${PORT}/cases.html`);
    console.log(`  关于合作      http://localhost:${PORT}/about.html`);
    console.log(`  选题后台      http://localhost:${PORT}/admin.html   (密码 ${ADMIN_PASSWORD})`);
    console.log(`  开放接口      http://localhost:${PORT}/api/dashboard`);
    console.log(`  当前选题      ${topics.length} 条 · 案例 ${cases.length} 个`);
    console.log('');
  });
}

module.exports = { server, ANGLES, get topics() { return topics; }, get cases() { return cases; } };
