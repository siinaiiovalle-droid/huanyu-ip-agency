'use strict';
/** 接口冒烟自检：node scripts/test-api.js */
const { server, ANGLES } = require('../server.js');
const PORT = Number(process.env.TEST_PORT || 3288);
const BASE = `http://127.0.0.1:${PORT}`;

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (extra ? ' → ' + extra : '')); }
}
async function get(p) {
  const r = await fetch(BASE + p);
  return { status: r.status, body: await r.json().catch(() => null) };
}
async function send(p, method, body, headers) {
  const r = await fetch(BASE + p, {
    method,
    headers: Object.assign({ 'Content-Type': 'application/json' }, headers || {}),
    body: body ? JSON.stringify(body) : undefined
  });
  return { status: r.status, body: await r.json().catch(() => null) };
}

(async function main() {
  if (!server.listening) await new Promise((r) => server.listen(PORT, r));
  console.log('\n壹号引擎官网 · 接口自检\n');

  // 角度
  const ang = await get('/api/angles');
  ok('GET /api/angles 返回 7 个角度', ang.status === 200 && ang.body.angles.length === 7, ang.status);
  ok('角度含热点势能', (ang.body.angles || []).some((a) => a.key === 'trend'));

  // 选题库
  const all = await get('/api/topics?limit=500');
  ok('GET /api/topics 返回选题', all.status === 200 && all.body.total > 0, all.status);
  const total = all.body.total;
  ok('选题数量 ≥ 30', total >= 30, total);

  // 角度筛选
  for (const a of ANGLES) {
    const r = await get('/api/topics?angle=' + a.key);
    ok('角度筛选 ' + a.name + ' 有数据', r.status === 200 && r.body.total > 0, r.body.total);
  }

  // 排序
  const s = await get('/api/topics?sort=score&limit=10');
  const scores = s.body.topics.map((t) => t.score);
  ok('按爆款指数降序', scores.every((v, i) => i === 0 || scores[i - 1] >= v));
  ok('爆款指数在 0-100 之间', scores.every((v) => v > 0 && v <= 100));

  // 搜索
  const q = await get('/api/topics?q=' + encodeURIComponent('钩子'));
  ok('关键词搜索可用', q.status === 200);

  // 焦点位
  const f = await get('/api/topics?focus=1');
  ok('焦点选题存在', f.status === 200 && f.body.total > 0, f.body.total);

  // 看板
  const b = await get('/api/topics/board');
  ok('GET /api/topics/board 正常', b.status === 200 && b.body.stats.total === total);
  ok('看板返回 7 个角度统计', b.body.byAngle.length === 7);
  ok('看板焦点位 ≤ 6 条', b.body.focus.length <= 6 && b.body.focus.length > 0);

  // 详情
  const first = all.body.topics[0];
  const d = await get('/api/topics/' + encodeURIComponent(first.id));
  ok('GET /api/topics/:id 正常', d.status === 200 && d.body.id === first.id);
  const miss = await get('/api/topics/not-exist');
  ok('不存在的选题返回 404', miss.status === 404);

  // 一题七看（多角度阐述）
  ok('看板含 spotlight 七角度', !!b.body.spotlight && b.body.spotlight.views.length === 7);
  const vw = await get('/api/topics/' + encodeURIComponent(first.id) + '/views');
  ok('GET /api/topics/:id/views 正常', vw.status === 200 && vw.body.id === first.id);
  ok('一题七看返回 7 个角度', vw.status === 200 && vw.body.views.length === 7);
  ok('每个角度都有标题/钩子/脚本/理由', vw.status === 200
    && vw.body.views.every((x) => x.headline && x.hook && x.outline.length >= 3 && x.why));
  ok('恰好标出 1 个最优角度', vw.status === 200 && vw.body.views.filter((x) => x.isBest).length === 1);
  ok('角度适配分在 0-100', vw.status === 200 && vw.body.views.every((x) => x.fit >= 0 && x.fit <= 100));

  // 获客工作台：知识库 + 两个工具
  const kb = await get('/api/kb/overview');
  ok('GET /api/kb/overview 返回结构化知识库', kb.status === 200 && kb.body.metrics.length >= 8 && kb.body.ways.length === 6 && kb.body.channels.length >= 6);
  ok('知识库含诊断规则与画像维度', kb.body.profileDims.length === 6 && kb.body.allocation.length === 5);
  const L2 = kb.body.lesson2 || {};
  ok('第 2 课七维/六维/五步/调研数据齐全', L2.SEVEN_DIMS && L2.SEVEN_DIMS.length === 7 && L2.SIX_SCORES.length === 6 && L2.FIVE_STEPS.length === 5 && L2.RESEARCH.length === 4);
  ok('第 2 课一票否决项正确', L2.VETO && L2.VETO.includes('AI 接受程度') && L2.VETO.includes('替代方案'));
  const L3 = kb.body.lesson3 || {};
  ok('第 3 课截流框架齐全', L3.LADDER && L3.LADDER.length === 5 && L3.SIGNALS.length === 6 && L3.THREE_STEPS.length === 3 && L3.CHANNELS5.length === 5 && L3.KEYWORDS5.length === 5);
  ok('第 3 课钩子三标准与价格梯度完整', L3.HOOK3 && L3.HOOK3.length === 3 && L3.PRICE_LADDER.length === 4);
  ok('第 3 课总纲：从流量思维转向需求思维', /需求思维/.test(L3.summary || '') && (L3.reminders || []).length === 4);

  const badAn = await send('/api/lead/analyze', 'POST', {});
  ok('指标分析缺参数返回 400', badAn.status === 400);

  const demo = await send('/api/lead/analyze', 'POST', { spend: 1000, impressions: 10000, clicks: 500, reach: 400, leads: 40, deals: 4, price: 1000, grossRate: 60 });
  const dm = Object.fromEntries((demo.body.metrics || []).map((m) => [m.key, m.value]));
  ok('指标分析算出 CTR 5% / ROAS 4', demo.status === 200 && Math.abs(dm.ctr - 0.05) < 1e-9 && Math.abs(dm.roas - 4) < 1e-9);
  ok('指标分析算出毛利与利润', dm.gp === 2400 && dm.profit === 1400);
  ok('健康案例不误报诊断但有动作清单', demo.body.diagnostics.length === 0 && demo.body.actions.length > 0);
  const sick = await send('/api/lead/analyze', 'POST', { spend: 1000, impressions: 10000, clicks: 150, leads: 8, deals: 1, price: 1000, grossRate: 30 });
  ok('异常案例命中诊断规则', sick.status === 200 && sick.body.diagnostics.length > 0);

  const txt = await send('/api/lead/analyze', 'POST', { text: '花费1000元，曝光10000次，点击500，留资40，成交4单，客单价1000元，毛利率60%' });
  ok('文本粘贴自动解析漏斗数据', txt.status === 200 && txt.body.parsedFrom === 'text' && txt.body.funnel.spend === 1000 && txt.body.funnel.deals === 4);

  const ch = await send('/api/lead/channels', 'POST', { product: 'AI 直播切片工具', industry: '知识博主', customerType: 'c', needState: 'searching', budget: 'small', decision: 'mid', resources: ['content'] });
  ok('渠道顾问返回前三推荐', ch.status === 200 && ch.body.recommended.length === 3);
  ok('推荐渠道带打法步骤', ch.body.recommended.every((c) => c.how.length >= 3));
  ok('方案含 100 客户分配与验证目标', ch.body.allocation.reduce((s, a) => s + a.count, 0) === 100 && /10/.test(ch.body.verifyTarget));
  const chB = await send('/api/lead/channels', 'POST', { product: '企业 AI 报表', industry: '制造业', customerType: 'b', needState: 'locked', budget: 'mid', decision: 'long', resources: ['network'] });
  ok('B 端长决策首选行业渠道', chB.status === 200 && chB.body.recommended[0].key === 'industry');

  // 投票
  const before = d.body.votes;
  const v = await send('/api/topics/' + encodeURIComponent(first.id) + '/vote', 'POST', { delta: 'up' });
  ok('投票 +1 成功', v.status === 200 && v.body.votes === before + 1, v.body && v.body.votes);

  // 战报
  const db = await get('/api/dashboard');
  ok('GET /api/dashboard 返回战报', db.status === 200 && !!db.body.ads, db.status);
  ok('战报含 6 个投放渠道', db.body.ads && db.body.ads.channels.length === 6);
  ok('渠道含知乎（长尾 + 分成）', db.body.ads && db.body.ads.channels.some((c) => c.name.indexOf('知乎') >= 0));
  ok('战报含 IP 事业群战绩', db.body.ip && db.body.ip.accounts > 0);
  ok('战报含选题会统计', db.body.topics && db.body.topics.total === total);

  // 案例
  const cs = await get('/api/cases');
  ok('GET /api/cases 正常', cs.status === 200 && cs.body.total > 0);
  ok('案例带 results 指标', (cs.body.cases || []).every((c) => Array.isArray(c.results) && c.results.length));

  // 鉴权
  const bad = await send('/api/admin/login', 'POST', { password: 'wrong' });
  ok('错误密码返回 401', bad.status === 401);
  const lg = await send('/api/admin/login', 'POST', { password: process.env.ADMIN_PASSWORD || 'growth888' });
  ok('正确密码返回 token', lg.status === 200 && !!lg.body.token);
  const token = lg.body.token;
  const H = { Authorization: 'Bearer ' + token };

  const noAuth = await send('/api/admin/topics', 'POST', { title: 'x' });
  ok('未登录创建选题返回 401', noAuth.status === 401);

  // 新建 → 改 → 删
  const created = await send('/api/admin/topics', 'POST', {
    title: '【自检】测试选题', angle: 'trend', platform: '抖音', industry: '大健康',
    hook: '测试钩子', outline: ['第一条'], tags: ['自检'], heat: 80, competition: 'mid',
    window: '24 小时', windowHours: 24,
    scores: { spread: 90, emotion: 80, timing: 90, diff: 70, money: 60 }
  }, H);
  ok('创建选题成功', created.status === 201 && !!created.body.topic);
  ok('爆款指数已计算', created.body.topic && created.body.topic.score > 0, created.body.topic && created.body.topic.score);

  const id = created.body.topic.id;
  const upd = await send('/api/admin/topics/' + encodeURIComponent(id), 'PUT', { focus: true, status: 'approved' }, H);
  ok('更新选题成功', upd.status === 200 && upd.body.topic.focus === true);

  const del = await send('/api/admin/topics/' + encodeURIComponent(id), 'DELETE', null, H);
  ok('删除选题成功', del.status === 200);
  const gone = await get('/api/topics/' + encodeURIComponent(id));
  ok('删除后查询返回 404', gone.status === 404);

  // 静态页
  for (const p of ['/', '/ip.html', '/ads.html', '/geo.html', '/geo-manual.html', '/topics.html', '/services.html', '/cases.html', '/about.html', '/admin.html', '/css/style.css', '/js/app.js', '/js/home.js']) {
    const r = await fetch(BASE + p);
    ok('静态资源 ' + p, r.status === 200, r.status);
  }
  const nf = await fetch(BASE + '/no-such-page.html');
  ok('未知页面返回 404', nf.status === 404);

  console.log(`\n结果：通过 ${pass} 项，失败 ${fail} 项\n`);
  server.close();
  process.exit(fail ? 1 : 0);
})().catch((e) => {
  console.error('自检异常：', e);
  process.exit(1);
});
