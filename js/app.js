/* 全站公共脚本：导航 / 请求 / 提示 / 工具 */
(function () {
  'use strict';

  /* ---------- DOM ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ---------- 请求 ---------- */
  async function api(url, opts) {
    try {
      const res = await fetch(url, opts);
      if (!res.ok) {
        let msg = '请求失败 ' + res.status;
        try { const j = await res.json(); if (j && j.error) msg = j.error; } catch (e) { /* ignore */ }
        throw new Error(msg);
      }
      return res.json();
    } catch (err) {
      const data = staticFallback(url, opts);
      if (data) return data; // GitHub Pages 无后端：静态数据兜底
      throw err;
    }
  }
  /** Pages 静态版：只处理 GET 读取类接口；写入类操作仍会抛错 */
  function staticFallback(url, opts) {
    const K = window.KB_STATIC;
    if (!K || (opts && opts.method && opts.method !== 'GET')) return null;
    const u = new URL(url, location.href);
    const p = u.pathname;
    const V = window.VIEWS_STATIC || {};
    // 注意：topic.views 原本是播放量（数字），renderMv 需要的是七角度数组，这里覆盖为 views 数组
    const withViews = (t) => t ? Object.assign({}, t, { angleViews: (V[t.id] || {}).views || [], views: (V[t.id] || {}).views || [] }) : t;
    const sorted = (K.topics || []).slice().sort((a, b) => b.score - a.score);
    if (p === '/api/dashboard') {
      return { updatedAt: '静态版', ads: K.dashboard && K.dashboard.ads, ip: K.dashboard && K.dashboard.ip,
        topics: { total: K.topics.length, focus: K.topics.filter((t) => t.focus).length,
          approved: K.topics.filter((t) => t.status !== 'pending' && t.status !== 'dropped').length } };
    }
    if (p === '/api/cases') {
      const industry = u.searchParams.get('industry') || '';
      const list = industry ? (K.casesList || []).filter((c) => c.industry === industry) : (K.casesList || []);
      return { total: list.length, cases: list };
    }
    if (p === '/api/angles') {
      return { angles: Object.keys(ANGLE_META).map((k) => ({ key: k, name: ANGLE_META[k].name, icon: ANGLE_META[k].icon, color: ANGLE_META[k].color })), weights: {} };
    }
    if (p === '/api/topics/board') {
      const byAngle = Object.keys(ANGLE_META).map((a) => {
        const arr = sorted.filter((t) => t.angle === a);
        return { angle: a, name: ANGLE_META[a].name, icon: ANGLE_META[a].icon, color: ANGLE_META[a].color,
          count: arr.length, avgScore: arr.length ? Math.round(arr.reduce((s, t) => s + t.score, 0) / arr.length * 10) / 10 : 0,
          top: arr[0] || null };
      });
      return { updatedAt: '静态版', spotlight: withViews(sorted.find((t) => t.focus) || sorted[0] || null),
        stats: { total: sorted.length, focus: sorted.filter((t) => t.focus).length,
          approved: sorted.filter((t) => t.status !== 'pending' && t.status !== 'dropped').length,
          avgScore: sorted.length ? Math.round(sorted.reduce((s, t) => s + t.score, 0) / sorted.length * 10) / 10 : 0,
          totalVotes: sorted.reduce((s, t) => s + (t.votes || 0), 0),
          hot24h: sorted.filter((t) => (t.windowHours || 0) <= 24).length },
        focus: sorted.filter((t) => t.focus).slice(0, 6), hot: sorted.slice(0, 12), byAngle };
    }
    if (p === '/api/topics') {
      let list = sorted;
      const q = u.searchParams.get('q') || '';
      const angle = u.searchParams.get('angle') || '';
      const platform = u.searchParams.get('platform') || '';
      const industry = u.searchParams.get('industry') || '';
      const status = u.searchParams.get('status') || '';
      if (angle) list = list.filter((t) => t.angle === angle);
      if (platform) list = list.filter((t) => t.platform === platform);
      if (industry) list = list.filter((t) => t.industry === industry);
      if (status) list = list.filter((t) => t.status === status);
      if (u.searchParams.get('focus') === '1') list = list.filter((t) => t.focus);
      if (q) list = list.filter((t) => [t.title, t.hook, t.industry, (t.tags || []).join(' ')].join(' ').toLowerCase().includes(q.toLowerCase()));
      return { total: list.length, sort: 'score', topics: list.slice(0, Number(u.searchParams.get('limit')) || 200) };
    }
    const views = p.match(/^\/api\/topics\/([^/]+)\/views$/);
    if (views) {
      const id = decodeURIComponent(views[1]);
      const t = (K.topics || []).find((x) => x.id === id);
      return (V[id] || (t ? { id, title: t.title, angle: t.angle, score: t.score, platform: t.platform, industry: t.industry, focus: t.focus, views: [] } : null));
    }
    const detail = p.match(/^\/api\/topics\/([^/]+)$/);
    if (detail) {
      const t = (K.topics || []).find((x) => x.id === decodeURIComponent(detail[1]));
      return t ? withViews(t) : null;
    }
    return null;
  }
  async function post(url, body) {
    return api(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    });
  }

  /* ---------- 提示 ---------- */
  let toastTimer = null;
  function toast(msg) {
    let el = document.querySelector('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
  }

  /* ---------- 评分与颜色 ---------- */
  function scoreColor(score) {
    if (score >= 88) return '#ff5c5c';
    if (score >= 82) return '#ffd24d';
    if (score >= 76) return '#4dd4ff';
    return '#7c8cff';
  }
  function scoreLevel(score) {
    if (score >= 88) return 'S 级 · 重点押注';
    if (score >= 82) return 'A 级 · 优先排期';
    if (score >= 76) return 'B 级 · 正常排期';
    return 'C 级 · 观察池';
  }
  const ANGLE_META = {
    trend: { name: '热点势能', icon: '🔥', color: '#ff5c5c' },
    emotion: { name: '情绪共鸣', icon: '💗', color: '#ff6fa5' },
    conflict: { name: '争议对立', icon: '⚔️', color: '#ffa53d' },
    contrast: { name: '认知反差', icon: '🔄', color: '#4dd4ff' },
    audience: { name: '人群细分', icon: '👥', color: '#7c8cff' },
    scenario: { name: '场景刚需', icon: '🎬', color: '#5ce0b0' },
    conversion: { name: '变现导向', icon: '💰', color: '#ffd24d' }
  };
  const STATUS_META = {
    pending: { label: '待过会', cls: '' },
    approved: { label: '已过会', cls: 'cy' },
    production: { label: '制作中', cls: 'gd' },
    published: { label: '已发布', cls: 'gn' },
    dropped: { label: '已淘汰', cls: '' }
  };
  function angleOf(k) { return ANGLE_META[k] || { name: k || '其他', icon: '•', color: '#9aa4bd' }; }
  function statusOf(k) { return STATUS_META[k] || { label: k || '待过会', cls: '' }; }

  /* ---------- 本地投票记录（一人一票） ---------- */
  const VOTE_KEY = 'hg_voted_topics';
  function votedSet() {
    try { return new Set(JSON.parse(localStorage.getItem(VOTE_KEY) || '[]')); } catch (e) { return new Set(); }
  }
  function markVoted(id) {
    const s = votedSet();
    s.add(id);
    localStorage.setItem(VOTE_KEY, JSON.stringify(Array.from(s)));
  }

  /* ---------- 导航 ---------- */
  function initNav() {
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach((a) => {
      const href = a.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) a.classList.add('on');
    });
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (toggle && links) {
      toggle.addEventListener('click', () => links.classList.toggle('on'));
    }
  }

  window.HG = { esc, api, post, toast, scoreColor, scoreLevel, angleOf, statusOf, votedSet, markVoted, ANGLE_META, STATUS_META };
  document.addEventListener('DOMContentLoaded', initNav);
})();
