/**
 * Euler Academy — Interactive 4-Mode RLC Free Oscillations Laboratory (Physics Lesson 08)
 * (1. Free RLC Regimes (Pseudo-periodic, Critical Rc, Aperiodic) & L/C/RT Impact,
 *  2. Ideal LC Circuit & Phase Quadrature (uC(t), i(t), non-zero ICs & phi0),
 *  3. Energy Conservation in LC (TE = T0/2) vs Stepped Joule Dissipation in RLC,
 *  4. Oscillation Maintenance uG = k.i, Condition k = R + r & Coil r Identification)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'regimes-rlc', label: '1. أنظمة التذبذب الثلاثة $R_T$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'ideal-lc', label: '2. الدارة $LC$ والطور $\\varphi_0$', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'energy-rlc', label: '3. الطاقة $E_T$ وتبدد جول', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'entretien', label: '4. صيانة التذبذبات $u_G=k\\cdot i$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  function solveRLC(t_s, E, L, Cval, Rt) {
    const lam = Rt / (2 * L);
    const w0 = 1 / Math.sqrt(L * Cval);
    const disc = w0 * w0 - lam * lam;
    if (Math.abs(Rt - 2 * Math.sqrt(L / Cval)) < 0.6 || Math.abs(disc) < 1e-3) {
      const e = Math.exp(-w0 * t_s);
      const u = E * e * (1 + w0 * t_s);
      const dudt = -E * w0 * w0 * t_s * e;
      return { u, i: Cval * dudt };
    }
    if (disc > 0) {
      const wd = Math.sqrt(disc);
      const e = Math.exp(-lam * t_s);
      const u = E * e * (Math.cos(wd * t_s) + (lam / wd) * Math.sin(wd * t_s));
      const dudt = -E * e * ((w0 * w0) / wd) * Math.sin(wd * t_s);
      return { u, i: Cval * dudt };
    }
    const alpha = Math.sqrt(-disc);
    const r1 = -lam + alpha;
    const r2 = -lam - alpha;
    const e1 = Math.exp(r1 * t_s);
    const e2 = Math.exp(r2 * t_s);
    const u = E * (r2 * e1 - r1 * e2) / (r2 - r1);
    const dudt = E * (r1 * r2 * (e1 - e2)) / (r2 - r1);
    return { u, i: Cval * dudt };
  }

  function mount(hostEl, api) {
    const state = {
      mode: 'regimes-rlc',
      Rt_ohm: 45,
      L_reg: 0.25, // 0.25 or 0.50 H
      C_reg_uF: 25, // 25 or 100 uF
      icKind: 'nonzero', // 'pure' | 'nonzero'
      showLC_i: true,
      lcTimeMs: 4.0,
      enKind: 'rlc', // 'lc' | 'rlc'
      enRt_ohm: 20, // 20 | 50
      enTimeMs: 6.0,
      k_ohm: 50, // R=35, r=15 => k=50 critical maintained
      playing: false,
      lastTs: 0,
      rafId: null
    };

    hostEl.innerHTML = `
      <div class="glass rounded-3xl p-4 sm:p-8 border border-cyan-500/30">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
          <div>
            <div class="flex items-center gap-2 mb-1.5">
              <span class="px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                مختبر الذبذبات الحرة في دارة RLC • الفيزياء الدرس 08
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Oscillations RLC, LC Idéal, Énergie & Entretien (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي أنظمة التذبذب الحرة، التربيع الطوري في الدارة $LC$، الحصيلة الطاقية السُّلّمية، وصيانة الذبذبات ($u_G = k \\cdot i$)
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p8-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p8SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p8Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p8Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p8PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p8ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p8StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">Rc = 200 Ohm | T0 = 15.71 ms</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p8SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p8SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p8Slider" min="0" max="400" step="5" value="45" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p8MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p8Banner"></div>
            <div id="p8RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p8Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p8SubBar');
    const legend = hostEl.querySelector('#p8Legend');
    const playBtn = hostEl.querySelector('#p8PlayBtn');
    const resetBtn = hostEl.querySelector('#p8ResetBtn');
    const statusEq = hostEl.querySelector('#p8StatusEq');
    const slider = hostEl.querySelector('#p8Slider');
    const sliderLabel = hostEl.querySelector('#p8SliderLabel');
    const sliderVal = hostEl.querySelector('#p8SliderVal');
    const metricsGrid = hostEl.querySelector('#p8MetricsGrid');
    const banner = hostEl.querySelector('#p8Banner');
    const ruleBox = hostEl.querySelector('#p8RuleBox');

    function renderDynamicMath() {
      if (api && typeof api.renderMath === 'function') {
        api.renderMath(subBar);
        api.renderMath(legend);
        api.renderMath(sliderLabel);
        api.renderMath(metricsGrid);
        api.renderMath(banner);
        api.renderMath(ruleBox);
      }
    }

    function stopAnim() {
      if (state.rafId) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.playing = false;
      playBtn.textContent = '▶ تشغيل المحاكاة';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition';
    }

    function stepAnim(ts) {
      if (!state.playing || !canvas.isConnected) {
        stopAnim();
        return;
      }
      const dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (state.mode === 'regimes-rlc') {
        state.Rt_ohm += dt * 70;
        if (state.Rt_ohm > 400) state.Rt_ohm = 0;
        slider.value = Math.round(state.Rt_ohm);
      } else if (state.mode === 'ideal-lc') {
        state.lcTimeMs += dt * 4.5;
        if (state.lcTimeMs > 26) state.lcTimeMs = 0;
        slider.value = state.lcTimeMs.toFixed(1);
      } else if (state.mode === 'energy-rlc') {
        state.enTimeMs += dt * 5.0;
        if (state.enTimeMs > 30) state.enTimeMs = 0;
        slider.value = state.enTimeMs.toFixed(1);
      } else {
        state.k_ohm += dt * 15;
        if (state.k_ohm > 70) state.k_ohm = 0;
        slider.value = Math.round(state.k_ohm);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p8-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'regimes-rlc') {
        const Rc = 2 * Math.sqrt(state.L_reg / (state.C_reg_uF * 1e-6));
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">مقاومة سريعة:</span>
          <button type="button" data-p8-rt="0" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.Rt_ohm === 0 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">دوري ($0\\;\\Omega$)</button>
          <button type="button" data-p8-rt="45" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.Rt_ohm === 45 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">شبه دوري ($45\\;\\Omega$)</button>
          <button type="button" data-p8-rt="${Math.round(Rc)}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${Math.abs(state.Rt_ohm - Rc) < 2 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">حرج $R_c$ (${Math.round(Rc)} $\\Omega$)</button>
          <button type="button" data-p8-rt="320" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.Rt_ohm >= 315 ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">لادوري ($320\\;\\Omega$)</button>
          <button type="button" data-p8-regl="toggle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-cyan-300 border border-cyan-500/30 hover:bg-slate-700 transition">$L = ${state.L_reg.toFixed(2)}\\text{ H}$</button>
          <button type="button" data-p8-regc="toggle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-amber-300 border border-amber-500/30 hover:bg-slate-700 transition">$C = ${state.C_reg_uF}\\;\\mu\\text{F}$</button>
        `;
        legend.innerHTML = `
          <span>التوتر $u_C(t)$ عند تفريغ مكثف ($E = 12\\text{ V}$) مقابل المرجع المثالي (خط متقطع عند الخمود الضعيف)</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$R_c = 2\\sqrt{\\frac{L}{C}}$</span>
        `;
        sliderLabel.innerHTML = 'المقاومة الكلية $R_T = R + r$ ($\\Omega$):';
        metricsGrid.innerHTML = [
          metricCard('النظام الكهربائي:', 'p8Val_reg', 'شبه دوري', 'text-cyan-300'),
          metricCard('المقاومة الحرجة $R_c$:', 'p8Val_rc', '200.0 Ohm', 'text-amber-300'),
          metricCard('الدور الخاص $T_0$:', 'p8Val_t0', '15.71 ms', 'text-emerald-300'),
          metricCard('شبه الدور $T$:', 'p8Val_t', '15.81 ms', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>🌊</span> <span>راقب عندما يكون الخمود ضعيفاً ($R_T \\ll R_c$): يتطابق شبه الدور $T$ عملياً مع الدور الخاص $T_0 = 2\\pi\\sqrt{LC}$ رغم تناقص الوسع، وتذكّر عدم نسيان مقاومة الوشيعة $r$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلة التفاضلية للدارة $RLC$ الحرة (2BAC PC):</b><br/>
          $\\frac{d^2 u_C}{dt^2} + \\frac{R_T}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$ حيث $R_T = R + r$.<br/>
          • $R_T \\lt R_c$: شبه دوري | $R_T = R_c$: حرج | $R_T \\gt R_c$: لا دوري.
        `;
      } else if (state.mode === 'ideal-lc') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الشروط البدئية ($L=0.16\\text{ H}, C=25\\;\\mu\\text{F}$):</span>
          <button type="button" data-p8-ic="pure" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.icKind === 'pure' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$u_C(0)=+12\\text{ V},\\; i(0)=0$</button>
          <button type="button" data-p8-ic="nonzero" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.icKind === 'nonzero' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$u_C(0)=+6\\text{ V},\\; i(0)=+100\\text{ mA}$</button>
          <button type="button" data-p8-lci="toggle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.showLC_i ? 'bg-rose-500/20 border border-rose-400 text-rose-300' : 'bg-slate-800 text-slate-400'} transition">${state.showLC_i ? '✓ إظهار التيار $i(t)$' : '+ إظهار $i(t)$'}</button>
        `;
        legend.innerHTML = `
          <span>التربيع الطوري بين $u_C(t)$ (سماوي) و$i(t)$ (أحمر متقطع): عندما يبلغ $u_C$ ذروته ينعدم $i(t)$!</span>
          <span class="text-amber-300 font-semibold" dir="ltr">$T_0 = 4\\pi\\text{ ms} = 12.57\\text{ ms}$</span>
        `;
        sliderLabel.innerHTML = 'اللحظة الزمنية $t$ ($\\text{ms}$):';
        metricsGrid.innerHTML = [
          metricCard('التوتر اللحظي $u_C(t)$:', 'p8Val_lcu', '+6.00 V', 'text-cyan-300'),
          metricCard('التيار اللحظي $i(t)$:', 'p8Val_lci', '+100 mA', 'text-rose-300'),
          metricCard('الوسعان $(U_m, I_m)$:', 'p8Val_lcamp', '10.0V / 125mA', 'text-amber-300'),
          metricCard('الطور عند $t=0$ ($\\varphi_0$):', 'p8Val_phi0', '-0.927 rad', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>🧭</span> <span>${state.icKind === 'nonzero' ? 'هنا $u_C(0)=+6\\text{ V} \\lt U_m=10\\text{ V}$ و$i(0)=+100\\text{ mA} \\gt 0$: إشارة $i(0)=-I_m\\sin\\varphi_0 \\gt 0$ تفرض حتمياً $\\varphi_0 = -0.927\\text{ rad}$ ($-53.1^\\circ$)!' : 'عندما $u_C(0)=E$ و$i(0)=0$ فإن $\\varphi_0 = 0$ و$u_C(t)=E\\cos(\\omega_0 t)$ و$i(t)=-I_m\\sin(\\omega_0 t)$!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>علاقات الدارة المثالية $LC$:</b><br/>
          $T_0 = 2\\pi\\sqrt{LC} = 12.57\\text{ ms}$، $U_m = \\sqrt{u_C(0)^2 + \\frac{L}{C}i(0)^2}$، $I_m = C\\omega_0 U_m = U_m\\sqrt{\\frac{C}{L}}$.
        `;
      } else if (state.mode === 'energy-rlc') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع الدارة الطاقية ($C=25\\;\\mu\\text{F}, E=12\\text{ V}, L=0.16\\text{ H}$):</span>
          <button type="button" data-p8-enkind="lc" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.enKind === 'lc' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">مثالية $LC$ ($R_T = 0$)</button>
          <button type="button" data-p8-enkind="rlc" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.enKind === 'rlc' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">حقيقية $RLC$ (سُلّمي)</button>
          ${state.enKind === 'rlc' ? `<button type="button" data-p8-enrt="cycle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-amber-300 border border-amber-500/30 hover:bg-slate-700 transition">$R_T = ${state.enRt_ohm}\\;\\Omega$</button>` : ''}
        `;
        legend.innerHTML = `
          <span>الكهربائية $E_e$ (سماوي)، المغنطيسية $E_m$ (أخضر)، والكلية $E_T = E_e + E_m$ (ذهبي)</span>
          <span class="text-emerald-300 font-semibold" dir="ltr">$E_{T0} = 1.800\\text{ mJ} \\;\\mid\\; T_E = \\frac{T_0}{2} = 6.28\\text{ ms}$</span>
        `;
        sliderLabel.innerHTML = 'اللحظة الزمنية $t$ ($\\text{ms}$):';
        metricsGrid.innerHTML = [
          metricCard('الطاقة الكهربائية $E_e(t)$:', 'p8Val_ee', '0.900 mJ', 'text-cyan-300'),
          metricCard('الطاقة المغنطيسية $E_m(t)$:', 'p8Val_em', '0.900 mJ', 'text-emerald-300'),
          metricCard('الطاقة الكلية $E_T(t)$:', 'p8Val_et', '1.800 mJ', 'text-amber-300'),
          metricCard('المبدد بجول $E_J(t)$:', 'p8Val_ej', '0.000 mJ', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🔋</span> <span>${state.enKind === 'lc' ? 'في الدارة المثالية $LC$ تنحفظ $E_T = 1.800\\text{ mJ}$ تماماً وتتبدل $E_e$ و$E_m$ بدور طاقي <b>$T_E = \\frac{T_0}{2} = 6.28\\text{ ms}$</b>!' : 'في الدارة الحقيقية $RLC$، لاحظ انعدام ميل $E_T(t)$ عند كل قمة/قيع للتوتر ($i = 0 \\implies \\frac{dE_T}{dt}=0$): شكل سُلّمي واضح!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>تغير الطاقة الكلية:</b><br/>
          $\\frac{dE_T}{dt} = -R_T i^2 \\le 0$؛ الطاقة المبددة بمفعول جول بين $0$ و$t$: $E_J = E_T(0) - E_T(t) \\ge 0$.
        `;
      } else {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">ضبط $k$ ($R = 35\\;\\Omega,\\; r_{\\text{bob}} = 15\\;\\Omega$):</span>
          <button type="button" data-p8-k="25" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.k_ohm < 48 ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">خمود $k = 25\\;\\Omega$</button>
          <button type="button" data-p8-k="50" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${Math.abs(state.k_ohm - 50) <= 1 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">صيانة تامة $k = 50\\;\\Omega$</button>
          <button type="button" data-p8-k="62" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.k_ohm > 52 ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تضخم وإشباع $k = 62\\;\\Omega$</button>
        `;
        legend.innerHTML = `
          <span>إضافة مولد $u_G = k\\cdot i$ يعوّض مفعول جول عندما $k = R + r$ ($T_0 = 6.28\\text{ ms}$)</span>
          <span class="text-purple-300 font-semibold" dir="ltr">$L = 0.10\\text{ H} \\;\\mid\\; C = 10\\;\\mu\\text{F} \\;\\mid\\; E = 8.0\\text{ V}$</span>
        `;
        sliderLabel.innerHTML = 'معامل الصيانة $k$ ($\\Omega$):';
        metricsGrid.innerHTML = [
          metricCard('معامل الخمود الصافي $R_T - k$:', 'p8Val_kdiff', '0.0 Ohm', 'text-emerald-300'),
          metricCard('حالة النظام المصان:', 'p8Val_kreg', 'صيانة جيبية دائمة', 'text-cyan-300'),
          metricCard('المقاومة المستنتجة $r = k_0 - R$:', 'p8Val_rdet', '15.0 Ohm', 'text-amber-300'),
          metricCard('التوازن الطاقي $\\mathcal{P}_G - \\mathcal{P}_J$:', 'p8Val_pbal', '0 (تعويض تام)', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🔌</span> <span>عند ضبط $k = 50.0\\;\\Omega$ تثبت الذبذبات تماماً بوسع $8.0\\text{ V}$؛ نستنتج مباشرة المقاومة الداخلية للوشيعة: <b>$r = k - R = 50.0 - 35.0 = 15.0\\;\\Omega$</b>!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>معادلة الصيانة (2BAC PC):</b><br/>
          $u_C + u_L + u_R = u_G \\implies \\frac{d^2 u_C}{dt^2} + \\frac{R+r-k}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'regimes-rlc') {
        const L = state.L_reg;
        const Cval = state.C_reg_uF * 1e-6;
        const E = 12.0;
        const Rt = state.Rt_ohm;
        const Rc = 2 * Math.sqrt(L / Cval);
        const T0_ms = 2 * Math.PI * Math.sqrt(L * Cval) * 1000;
        const lam = Rt / (2 * L);
        const w0 = 1 / Math.sqrt(L * Cval);
        const under = Rt < Rc - 0.6;
        const crit = Math.abs(Rt - Rc) <= 0.6;
        const T_ms = under ? (2 * Math.PI / Math.sqrt(w0 * w0 - lam * lam)) * 1000 : null;

        api.renderTex(statusEq, `R_c = ${Rc.toFixed(1)}\\;\\Omega \\;\\mid\\; T_0 = ${T0_ms.toFixed(2)}\\text{ ms} \\;\\mid\\; R_T = ${Rt.toFixed(0)}\\;\\Omega`);
        api.setMathHtml(sliderVal, `$R_T = ${Rt.toFixed(0)}\\;\\Omega$ (${under ? (Rt === 0 ? 'دوري مثالي' : 'شبه دوري') : crit ? 'حرج' : 'لادوري'})`);

        const plane = c.createPlane(W, H, { originX: 54, originY: 196, scaleX: 13.0, scaleY: 11.5 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 46, xStep: 5, yMin: -14, yMax: 14, yStep: 4 });
        c.drawAxes(ctx, plane);

        if (Rt > 0 && under) {
          c.plotCurve(ctx, plane, (tMs) => E * Math.cos(w0 * (tMs / 1000)), 0, 45.5, { color: 'rgba(148,163,184,0.3)', dash: [4, 4], lineWidth: 1.5 });
          c.plotCurve(ctx, plane, (tMs) => E * Math.exp(-lam * (tMs / 1000)), 0, 45.5, { color: 'rgba(251,191,36,0.3)', dash: [3, 3], lineWidth: 1.2 });
          c.plotCurve(ctx, plane, (tMs) => -E * Math.exp(-lam * (tMs / 1000)), 0, 45.5, { color: 'rgba(251,191,36,0.3)', dash: [3, 3], lineWidth: 1.2 });
        }

        const curveColor = Rt === 0 ? '#34d399' : under ? '#22d3ee' : crit ? '#fbbf24' : '#f43f5e';
        c.plotCurve(ctx, plane, (tMs) => solveRLC(tMs / 1000, E, L, Cval, Rt).u, 0, 45.5, { color: curveColor, lineWidth: 3, step: 0.2 });

        if (T_ms && T_ms < 44) {
          const p1 = solveRLC(T_ms / 1000, E, L, Cval, Rt).u;
          c.drawProjections(ctx, plane, T_ms, p1, { color: 'rgba(34,211,238,0.45)', dash: [3, 3] });
          c.drawPoint(ctx, plane, T_ms, p1, { fill: '#22d3ee', radius: 5 });
          c.drawLabel(ctx, `$T = ${T_ms.toFixed(1)}\\text{ ms}$`, plane.toPxX(T_ms), plane.toPxY(p1) - 12, { color: '#67e8f9', font: 'bold 10px monospace', align: 'center' });
        }

        c.drawLabel(ctx, '$u_C\\;(\\text{V})$', 8, 22, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\text{ms})$', W - 18, plane.originY + 18, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });
        c.drawLabel(ctx, '$+12\\text{ V}$', 14, plane.toPxY(12) + 4, { color: '#cbd5e1', font: 'bold 9.5px monospace' });

        api.setMathHtml(hostEl.querySelector('#p8Val_reg'), Rt === 0 ? 'دوري ($LC$)' : under ? 'شبه دوري' : crit ? 'حرج ($R_c$)' : 'لا دوري');
        api.renderTex(hostEl.querySelector('#p8Val_rc'), `${Rc.toFixed(1)}\\;\\Omega`);
        api.renderTex(hostEl.querySelector('#p8Val_t0'), `${T0_ms.toFixed(2)}\\text{ ms}`);
        const elT = hostEl.querySelector('#p8Val_t');
        if (T_ms) api.renderTex(elT, `${T_ms.toFixed(2)}\\text{ ms}`);
        else elT.textContent = 'غير متذبذب';
      } else if (state.mode === 'ideal-lc') {
        const L = 0.16;
        const Cval = 25e-6;
        const w0 = 500; // 1/sqrt(0.16 * 25e-6) = 500 rad/s
        const T0_ms = 4 * Math.PI; // 12.5664 ms
        const Um = state.icKind === 'pure' ? 12.0 : 10.0;
        const Im_mA = state.icKind === 'pure' ? 150.0 : 125.0;
        const phi0 = state.icKind === 'pure' ? 0.0 : -0.9273;

        const uFn = (tMs) => Um * Math.cos(w0 * (tMs / 1000) + phi0);
        const iFn_mA = (tMs) => -Im_mA * Math.sin(w0 * (tMs / 1000) + phi0);

        const tNow = state.lcTimeMs;
        const uNow = uFn(tNow);
        const iNow = iFn_mA(tNow);

        api.renderTex(statusEq, `u_C = ${uNow.toFixed(2)}\\text{ V} \\;\\mid\\; i = ${iNow.toFixed(1)}\\text{ mA}`);
        api.renderTex(sliderVal, `t = ${tNow.toFixed(2)}\\text{ ms} \\;(t/T_0 = ${(tNow / T0_ms).toFixed(2)})`);

        const plane = c.createPlane(W, H, { originX: 56, originY: 196, scaleX: 22.0, scaleY: 11.5 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 27, xStep: 3, yMin: -14, yMax: 14, yStep: 4 });
        c.drawAxes(ctx, plane);

        // Plot uC(t) in V
        c.plotCurve(ctx, plane, uFn, 0, 26.5, { color: '#22d3ee', lineWidth: 3, step: 0.1 });
        // Plot scaled i(t) -> i(mA) / 12.5 so 125mA maps cleanly to +-10 units height
        const iScaleDiv = 12.5;
        if (state.showLC_i) {
          c.plotCurve(ctx, plane, (tMs) => iFn_mA(tMs) / iScaleDiv, 0, 26.5, { color: '#f43f5e', lineWidth: 2.3, dash: [5, 3], step: 0.1 });
        }

        // Mark T0 and T0*2
        c.drawLine(ctx, plane, T0_ms, -13, T0_ms, 13, { color: 'rgba(251,191,36,0.4)', dash: [3, 3] });
        c.drawLabel(ctx, '$T_0 = 12.6\\text{ ms}$', plane.toPxX(T0_ms) + 5, 34, { color: '#fde68a', font: 'bold 10px monospace' });

        // Moving markers at tNow
        c.drawLine(ctx, plane, tNow, -13, tNow, 13, { color: 'rgba(148,163,184,0.4)', dash: [2, 2] });
        c.drawPoint(ctx, plane, tNow, uNow, { fill: '#22d3ee', radius: 6 });
        if (state.showLC_i) c.drawPoint(ctx, plane, tNow, iNow / iScaleDiv, { fill: '#f43f5e', radius: 5.5 });

        c.drawLabel(ctx, '$u_C\\;(\\text{V})$ & $i$ (scaled)', 8, 22, { color: '#67e8f9', font: 'bold 10px monospace' });
        c.drawLabel(ctx, '$t\\;(\\text{ms})$', W - 18, plane.originY + 18, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#p8Val_lcu'), `${uNow >= 0 ? '+' : ''}${uNow.toFixed(2)}\\text{ V}`);
        api.renderTex(hostEl.querySelector('#p8Val_lci'), `${iNow >= 0 ? '+' : ''}${iNow.toFixed(1)}\\text{ mA}`);
        api.renderTex(hostEl.querySelector('#p8Val_lcamp'), `${Um.toFixed(1)}\\text{ V} \\;/\\; ${Im_mA.toFixed(0)}\\text{ mA}`);
        api.renderTex(hostEl.querySelector('#p8Val_phi0'), `${phi0.toFixed(3)}\\text{ rad}`);
      } else if (state.mode === 'energy-rlc') {
        const L = 0.16;
        const Cval = 25e-6;
        const E = 12.0;
        const Rt = state.enKind === 'lc' ? 0 : state.enRt_ohm;
        const ET0 = 0.5 * Cval * E * E * 1000; // 1.800 mJ

        const evalE = (tMs) => {
          const st = solveRLC(tMs / 1000, E, L, Cval, Rt);
          const Ee = 0.5 * Cval * st.u * st.u * 1000;
          const Em = 0.5 * L * st.i * st.i * 1000;
          return { Ee, Em, ET: Ee + Em };
        };

        const tNow = state.enTimeMs;
        const cur = evalE(tNow);
        const EJ = Math.max(0, ET0 - cur.ET);

        api.renderTex(statusEq, `E_T = ${cur.ET.toFixed(3)}\\text{ mJ} \\;\\mid\\; E_J = ${EJ.toFixed(3)}\\text{ mJ}`);
        api.renderTex(sliderVal, `t = ${tNow.toFixed(2)}\\text{ ms} \\;(E_e = ${cur.Ee.toFixed(2)}\\text{ mJ},\\; E_m = ${cur.Em.toFixed(2)}\\text{ mJ})`);

        const plane = c.createPlane(W, H, { originX: 56, originY: 332, scaleX: 19.2, scaleY: 140.0 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 31, xStep: 5, yMin: 0, yMax: 2.1, yStep: 0.3 });
        c.drawAxes(ctx, plane);

        c.drawLine(ctx, plane, 0, ET0, 30.5, ET0, { color: 'rgba(148,163,184,0.3)', dash: [4, 3] });
        c.plotCurve(ctx, plane, (tMs) => evalE(tMs).Ee, 0, 30.5, { color: '#22d3ee', lineWidth: 2.3, step: 0.15 });
        c.plotCurve(ctx, plane, (tMs) => evalE(tMs).Em, 0, 30.5, { color: '#34d399', lineWidth: 2.3, step: 0.15 });
        c.plotCurve(ctx, plane, (tMs) => evalE(tMs).ET, 0, 30.5, { color: '#fbbf24', lineWidth: 3.0, step: 0.15 });

        if (state.enKind === 'lc') {
          const TE = 2 * Math.PI;
          c.drawLine(ctx, plane, TE, 0, TE, 1.9, { color: 'rgba(168,85,247,0.45)', dash: [3, 3] });
          c.drawLabel(ctx, '$T_E = \\frac{T_0}{2} = 6.28\\text{ ms}$', plane.toPxX(TE) + 4, plane.toPxY(1.92), { color: '#d8b4fe', font: 'bold 10px monospace' });
        }

        c.drawLine(ctx, plane, tNow, 0, tNow, cur.ET, { color: 'rgba(251,191,36,0.45)', dash: [2, 2] });
        c.drawPoint(ctx, plane, tNow, cur.Ee, { fill: '#22d3ee', radius: 4.5 });
        c.drawPoint(ctx, plane, tNow, cur.Em, { fill: '#34d399', radius: 4.5 });
        c.drawPoint(ctx, plane, tNow, cur.ET, { fill: '#fbbf24', radius: 6 });

        c.drawLabel(ctx, 'Énergie ($\\text{mJ}$)', 8, 22, { color: '#fde68a', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\text{ms})$', W - 18, plane.originY + 22, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#p8Val_ee'), `${cur.Ee.toFixed(3)}\\text{ mJ}`);
        api.renderTex(hostEl.querySelector('#p8Val_em'), `${cur.Em.toFixed(3)}\\text{ mJ}`);
        api.renderTex(hostEl.querySelector('#p8Val_et'), `${cur.ET.toFixed(3)}\\text{ mJ}`);
        api.renderTex(hostEl.querySelector('#p8Val_ej'), `${EJ.toFixed(3)}\\text{ mJ}`);
      } else {
        const L = 0.10;
        const Cval = 10e-6;
        const Rt = 50.0; // R = 35 + r = 15
        const k = state.k_ohm;
        const Reff = Rt - k;
        const E = 8.0;
        const U_sat = 14.0;
        const lam = Reff / (2 * L);
        const w0 = 1000;
        const wd = Math.sqrt(Math.max(1, w0 * w0 - lam * lam));

        const uMaintFn = (tMs) => {
          const ts = tMs / 1000;
          const e = Math.exp(-lam * ts);
          const raw = E * e * (Math.cos(wd * ts) + (lam / wd) * Math.sin(wd * ts));
          return Math.max(-U_sat, Math.min(U_sat, raw));
        };

        const exactMaint = Math.abs(Reff) <= 1.0;
        api.setMathHtml(statusEq, `$R+r = 50.0\\;\\Omega \\;\\mid\\; k = ${k.toFixed(0)}\\;\\Omega \\implies$ ${Reff > 1 ? 'خمود' : exactMaint ? 'صيانة جيبية التردد $f_0$' : 'تضخم وإشباع'}`);
        api.renderTex(sliderVal, `k = ${k.toFixed(0)}\\;\\Omega \\;(R+r-k = ${Reff >= 0 ? '+' : ''}${Reff.toFixed(0)}\\;\\Omega)`);

        const plane = c.createPlane(W, H, { originX: 54, originY: 196, scaleX: 29.0, scaleY: 10.2 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 21, xStep: 2, yMin: -16, yMax: 16, yStep: 4 });
        c.drawAxes(ctx, plane);

        if (k > Rt + 1) {
          c.drawLine(ctx, plane, 0, U_sat, 20.5, U_sat, { color: 'rgba(168,85,247,0.45)', dash: [4, 4] });
          c.drawLine(ctx, plane, 0, -U_sat, 20.5, -U_sat, { color: 'rgba(168,85,247,0.45)', dash: [4, 4] });
          c.drawLabel(ctx, '$+U_{\\text{sat}} = +14\\text{ V}$', 64, plane.toPxY(U_sat) - 6, { color: '#d8b4fe', font: 'bold 9.5px monospace' });
        }

        // Reference sustained cyan dashed when not exact
        if (!exactMaint) {
          c.plotCurve(ctx, plane, (tMs) => E * Math.cos(w0 * (tMs / 1000)), 0, 20.5, { color: 'rgba(148,163,184,0.28)', dash: [4, 4], lineWidth: 1.4 });
        }

        const col = exactMaint ? '#34d399' : Reff > 1 ? '#f43f5e' : '#a855f7';
        c.plotCurve(ctx, plane, uMaintFn, 0, 20.5, { color: col, lineWidth: 3, step: 0.08 });

        c.drawLabel(ctx, '$u_C\\;(\\text{V})$', 8, 22, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\text{ms})$', W - 18, plane.originY + 18, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#p8Val_kdiff'), `${Reff >= 0 ? '+' : ''}${Reff.toFixed(1)}\\;\\Omega`);
        hostEl.querySelector('#p8Val_kreg').textContent = exactMaint ? 'صيانة جيبية دائمة' : Reff > 1 ? 'نظام شبه دوري مخمد' : 'نظام متضخم (إشباع)';
        api.setMathHtml(hostEl.querySelector('#p8Val_rdet'), exactMaint ? '$r = 50 - 35 = 15.0\\;\\Omega$' : 'اضبط $k = 50\\;\\Omega$ أولاً');
        api.setMathHtml(hostEl.querySelector('#p8Val_pbal'), exactMaint ? '$\\mathcal{P}_G = \\mathcal{P}_J$ (تعويض تام)' : Reff > 1 ? '$\\mathcal{P}_G \\lt \\mathcal{P}_J$ (نقص طاقة)' : '$\\mathcal{P}_G \\gt \\mathcal{P}_J$ (فائض طاقة)');
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'regimes-rlc') {
        slider.min = 0; slider.max = 400; slider.step = 5; slider.value = Math.round(state.Rt_ohm);
      } else if (modeId === 'ideal-lc') {
        slider.min = 0; slider.max = 26; slider.step = 0.2; slider.value = state.lcTimeMs.toFixed(1);
      } else if (modeId === 'energy-rlc') {
        slider.min = 0; slider.max = 30; slider.step = 0.2; slider.value = state.enTimeMs.toFixed(1);
      } else {
        slider.min = 0; slider.max = 70; slider.step = 1; slider.value = Math.round(state.k_ohm);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p8-mode]');
      if (mBtn) return setMode(mBtn.dataset.p8Mode);
      const rtBtn = e.target.closest('[data-p8-rt]');
      if (rtBtn) {
        stopAnim();
        state.Rt_ohm = parseFloat(rtBtn.dataset.p8Rt);
        slider.value = Math.round(state.Rt_ohm);
        syncChrome();
        return drawFrame();
      }
      const rlBtn = e.target.closest('[data-p8-regl]');
      if (rlBtn) {
        state.L_reg = state.L_reg === 0.25 ? 0.50 : 0.25;
        syncChrome();
        return drawFrame();
      }
      const rcBtn = e.target.closest('[data-p8-regc]');
      if (rcBtn) {
        state.C_reg_uF = state.C_reg_uF === 25 ? 100 : 25;
        syncChrome();
        return drawFrame();
      }
      const icBtn = e.target.closest('[data-p8-ic]');
      if (icBtn) {
        state.icKind = icBtn.dataset.p8Ic;
        syncChrome();
        return drawFrame();
      }
      const lciBtn = e.target.closest('[data-p8-lci]');
      if (lciBtn) {
        state.showLC_i = !state.showLC_i;
        syncChrome();
        return drawFrame();
      }
      const ekBtn = e.target.closest('[data-p8-enkind]');
      if (ekBtn) {
        state.enKind = ekBtn.dataset.p8Enkind;
        syncChrome();
        return drawFrame();
      }
      const ertBtn = e.target.closest('[data-p8-enrt]');
      if (ertBtn) {
        state.enRt_ohm = state.enRt_ohm === 20 ? 50 : 20;
        syncChrome();
        return drawFrame();
      }
      const kBtn = e.target.closest('[data-p8-k]');
      if (kBtn) {
        stopAnim();
        state.k_ohm = parseFloat(kBtn.dataset.p8K);
        slider.value = Math.round(state.k_ohm);
        syncChrome();
        return drawFrame();
      }
    });

    playBtn.addEventListener('click', () => {
      if (state.playing) return stopAnim();
      state.playing = true;
      state.lastTs = 0;
      playBtn.textContent = '⏸ إيقاف مؤقت';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-extrabold transition';
      state.rafId = global.requestAnimationFrame(stepAnim);
    });

    resetBtn.addEventListener('click', () => {
      state.Rt_ohm = 45;
      state.L_reg = 0.25;
      state.C_reg_uF = 25;
      state.icKind = 'nonzero';
      state.showLC_i = true;
      state.lcTimeMs = 4.0;
      state.enKind = 'rlc';
      state.enRt_ohm = 20;
      state.enTimeMs = 6.0;
      state.k_ohm = 50;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'regimes-rlc') state.Rt_ohm = v;
      else if (state.mode === 'ideal-lc') state.lcTimeMs = v;
      else if (state.mode === 'energy-rlc') state.enTimeMs = v;
      else state.k_ohm = v;
      drawFrame();
    });

    hostEl._p8SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('regimes-rlc');
  }

  global.EulerAcademy.registerSimulator('phys-08', { mount });
})(window);
