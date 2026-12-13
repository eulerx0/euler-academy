/**
 * Euler Academy — Interactive 4-Mode Galvanic Cell Laboratory for Chemistry Lesson 07
 * (1. Cell Polarity & Qr,i vs K Polarity Reversal + e-/I/Salt-Bridge Carrier Animation,
 *  2. Anode/Cathode Mass Change Δm, Solution Ion Concentration & Salt Bridge Migration,
 *  3. Faraday Quantitative Law Q = I·Δt = n(e⁻)·F = z·x·F & Max Operating Time Δt_max,
 *  4. Limiting Reactant & Battery Exhaustion Modes (Metal vs Ion Limitation))
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;
  const FARADAY = 96500;

  const MODES_META = [
    { id: 'polarity', label: '1. القطبية وحملة الشحنة ($Q_{r,i}$)', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'salt-bridge', label: '2. الكتل والتركيز والقنطرة', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'faraday', label: '3. قانون فاراداي $Q = I\\cdot\\Delta t$', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'limit-q', label: '4. المتفاعل المحد و$\\Delta t_{\\max}$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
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
      mode: 'polarity',
      cellPreset: 'reversible', // 'daniell' | 'reversible'
      pbConc: 0.20, // [Pb2+]_i in [0.05..0.90] M while [Sn2+]_i = 0.20 M, K = 2.20 => switch at 0.44 M
      showCarriers: true,
      phasePhase: 0,
      progressFrac: 0.50, // 0..1 progress of Daniell cell
      faradayKind: 'z2', // 'z2' (Cu+2Ag+) | 'z6' (2Al+3Cu2+)
      currentMA: 200, // 50..500 mA
      limitKind: 'ion', // 'ion' | 'metal'
      m0Zn: 1.50, // g in [0.30..2.50]
      playing: false,
      lastTs: 0,
      rafId: null
    };

    hostEl.innerHTML = `
      <div class="glass rounded-3xl p-4 sm:p-8 border border-emerald-500/30">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
          <div>
            <div class="flex items-center gap-2 mb-1.5">
              <span class="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                مختبر الأعمدة الكهروكيميائية التفاعلي • الكيمياء الدرس 07
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Piles Électrochimiques, Pont Salin & Loi de Faraday (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي قطبية العمود (وانقلابها عبر $Q_{r,i}$)، هجرة الأيونات، تغيّر الكتلة، وقانون فاراداي ($Q = z x F$)
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-c7-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="c7SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="c7Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="c7Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="c7PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="c7ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="c7StatusEq" class="text-xs font-bold text-emerald-300" dir="ltr"></span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="c7SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="c7SliderVal" class="text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="c7Slider" min="0.05" max="0.90" step="0.01" value="0.20" class="w-full accent-emerald-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="c7MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="c7Banner"></div>
            <div id="c7RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#c7Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#c7SubBar');
    const legend = hostEl.querySelector('#c7Legend');
    const playBtn = hostEl.querySelector('#c7PlayBtn');
    const resetBtn = hostEl.querySelector('#c7ResetBtn');
    const statusEq = hostEl.querySelector('#c7StatusEq');
    const slider = hostEl.querySelector('#c7Slider');
    const sliderLabel = hostEl.querySelector('#c7SliderLabel');
    const sliderVal = hostEl.querySelector('#c7SliderVal');
    const metricsGrid = hostEl.querySelector('#c7MetricsGrid');
    const banner = hostEl.querySelector('#c7Banner');
    const ruleBox = hostEl.querySelector('#c7RuleBox');

    function stopAnim() {
      if (state.rafId) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.playing = false;
      playBtn.textContent = '▶ تشغيل المحاكاة';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition';
    }

    function stepAnim(ts) {
      if (!state.playing || !canvas.isConnected) {
        stopAnim();
        return;
      }
      const dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;
      state.phasePhase = (state.phasePhase + dt * 1.1) % 1;

      if (state.mode === 'salt-bridge') {
        state.progressFrac += dt * 0.25;
        if (state.progressFrac > 1.0) state.progressFrac = 0.0;
        slider.value = state.progressFrac.toFixed(2);
      } else if (state.mode === 'faraday') {
        state.currentMA += dt * 95;
        if (state.currentMA > 500) state.currentMA = 50;
        slider.value = Math.round(state.currentMA);
      } else if (state.mode === 'limit-q') {
        state.m0Zn += dt * 0.45;
        if (state.m0Zn > 2.50) state.m0Zn = 0.30;
        slider.value = state.m0Zn.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-c7-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function drawArrow(x1, y1, x2, y2, color, lw = 2.4) {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 8 * Math.cos(ang - 0.42), y2 - 8 * Math.sin(ang - 0.42));
      ctx.lineTo(x2 - 8 * Math.cos(ang + 0.42), y2 - 8 * Math.sin(ang + 0.42));
      ctx.closePath();
      ctx.fill();
    }

    function drawBeaker(c, bx, by, bw, bh, fillCol, metalCol, metalDeltaPx, titleHtml, ionsHtml, polSymbol, isAnode) {
      ctx.fillStyle = 'rgba(15,23,42,0.85)';
      ctx.strokeStyle = isAnode ? '#f43f5e' : '#22d3ee';
      ctx.lineWidth = 2;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);

      // Electrolyte solution
      ctx.fillStyle = fillCol;
      ctx.fillRect(bx + 3, by + 42, bw - 6, bh - 45);

      // Metallic plate whose thickness varies visually
      const plateW = Math.max(8, 22 + metalDeltaPx);
      const px = bx + bw / 2 - plateW / 2;
      ctx.fillStyle = metalCol;
      ctx.fillRect(px, by - 22, plateW, bh - 8);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(px, by - 22, plateW, bh - 8);

      c.drawLabel(ctx, `${titleHtml} $(${polSymbol})$`, bx + bw / 2, by - 32, {
        color: isAnode ? '#fda4af' : '#67e8f9',
        font: 'bold 12px Cairo, sans-serif',
        align: 'center'
      });

      c.drawLabel(ctx, ionsHtml, bx + bw / 2, by + bh - 14, {
        color: '#e2e8f0',
        font: 'bold 11px monospace',
        align: 'center'
      });
    }

    function syncChrome() {
      if (state.mode === 'polarity') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع العمود:</span>
          <button type="button" data-c7-cell="reversible" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.cellPreset === 'reversible' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">عمود قابل للانعكاس $\\mathrm{Pb/Sn}$ ($K=2.20$)</button>
          <button type="button" data-c7-cell="daniell" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.cellPreset === 'daniell' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">عمود دانيال $\\mathrm{Zn/Cu}$ ($K=10^{37}$)</button>
          <button type="button" data-c7-carriers="toggle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.showCarriers ? 'bg-amber-500/20 border border-amber-400 text-amber-300' : 'bg-slate-800 text-slate-400'} transition">${state.showCarriers ? '✓ إظهار حملة الشحنة' : '+ إظهار الشحنات'}</button>
        `;
        const rev = state.cellPreset === 'reversible';
        legend.innerHTML = rev
          ? `<span>المعادلة المرجعية: $\\mathrm{Pb}(s)+\\mathrm{Sn^{2+}} \\rightleftharpoons \\mathrm{Pb^{2+}}+\\mathrm{Sn}(s)$ مع $[\\mathrm{Sn^{2+}}]_i = 0.20\\,\\mathrm{mol/L}$</span><span class="text-emerald-300 font-semibold" dir="ltr">$K = 2.20$</span>`
          : `<span>عمود دانيال الكلاسيكي: $\\mathrm{Zn}(s)+\\mathrm{Cu^{2+}} \\rightleftharpoons \\mathrm{Zn^{2+}}+\\mathrm{Cu}(s)$ ($Q_{r,i} \\ll K$)</span><span class="text-cyan-300 font-semibold" dir="ltr">$K = 10^{37}$</span>`;
        sliderLabel.innerHTML = rev ? 'تركيز $[\\mathrm{Pb^{2+}}]_i$ البدئي ($\\mathrm{mol/L}$ — نقطة الانقلاب عند $0.44$):' : 'تثبيت تركيز المحلول (دانيال دائم القطبية):';
        metricsGrid.innerHTML = [
          metricCard('خارج التفاعل البدئي $Q_{r,i}$:', 'c7Val_qri', '$1.00$', 'text-emerald-300'),
          metricCard('منحى التطور التلقائي:', 'c7Val_dir', 'مباشر ($\\to$)', 'text-cyan-300'),
          metricCard('الأنود ($\\ominus$) — أكسدة:', 'c7Val_an', '$\\mathrm{Pb}(s)$', 'text-rose-300'),
          metricCard('الكاثود ($\\oplus$) — اختزال:', 'c7Val_ca', '$\\mathrm{Sn}(s)$', 'text-amber-300')
        ].join('');
        banner.innerHTML = `
          <div id="c7PolBanner" class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🧭</span> <span id="c7PolBannerTxt">اسحب الزالق لتجاوز $[\\mathrm{Pb^{2+}}]_i = 0.44\\,\\mathrm{mol/L}$ وشاهد انعكاس حركة الإلكترونات $e^-$ والأيونات داخل القنطرة!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>معيار القطبية التلقائية:</b><br/>
          إذا انعكس $Q_{r,i} \\gt K$، يصبح الإلكترود الأيمن أنوداً ($\\ominus$) والأيسر كاثوداً ($\\oplus$) وتنقلب إشارة التيار في الأمبيرمتر وهجرة $\\mathrm{K^+}/\\mathrm{Cl^-}$ فوراً!
        `;
      } else if (state.mode === 'salt-bridge') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">مراقبة التآكل واللون الأزرق لـ $\\mathrm{Cu^{2+}}$ ($x_{\\max} = 20\\,\\mathrm{mmol}$):</span>
        `;
        legend.innerHTML = `
          <span>تآكل $\\mathrm{Zn}$ وترسب $\\mathrm{Cu}$ وبهتان لون محلول $\\mathrm{Cu^{2+}}$ الأزرق في عمود دانيال</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$V_1 = V_2 = 100\\,\\mathrm{mL} \\;\\mid\\; C_i = 0.20\\,\\mathrm{M}$</span>
        `;
        sliderLabel.innerHTML = 'نسبة التقدم الفعلي $x / x_{\\max}$:';
        metricsGrid.innerHTML = [
          metricCard('تغير كتلة الأنود $\\Delta m(\\mathrm{Zn})$:', 'c7Val_dmzn', '$-0.654\\,\\mathrm{g}$', 'text-rose-300'),
          metricCard('تغير كتلة الكاثود $\\Delta m(\\mathrm{Cu})$:', 'c7Val_dmcu', '$+0.635\\,\\mathrm{g}$', 'text-cyan-300'),
          metricCard('تركيز $[\\mathrm{Zn^{2+}}]$ (أنودي):', 'c7Val_czn', '$0.300\\,\\mathrm{M}$', 'text-amber-300'),
          metricCard('تركيز $[\\mathrm{Cu^{2+}}]$ (كاثودي):', 'c7Val_ccu', '$0.100\\,\\mathrm{M}$', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>⚗️</span> <span>لا تجمع $V_1 + V_2$! يزداد $[\\mathrm{Zn^{2+}}]$ في $V_1$ بنفس نسبة نقصان $[\\mathrm{Cu^{2+}}]$ في $V_2$، وتعادل القنطرة الشحنات بهجرة $\\mathrm{Cl^-}$ و$\\mathrm{K^+}$.</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>تغير الكتلة والتركيز:</b><br/>
          $\\Delta m(\\mathrm{Zn}) = -x\\,M(\\mathrm{Zn}) \\lt 0$؛ $\\Delta m(\\mathrm{Cu}) = +x\\,M(\\mathrm{Cu}) \\gt 0$؛ $[\\mathrm{Cu^{2+}}] = C_2 - \\frac{x}{V_2}$.
        `;
      } else if (state.mode === 'faraday') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">معامل التبادل $z$:</span>
          <button type="button" data-c7-far="z2" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.faradayKind === 'z2' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">نحاس/فضة ($n(e^-)=2x$)</button>
          <button type="button" data-c7-far="z6" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.faradayKind === 'z6' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">ألومنيوم/نحاس ($n(e^-)=6x$!)</button>
        `;
        legend.innerHTML = `
          <span>التغير الخطي للتقدم $x(t) = \\frac{I\\,t}{zF}$ ونفاد المتفاعل المحد عند $\\Delta t_{\\max}$</span>
          <span class="text-amber-300 font-semibold" dir="ltr">$Q = I\\cdot\\Delta t = z\\cdot x\\cdot F$</span>
        `;
        sliderLabel.innerHTML = 'شدة التيار الثابتة $I$ ($\\mathrm{mA}$):';
        metricsGrid.innerHTML = [
          metricCard('السعة القصوى $Q_{\\max}$:', 'c7Val_qmax', '$1930\\,\\mathrm{C}$', 'text-amber-300'),
          metricCard('المدة القصوى $\\Delta t_{\\max}$:', 'c7Val_dtmax', '$9650\\,\\mathrm{s}$', 'text-cyan-300'),
          metricCard('إلكترونات مبادلة $n_{\\max}(e^-)$:', 'c7Val_nmax', '$0.020\\,\\mathrm{mol}$', 'text-purple-300'),
          metricCard('المعامل $z$ و$x_{\\max}$:', 'c7Val_zmax', '$z=2 \\mid x=10\\,\\mathrm{mmol}$', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>⚠️</span> <span>${state.faradayKind === 'z6' ? 'انتبه لمعامل د. الرياح! في $2\\mathrm{Al} + 3\\mathrm{Cu^{2+}} \\to 2\\mathrm{Al^{3+}} + 3\\mathrm{Cu}$ لدينا $n(e^-) = 6x$ ومضاعفة $I$ تقسم $\\Delta t_{\\max}$ على $2$!' : 'في $\\mathrm{Cu} + 2\\mathrm{Ag^+}$ ($n(e^-)=2x$) يكون $x_{\\max} = n_i(\\mathrm{Ag^+})/2$؛ رفع شدة التيار $I$ يُقلّص مدة الاشتغال $\\Delta t_{\\max}$ دون تغيير $Q_{\\max}$!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>قانون السعة المميزة:</b><br/>
          $Q_{\\max} = z\\,x_{\\max}\\,F$ لا تتعلق بالتيار $I$ بل فقط بكمية المتفاعل المحد، بينما $\\Delta t_{\\max} = \\frac{Q_{\\max}}{I}$ تتناسب عكسياً مع $I$.
        `;
      } else {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع العطالة (توقف العمود):</span>
          <button type="button" data-c7-lim="ion" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.limitKind === 'ion' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">نفاذ أيونات الكاثود أولاً</button>
          <button type="button" data-c7-lim="metal" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.limitKind === 'metal' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">ذوبان صفيحة الأنود كلياً</button>
        `;
        legend.innerHTML = `
          <span>تحديد المتفاعل المحد بين فلز $\\mathrm{Zn}$ ($M=65.4\\,\\mathrm{g/mol}$) وأيونات $\\mathrm{Cu^{2+}}$ ($n_i = 20\\,\\mathrm{mmol}$, $I = 250\\,\\mathrm{mA}$)</span>
          <span class="text-purple-300 font-semibold" dir="ltr">$x_{\\max} = \\min(n_{\\mathrm{Zn}},\\; n_{\\mathrm{Cu^{2+}}})$</span>
        `;
        sliderLabel.innerHTML = 'الكتلة الابتدائية المغمورة للزنك $m_0(\\mathrm{Zn})$ بالغرام:';
        metricsGrid.innerHTML = [
          metricCard('كمية $\\mathrm{Zn}$ البدئية:', 'c7Val_nzn', '$22.9\\,\\mathrm{mmol}$', 'text-cyan-300'),
          metricCard('المتفاعل المحد للعمود:', 'c7Val_lim', '$\\mathrm{Cu^{2+}}\\; (20\\,\\mathrm{mmol})$', 'text-rose-300'),
          metricCard('السعة الفعلية $Q_{\\max}$:', 'c7Val_lq', '$3860\\,\\mathrm{C}$', 'text-amber-300'),
          metricCard('مدة الاشتغال $\\Delta t_{\\max}$:', 'c7Val_ldt', '$15440\\,\\mathrm{s}\\;(4.29\\,\\mathrm{h})$', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🔋</span> <span>عتبة التكافؤ هي $m_0(\\mathrm{Zn}) = 0.020 \\times 65.4 = 1.308\\,\\mathrm{g}$: أقل منها يذوب فلز $\\mathrm{Zn}$ كلياً فينقطع التيار رغم وجود $\\mathrm{Cu^{2+}}$ في الكأس!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>توازن أو نفاذ:</b><br/>
          عند التحولات التامة ($K \\gg 1$) يتوقف العمود عند $x = x_{\\max} = \\min(n_{i,\\mathrm{Zn}},\\; n_{i,\\mathrm{Cu^{2+}}})$.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'polarity') {
        const rev = state.cellPreset === 'reversible';
        const qri = rev ? state.pbConc / 0.20 : 0.10 / 0.20;
        const K = rev ? 2.20 : 1e37;
        const isDirect = qri < K;

        api.setMathHtml(
          statusEq,
          rev
            ? `$Q_{r,i} = ${qri.toFixed(2)} ${isDirect ? '\\lt' : '\\gt'} K = 2.20$ (${isDirect ? 'مباشر' : 'معاكس'})`
            : '$Q_{r,i} = 0.50 \\ll K = 10^{37}$ (دائماً مباشر)'
        );
        if (rev) api.renderTex(sliderVal, `[\\mathrm{Pb^{2+}}]_i = ${state.pbConc.toFixed(2)}\\,\\mathrm{M}`);
        else sliderVal.textContent = 'عمود دانيال ثابت';

        // Left & right electrodes
        const leftName = rev ? 'Pb' : 'Zn';
        const rightName = rev ? 'Sn' : 'Cu';
        const leftIon = rev ? `$[\\mathrm{Pb^{2+}}] = ${state.pbConc.toFixed(2)}\\,\\mathrm{M}$` : '$[\\mathrm{Zn^{2+}}] = 0.10\\,\\mathrm{M}$';
        const rightIon = rev ? '$[\\mathrm{Sn^{2+}}] = 0.20\\,\\mathrm{M}$' : '$[\\mathrm{Cu^{2+}}] = 0.20\\,\\mathrm{M}$';

        // External wire frame
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(155, 178);
        ctx.lineTo(155, 62);
        ctx.lineTo(525, 62);
        ctx.lineTo(525, 178);
        ctx.stroke();

        // Central Load / Ammeter box
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = isDirect ? '#34d399' : '#f43f5e';
        ctx.lineWidth = 2;
        ctx.fillRect(295, 42, 90, 40);
        ctx.strokeRect(295, 42, 90, 40);
        c.drawLabel(ctx, isDirect ? '$\\mathrm{A}: +I$' : '$\\mathrm{A}: -I\\;!$', 340, 67, { color: '#e2e8f0', font: 'bold 12px monospace', align: 'center' });

        drawBeaker(c, 70, 200, 170, 156, 'rgba(56,189,248,0.12)', '#94a3b8', isDirect ? -4 : 4, `$\\mathrm{${leftName}}$`, leftIon, isDirect ? '-' : '+', isDirect);
        drawBeaker(c, 440, 200, 170, 156, rev ? 'rgba(52,211,153,0.12)' : 'rgba(34,211,238,0.22)', rev ? '#cbd5e1' : '#d97706', isDirect ? 4 : -4, `$\\mathrm{${rightName}}$`, rightIon, isDirect ? '+' : '-', !isDirect);

        // Salt bridge
        ctx.fillStyle = 'rgba(52,211,153,0.18)';
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(212, 134, 256, 30, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillRect(212, 162, 24, 96);
        ctx.strokeRect(212, 162, 24, 96);
        ctx.fillRect(444, 162, 24, 96);
        ctx.strokeRect(444, 162, 24, 96);

        c.drawLabel(ctx, 'قنطرة ملحية ($\\mathrm{K^+} + \\mathrm{Cl^-}$)', 340, 124, { color: '#6ee7b7', font: 'bold 10.5px Cairo, sans-serif', align: 'center' });

        if (state.showCarriers) {
          // Animated carrier offsets along wire & salt bridge
          const off = state.phasePhase * 36;
          if (isDirect) {
            drawArrow(190 + off * 0.4, 48, 255 + off * 0.4, 48, '#fbbf24');
            drawArrow(490 - off * 0.4, 48, 425 - off * 0.4, 48, '#22d3ee');
            drawArrow(290, 149, 248, 149, '#f43f5e');
            drawArrow(390, 149, 432, 149, '#22d3ee');
            c.drawLabel(ctx, '$e^-\\;(- \\to +)$', 225, 36, { color: '#fde68a', font: 'bold 11px monospace', align: 'center' });
            c.drawLabel(ctx, '$I\\;(+ \\to -)$', 455, 36, { color: '#67e8f9', font: 'bold 11px monospace', align: 'center' });
            c.drawLabel(ctx, '$\\mathrm{Cl^-}$', 268, 182, { color: '#fda4af', font: 'bold 11px monospace', align: 'center' });
            c.drawLabel(ctx, '$\\mathrm{K^+}$', 412, 182, { color: '#67e8f9', font: 'bold 11px monospace', align: 'center' });
          } else {
            drawArrow(490 - off * 0.4, 48, 425 - off * 0.4, 48, '#fbbf24');
            drawArrow(190 + off * 0.4, 48, 255 + off * 0.4, 48, '#22d3ee');
            drawArrow(390, 149, 432, 149, '#f43f5e');
            drawArrow(290, 149, 248, 149, '#22d3ee');
            c.drawLabel(ctx, '$e^-\\;(- \\to +)$', 455, 36, { color: '#fde68a', font: 'bold 11px monospace', align: 'center' });
            c.drawLabel(ctx, '$I\\;(+ \\to -)$', 225, 36, { color: '#67e8f9', font: 'bold 11px monospace', align: 'center' });
            c.drawLabel(ctx, '$\\mathrm{Cl^-}$', 412, 182, { color: '#fda4af', font: 'bold 11px monospace', align: 'center' });
            c.drawLabel(ctx, '$\\mathrm{K^+}$', 268, 182, { color: '#67e8f9', font: 'bold 11px monospace', align: 'center' });
          }
        }

        api.renderTex(hostEl.querySelector('#c7Val_qri'), qri.toFixed(2));
        api.setMathHtml(hostEl.querySelector('#c7Val_dir'), isDirect ? 'مباشر ($\\to$)' : 'معاكس ($\\leftarrow$) !');
        api.renderTex(hostEl.querySelector('#c7Val_an'), isDirect ? `\\mathrm{${leftName}}(s)` : `\\mathrm{${rightName}}(s)`);
        api.renderTex(hostEl.querySelector('#c7Val_ca'), isDirect ? `\\mathrm{${rightName}}(s)` : `\\mathrm{${leftName}}(s)`);
      } else if (state.mode === 'salt-bridge') {
        const f = state.progressFrac;
        const xmax = 0.020; // mol
        const x = f * xmax;
        const dmZn = -x * 65.4;
        const dmCu = +x * 63.5;
        const cZn = 0.20 + x / 0.100;
        const cCu = 0.20 - x / 0.100;

        api.renderTex(statusEq, `x = ${(x * 1000).toFixed(1)}\\,\\mathrm{mmol} \\;\\mid\\; [\\mathrm{Cu^{2+}}] = ${cCu.toFixed(3)}\\,\\mathrm{M}`);
        api.setMathHtml(sliderVal, `$ ${Math.round(f * 100)}\\%$ من التفريغ الكلي`);

        // Color intensity of blue Cu2+ decreases smoothly as cCu -> 0
        const blueAlpha = (0.04 + 0.30 * (1 - f)).toFixed(2);
        drawBeaker(c, 70, 172, 175, 165, 'rgba(148,163,184,0.16)', '#94a3b8', -8 * f, '$\\mathrm{Zn}$ (أنود)', `$[\\mathrm{Zn^{2+}}] = ${cZn.toFixed(2)}\\,\\mathrm{M}$`, '-', true);
        drawBeaker(c, 435, 172, 175, 165, `rgba(14,165,233,${blueAlpha})`, '#d97706', +8 * f, '$\\mathrm{Cu}$ (كاثود)', `$[\\mathrm{Cu^{2+}}] = ${cCu.toFixed(2)}\\,\\mathrm{M}$`, '+', false);

        // Bridge + live readout center
        ctx.fillStyle = 'rgba(52,211,153,0.16)';
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2;
        ctx.fillRect(225, 108, 230, 26);
        ctx.strokeRect(225, 108, 230, 26);
        ctx.fillRect(225, 134, 22, 86);
        ctx.strokeRect(225, 134, 22, 86);
        ctx.fillRect(433, 134, 22, 86);
        ctx.strokeRect(433, 134, 22, 86);

        c.drawLabel(ctx, `$\\Delta m(\\mathrm{Zn}) = ${dmZn.toFixed(3)}\\,\\mathrm{g}$`, 340, 200, { color: '#e2e8f0', font: 'bold 12px monospace', align: 'center' });
        c.drawLabel(ctx, `$\\Delta m(\\mathrm{Cu}) = +${dmCu.toFixed(3)}\\,\\mathrm{g}$`, 340, 224, { color: '#e2e8f0', font: 'bold 12px monospace', align: 'center' });
        c.drawLabel(
          ctx,
          f >= 0.99 ? 'نفاذ $\\mathrm{Cu^{2+}} \\implies$ عمود مستهلك!' : 'هجرة الأيونات: $\\mathrm{Cl^-} \\leftarrow \\mid \\to \\mathrm{K^+}$',
          340,
          92,
          { color: f >= 0.99 ? '#fda4af' : '#6ee7b7', font: 'bold 11px Cairo, sans-serif', align: 'center' }
        );

        api.renderTex(hostEl.querySelector('#c7Val_dmzn'), `${dmZn.toFixed(3)}\\,\\mathrm{g}`);
        api.renderTex(hostEl.querySelector('#c7Val_dmcu'), `+${dmCu.toFixed(3)}\\,\\mathrm{g}`);
        api.renderTex(hostEl.querySelector('#c7Val_czn'), `${cZn.toFixed(3)}\\,\\mathrm{M}`);
        api.renderTex(hostEl.querySelector('#c7Val_ccu'), `${cCu.toFixed(3)}\\,\\mathrm{M}`);
      } else if (state.mode === 'faraday') {
        const isZ6 = state.faradayKind === 'z6';
        const z = isZ6 ? 6 : 2;
        const xmax = isZ6 ? 0.030 : 0.010;
        const nmaxE = z * xmax; // 0.180 or 0.020 mol
        const Qmax = nmaxE * FARADAY; // 17370 or 1930 C
        const I_A = state.currentMA / 1000;
        const dtMax = Qmax / I_A; // in seconds
        const dtH = dtMax / 3600;

        api.renderTex(statusEq, `Q_{\\max} = ${Qmax.toFixed(0)}\\,\\mathrm{C} \\;\\mid\\; \\Delta t_{\\max} = ${dtMax.toFixed(0)}\\,\\mathrm{s}\\;(${dtH.toFixed(2)}\\,\\mathrm{h})`);
        api.renderTex(sliderVal, `I = ${state.currentMA}\\,\\mathrm{mA}`);

        const maxHours = isZ6 ? 20.0 : 12.0;
        const maxMmol = isZ6 ? 90.0 : 22.0;
        const plane = c.createPlane(W, H, { originX: 72, originY: 325, scaleX: isZ6 ? 28 : 46, scaleY: isZ6 ? 3.0 : 12.2 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: maxHours, xStep: isZ6 ? 4 : 2, yMin: 0, yMax: maxMmol, yStep: isZ6 ? 20 : 5 });
        c.drawAxes(ctx, plane);

        const nLim0 = isZ6 ? 90.0 : 20.0; // mmol (Cu2+ or Ag+)
        const clampedH = Math.min(maxHours, dtH);

        // Limiting ion dropping to 0 at dtH
        c.drawLine(ctx, plane, 0, nLim0, dtH, 0, { color: '#f43f5e', lineWidth: 3 });
        // x(t) in mmol rising linearly to xmax*1000
        c.drawLine(ctx, plane, 0, 0, dtH, xmax * 1000, { color: '#34d399', lineWidth: 3 });
        c.drawLine(ctx, plane, dtH, xmax * 1000, maxHours, xmax * 1000, { color: '#34d399', lineWidth: 2, dash: [4, 3] });

        if (dtH <= maxHours) {
          c.drawProjections(ctx, plane, clampedH, 0, { color: 'rgba(251,191,36,0.5)', dash: [3, 3] });
          c.drawPoint(ctx, plane, clampedH, 0, { fill: '#fbbf24', radius: 6 });
          c.drawLabel(ctx, `$\\Delta t_{\\max}=${dtH.toFixed(2)}\\,\\mathrm{h}$`, plane.toPxX(clampedH) + 6, plane.originY - 14, { color: '#fde68a', font: 'bold 10.5px monospace' });
        }
        c.drawLabel(ctx, '$n\\;(\\mathrm{mmol})$', 10, 22, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\mathrm{h})$', W - 20, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });
        c.drawLabel(ctx, `المحد: $n(\\mathrm{${isZ6 ? 'Cu^{2+}' : 'Ag^+'}})$`, plane.toPxX(dtH * 0.25), plane.toPxY(nLim0 * 0.78), { color: '#fda4af', font: 'bold 10.5px Cairo, sans-serif' });
        c.drawLabel(ctx, `التقدم $x(t)\\;(z=${z})$`, plane.toPxX(dtH * 0.35), plane.toPxY(xmax * 420), { color: '#6ee7b7', font: 'bold 10.5px Cairo, sans-serif' });

        api.renderTex(hostEl.querySelector('#c7Val_qmax'), `${Qmax.toFixed(0)}\\,\\mathrm{C}`);
        api.renderTex(hostEl.querySelector('#c7Val_dtmax'), `${dtMax.toFixed(0)}\\,\\mathrm{s}\\;(${dtH.toFixed(2)}\\,\\mathrm{h})`);
        api.renderTex(hostEl.querySelector('#c7Val_nmax'), `${nmaxE.toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c7Val_zmax'), `z=${z} \\;\\mid\\; x=${(xmax * 1000).toFixed(0)}\\,\\mathrm{mmol}`);
      } else {
        const nZn = state.m0Zn / 65.4;
        const nCu = 0.020; // 20 mmol fixed Cu2+
        const metalLim = nZn < nCu;
        const xmax = Math.min(nZn, nCu);
        const Qmax = 2 * xmax * FARADAY;
        const dtMax = Qmax / 0.250; // at I = 250 mA

        api.setMathHtml(statusEq, `$x_{\\max} = ${(xmax * 1000).toFixed(1)}\\,\\mathrm{mmol}$ | المحد: $ ${metalLim ? '\\mathrm{Zn}(s)' : '\\mathrm{Cu^{2+}}(\\mathrm{aq})'}$`);
        api.renderTex(sliderVal, `m_0(\\mathrm{Zn}) = ${state.m0Zn.toFixed(2)}\\,\\mathrm{g}`);

        const pl = c.createPlane(W, H, { originX: 72, originY: 325, scaleX: 98, scaleY: 6.8 }); // x: t [0..5.5h], y: n(mmol) [0..40]
        c.drawGrid(ctx, pl, { xMin: 0, xMax: 5.5, xStep: 1, yMin: 0, yMax: 40, yStep: 10 });
        c.drawAxes(ctx, pl);

        const dtH = dtMax / 3600;
        const nZnM = nZn * 1000;
        const nCuM = nCu * 1000;
        const xMaxM = xmax * 1000;

        // Zn line
        c.drawLine(ctx, pl, 0, nZnM, dtH, nZnM - xMaxM, { color: '#22d3ee', lineWidth: 2.8 });
        // Cu2+ line
        c.drawLine(ctx, pl, 0, nCuM, dtH, nCuM - xMaxM, { color: '#f43f5e', lineWidth: 2.8 });
        c.drawProjections(ctx, pl, dtH, 0, { color: 'rgba(251,191,36,0.55)', dash: [3, 3] });
        c.drawPoint(ctx, pl, dtH, 0, { fill: '#fbbf24', radius: 6 });

        c.drawLabel(ctx, `$\\mathrm{Zn}(s): ${nZnM.toFixed(1)}\\,\\mathrm{mmol}$`, pl.toPxX(0.2), pl.toPxY(Math.min(38, nZnM)) - 10, { color: '#67e8f9', font: 'bold 10px monospace' });
        c.drawLabel(ctx, '$\\mathrm{Cu^{2+}}(\\mathrm{aq}): 20.0\\,\\mathrm{mmol}$', pl.toPxX(0.2), pl.toPxY(20) + 14, { color: '#fda4af', font: 'bold 10px monospace' });
        c.drawLabel(ctx, `توقف (${metalLim ? 'نفاذ $\\mathrm{Zn}$' : 'نفاذ $\\mathrm{Cu^{2+}}$'})`, pl.toPxX(dtH) + 6, pl.originY - 14, { color: '#fde68a', font: 'bold 10.5px Cairo, sans-serif' });
        c.drawLabel(ctx, '$n\\;(\\mathrm{mmol})$', 10, 22, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\mathrm{h})$', W - 20, pl.originY + 20, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#c7Val_nzn'), `${nZnM.toFixed(1)}\\,\\mathrm{mmol}`);
        api.renderTex(hostEl.querySelector('#c7Val_lim'), metalLim ? `\\mathrm{Zn}(s)\\;(${nZnM.toFixed(1)}\\,\\mathrm{mmol})` : `\\mathrm{Cu^{2+}}(\\mathrm{aq})\\;(20.0\\,\\mathrm{mmol})`);
        api.renderTex(hostEl.querySelector('#c7Val_lq'), `${Qmax.toFixed(0)}\\,\\mathrm{C}`);
        api.renderTex(hostEl.querySelector('#c7Val_ldt'), `${dtMax.toFixed(0)}\\,\\mathrm{s}\\;(${dtH.toFixed(2)}\\,\\mathrm{h})`);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'polarity') {
        slider.min = 0.05; slider.max = 0.90; slider.step = 0.01; slider.value = state.pbConc.toFixed(2);
      } else if (modeId === 'salt-bridge') {
        slider.min = 0; slider.max = 1.0; slider.step = 0.02; slider.value = state.progressFrac.toFixed(2);
      } else if (modeId === 'faraday') {
        slider.min = 50; slider.max = 500; slider.step = 10; slider.value = Math.round(state.currentMA);
      } else {
        slider.min = 0.30; slider.max = 2.50; slider.step = 0.05; slider.value = state.m0Zn.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-c7-mode]');
      if (mBtn) return setMode(mBtn.dataset.c7Mode);
      const cellBtn = e.target.closest('[data-c7-cell]');
      if (cellBtn) {
        state.cellPreset = cellBtn.dataset.c7Cell;
        syncChrome();
        return drawFrame();
      }
      const carBtn = e.target.closest('[data-c7-carriers]');
      if (carBtn) {
        state.showCarriers = !state.showCarriers;
        syncChrome();
        return drawFrame();
      }
      const farBtn = e.target.closest('[data-c7-far]');
      if (farBtn) {
        state.faradayKind = farBtn.dataset.c7Far;
        syncChrome();
        return drawFrame();
      }
      const limBtn = e.target.closest('[data-c7-lim]');
      if (limBtn) {
        state.limitKind = limBtn.dataset.c7Lim;
        state.m0Zn = state.limitKind === 'metal' ? 0.80 : 1.80;
        slider.value = state.m0Zn.toFixed(2);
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
      state.cellPreset = 'reversible';
      state.pbConc = 0.20;
      state.showCarriers = true;
      state.progressFrac = 0.50;
      state.faradayKind = 'z2';
      state.currentMA = 200;
      state.limitKind = 'ion';
      state.m0Zn = 1.50;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'polarity') state.pbConc = v;
      else if (state.mode === 'salt-bridge') state.progressFrac = v;
      else if (state.mode === 'faraday') state.currentMA = v;
      else state.m0Zn = v;
      drawFrame();
    });

    hostEl._c7SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('polarity');
  }

  global.EulerAcademy.registerSimulator('chem-07', { mount });
})(window);
