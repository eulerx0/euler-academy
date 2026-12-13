/**
 * Euler Academy — Interactive 4-Mode Exponential Visual Laboratory for Math Lesson 07
 * (1. Inverse Symmetry C_exp vs C_ln wrt y=x & Tangent y=x+1,
 *  2. Standard Limits: e^x/x^n -> +inf, x^n e^x -> 0, (e^x-1)/x -> 1,
 *  3. Base-a Exponential a^x = e^(x ln a) & Monotonicity Flip around a = 1,
 *  4. Exam-style Function Study: Inflection Points, Oblique Asymptotes & Sigmoid Behavior)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'exp-explore', label: '1. التماثل $e^x \\leftrightarrow \\ln x$ والمماس', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'limits', label: '2. مختبر النهايات والتزايد المقارن', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'base-a', label: '3. الدالة الأسية للأساس $a$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'study-mixed', label: '4. دراسة المنحنيات الأسية والمقاربات', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const LIMIT_PRESETS = [
    {
      id: 'inf',
      btnText: '$\\lim_{x\\to+\\infty}\\frac{e^x}{x^n} = +\\infty$',
      min: 0.8,
      max: 10.0,
      step: 0.2,
      def: 4.5,
      sliderHtml: 'قيمة المتغير $x$ المتجه نحو $+\\infty$:',
      formulaHtml: '$\\lim_{x\\to+\\infty}\\frac{e^x}{x^n} = +\\infty \\quad (n \\in \\mathbb{N}^*)$',
      noteHtml: 'الأسية $e^x$ تهزم أي قوة $x^n$ مهما كبر $n$؛ وللجذر $\\sqrt{x}$ نبرر عبر $t = \\sqrt{x} \\implies \\frac{e^t}{t^2} \\to +\\infty$.'
    },
    {
      id: 'neg',
      btnText: '$\\lim_{x\\to-\\infty} x^n e^x = 0$',
      min: -7.0,
      max: 0.4,
      step: 0.1,
      def: -1.0,
      sliderHtml: 'قيمة المتغير $x$ المتجه نحو $-\\infty$:',
      formulaHtml: '$\\lim_{x\\to-\\infty} x^n\\,e^x = 0 \\quad (n \\in \\mathbb{N}^*)$',
      noteHtml: 'يبلغ $x e^x$ قيمته الدنيا $-\\frac{1}{e} \\approx -0.37$ عند $x=-1$ ثم يؤول مسرعاً إلى $0^-$ بجوار $-\\infty$ (انتبه: $x e^{-x} \\to -\\infty$!).'
    },
    {
      id: 'zero',
      btnText: '$\\lim_{x\\to 0}\\frac{e^x-1}{x} = 1$',
      min: -2.0,
      max: 2.0,
      step: 0.05,
      def: 0.8,
      sliderHtml: 'قيمة $x$ المقتربة من $0$:',
      formulaHtml: '$\\lim_{x\\to 0}\\frac{e^x - 1}{x} = \\exp\'(0) = 1$',
      noteHtml: 'يمثل $\\frac{e^x - e^0}{x - 0}$ ميل القاطع المار من $(0,1)$؛ عندما يؤول $x\\to 0$ يؤول إلى ميل المماس في $0$ وهو $1$.'
    }
  ];

  const BASE_PRESETS = [
    { id: 'b05', btnText: '$a = 0.5$ (تناقصية)', val: 0.5 },
    { id: 'b03', btnText: '$a = 1/3$ (تناقصية)', val: 0.33 },
    { id: 'b2', btnText: '$a = 2$ (تزايدية)', val: 2.0 },
    { id: 'be', btnText: '$a = e \\approx 2.72$', val: 2.72 },
    { id: 'b35', btnText: '$a = 3.5$ (نمو أسرع)', val: 3.5 }
  ];

  const STUDY_PRESETS = [
    {
      id: 'exam',
      btnText: '$f(x) = (x-2)e^x + x + 2$ (المسألة)',
      formulaFr: '$f(x) = (x-2)e^x + x + 2$',
      fn: (x) => (x - 2) * Math.exp(x) + x + 2,
      dfn: (x) => (x - 1) * Math.exp(x) + 1,
      asymp: (x) => x + 2,
      asympLbl: '$(D): y = x + 2$ (مقارب عند $-\\infty$)',
      noteHtml: 'نقطة انعطاف بمماس أفقي عند $O(0,0)$ مع مقارب مائل $y=x+2$ بجوار $-\\infty$ وفرع شلجمي اتجاهه $(Oy)$ بجوار $+\\infty$!'
    },
    {
      id: 'prod',
      btnText: '$f(x) = (x - 1)e^x$',
      formulaFr: '$f(x) = (x-1)e^x$',
      fn: (x) => (x - 1) * Math.exp(x),
      dfn: (x) => x * Math.exp(x),
      asymp: () => 0,
      asympLbl: '$y = 0$ (مقارب عند $-\\infty$)',
      noteHtml: 'مشتقتها $x e^x$ تعطينا قيمة دنيا $(0,-1)$، ونقطة انعطاف عند $(-1, -2/e \\approx -0.74)$ ومقارب أفقي $y=0$ بجوار $-\\infty$.'
    },
    {
      id: 'sig',
      btnText: '$f(x) = \\frac{4 e^x}{e^x + 1}$ (منحنى لوجستي)',
      formulaFr: '$f(x) = \\frac{4e^x}{e^x + 1}$',
      fn: (x) => (4 * Math.exp(x)) / (Math.exp(x) + 1),
      dfn: (x) => (4 * Math.exp(x)) / Math.pow(Math.exp(x) + 1, 2),
      asymp: () => 4,
      asympLbl: '$y = 4\\;(+\\infty)$ و $y = 0\\;(-\\infty)$',
      noteHtml: 'محصورة بين المقاربين الأفقيين $y=0$ (بجوار $-\\infty$) و $y=4$ (بجوار $+\\infty$) مع مركز تماثل ونقطة انعطاف عند $(0, 2)$!'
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
      mode: 'exp-explore',
      cmpMode: 'sym', // 'sym' | 'tangent'
      xProbe: 0.7,
      limId: 'inf',
      limVal: 4.5,
      baseA: 2.0,
      studyId: 'exam',
      studyX: 1.0,
      playing: false,
      lastTs: 0,
      rafId: null
    };

    hostEl.innerHTML = `
      <div class="glass rounded-3xl p-4 sm:p-8 border border-amber-500/30">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
          <div>
            <div class="flex items-center gap-2 mb-1.5">
              <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                المختبر البصري للدوال الأسية • الرياضيات الدرس 07
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur d'Exponentielle, Limites & Base a (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي التماثل العكسي $e^x \\leftrightarrow \\ln x$، النهايات الثلاث الأساسية، والأسية للأساس $a$
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-m7-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="m7SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="m7Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="m7Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="m7PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="m7ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="m7StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">$\exp(0.70) = 2.01 \;\mid\; \ln(2.01) = 0.70$</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="m7SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="m7SliderVal" class="font-mono text-amber-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="m7Slider" min="-1.5" max="1.6" step="0.05" value="0.7" class="w-full accent-amber-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="m7MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="m7Banner"></div>
            <div id="m7RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#m7Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#m7SubBar');
    const legend = hostEl.querySelector('#m7Legend');
    const playBtn = hostEl.querySelector('#m7PlayBtn');
    const resetBtn = hostEl.querySelector('#m7ResetBtn');
    const statusEq = hostEl.querySelector('#m7StatusEq');
    const slider = hostEl.querySelector('#m7Slider');
    const sliderLabel = hostEl.querySelector('#m7SliderLabel');
    const sliderVal = hostEl.querySelector('#m7SliderVal');
    const metricsGrid = hostEl.querySelector('#m7MetricsGrid');
    const banner = hostEl.querySelector('#m7Banner');
    const ruleBox = hostEl.querySelector('#m7RuleBox');

    function stopAnim() {
      if (state.rafId) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.playing = false;
      playBtn.textContent = '▶ تشغيل المحاكاة';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition';
    }

    function stepAnim(ts) {
      if (!state.playing || !canvas.isConnected) {
        stopAnim();
        return;
      }
      const dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (state.mode === 'exp-explore') {
        state.xProbe += dt * 0.9;
        if (state.xProbe > 1.6) state.xProbe = -1.5;
        slider.value = state.xProbe.toFixed(2);
      } else if (state.mode === 'limits') {
        const lp = LIMIT_PRESETS.find((x) => x.id === state.limId) || LIMIT_PRESETS[0];
        if (lp.id === 'neg') {
          state.limVal -= dt * 1.8;
          if (state.limVal < lp.min) state.limVal = lp.max;
        } else if (lp.id === 'inf') {
          state.limVal += dt * 2.4;
          if (state.limVal > lp.max) state.limVal = lp.min;
        } else {
          state.limVal -= dt * 1.1;
          if (state.limVal < lp.min) state.limVal = lp.max;
        }
        slider.value = state.limVal.toFixed(2);
      } else if (state.mode === 'base-a') {
        state.baseA += dt * 1.1;
        if (state.baseA > 4.0) state.baseA = 0.25;
        slider.value = state.baseA.toFixed(2);
      } else {
        state.studyX += dt * 1.3;
        if (state.studyX > 2.3) state.studyX = -2.8;
        slider.value = state.studyX.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-m7-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'exp-explore') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الوضع الهندسي:</span>
          <button type="button" data-m7-cmp="sym" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.cmpMode === 'sym' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">التماثل $e^x \\leftrightarrow \\ln x$ حول $y=x$</button>
          <button type="button" data-m7-cmp="tangent" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.cmpMode === 'tangent' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">المماس $y=x+1$ والتحدب ($e^x \\ge x+1$)</button>
        `;
        legend.innerHTML = state.cmpMode === 'sym'
          ? '<span>النقطة $M(a, e^a)$ على $C_{\\exp}$ تتماثل مع $M\'(e^a, a)$ على $C_{\\ln}$ بالنسبة لـ $y=x$</span><span class="text-amber-300" dir="ltr">$\\exp(\\mathbb{R}) = ]0, +\\infty[$</span>'
          : '<span>منحنى $y = e^x$ يقع دائماً فوق مماسه $(T): y = x + 1$ في $(0,1)$</span><span class="text-emerald-300" dir="ltr">$e^x - (x+1) \\ge 0$</span>';
        sliderLabel.innerHTML = 'قيمة الأفصول $a$:';
        metricsGrid.innerHTML = [
          metricCard('القيمة $e^a$ (دائمة $\\gt 0$):', 'm7Val_exp', '2.01', 'text-amber-300'),
          metricCard('النظير $\\ln(e^a)$:', 'm7Val_lnexp', '0.70', 'text-cyan-300'),
          metricCard('قيمة المماس $a + 1$:', 'm7Val_tan', '1.70', 'text-emerald-300'),
          metricCard('فارق التحدب $e^a - a - 1$:', 'm7Val_gap', '0.31', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>🧭</span> <span>بما أن $\\exp$ هي الدالة العكسية لـ $\\ln$، ينقلب المحوران تماماً عند عكس $x \\leftrightarrow y$ حول المنصف الأول!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>ملاحظات الوطني الهامة (2BAC PC):</b><br/>
          تقع الدالة الأسية في نصف المستوى الموجب $y \\gt 0$ ومماسها عند $(0,1)$ هو $y = x+1$؛ لذا $e^x \\ge x + 1$ لكل $x \\in \\mathbb{R}$!
        `;
      } else if (state.mode === 'limits') {
        const lp = LIMIT_PRESETS.find((x) => x.id === state.limId) || LIMIT_PRESETS[0];
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">النهاية الاعتيادية:</span>
          ${LIMIT_PRESETS.map((l) => `
            <button type="button" data-m7-lim="${l.id}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${l.id === state.limId ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">${l.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `<span>تحقق عملي بالرسم من هيمنة الأسية أو ميل القاطع في $0$</span><span class="text-emerald-300" dir="ltr">${lp.formulaHtml}</span>`;
        sliderLabel.innerHTML = lp.sliderHtml;
        metricsGrid.innerHTML = [
          metricCard('قيمة المتغير $x$:', 'm7Val_lx', state.limVal.toFixed(2), 'text-amber-300'),
          metricCard('قيمة المقدار الرئيسي:', 'm7Val_lv1', '20.0', 'text-emerald-300'),
          metricCard('قيمة المقارنة ($n=2$):', 'm7Val_lv2', '4.44', 'text-cyan-300'),
          metricCard('النتيجة عند النهاية:', 'm7Val_lres', '$+\\infty$', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🚀</span> <span>${lp.noteHtml}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>فخ الإشارة الحرجة عند $-\\infty$:</b><br/>
          $\\lim_{x\\to-\\infty} x e^x = 0$ لكن $\\lim_{x\\to-\\infty} x e^{-x} = (-\\infty)(+\\infty) = -\\infty$! انتبه لإشارة الأُس قبل تطبيق التزايد المقارن!
        `;
      } else if (state.mode === 'base-a') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">قيمة الأساس $a \\gt 0$:</span>
          ${BASE_PRESETS.map((b) => `
            <button type="button" data-m7-base="${b.val}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${Math.abs(state.baseA - b.val) < 0.05 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">${b.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>الدالة $f(x) = a^x = e^{x\\ln a}$ تمر دائماً من $(0,1)$ وتنقلب رتابتها حول $a = 1$</span>
          <span class="text-cyan-300" dir="ltr">$(a^x)' = (\\ln a)\\cdot a^x$</span>
        `;
        sliderLabel.innerHTML = 'قيمة الأساس $a \\gt 0$:';
        metricsGrid.innerHTML = [
          metricCard('الأساس $a$:', 'm7Val_ba', state.baseA.toFixed(2), 'text-amber-300'),
          metricCard('ميل المماس $\\ln a$ في $0$:', 'm7Val_blna', '0.69', 'text-cyan-300'),
          metricCard('طبيعة الرتابة:', 'm7Val_bmon', 'تزايدية قطعا', 'text-emerald-300'),
          metricCard('القيمة عند $x = 2$ ($a^2$):', 'm7Val_ba2', '4.00', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>🔄</span> <span>عندما يجتاز $a$ العتبة $1$، تتغير إشارة $\\ln a$ من السالب إلى الموجب فينقلب منحنى $a^x$ تماماً من تناقصي إلى تزايدي!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلات والمتراجحات في الأساس $a$:</b><br/>
          إذا كان $0 \\lt a \\lt 1$: <b>$a^u \\lt a^v \\iff u \\gt v$</b> (تنعكس المتراجحة!)؛ وإذا كان $a \\gt 1$: $a^u \\lt a^v \\iff u \\lt v$.
        `;
      } else {
        const sp = STUDY_PRESETS.find((x) => x.id === state.studyId) || STUDY_PRESETS[0];
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">دالة امتحان وطنية:</span>
          ${STUDY_PRESETS.map((s) => `
            <button type="button" data-m7-study="${s.id}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${s.id === state.studyId ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">${s.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `<span>استكشاف المماس اللحظي والمقاربات ونقطة الانعطاف</span><span class="text-purple-300" dir="ltr">${sp.formulaFr}</span>`;
        sliderLabel.innerHTML = 'الأفصول المختبر $x$:';
        metricsGrid.innerHTML = [
          metricCard('الأفصول $x$:', 'm7Val_sx', state.studyX.toFixed(2), 'text-amber-300'),
          metricCard('الصورة $f(x)$:', 'm7Val_sf', '0.28', 'text-cyan-300'),
          metricCard('ميل المماس $f\'(x)$:', 'm7Val_sdf', '1.00', 'text-emerald-300'),
          metricCard('المقارب عند $x$:', 'm7Val_sas', '3.00', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>📐</span> <span>${sp.noteHtml}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>منهجية المسألة الكاملة (2BAC PC):</b><br/>
          احسب المشتقة بتطبيق $(u\\cdot e^v)' = u'e^v + u\\,v' e^v = (u'+u v')e^v$، وأظهر علامة $e^x \\gt 0$ لتبرير جدول الإشارة!
        `;
      }

      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);

      if (state.mode === 'exp-explore') {
        const a = state.xProbe;
        const ea = Math.exp(a);
        const tanY = a + 1;
        const gap = ea - tanY;

        api.renderTex(sliderVal, `a = ${a.toFixed(2)}`);
        api.renderTex(statusEq, `e^{${a.toFixed(2)}} = ${ea.toFixed(2)} \\;\\mid\\; y_T(${a.toFixed(2)}) = ${tanY.toFixed(2)}`);

        const plane = c.createPlane(W, H, { originX: 255, originY: 268, scaleX: 68, scaleY: 46 });
        c.drawGrid(ctx, plane, { xMin: -3, xMax: 6, xStep: 1, yMin: -2.2, yMax: 5.5, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Curve y = exp(x)
        c.plotCurve(ctx, plane, (x) => Math.exp(x), -3.2, 1.72, { color: '#fbbf24', lineWidth: 3 });
        c.drawLabel(ctx, '$y = e^x$', plane.toPxX(1.32), 28, { color: '#fde68a', font: 'bold 11px monospace' });

        if (state.cmpMode === 'sym') {
          c.plotCurve(ctx, plane, (x) => x, -2.1, 5.2, { color: '#c084fc', lineWidth: 1.8, dash: [5, 4] });
          c.plotCurve(ctx, plane, (x) => Math.log(x), 0.12, 5.8, { color: '#22d3ee', lineWidth: 2.6 });
          c.drawLabel(ctx, '$y = x$', plane.toPxX(3.8), plane.toPxY(4.2), { color: '#d8b4fe', font: 'bold 10px monospace' });
          c.drawLabel(ctx, '$y = \\ln(x)$', plane.toPxX(4.4), plane.toPxY(1.9), { color: '#67e8f9', font: 'bold 10.5px monospace' });

          c.drawLine(ctx, plane, a, ea, ea, a, { color: 'rgba(148,163,184,0.55)', dash: [3, 3] });
          c.drawPoint(ctx, plane, a, ea, { fill: '#fbbf24', radius: 6 });
          c.drawPoint(ctx, plane, ea, a, { fill: '#22d3ee', radius: 6 });
        } else {
          c.plotCurve(ctx, plane, (x) => x + 1, -2.8, 3.8, { color: '#34d399', lineWidth: 2, dash: [4, 3] });
          c.drawLabel(ctx, '$(T): y = x + 1$', plane.toPxX(2.4), plane.toPxY(3.75), { color: '#6ee7b7', font: 'bold 10px monospace' });
          c.drawLine(ctx, plane, a, tanY, a, ea, { color: '#a855f7', lineWidth: 3 });
          c.drawPoint(ctx, plane, a, ea, { fill: '#fbbf24', radius: 6 });
          c.drawPoint(ctx, plane, a, tanY, { fill: '#34d399', radius: 5 });
        }

        c.drawLabel(ctx, '$x$', W - 18, plane.originY - 8, { color: '#94a3b8', font: 'bold 11px monospace' });
        c.drawLabel(ctx, '$y$', plane.originX + 8, 18, { color: '#cbd5e1', font: 'bold 11px monospace' });

        hostEl.querySelector('#m7Val_exp').textContent = ea.toFixed(2);
        hostEl.querySelector('#m7Val_lnexp').textContent = a.toFixed(2);
        hostEl.querySelector('#m7Val_tan').textContent = tanY.toFixed(2);
        hostEl.querySelector('#m7Val_gap').textContent = gap.toFixed(2);
      } else if (state.mode === 'limits') {
        const x = state.limVal;
        if (state.limId === 'inf') {
          const v1 = Math.exp(x) / x;
          const v2 = Math.exp(x) / (x * x);
          api.renderTex(sliderVal, `x = ${x.toFixed(2)} \\to +\\infty`);
          api.renderTex(statusEq, `\\frac{e^x}{x} = ${v1.toFixed(1)} \\;\\mid\\; \\frac{e^x}{x^2} = ${v2.toFixed(1)}`);

          const plane = c.createPlane(W, H, { originX: 68, originY: 332, scaleX: 54, scaleY: 8.5 });
          c.drawGrid(ctx, plane, { xMin: 0, xMax: 10.5, xStep: 1, yMin: 0, yMax: 42, yStep: 5 });
          c.drawAxes(ctx, plane);

          c.plotCurve(ctx, plane, (t) => Math.exp(t) / t, 0.5, 6.2, { color: '#34d399', lineWidth: 3 });
          c.plotCurve(ctx, plane, (t) => Math.exp(t) / (t * t), 0.7, 7.2, { color: '#22d3ee', lineWidth: 2.4, dash: [5, 3] });
          c.drawLabel(ctx, '$\\frac{e^x}{x}$', plane.toPxX(4.8), 32, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
          c.drawLabel(ctx, '$\\frac{e^x}{x^2}$', plane.toPxX(6.4), 76, { color: '#67e8f9', font: 'bold 10px monospace' });

          if (v1 <= 41) {
            c.drawProjections(ctx, plane, x, v1, { color: '#fbbf24', dash: [3, 3] });
            c.drawPoint(ctx, plane, x, v1, { fill: '#fbbf24', radius: 6 });
          }

          hostEl.querySelector('#m7Val_lx').textContent = x.toFixed(2);
          hostEl.querySelector('#m7Val_lv1').textContent = v1 > 999 ? v1.toExponential(2) : v1.toFixed(2);
          hostEl.querySelector('#m7Val_lv2').textContent = v2 > 999 ? v2.toExponential(2) : v2.toFixed(2);
          api.renderTex(hostEl.querySelector('#m7Val_lres'), '+\\infty');
        } else if (state.limId === 'neg') {
          const v1 = x * Math.exp(x);
          const v2 = x * x * Math.exp(x);
          api.renderTex(sliderVal, `x = ${x.toFixed(2)} \\to -\\infty`);
          api.renderTex(statusEq, `x e^x = ${v1.toFixed(4)} \\;\\mid\\; x^2 e^x = ${v2.toFixed(4)}`);

          const plane = c.createPlane(W, H, { originX: 590, originY: 165, scaleX: 72, scaleY: 160 });
          c.drawGrid(ctx, plane, { xMin: -7.5, xMax: 1, xStep: 1, yMin: -0.9, yMax: 0.9, yStep: 0.25 });
          c.drawAxes(ctx, plane);

          c.plotCurve(ctx, plane, (t) => t * Math.exp(t), -7.4, 0.45, { color: '#34d399', lineWidth: 3 });
          c.plotCurve(ctx, plane, (t) => t * t * Math.exp(t), -7.4, 0.55, { color: '#22d3ee', lineWidth: 2.4, dash: [5, 3] });
          c.drawPoint(ctx, plane, -1, -Math.exp(-1), { fill: '#fbbf24', radius: 4.5 });
          c.drawLabel(ctx, '$\\min\\,(-1, -\\frac{1}{e})$', plane.toPxX(-1), plane.toPxY(-Math.exp(-1)) + 22, { color: '#fde68a', font: 'bold 9.5px monospace', align: 'center' });
          c.drawProjections(ctx, plane, x, v1, { color: '#34d399', dash: [3, 3] });
          c.drawPoint(ctx, plane, x, v1, { fill: '#34d399', radius: 6 });

          hostEl.querySelector('#m7Val_lx').textContent = x.toFixed(2);
          hostEl.querySelector('#m7Val_lv1').textContent = v1.toFixed(4);
          hostEl.querySelector('#m7Val_lv2').textContent = v2.toFixed(4);
          hostEl.querySelector('#m7Val_lres').textContent = '0';
        } else {
          const qx = Math.abs(x) < 1e-4 ? 1.0 : (Math.exp(x) - 1) / x;
          api.renderTex(sliderVal, `x = ${x.toFixed(2)} \\to 0`);
          api.renderTex(statusEq, `\\frac{e^x - 1}{x} = ${qx.toFixed(4)}`);

          const plane = c.createPlane(W, H, { originX: 340, originY: 326, scaleX: 115, scaleY: 74 });
          c.drawGrid(ctx, plane, { xMin: -2.4, xMax: 2.4, xStep: 0.5, yMin: -0.2, yMax: 4.0, yStep: 0.5 });
          c.drawAxes(ctx, plane);

          c.plotCurve(ctx, plane, (t) => (Math.abs(t) < 1e-3 ? 1.0 : (Math.exp(t) - 1) / t), -2.2, 2.2, { color: '#34d399', lineWidth: 3 });
          c.drawPoint(ctx, plane, 0, 1.0, { fill: '#050811', stroke: '#fbbf24', radius: 5.5 });
          c.drawLabel(ctx, 'النهاية $= 1$', plane.toPxX(0.15), plane.toPxY(1.0) - 8, { color: '#fde68a', font: 'bold 10.5px monospace' });
          c.drawProjections(ctx, plane, x, qx, { color: '#22d3ee', dash: [3, 3] });
          c.drawPoint(ctx, plane, x, qx, { fill: '#22d3ee', radius: 6 });

          hostEl.querySelector('#m7Val_lx').textContent = x.toFixed(2);
          hostEl.querySelector('#m7Val_lv1').textContent = qx.toFixed(4);
          hostEl.querySelector('#m7Val_lv2').textContent = Math.exp(x).toFixed(3);
          hostEl.querySelector('#m7Val_lres').textContent = '1';
        }
      } else if (state.mode === 'base-a') {
        const a = Math.max(0.1, state.baseA);
        const lna = Math.log(a);
        const mono = Math.abs(a - 1) < 0.04 ? 'ثابتة ($1^x=1$)' : a > 1 ? 'تزايدية قطعاً' : 'تناقصية قطعاً';

        api.renderTex(sliderVal, `a = ${a.toFixed(2)} \\;\\mid\\; \\ln(a) = ${lna.toFixed(3)}`);
        api.renderTex(statusEq, `f(x) = ${a.toFixed(2)}^x \\;\\mid\\; f'(0) = ${lna.toFixed(3)}`);

        const plane = c.createPlane(W, H, { originX: 340, originY: 325, scaleX: 72, scaleY: 48 });
        c.drawGrid(ctx, plane, { xMin: -4, xMax: 4, xStep: 1, yMin: -0.5, yMax: 6.5, yStep: 1 });
        c.drawAxes(ctx, plane);

        c.drawLine(ctx, plane, -4, 1, 4, 1, { color: 'rgba(148,163,184,0.35)', dash: [4, 3] });
        c.plotCurve(ctx, plane, (x) => Math.pow(a, x), -4.0, 4.0, { color: a >= 1 ? '#22d3ee' : '#f43f5e', lineWidth: 3 });
        c.plotCurve(ctx, plane, (x) => 1 + lna * x, -3.5, 3.5, { color: '#fbbf24', lineWidth: 1.8, dash: [4, 3] });
        c.drawPoint(ctx, plane, 0, 1, { fill: '#fbbf24', radius: 5.5 });
        c.drawLabel(ctx, '$(0, 1)$ مشتركة', plane.toPxX(0.15), plane.toPxY(1) + 16, { color: '#fde68a', font: 'bold 10px monospace' });
        c.drawLabel(ctx, `$y = ${a.toFixed(2)}^x$`, plane.toPxX(a >= 1 ? 1.15 : -2.6), 44, { color: a >= 1 ? '#67e8f9' : '#fda4af', font: 'bold 11px monospace' });

        hostEl.querySelector('#m7Val_ba').textContent = a.toFixed(2);
        hostEl.querySelector('#m7Val_blna').textContent = lna.toFixed(3);
        api.setMathHtml(hostEl.querySelector('#m7Val_bmon'), mono);
        hostEl.querySelector('#m7Val_ba2').textContent = (a * a).toFixed(2);
      } else {
        const sp = STUDY_PRESETS.find((s) => s.id === state.studyId) || STUDY_PRESETS[0];
        const x = state.studyX;
        const y = sp.fn(x);
        const dy = sp.dfn(x);
        const ya = sp.asymp(x);

        api.renderTex(sliderVal, `x = ${x.toFixed(2)} \\;\\mid\\; f(x) = ${y.toFixed(2)}`);
        api.renderTex(statusEq, `f(${x.toFixed(2)}) = ${y.toFixed(2)} \\;\\mid\\; f'(${x.toFixed(2)}) = ${dy.toFixed(2)}`);

        const plane = c.createPlane(W, H, { originX: 315, originY: 238, scaleX: 66, scaleY: 36 });
        c.drawGrid(ctx, plane, { xMin: -4.2, xMax: 4.5, xStep: 1, yMin: -3.5, yMax: 6.0, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Asymptote
        c.plotCurve(ctx, plane, sp.asymp, -4.2, 4.4, { color: '#c084fc', lineWidth: 1.8, dash: [5, 4] });
        if (sp.id === 'sig') c.drawLine(ctx, plane, -4.2, 0, 4.4, 0, { color: '#c084fc', lineWidth: 1.5, dash: [5, 4] });
        c.drawLabel(ctx, sp.asympLbl, 84, 34, { color: '#d8b4fe', font: 'bold 10px monospace' });

        // Curve & tangent at x
        c.plotCurve(ctx, plane, sp.fn, -4.2, 2.5, { color: '#22d3ee', lineWidth: 3 });
        c.plotCurve(ctx, plane, (t) => y + dy * (t - x), x - 1.1, x + 1.1, { color: '#34d399', lineWidth: 2, dash: [4, 2] });
        c.drawProjections(ctx, plane, x, y, { color: '#fbbf24', dash: [3, 3] });
        c.drawPoint(ctx, plane, x, y, { fill: '#fbbf24', radius: 6 });

        hostEl.querySelector('#m7Val_sx').textContent = x.toFixed(2);
        hostEl.querySelector('#m7Val_sf').textContent = y.toFixed(2);
        hostEl.querySelector('#m7Val_sdf').textContent = dy.toFixed(2);
        hostEl.querySelector('#m7Val_sas').textContent = ya.toFixed(2);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'exp-explore') {
        slider.min = -1.5; slider.max = 1.6; slider.step = 0.05; slider.value = state.xProbe.toFixed(2);
      } else if (modeId === 'limits') {
        const lp = LIMIT_PRESETS.find((l) => l.id === state.limId) || LIMIT_PRESETS[0];
        slider.min = lp.min; slider.max = lp.max; slider.step = lp.step; slider.value = state.limVal.toFixed(2);
      } else if (modeId === 'base-a') {
        slider.min = 0.2; slider.max = 4.0; slider.step = 0.05; slider.value = state.baseA.toFixed(2);
      } else {
        slider.min = -2.8; slider.max = 2.3; slider.step = 0.05; slider.value = state.studyX.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-m7-mode]');
      if (mBtn) return setMode(mBtn.dataset.m7Mode);
      const cBtn = e.target.closest('[data-m7-cmp]');
      if (cBtn) {
        state.cmpMode = cBtn.dataset.m7Cmp;
        syncChrome();
        return drawFrame();
      }
      const lBtn = e.target.closest('[data-m7-lim]');
      if (lBtn) {
        state.limId = lBtn.dataset.m7Lim;
        const lp = LIMIT_PRESETS.find((x) => x.id === state.limId) || LIMIT_PRESETS[0];
        state.limVal = lp.def;
        setMode('limits');
        return;
      }
      const bBtn = e.target.closest('[data-m7-base]');
      if (bBtn) {
        state.baseA = parseFloat(bBtn.dataset.m7Base);
        slider.value = state.baseA.toFixed(2);
        syncChrome();
        return drawFrame();
      }
      const sBtn = e.target.closest('[data-m7-study]');
      if (sBtn) {
        state.studyId = sBtn.dataset.m7Study;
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
      state.cmpMode = 'sym';
      state.xProbe = 0.7;
      state.limId = 'inf';
      state.limVal = 4.5;
      state.baseA = 2.0;
      state.studyId = 'exam';
      state.studyX = 1.0;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'exp-explore') state.xProbe = v;
      else if (state.mode === 'limits') state.limVal = v;
      else if (state.mode === 'base-a') state.baseA = v;
      else state.studyX = v;
      drawFrame();
    });

    hostEl._m7SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('exp-explore');
  }

  global.EulerAcademy.registerSimulator('math-07', { mount });
})(window);
