/**
 * Euler Academy — Interactive 4-Mode Visual Laboratory for Math Lesson 05 (Fonctions Logarithmiques)
 * (1. ln(x) Tangent & Concavity y=x-1 vs Growth sqrt(x), x,
 *  2. Standard Logarithmic Limits & Croissances Comparees,
 *  3. Base-a Logarithm log_a(x) = ln(x)/ln(a) & Monotonicity Flip at a=1,
 *  4. Logarithmic Derivative (ln|u|)' = u'/u & Disappearing Branch Trap Without |.|)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'ln-explore', label: '1. منحنى $\\ln x$ والمماس $y=x-1$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'limits', label: '2. مختبر النهايات والتزايد المقارن', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'base-a', label: '3. اللوغاريتم $\\log_a(x)$ وانقلاب الرتابة', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'log-deriv', label: '4. المشتقة $\\frac{u\'}{u}$ وفخ القيمة المطلقة', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const LIMIT_PRESETS = [
    {
      id: 'inf',
      btnText: '$\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^n} = 0$',
      labelFr: '$y = \\frac{\\ln x}{x}$ مقابل $y = \\frac{\\ln x}{x^2}$',
      min: 1.0,
      max: 30.0,
      step: 0.5,
      def: 8.0,
      sliderHtml: 'قيمة المتغير $x$ المتجه نحو $+\\infty$:',
      formulaHtml: '$\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^n} = 0 \\quad (n \\in \\mathbb{N}^*)$',
      noteHtml: 'القوة $x^n$ تغلب $\\ln x$ بسرعة أكبر كلما كبر $n$؛ وللجذر $\\sqrt{x}$ نبرر عبر $t = \\sqrt{x} \\implies \\frac{2\\ln t}{t} \\to 0$.'
    },
    {
      id: 'zero',
      btnText: '$\\lim_{x\\to 0^+} x\\ln x = 0^-$',
      labelFr: '$y = x\\ln(x)$ و $y = x^2\\ln(x)$',
      min: 0.02,
      max: 1.50,
      step: 0.02,
      def: 0.37,
      sliderHtml: 'قيمة $x \\gt 0$ المقتربة من $0^+$:',
      formulaHtml: '$\\lim_{x\\to 0^+} x^n \\ln x = 0^- \\quad (n \\in \\mathbb{N}^*)$',
      noteHtml: 'يبلغ $x\\ln x$ قيمته الدنيا $-\\frac{1}{e} \\approx -0.37$ في $x = \\frac{1}{e}$ ثم يصعد مسرعاً نحو $0$ من اليمين بقيم سالبة!'
    },
    {
      id: 'deriv',
      btnText: '$\\lim_{x\\to 1}\\frac{\\ln x}{x-1} = 1$',
      labelFr: '$q(x) = \\frac{\\ln(x)}{x - 1}$',
      min: 0.15,
      max: 3.50,
      step: 0.05,
      def: 2.00,
      sliderHtml: 'قيمة $x$ المقتربة من $1$:',
      formulaHtml: '$\\lim_{x\\to 1}\\frac{\\ln x}{x - 1} = \\ln\'(1) = 1$',
      noteHtml: 'يمثل $\\frac{\\ln x - \\ln 1}{x - 1}$ ميل القاطع المار من $(1,0)$؛ عندما يقترب $x$ من $1$ يؤول القاطع إلى المماس ذي الميل $1$!'
    }
  ];

  const BASE_PRESETS = [
    { id: 'b05', btnText: '$a = 0.5$ (تناقصية)', val: 0.5 },
    { id: 'b03', btnText: '$a = 1/3$ (تناقصية)', val: 0.33 },
    { id: 'b2', btnText: '$a = 2$ (تزايدية)', val: 2.0 },
    { id: 'be', btnText: '$a = e \\approx 2.72$ ($\\ln$)', val: 2.72 },
    { id: 'b10', btnText: '$a = 10$ ($\\log$ العشري)', val: 10.0 }
  ];

  const DERIV_PRESETS = [
    {
      id: 'quad-neg',
      btnText: '$F(x) = \\ln|x^2 - 4|$ ($u \\lt 0$ على $]-2, 2[$)',
      titleFr: '$u(x) = x^2 - 4 \\implies (\\ln|x^2-4|)\' = \\frac{2x}{x^2-4}$',
      min: -3.2,
      max: 3.2,
      step: 0.1,
      def: -1.0,
      u: (x) => x * x - 4,
      du: (x) => 2 * x,
      noteHtml: 'على $]-2, 2[$ نجد $u(x) = x^2 - 4 \\lt 0$: دون قيمة مطلقة يختفي الفرع الأوسط كلياً؛ مع القيمة المطلقة $F(x) = \\ln(4 - x^2)$ صالحة ومشتقتها هي نفسها $\\frac{2x}{x^2 - 4}$!'
    },
    {
      id: 'aff',
      btnText: '$F(x) = \\ln|x - 1|$ ($u \\lt 0$ لـ $x \\lt 1$)',
      titleFr: '$u(x) = x - 1 \\implies (\\ln|x-1|)\' = \\frac{1}{x-1}$',
      min: -2.5,
      max: 4.0,
      step: 0.1,
      def: -0.5,
      u: (x) => x - 1,
      du: () => 1,
      noteHtml: 'على $]-\\infty, 1[$ لدينا $x - 1 \\lt 0$: إذا حذفت القيمة المطلقة اختفى نصف المنحنى الأيسر؛ وجودها يمنح فرع $\\ln(1 - x)$ بمشتقة $\\frac{-1}{1-x} = \\frac{1}{x-1}$!'
    }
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
      mode: 'ln-explore',
      cmpMode: 'tangent', // 'tangent' vs 'growth'
      xProbe: 2.0,
      limId: 'inf',
      limVal: 8.0,
      baseA: 0.5,
      derivId: 'quad-neg',
      derivX: -1.0,
      useAbs: true,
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
                المختبر اللوغاريتمي التفاعلي • الرياضيات الدرس 05
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur de ln, Croissances & log_a (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي دالة $\\ln x$ ومماسها، النهايات المقارنة، لوغاريتم الأساس $a$، وفخ القيمة المطلقة لـ $\\frac{u'}{u}$
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-m5-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="m5SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="m5Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="m5Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="m5PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المسح</button>
                  <button type="button" id="m5ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="m5StatusEq" class="text-xs font-mono text-amber-300" dir="ltr">$y = \ln(x)$</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="m5SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="m5SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="m5Slider" min="0.15" max="6.00" step="0.05" value="2.00" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="m5MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="m5Banner"></div>
            <div id="m5RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#m5Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#m5SubBar');
    const legend = hostEl.querySelector('#m5Legend');
    const playBtn = hostEl.querySelector('#m5PlayBtn');
    const resetBtn = hostEl.querySelector('#m5ResetBtn');
    const statusEq = hostEl.querySelector('#m5StatusEq');
    const slider = hostEl.querySelector('#m5Slider');
    const sliderLabel = hostEl.querySelector('#m5SliderLabel');
    const sliderVal = hostEl.querySelector('#m5SliderVal');
    const metricsGrid = hostEl.querySelector('#m5MetricsGrid');
    const banner = hostEl.querySelector('#m5Banner');
    const ruleBox = hostEl.querySelector('#m5RuleBox');

    function stopAnim() {
      if (state.rafId) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.playing = false;
      playBtn.textContent = '▶ تشغيل المسح';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition';
    }

    function stepAnim(ts) {
      if (!state.playing || !canvas.isConnected) {
        stopAnim();
        return;
      }
      const dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (state.mode === 'ln-explore') {
        state.xProbe += dt * 1.1;
        if (state.xProbe > 6.0) state.xProbe = 0.20;
        slider.value = state.xProbe.toFixed(2);
      } else if (state.mode === 'limits') {
        const lp = LIMIT_PRESETS.find((x) => x.id === state.limId) || LIMIT_PRESETS[0];
        if (lp.id === 'inf') {
          state.limVal += dt * 5.0;
          if (state.limVal > lp.max) state.limVal = lp.min;
        } else if (lp.id === 'zero') {
          state.limVal -= dt * 0.25;
          if (state.limVal < lp.min) state.limVal = lp.max;
        } else {
          state.limVal -= dt * 0.45;
          if (Math.abs(state.limVal - 1.0) < 0.06) state.limVal -= 0.12;
          if (state.limVal < lp.min) state.limVal = lp.max;
        }
        slider.value = state.limVal.toFixed(2);
      } else if (state.mode === 'base-a') {
        state.baseA += dt * 1.2;
        if (state.baseA > 0.88 && state.baseA < 1.15) state.baseA = 1.18;
        if (state.baseA > 10.0) state.baseA = 0.20;
        slider.value = state.baseA.toFixed(2);
      } else {
        const dp = DERIV_PRESETS.find((x) => x.id === state.derivId) || DERIV_PRESETS[0];
        state.derivX += dt * 1.1;
        if (state.derivX > dp.max) state.derivX = dp.min;
        slider.value = state.derivX.toFixed(1);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-m5-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'ln-explore') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">وضع المقارنة البيانية:</span>
          <button type="button" data-m5-cmp="tangent" class="px-3 py-1.5 rounded-xl text-xs font-bold ${state.cmpMode === 'tangent' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">المماس في $A(1,0)$ و التقعر ($\\ln x \\le x - 1$)</button>
          <button type="button" data-m5-cmp="growth" class="px-3 py-1.5 rounded-xl text-xs font-bold ${state.cmpMode === 'growth' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">مقارنة النمو مع $y=\\sqrt{x}$ و $y=x$</button>
        `;
        legend.innerHTML = `
          <div class="flex flex-wrap items-center gap-3">
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-cyan-400 inline-block"></span> $y = \\ln(x)$</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-purple-400 inline-block"></span> ${state.cmpMode === 'tangent' ? 'المماس المتحرك و $y=x-1$' : '$y = \\sqrt{x}$ و $y = x$'}</span>
          </div>
          <span class="text-cyan-300" dir="ltr">$(\\ln x)' = \\frac{1}{x} \\gt 0$</span>
        `;
        sliderLabel.innerHTML = 'الأفصول المختبر $x_0 \\in ]0, +\\infty[$:';
        metricsGrid.innerHTML = [
          metricCard('الأفصول $x_0$:', 'm5Val_x0', '2.00', 'text-cyan-300'),
          metricCard('الصورة $\\ln(x_0)$:', 'm5Val_lnx0', '0.693', 'text-emerald-300'),
          metricCard('ميل المماس $\\frac{1}{x_0}$:', 'm5Val_slope', '0.500', 'text-amber-300'),
          metricCard('متفاوتة التقعر $x_0 - 1$:', 'm5Val_x1', '1.000', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>📐</span> <span>تظل دالة $\\ln x$ مقعرة على $]0,+\\infty[$ ($(\\ln x)\'\' = -\\frac{1}{x^2} \\lt 0$)، لذا يقع $(C_{\\ln})$ دائماً تحت مماسه $(T): y = x - 1$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>نتائج أساسية للتعريف:</b><br/>
          $\\ln(1) = 0$ و $\\ln(e) = 1$؛ إشارة $\\ln x$ سالبة على $]0, 1[$ وموجبة على $]1, +\\infty[$؛ ومحور الأراتيب $x=0$ مقارب عمودي.
        `;
      } else if (state.mode === 'limits') {
        const lp = LIMIT_PRESETS.find((x) => x.id === state.limId) || LIMIT_PRESETS[0];
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">النهاية المرجعية المستهدفة:</span>
          ${LIMIT_PRESETS.map((p) => `
            <button type="button" data-m5-lim="${p.id}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${p.id === state.limId ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>التحقق العددي والمبياني للنهاية</span>
          <span class="text-emerald-300" dir="ltr">${lp.labelFr}</span>
        `;
        sliderLabel.innerHTML = lp.sliderHtml;
        metricsGrid.innerHTML = [
          metricCard('قيمة المتغير $x$:', 'm5Val_limX', '8.00', 'text-slate-200'),
          metricCard('الدالة الأولى:', 'm5Val_limY1', '0.260', 'text-emerald-300'),
          metricCard('الدالة المقارنة:', 'm5Val_limY2', '0.032', 'text-cyan-300'),
          metricCard('القيمة الحدّية:', 'm5Val_limTarget', '0', 'text-amber-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🚀</span> <span>${lp.formulaHtml}</span>
          </div>
        `;
        ruleBox.innerHTML = `<b>القاعدة والتبرير (2BAC PC):</b><br/>${lp.noteHtml}`;
      } else if (state.mode === 'base-a') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الأساسات الشهيرة $a \\neq 1$:</span>
          ${BASE_PRESETS.map((b) => `
            <button type="button" data-m5-base="${b.val}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${Math.abs(state.baseA - b.val) < 0.06 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${b.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <div class="flex flex-wrap items-center gap-3">
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-emerald-400 inline-block"></span> المرجع $y = \\ln(x)$</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full ${state.baseA < 1 ? 'bg-rose-400' : 'bg-cyan-400'} inline-block"></span> $y = \\log_a(x)$</span>
          </div>
          <span class="text-amber-300" dir="ltr">$\\log_a(x) = \\frac{\\ln(x)}{\\ln(a)}$</span>
        `;
        sliderLabel.innerHTML = 'الأساس $a \\in ]0, 1[ \\cup ]1, 10]$:';
        metricsGrid.innerHTML = [
          metricCard('الأساس المختار $a$:', 'm5Val_a', '0.50', 'text-amber-300'),
          metricCard('قيمة $\\ln(a)$:', 'm5Val_lna', '-0.693', 'text-rose-300'),
          metricCard('الميل في $x=1$ ($\\frac{1}{\\ln a}$):', 'm5Val_da', '-1.443', 'text-cyan-300'),
          metricCard('رتابة $\\log_a$:', 'm5Val_mono', 'تناقصية قطعا', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>🔄</span> <span>كل أساس $0 \\lt a \\lt 1$ يعطي $\\ln(a) \\lt 0$ فيقلب منحنى $\\log_a$ ومتراجحاتها؛ والنقطتان $(1,0)$ و $(a,1)$ تنتميان دائماً للمنحنى!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>اللوغاريتم العشري وحل المعادلات ($a=10$):</b><br/>
          $\\log(x) = \\frac{\\ln x}{\\ln 10}$؛ المعادلة $10^x = c$ ($c \\gt 0$) حلها الوحيد هو $x = \\log c$.
        `;
      } else {
        const dp = DERIV_PRESETS.find((x) => x.id === state.derivId) || DERIV_PRESETS[0];
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">تعبير $u(x)$:</span>
          ${DERIV_PRESETS.map((d) => `
            <button type="button" data-m5-deriv="${d.id}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${d.id === state.derivId ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${d.btnText}</button>
          `).join('')}
          <button type="button" data-m5-abs="toggle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.useAbs ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-slate-950'} transition">${state.useAbs ? '✅ مع القيمة المطلقة $|u(x)|$' : '⚠️ بدون قيمة مطلقة $u(x)$!'}</button>
        `;
        legend.innerHTML = `
          <span>حيز صلاحية الدالة الأصلية $F(x) = \\ln|u(x)|$ ومشتقتها $\\frac{u'}{u}$</span>
          <span class="text-purple-300" dir="ltr">${dp.titleFr}</span>
        `;
        sliderLabel.innerHTML = 'الأفصول المختبر $x_0$:';
        metricsGrid.innerHTML = [
          metricCard('الأفصول $x_0$:', 'm5Val_dx', '-1.00', 'text-cyan-300'),
          metricCard('إشارة $u(x_0)$:', 'm5Val_dux', '$-3.00 \\lt 0$', 'text-rose-300'),
          metricCard('قيمة $F(x_0)$:', 'm5Val_dF', '1.099', 'text-emerald-300'),
          metricCard('المشتقة $\\frac{u\'(x_0)}{u(x_0)}$:', 'm5Val_dFp', '0.667', 'text-amber-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl ${state.useAbs ? 'bg-purple-500/15 border-purple-500/40 text-purple-300' : 'bg-rose-500/15 border-rose-500/40 text-rose-300'} border font-bold text-xs flex items-center gap-2">
            <span>🛡️</span> <span>${state.useAbs ? 'القيمة المطلقة $|u(x)|$ تحفظ المجال السالب لـ $u$ فتبقى $(\\ln|u|)\' = \\frac{u\'}{u}$ صحيحة على كل مجال لا ينعدم فيه $u$!' : 'تنبيه! بحذف القيمة المطلقة اختفى جزء المنحنى حيث $u(x) \\le 0$ كلياً لأن $\\ln$ لا يقبل أعداداً سالبة!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `<b>الخلاصة البرهانية:</b><br/>${dp.noteHtml}`;
      }

      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);

      if (state.mode === 'ln-explore') {
        const x0 = state.xProbe;
        const y0 = Math.log(x0);
        const slope = 1 / x0;

        api.renderTex(sliderVal, `x_0 = ${x0.toFixed(2)}`);
        api.renderTex(statusEq, `\\ln(${x0.toFixed(2)}) = ${y0.toFixed(3)} \\;\\mid\\; f'(${x0.toFixed(2)}) = ${slope.toFixed(3)}`);

        const plane = c.createPlane(W, H, { originX: 78, originY: H - 125, scaleX: 84, scaleY: 52 });
        c.drawGrid(ctx, plane, { xMin: -0.4, xMax: 6.8, xStep: 1, yMin: -2.5, yMax: 4.5, yStep: 1 });
        c.drawAxes(ctx, plane);

        if (state.cmpMode === 'tangent') {
          // Reference Tangent at (1,0): y = x - 1
          c.plotCurve(ctx, plane, (x) => x - 1, -0.2, 5.2, { color: 'rgba(148,163,184,0.55)', lineWidth: 1.6 });
          c.drawLabel(ctx, '$(T_1): y = x - 1$', plane.toPxX(3.35), plane.toPxY(2.75), { color: '#cbd5e1', font: 'bold 10.5px monospace' });
          // Live moving tangent at x0
          c.plotCurve(ctx, plane, (x) => y0 + slope * (x - x0), Math.max(0.05, x0 - 2.2), Math.min(6.4, x0 + 2.2), { color: '#c084fc', lineWidth: 2.0 });
        } else {
          c.plotCurve(ctx, plane, (x) => x, 0, 4.4, { color: '#94a3b8', lineWidth: 1.8 });
          c.plotCurve(ctx, plane, (x) => Math.sqrt(x), 0.001, 6.4, { color: '#fbbf24', lineWidth: 2.2 });
          c.drawLabel(ctx, '$y = x$', plane.toPxX(3.6), plane.toPxY(4.0), { color: '#cbd5e1', font: 'bold 10.5px monospace' });
          c.drawLabel(ctx, '$y = \\sqrt{x}$', plane.toPxX(5.2), plane.toPxY(2.55), { color: '#fde68a', font: 'bold 10.5px monospace' });
        }

        // ln(x)
        c.plotCurve(ctx, plane, (x) => Math.log(x), 0.08, 6.4, { color: '#22d3ee', lineWidth: 3.0 });
        c.drawLabel(ctx, '$y = \\ln(x)$', plane.toPxX(5.25), plane.toPxY(Math.log(5.25)) + 16, { color: '#67e8f9', font: 'bold 11px monospace' });

        // Key points (1,0) and (e,1)
        c.drawPoint(ctx, plane, 1, 0, { fill: '#fbbf24', radius: 4.5 });
        c.drawPoint(ctx, plane, Math.E, 1, { fill: '#34d399', radius: 4.5 });
        c.drawLabel(ctx, '$(e, 1)$', plane.toPxX(Math.E) - 10, plane.toPxY(1) - 12, { color: '#6ee7b7', font: 'bold 10px monospace' });

        // Active probe (x0, ln x0)
        c.drawProjections(ctx, plane, x0, y0, { color: 'rgba(34,211,238,0.45)', dash: [4, 3] });
        c.drawPoint(ctx, plane, x0, y0, { fill: '#22d3ee', radius: 6 });

        const elX = hostEl.querySelector('#m5Val_x0');
        const elY = hostEl.querySelector('#m5Val_lnx0');
        const elS = hostEl.querySelector('#m5Val_slope');
        const elX1 = hostEl.querySelector('#m5Val_x1');
        if (elX) elX.textContent = x0.toFixed(2);
        if (elY) elY.textContent = y0.toFixed(3);
        if (elS) elS.textContent = slope.toFixed(3);
        if (elX1) elX1.textContent = (x0 - 1).toFixed(3);
      } else if (state.mode === 'limits') {
        const lp = LIMIT_PRESETS.find((x) => x.id === state.limId) || LIMIT_PRESETS[0];
        const xVal = state.limVal;
        api.renderTex(sliderVal, `x = ${xVal.toFixed(2)}`);

        if (lp.id === 'inf') {
          const y1 = Math.log(xVal) / xVal;
          const y2 = Math.log(xVal) / (xVal * xVal);
          api.renderTex(statusEq, `\\frac{\\ln x}{x} = ${y1.toFixed(3)} \\to 0 \\;\\mid\\; \\frac{\\ln x}{x^2} = ${y2.toFixed(4)} \\to 0`);

          const plane = c.createPlane(W, H, { originX: 66, originY: H - 54, scaleX: 18.5, scaleY: 420 });
          c.drawGrid(ctx, plane, { xMin: 0, xMax: 32, xStep: 5, yMin: 0, yMax: 0.65, yStep: 0.1 });
          c.drawAxes(ctx, plane);
          c.plotCurve(ctx, plane, (x) => Math.log(x) / x, 1.0, 30.5, { color: '#34d399', lineWidth: 2.8 });
          c.plotCurve(ctx, plane, (x) => Math.log(x) / (x * x), 1.0, 30.5, { color: '#22d3ee', lineWidth: 2.6 });
          c.drawPoint(ctx, plane, xVal, y1, { fill: '#34d399', radius: 5.5 });
          c.drawPoint(ctx, plane, xVal, y2, { fill: '#22d3ee', radius: 5.5 });
          c.drawLabel(ctx, '$\\frac{\\ln(x)}{x} \\to 0$', plane.toPxX(15), plane.toPxY(Math.log(15) / 15) - 16, { color: '#6ee7b7', font: 'bold 11px monospace' });
          c.drawLabel(ctx, '$\\frac{\\ln(x)}{x^2} \\to 0$', plane.toPxX(15), plane.toPxY(Math.log(15) / 225) + 18, { color: '#67e8f9', font: 'bold 11px monospace' });

          hostEl.querySelector('#m5Val_limX').textContent = xVal.toFixed(2);
          hostEl.querySelector('#m5Val_limY1').textContent = y1.toFixed(4);
          hostEl.querySelector('#m5Val_limY2').textContent = y2.toFixed(4);
          hostEl.querySelector('#m5Val_limTarget').textContent = '0';
        } else if (lp.id === 'zero') {
          const y1 = xVal * Math.log(xVal);
          const y2 = xVal * xVal * Math.log(xVal);
          api.renderTex(statusEq, `x\\ln x = ${y1.toFixed(3)} \\to 0^- \\;\\mid\\; x^2\\ln x = ${y2.toFixed(4)} \\to 0^-`);

          const plane = c.createPlane(W, H, { originX: 74, originY: 168, scaleX: 350, scaleY: 310 });
          c.drawGrid(ctx, plane, { xMin: 0, xMax: 1.6, xStep: 0.25, yMin: -0.55, yMax: 0.45, yStep: 0.2 });
          c.drawAxes(ctx, plane);
          c.plotCurve(ctx, plane, (x) => x * Math.log(x), 0.008, 1.50, { color: '#34d399', lineWidth: 2.8 });
          c.plotCurve(ctx, plane, (x) => x * x * Math.log(x), 0.008, 1.50, { color: '#22d3ee', lineWidth: 2.6 });
          c.drawPoint(ctx, plane, xVal, y1, { fill: '#34d399', radius: 5.5 });
          c.drawPoint(ctx, plane, xVal, y2, { fill: '#22d3ee', radius: 5.5 });
          c.drawLabel(ctx, '$x\\ln(x)$ (دنيا $-0.368$ عند $\\frac{1}{e}$)', plane.toPxX(0.35), plane.toPxY(-0.42), { color: '#6ee7b7', font: 'bold 10.5px monospace' });

          hostEl.querySelector('#m5Val_limX').textContent = xVal.toFixed(2);
          hostEl.querySelector('#m5Val_limY1').textContent = y1.toFixed(4);
          hostEl.querySelector('#m5Val_limY2').textContent = y2.toFixed(4);
          api.renderTex(hostEl.querySelector('#m5Val_limTarget'), '0^-');
        } else {
          const safeX = Math.abs(xVal - 1.0) < 0.02 ? 1.02 : xVal;
          const q = Math.log(safeX) / (safeX - 1.0);
          api.renderTex(statusEq, `\\frac{\\ln(${safeX.toFixed(2)})}{${safeX.toFixed(2)} - 1} = ${q.toFixed(4)} \\to 1`);

          const plane = c.createPlane(W, H, { originX: 78, originY: H - 52, scaleX: 145, scaleY: 105 });
          c.drawGrid(ctx, plane, { xMin: 0, xMax: 3.8, xStep: 0.5, yMin: 0, yMax: 2.8, yStep: 0.5 });
          c.drawAxes(ctx, plane);
          c.drawLine(ctx, plane, 0, 1, 3.6, 1, { color: '#fbbf24', lineWidth: 1.5, dash: [5, 4] });
          c.plotCurve(ctx, plane, (x) => (Math.abs(x - 1) < 0.01 ? 1.0 : Math.log(x) / (x - 1)), 0.12, 3.50, { color: '#34d399', lineWidth: 2.8 });
          c.drawPoint(ctx, plane, 1.0, 1.0, { fill: '#fbbf24', radius: 5.5 });
          c.drawPoint(ctx, plane, safeX, q, { fill: '#22d3ee', radius: 5.5 });
          c.drawLabel(ctx, 'النهاية عند $x = 1$ هي $1$', plane.toPxX(1.25), plane.toPxY(1.12), { color: '#fde68a', font: 'bold 11px monospace' });

          hostEl.querySelector('#m5Val_limX').textContent = safeX.toFixed(2);
          hostEl.querySelector('#m5Val_limY1').textContent = q.toFixed(4);
          hostEl.querySelector('#m5Val_limY2').textContent = '1.0000';
          hostEl.querySelector('#m5Val_limTarget').textContent = '1';
        }
      } else if (state.mode === 'base-a') {
        const a = Math.abs(state.baseA - 1.0) < 0.08 ? (state.baseA >= 1.0 ? 1.12 : 0.88) : state.baseA;
        const lna = Math.log(a);
        const da = 1 / lna;
        const col = a < 1 ? '#f43f5e' : '#22d3ee';

        api.renderTex(sliderVal, `a = ${a.toFixed(2)}`);
        api.setMathHtml(statusEq, `$\\log_{${a.toFixed(2)}}(x) = \\frac{\\ln(x)}{${lna.toFixed(2)}}$ (${a < 1 ? 'تناقصية' : 'تزايدية'})`);

        const plane = c.createPlane(W, H, { originX: 74, originY: H / 2, scaleX: 52, scaleY: 46 });
        c.drawGrid(ctx, plane, { xMin: -0.5, xMax: 11, xStep: 1, yMin: -3.8, yMax: 3.8, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Reference ln(x)
        c.plotCurve(ctx, plane, (x) => Math.log(x), 0.05, 10.6, { color: 'rgba(52,211,153,0.65)', lineWidth: 2.0 });
        c.drawLabel(ctx, '$\\ln(x)$', plane.toPxX(8.4), plane.toPxY(Math.log(8.4)) - 12, { color: '#6ee7b7', font: 'bold 10px monospace' });

        // Active log_a(x)
        c.plotCurve(ctx, plane, (x) => Math.log(x) / lna, 0.05, 10.6, { color: col, lineWidth: 3.0 });
        c.drawPoint(ctx, plane, 1, 0, { fill: '#fbbf24', radius: 5 });
        c.drawPoint(ctx, plane, a, 1, { fill: col, radius: 5.5 });
        c.drawProjections(ctx, plane, a, 1, { color: 'rgba(251,191,36,0.4)', dash: [3, 3] });
        c.drawLabel(ctx, `$\\log_a(${a.toFixed(2)}) = 1$`, Math.min(W - 145, plane.toPxX(a) + 8), plane.toPxY(1) - 10, { color: col, font: 'bold 10.5px monospace' });

        hostEl.querySelector('#m5Val_a').textContent = a.toFixed(2);
        hostEl.querySelector('#m5Val_lna').textContent = lna.toFixed(3);
        hostEl.querySelector('#m5Val_da').textContent = da.toFixed(3);
        api.setMathHtml(hostEl.querySelector('#m5Val_mono'), a < 1 ? 'تناقصية ($0 \\lt a \\lt 1$)' : 'تزايدية ($a \\gt 1$)');
      } else {
        const dp = DERIV_PRESETS.find((x) => x.id === state.derivId) || DERIV_PRESETS[0];
        const x0 = state.derivX;
        const u0 = dp.u(x0);
        const defined = state.useAbs ? Math.abs(u0) > 1e-4 : u0 > 1e-4;
        const F0 = defined ? Math.log(state.useAbs ? Math.abs(u0) : u0) : NaN;
        const fp0 = Math.abs(u0) > 1e-4 ? dp.du(x0) / u0 : NaN;

        api.renderTex(sliderVal, `x_0 = ${x0.toFixed(1)}`);
        api.setMathHtml(statusEq, `${dp.titleFr} | ${state.useAbs ? '$|u(x)|$ مُفعّل' : 'بدون $|\\cdot|$ (فخ!)'}`);

        const plane = c.createPlane(W, H, { originX: W / 2, originY: H / 2 + 24, scaleX: 74, scaleY: 42 });
        c.drawGrid(ctx, plane, { xMin: -4.2, xMax: 4.2, xStep: 1, yMin: -3.5, yMax: 4.2, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Plot branches cleanly avoiding singularities where u(x) = 0
        const plotSegs = dp.id === 'quad-neg'
          ? [
              { a: -3.8, b: -2.06, isNeg: false },
              { a: -1.94, b: 1.94, isNeg: true },
              { a: 2.06, b: 3.8, isNeg: false }
            ]
          : [
              { a: -3.8, b: 0.94, isNeg: true },
              { a: 1.06, b: 4.0, isNeg: false }
            ];

        plotSegs.forEach((seg) => {
          if (seg.isNeg && !state.useAbs) return;
          const col = seg.isNeg ? '#c084fc' : '#22d3ee';
          c.plotCurve(ctx, plane, (x) => Math.log(Math.abs(dp.u(x))), seg.a, seg.b, { color: col, lineWidth: 2.8 });
        });

        // Singular vertical asymptote markers
        const roots = dp.id === 'quad-neg' ? [-2, 2] : [1];
        roots.forEach((xr) => {
          c.drawLine(ctx, plane, xr, -3.4, xr, 4.0, { color: 'rgba(244,63,94,0.65)', lineWidth: 1.4, dash: [4, 4] });
        });

        if (defined && Number.isFinite(F0)) {
          c.drawPoint(ctx, plane, x0, F0, { fill: u0 < 0 ? '#c084fc' : '#22d3ee', radius: 6 });
          c.drawLabel(ctx, `$F(${x0.toFixed(1)}) = ${F0.toFixed(2)}$`, Math.min(W - 140, Math.max(16, plane.toPxX(x0) + 10)), Math.max(24, plane.toPxY(F0) - 10), { color: '#fde68a', font: 'bold 10.5px monospace' });
        } else {
          c.drawLabel(ctx, 'غير معرّف هنا ($u \\le 0$) !', W / 2, 44, { color: '#fda4af', font: 'bold 13px monospace', align: 'center' });
        }

        hostEl.querySelector('#m5Val_dx').textContent = x0.toFixed(2);
        api.renderTex(hostEl.querySelector('#m5Val_dux'), `${u0.toFixed(2)} \\;(${u0 >= 0 ? '\\ge 0' : '\\lt 0'})`);
        hostEl.querySelector('#m5Val_dF').textContent = defined ? F0.toFixed(3) : 'غير معرّف!';
        hostEl.querySelector('#m5Val_dFp').textContent = (defined && Number.isFinite(fp0)) ? fp0.toFixed(3) : '—';
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'ln-explore') {
        slider.min = 0.15; slider.max = 6.00; slider.step = 0.05; slider.value = state.xProbe.toFixed(2);
      } else if (modeId === 'limits') {
        const lp = LIMIT_PRESETS.find((x) => x.id === state.limId) || LIMIT_PRESETS[0];
        slider.min = lp.min; slider.max = lp.max; slider.step = lp.step; slider.value = state.limVal.toFixed(2);
      } else if (modeId === 'base-a') {
        slider.min = 0.20; slider.max = 10.0; slider.step = 0.05; slider.value = state.baseA.toFixed(2);
      } else {
        const dp = DERIV_PRESETS.find((x) => x.id === state.derivId) || DERIV_PRESETS[0];
        slider.min = dp.min; slider.max = dp.max; slider.step = dp.step; slider.value = state.derivX.toFixed(1);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-m5-mode]');
      if (mBtn) return setMode(mBtn.dataset.m5Mode);
      const cmpBtn = e.target.closest('[data-m5-cmp]');
      if (cmpBtn) {
        state.cmpMode = cmpBtn.dataset.m5Cmp;
        syncChrome();
        return drawFrame();
      }
      const limBtn = e.target.closest('[data-m5-lim]');
      if (limBtn) {
        state.limId = limBtn.dataset.m5Lim;
        const lp = LIMIT_PRESETS.find((x) => x.id === state.limId) || LIMIT_PRESETS[0];
        state.limVal = lp.def;
        return setMode('limits');
      }
      const baseBtn = e.target.closest('[data-m5-base]');
      if (baseBtn) {
        state.baseA = parseFloat(baseBtn.dataset.m5Base);
        slider.value = state.baseA.toFixed(2);
        syncChrome();
        return drawFrame();
      }
      const derivBtn = e.target.closest('[data-m5-deriv]');
      if (derivBtn) {
        state.derivId = derivBtn.dataset.m5Deriv;
        const dp = DERIV_PRESETS.find((x) => x.id === state.derivId) || DERIV_PRESETS[0];
        state.derivX = dp.def;
        return setMode('log-deriv');
      }
      const absBtn = e.target.closest('[data-m5-abs]');
      if (absBtn) {
        state.useAbs = !state.useAbs;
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
      state.cmpMode = 'tangent';
      state.xProbe = 2.0;
      state.limId = 'inf';
      state.limVal = 8.0;
      state.baseA = 0.5;
      state.derivId = 'quad-neg';
      state.derivX = -1.0;
      state.useAbs = true;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'ln-explore') state.xProbe = v;
      else if (state.mode === 'limits') state.limVal = v;
      else if (state.mode === 'base-a') { state.baseA = v; syncChrome(); }
      else state.derivX = v;
      drawFrame();
    });

    hostEl._m5SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('ln-explore');
  }

  global.EulerAcademy.registerSimulator('math-05', { mount });
})(window);
