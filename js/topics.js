/* 选题会：角度筛选 / 焦点位 / 爆款榜 / 详情抽屉 / 投票 */
(function () {
  'use strict';
  const { esc, api, post, toast, scoreColor, scoreLevel, angleOf, statusOf, votedSet, markVoted } = window.HG;

  const el = {
    board: document.getElementById('board'),
    focus: document.getElementById('focusGrid'),
    angleBar: document.getElementById('angleBar'),
    angleMatrix: document.getElementById('angleMatrix'),
    list: document.getElementById('topicList'),
    platform: document.getElementById('fPlatform'),
    industry: document.getElementById('fIndustry'),
    sort: document.getElementById('fSort'),
    q: document.getElementById('fQ'),
    reset: document.getElementById('fReset'),
    count: document.getElementById('fCount'),
    drawer: document.getElementById('drawer'),
    mask: document.getElementById('mask'),
    drawerBody: document.getElementById('drawerBody'),
    drawerClose: document.getElementById('drawerClose'),
    mvPick: document.getElementById('mvPick'),
    mvSum: document.getElementById('mvSum'),
    mvGrid: document.getElementById('mvGrid')
  };

  let ANGLES = [];        // 角度定义
  let BY_ANGLE = [];      // 各角度统计
  let ALL = [];           // 当前筛选结果
  let angle = '';         // 当前角度
  let MV_LIST = [];       // 一题七看候选选题
  let MV_ID = '';         // 当前拆解的选题 id

  const DIM_LABEL = { spread: '传播', emotion: '情绪', timing: '时效', diff: '差异', money: '变现' };
  const DIM_COLOR = { spread: '#4dd4ff', emotion: '#ff6fa5', timing: '#ffd24d', diff: '#5ce0b0', money: '#7c8cff' };

  function dims(t) {
    return Object.keys(DIM_LABEL).map((k) => `
      <div class="dim">
        <span>${DIM_LABEL[k]}</span>
        <span class="bar"><i style="width:${t.scores[k]}%;background:${DIM_COLOR[k]}"></i></span>
        <span class="v">${t.scores[k]}</span>
      </div>`).join('');
  }

  function topicCard(t) {
    const a = angleOf(t.angle);
    const st = statusOf(t.status);
    const voted = votedSet().has(t.id);
    return `<div class="topic ${t.focus ? 'is-focus' : ''}" data-id="${esc(t.id)}">
      <div class="score-box">
        <b style="color:${scoreColor(t.score)}">${t.score}</b>
        <span>爆款指数</span>
      </div>
      <div class="topic-main">
        <h3>${t.focus ? '<span style="color:var(--red)">[焦点] </span>' : ''}${esc(t.title)}</h3>
        <p class="topic-hook">“${esc(t.hook)}”</p>
        <div class="topic-meta">
          <span class="chip" style="color:${a.color};border-color:${a.color}55;background:${a.color}18">${a.icon} ${esc(a.name)}</span>
          <span class="chip">${esc(t.platform)}</span>
          <span class="chip">${esc(t.industry)}</span>
          <span class="chip ${st.cls}">${esc(st.label)}</span>
          <span class="chip">🔥 热度 ${t.heat}</span>
          <span class="chip">⏳ ${esc(t.window)}</span>
        </div>
      </div>
      <div class="topic-side">
        <div class="dims">${dims(t)}</div>
        <button class="vote-btn ${voted ? 'done' : ''}" data-vote="${esc(t.id)}">▲ ${t.votes}</button>
      </div>
    </div>`;
  }

  function renderList(list) {
    ALL = list;
    el.count.textContent = `共 ${list.length} 条选题`;
    el.list.innerHTML = list.length
      ? list.map(topicCard).join('')
      : '<div class="empty">这个角度下暂时还没有选题，去后台录入一条 →</div>';
  }

  async function loadList() {
    const params = new URLSearchParams();
    if (angle) params.set('angle', angle);
    if (el.platform.value) params.set('platform', el.platform.value);
    if (el.industry.value) params.set('industry', el.industry.value);
    params.set('sort', el.sort.value);
    if (el.q.value.trim()) params.set('q', el.q.value.trim());
    try {
      const r = await api('/api/topics?' + params.toString());
      renderList(r.topics);
    } catch (e) {
      el.list.innerHTML = '<div class="empty">' + esc(e.message) + '</div>';
    }
  }

  function renderAngles() {
    el.angleBar.innerHTML =
      `<button class="angle-btn ${angle === '' ? 'on' : ''}" data-angle="" style="${angle === '' ? 'background:linear-gradient(120deg,#4dd4ff,#7c8cff)' : ''}">全部角度 <span class="cnt">${BY_ANGLE.reduce((s, a) => s + a.count, 0)}</span></button>` +
      BY_ANGLE.map((a) => {
        const on = angle === a.angle;
        return `<button class="angle-btn ${on ? 'on' : ''}" data-angle="${a.angle}"
          style="${on ? 'background:' + a.color + ';box-shadow:0 8px 22px ' + a.color + '44' : ''}">
          <span class="dot" style="background:${a.color}"></span>${a.icon} ${esc(a.name)}
          <span class="cnt">${a.count}</span></button>`;
      }).join('');

    el.angleMatrix.innerHTML = ANGLES.map((a) => {
      const stat = BY_ANGLE.find((x) => x.angle === a.key) || { count: 0, avgScore: 0 };
      return `<div class="mx">
        <div class="top">
          <span class="ic" style="background:${a.color}22;border:1px solid ${a.color}55">${a.icon}</span>
          <b>${esc(a.name)}</b>
        </div>
        <p>${esc(a.desc)}</p>
        <div class="ask">${esc(a.ask)}</div>
        <div class="foot"><span>在库 ${stat.count} 条</span><span style="color:${scoreColor(stat.avgScore)}">均值 ${stat.avgScore}</span></div>
      </div>`;
    }).join('');
  }

  async function loadBoard() {
    try {
      const [board, ang] = await Promise.all([api('/api/topics/board'), api('/api/angles')]);
      ANGLES = ang.angles;
      BY_ANGLE = board.byAngle.map((b) => {
        const def = ANGLES.find((a) => a.key === b.angle) || {};
        return Object.assign({}, b, { icon: def.icon || b.icon, color: def.color || b.color, desc: def.desc, ask: def.ask });
      });

      const s = board.stats;
      el.board.innerHTML = [
        ['在库选题', s.total, 'var(--cyan)'],
        ['焦点位', s.focus, 'var(--red)'],
        ['已过会', s.approved, 'var(--green)'],
        ['平均爆款指数', s.avgScore, 'var(--gold)'],
        ['累计票数', s.totalVotes, 'var(--violet)']
      ].map(([k, v, c]) => `<div class="kpi"><b style="color:${c}">${v}</b><span>${k}</span></div>`).join('');

      el.focus.innerHTML = board.focus.length
        ? board.focus.map((t) => {
          const a = angleOf(t.angle);
          return `<div class="focus-card" data-id="${esc(t.id)}" style="cursor:pointer">
            <span class="tag">FOCUS · ${t.score}</span>
            <div style="display:flex;gap:7px;flex-wrap:wrap;margin:12px 0 10px">
              <span class="chip" style="color:${a.color};border-color:${a.color}55">${a.icon} ${esc(a.name)}</span>
              <span class="chip">${esc(t.platform)}</span>
              <span class="chip">⏳ ${esc(t.window)}</span>
            </div>
            <h3 style="font-size:16.5px;line-height:1.5">${esc(t.title)}</h3>
            <p class="muted" style="font-size:13.5px">“${esc(t.hook)}”</p>
            <div class="dims" style="margin-top:14px">${dims(t)}</div>
            ${t.note ? `<p class="faint" style="margin-top:12px">📌 ${esc(t.note)}</p>` : ''}
          </div>`;
        }).join('')
        : '<div class="empty" style="grid-column:1/-1">今天还没有焦点选题</div>';

      renderAngles();
      if (board.spotlight) { MV_ID = board.spotlight.id; renderMv(board.spotlight); }
    } catch (e) {
      el.board.innerHTML = '<div class="empty" style="grid-column:1/-1">' + esc(e.message) + '</div>';
    }
  }

  /* ---------- 一题七看：同一条选题的七个角度阐述 ---------- */
  function renderMvPick() {
    el.mvPick.innerHTML = MV_LIST.map((t) => `
      <button class="mv-chip ${t.id === MV_ID ? 'on' : ''}" data-mv="${esc(t.id)}">
        <b style="color:${scoreColor(t.score)}">${t.score}</b>${esc(t.title.length > 16 ? t.title.slice(0, 16) + '…' : t.title)}
        ${t.focus ? '<span class="fd">焦点</span>' : ''}
      </button>`).join('');
  }

  function mvCard(v, i) {
    const tags = [
      v.isBest ? '<span class="mv-badge best">最优解</span>' : '',
      v.isMain ? '<span class="mv-badge main">当前主攻</span>' : '',
      v.source === 'manual' ? '<span class="mv-badge">人工撰写</span>' : ''
    ].join('');
    return `<div class="mv-card ${v.isBest ? 'best' : ''} ${v.isMain ? 'main' : ''}" style="--c:${v.color}">
      <span class="mv-no">${String(i + 1).padStart(2, '0')}</span>
      <div class="mv-top">
        <span class="mv-ic" style="background:${v.color}22;border:1px solid ${v.color}55">${v.icon}</span>
        <b>${esc(v.name)}</b>
        <span class="mv-fit" style="color:${scoreColor(v.fit)}">${v.fit}</span>
      </div>
      <div class="mv-bar"><i style="width:${v.fit}%;background:${v.color}"></i></div>
      ${tags ? `<div class="mv-badges">${tags}</div>` : ''}
      <h4 class="mv-title">${esc(v.headline)}</h4>
      <p class="mv-hook">“${esc(v.hook)}”</p>
      <ol class="mv-ol">${(v.outline || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      <p class="mv-why"><b>为什么这么切</b>${esc(v.why)}</p>
      ${v.platformTip ? `<p class="mv-tip">🧭 ${esc(v.platformTip)}</p>` : ''}
      <p class="mv-ask">${esc(v.ask)}</p>
    </div>`;
  }

  function renderMv(r) {
    const views = (r.views || []).slice().sort((a, b) => b.fit - a.fit);
    const best = views.find((v) => v.isBest) || views[0];
    const main = views.find((v) => v.isMain);
    el.mvSum.innerHTML = `
      <div class="mv-sum-l">
        <span class="chip">正在拆解</span>
        <h3>${esc(r.title)}</h3>
        <p class="faint" style="font-size:13px">${esc(r.platform || '')} · ${esc(r.industry || '')} · 爆款指数 ${r.score}</p>
      </div>
      <div class="mv-sum-r">
        <div><span class="faint">当前主攻角度</span><b style="color:${main ? main.color : 'var(--text-dim)'}">${main ? main.icon + ' ' + esc(main.name) : '未指定'}</b></div>
        <div><span class="faint">七角度最优解</span><b style="color:var(--gold)">${best ? best.icon + ' ' + esc(best.name) + ' · ' + best.fit : '-'}</b></div>
        <div><span class="faint">结论</span><b>${best && main && best.angle !== main.angle
          ? '建议改用「' + esc(best.name) + '」，适配分高 ' + (best.fit - (main.fit || 0)) + ' 分'
          : '主攻角度与最优解一致，按原计划拍'}</b></div>
      </div>`;
    el.mvGrid.innerHTML = views.map(mvCard).join('');
    const c = document.getElementById('mvCount');
    if (c) c.textContent = views.length + ' 个角度';
  }

  async function loadMulti(id) {
    MV_ID = id;
    renderMvPick();
    el.mvGrid.innerHTML = '<div class="empty" style="grid-column:1/-1">正在拆解七个角度…</div>';
    try {
      const r = await api('/api/topics/' + encodeURIComponent(id) + '/views');
      renderMv(r);
    } catch (e) {
      el.mvGrid.innerHTML = '<div class="empty" style="grid-column:1/-1">' + esc(e.message) + '</div>';
    }
  }

  /* ---------- 抽屉 ---------- */
  function openDrawer(id) {
    const t = ALL.find((x) => x.id === id);
    if (!t) return;
    const a = angleOf(t.angle);
    const st = statusOf(t.status);
    const voted = votedSet().has(t.id);
    el.drawerBody.innerHTML = `
      <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:14px">
        <span class="chip" style="color:${a.color};border-color:${a.color}55;background:${a.color}18">${a.icon} ${esc(a.name)}</span>
        <span class="chip">${esc(t.platform)}</span>
        <span class="chip">${esc(t.industry)}</span>
        <span class="chip ${st.cls}">${esc(st.label)}</span>
      </div>
      <h3>${esc(t.title)}</h3>
      <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:6px">
        <b style="font-size:36px;color:${scoreColor(t.score)}">${t.score}</b>
        <span class="muted" style="font-size:13px">${scoreLevel(t.score)}</span>
      </div>
      <div class="dims" style="margin:14px 0 4px">${dims(t)}</div>

      <h4>3 秒钩子</h4>
      <div class="hook-box">“${esc(t.hook)}”</div>

      <h4>脚本结构</h4>
      <ol>${(t.outline || []).map((x) => `<li>${esc(x)}</li>`).join('') || '<li>待补充</li>'}</ol>

      <h4>基础信息</h4>
      <ul>
        <li>热度指数：${t.heat} / 100</li>
        <li>竞争度：${{ low: '低（蓝海）', mid: '中', high: '高（红海）' }[t.competition] || t.competition}</li>
        <li>时效窗口：${esc(t.window)}</li>
        <li>负责人：${esc(t.owner || '待分配')}</li>
        <li>截止：${esc((t.deadline || '').slice(0, 10) || '待定')}</li>
      </ul>

      ${(t.tags || []).length ? `<h4>标签</h4><div style="display:flex;gap:6px;flex-wrap:wrap">${t.tags.map((x) => `<span class="chip">#${esc(x)}</span>`).join('')}</div>` : ''}
      ${t.note ? `<h4>选题会备注</h4><p class="muted" style="font-size:14px">${esc(t.note)}</p>` : ''}

      <div style="margin-top:26px;display:flex;gap:10px;align-items:center">
        <button class="vote-btn ${voted ? 'done' : ''}" id="drawerVote" data-vote="${esc(t.id)}">${voted ? '已投' : '▲ 投它一票'} ${t.votes}</button>
        <button class="mini" data-mvgo="${esc(t.id)}">七角度拆解 →</button>
        <span class="faint">已浏览 ${t.views} 次</span>
      </div>`;
    el.drawer.classList.add('on');
    el.mask.classList.add('on');
  }
  function closeDrawer() {
    el.drawer.classList.remove('on');
    el.mask.classList.remove('on');
  }

  /* ---------- 事件 ---------- */
  async function vote(id, btn) {
    if (votedSet().has(id)) { toast('这条你已经投过票了'); return; }
    try {
      const r = await post('/api/topics/' + encodeURIComponent(id) + '/vote', { delta: 'up' });
      markVoted(id);
      const t = ALL.find((x) => x.id === id);
      if (t) t.votes = r.votes;
      btn.textContent = '已投 ' + r.votes;
      btn.classList.add('done');
      document.querySelectorAll('[data-vote="' + id + '"]').forEach((b) => {
        b.classList.add('done');
        b.textContent = '▲ ' + r.votes;
      });
      toast('投票成功 +1');
    } catch (e) {
      toast('投票失败：' + e.message);
    }
  }

  document.addEventListener('click', (e) => {
    const mvgo = e.target.closest('[data-mvgo]');
    if (mvgo) {
      closeDrawer();
      loadMulti(mvgo.getAttribute('data-mvgo'));
      const anchor = document.getElementById('multi');
      if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const chip = e.target.closest('.mv-chip[data-mv]');
    if (chip) { loadMulti(chip.getAttribute('data-mv')); return; }
    const ab = e.target.closest('.angle-btn');
    if (ab) {
      angle = ab.getAttribute('data-angle');
      renderAngles();
      loadList();
      return;
    }
    const vb = e.target.closest('[data-vote]');
    if (vb) { e.stopPropagation(); vote(vb.getAttribute('data-vote'), vb); return; }
    const card = e.target.closest('.topic[data-id], .focus-card[data-id]');
    if (card) { openDrawer(card.getAttribute('data-id')); return; }
  });

  el.drawerClose.addEventListener('click', closeDrawer);
  el.mask.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });

  [el.platform, el.industry, el.sort].forEach((n) => n.addEventListener('change', loadList));
  let qTimer = null;
  el.q.addEventListener('input', () => {
    clearTimeout(qTimer);
    qTimer = setTimeout(loadList, 260);
  });
  el.reset.addEventListener('click', () => {
    angle = '';
    el.platform.value = ''; el.industry.value = ''; el.sort.value = 'score'; el.q.value = '';
    renderAngles(); loadList();
  });

  /* ---------- 初始化 ---------- */
  (async function init() {
    await loadBoard();
    // 下拉选项从全库提取
    try {
      const r = await api('/api/topics?limit=500');
      const ps = [...new Set(r.topics.map((t) => t.platform).filter(Boolean))];
      const is = [...new Set(r.topics.map((t) => t.industry).filter(Boolean))];
      el.platform.innerHTML = '<option value="">全部平台</option>' + ps.map((p) => `<option>${esc(p)}</option>`).join('');
      el.industry.innerHTML = '<option value="">全部行业</option>' + is.map((p) => `<option>${esc(p)}</option>`).join('');
      MV_LIST = r.topics.slice().sort((a, b) => (b.focus - a.focus) || (b.score - a.score)).slice(0, 10);
      if (MV_ID && !MV_LIST.some((t) => t.id === MV_ID)) {
        const s = r.topics.find((t) => t.id === MV_ID);
        if (s) MV_LIST.unshift(s);
      }
      renderMvPick();
    } catch (e) { /* ignore */ }
    loadList();
  })();
})();
