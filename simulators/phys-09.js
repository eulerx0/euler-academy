/**
 * Euler Academy — Interactive 4-Mode EM Waves & AM Modulation/Demodulation Laboratory (Physics Lesson 09)
 * (1. AM Waveform u_s(t) = A[1+m cos(2pi fs t)]cos(2pi Fp t) & Overmodulation Trap m > 1,
 *  2. Trapezoid Method (X-Y Mode: B, b) vs Frequency Spectrum (Fp - fs, Fp, Fp + fs),
 *  3. Diode + RC Envelope Detector Condition Tp << tau = RC < Ts (Good vs Too Fast vs Too Slow),
 *  4. AM Receiver Stages: LC Tank Resonance Selection (f0 = Fp) & Passe-haut DC Removal)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'am-wave', label: '1. التوتر المضمَّن و $m$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'trapezoid', label: '2. شبه المنحرف والطيف', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'demod-rc', label: '3. كشف الغلاف $T_p \\ll RC \\lt T_s$', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'radio-stages', label: '4. الانتقاء $LC$ وعزل $U_0$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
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
      mode: 'am-wave',
      mVal: 0.5,
      ratioK: 14, // Fp / fs: 14 (>=10) or 5 (<10)
      viewKind: 'trap', // 'trap' | 'spec'
      mTrap: 0.6,
      tauNorm: 0.16, // tau / Ts in [0.02 .. 1.60], Tp/Ts = 1/16 = 0.0625
      stageKind: 'lc', // 'lc' | 'hp'
      c1_nF: 1.01, // LC tuning capacitance nF (L=1.60 mH => f0=125 kHz at 1.013 nF)
      u0Dc: 2.0,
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
                مختبر الموجات الكهرمغنطيسية وتضمين الوسع • الفيزياء الدرس 09
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Modulation AM, Trapèze & Démodulation (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي التوتر المضمَّن وفرط التضمين، شبه المنحرف $X-Y$ وطيف الترددات، كشف الغلاف $RC$، ودارة الانتقاء $LC$
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p9-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p9SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p9Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p9Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p9PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p9ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p9StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">m = 0.50 &lt; 1 | Fp = 14 fs</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p9SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p9SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p9Slider" min="0.15" max="1.50" step="0.05" value="0.50" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p9MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p9Banner"></div>
            <div id="p9RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p9Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p9SubBar');
    const legend = hostEl.querySelector('#p9Legend');
    const playBtn = hostEl.querySelector('#p9PlayBtn');
    const resetBtn = hostEl.querySelector('#p9ResetBtn');
    const statusEq = hostEl.querySelector('#p9StatusEq');
    const slider = hostEl.querySelector('#p9Slider');
    const sliderLabel = hostEl.querySelector('#p9SliderLabel');
    const sliderVal = hostEl.querySelector('#p9SliderVal');
    const metricsGrid = hostEl.querySelector('#p9MetricsGrid');
    const banner = hostEl.querySelector('#p9Banner');
    const ruleBox = hostEl.querySelector('#p9RuleBox');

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

      if (state.mode === 'am-wave') {
        state.mVal += dt * 0.35;
        if (state.mVal > 1.5) state.mVal = 0.15;
        slider.value = state.mVal.toFixed(2);
      } else if (state.mode === 'trapezoid') {
        state.mTrap += dt * 0.35;
        if (state.mTrap > 1.4) state.mTrap = 0.1;
        slider.value = state.mTrap.toFixed(2);
      } else if (state.mode === 'demod-rc') {
        state.tauNorm += dt * 0.32;
        if (state.tauNorm > 1.6) state.tauNorm = 0.02;
        slider.value = state.tauNorm.toFixed(2);
      } else if (state.stageKind === 'lc') {
        state.c1_nF += dt * 0.55;
        if (state.c1_nF > 2.5) state.c1_nF = 0.4;
        slider.value = state.c1_nF.toFixed(2);
      } else {
        state.u0Dc += dt * 0.85;
        if (state.u0Dc > 3.0) state.u0Dc = 0;
        slider.value = state.u0Dc.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p9-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'am-wave') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نظام التضمين:</span>
          <button type="button" data-p9-am="good" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.mVal < 0.96 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تضمين جيد $m=0.50$</button>
          <button type="button" data-p9-am="crit" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${Math.abs(state.mVal - 1.0) <= 0.04 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">الحد الحرج $m=1.00$</button>
          <button type="button" data-p9-am="over" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.mVal > 1.04 ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">فرط التضمين $m=1.35$</button>
          <span class="text-xs text-slate-400 font-semibold px-1">نسبة الترددات:</span>
          <button type="button" data-p9-ratio="14" class="px-2 py-1 rounded-lg text-xs font-bold ${state.ratioK === 14 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">$F_p = 14\\,f_s$</button>
          <button type="button" data-p9-ratio="5" class="px-2 py-1 rounded-lg text-xs font-bold ${state.ratioK === 5 ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">$F_p = 5\\,f_s$</button>
        `;
        legend.innerHTML = `
          <span>التوتر المضمَّن <bdi class="math-inline" dir="ltr">$u_s(t) = A[1 + m\\cos(2\\pi f_s t)]\\cos(2\\pi F_p t)$</bdi> مع $A = 2.0\\text{ V}$</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$t / T_s \\in [0,\\; 1.5]$</span>
        `;
        sliderLabel.innerHTML = 'نسبة التضمين <bdi class="math-inline" dir="ltr">$m = \\frac{S_m}{U_0}$</bdi>:';
        metricsGrid.innerHTML = [
          metricCard('نسبة التضمين $m$:', 'p9Val_m', '0.50', 'text-cyan-300'),
          metricCard('القيمتان الحديتان $U_{\\max}, U_{\\min}$:', 'p9Val_uv', '3.00 / 1.00 V', 'text-amber-300'),
          metricCard('نسبة $F_p / f_s$:', 'p9Val_rat', '14 (جيد)', 'text-emerald-300'),
          metricCard('تشخيص الجودة:', 'p9Val_diag', 'تضمين جيد', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>⚡</span> <span>عندما يتجاوز $m$ القيمة $1$ يصبح <bdi class="math-inline" dir="ltr">$1 + m\\cos(\\omega_s t) \\lt 0$</bdi> فينعكس الغلاف العلوي ويتقاطع مع السفلي (فرط التضمين)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>صيغة راسم التذبذب وشروط التضمين الجيد:</b><br/>
          <bdi class="math-inline" dir="ltr">$m = \\frac{U_{\\max} - U_{\\min}}{U_{\\max} + U_{\\min}}$</bdi> (عند $m \\lt 1$)؛ الشرطان اللازمان هما <b>$m \\lt 1$</b> (أي $U_0 \\gt S_m$) و<b>$F_p \\gg f_s$</b> (عملياً $F_p \\ge 10 f_s$).
        `;
      } else if (state.mode === 'trapezoid') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">أداة القياس:</span>
          <button type="button" data-p9-view="trap" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.viewKind === 'trap' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">شبه المنحرف (الوضع $X-Y$)</button>
          <button type="button" data-p9-view="spec" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.viewKind === 'spec' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">طيف الترددات ($F_p \\pm f_s$)</button>
        `;
        legend.innerHTML = state.viewKind === 'trap'
          ? `<span>ربط $X = s(t)+U_0$ و$Y = u_s(t)$: راقب تحول شبه المنحرف ($m\\lt 1$) إلى مثلث ($m=1$) ثم <b>فراشة</b> ($m\\gt 1$)!</span><span class="text-amber-300 font-semibold" dir="ltr">Mode $X-Y$</span>`
          : `<span>التحليل الطيفي: الحزة المركزية بوسع $A$ والحزتان الجانبيتان $F_p \\pm f_s$ بوسع <bdi class="math-inline" dir="ltr">$\\frac{mA}{2}$</bdi></span><span class="text-cyan-300 font-semibold" dir="ltr">$F_p = 50\\text{ kHz},\\; f_s = 5\\text{ kHz}$</span>`;
        sliderLabel.innerHTML = 'نسبة التضمين $m$:';
        metricsGrid.innerHTML = state.viewKind === 'trap'
          ? [
              metricCard('القاعدة الكبرى $B = 2U_{\\max}$:', 'p9Val_B', '6.40 V', 'text-amber-300'),
              metricCard('القاعدة الصغرى $b = 2U_{\\min}$:', 'p9Val_b', '1.60 V', 'text-emerald-300'),
              metricCard('نسبة التضمين $\\frac{B-b}{B+b}$:', 'p9Val_tm', '0.60', 'text-cyan-300'),
              metricCard('شكل الرسم $X-Y$:', 'p9Val_shape', 'شبه منحرف مفتوح', 'text-purple-300')
            ].join('')
          : [
              metricCard('وسع الحاملة المركزية $A$:', 'p9Val_B', '2.00 V', 'text-cyan-300'),
              metricCard('وسع الحزة الجانبية $\\frac{mA}{2}$:', 'p9Val_b', '0.60 V', 'text-emerald-300'),
              metricCard('عرض الحزمة المارة $\\Delta F = 2f_s$:', 'p9Val_tm', '10.0 kHz', 'text-amber-300'),
              metricCard('التركيبة الترددية:', 'p9Val_shape', '45 / 50 / 55 kHz', 'text-purple-300')
            ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>📐</span> <span>فخ د. الرياح: عندما تصير $u_1 = s+U_0 \\lt 0$ ينعكس غلاف $u_s$ في الجهة اليسرى وتظهر صورة الفراشة المتقاطعة ($m \\gt 1$)!</span>
          </div>
        `;
        ruleBox.innerHTML = state.viewKind === 'trap'
          ? `<b>قاعدة شبه المنحرف:</b> عند عدم فرط التضمين ($m \\lt 1$): <bdi class="math-inline" dir="ltr">$m = \\frac{B - b}{B + b} = \\frac{2U_{\\max} - 2U_{\\min}}{2U_{\\max} + 2U_{\\min}}$</bdi>.`
          : `<b>نشر الطيف:</b> <bdi class="math-inline" dir="ltr">$u_s(t) = A\\cos(2\\pi F_p t) + \\frac{mA}{2}\\cos(2\\pi(F_p-f_s)t) + \\frac{mA}{2}\\cos(2\\pi(F_p+f_s)t)$</bdi>.`;
      } else if (state.mode === 'demod-rc') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">ضبط ثابتة الزمن $\\tau = R_2 C_2$:</span>
          <button type="button" data-p9-tau="fast" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.tauNorm < 0.07 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\tau \\le T_p$ (تفريغ سريع)</button>
          <button type="button" data-p9-tau="good" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.tauNorm >= 0.07 && state.tauNorm <= 0.65 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$T_p \\ll \\tau \\lt T_s$ (جيد)</button>
          <button type="button" data-p9-tau="slow" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.tauNorm > 0.65 ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\tau \\ge T_s$ (تفريغ بطيء)</button>
        `;
        legend.innerHTML = `
          <span>التقويم الأحادي عبر الصمام الثنائي (رمادي) + توتر الغلاف عبر $R_2//C_2$ مع <bdi class="math-inline" dir="ltr">$T_p = 0.0625\\,T_s$</bdi></span>
          <span class="text-emerald-300 font-semibold" dir="ltr">Passe-bas (Diode + $RC$)</span>
        `;
        sliderLabel.innerHTML = 'النسبة البُعدية <bdi class="math-inline" dir="ltr">$\\tau / T_s$</bdi> (مع $T_p / T_s = 0.0625$):';
        metricsGrid.innerHTML = [
          metricCard('النسبة $\\tau / T_s$:', 'p9Val_ts', '0.16', 'text-emerald-300'),
          metricCard('النسبة $\\tau / T_p$:', 'p9Val_tp', '2.56', 'text-cyan-300'),
          metricCard('حالة الغلاف الملتقط:', 'p9Val_dstate', 'كشف غلاف جيد', 'text-amber-300'),
          metricCard('دور هذا الطابق:', 'p9Val_drole', 'Passe-bas', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>✅</span> <span>الكشف الممتاز يتحقق عندما تكون $\\tau = R_2 C_2$ كبيرة أمام $T_p$ فتخفي تموج الحاملة، وأصغر من $T_s$ فتواكب هبوط الغلاف!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>شرط كشف الغلاف الجيد (فقرة 48):</b><br/>
          <bdi class="math-inline" dir="ltr">$T_p \\ll R_2 C_2 \\lt T_s \\iff \\frac{1}{F_p} \\ll R_2 C_2 \\lt \\frac{1}{f_s}$</bdi> (البُعد الزمني: <bdi class="math-inline" dir="ltr">$[RC] = \\mathrm{T}$</bdi>).
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">طوابق المستقبِل الإذاعي AM:</span>
          <button type="button" data-p9-stage="lc" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.stageKind === 'lc' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">1. دارة الانتقاء $LC$ (` + 'Passe-bande' + `)</button>
          <button type="button" data-p9-stage="hp" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.stageKind === 'hp' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">3. حذف المستمر $C_3 R_3$ (` + 'Passe-haut' + `)</button>
        `;
        legend.innerHTML = state.stageKind === 'lc'
          ? `<span>توليف مكثف الانتقاء $C_1$ (مع $L = 1.60\\text{ mH}$) ليلتقط رنين $f_0 = \\frac{1}{2\\pi\\sqrt{LC_1}}$ تردد المحطة $F_p = 125\\text{ kHz}$</span><span class="text-purple-300 font-semibold" dir="ltr">$f_0 = F_p = 125\\text{ kHz}$</span>`
          : `<span>حذف المركبة المستمرة $+U'_0$ عبر مرشح التوالي $C_3 - R_3$ لاسترجاع الإشارة $s(t)$ متمركزة حول $0\\text{ V}$</span><span class="text-cyan-300 font-semibold" dir="ltr">$u_{\\text{out}}(t) = k'\\,s(t)$</span>`;
        sliderLabel.innerHTML = state.stageKind === 'lc' ? 'سعة مكثف الانتقاء $C_1$ ($\\text{nF}$):' : 'التوتر المستمر المضاف $U\'_0$ ($\\text{V}$):';
        metricsGrid.innerHTML = state.stageKind === 'lc'
          ? [
              metricCard('السعة المضبوطة $C_1$:', 'p9Val_s1', '1.01 nF', 'text-purple-300'),
              metricCard('تردد الرنين $f_0 = \\frac{1}{2\\pi\\sqrt{LC_1}}$:', 'p9Val_s2', '125.2 kHz', 'text-cyan-300'),
              metricCard('الفرق $|f_0 - F_p|$:', 'p9Val_s3', '0.2 kHz', 'text-amber-300'),
              metricCard('حالة الاستقبال:', 'p9Val_s4', 'انتقاء ممتاز!', 'text-emerald-300')
            ].join('')
          : [
              metricCard('المركبة المستمرة المزالة $U\'_0$:', 'p9Val_s1', '2.00 V', 'text-amber-300'),
              metricCard('القيمة المتوسطة قبل $C_3$:', 'p9Val_s2', '+2.00 V', 'text-rose-300'),
              metricCard('القيمة المتوسطة بعد $C_3$:', 'p9Val_s3', '0.00 V', 'text-emerald-300'),
              metricCard('دور هذا الطابق:', 'p9Val_s4', 'Passe-haut', 'text-purple-300')
            ].join('');
        banner.innerHTML = state.stageKind === 'lc'
          ? `<div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2"><span>📻</span> <span>تتحقق ذروة الرنين الانتقائي عند $C_1 \\approx 1.01\\text{ nF}$ حيث يطابق $f_0$ تردد المحطة المستهدفة $125\\text{ kHz}$!</span></div>`
          : `<div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2"><span>🔊</span> <span>يحجز المكثف $C_3$ التوتر المستمر $+U'_0$ تماماً لكي يستقبل مكبر الصوت الإشارة المتناوبة الصافية $s(t)$!</span></div>`;
        ruleBox.innerHTML = state.stageKind === 'lc'
          ? `<b>علاقة الرنين في الدارة السدادة:</b> <bdi class="math-inline" dir="ltr">$f_0 = \\frac{1}{2\\pi\\sqrt{L C_1}} = F_p \\implies C_1 = \\frac{1}{4\\pi^2 L F_p^2}$</bdi>.`
          : `<b>تركيبة الطابق الثالث:</b> مكثف $C_3$ على التوالي متبوع بمقاومة $R_3$ نحو الهيكل (توتر الخروج بين مربطَي $R_3$ — مرشح ممرر للترددات العالية).`;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'am-wave') {
        const m = state.mVal;
        const rk = state.ratioK;
        const A = 2.0;
        const plane = c.createPlane(W, H, { originX: 60, originY: 195, scaleX: 375, scaleY: 36 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 1.5, xStep: 0.25, yMin: -5, yMax: 5, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Envelopes +A(1 + m cos(2pi u)) & -A(1 + m cos(2pi u))
        c.plotCurve(ctx, plane, (u) => A * (1 + m * Math.cos(2 * Math.PI * u)), 0, 1.5, {
          color: m > 1.001 ? '#f43f5e' : '#fbbf24',
          lineWidth: 2.2,
          dash: [6, 4],
          step: 0.015
        });
        c.plotCurve(ctx, plane, (u) => -A * (1 + m * Math.cos(2 * Math.PI * u)), 0, 1.5, {
          color: m > 1.001 ? '#f43f5e' : '#34d399',
          lineWidth: 1.8,
          dash: [5, 4],
          step: 0.015
        });
        c.plotCurve(ctx, plane, (u) => A * (1 + m * Math.cos(2 * Math.PI * u)) * Math.cos(2 * Math.PI * rk * u), 0, 1.5, {
          color: '#22d3ee',
          lineWidth: 1.8,
          step: 0.003
        });

        c.drawLabel(ctx, '$t / T_s$', plane.toPxX(1.38), plane.toPxY(-0.5), { color: '#94a3b8', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$u_s(t)\\;[\\text{V}]$', plane.toPxX(0.03), plane.toPxY(4.5), { color: '#67e8f9', font: 'bold 10.5px monospace' });

        const uMax = A * (1 + m);
        const uMin = A * (1 - m);
        api.renderTex(sliderVal, `m = ${m.toFixed(2)}`);
        api.renderTex(statusEq, `m = ${m.toFixed(2)} ${m < 1 ? '\\lt 1' : m > 1 ? '\\gt 1\\;(\\text{OVER!})' : '= 1'} \\;\\mid\\; F_p = ${rk}\\,f_s`);
        api.renderTex(hostEl.querySelector('#p9Val_m'), m.toFixed(2));
        api.renderTex(hostEl.querySelector('#p9Val_uv'), `${uMax.toFixed(2)} \\;/\\; ${uMin.toFixed(2)}\\text{ V}`);
        api.setMathHtml(hostEl.querySelector('#p9Val_rat'), rk >= 10 ? `$ ${rk}$ (ممتاز)` : `$ ${rk}$ (ضعيف $\\lt 10$!)`);
        api.setMathHtml(hostEl.querySelector('#p9Val_diag'), m > 1.001
          ? 'فرط التضمين (تشويه!)'
          : rk < 10
            ? 'حاملة غير كافية ($F_p \\lt 10f_s$)'
            : Math.abs(m - 1) <= 0.02 ? 'الحد الحرج ($m = 1$)' : 'تضمين جيد ($m \\lt 1$)');
      } else if (state.mode === 'trapezoid') {
        const m = state.mTrap;
        const A = 2.0;
        if (state.viewKind === 'trap') {
          const plane = c.createPlane(W, H, { originX: 165, originY: 195, scaleX: 115, scaleY: 36 });
          c.drawGrid(ctx, plane, { xMin: -1, xMax: 4, xStep: 0.5, yMin: -5, yMax: 5, yStep: 1 });
          c.drawAxes(ctx, plane);

          // In X-Y mode: X(t) = u1 = U0*(1 + m cos), scaled so U0 = 2.0 (right shifted!) => at u=0..1, X ranges from U0(1-m) to U0(1+m)
          const u0 = 2.0;
          const xL = u0 * (1 - m);
          const xR = u0 * (1 + m);
          const yL = A * (1 - m);
          const yR = A * (1 + m);

          // Shaded interior polygon(s)
          ctx.save();
          ctx.fillStyle = m > 1 ? 'rgba(244, 63, 94, 0.18)' : 'rgba(192, 132, 252, 0.22)';
          ctx.strokeStyle = m > 1 ? '#f43f5e' : '#c084fc';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(plane.toPxX(xL), plane.toPxY(yL));
          ctx.lineTo(plane.toPxX(xR), plane.toPxY(yR));
          ctx.lineTo(plane.toPxX(xR), plane.toPxY(-yR));
          ctx.lineTo(plane.toPxX(xL), plane.toPxY(-yL));
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Internal carrier diagonal shading inside trapezoid
          for (let j = 0; j <= 16; j++) {
            const x = xL + (j / 16) * (xR - xL);
            const y = A * (x / u0);
            c.drawLine(ctx, plane, x, y, x, -y, { color: 'rgba(34, 211, 238, 0.35)', lineWidth: 1.2 });
          }
          ctx.restore();

          c.drawLabel(ctx, `$B = ${(2 * yR).toFixed(2)}\\text{ V}$`, plane.toPxX(xR) + 8, plane.toPxY(0), { color: '#fbbf24', font: 'bold 11px monospace' });
          c.drawLabel(ctx, `$b = ${(2 * Math.abs(yL)).toFixed(2)}\\text{ V}$`, plane.toPxX(xL) - 8, plane.toPxY(0) - 10, { color: '#34d399', font: 'bold 11px monospace', align: 'right' });
          c.drawLabel(ctx, '$X = u_1(t)$', plane.toPxX(3.1), plane.toPxY(-0.6), { color: '#94a3b8', font: 'bold 10.5px monospace' });

          api.renderTex(sliderVal, `m = ${m.toFixed(2)}`);
          api.renderTex(statusEq, `B = ${(2 * yR).toFixed(2)}\\text{ V} \\;\\mid\\; b = ${(2 * Math.abs(yL)).toFixed(2)}\\text{ V} \\;\\mid\\; X_{\\min} = ${xL.toFixed(2)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p9Val_B'), `${(2 * yR).toFixed(2)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p9Val_b'), `${(2 * yL).toFixed(2)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p9Val_tm'), m.toFixed(2));
          api.setMathHtml(hostEl.querySelector('#p9Val_shape'), m > 1.001
            ? 'فراشة متقاطعة ($m \\gt 1$!)'
            : Math.abs(m - 1) <= 0.02 ? 'مثلث برأس منعدم ($m = 1$)' : 'شبه منحرف مفتوح ($m \\lt 1$)');
        } else {
          const plane = c.createPlane(W, H, { originX: 70, originY: 325, scaleX: 11.5, scaleY: 98 });
          // Custom frequency axis 30 .. 70 kHz -> map f-30
          c.drawGrid(ctx, plane, { xMin: 0, xMax: 50, xStep: 5, yMin: 0, yMax: 2.8, yStep: 0.5 });
          c.drawLine(ctx, plane, 0, 0, 50, 0, { color: '#64748b', lineWidth: 1.6 });
          c.drawLine(ctx, plane, 0, 0, 0, 2.8, { color: '#64748b', lineWidth: 1.6 });

          const hSide = (m * A) / 2;
          // Peaks at x=15 (45kHz), 20 (50kHz), 25 (55kHz) mapped by x = f - 30 -> 15, 20, 25 wait scaleX=11.5 * 45 = 517
          const drawSpike = (fKHz, val, col, lbl) => {
            const fx = fKHz - 25;
            c.drawLine(ctx, plane, fx, 0, fx, val, { color: col, lineWidth: 5 });
            c.drawPoint(ctx, plane, fx, val, { fill: col, radius: 4.5, stroke: '#ffffff' });
            c.drawLabel(ctx, `$ ${fKHz}\\text{ kHz}$`, plane.toPxX(fx), plane.toPxY(0) + 16, { color: col, font: 'bold 10px monospace', align: 'center' });
            c.drawLabel(ctx, lbl, plane.toPxX(fx), plane.toPxY(val) - 10, { color: col, font: 'bold 10px monospace', align: 'center' });
          };
          drawSpike(45, hSide, '#34d399', `$ ${hSide.toFixed(2)}\\text{ V}$`);
          drawSpike(50, A, '#22d3ee', `$A = ${A.toFixed(1)}\\text{ V}$`);
          drawSpike(55, hSide, '#34d399', `$ ${hSide.toFixed(2)}\\text{ V}$`);

          // Bandwidth span bar
          c.drawLine(ctx, plane, 20, 2.35, 30, 2.35, { color: '#fbbf24', lineWidth: 2, dash: [4, 3] });
          c.drawLabel(ctx, '$\\Delta F = 2f_s = 10\\text{ kHz}$', plane.toPxX(25), plane.toPxY(2.35) - 8, { color: '#fde68a', font: 'bold 10.5px monospace', align: 'center' });

          api.renderTex(sliderVal, `m = ${m.toFixed(2)}`);
          api.renderTex(statusEq, `A = ${A.toFixed(2)}\\text{ V} \\;\\mid\\; \\frac{mA}{2} = ${hSide.toFixed(2)}\\text{ V} \\;\\mid\\; \\Delta F = 10\\text{ kHz}`);
          api.renderTex(hostEl.querySelector('#p9Val_B'), `${A.toFixed(2)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p9Val_b'), `${hSide.toFixed(2)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p9Val_tm'), '10.0\\text{ kHz}');
          api.renderTex(hostEl.querySelector('#p9Val_shape'), '45 \\;/\\; 50 \\;/\\; 55\\text{ kHz}');
        }
      } else if (state.mode === 'demod-rc') {
        const tau = state.tauNorm;
        const tp = 1 / 16; // 0.0625
        const plane = c.createPlane(W, H, { originX: 55, originY: 318, scaleX: 390, scaleY: 66 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 1.5, xStep: 0.25, yMin: -0.5, yMax: 4.0, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Plot half-wave rectified carrier & ideal upper envelope + real simulated RC voltage
        c.plotCurve(ctx, plane, (u) => 2.2 * (1 + 0.55 * Math.cos(2 * Math.PI * u)), 0, 1.5, {
          color: 'rgba(251, 191, 36, 0.45)',
          lineWidth: 1.5,
          dash: [5, 4],
          step: 0.015
        });

        const N = 450;
        const dt = 1.5 / N;
        let vCap = 2.2 * 1.55;
        ctx.save();
        // Draw rectified wave in grey
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
          const u = i * dt;
          const env = 2.2 * (1 + 0.55 * Math.cos(2 * Math.PI * u));
          const w = Math.max(0, env * Math.cos(2 * Math.PI * 16 * u));
          const px = plane.toPxX(u);
          const py = plane.toPxY(w);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Draw capacitor envelope curve
        const col = tau < tp * 1.3 ? '#f59e0b' : tau >= 0.7 ? '#f43f5e' : '#34d399';
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
          const u = i * dt;
          const env = 2.2 * (1 + 0.55 * Math.cos(2 * Math.PI * u));
          const w = Math.max(0, env * Math.cos(2 * Math.PI * 16 * u));
          if (i === 0) vCap = w;
          else vCap = Math.max(w, vCap * Math.exp(-dt / tau));
          const px = plane.toPxX(u);
          const py = plane.toPxY(vCap);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.restore();

        c.drawLabel(ctx, '$u_{\\text{env}}(t)\\;[RC]$', plane.toPxX(0.05), plane.toPxY(3.75), { color: col, font: 'bold 11px monospace' });
        c.drawLabel(ctx, 'Enveloppe idéale', plane.toPxX(0.85), plane.toPxY(3.55), { color: '#fcd34d', font: 'bold 10px monospace' });

        api.renderTex(sliderVal, `\\tau / T_s = ${tau.toFixed(2)}`);
        api.renderTex(statusEq, `T_p/T_s = 0.0625 \\;\\mid\\; \\tau/T_p = ${(tau / tp).toFixed(1)} \\;\\mid\\; \\tau/T_s = ${tau.toFixed(2)}`);
        api.renderTex(hostEl.querySelector('#p9Val_ts'), tau.toFixed(2));
        api.renderTex(hostEl.querySelector('#p9Val_tp'), (tau / tp).toFixed(2));
        hostEl.querySelector('#p9Val_dstate').textContent = tau < tp * 1.3
          ? 'سيء: تموج الحاملة!'
          : tau >= 0.7 ? 'سيء: تفريغ بطيء!' : 'كشف غلاف جيد!';
        hostEl.querySelector('#p9Val_drole').textContent = 'Passe-bas';
      } else {
        if (state.stageKind === 'lc') {
          const c1 = state.c1_nF;
          const L_mH = 1.6;
          const f0 = 1 / (2 * Math.PI * Math.sqrt(L_mH * 1e-3 * c1 * 1e-9)) / 1e3; // kHz
          const fpTarget = 125;
          const plane = c.createPlane(W, H, { originX: 60, originY: 328, scaleX: 4.5, scaleY: 72 });
          c.drawGrid(ctx, plane, { xMin: 50, xMax: 190, xStep: 20, yMin: 0, yMax: 3.8, yStep: 1 });
          c.drawLine(ctx, plane, 0, 0, 140, 0, { color: '#64748b', lineWidth: 1.5 });
          c.drawLine(ctx, plane, 0, 0, 0, 3.8, { color: '#64748b', lineWidth: 1.5 });

          // Target station vertical line at f = 125 kHz -> map x = f - 55 so 55..190 -> 0..135
          const toPlot = (fKHz) => fKHz - 55;
          const xt = toPlot(fpTarget);
          c.drawLine(ctx, plane, xt, 0, xt, 3.6, { color: '#34d399', lineWidth: 2, dash: [6, 4] });
          c.drawLabel(ctx, 'Station $F_p = 125\\text{ kHz}$', plane.toPxX(xt), plane.toPxY(3.65), { color: '#6ee7b7', font: 'bold 10px monospace', align: 'center' });

          // Resonance curve around f0
          const bw = 9.0;
          c.plotCurve(ctx, plane, (x) => {
            const f = x + 55;
            return 3.2 / Math.sqrt(1 + Math.pow((f - f0) / bw, 2));
          }, 5, 130, { color: '#c084fc', lineWidth: 2.8, step: 0.5 });

          const x0p = Math.max(5, Math.min(130, toPlot(f0)));
          c.drawPoint(ctx, plane, x0p, 3.2, { fill: '#f59e0b', radius: 5.5, stroke: '#ffffff' });
          c.drawLabel(ctx, `$f_0 = ${f0.toFixed(1)}\\text{ kHz}$`, plane.toPxX(x0p), plane.toPxY(3.2) - 10, { color: '#fde68a', font: 'bold 10px monospace', align: 'center' });

          const diff = Math.abs(f0 - fpTarget);
          api.renderTex(sliderVal, `C_1 = ${c1.toFixed(2)}\\text{ nF}`);
          api.renderTex(statusEq, `f_0 = ${f0.toFixed(1)}\\text{ kHz} \\;\\text{vs}\\; F_p = 125\\text{ kHz}`);
          api.renderTex(hostEl.querySelector('#p9Val_s1'), `${c1.toFixed(2)}\\text{ nF}`);
          api.renderTex(hostEl.querySelector('#p9Val_s2'), `${f0.toFixed(1)}\\text{ kHz}`);
          api.renderTex(hostEl.querySelector('#p9Val_s3'), `${diff.toFixed(1)}\\text{ kHz}`);
          hostEl.querySelector('#p9Val_s4').textContent = diff <= 4 ? 'انتقاء ممتاز!' : 'خارج الرنين';
        } else {
          const u0 = state.u0Dc;
          const plane = c.createPlane(W, H, { originX: 60, originY: 255, scaleX: 370, scaleY: 36 });
          c.drawGrid(ctx, plane, { xMin: 0, xMax: 1.5, xStep: 0.25, yMin: -2.5, yMax: 5.0, yStep: 1 });
          c.drawAxes(ctx, plane);

          c.drawLine(ctx, plane, 0, u0, 1.5, u0, { color: '#fbbf24', lineWidth: 1.4, dash: [5, 4] });
          c.plotCurve(ctx, plane, (x) => u0 + 1.4 * Math.cos(2 * Math.PI * x), 0, 1.5, {
            color: '#f43f5e',
            lineWidth: 2.2,
            dash: [4, 4],
            step: 0.015
          });
          c.plotCurve(ctx, plane, (x) => 1.4 * Math.cos(2 * Math.PI * x), 0, 1.5, {
            color: '#22d3ee',
            lineWidth: 2.8,
            step: 0.015
          });
          c.drawLabel(ctx, `$u_{\\text{env}} = s(t) + ${u0.toFixed(1)}\\text{ V}$`, plane.toPxX(0.05), plane.toPxY(u0 + 1.55), { color: '#fda4af', font: 'bold 10.5px monospace' });
          c.drawLabel(ctx, '$s(t)$ après Passe-haut', plane.toPxX(0.55), plane.toPxY(-1.75), { color: '#67e8f9', font: 'bold 10.5px monospace' });

          api.renderTex(sliderVal, `U'_0 = ${u0.toFixed(2)}\\text{ V}`);
          api.renderTex(statusEq, `\\langle u_{\\text{env}} \\rangle = +${u0.toFixed(2)}\\text{ V} \\;\\longrightarrow\\; \\langle s \\rangle = 0.00\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p9Val_s1'), `${u0.toFixed(2)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p9Val_s2'), `+${u0.toFixed(2)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p9Val_s3'), '0.00\\text{ V}');
          hostEl.querySelector('#p9Val_s4').textContent = 'Passe-haut';
        }
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'am-wave') {
        slider.min = 0.15; slider.max = 1.50; slider.step = 0.05; slider.value = state.mVal.toFixed(2);
      } else if (modeId === 'trapezoid') {
        slider.min = 0.10; slider.max = 1.40; slider.step = 0.05; slider.value = state.mTrap.toFixed(2);
      } else if (modeId === 'demod-rc') {
        slider.min = 0.02; slider.max = 1.60; slider.step = 0.02; slider.value = state.tauNorm.toFixed(2);
      } else if (state.stageKind === 'lc') {
        slider.min = 0.40; slider.max = 2.50; slider.step = 0.02; slider.value = state.c1_nF.toFixed(2);
      } else {
        slider.min = 0.0; slider.max = 3.0; slider.step = 0.1; slider.value = state.u0Dc.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p9-mode]');
      if (mBtn) return setMode(mBtn.dataset.p9Mode);

      const amBtn = e.target.closest('[data-p9-am]');
      if (amBtn) {
        const k = amBtn.dataset.p9Am;
        state.mVal = k === 'good' ? 0.50 : k === 'crit' ? 1.00 : 1.35;
        return setMode('am-wave');
      }

      const ratBtn = e.target.closest('[data-p9-ratio]');
      if (ratBtn) {
        state.ratioK = parseInt(ratBtn.dataset.p9Ratio, 10);
        syncChrome();
        return drawFrame();
      }

      const vBtn = e.target.closest('[data-p9-view]');
      if (vBtn) {
        state.viewKind = vBtn.dataset.p9View;
        syncChrome();
        return drawFrame();
      }

      const tauBtn = e.target.closest('[data-p9-tau]');
      if (tauBtn) {
        const k = tauBtn.dataset.p9Tau;
        state.tauNorm = k === 'fast' ? 0.04 : k === 'good' ? 0.16 : 1.30;
        return setMode('demod-rc');
      }

      const stBtn = e.target.closest('[data-p9-stage]');
      if (stBtn) {
        state.stageKind = stBtn.dataset.p9Stage;
        return setMode('radio-stages');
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
      state.mVal = 0.5;
      state.ratioK = 14;
      state.viewKind = 'trap';
      state.mTrap = 0.6;
      state.tauNorm = 0.16;
      state.stageKind = 'lc';
      state.c1_nF = 1.01;
      state.u0Dc = 2.0;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'am-wave') state.mVal = v;
      else if (state.mode === 'trapezoid') state.mTrap = v;
      else if (state.mode === 'demod-rc') state.tauNorm = v;
      else if (state.stageKind === 'lc') state.c1_nF = v;
      else state.u0Dc = v;
      drawFrame();
    });

    hostEl._p9SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('am-wave');
  }

  global.EulerAcademy.registerSimulator('phys-09', { mount });
})(window);
