/* 选题后台：登录 / 增删改 / 焦点位切换 */
(function () {
  'use strict';
  const { esc, api, post, toast, scoreColor, angleOf, statusOf } = window.HG;

  const TOKEN_KEY = 'hg_admin_token';
  let token = localStorage.getItem(TOKEN_KEY) || '';
  let ANGLES = [];
  let editingId = '';

  const $ = (id) => document.getElementById(id);
  const loginBox = $('loginBox'), panel = $('panel');

  function authHeaders(extra) {
    return Object.assign({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, extra || {});
  }
  async function req(url, method, body) {
    const res = await fetch(url, { method, headers: authHeaders(), body: body ? JSON.stringify(body) : undefined });
    if (!res.ok) {
      let msg = '请求失败 ' + res.status;
      try { const j = await res.json(); if (j && j.error) msg = j.error; } catch (e) { /* ignore */ }
      throw new Error(msg);
    }
    return res.json();
  }

  /* ---------- 登录 ---------- */
  async function login() {
    const pwd = $('pwd').value;
    if (!pwd) { toast('请输入密码'); return; }
    try {
      const r = await post('/api/admin/login', { password: pwd });
      token = r.token;
      localStorage.setItem(TOKEN_KEY, token);
      enterPanel();
      toast('登录成功');
    } catch (e) {
      toast('登录失败：' + e.message);
    }
  }
  async function enterPanel() {
    try {
      await api('/api/admin/verify', { headers: { Authorization: 'Bearer ' + token } });
    } catch (e) {
      token = ''; localStorage.removeItem(TOKEN_KEY);
      loginBox.style.display = ''; panel.style.display = 'none';
      toast('登录已过期，请重新登录');
      return;
    }
    loginBox.style.display = 'none';
    panel.style.display = '';
    loadList();
  }

  /* ---------- 表单 ---------- */
  function fillForm(t) {
    editingId = t ? t.id : '';
    $('formTitle').textContent = t ? '编辑选题：' + t.title : '新增选题';
    $('fTitle').value = t ? t.title : '';
    $('fAngle').value = t ? t.angle : ANGLES[0].key;
    $('fPlatform').value = t ? t.platform : '抖音';
    $('fIndustry').value = t ? t.industry : '美妆个护';
    $('fHook').value = t ? t.hook : '';
    $('fOutline').value = t ? (t.outline || []).join('\n') : '';
    $('fTags').value = t ? (t.tags || []).join(', ') : '';
    $('fHeat').value = t ? t.heat : 75;
    $('fComp').value = t ? t.competition : 'mid';
    $('sSpread').value = t ? t.scores.spread : 75;
    $('sEmotion').value = t ? t.scores.emotion : 75;
    $('sTiming').value = t ? t.scores.timing : 70;
    $('sDiff').value = t ? t.scores.diff : 75;
    $('sMoney').value = t ? t.scores.money : 70;
    $('fOwner').value = t ? (t.owner || '') : '';
    $('fDeadline').value = t ? (t.deadline || '').slice(0, 10) : '';
    $('fStatus').value = t ? t.status : 'pending';
    $('fFocus').checked = t ? !!t.focus : false;
    $('fWindow').value = t ? t.window : '7 天';
    $('fNote').value = t ? (t.note || '') : '';
    $('btnSave').textContent = t ? '保存修改' : '保存选题';
  }

  function collect() {
    const n = (id) => Math.max(0, Math.min(100, Number($(id).value) || 0));
    const winMap = { '24 小时': 24, '48 小时': 48, '72 小时': 72, '7 天': 168, '30 天': 720, '常青': 720 };
    const win = $('fWindow').value;
    return {
      title: $('fTitle').value.trim(),
      angle: $('fAngle').value,
      platform: $('fPlatform').value,
      industry: $('fIndustry').value,
      hook: $('fHook').value.trim(),
      outline: $('fOutline').value.split('\n').map((s) => s.trim()).filter(Boolean),
      tags: $('fTags').value.split(/[,，]/).map((s) => s.trim()).filter(Boolean),
      heat: n('fHeat'),
      competition: $('fComp').value,
      window: win,
      windowHours: winMap[win] || 168,
      scores: { spread: n('sSpread'), emotion: n('sEmotion'), timing: n('sTiming'), diff: n('sDiff'), money: n('sMoney') },
      owner: $('fOwner').value.trim(),
      deadline: $('fDeadline').value.trim() ? new Date($('fDeadline').value.trim()).toISOString() : '',
      status: $('fStatus').value,
      focus: $('fFocus').checked,
      note: $('fNote').value.trim()
    };
  }

  async function save() {
    const data = collect();
    if (!data.title) { toast('请填写选题标题'); return; }
    try {
      if (editingId) {
        await req('/api/admin/topics/' + encodeURIComponent(editingId), 'PUT', data);
        toast('已保存修改');
      } else {
        await req('/api/admin/topics', 'POST', data);
        toast('选题已入库');
      }
      fillForm(null);
      loadList();
    } catch (e) {
      toast('保存失败：' + e.message);
    }
  }

  /* ---------- 列表 ---------- */
  async function loadList() {
    const a = $('fFilterAngle').value;
    try {
      const r = await api('/api/topics?limit=500&sort=score' + (a ? '&angle=' + a : ''));
      const list = r.topics;
      $('tCount').textContent = `(${list.length} 条)`;
      $('tbody').innerHTML = list.map((t) => {
        const an = angleOf(t.angle);
        const st = statusOf(t.status);
        return `<tr>
          <td class="t"><b>${esc(t.title)}</b>${t.focus ? ' <span class="chip rd">焦点</span>' : ''}
            <div class="faint" style="max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.hook)}</div></td>
          <td><span class="chip" style="color:${an.color};border-color:${an.color}55">${an.icon} ${esc(an.name)}</span></td>
          <td class="faint">${esc(t.platform)} · ${esc(t.industry)}</td>
          <td><b style="color:${scoreColor(t.score)}">${t.score}</b></td>
          <td>${t.votes}</td>
          <td><span class="chip ${st.cls}">${esc(st.label)}</span></td>
          <td>
            <div class="row-actions">
              <button class="mini" data-edit="${esc(t.id)}">编辑</button>
              <button class="mini" data-focus="${esc(t.id)}">${t.focus ? '取消焦点' : '设焦点'}</button>
              <button class="mini danger" data-del="${esc(t.id)}">删除</button>
            </div>
          </td>
        </tr>`;
      }).join('') || '<tr><td colspan="7" class="faint">暂无选题</td></tr>';
    } catch (e) {
      toast('加载失败：' + e.message);
    }
  }

  /* ---------- 事件 ---------- */
  $('btnLogin').addEventListener('click', login);
  $('pwd').addEventListener('keydown', (e) => { if (e.key === 'Enter') login(); });
  $('btnSave').addEventListener('click', save);
  $('btnCancel').addEventListener('click', () => fillForm(null));
  $('btnReload').addEventListener('click', loadList);
  $('fFilterAngle').addEventListener('change', loadList);

  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button[data-edit], button[data-del], button[data-focus]');
    if (!b) return;
    const id = b.getAttribute('data-edit') || b.getAttribute('data-del') || b.getAttribute('data-focus');
    if (b.hasAttribute('data-edit')) {
      try {
        const t = await api('/api/topics/' + encodeURIComponent(id));
        fillForm(t);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (err) { toast(err.message); }
      return;
    }
    if (b.hasAttribute('data-focus')) {
      try {
        const t = await api('/api/topics/' + encodeURIComponent(id));
        await req('/api/admin/topics/' + encodeURIComponent(id), 'PUT', { focus: !t.focus });
        toast(t.focus ? '已取消焦点位' : '已设为焦点位');
        loadList();
      } catch (err) { toast(err.message); }
      return;
    }
    if (b.hasAttribute('data-del')) {
      if (!confirm('确定删除这条选题？')) return;
      try {
        await req('/api/admin/topics/' + encodeURIComponent(id), 'DELETE');
        toast('已删除');
        loadList();
      } catch (err) { toast(err.message); }
    }
  });

  /* ---------- 初始化 ---------- */
  (async function init() {
    try {
      const r = await api('/api/angles');
      ANGLES = r.angles;
      $('fAngle').innerHTML = ANGLES.map((a) => `<option value="${a.key}">${a.icon} ${esc(a.name)}</option>`).join('');
      $('fFilterAngle').innerHTML = '<option value="">全部角度</option>' +
        ANGLES.map((a) => `<option value="${a.key}">${a.icon} ${esc(a.name)}</option>`).join('');
    } catch (e) { /* ignore */ }
    if (token) enterPanel();
  })();
})();
