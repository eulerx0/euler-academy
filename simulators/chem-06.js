/**
 * Euler Academy — Interactive 4-Mode Spontaneous Evolution Laboratory for Chemistry Lesson 06
 * (1. Criterion Qr,i vs K(T) Log-Axis Explorer, 2. Acid-Base Equilibrium CH3COOH/HCOO- K=0.100 & x'_eq,
 *  3. Dilution Trap V_tot & Solid Ag(s) Physical Presence Gate for Ag+/Fe2+/Fe3+,
 *  4. Conductimetric / Advancement Evolution x(t) & sigma(t) for Sn/Pb2+)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'criterion', label: '1. محور $Q_{r,i}$ مقابل $K$', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'acid-base', label: '2. التطور حمض-قاعدة ($x_{\\text{éq}}$)', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'dilution-solid', label: '3. فخ التخفيف وغياب $\\mathrm{Ag}(s)$', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'mix-eq', label: '4. الموصلية $\\sigma(t)$ وتقدم $\\mathrm{Sn/Pb}$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  // Exact solver for (n3 + x)(n4 + x) / ((n1 - x)(n2 - x)) = K = 0.100 (where x may be negative if reverse)
  function solveAB(n1, n2, n3, n4, K) {
    // 0.9 x^2 + (n3 + n4 + K*(n1 + n2)) x + (n3*n4 - K*n1*n2) = 0 (quadratic valid within [-min(n3,n4), min(n1,n2)])
    const a = 1 - K;
    const b = n3 + n4 + K * (n1 + n2);
    const c = n3 * n4 - K * n1 * n2;
    const disc = b * b - 4 * a * c;
    const r1 = (-b + Math.sqrt(Math.max(0, disc))) / (2 * a);
    const r2 = (-b - Math.sqrt(Math.max(0, disc))) / (2 * a);
    const xMin = -Math.min(n3, n4);
    const xMax = Math.min(n1, n2);
    return (r1 >= xMin - 1e-6 && r1 <= xMax + 1e-6) ? r1 : r2;
  }

  function mount(hostEl, api) {
    const state = {
      mode: 'criterion',
      logQrOverK: -1.3, // log10(Qr,i / K) in [-2, +2]
      tFrac: 1.0, // 0..1 evolution progress
      abPreset: 'inverse', // 'inverse' | 'direct' | 'eq'
      abConcIdx: 2.0, // n3(CH3COO-) in [0.2 .. 5.0] mmol
      agPresent: true,
      fe3Conc: 0.015, // [Fe3+]_i after mixing in [0.002 .. 0.030] M
      mixProg: 1.0, // 0..1 progress of Sn + Pb2+ -> Sn2+ + Pb
      snDirect: true,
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
                مختبر التطور التلقائي التفاعلي • الكيمياء الدرس 06
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Critère Qr,i vs K(T), Dilution & Présence Solide (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي معيار التطور التلقائي $Q_{r,i}$ مقابل $K$، التوازن الحمضي-القاعدي، وفخ التخفيف والصلب
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-c6-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="c6SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="c6Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="c6Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="c6PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل التطور</button>
                  <button type="button" id="c6ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="c6StatusEq" class="text-xs font-bold text-emerald-300" dir="ltr"></span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="c6SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="c6SliderVal" class="text-amber-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="c6Slider" min="-2" max="2" step="0.1" value="-1.3" class="w-full accent-emerald-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="c6MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="c6Banner"></div>
            <div id="c6RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#c6Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#c6SubBar');
    const legend = hostEl.querySelector('#c6Legend');
    const playBtn = hostEl.querySelector('#c6PlayBtn');
    const resetBtn = hostEl.querySelector('#c6ResetBtn');
    const statusEq = hostEl.querySelector('#c6StatusEq');
    const slider = hostEl.querySelector('#c6Slider');
    const sliderLabel = hostEl.querySelector('#c6SliderLabel');
    const sliderVal = hostEl.querySelector('#c6SliderVal');
    const metricsGrid = hostEl.querySelector('#c6MetricsGrid');
    const banner = hostEl.querySelector('#c6Banner');
    const ruleBox = hostEl.querySelector('#c6RuleBox');

    function stopAnim() {
      if (state.rafId) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.playing = false;
      playBtn.textContent = '▶ تشغيل التطور';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition';
    }

    function stepAnim(ts) {
      if (!state.playing || !canvas.isConnected) {
        stopAnim();
        return;
      }
      const dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (state.mode === 'criterion') {
        state.tFrac += dt * 0.45;
        if (state.tFrac > 1.0) state.tFrac = 0.0;
      } else if (state.mode === 'acid-base') {
        state.abConcIdx += dt * 1.4;
        if (state.abConcIdx > 5.0) state.abConcIdx = 0.2;
        slider.value = state.abConcIdx.toFixed(1);
      } else if (state.mode === 'dilution-solid') {
        state.fe3Conc += dt * 0.009;
        if (state.fe3Conc > 0.030) state.fe3Conc = 0.002;
        slider.value = state.fe3Conc.toFixed(3);
      } else {
        state.mixProg += dt * 0.42;
        if (state.mixProg > 1.0) state.mixProg = 0.0;
        slider.value = (state.mixProg * 100).toFixed(0);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-c6-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'criterion') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">موضع بدئي جاهز ($K = 10$):</span>
          <button type="button" data-c6-log="-1.5" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.logQrOverK < -0.2 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">$Q_{r,i} \\lt K$ (مباشر)</button>
          <button type="button" data-c6-log="0" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${Math.abs(state.logQrOverK) <= 0.15 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">$Q_{r,i} = K$ (توازن)</button>
          <button type="button" data-c6-log="1.4" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.logQrOverK > 0.2 ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">$Q_{r,i} \\gt K$ (معاكس)</button>
        `;
        legend.innerHTML = `
          <span>حركة النقطة الحية $Q_r(t)$ على المحور اللوغاريتمي دائماً نحو جدار التوازن $K$</span>
          <span class="text-emerald-300 font-semibold">$Q_{r,i} \\lt K \\implies$ مباشر $\\mid Q_{r,i} \\gt K \\implies$ معاكس</span>
        `;
        sliderLabel.innerHTML = 'نسبة الحالة البدئية $\\log_{10}(Q_{r,i} / K)$:';
        metricsGrid.innerHTML = [
          metricCard('خارج التفاعل البدئي $Q_{r,i}$:', 'c6Val_qri', '$0.50$', 'text-amber-300'),
          metricCard('ثابتة التوازن $K$:', 'c6Val_K', '$10.0$', 'text-emerald-300'),
          metricCard('منحى التطور التلقائي:', 'c6Val_dir', 'المنحى المباشر', 'text-cyan-300'),
          metricCard('قيمة $Q_r$ الآن:', 'c6Val_now', '$10.0$', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🧭</span> <span>شغّل زر التطور لترى كيف يزحف خارج التفاعل $Q_r(t)$ أينما وضعناه نحو الحاجز الثابت $K$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>القاعدة الرسمية (2BAC PC):</b><br/>
          تُقارن $Q_{r,i}$ دائماً مع $K(T)$: التوازن الوحيد لا يتعلق بالكميات البدئية وإنما تتبع المجموعة المسار المؤدي إلى $Q_{r,\\text{éq}} = K$.
        `;
      } else if (state.mode === 'acid-base') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">أمثلة الخليط ($K = 0.100$):</span>
          <button type="button" data-c6-ab="inverse" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.abPreset === 'inverse' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">معاكس ($n_3 = 2.0\\,\\mathrm{mmol}$)</button>
          <button type="button" data-c6-ab="eq" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.abPreset === 'eq' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">توازن ($n_3 = 0.40\\,\\mathrm{mmol}$)</button>
          <button type="button" data-c6-ab="direct" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.abPreset === 'direct' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">مباشر ($n_3 = 0.20\\,\\mathrm{mmol}$)</button>
        `;
        legend.innerHTML = `
          <span>$\\mathrm{CH_3COOH} + \\mathrm{HCOO^-} \\rightleftharpoons \\mathrm{CH_3COO^-} + \\mathrm{HCOOH}$ ($n_1=3, n_2=4, n_4=3\\,\\mathrm{mmol}$)</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$K = 10^{\\mathrm{p}K_{A2}-\\mathrm{p}K_{A1}} = 0.100$</span>
        `;
        sliderLabel.innerHTML = 'الكمية البدئية لـ $\\mathrm{CH_3COO^-}$ ($\\mathrm{mmol}$):';
        metricsGrid.innerHTML = [
          metricCard('ثابتة التوازن $K$:', 'c6Val_abK', '$0.100$', 'text-emerald-300'),
          metricCard('خارج التفاعل $Q_{r,i}$:', 'c6Val_abQri', '$0.500$', 'text-amber-300'),
          metricCard('التقدم عند التوازن:', 'c6Val_abX', '$-1.00\\,\\mathrm{mmol}$', 'text-rose-300'),
          metricCard('$\\mathrm{pH}_{\\text{éq}}$ النهائي:', 'c6Val_abPH', '$4.20$', 'text-cyan-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>⚗️</span> <span>لاحظ تغير إشارة التقدم ($x_{\\text{éq}} \\lt 0 \\implies$ تطور معاكس) وتطابق $\\mathrm{pH}_{\\text{éq}}$ على المزدوجتين عند التوازن!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>ربط مباشر بالدرس 05 (2BAC PC):</b><br/>
          $K = 10^{\\mathrm{p}K_{A2}-\\mathrm{p}K_{A1}} = 10^{3.80-4.80} = 0.100$؛ إذا زاد $n_3$ فاق $Q_{r,i}$ القيمة $0.100$ فتتكون $\\mathrm{CH_3COOH}$ و$\\mathrm{HCOO^-}$.
        `;
      } else if (state.mode === 'dilution-solid') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">شرط الفضة الصلبة $\\mathrm{Ag}(s)$:</span>
          <button type="button" data-c6-sol="present" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.agPresent ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">✓ سلك الفضة $\\mathrm{Ag}(s)$ مغمور</button>
          <button type="button" data-c6-sol="absent" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${!state.agPresent ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">✗ بدون سلك الفضة $\\mathrm{Ag}(s)$</button>
        `;
        legend.innerHTML = `
          <span>$\\mathrm{Ag^+} + \\mathrm{Fe^{2+}} \\rightleftharpoons \\mathrm{Ag}(s) + \\mathrm{Fe^{3+}}$ ($[\\mathrm{Ag^+}]_i = [\\mathrm{Fe^{2+}}]_i = 0.030\\,\\mathrm{M},\\; K = 3.2$)</span>
          <span class="text-amber-300 font-semibold" dir="ltr">$Q_r = \\frac{[\\mathrm{Fe^{3+}}]}{[\\mathrm{Ag^+}][\\mathrm{Fe^{2+}}]}$</span>
        `;
        sliderLabel.innerHTML = 'التركيز البدئي الفعلي $[\\mathrm{Fe^{3+}}]_i$ بعد التخفيف ($\\mathrm{mol/L}$):';
        metricsGrid.innerHTML = [
          metricCard('خارج التفاعل $Q_{r,i}$:', 'c6Val_dQri', '$16.67$', 'text-amber-300'),
          metricCard('العتبة $K$ عند $25^\\circ\\mathrm{C}$:', 'c6Val_dK', '$3.20$', 'text-emerald-300'),
          metricCard('حالة الفضة $\\mathrm{Ag}(s)$:', 'c6Val_dSolid', 'حاضر', 'text-cyan-300'),
          metricCard('السلوك التلقائي الفعلي:', 'c6Val_dAction', 'المنحى المعاكس', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>⚠️</span> <span>${!state.agPresent ? 'جرب رفع $[\\mathrm{Fe^{3+}}]_i$ فوق $0.0029\\,\\mathrm{M}$ بدون $\\mathrm{Ag}(s)$: سيُصبح $Q_{r,i} \\gt K$ لكن التفاعل <b>يتجمد تماماً</b> لانعدام الصلب!' : 'انتبه: إذا غاب $\\mathrm{Ag}(s)$ وحده وكان $Q_{r,i} \\lt K$ فالتفاعل المباشر ينتج $\\mathrm{Ag}(s)$ دون عائق، أما المعاكس فيتوقف!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>فخا الوطني المزدوجان (د. الرياح):</b><br/>
          1) أُس المقام هنا أكبر فيُختزل الحجم خطأً إذا نُسِي $V_{\\mathrm{tot}}$. 2) الصلب لا يدخل في $Q_r$ لكن غيابه <b>يُجمّد المنحى المعاكس</b>!
        `;
      } else {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">اتجاه تفاعل $\\mathrm{Sn}(s) + \\mathrm{Pb^{2+}} \\rightleftharpoons \\mathrm{Sn^{2+}} + \\mathrm{Pb}(s)$ ($K = 2.20$):</span>
          <button type="button" data-c6-sn="direct" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.snDirect ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">$Q_{r,i} = 1.00 \\lt K$ (مباشر)</button>
          <button type="button" data-c6-sn="inverse" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${!state.snDirect ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">$Q_{r,i} = 4.00 \\gt K$ (معاكس)</button>
        `;
        legend.innerHTML = `
          <span>المعاينة اللحظية لتقدم التفاعل $x(t)$ وتغير التراكيز والموصلية $\\sigma(t)$ نحو التوازن</span>
          <span class="text-purple-300 font-semibold" dir="ltr">$\\mathrm{Sn}(s) + \\mathrm{Pb^{2+}} \\rightleftharpoons \\mathrm{Sn^{2+}} + \\mathrm{Pb}(s)$</span>
        `;
        sliderLabel.innerHTML = 'نسبة التقدم الزمني نحو التوازن ($\\%$):';
        metricsGrid.innerHTML = [
          metricCard('$[\\mathrm{Pb^{2+}}](t)$:', 'c6Val_pb', '$0.050\\,\\mathrm{M}$', 'text-cyan-300'),
          metricCard('$[\\mathrm{Sn^{2+}}](t)$:', 'c6Val_sn', '$0.110\\,\\mathrm{M}$', 'text-emerald-300'),
          metricCard('خارج التفاعل $Q_r(t)$:', 'c6Val_mQr', '$2.20$', 'text-amber-300'),
          metricCard('الموصلية $\\sigma(t)$:', 'c6Val_sig', '$2.21\\,\\mathrm{S/m}$', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>📈</span> <span>بصرف النظر عن البداية ($1.00$ أو $4.00$)، تثبت الموصلية $\\sigma$ ويستقر $Q_r(t)$ عند نفس القيمة $K = 2.20$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>الموصلية والصلب (2BAC PC):</b><br/>
          $[\\mathrm{Pb^{2+}}] + [\\mathrm{Sn^{2+}}]$ ثابت أثناء التحول؛ وتختلف $\\sigma$ لأن $\\lambda(\\mathrm{Pb^{2+}}) = 14.2 \\neq \\lambda(\\mathrm{Sn^{2+}}) = 10.4\\,\\mathrm{mS\\cdot m^2/mol}$ (باعتبار $\\mathrm{NO_3^-}$ متفرجة).
        `;
      }

      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);

      if (state.mode === 'criterion') {
        const K = 10.0;
        const logRatio = state.logQrOverK;
        const Qri = K * Math.pow(10, logRatio);
        // Active position slides smoothly toward 0 (equilibrium) as tFrac rises 0->1
        const curLog = logRatio * Math.exp(-3.2 * state.tFrac);
        const QrNow = state.tFrac > 0.96 ? K : K * Math.pow(10, curLog);
        const dirText = Math.abs(logRatio) < 0.05 ? 'توازن (لا تطور)' : logRatio < 0 ? 'المنحى المباشر' : 'المنحى المعاكس';

        api.renderTex(sliderVal, `\\log_{10}\\left(\\frac{Q_{r,i}}{K}\\right) = ${logRatio.toFixed(1)} \\;\\mid\\; Q_{r,i} = ${Qri.toFixed(2)}`);
        api.setMathHtml(statusEq, `$Q_{r,i} = ${Qri.toFixed(2)}$ مقابل $K = ${K.toFixed(1)} \\implies$ ${dirText}`);

        const plane = c.createPlane(W, H, { originX: 340, originY: 165, scaleX: 125, scaleY: 50 }); // x: log(Qr/K) [-2.2 .. +2.2]
        ctx.save();
        // Colored regions on log axis
        ctx.fillStyle = 'rgba(34,211,238,0.08)';
        ctx.fillRect(36, 48, 304, 152);
        ctx.fillStyle = 'rgba(244,63,94,0.08)';
        ctx.fillRect(340, 48, 304, 152);
        ctx.restore();

        c.drawLine(ctx, plane, -2.2, 0, 2.2, 0, { color: '#64748b', lineWidth: 2 });
        c.drawLine(ctx, plane, 0, -2.1, 0, 2.3, { color: '#34d399', lineWidth: 3 });
        c.drawLabel(ctx, '$K = 10$ (التوازن)', 340, 34, { color: '#6ee7b7', font: 'bold 11.5px Cairo, sans-serif', align: 'center' });
        c.drawLabel(ctx, '$Q_{r,i} \\lt K$ (مباشر $\\to$)', 188, 76, { color: '#67e8f9', font: 'bold 11px Cairo, sans-serif', align: 'center' });
        c.drawLabel(ctx, '($\\leftarrow$ معاكس) $Q_{r,i} \\gt K$', 492, 76, { color: '#fda4af', font: 'bold 11px Cairo, sans-serif', align: 'center' });

        // Arrow showing shift direction
        if (Math.abs(logRatio) >= 0.05) {
          c.drawHalfTangentArrow(ctx, plane, logRatio, 0.55, curLog, 0.55, logRatio < 0 ? '#22d3ee' : '#f43f5e');
        }
        c.drawPoint(ctx, plane, logRatio, 0, { fill: '#fbbf24', radius: 5.5 });
        c.drawPoint(ctx, plane, curLog, 0, { fill: '#34d399', radius: 8 });
        c.drawLabel(ctx, `$Q_{r,i}=${Qri.toFixed(2)}$`, Math.max(70, Math.min(610, plane.toPxX(logRatio))), plane.originY + 26, { color: '#fde68a', font: 'bold 10.5px monospace', align: 'center' });

        // Bar chart of Reactants vs Products shifting cleanly below axis
        const prodFrac = QrNow / (1 + QrNow);
        const reactFrac = 1 - prodFrac;
        ctx.save();
        c.drawLabel(ctx, 'التركيب النسبي (المتفاعلات مقابل النواتج):', 632, 250, { color: '#cbd5e1', font: 'bold 11px Cairo, sans-serif', align: 'right' });
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(48, 266, 584, 34);
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(48, 266, 584 * reactFrac, 34);
        ctx.fillStyle = '#a855f7';
        ctx.fillRect(48 + 584 * reactFrac, 266, 584 * prodFrac, 34);
        c.drawLabel(ctx, `المتفاعلات: $ ${(reactFrac * 100).toFixed(0)}\\%$ | النواتج: $ ${(prodFrac * 100).toFixed(0)}\\%$`, 340, 326, { color: '#e2e8f0', font: 'bold 11px Cairo, sans-serif', align: 'center' });
        ctx.restore();

        api.renderTex(hostEl.querySelector('#c6Val_qri'), Qri.toFixed(2));
        api.renderTex(hostEl.querySelector('#c6Val_K'), '10.0');
        hostEl.querySelector('#c6Val_dir').textContent = dirText;
        api.renderTex(hostEl.querySelector('#c6Val_now'), QrNow.toFixed(2));
      } else if (state.mode === 'acid-base') {
        const n1 = 3.0, n2 = 4.0, n4 = 3.0;
        const n3 = state.abConcIdx;
        const K = 0.100;
        const Qri = (n3 * n4) / (n1 * n2);
        const xEq = solveAB(n1, n2, n3, n4, K);
        const ch3_eq = (n1 - xEq) * 10; // in mM (since Vtot=0.100L)
        const ch3m_eq = (n3 + xEq) * 10;
        const pHeq = 4.80 + Math.log10(ch3m_eq / ch3_eq);

        api.renderTex(sliderVal, `n_i(\\mathrm{CH_3COO^-}) = ${n3.toFixed(2)}\\,\\mathrm{mmol} \\;\\mid\\; Q_{r,i} = ${Qri.toFixed(3)}`);
        api.renderTex(statusEq, `Q_{r,i} = ${Qri.toFixed(3)} ${Math.abs(Qri - K) < 0.005 ? '= K' : Qri < K ? '\\lt K' : '\\gt K'} \\;\\mid\\; x_{\\text{éq}} = ${xEq.toFixed(2)}\\,\\mathrm{mmol}`);

        const plane = c.createPlane(W, H, { originX: 72, originY: 325, scaleX: 90, scaleY: 360 }); // x: t (arbitrary 0..5.5), y: Qr [0..0.75]
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 5.5, xStep: 1, yMin: 0, yMax: 0.75, yStep: 0.1 });
        c.drawAxes(ctx, plane);

        c.drawLine(ctx, plane, 0, K, 5.4, K, { color: '#34d399', lineWidth: 2, dash: [5, 3] });
        c.drawLabel(ctx, '$K = 0.100$', plane.toPxX(4.3), plane.toPxY(K) - 8, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

        c.plotCurve(ctx, plane, (t) => K + (Qri - K) * Math.exp(-0.9 * t), 0, 5.4, { color: Qri < K ? '#22d3ee' : '#f43f5e', lineWidth: 3 });
        c.drawPoint(ctx, plane, 0, Qri, { fill: '#fbbf24', radius: 6 });
        c.drawLabel(ctx, `$Q_{r,i} = ${Qri.toFixed(3)}$`, 84, Math.max(24, plane.toPxY(Qri) - 8), { color: '#fde68a', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$Q_r(t)$', 12, 24, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, 'الزمن $t$', W - 20, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px Cairo, sans-serif', align: 'right' });

        api.renderTex(hostEl.querySelector('#c6Val_abK'), '0.100');
        api.renderTex(hostEl.querySelector('#c6Val_abQri'), Qri.toFixed(3));
        api.renderTex(hostEl.querySelector('#c6Val_abX'), `${xEq.toFixed(2)}\\,\\mathrm{mmol}`);
        api.renderTex(hostEl.querySelector('#c6Val_abPH'), pHeq.toFixed(2));
      } else if (state.mode === 'dilution-solid') {
        const ag = 0.030, fe2 = 0.030, fe3 = state.fe3Conc, K = 3.2;
        const Qri = fe3 / (ag * fe2); // denom = 9e-4
        const needsInv = Qri > K + 0.05;
        const needsDir = Qri < K - 0.05;
        const blocked = needsInv && !state.agPresent;
        const statusLabel = blocked ? 'مجمّد (غياب $\\mathrm{Ag}(s)$!)' : needsDir ? 'مباشر $\\to$' : needsInv ? 'معاكس $\\leftarrow$' : 'توازن';

        api.renderTex(sliderVal, `[\\mathrm{Fe^{3+}}]_i = ${fe3.toFixed(3)}\\,\\mathrm{M} \\;\\mid\\; Q_{r,i} = ${Qri.toFixed(2)}`);
        api.setMathHtml(statusEq, `$Q_{r,i} = ${Qri.toFixed(2)}$ مقابل $K = ${K.toFixed(1)}$ | ${blocked ? 'مجمّد (غياب $\\mathrm{Ag}$)' : needsInv ? 'منحى معاكس' : 'منحى مباشر'}`);

        const plane = c.createPlane(W, H, { originX: 72, originY: 325, scaleX: 16500, scaleY: 7.5 }); // x: [Fe3+]_i [0..0.034], y: Qr [0..36]
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 0.034, xStep: 0.005, yMin: 0, yMax: 35, yStep: 5 });
        c.drawAxes(ctx, plane);

        c.drawLine(ctx, plane, 0, K, 0.033, K, { color: '#34d399', lineWidth: 2, dash: [5, 3] });
        c.drawLabel(ctx, '$K = 3.2$', plane.toPxX(0.028), plane.toPxY(K) - 8, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
        c.plotCurve(ctx, plane, (x) => x / (ag * fe2), 0.001, 0.032, { color: '#fbbf24', lineWidth: 2.8 });
        c.drawProjections(ctx, plane, fe3, Qri, { color: blocked ? '#f43f5e' : '#22d3ee', dash: [3, 3] });
        c.drawPoint(ctx, plane, fe3, Qri, { fill: blocked ? '#f43f5e' : '#22d3ee', radius: 6.5 });

        ctx.save();
        ctx.fillStyle = blocked ? 'rgba(244,63,94,0.16)' : 'rgba(15,23,42,0.88)';
        ctx.fillRect(96, 32, 360, 56);
        ctx.strokeStyle = blocked ? '#f43f5e' : '#334155';
        ctx.strokeRect(96, 32, 360, 56);
        c.drawLabel(
          ctx,
          blocked
            ? 'تنبيه: $Q_{r,i} \\gt K$ لكن $\\mathrm{Ag}(s)$ غائب $\\implies$ مجمّد!'
            : `$\\mathrm{Ag}(s)$: ${state.agPresent ? 'حاضر' : 'غائب'} | ${needsInv ? 'منحى معاكس' : needsDir ? 'منحى مباشر' : 'توازن'}`,
          276,
          64,
          { color: blocked ? '#fda4af' : '#6ee7b7', font: 'bold 11px Cairo, sans-serif', align: 'center' }
        );
        ctx.restore();

        c.drawLabel(ctx, '$Q_{r,i}$', 12, 24, { color: '#fde68a', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$[\\mathrm{Fe^{3+}}]_i\\;(\\mathrm{mol/L})$', W - 20, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#c6Val_dQri'), Qri.toFixed(2));
        api.renderTex(hostEl.querySelector('#c6Val_dK'), '3.20');
        hostEl.querySelector('#c6Val_dSolid').textContent = state.agPresent ? 'مغمور ✓' : 'غائب ✗';
        api.setMathHtml(hostEl.querySelector('#c6Val_dAction'), statusLabel);
      } else {
        const K = 2.20;
        const p = state.mixProg;
        // Direct: pb_i=0.080, sn_i=0.080 -> x_eq=+0.030 M => pb_eq=0.050, sn_eq=0.110
        // Inverse: pb_i=0.032, sn_i=0.128 -> Qri=4.0 -> eq stays same total 0.160: pb_eq=0.050, sn_eq=0.110 -> dx=+0.018 toward pb!
        const pb0 = state.snDirect ? 0.080 : 0.032;
        const sn0 = state.snDirect ? 0.080 : 0.128;
        const pbEq = 0.050, snEq = 0.110;
        const factor = 1 - Math.exp(-3.4 * p);
        const pb = p > 0.97 ? pbEq : pb0 + (pbEq - pb0) * factor;
        const sn = p > 0.97 ? snEq : sn0 + (snEq - sn0) * factor;
        const QrNow = sn / pb;
        // With NO3- spectator = 0.320 M (320 mol/m^3, lam = 7.14), lamPb=14.2, lamSn=10.4 -> sigma in mS/m -> S/m:
        const sigmaSm = (320 * 7.14 + (pb * 1000) * 14.2 + (sn * 1000) * 10.4) * 1e-3;

        api.renderTex(sliderVal, `\\tau_{\\mathrm{av}} = ${(p * 100).toFixed(0)}\\% \\;\\mid\\; Q_r(t) = ${QrNow.toFixed(2)}`);
        api.renderTex(statusEq, `[\\mathrm{Pb^{2+}}]=${pb.toFixed(3)}\\,\\mathrm{M} \\;\\mid\\; [\\mathrm{Sn^{2+}}]=${sn.toFixed(3)}\\,\\mathrm{M} \\;\\mid\\; Q_r=${QrNow.toFixed(2)}`);

        const plane = c.createPlane(W, H, { originX: 72, originY: 325, scaleX: 520, scaleY: 62 }); // x: p [0..1.05], y: Qr [0..4.5]
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 1.0, xStep: 0.2, yMin: 0, yMax: 4.5, yStep: 0.5 });
        c.drawAxes(ctx, plane);

        c.drawLine(ctx, plane, 0, K, 1.0, K, { color: '#34d399', lineWidth: 2.2, dash: [5, 3] });
        c.drawLabel(ctx, '$K = 2.20$', plane.toPxX(0.84), plane.toPxY(K) - 8, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

        c.plotCurve(ctx, plane, (u) => {
          const f = 1 - Math.exp(-3.4 * u);
          return (sn0 + (snEq - sn0) * f) / (pb0 + (pbEq - pb0) * f);
        }, 0, 1.0, { color: state.snDirect ? '#a855f7' : '#f43f5e', lineWidth: 3 });

        c.drawProjections(ctx, plane, p, QrNow, { color: '#22d3ee', dash: [3, 3] });
        c.drawPoint(ctx, plane, p, QrNow, { fill: '#22d3ee', radius: 6.5 });
        c.drawLabel(ctx, '$Q_r(t)$', 12, 24, { color: '#d8b4fe', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, 'التقدم نحو التوازن', W - 20, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px Cairo, sans-serif', align: 'right' });

        api.renderTex(hostEl.querySelector('#c6Val_pb'), `${pb.toFixed(3)}\\,\\mathrm{M}`);
        api.renderTex(hostEl.querySelector('#c6Val_sn'), `${sn.toFixed(3)}\\,\\mathrm{M}`);
        api.renderTex(hostEl.querySelector('#c6Val_mQr'), QrNow.toFixed(2));
        api.renderTex(hostEl.querySelector('#c6Val_sig'), `${sigmaSm.toFixed(2)}\\,\\mathrm{S/m}`);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'criterion') {
        slider.min = -2.0; slider.max = 2.0; slider.step = 0.1; slider.value = state.logQrOverK.toFixed(1);
      } else if (modeId === 'acid-base') {
        slider.min = 0.2; slider.max = 5.0; slider.step = 0.2; slider.value = state.abConcIdx.toFixed(1);
      } else if (modeId === 'dilution-solid') {
        slider.min = 0.002; slider.max = 0.030; slider.step = 0.001; slider.value = state.fe3Conc.toFixed(3);
      } else {
        slider.min = 0; slider.max = 100; slider.step = 2; slider.value = Math.round(state.mixProg * 100);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-c6-mode]');
      if (mBtn) return setMode(mBtn.dataset.c6Mode);
      const lBtn = e.target.closest('[data-c6-log]');
      if (lBtn) {
        state.logQrOverK = parseFloat(lBtn.dataset.c6Log);
        state.tFrac = 1.0;
        slider.value = state.logQrOverK.toFixed(1);
        syncChrome();
        return drawFrame();
      }
      const abBtn = e.target.closest('[data-c6-ab]');
      if (abBtn) {
        state.abPreset = abBtn.dataset.c6Ab;
        state.abConcIdx = state.abPreset === 'inverse' ? 2.0 : state.abPreset === 'eq' ? 0.4 : 0.2;
        slider.value = state.abConcIdx.toFixed(1);
        syncChrome();
        return drawFrame();
      }
      const solBtn = e.target.closest('[data-c6-sol]');
      if (solBtn) {
        state.agPresent = solBtn.dataset.c6Sol === 'present';
        syncChrome();
        return drawFrame();
      }
      const snBtn = e.target.closest('[data-c6-sn]');
      if (snBtn) {
        state.snDirect = snBtn.dataset.c6Sn === 'direct';
        state.mixProg = 1.0;
        slider.value = '100';
        syncChrome();
        return drawFrame();
      }
    });

    playBtn.addEventListener('click', () => {
      if (state.playing) return stopAnim();
      state.playing = true;
      state.lastTs = 0;
      if (state.mode === 'criterion' && state.tFrac >= 0.99) state.tFrac = 0.0;
      if (state.mode === 'mix-eq' && state.mixProg >= 0.99) state.mixProg = 0.0;
      playBtn.textContent = '⏸ إيقاف مؤقت';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 text-xs font-extrabold transition';
      state.rafId = global.requestAnimationFrame(stepAnim);
    });

    resetBtn.addEventListener('click', () => {
      state.logQrOverK = -1.3;
      state.tFrac = 1.0;
      state.abPreset = 'inverse';
      state.abConcIdx = 2.0;
      state.agPresent = true;
      state.fe3Conc = 0.015;
      state.mixProg = 1.0;
      state.snDirect = true;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'criterion') {
        state.logQrOverK = v;
        state.tFrac = 1.0;
        syncChrome();
      } else if (state.mode === 'acid-base') state.abConcIdx = v;
      else if (state.mode === 'dilution-solid') state.fe3Conc = v;
      else state.mixProg = v / 100.0;
      drawFrame();
    });

    hostEl._c6SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('criterion');
  }

  global.EulerAcademy.registerSimulator('chem-06', { mount });
})(window);
