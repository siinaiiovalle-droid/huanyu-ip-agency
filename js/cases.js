/* 案例战绩列表 */
(async function () {
  'use strict';
  const { esc, api } = window.HG;
  const box = document.getElementById('caseList');
  const sel = document.getElementById('fIndustry');
  const count = document.getElementById('cCount');
  let ALL = [];

  function render(list) {
    count.textContent = `共 ${list.length} 个案例`;
    box.innerHTML = list.length ? list.map((x) => `
      <div class="card case">
        <div class="body">
          <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px">
            <span class="chip cy">${esc(x.industry)}</span>
            <span class="chip">${esc(x.period)}</span>
            ${(x.platforms || []).map((p) => `<span class="chip">${esc(p)}</span>`).join('')}
          </div>
          <h3>${esc(x.title)}</h3>
          <p class="faint" style="margin-bottom:14px">客户：${esc(x.client)}</p>
          <div style="font-size:13.5px;margin-bottom:14px">
            <div class="muted"><b style="color:var(--red)">难点　</b>${esc(x.challenge)}</div>
          </div>
          <h4 style="font-size:13px;letter-spacing:1.4px;color:var(--cyan);margin:14px 0 8px">我们做了什么</h4>
          <ol style="padding-left:20px;margin:0;font-size:13.5px" class="muted">
            ${(x.actions || []).map((a) => `<li>${esc(a)}</li>`).join('')}
          </ol>
          ${x.quote ? `<p style="margin-top:16px;font-size:14px;color:var(--gold)">“${esc(x.quote)}”</p>` : ''}
        </div>
        <div>
          <div class="kv">
            ${(x.results || []).map((r) => `<div><b class="grad-text">${esc(r.v)}</b><span>${esc(r.k)}</span></div>`).join('')}
          </div>
        </div>
      </div>`).join('') : '<div class="empty">暂无案例</div>';
  }

  try {
    const r = await api('/api/cases');
    ALL = r.cases || [];
    const is = [...new Set(ALL.map((c) => c.industry).filter(Boolean))];
    sel.innerHTML = '<option value="">全部行业</option>' + is.map((i) => `<option>${esc(i)}</option>`).join('');
    render(ALL);
    sel.addEventListener('change', () => {
      const v = sel.value;
      render(v ? ALL.filter((c) => c.industry === v) : ALL);
    });
  } catch (e) {
    box.innerHTML = '<div class="empty">' + esc(e.message) + '</div>';
  }
})();
