'use strict';
/* 获客工具前端计算引擎：GitHub Pages 无后端时接管 /api/lead/analyze 与 /api/lead/channels。
 * 数据来自 kb-static.js；逻辑与 server.js 保持一致。
 */
(function () {
  const KB = window.KB_STATIC || {};
  const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
  const pct = (v) => Math.round(v * 1000) / 10;
  const safeDiv = (a, b) => (b > 0 ? a / b : null);

  function parseNumToken(s) {
    if (!s) return 0;
    let v = parseFloat(String(s).replace(/,/g, ''));
    if (/万/.test(s)) v *= 10000;
    else if (/k|千/i.test(s)) v *= 1000;
    return Number.isFinite(v) ? v : 0;
  }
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
      const m = String(text).match(re);
      if (m) out[key] = parseNumToken(m[1]);
    }
    return out;
  }

  function analyze(payload) {
    let m = payload || {}, parsedFrom = 'form';
    if (m.text || m.raw) { parsedFrom = 'text'; m = parseMetricsText(String(m.text || m.raw)); if (payload.spend != null) m.spend = payload.spend; }
    const f = {
      spend: num(m.spend), impressions: num(m.impressions), clicks: num(m.clicks),
      reach: num(m.reach), leads: num(m.leads), trials: num(m.trials), deals: num(m.deals),
      price: num(m.price), grossRate: num(m.grossRate) || 0
    };
    if (!f.spend || (!f.impressions && !f.clicks && !f.leads && !f.deals)) throw new Error('至少需要：广告费 +（曝光 / 点击 / 线索 / 成交 任意一项）');

    const revenue = f.deals * f.price;
    const gross = revenue * (f.grossRate / 100);
    const profit = f.grossRate > 0 ? gross - f.spend : null;
    const rates = {
      ctr: safeDiv(f.clicks, f.impressions), reachRate: safeDiv(f.reach, f.clicks),
      trialRate: f.trials ? safeDiv(f.trials, f.reach || f.clicks) : null,
      leadRate: safeDiv(f.leads, f.reach || f.trials || f.clicks),
      closeRate: safeDiv(f.deals, f.leads || f.trials)
    };
    const defs = [
      ['ctr', 'CTR 点击率', '流量效率', rates.ctr, 'pct', '≥3%'],
      ['cpc', 'CPC 单次点击成本', '流量效率', safeDiv(f.spend, f.clicks), 'yuan', '结合精准度看'],
      ['cvr', 'CVR 转化率', '转化效率', safeDiv(f.leads, f.reach || f.clicks), 'pct', '课程案例 10%'],
      ['cpl', 'CPL 线索成本', '转化效率', safeDiv(f.spend, f.leads), 'yuan', '与客单价毛利对照'],
      ['cpa', 'CPA 行动成本', '转化效率', safeDiv(f.spend, f.deals), 'yuan', ''],
      ['cac', 'CAC 新客获取成本', '商业效率', safeDiv(f.spend, f.deals), 'yuan', '仅广告口径'],
      ['roas', 'ROAS（投放ROI）', '商业效率', f.spend > 0 ? revenue / f.spend : null, 'x', '只算投放口径']
    ];
    if (f.grossRate > 0) {
      defs.push(['gp', '毛利', '商业效率', gross, 'yuan', '毛利率 ' + f.grossRate + '%']);
      defs.push(['profit', '利润（毛利−广告费）', '商业效率', profit, 'yuan', '毛利 − 广告费']);
    }
    const metrics = defs.filter((d) => d[3] != null).map(([key, name, layer, value, fmt, ref]) => ({
      key, name, layer, value, ref, display: fmt === 'pct' ? pct(value) + '%' : fmt === 'x' ? Math.round(value * 100) / 100 + 'x' : '¥' + Math.round(value * 100) / 100
    }));

    const diagnostics = [];
    const add = (level, title, detail) => diagnostics.push({ level, title, detail });
    if (f.impressions > 0 && f.impressions < 1000) add('block', '数据量级不足，先放大漏斗开口', '曝光不足 1000 时无法支撑任何优化结论。唯一动作：先把曝光做到 1 万、10 万，再谈优化。');
    if (f.impressions >= 1000 && rates.ctr != null && rates.ctr < 0.01) add('high', '曝光少 → 优先排查渠道分发与覆盖人群', '检查：渠道选对了吗？定向太窄吗？预算够吗？');
    if (f.impressions >= 1000 && rates.ctr != null && rates.ctr >= 0.01 && rates.ctr < 0.03) add('high', '曝光高点击少 → 查人群匹配、标题与素材', 'CTR < 3%：素材衰减了吗？标题钩子对不上人群吗？');
    if (f.clicks >= 50 && rates.reachRate != null && rates.reachRate < 0.7) add('high', '点击多到达少 → 查链路', '加载速度太慢、跳转 bug、落地页前多了一步。');
    if (f.trials && rates.trialRate != null && rates.trialRate < 0.1) add('mid', '到达多试用少 → 查产品价值、页面与体验门槛', '页面有没有讲清价值？体验门槛是不是太高？');
    if (f.leads >= 10 && rates.leadRate != null && rates.leadRate < 0.1) add('high', '试用/线索多成交少 → 查产品效果、价格与信任', '价格 objections？案例与信任背书不够？');
    if (f.roas >= 2 && profit != null && profit < 0) add('block', '有收入但亏损 → 毛利率问题，不是投放问题', 'ROAS 已不低仍亏损，说明产品成本/定价/交付成本太高。');
    if (f.roas < 1.5 && f.leads >= 10) add('mid', 'ROAS 偏低 → 查获客成本与转化率', '对比 CPL/CPA 与同行；精准度不够则收窄人群。');

    const actions = [];
    if (f.impressions >= 100 && f.impressions < 1000) actions.push('先把大漏斗开口做大：曝光量级不够，铺量或小额加热先把数据跑起来');
    if (diagnostics.length >= 3) actions.push('多环节异常：按优先级一次只调一件事，验证后再调下一件');
    if (rates.ctr != null && rates.ctr < 0.03) actions.push('换标题钩子或收窄人群包：CTR 低通常是素材与人群不匹配');
    if (rates.reachRate != null && rates.reachRate < 0.7) actions.push('压缩链路：落地页加载、跳转步骤，一步直达转化动作');
    if (rates.leadRate != null && rates.leadRate < 0.1) actions.push('降低体验门槛 / 强化页面价值：先用最小可体验结果留资');
    if (rates.closeRate != null && rates.closeRate < 0.1) actions.push('补信任型与转化型内容：案例、真实过程、直接体验结果');
    if (f.grossRate > 0 && profit != null && profit < 0) actions.push('先算细账再投钱：毛利率或定价有问题，投放优化解决不了产品成本');
    if (!actions.length) actions.push('漏斗健康：继续放大投放量级，同时保持每天读数（流量/转化/商业三层效率）');
    actions.push('每天拉 10-20 项核心数据看三层效率：流量效率看触达、转化效率看行动、商业效率看回报');

    return {
      ok: true, parsedFrom, funnel: f,
      metrics,
      funnelRates: {
        ctr: pct(rates.ctr || 0), reachRate: rates.reachRate == null ? null : pct(rates.reachRate),
        trialRate: rates.trialRate == null ? null : pct(rates.trialRate),
        leadRate: rates.leadRate == null ? null : pct(rates.leadRate),
        closeRate: rates.closeRate == null ? null : pct(rates.closeRate)
      },
      diagnostics, actions,
      principles: ['数据量级太小不支撑优化', '控制变量：一次只调一件事', '毛利率决定成败']
    };
  }

  function recommendChannels(data) {
    if (!data || !data.product) throw new Error('请描述你的产品/服务');
    const state = (KB.needState || []).find((s) => s.key === data.needState) || (KB.needState || [])[2];
    const scored = (KB.channels || []).map((c) => {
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
      if (data.decision === 'long' && type === 'b' && c.key === 'industry') s += 8;
      if (data.decision === 'short' && ['seo', 'douyin', 'xhs'].includes(c.key)) s += 8;
      if (data.industry && /制造|工业|B2B|企业|配件|型材|建材/.test(data.industry) && c.key === 'industry') s += 10;
      if (data.industry && /本地|实体|门店|餐饮|美容/.test(data.industry) && c.key === 'local') s += 15;
      return Object.assign({}, c, { rawScore: s, score: Math.max(5, Math.min(98, Math.round(s))) });
    }).sort((a, b) => b.rawScore - a.rawScore);
    return {
      ok: true, product: String(data.product).slice(0, 200), industry: data.industry || '',
      customerType: data.customerType || '', needState: state,
      principle: '先看人 → 再看方式 → 最后看平台。平台是结论，不是选择。',
      fiveOnes: (KB.firstChannel || {}).fiveOnes || [],
      fourQuestions: (KB.firstChannel || {}).fourQuestions || [],
      recommended: scored.slice(0, 3), alternates: scored.slice(3, 6),
      verifyTarget: (KB.firstChannel || {}).verifyTarget || '',
      contentPlan: KB.contentTypes || [], allocation: KB.allocation || [],
      profileDims: KB.profileDims || [],
      audience: KB.lesson2 || null,
      lesson3: KB.lesson3 || null,
      aiPrompt: ((KB.firstChannel || {}).aiPrompt || '').replace('___', String(data.product).slice(0, 60)),
      reminders: ['获客动作四步必到转化：触达 → 沟通 → 试用 → 转化', '投流是最后一步：小额验证跑通后才放大']
    };
  }

  window.LeadEngine = { analyze, recommendChannels };
})();
