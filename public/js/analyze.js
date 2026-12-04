'use strict';
/* 获客指标分析工具 */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function fill(demo) {
    $('fSpend').value = demo.spend; $('fImp').value = demo.impressions; $('fClicks').value = demo.clicks;
    $('fReach').value = demo.reach || ''; $('fTrials').value = demo.trials || '';
    $('fLeads').value = demo.leads; $('fDeals').value = demo.deals;
    $('fPrice').value = demo.price; $('fGross').value = demo.grossRate;
  }

  function readForm() {
    const g = (id) => $(id).value.trim();
    return {
      spend: g('fSpend'), impressions: g('fImp'), clicks: g('fClicks'), reach: g('fReach'),
      trials: g('fTrials'), leads: g('fLeads'), deals: g('fDeals'), price: g('fPrice'), grossRate: g('fGross')
    };
  }

  async function analyze(payload) {
    const box = $('result');
    box.style.display = 'block';
    $('metricsGrid').innerHTML = '<div class="muted" style="grid-column:1/-1">正在计算…</div>';
    try {
      let j;
      try {
        const r = await fetch('/api/lead/analyze', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const body = await r.json();
        if (!r.ok || !body.ok) throw new Error(body.error || '分析失败');
        j = body;
      } catch (apiErr) {
        if (!window.LeadEngine) throw apiErr;
        j = window.LeadEngine.analyze(payload); // Pages 无后端时本地计算
      }
      render(j);
    } catch (e) {
      $('metricsGrid').innerHTML = '<div class="muted" style="grid-column:1/-1;color:var(--red)">' + esc(e.message) + '</div>';
      $('rateBox').innerHTML = ''; $('diagBox').innerHTML = ''; $('actBox').innerHTML = '';
    }
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function render(j) {
    const colors = { '流量效率': 'var(--cyan)', '转化效率': 'var(--violet)', '商业效率': 'var(--gold)' };
    $('metricsGrid').innerHTML = (j.metrics || []).map((m) => `
      <div class="m-card">
        <div class="k">${esc(m.name)} <span style="color:${colors[m.layer] || 'var(--text-dim)'}">· ${esc(m.layer)}</span></div>
        <div class="v" style="color:${colors[m.layer] || 'var(--text)'}">${esc(m.display)}</div>
        <div class="r">${m.ref ? esc(m.ref) : ''}</div>
      </div>`).join('');

    const rates = [
      ['曝光 → 点击 CTR', j.funnelRates.ctr, 'var(--cyan)'],
      ['点击 → 到达', j.funnelRates.reachRate, '#7c8cff'],
      ['到达 → 试用', j.funnelRates.trialRate, '#5ce0b0'],
      ['试用/到达 → 留资', j.funnelRates.leadRate, '#ffa53d'],
      ['留资 → 成交', j.funnelRates.closeRate, 'var(--gold)']
    ];
    $('rateBox').innerHTML = rates.map(([name, v, c]) => v == null ? '' : `
      <div class="lf-rate-row">
        <span class="muted">${esc(name)}</span>
        <div class="lf-bar"><i style="width:${Math.max(2, Math.min(100, v))}%;background:${c}"></i></div>
        <b style="color:${c}">${v}%</b>
      </div>`).join('');

    const lvName = { high: '高优先级', block: '必须先解决', mid: '关注' };
    $('diagBox').innerHTML = (j.diagnostics || []).length
      ? j.diagnostics.map((d) => `
        <div class="diag ${esc(d.level)}">
          <b style="color:${d.level === 'block' ? 'var(--gold)' : d.level === 'high' ? 'var(--red)' : 'var(--cyan)'}">${esc(lvName[d.level] || '')} · ${esc(d.title)}</b>
          <p>${esc(d.detail)}</p>
        </div>`).join('')
      : '<div class="card muted">暂未命中诊断规则：漏斗各层转化率正常。</div>';

    $('actBox').innerHTML = (j.actions || []).map((a) => '<li>' + esc(a) + '</li>').join('');
  }

  /* 事件绑定 */
  $('goBtn').addEventListener('click', () => analyze(readForm()));
  $('demoBtn').addEventListener('click', () => {
    fill({ spend: 1000, impressions: 10000, clicks: 500, reach: 400, trials: '', leads: 40, deals: 4, price: 1000, grossRate: 60 });
    analyze(readForm());
  });
  $('pasteBtn').addEventListener('click', () => {
    const t = $('pasteBox').value.trim();
    if (!t) return alert('先粘贴含数据的文本');
    analyze({ text: t });
  });

  const dz = $('dropZone'), fi = $('fileInput');
  dz.addEventListener('click', () => fi.click());
  fi.addEventListener('change', () => {
    const f = fi.files[0];
    if (!f) return;
    const prev = $('filePreview');
    if (/\.(txt|csv|md|json)$/i.test(f.name)) {
      const rd = new FileReader();
      rd.onload = () => {
        prev.innerHTML = '<div class="chip gn">已读取 ' + esc(f.name) + '（' + Math.round(f.size / 102.4) / 10 + ' KB）</div>';
        analyze({ text: String(rd.result) });
      };
      rd.readAsText(f, 'utf-8');
    } else if (/^image\//.test(f.type)) {
      const url = URL.createObjectURL(f);
      prev.innerHTML = '<img src="' + url + '" alt="预览" style="max-width:100%;border-radius:10px;border:1px solid var(--line)">' +
        '<p class="muted" style="font-size:12.5px;margin:8px 0 0">图片 OCR 自动识别暂未接入：请对照截图把数字填进上方表单，再点「开始分析」。</p>';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      prev.innerHTML = '<div class="chip rd">暂不支持该格式：请另存为 .txt/.csv 后上传，或直接粘贴文本。</div>';
    }
  });
})();
