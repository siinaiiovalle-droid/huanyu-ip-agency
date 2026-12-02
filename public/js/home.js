/* 首页：投流战报 / 渠道矩阵 / 选题会栏目入口 / 案例预览 */
(async function () {
  'use strict';
  const { esc, api, angleOf, scoreColor } = window.HG;

  const adsPanel = document.getElementById('adsPanel');
  const adsDate = document.getElementById('adsDate');
  const channelList = document.getElementById('channelList');
  const topicMini = document.getElementById('topicMini');
  const casesBox = document.getElementById('homeCases');

  /* ---------- 投流战报 ---------- */
  try {
    const d = await api('/api/dashboard');
    const a = d.ads;
    if (a) {
      if (adsDate) adsDate.textContent = a.date || '实时';
      adsPanel.innerHTML = `
        <div class="grid g2" style="gap:9px;margin-bottom:12px">
          <div class="stat" style="padding:12px"><b style="font-size:21px">${(a.spendToday / 10000).toFixed(1)} 万</b><span>今日消耗</span></div>
          <div class="stat" style="padding:12px"><b style="font-size:21px">${a.roi}</b><span>整体 ROI</span></div>
          <div class="stat" style="padding:12px"><b style="font-size:21px">${a.runningPlans}</b><span>在跑计划</span></div>
          <div class="stat" style="padding:12px"><b style="font-size:21px">¥${a.cpa}</b><span>平均转化成本</span></div>
        </div>
        <div class="faint" style="margin-bottom:6px">在跑账户 ${a.accounts} 个 · 直播间千次观看成交额 ¥${a.gpm}</div>
        <div class="faint" style="margin:12px 0 6px">跑量素材 TOP</div>
        ${(a.topCreatives || []).map((c, i) => `
          <div class="hp-row">
            <span class="rank">${i + 1}</span>
            <span class="name">${esc(c.name)}</span>
            <span class="bar"><i style="width:${Math.min(100, c.roi * 18)}%"></i></span>
            <span class="sc" style="color:var(--gold)">${c.roi}</span>
          </div>`).join('')}`;

      const maxShare = Math.max(...a.channels.map((c) => c.share));
      channelList.innerHTML = a.channels.map((c) => `
        <div class="hp-row" style="padding:13px 14px">
          <span class="name" style="flex:0 0 92px;font-weight:700">${esc(c.name)}</span>
          <span class="bar" style="flex:1;width:auto"><i style="width:${(c.share / maxShare) * 100}%;background:linear-gradient(120deg,#ffd24d,#ff9d3d)"></i></span>
          <span class="faint" style="width:96px">${esc(c.note)}</span>
          <span class="sc" style="color:var(--gold);width:52px">ROI ${c.roi}</span>
        </div>`).join('');
    }
  } catch (e) {
    if (adsPanel) adsPanel.innerHTML = '<div class="faint">战报加载失败</div>';
  }

  /* ---------- 选题会栏目（首页只做入口） ---------- */
  try {
    const b = await api('/api/topics/board');
    topicMini.innerHTML = b.hot.slice(0, 4).map((t, i) => {
      const an = angleOf(t.angle);
      return `<a class="hp-row" href="/topics.html" style="text-decoration:none">
        <span class="rank">${i + 1}</span>
        <span class="name" title="${esc(t.title)}">${an.icon} ${esc(t.title)}</span>
        <span class="bar"><i style="width:${t.score}%"></i></span>
        <span class="sc" style="color:${scoreColor(t.score)}">${t.score}</span>
      </a>`;
    }).join('') + `<div class="faint" style="text-align:center;margin-top:4px">在库 ${b.stats.total} 条 · 焦点位 ${b.stats.focus} 条</div>`;
  } catch (e) {
    if (topicMini) topicMini.innerHTML = '<div class="faint">选题加载失败</div>';
  }

  /* ---------- 案例预览 ---------- */
  try {
    const c = await api('/api/cases');
    const list = (c.cases || []).slice(0, 3);
    casesBox.innerHTML = list.map((x) => `
      <a class="card" href="/cases.html">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
          <span class="chip cy">${esc(x.industry)}</span>
          <span class="chip">${esc(x.period)}</span>
        </div>
        <h3 style="font-size:17px;line-height:1.5">${esc(x.title)}</h3>
        <p class="muted" style="font-size:13.5px">${esc(x.client)}</p>
        <div style="display:flex;gap:14px;margin-top:14px;flex-wrap:wrap">
          ${(x.results || []).slice(0, 2).map((r) => `<div><b style="font-size:19px" class="grad-text">${esc(r.v)}</b><div class="faint">${esc(r.k)}</div></div>`).join('')}
        </div>
      </a>`).join('');
  } catch (e) {
    casesBox.innerHTML = '<div class="empty">案例加载失败</div>';
  }
})();
