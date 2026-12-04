'use strict';
/* 获客渠道顾问工具 */
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  $('goBtn').addEventListener('click', async () => {
    const product = $('qProduct').value.trim();
    if (!product) return alert('先描述你的产品 / 服务');
    const payload = {
      product,
      industry: $('qIndustry').value.trim(),
      customerType: $('qType').value,
      needState: $('qState').value,
      budget: $('qBudget').value,
      decision: $('qDecision').value,
      resources: [[$('rNetwork').checked, 'network'], [$('rContent').checked, 'content'], [$('rNoface').checked, 'noface']]
        .filter(([c]) => c).map(([, v]) => v)
    };

    const box = $('result');
    box.style.display = 'block';
    $('chTop').innerHTML = '<div class="muted">正在生成方案…</div>';
    try {
      let j;
      try {
        const r = await fetch('/api/lead/channels', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const body = await r.json();
        if (!r.ok || !body.ok) throw new Error(body.error || '生成失败');
        j = body;
      } catch (apiErr) {
        if (!window.LeadEngine) throw apiErr;
        j = window.LeadEngine.recommendChannels(payload); // Pages 无后端时本地计算
      }
      render(j);
    } catch (e) {
      $('chTop').innerHTML = '<div class="card" style="color:var(--red)">' + esc(e.message) + '</div>';
    }
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  function render(j) {
    $('pLead').innerHTML = '针对「<b style="color:var(--cyan)">' + esc(j.product) + '</b>」：客户状态是「<b style="color:var(--gold)">' + esc(j.needState.label) + '</b>」—— ' + esc(j.needState.why) + '。';
    renderAudience(j.audience || {});
    renderJieliu(j.lesson3 || {});

    $('principleBox').innerHTML = [
      ['决策原则', j.principle],
      ['五个一聚焦', j.fiveOnes.join(' · ')],
      ['验证目标', j.verifyTarget],
      ['动作四步', '触达 → 沟通 → 试用 → 转化（必到转化）']
    ].map(([t, v]) => '<div class="m-card card" style="padding:16px 18px"><div class="k" style="font-size:12px;color:var(--text-faint)">' + esc(t) + '</div><div style="font-size:13.5px;margin-top:6px;line-height:1.6">' + esc(v) + '</div></div>').join('');

    $('chTop').innerHTML = j.recommended.map((c, i) => `
      <div class="ch-card ${i === 0 ? 'top' : ''}">
        ${i === 0 ? '<span class="chip gd" style="position:absolute;top:18px;right:86px">首选</span>' : ''}
        <span class="ch-score">${c.score}</span>
        <h4>${esc(c.name)}</h4>
        <div class="ch-meta">
          <span class="chip cy">${esc(c.type)}</span>
          <span class="chip">成本：${esc(c.cost)}</span>
          <span class="chip">见效：${esc(c.speed)}</span>
          <span class="chip">平台：${esc(c.platforms)}</span>
        </div>
        <p style="font-size:13.5px;color:var(--text-dim);margin:0 0 10px">适合：${esc(c.bestFor)}</p>
        <ol class="ch-how">${c.how.map((h) => '<li>' + esc(h) + '</li>').join('')}</ol>
      </div>`).join('');

    $('allocBox').innerHTML = j.allocation.map((a) =>
      '<div class="alloc"><span>' + esc(a.source) + '</span><b>' + a.count + ' 个</b><span class="muted" style="font-size:13px">' + esc(a.how) + '</span></div>'
    ).join('') + '<p class="muted" style="font-size:12.5px;margin:10px 0 0">记录字段：出现位置、需求证据、匹配判断、合规触达。不要批量骚扰，定向咨询或建联更稳妥。</p>';

    $('ctBox').innerHTML = j.contentPlan.map((c) => `
      <div class="ch-card" style="margin-bottom:10px">
        <h4 style="margin-bottom:2px">${esc(c.name)} <span class="chip" style="margin-left:6px">${esc(c.stage)}</span></h4>
        <p class="muted" style="font-size:13.5px;margin:0">${esc(c.desc)}</p>
      </div>`).join('');

    $('fourQ').innerHTML = j.fourQuestions.map((q) => '<li>' + esc(q) + '</li>').join('');
    $('dimsBox').innerHTML = j.profileDims.map((d) =>
      '<label style="cursor:default;border-style:solid">' + esc(d) + '</label>').join('');
    $('aiPrompt').textContent = j.aiPrompt;
  }

  /** 第 2 课：人群拆解工作台 */
  function renderAudience(a) {
    const line = (name, q, veto) => `<div style="padding:7px 10px;border:1px solid var(--line);border-radius:8px;font-size:13px;color:var(--text-dim)">
      <b style="color:${veto ? 'var(--gold)' : 'var(--cyan)'}">${esc(name)}</b>${veto ? ' <span class="chip gd" style="font-size:10px;padding:1px 6px">一票否决</span>' : ''}<br>${esc(q)}</div>`;
    $('sevenDims').innerHTML = (a.SEVEN_DIMS || []).map((d) => line(d.name, d.q)).join('');
    $('sixScores').innerHTML = (a.SIX_SCORES || []).map((d) => line(d.name, d.q, (a.VETO || []).includes(d.name))).join('');
    $('fiveSteps').innerHTML = (a.FIVE_STEPS || []).map((s) => `<li><b>${esc(s.name)}</b>：${esc(s.desc)}</li>`).join('');
    $('researchSteps').innerHTML = (a.RESEARCH || []).map((s) => `<li><b>${esc(s.name)}</b>：${esc(s.how)}</li>`).join('');
    $('sixElements').innerHTML = (a.SIX_ELEMENTS || []).map((d) => line(d.name, d.q)).join('');
  }

  /** 第 3 课：获客截流速查 */
  function renderJieliu(j) {
    const mini = (name, extra) => `<div style="padding:6px 9px;border:1px solid var(--line);border-radius:8px;font-size:12.5px;color:var(--text-dim)"><b style="color:var(--cyan)">${esc(name)}</b>${extra ? '<br>' + esc(extra) : ''}</div>`;
    $('l3LadderMini').innerHTML = (j.LADDER || []).map((s) =>
      `<div style="padding:6px 9px;border:1px solid var(--line);border-radius:8px;font-size:12.5px;color:var(--text-dim)"><b style="color:${s.level >= 4 ? 'var(--gold)' : 'var(--cyan)'}">${s.level} · ${esc(s.name)}</b> ${esc(s.action)}</div>`).join('');
    $('l3SignalsMini').innerHTML = (j.SIGNALS || []).map((s) => mini(s.name + '（' + s.depth + '）', s.ex)).join('');
    $('l3StepsMini').innerHTML = (j.THREE_STEPS || []).map((s) => `<li><b>${esc(s.name)}</b></li>`).join('');
    $('l3ChannelsMini').innerHTML = (j.CHANNELS5 || []).map((c) => mini(c.name, c.fit)).join('');
    $('l3HookMini').innerHTML = (j.HOOK3 || []).map((h, i) => (i + 1) + '. ' + esc(h)).join('<br>') +
      '<br><b style="color:var(--gold)">价格梯度：</b>' + (j.PRICE_LADDER || []).map((p) => esc(p.price)).join(' → ');
  }
})();
