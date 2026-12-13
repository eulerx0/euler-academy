/**
 * Euler Academy — Interactive 4-Mode RL Dipole Laboratory for Physics Lesson 07
 * (1. Step Response Growth/Decay + i(t) Continuity vs uL(t) Discontinuity & Freewheel Diode,
 *  2. Time Constant tau = L/(R+r) Graphical Tangent / 0.63I0 / 0.37I0 & L/R/E Impact,
 *  3. Real vs Ideal Coil (L, r) Identification via Triangular i(t) & Tilted Square uL(t),
 *  4. Magnetic Energy Em = 1/2 L.i^2, 0.400 Emax Trap at tau & Decay Tangent at tau/2)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'step-rl', label: '1. الإقامة والانقطاع وقفزة $u_L(t)$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'tau-param', label: '2. ثابتة الزمن $\\tau$ وأثر $L,R,E$', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'tri-coil', label: '3. قياس $(L,r)$ بالتيار المثلثي', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'energy-rl', label: '4. الطاقة المغنطيسية $E_m(t)$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  function mount(hostEl, api) {
    const state = {
      mode: 'step-rl',
      stepType: 'growth', // 'growth' | 'decay'
      showVolt: true,
      tRatio: 1.0, // t / tau in [0..5.5]
      tauType: 'growth', // 'growth' | 'decay'
      Rt_ohm: 100, // R + r in [40..250]
      L_H: 0.40, // [0.20, 0.40, 0.80]
      E_volt: 12.0, // [12, 18]
      coilKind: 'real', // 'ideal' (r=0) | 'real' (r=25)
      Im_mA: 80, // [40, 80]
      triTimeMs: 2.0, // [0..8.0] ms
      energyKind: 'growth-e', // 'growth-e' | 'decay-e'
      decayRt_ohm: 100, // 100 or 200 in decay-e mode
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
                مختبر ثنائي القطب RL التفاعلي • الفيزياء الدرس 07
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Dipôle RL, τ = L/R_T & Énergie Magnétique (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي إقامة وانقطاع التيار $RL$، ثابتة الزمن $\\tau$، كاشف الوشيعة الحقيقية $(L, r)$، والطاقة المغنطيسية $E_m$
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p7-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p7SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p7Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p7Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p7PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p7ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p7StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">i(tau) = 75.9 mA | uL(tau) = 5.17 V</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p7SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p7SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p7Slider" min="0" max="5.5" step="0.05" value="1.0" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p7MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p7Banner"></div>
            <div id="p7RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p7Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p7SubBar');
    const legend = hostEl.querySelector('#p7Legend');
    const playBtn = hostEl.querySelector('#p7PlayBtn');
    const resetBtn = hostEl.querySelector('#p7ResetBtn');
    const statusEq = hostEl.querySelector('#p7StatusEq');
    const slider = hostEl.querySelector('#p7Slider');
    const sliderLabel = hostEl.querySelector('#p7SliderLabel');
    const sliderVal = hostEl.querySelector('#p7SliderVal');
    const metricsGrid = hostEl.querySelector('#p7MetricsGrid');
    const banner = hostEl.querySelector('#p7Banner');
    const ruleBox = hostEl.querySelector('#p7RuleBox');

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

      if (state.mode === 'step-rl' || state.mode === 'energy-rl') {
        state.tRatio += dt * 1.4;
        if (state.tRatio > 5.5) state.tRatio = 0;
        slider.value = state.tRatio.toFixed(2);
      } else if (state.mode === 'tau-param') {
        state.Rt_ohm += dt * 55;
        if (state.Rt_ohm > 250) state.Rt_ohm = 40;
        slider.value = Math.round(state.Rt_ohm);
      } else {
        state.triTimeMs += dt * 2.2;
        if (state.triTimeMs > 8.0) state.triTimeMs = 0;
        slider.value = state.triTimeMs.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p7-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'step-rl') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع الرتبة:</span>
          <button type="button" data-p7-step="growth" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.stepType === 'growth' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">رتبة صاعدة (إقامة $i$)</button>
          <button type="button" data-p7-step="decay" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.stepType === 'decay' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">رتبة نازلة (انقطاع + صمام حر)</button>
          <button type="button" data-p7-volt="toggle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.showVolt ? 'bg-amber-500/20 border border-amber-400 text-amber-300' : 'bg-slate-800 text-slate-400'} transition">${state.showVolt ? '✓ إظهار قفزة $u_L(t)$' : '+ إظهار $u_L(t)$'}</button>
        `;
        legend.innerHTML = `
          <span>شدة التيار $i(t)$ دالة <b>متصلة</b> دوماً، بينما يقفز التوتر $u_L(t)$ فجأة عند $t=0$</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$E = 12\\text{ V} \\;\\mid\\; R = 90\\;\\Omega \\;\\mid\\; r = 10\\;\\Omega \\;\\mid\\; L = 0.40\\text{ H}$</span>
        `;
        sliderLabel.innerHTML = 'الزمن النسبي $t / \\tau$:';
        metricsGrid.innerHTML = [
          metricCard('شدة التيار $i(t)$:', 'p7Val_i', '75.9 mA', 'text-cyan-300'),
          metricCard('توتر الوشيعة $u_L(t)$:', 'p7Val_uL', '5.17 V', 'text-amber-300'),
          metricCard('توتر المقاومة $u_R(t)$:', 'p7Val_uR', '6.83 V', 'text-emerald-300'),
          metricCard('النظام الكهربائي:', 'p7Val_reg', 'انتقالي (t < 5tau)', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>⚡</span> <span>${state.stepType === 'decay' ? 'عند الانقطاع عبر الصمام الثنائي الحر يبقى $i(0^+) = +120\\text{ mA}$ متصلاً، لكن $u_L(0^+)$ يقفز فوراً نحو $-R\\,I_0 = -10.8\\text{ V} \\lt 0$!' : 'في النظام الدائم ($t \\ge 5\\tau$) لا ينعدم توتر الوشيعة الحقيقية بل يستقر عند $u_{L,\\infty} = r I_0 = 1.20\\text{ V}$!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلة التفاضلية والحل (2BAC PC):</b><br/>
          ${state.stepType === 'decay'
            ? '$\\frac{L}{R+r}\\frac{di}{dt} + i = 0 \\implies i(t) = I_0 e^{-t/\\tau}$ و $u_L(t) = -R I_0 e^{-t/\\tau} \\lt 0$.'
            : '$\\frac{L}{R+r}\\frac{di}{dt} + i = \\frac{E}{R+r} \\implies i(t) = I_0(1 - e^{-t/\\tau})$، $u_L(t) = r I_0 + R I_0 e^{-t/\\tau}$.'}
        `;
      } else if (state.mode === 'tau-param') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">أثر الثوابت ($L, R_T, E$):</span>
          <button type="button" data-p7-tautype="growth" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.tauType === 'growth' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">مماس الإقامة ($0.63 I_0$)</button>
          <button type="button" data-p7-tautype="decay" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.tauType === 'decay' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">مماس الانقطاع ($0.37 I_0$)</button>
          <button type="button" data-p7-l="cycle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-cyan-300 border border-cyan-500/30 hover:bg-slate-700 transition">تغيير $L = ${state.L_H.toFixed(2)}\\text{ H}$</button>
          <button type="button" data-p7-e="cycle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-emerald-300 border border-emerald-500/30 hover:bg-slate-700 transition">تغيير $E = ${state.E_volt.toFixed(0)}\\text{ V}$</button>
        `;
        legend.innerHTML = `
          <span>قارن المنحنى الذهبي المتحرك مع المرجع الرمادي ($L_0=0.40\\text{ H}, R_{T0}=100\\;\\Omega, E_0=12\\text{ V} \\implies \\tau_0=4.0\\text{ ms}$)</span>
          <span class="text-amber-300 font-semibold" dir="ltr">$[\\tau] = \\frac{[L]}{[R]} = [T]$</span>
        `;
        sliderLabel.innerHTML = 'المقاومة الكلية للدارة $R_T = R + r$ ($\\Omega$):';
        metricsGrid.innerHTML = [
          metricCard('ثابتة الزمن $\\tau = L/R_T$:', 'p7Val_tau', '4.00 ms', 'text-amber-300'),
          metricCard('بداية النظام الدائم $5\\tau$:', 'p7Val_5tau', '20.0 ms', 'text-emerald-300'),
          metricCard('القيمة المبيانية عند $\\tau$:', 'p7Val_itau', '75.9 mA', 'text-cyan-300'),
          metricCard('الشدة الدائمة $I_0 = E/R_T$:', 'p7Val_i0', '120 mA', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>⏱️</span> <span>جرّب تغيير $E$ ($12\\text{ V} \\leftrightarrow 18\\text{ V}$): تتغيّر الشدة الدائمة $I_0$ لكن تقاطع المماس يثبت عند نفس $\\tau$! أما زيادة $R_T$ فتُصغر معاً $I_0$ و$\\tau$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>معادلة الأبعاد واستخلاص د. الرياح:</b><br/>
          $[\\tau] = \\frac{[L]}{[R_T]} = \\frac{[U][T]/[I]}{[U]/[I]} = [T]$؛ رفع $L$ يؤخر النظام الدائم، بينما رفع $R_T$ يسرّعه ويُضعف $I_0$.
        `;
      } else if (state.mode === 'tri-coil') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع الوشيعة ($L = 0.25\\text{ H}$):</span>
          <button type="button" data-p7-coil="ideal" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.coilKind === 'ideal' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">وشيعة مثالية ($r = 0\\;\\Omega$)</button>
          <button type="button" data-p7-coil="real" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.coilKind === 'real' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">وشيعة حقيقية ($r = 25\\;\\Omega$)</button>
          <button type="button" data-p7-im="cycle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-cyan-300 border border-cyan-500/30 hover:bg-slate-700 transition">وسع التيار $I_m = ${state.Im_mA}\\text{ mA}$</button>
        `;
        legend.innerHTML = `
          <span>إشارة مثلثية $i(t)$ دورها $T = 8.0\\text{ ms}$ واستجابة التوتر $u_L(t)$ في الأعلى والأسفل</span>
          <span class="text-emerald-300 font-semibold" dir="ltr">$u_L(t) = r\\,i(t) + L\\,\\frac{di}{dt}$</span>
        `;
        sliderLabel.innerHTML = 'الزمن اللحظي $t$ على الدور $[0, 8.0\\text{ ms}]$:';
        metricsGrid.innerHTML = [
          metricCard('معامل التحريض $L$:', 'p7Val_L', '250 mH', 'text-emerald-300'),
          metricCard('الميل اللحظي $\\frac{di}{dt}$:', 'p7Val_didt', '+40.0 A/s', 'text-cyan-300'),
          metricCard('التوتر اللحظي $u_L(t)$:', 'p7Val_uTri', '+10.0 V', 'text-amber-300'),
          metricCard('انعدام $i$ ($t=T/4, 3T/4$):', 'p7Val_zero', 'uL = +/- 10.0 V', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🔎</span> <span>${state.coilKind === 'real' ? 'لاحظ أن العتبة أصبحت مائلة بـ $r \\neq 0$! لإيجاد $L$ نقرأ $u_L$ عند منتصف الشوط حيث $i = 0$ (فقط $L\\frac{di}{dt}$)، ونحسب $r$ من ميل العتبة!' : 'عندما تكون الوشيعة مثالية ($r = 0$) يكون $u_L(t)$ توتراً مربّعاً أفقياً تماماً يقفز فجأة عند $T/2$ بينما يظل $i(t)$ متصلاً!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>منهجية التعيين التجريبي لـ $(L, r)$:</b><br/>
          عند $i = 0$ ($t = T/4$): $u_L = L\\frac{di}{dt} \\implies L = \\frac{u_L(i=0)}{di/dt}$؛ وعلى العتبة المائلة: $\\Delta u_L = 2r I_m \\implies r = \\frac{\\Delta u_L}{2I_m}$.
        `;
      } else {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">النظام الطاقي:</span>
          <button type="button" data-p7-en="growth-e" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.energyKind === 'growth-e' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تخزين الطاقة (الإقامة)</button>
          <button type="button" data-p7-en="decay-e" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.energyKind === 'decay-e' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">فقدان الطاقة (مماس $\\tau/2$)</button>
          ${state.energyKind === 'decay-e' ? `<button type="button" data-p7-rprime="cycle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-amber-300 border border-amber-500/30 hover:bg-slate-700 transition">مقاومة الحلقة $R'_T = ${state.decayRt_ohm}\\;\\Omega$</button>` : ''}
        `;
        legend.innerHTML = `
          <span>الطاقة المغنطيسية $E_m(t) = \\frac{1}{2} L i^2(t)$ (متصلة، مرجع $E_{m,\\max} = 2.88\\text{ mJ}$)</span>
          <span class="text-purple-300 font-semibold" dir="ltr">$L = 0.40\\text{ H} \\;\\mid\\; I_0 = 120\\text{ mA}$</span>
        `;
        sliderLabel.innerHTML = 'الزمن النسبي $t / \\tau_0$ ($\\tau_0 = 4.0\\text{ ms}$):';
        metricsGrid.innerHTML = [
          metricCard('الطاقة المخزنة $E_m(t)$:', 'p7Val_em', '1.15 mJ', 'text-cyan-300'),
          metricCard('النسبة المئوية من $E_{m,\\max}$:', 'p7Val_pct', '40.0 %', 'text-purple-300'),
          metricCard('شدة التيار $i(t)$:', 'p7Val_emi', '75.9 mA', 'text-amber-300'),
          metricCard('العتبة / المماس الطاقي:', 'p7Val_emtau', 'Em(tau) = 0.40 Emax', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🔥</span> <span>${state.energyKind === 'decay-e' ? 'تنخفض الطاقة كـ $e^{-2t/\\tau\'}$: يقطع المماس عند $t=0$ المحور في $\\tau\'_E = \\frac{\\tau\'}{2}$! ومضاعفة $R\'_T$ ($100\\to 200\\;\\Omega$) تُقلص زمن الضياع للنصف!' : 'فخ الوطني: عند $t = \\tau$ يبلغ التيار $63.2\\% I_0$ لكن الطاقة هي $(0.632)^2 = 40.0\\%$ فقط من $E_{m,\\max}$ ($1.15\\text{ mJ}$)!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>خاصية الطاقة المغنطيسية:</b><br/>
          $E_m = \\frac{1}{2} L i^2$ دالة متصلة بفضل اتصال $i(t)$؛ خلال الانقطاع: $E_m(t_1) = 0.25 E_{m,\\max} \\implies t_1 = \\tau'\\ln 2$.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'step-rl') {
        const E = 12.0;
        const R = 90.0;
        const r = 10.0;
        const Rt = R + r; // 100 Ohm
        const I0_mA = (E / Rt) * 1000; // 120 mA
        const isDecay = state.stepType === 'decay';
        const tr = state.tRatio;

        const iVal = isDecay ? I0_mA * Math.exp(-tr) : I0_mA * (1 - Math.exp(-tr));
        const uRVal = (R * iVal) / 1000;
        const uLVal = isDecay ? -uRVal : E - uRVal;

        api.renderTex(statusEq, `i = ${iVal.toFixed(1)}\\text{ mA} \\;\\mid\\; u_L = ${uLVal.toFixed(2)}\\text{ V}`);
        api.renderTex(sliderVal, `t = ${tr.toFixed(2)}\\,\\tau \\;(${(tr * 4.0).toFixed(1)}\\text{ ms})`);

        // Plane mapped cleanly for [-12 .. +14] scaled units so decay uL (-10.8V) fits too!
        const plane = c.createPlane(W, H, { originX: 72, originY: 230, scaleX: 92, scaleY: 13 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 5.5, xStep: 1, yMin: -12, yMax: 14, yStep: 4 });
        c.drawAxes(ctx, plane);

        // Plot i(t) scaled to [0..12] units (1 unit = 10 mA)
        c.plotCurve(ctx, plane, (x) => (isDecay ? 12.0 * Math.exp(-x) : 12.0 * (1 - Math.exp(-x))), 0, 5.45, {
          color: isDecay ? '#f43f5e' : '#22d3ee',
          lineWidth: 3
        });

        c.drawLine(ctx, plane, 0, 12, 5.45, 12, { color: 'rgba(148,163,184,0.35)', dash: [4, 3] });
        c.drawLabel(ctx, '$I_0 = 120\\text{ mA} \\;/\\; E = 12\\text{ V}$', plane.toPxX(3.3), plane.toPxY(12) - 8, { color: '#94a3b8', font: 'bold 10px monospace' });

        if (state.showVolt) {
          c.plotCurve(
            ctx,
            plane,
            (x) => (isDecay ? -10.8 * Math.exp(-x) : 1.2 + 10.8 * Math.exp(-x)),
            0,
            5.45,
            { color: '#fbbf24', lineWidth: 2.4, dash: [6, 3] }
          );
          if (!isDecay) {
            c.drawLine(ctx, plane, 0, 1.2, 5.45, 1.2, { color: 'rgba(251,191,36,0.35)', dash: [3, 3] });
            c.drawLabel(ctx, '$u_{L,\\infty} = r I_0 = 1.2\\text{ V}$', plane.toPxX(3.6), plane.toPxY(1.2) - 8, { color: '#fde68a', font: 'bold 10px monospace' });
          } else {
            c.drawLabel(ctx, '$u_L(0^+) = -10.8\\text{ V}$', plane.toPxX(0.35), plane.toPxY(-10.8) + 4, { color: '#fde68a', font: 'bold 10px monospace' });
          }
          c.drawPoint(ctx, plane, tr, uLVal, { fill: '#fbbf24', radius: 5 });
        }

        c.drawProjections(ctx, plane, tr, iVal / 10, { color: 'rgba(34,211,238,0.4)', dash: [3, 3] });
        c.drawPoint(ctx, plane, tr, iVal / 10, { fill: isDecay ? '#f43f5e' : '#22d3ee', radius: 6.5 });
        c.drawLabel(ctx, '$i\\;(10\\text{ mA/div}) \\mid u_L\\;(\\text{V})$', 10, 22, { color: '#67e8f9', font: 'bold 10px monospace' });
        c.drawLabel(ctx, '$t / \\tau$', W - 18, plane.originY + 20, { color: '#94a3b8', font: 'bold 10px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#p7Val_i'), `${iVal.toFixed(1)}\\text{ mA}`);
        api.renderTex(hostEl.querySelector('#p7Val_uL'), `${uLVal.toFixed(2)}\\text{ V}`);
        api.renderTex(hostEl.querySelector('#p7Val_uR'), `${uRVal.toFixed(2)}\\text{ V}`);
        api.setMathHtml(hostEl.querySelector('#p7Val_reg'), tr >= 5 ? 'نظام دائم ($t \\ge 5\\tau$)' : 'نظام انتقالي ($t \\lt 5\\tau$)');
      } else if (state.mode === 'tau-param') {
        const L = state.L_H;
        const Rt = state.Rt_ohm;
        const E = state.E_volt;
        const tauMs = (L / Rt) * 1000;
        const I0_mA = (E / Rt) * 1000;
        const isDecay = state.tauType === 'decay';

        // Reference curve: L0 = 0.40 H, Rt0 = 100 Ohm, E0 = 12 V => tau0 = 4.0 ms, I0_ref = 120 mA
        const tauRef = 4.0;
        const I0Ref = 120.0;

        const maxTMs = 24.0;
        const maxIMa = 320.0;
        api.renderTex(statusEq, `\\tau = ${tauMs.toFixed(2)}\\text{ ms} \\;\\mid\\; I_0 = ${I0_mA.toFixed(0)}\\text{ mA}`);
        api.renderTex(sliderVal, `R_T = ${Rt}\\;\\Omega \\;\\mid\\; \\tau = ${tauMs.toFixed(2)}\\text{ ms}`);

        const plane = c.createPlane(W, H, { originX: 72, originY: 325, scaleX: 22.5, scaleY: 0.88 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: maxTMs, xStep: 4, yMin: 0, yMax: maxIMa, yStep: 60 });
        c.drawAxes(ctx, plane);

        // Reference curve in muted slate
        c.plotCurve(ctx, plane, (t) => (isDecay ? I0Ref * Math.exp(-t / tauRef) : I0Ref * (1 - Math.exp(-t / tauRef))), 0, maxTMs, {
          color: 'rgba(148,163,184,0.45)',
          lineWidth: 2,
          dash: [5, 4]
        });

        // Live curve
        c.plotCurve(ctx, plane, (t) => (isDecay ? I0_mA * Math.exp(-t / tauMs) : I0_mA * (1 - Math.exp(-t / tauMs))), 0, maxTMs, {
          color: isDecay ? '#f43f5e' : '#fbbf24',
          lineWidth: 3
        });

        const clampedI0 = Math.min(maxIMa - 8, I0_mA);
        if (!isDecay) {
          c.drawLine(ctx, plane, 0, clampedI0, maxTMs, clampedI0, { color: 'rgba(251,191,36,0.35)', dash: [3, 3] });
          c.drawLine(ctx, plane, 0, 0, Math.min(maxTMs, tauMs), I0_mA, { color: '#22d3ee', lineWidth: 2, dash: [4, 3] });
        } else {
          c.drawLine(ctx, plane, 0, I0_mA, Math.min(maxTMs, tauMs), 0, { color: '#a855f7', lineWidth: 2, dash: [4, 3] });
        }

        const itau = isDecay ? 0.3679 * I0_mA : 0.6321 * I0_mA;
        if (tauMs <= maxTMs) {
          c.drawProjections(ctx, plane, tauMs, itau, { color: 'rgba(52,211,153,0.5)', dash: [3, 3] });
          c.drawPoint(ctx, plane, tauMs, itau, { fill: '#34d399', radius: 6 });
          c.drawLabel(ctx, `$\\tau = ${tauMs.toFixed(1)}\\text{ ms}$`, plane.toPxX(tauMs) + 6, plane.toPxY(itau) - 8, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
        }
        c.drawLabel(ctx, '$i\\;(\\text{mA})$', 10, 22, { color: '#fde68a', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\text{ms})$', W - 18, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#p7Val_tau'), `${tauMs.toFixed(2)}\\text{ ms}`);
        api.renderTex(hostEl.querySelector('#p7Val_5tau'), `${(5 * tauMs).toFixed(1)}\\text{ ms}`);
        api.renderTex(hostEl.querySelector('#p7Val_itau'), `${itau.toFixed(1)}\\text{ mA}`);
        api.renderTex(hostEl.querySelector('#p7Val_i0'), `${I0_mA.toFixed(0)}\\text{ mA}`);
      } else if (state.mode === 'tri-coil') {
        const L = 0.25; // H
        const r = state.coilKind === 'real' ? 25.0 : 0.0;
        const Im = state.Im_mA / 1000; // A
        const T_ms = 8.0;
        const halfT_s = 0.004;
        const slopeMag = (2 * Im) / halfT_s; // A/s
        const La = L * slopeMag; // V (10.0 V when Im=80mA, 5.0V when 40mA)

        const tMs = state.triTimeMs;
        const inFirstHalf = tMs < 4.0;
        const didt = inFirstHalf ? slopeMag : -slopeMag;
        const iCurrA = inFirstHalf
          ? -Im + slopeMag * (tMs / 1000)
          : Im - slopeMag * ((tMs - 4.0) / 1000);
        const uLNow = r * iCurrA + L * didt;

        api.renderTex(statusEq, `\\frac{di}{dt} = ${didt >= 0 ? '+' : ''}${didt.toFixed(0)}\\text{ A/s} \\;\\mid\\; u_L = ${uLNow.toFixed(2)}\\text{ V}`);
        api.renderTex(sliderVal, `t = ${tMs.toFixed(2)}\\text{ ms} \\;(i = ${(iCurrA * 1000).toFixed(1)}\\text{ mA})`);

        // Two stacked horizontal scopes drawn cleanly
        const leftX = 72;
        const spanX = 560; // x per ms = 70 px
        const sx = spanX / T_ms;

        // Top trace center y = 92 (amplitude 55 px for +-Im)
        const topZeroY = 92;
        ctx.strokeStyle = 'rgba(148,163,184,0.22)';
        ctx.lineWidth = 1;
        ctx.strokeRect(leftX, 28, spanX, 128);
        ctx.beginPath();
        ctx.moveTo(leftX, topZeroY);
        ctx.lineTo(leftX + spanX, topZeroY);
        ctx.stroke();

        // Bottom trace center y = 266 (12.0 V max -> 70 px)
        const botZeroY = 266;
        ctx.strokeRect(leftX, 178, spanX, 176);
        ctx.beginPath();
        ctx.moveTo(leftX, botZeroY);
        ctx.lineTo(leftX + spanX, botZeroY);
        ctx.stroke();

        // Vertical dashed ticks at 2, 4, 6, 8 ms
        [2, 4, 6, 8].forEach((tm) => {
          const xTick = leftX + tm * sx;
          ctx.save();
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = tm === 4 ? 'rgba(148,163,184,0.45)' : 'rgba(100,116,139,0.25)';
          ctx.beginPath();
          ctx.moveTo(xTick, 28);
          ctx.lineTo(xTick, 354);
          ctx.stroke();
          ctx.restore();
          c.drawLabel(ctx, `$ ${tm}\\text{ ms}$`, xTick, 372, { color: '#94a3b8', font: 'bold 10px monospace', align: 'center' });
        });

        // Draw triangular i(t)
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(leftX, topZeroY + 48);
        ctx.lineTo(leftX + 4 * sx, topZeroY - 48);
        ctx.lineTo(leftX + 8 * sx, topZeroY + 48);
        ctx.stroke();

        // Draw uL(t) scaled (1 V = 5.5 px, fits up to +-14 V cleanly inside +-88 px)
        const vScale = 5.2;
        const u0p = r * (-Im) + La;
        const u4m = r * Im + La;
        const u4p = r * Im - La;
        const u8m = r * (-Im) - La;
        ctx.strokeStyle = state.coilKind === 'real' ? '#fbbf24' : '#34d399';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(leftX, botZeroY - u0p * vScale);
        ctx.lineTo(leftX + 4 * sx, botZeroY - u4m * vScale);
        ctx.lineTo(leftX + 4 * sx, botZeroY - u4p * vScale);
        ctx.lineTo(leftX + 8 * sx, botZeroY - u8m * vScale);
        ctx.stroke();

        // Highlight midpoints where i = 0 -> uL = +-La
        [2, 6].forEach((tm, idx) => {
          const mx = leftX + tm * sx;
          const my = botZeroY - (idx === 0 ? La : -La) * vScale;
          ctx.fillStyle = '#a855f7';
          ctx.beginPath();
          ctx.arc(mx, my, 4.5, 0, Math.PI * 2);
          ctx.fill();
        });

        // Live time cursor line across both traces
        const cx = leftX + tMs * sx;
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = 'rgba(244,63,94,0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx, 28);
        ctx.lineTo(cx, 354);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#22d3ee';
        ctx.beginPath();
        ctx.arc(cx, topZeroY - (iCurrA / Im) * 48, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(cx, botZeroY - uLNow * vScale, 5.5, 0, Math.PI * 2);
        ctx.fill();

        c.drawLabel(ctx, '$i(t)$', 16, 44, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, `$+${state.Im_mA}\\text{ mA}$`, 10, 58, { color: '#94a3b8', font: '9.5px monospace' });
        c.drawLabel(ctx, `$-${state.Im_mA}\\text{ mA}$`, 10, 144, { color: '#94a3b8', font: '9.5px monospace' });
        c.drawLabel(ctx, '$u_L(t)$', 14, 198, { color: '#fde68a', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, `$+${La.toFixed(0)}\\text{ V}$`, 14, botZeroY - La * vScale + 4, { color: '#a855f7', font: 'bold 9.5px monospace' });
        c.drawLabel(ctx, `$-${La.toFixed(0)}\\text{ V}$`, 14, botZeroY + La * vScale + 4, { color: '#a855f7', font: 'bold 9.5px monospace' });

        api.renderTex(hostEl.querySelector('#p7Val_L'), '250\\text{ mH}');
        api.renderTex(hostEl.querySelector('#p7Val_didt'), `${didt >= 0 ? '+' : ''}${didt.toFixed(1)}\\text{ A/s}`);
        api.renderTex(hostEl.querySelector('#p7Val_uTri'), `${uLNow >= 0 ? '+' : ''}${uLNow.toFixed(2)}\\text{ V}`);
        api.renderTex(hostEl.querySelector('#p7Val_zero'), `\\pm ${La.toFixed(1)}\\text{ V}`);
      } else {
        const L = 0.40;
        const I0 = 0.120;
        const EmMax = 0.5 * L * I0 * I0 * 1000; // 2.88 mJ
        const isDec = state.energyKind === 'decay-e';
        const tauRatio = isDec ? 100 / state.decayRt_ohm : 1.0; // 1.0 when Rt=100, 0.5 when Rt=200
        const tr = state.tRatio;

        const iNow_A = isDec ? I0 * Math.exp(-tr / tauRatio) : I0 * (1 - Math.exp(-tr));
        const Em = 0.5 * L * iNow_A * iNow_A * 1000;
        const pct = (Em / EmMax) * 100;

        api.renderTex(statusEq, `E_m = ${Em.toFixed(2)}\\text{ mJ}\\; (${pct.toFixed(1)}\\%) \\;\\mid\\; i = ${(iNow_A * 1000).toFixed(1)}\\text{ mA}`);
        api.renderTex(sliderVal, `t / \\tau_0 = ${tr.toFixed(2)} \\;(${(tr * 4.0).toFixed(1)}\\text{ ms})`);

        const plane = c.createPlane(W, H, { originX: 72, originY: 325, scaleX: 92, scaleY: 85 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 5.5, xStep: 1, yMin: 0, yMax: 3.2, yStep: 0.5 });
        c.drawAxes(ctx, plane);

        c.drawLine(ctx, plane, 0, EmMax, 5.45, EmMax, { color: 'rgba(148,163,184,0.4)', dash: [4, 3] });
        c.drawLabel(ctx, '$E_{m,\\max} = 2.88\\text{ mJ}$', plane.toPxX(0.15), plane.toPxY(EmMax) - 8, { color: '#cbd5e1', font: 'bold 10px monospace' });

        if (!isDec) {
          c.plotCurve(ctx, plane, (x) => EmMax * Math.pow(1 - Math.exp(-x), 2), 0, 5.45, { color: '#22d3ee', lineWidth: 3 });
          const em1 = EmMax * Math.pow(1 - Math.exp(-1), 2);
          c.drawPoint(ctx, plane, 1.0, em1, { fill: '#a855f7', radius: 5 });
          c.drawLabel(ctx, '$E_m(\\tau) = 1.15\\text{ mJ}\\; (40.0\\%)$', plane.toPxX(1.15), plane.toPxY(em1) + 14, { color: '#d8b4fe', font: 'bold 10px monospace' });
        } else {
          c.plotCurve(ctx, plane, (x) => EmMax * Math.exp((-2 * x) / tauRatio), 0, 5.45, { color: '#f43f5e', lineWidth: 3 });
          const tauE = 0.5 * tauRatio;
          c.drawLine(ctx, plane, 0, EmMax, tauE, 0, { color: '#fbbf24', lineWidth: 2, dash: [5, 3] });
          c.drawPoint(ctx, plane, tauE, 0, { fill: '#fbbf24', radius: 5 });
          c.drawLabel(ctx, `Tangente $\\to \\tau'/2 = ${(tauE * 4.0).toFixed(1)}\\text{ ms}$`, plane.toPxX(tauE) + 8, plane.toPxY(0.22) - 4, { color: '#fde68a', font: 'bold 10px monospace' });
        }

        c.drawProjections(ctx, plane, tr, Em, { color: 'rgba(168,85,247,0.5)', dash: [3, 3] });
        c.drawPoint(ctx, plane, tr, Em, { fill: '#22d3ee', radius: 6.5 });
        c.drawLabel(ctx, '$E_m\\;(\\text{mJ})$', 10, 22, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t / \\tau_0$', W - 18, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#p7Val_em'), `${Em.toFixed(2)}\\text{ mJ}`);
        api.renderTex(hostEl.querySelector('#p7Val_pct'), `${pct.toFixed(1)}\\,\\%`);
        api.renderTex(hostEl.querySelector('#p7Val_emi'), `${(iNow_A * 1000).toFixed(1)}\\text{ mA}`);
        api.renderTex(hostEl.querySelector('#p7Val_emtau'), isDec
          ? `\\tau'_E = ${(2.0 * tauRatio).toFixed(1)}\\text{ ms}`
          : '0.400\\,E_{m,\\max}');
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'step-rl' || modeId === 'energy-rl') {
        slider.min = 0; slider.max = 5.5; slider.step = 0.05; slider.value = state.tRatio.toFixed(2);
      } else if (modeId === 'tau-param') {
        slider.min = 40; slider.max = 250; slider.step = 10; slider.value = Math.round(state.Rt_ohm);
      } else {
        slider.min = 0; slider.max = 8.0; slider.step = 0.05; slider.value = state.triTimeMs.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p7-mode]');
      if (mBtn) return setMode(mBtn.dataset.p7Mode);
      const sBtn = e.target.closest('[data-p7-step]');
      if (sBtn) {
        state.stepType = sBtn.dataset.p7Step;
        syncChrome();
        return drawFrame();
      }
      const vBtn = e.target.closest('[data-p7-volt]');
      if (vBtn) {
        state.showVolt = !state.showVolt;
        syncChrome();
        return drawFrame();
      }
      const ttBtn = e.target.closest('[data-p7-tautype]');
      if (ttBtn) {
        state.tauType = ttBtn.dataset.p7TauType || ttBtn.dataset.p7Tautype;
        syncChrome();
        return drawFrame();
      }
      const lBtn = e.target.closest('[data-p7-l]');
      if (lBtn) {
        state.L_H = state.L_H === 0.40 ? 0.80 : state.L_H === 0.80 ? 0.20 : 0.40;
        syncChrome();
        return drawFrame();
      }
      const eBtn = e.target.closest('[data-p7-e]');
      if (eBtn) {
        state.E_volt = state.E_volt < 15 ? 18.0 : 12.0;
        syncChrome();
        return drawFrame();
      }
      const cBtn = e.target.closest('[data-p7-coil]');
      if (cBtn) {
        state.coilKind = cBtn.dataset.p7Coil;
        syncChrome();
        return drawFrame();
      }
      const imBtn = e.target.closest('[data-p7-im]');
      if (imBtn) {
        state.Im_mA = state.Im_mA === 80 ? 40 : 80;
        syncChrome();
        return drawFrame();
      }
      const enBtn = e.target.closest('[data-p7-en]');
      if (enBtn) {
        state.energyKind = enBtn.dataset.p7En;
        syncChrome();
        return drawFrame();
      }
      const rpBtn = e.target.closest('[data-p7-rprime]');
      if (rpBtn) {
        state.decayRt_ohm = state.decayRt_ohm === 100 ? 200 : 100;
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
      state.stepType = 'growth';
      state.showVolt = true;
      state.tRatio = 1.0;
      state.tauType = 'growth';
      state.Rt_ohm = 100;
      state.L_H = 0.40;
      state.E_volt = 12.0;
      state.coilKind = 'real';
      state.Im_mA = 80;
      state.triTimeMs = 2.0;
      state.energyKind = 'growth-e';
      state.decayRt_ohm = 100;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'step-rl' || state.mode === 'energy-rl') state.tRatio = v;
      else if (state.mode === 'tau-param') state.Rt_ohm = v;
      else state.triTimeMs = v;
      drawFrame();
    });

    hostEl._p7SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('step-rl');
  }

  global.EulerAcademy.registerSimulator('phys-07', { mount });
})(window);
