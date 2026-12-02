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
    const res = await fetch(url, opts);
    if (!res.ok) {
      let msg = '请求失败 ' + res.status;
      try { const j = await res.json(); if (j && j.error) msg = j.error; } catch (e) { /* ignore */ }
      throw new Error(msg);
    }
    return res.json();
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
