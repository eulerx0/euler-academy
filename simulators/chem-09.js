/**
 * Euler Academy — Interactive 4-Mode Esterification & Hydrolysis Laboratory (Chemistry Lesson 09)
 * (1. Reaction Kinetics x(t), Volumetric Rate v(t) & Catalyst/Temperature vs Same Yield r,
 *  2. Yield Optimization (K = 4.0): Excess Reactant vs Product Removal (H2O Mandatory in Qr),
 *  3. Alcohol Class Effect (1°, 2°, 3°) & Bidirectional Convergence (Esterification <-> Hydrolysis),
 *  4. 4-Species Mixture Spontaneous Evolution Criterion (Qr,i vs K) & Ester Splitting Rules)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'kinetics', label: '1. الحركية والسرعة $v(t)$', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'yield-shift', label: '2. إزاحة التوازن والمردود $r$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'alcohol-class', label: '3. صنف الكحول والحلمأة', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'qri-mixture', label: '4. تطور خليط الأربعة $Q_{r,i}$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  function solveEsterEq(n1, n2, n3, n4, K) {
    // Solve (n3 + x)(n4 + x) / ((n1 - x)(n2 - x)) = K
    // For x in (-min(n3,n4), min(n1,n2)): monotone increasing function f(x)
    let lo = -Math.min(n3, n4) + 1e-6;
    let hi = Math.min(n1, n2) - 1e-6;
    for (let it = 0; it < 60; it++) {
      const mid = 0.5 * (lo + hi);
      const val = ((n3 + mid) * (n4 + mid)) / ((n1 - mid) * (n2 - mid));
      if (val < K) lo = mid;
      else hi = mid;
    }
    return 0.5 * (lo + hi);
  }

  function mount(hostEl, api) {
    const state = {
      mode: 'kinetics',
      condKey: 'cat', // 'std' | 'heat' | 'cat'
      timeMin: 18, // 0..90 min
      shiftKind: 'alcohol', // 'alcohol' | 'water'
      n2Alcohol: 0.50, // 0.25..2.50 mol (n1=0.50 fixed)
      waterFrac: 0.0, // fraction of H2O removed [0..0.9]
      clsKey: '1', // '1' | '2' | '3'
      dirKey: 'est', // 'est' | 'hyd'
      clsTime: 25,
      qriProd0: 0.15, // initial moles ester = water in [0..1.00] alongside 0.50 acid & 0.50 alcohol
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
                مختبر تفاعلات الأسترة والحلمأة • الكيمياء الدرس 09
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Estérification, Hydrolyse, Équilibre K & Rendement (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي الحركية والسرعة الحجمية $v(t)$، إزاحة التوازن ($r = \\frac{x_{\\text{éq}}}{x_{\\max}}$)، صنف الكحول، ومنحى التطور $Q_{r,i}$
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-c9-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="c9SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="c9Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="c9Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="c9PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="c9ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="c9StatusEq" class="text-xs font-bold text-emerald-300" dir="ltr"></span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="c9SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="c9SliderVal" class="text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="c9Slider" min="0" max="90" step="1" value="18" class="w-full accent-emerald-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="c9MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="c9Banner"></div>
            <div id="c9RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#c9Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#c9SubBar');
    const legend = hostEl.querySelector('#c9Legend');
    const playBtn = hostEl.querySelector('#c9PlayBtn');
    const resetBtn = hostEl.querySelector('#c9ResetBtn');
    const statusEq = hostEl.querySelector('#c9StatusEq');
    const slider = hostEl.querySelector('#c9Slider');
    const sliderLabel = hostEl.querySelector('#c9SliderLabel');
    const sliderVal = hostEl.querySelector('#c9SliderVal');
    const metricsGrid = hostEl.querySelector('#c9MetricsGrid');
    const banner = hostEl.querySelector('#c9Banner');
    const ruleBox = hostEl.querySelector('#c9RuleBox');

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

      if (state.mode === 'kinetics') {
        state.timeMin += dt * 18;
        if (state.timeMin > 90) state.timeMin = 0;
        slider.value = Math.round(state.timeMin);
      } else if (state.mode === 'yield-shift') {
        if (state.shiftKind === 'alcohol') {
          state.n2Alcohol += dt * 0.45;
          if (state.n2Alcohol > 2.5) state.n2Alcohol = 0.25;
          slider.value = state.n2Alcohol.toFixed(2);
        } else {
          state.waterFrac += dt * 0.25;
          if (state.waterFrac > 0.90) state.waterFrac = 0;
          slider.value = state.waterFrac.toFixed(2);
        }
      } else if (state.mode === 'alcohol-class') {
        state.clsTime += dt * 18;
        if (state.clsTime > 90) state.clsTime = 0;
        slider.value = Math.round(state.clsTime);
      } else {
        state.qriProd0 += dt * 0.28;
        if (state.qriProd0 > 1.0) state.qriProd0 = 0;
        slider.value = state.qriProd0.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-c9-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'kinetics') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">شروط التجربة ($n_0 = 0.50\\,\\mathrm{mol}$):</span>
          <button type="button" data-c9-cond="std" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.condKey === 'std' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">عادي $25^\\circ\\mathrm{C}$ (بطيء جداً)</button>
          <button type="button" data-c9-cond="heat" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.condKey === 'heat' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تسخين $80^\\circ\\mathrm{C}$</button>
          <button type="button" data-c9-cond="cat" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.condKey === 'cat' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">حفاز $\\mathrm{H_3O^+}$ + تسخين</button>
        `;
        legend.innerHTML = `
          <span>تطور كمية الإستر $x(t)$ والحمض المتبقي <bdi class="math-inline" dir="ltr">$n_0 - x(t)$</bdi> مع المماس عند $t$ (حجم الخليط $V = 60.0\\,\\mathrm{mL}$)</span>
          <span class="text-emerald-300 font-semibold" dir="ltr">$t \\in [0,\\; 90\\,\\mathrm{min}]$</span>
        `;
        sliderLabel.innerHTML = 'اللحظة الزمنية $t$ (دقيقة):';
        metricsGrid.innerHTML = [
          metricCard('تقدم التفاعل $x(t)$:', 'c9Val_x', '$0.289\\,\\mathrm{mol}$', 'text-cyan-300'),
          metricCard('الحمض المتبقي <bdi class="math-inline" dir="ltr">$n_0 - x(t)$</bdi>:', 'c9Val_nrem', '$0.211\\,\\mathrm{mol}$', 'text-rose-300'),
          metricCard('السرعة الحجمية $v(t)$:', 'c9Val_rate', '$0.111\\,\\mathrm{mol/(L\\cdot min)}$', 'text-amber-300'),
          metricCard('المردود النهائي الثابت $r$:', 'c9Val_y', '$66.7\\%$', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>⚡</span> <span>لاحظ أن التسخين والحفاز يسرّعان التفاعل ($v(t)$ ترتفع!)، لكن الخط المقارب $x_{\\text{éq}} = 0.333\\,\\mathrm{mol}$ ($r=66.7\\%$) يبقى <b>ثابتاً لا يتغيّر</b>!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>السرعة الحجمية والتوازن اللاحراري:</b><br/>
          <bdi class="math-inline" dir="ltr">$v(t) = \\frac{1}{V}\\frac{dx}{dt}$</bdi> (ميل المماس مقسوماً على الحجم $V$). التفاعل لاحراري ($\\Delta H \\approx 0$) لذا الحرارة لا تزيح التوازن!
        `;
      } else if (state.mode === 'yield-shift') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">استراتيجية رفع المردود $r$:</span>
          <button type="button" data-c9-shift="alcohol" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.shiftKind === 'alcohol' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">1. وفرة الكحول <bdi class="math-inline" dir="ltr">$n_2 \\gg n_1$</bdi></button>
          <button type="button" data-c9-shift="water" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.shiftKind === 'water' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">2. حجز/إزالة الماء $\\mathrm{H_2O}$</button>
        `;
        legend.innerHTML = state.shiftKind === 'alcohol'
          ? `<span>تثبيت الحمض عند <bdi class="math-inline" dir="ltr">$n_1 = 0.50\\,\\mathrm{mol}$</bdi> مع كحول أولي ($K=4.0$) وتغيير كمية الكحول البدئية $n_2$</span><span class="text-cyan-300 font-semibold" dir="ltr">$x_{\\max} = \\min(0.50,\\; n_2)$</span>`
          : `<span>حجز جزء من الماء المتكوّن في خليط متساوي المولات (<bdi class="math-inline" dir="ltr">$0.50,\\; 0.50\\,\\mathrm{mol}$</bdi>) لخفض <bdi class="math-inline" dir="ltr">$Q_r \\lt K$</bdi></span><span class="text-emerald-300 font-semibold">حجز $\\mathrm{H_2O}$</span>`;
        sliderLabel.innerHTML = state.shiftKind === 'alcohol' ? 'كمية الكحول البدئية $n_2$ ($\\mathrm{mol}$):' : 'نسبة الماء المحجوز المزال:';
        metricsGrid.innerHTML = [
          metricCard('المتفاعل المحد <bdi class="math-inline" dir="ltr">$x_{\\max}$</bdi>:', 'c9Val_xmax', '$0.500\\,\\mathrm{mol}$', 'text-amber-300'),
          metricCard('التقدم النهائي <bdi class="math-inline" dir="ltr">$x_{\\text{éq}}$</bdi>:', 'c9Val_xeq', '$0.333\\,\\mathrm{mol}$', 'text-cyan-300'),
          metricCard('المردود الحقيقي <bdi class="math-inline" dir="ltr">$r = \\frac{x_{\\text{éq}}}{x_{\\max}}$</bdi>:', 'c9Val_rmax', '$66.7\\%$', 'text-emerald-300'),
          metricCard('ثابتة التوازن $K$:', 'c9Val_kcheck', '$4.00$ (ثابت)', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>🧪</span> <span>لا تنسَ: المردود يُحسب نسبةً إلى <b>المتفاعل المحد</b> $x_{\\max} = \\min(n_1, n_2)$؛ ويدخل الماء $\\mathrm{H_2O}$ في البسط دائماً!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>قانون فعل الكتلة عند التوازن:</b><br/>
          <bdi class="math-inline" dir="ltr">$K = \\frac{n_{\\mathrm{ester, éq}}\\cdot n_{\\mathrm{H_2O, éq}}}{n_{\\mathrm{acide, éq}}\\cdot n_{\\mathrm{alcool, éq}}} = 4.0$</bdi>. زيادة $n_2$ أو سحب $\\mathrm{H_2O}$ ترفع $x_{\\text{éq}}$ ونسبة المردود $r$ مع ثبات $K$!
        `;
      } else if (state.mode === 'alcohol-class') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">صنف الكحول:</span>
          <button type="button" data-c9-cls="1" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.clsKey === '1' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">أولي $1^\\circ$ ($67\\%$)</button>
          <button type="button" data-c9-cls="2" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.clsKey === '2' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">ثانوي $2^\\circ$ ($60\\%$)</button>
          <button type="button" data-c9-cls="3" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.clsKey === '3' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">ثالثي $3^\\circ$ ($8\\%$)</button>
          <span class="text-xs text-slate-400 font-semibold px-1">التفاعل:</span>
          <button type="button" data-c9-dir="est" class="px-2 py-1 rounded-lg text-xs font-bold ${state.dirKey === 'est' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">الأسترة ($0 \\to n_{\\text{éq}}$)</button>
          <button type="button" data-c9-dir="hyd" class="px-2 py-1 rounded-lg text-xs font-bold ${state.dirKey === 'hyd' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300'} transition">الحلمأة ($n_0 \\to n_{\\text{éq}}$)</button>
        `;
        legend.innerHTML = `
          <span>التقاء منحنى الأسترة ومنحنى الحلمأة عند نفس كمية الإستر التوازنية (<bdi class="math-inline" dir="ltr">$n_0 = 1.00\\,\\mathrm{mol}$</bdi>)</span>
          <span class="text-amber-300 font-semibold">توازن ديناميكي</span>
        `;
        sliderLabel.innerHTML = 'الزمن $t$ (دقيقة):';
        metricsGrid.innerHTML = [
          metricCard('ثابتة التوازن ($K_{\\mathrm{est}} / K_{\\mathrm{hyd}}$):', 'c9Val_ck', '$4.00 / 0.25$', 'text-amber-300'),
          metricCard('الإستر عند التوازن:', 'c9Val_cneq', '$0.667\\,\\mathrm{mol}$', 'text-cyan-300'),
          metricCard('المردود $r$ ($r_{\\mathrm{est}} / r_{\\mathrm{hyd}}$):', 'c9Val_cr', '$66.7\\% / 33.3\\%$', 'text-emerald-300'),
          metricCard('الإستر الحالي $n_{\\mathrm{ester}}(t)$:', 'c9Val_cnnow', '$0.580\\,\\mathrm{mol}$', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>🔄</span> <span>مجموع مردود الأسترة ومردود الحلمأة المعاكسة لخليط متساوي المولات يساوي دوماً <b>$100\\%$</b> ($67\\% + 33\\% = 100\\%$)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>مقارنة أصناف الكحولات (خليط متساوي المولات $n_0, n_0$):</b><br/>
          • $1^\\circ \\implies r \\approx 67\\%$ ($K=4$) | • $2^\\circ \\implies r \\approx 60\\%$ ($K=2.25$) | • $3^\\circ \\implies r \\approx 5\\text{–}10\\%$.
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">خليط بدئي:</span>
          <span class="text-xs text-slate-200 font-semibold" dir="ltr">$n(\\mathrm{Ac})=0.50,\\; n(\\mathrm{Alc})=0.50 \\;\\mid\\; n(\\mathrm{Est})=n(\\mathrm{H_2O})=n_{p0}$</span>
        `;
        legend.innerHTML = `
          <span>حساب خارج التفاعل البدئي <bdi class="math-inline" dir="ltr">$Q_{r,i} = \\frac{n_{p0}^2}{0.25}$</bdi> ومقارنته مع $K = 4.0$ لتحديد منحى التطور وتعيين $x_{\\text{éq}}$</span>
          <span class="text-purple-300 font-semibold">معيار: $Q_{r,i}$ مقابل $K$</span>
        `;
        sliderLabel.innerHTML = 'الكمية البدئية المتساوية للإستر والماء $n_{p0}$ ($\\mathrm{mol}$):';
        metricsGrid.innerHTML = [
          metricCard('خارج التفاعل البدئي $Q_{r,i}$:', 'c9Val_qri', '$0.09$', 'text-amber-300'),
          metricCard('منحى التطور التلقائي:', 'c9Val_qdir', 'أسترة (مباشر $\\to$)', 'text-emerald-300'),
          metricCard('التقدم النهائي <bdi class="math-inline" dir="ltr">$x_{\\text{éq}}$</bdi>:', 'c9Val_qx', '$+0.283\\,\\mathrm{mol}$', 'text-cyan-300'),
          metricCard('مولات الإستر النهائية:', 'c9Val_qend', '$0.433\\,\\mathrm{mol}$', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🧭</span> <span>عندما يتساوى $Q_{r,i}$ مع $K = 4.0$ (عند $n_{p0} = 1.00\\,\\mathrm{mol}$ هنا!) تصبح المجموعة في <b>توازن فوري</b> ($x_{\\text{éq}} = 0$)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>معيار التطور التلقائي:</b><br/>
          • $Q_{r,i} \\lt K$: منحى الأسترة ($\\to$) | • $Q_{r,i} \\gt K$: منحى الحلمأة ($\\leftarrow$) | • $Q_{r,i} = K$: توازن كيميائي!
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'kinetics') {
        const n0 = 0.50;
        const xEq = 1 / 3;
        const kRate = state.condKey === 'std' ? 0.025 : state.condKey === 'heat' ? 0.065 : 0.14;
        const V = 0.060; // L
        const fnEster = (t) => xEq * (1 - Math.exp(-kRate * t));
        const fnAcid = (t) => n0 - fnEster(t);

        const plane = c.createPlane(W, H, { originX: 64, originY: 326, scaleX: 6.3, scaleY: 500 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 90, xStep: 15, yMin: 0, yMax: 0.55, yStep: 0.1 });
        c.drawLine(ctx, plane, 0, 0, 92, 0, { color: '#64748b', lineWidth: 1.5 });
        c.drawLine(ctx, plane, 0, 0, 0, 0.56, { color: '#64748b', lineWidth: 1.5 });

        // Ghost standard curve for comparison
        if (state.condKey !== 'std') {
          c.plotCurve(ctx, plane, (t) => xEq * (1 - Math.exp(-0.025 * t)), 0, 90, { color: 'rgba(148,163,184,0.32)', lineWidth: 1.4, dash: [4, 4], step: 1 });
        }

        // Equilibrium line x_eq = 0.333
        c.drawLine(ctx, plane, 0, xEq, 90, xEq, { color: '#fbbf24', lineWidth: 1.6, dash: [6, 4] });
        c.drawLabel(ctx, '$x_{\\text{éq}} = 0.333\\,\\mathrm{mol}\\;(66.7\\%)$', plane.toPxX(46), plane.toPxY(xEq) - 9, { color: '#fde68a', font: 'bold 10px monospace' });

        // Acid & Ester curves
        c.plotCurve(ctx, plane, fnAcid, 0, 90, { color: '#f43f5e', lineWidth: 2.2, step: 0.8 });
        c.plotCurve(ctx, plane, fnEster, 0, 90, { color: '#22d3ee', lineWidth: 2.8, step: 0.8 });

        // Tangent at state.timeMin
        const t0 = state.timeMin;
        const x0 = fnEster(t0);
        const slope = xEq * kRate * Math.exp(-kRate * t0);
        const dtTan = 14;
        c.drawLine(ctx, plane, Math.max(0, t0 - dtTan), Math.max(0, x0 - slope * dtTan), Math.min(90, t0 + dtTan), Math.min(0.55, x0 + slope * dtTan), {
          color: '#34d399',
          lineWidth: 2.2,
          dash: [4, 3]
        });
        c.drawPoint(ctx, plane, t0, x0, { fill: '#f59e0b', radius: 5.5, stroke: '#ffffff' });
        c.drawLabel(ctx, 'حمض $n(t)$', plane.toPxX(6), plane.toPxY(n0) - 8, { color: '#fda4af', font: 'bold 10.5px Cairo, sans-serif' });
        c.drawLabel(ctx, 'إستر $x(t)$', Math.min(W - 90, plane.toPxX(t0) + 10), plane.toPxY(x0) + 14, { color: '#67e8f9', font: 'bold 10.5px Cairo, sans-serif' });
        c.drawLabel(ctx, '$n\\;(\\mathrm{mol})$', 12, 24, { color: '#cbd5e1', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\mathrm{min})$', W - 20, plane.originY + 22, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        const vRate = slope / V;
        api.renderTex(sliderVal, `t = ${t0.toFixed(0)}\\,\\mathrm{min}`);
        api.renderTex(statusEq, `K = 4.00 \\;\\mid\\; x(t) = ${x0.toFixed(3)}\\,\\mathrm{mol} \\;\\mid\\; v = ${vRate.toFixed(3)}\\,\\mathrm{mol/(L\\cdot min)}`);
        api.renderTex(hostEl.querySelector('#c9Val_x'), `${x0.toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c9Val_nrem'), `${(n0 - x0).toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c9Val_rate'), `${vRate.toFixed(3)}\\,\\mathrm{mol/(L\\cdot min)}`);
        api.renderTex(hostEl.querySelector('#c9Val_y'), '66.7\\%');
      } else if (state.mode === 'yield-shift') {
        const n1 = 0.50;
        const n2 = state.shiftKind === 'alcohol' ? state.n2Alcohol : 0.50;
        const waterKeep = state.shiftKind === 'alcohol' ? 1.0 : Math.max(0.10, 1.0 - state.waterFrac);
        // (x * (waterKeep*x)) / ((n1-x)*(n2-x)) = 4.0 -> effective K_eff = 4.0 / waterKeep!
        const xEq = solveEsterEq(n1, n2, 0, 0, 4.0 / waterKeep);
        const xMax = Math.min(n1, n2);
        const rPct = (xEq / xMax) * 100;

        // Left: Bar comparison of final equilibrium moles | Right: Yield curve r vs parameter
        const plane = c.createPlane(W, H, { originX: 60, originY: 325, scaleX: 190, scaleY: 165 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 2.9, xStep: 0.5, yMin: 0, yMax: 1.6, yStep: 0.25 });

        // 4 species vertical bars in left zone x in [0.15 .. 1.25]
        const species = [
          { lbl: 'حمض', val: n1 - xEq, col: '#f43f5e' },
          { lbl: 'كحول', val: n2 - xEq, col: '#fbbf24' },
          { lbl: 'إستر', val: xEq, col: '#22d3ee' },
          { lbl: '$\\mathrm{H_2O}$', val: xEq * waterKeep, col: '#34d399' }
        ];
        species.forEach((sp, idx) => {
          const bx = 0.14 + idx * 0.28;
          const bw = 0.19;
          const topY = plane.toPxY(Math.min(1.6, sp.val));
          const botY = plane.toPxY(0);
          ctx.fillStyle = sp.col;
          ctx.globalAlpha = 0.72;
          ctx.fillRect(plane.toPxX(bx), topY, bw * 190, botY - topY);
          ctx.globalAlpha = 1;
          c.drawLabel(ctx, sp.lbl, plane.toPxX(bx + bw / 2), botY + 18, { color: sp.col, font: 'bold 10px Cairo, sans-serif', align: 'center' });
          c.drawLabel(ctx, sp.val.toFixed(2), plane.toPxX(bx + bw / 2), topY - 6, { color: sp.col, font: 'bold 9.5px monospace', align: 'center' });
        });

        // Right zone: Yield progression gauge (scaled 0..100% -> y 0..1.5)
        c.drawLine(ctx, plane, 1.48, 0, 2.82, 0, { color: '#64748b', lineWidth: 1.4 });
        c.drawLine(ctx, plane, 1.48, 0, 1.48, 1.55, { color: '#64748b', lineWidth: 1.4 });
        c.drawLine(ctx, plane, 1.48, 1.0, 2.82, 1.0, { color: '#fbbf24', lineWidth: 1.2, dash: [4, 4] });
        c.drawLabel(ctx, '$66.7\\%$', plane.toPxX(1.44), plane.toPxY(1.0) + 3, { color: '#fde68a', font: 'bold 9px monospace', align: 'right' });
        c.drawLabel(ctx, '$100\\%$', plane.toPxX(1.44), plane.toPxY(1.5) + 3, { color: '#6ee7b7', font: 'bold 9px monospace', align: 'right' });

        c.plotCurve(ctx, plane, (u) => {
          const pFrac = (u - 1.50) / 1.30; // 0..1
          const xVal = state.shiftKind === 'alcohol'
            ? solveEsterEq(0.50, 0.25 + pFrac * 2.25, 0, 0, 4.0)
            : solveEsterEq(0.50, 0.50, 0, 0, 4.0 / Math.max(0.10, 1 - pFrac * 0.90));
          const xm = state.shiftKind === 'alcohol' ? Math.min(0.50, 0.25 + pFrac * 2.25) : 0.50;
          return (xVal / xm) * 1.5;
        }, 1.50, 2.80, { color: '#34d399', lineWidth: 2.6, step: 0.03 });

        const currFrac = state.shiftKind === 'alcohol' ? (n2 - 0.25) / 2.25 : state.waterFrac / 0.90;
        const currX = 1.50 + currFrac * 1.30;
        c.drawPoint(ctx, plane, currX, (rPct / 100) * 1.5, { fill: '#f59e0b', radius: 5.5, stroke: '#ffffff' });
        c.drawLabel(ctx, `$r = ${rPct.toFixed(1)}\\%$`, Math.min(W - 50, plane.toPxX(currX)), plane.toPxY((rPct / 100) * 1.5) - 10, { color: '#6ee7b7', font: 'bold 10.5px monospace', align: 'center' });

        api.setMathHtml(
          sliderVal,
          state.shiftKind === 'alcohol'
            ? `$n_2 = ${n2.toFixed(2)}\\,\\mathrm{mol}$`
            : `إزالة $\\mathrm{H_2O} = ${Math.round(state.waterFrac * 100)}\\%$`
        );
        api.renderTex(statusEq, `x_{\\max}=${xMax.toFixed(2)} \\;\\mid\\; x_{\\text{éq}}=${xEq.toFixed(3)} \\;\\mid\\; r = ${rPct.toFixed(1)}\\%\\;(K=4.00)`);
        api.renderTex(hostEl.querySelector('#c9Val_xmax'), `${xMax.toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c9Val_xeq'), `${xEq.toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c9Val_rmax'), `${rPct.toFixed(1)}\\%`);
        hostEl.querySelector('#c9Val_kcheck').textContent = '4.00 (ثابت)';
      } else if (state.mode === 'alcohol-class') {
        const meta = state.clsKey === '1'
          ? { K: 4.0, r: 2 / 3, lbl: 'كحول $1^\\circ$ ($67\\%$)' }
          : state.clsKey === '2'
            ? { K: 2.25, r: 0.60, lbl: 'كحول $2^\\circ$ ($60\\%$)' }
            : { K: 0.00756, r: 0.08, lbl: 'كحول $3^\\circ$ ($8\\%$)' };
        const n0 = 1.00;
        const nEq = meta.r * n0;
        const kRate = 0.075;
        const fnEst = (t) => nEq * (1 - Math.exp(-kRate * t));
        const fnHyd = (t) => n0 - (n0 - nEq) * (1 - Math.exp(-kRate * t));

        const plane = c.createPlane(W, H, { originX: 60, originY: 325, scaleX: 6.3, scaleY: 255 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 90, xStep: 15, yMin: 0, yMax: 1.1, yStep: 0.2 });
        c.drawLine(ctx, plane, 0, 0, 92, 0, { color: '#64748b', lineWidth: 1.5 });
        c.drawLine(ctx, plane, 0, 0, 0, 1.12, { color: '#64748b', lineWidth: 1.5 });

        c.drawLine(ctx, plane, 0, nEq, 90, nEq, { color: '#fbbf24', lineWidth: 1.6, dash: [6, 4] });
        c.plotCurve(ctx, plane, fnEst, 0, 90, { color: '#22d3ee', lineWidth: state.dirKey === 'est' ? 3.0 : 1.6, dash: state.dirKey === 'est' ? null : [4, 4], step: 0.8 });
        c.plotCurve(ctx, plane, fnHyd, 0, 90, { color: '#c084fc', lineWidth: state.dirKey === 'hyd' ? 3.0 : 1.6, dash: state.dirKey === 'hyd' ? null : [4, 4], step: 0.8 });

        const tNow = state.clsTime;
        const yNow = state.dirKey === 'est' ? fnEst(tNow) : fnHyd(tNow);
        c.drawPoint(ctx, plane, tNow, yNow, { fill: '#f59e0b', radius: 5.5, stroke: '#ffffff' });
        c.drawLabel(ctx, `الأسترة (${meta.lbl})`, plane.toPxX(4), plane.toPxY(0.14), { color: '#67e8f9', font: 'bold 10.5px Cairo, sans-serif' });
        c.drawLabel(ctx, 'الحلمأة (من $1.0\\,\\mathrm{mol}$)', plane.toPxX(4), plane.toPxY(0.98), { color: '#d8b4fe', font: 'bold 10.5px Cairo, sans-serif' });
        c.drawLabel(ctx, `$n_{\\text{éq}} = ${nEq.toFixed(2)}\\,\\mathrm{mol}$`, plane.toPxX(55), plane.toPxY(nEq) - 8, { color: '#fde68a', font: 'bold 10px monospace' });
        c.drawLabel(ctx, '$n\\;(\\mathrm{mol})$', 12, 24, { color: '#cbd5e1', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\mathrm{min})$', W - 20, plane.originY + 22, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(sliderVal, `t = ${tNow.toFixed(0)}\\,\\mathrm{min}`);
        api.renderTex(statusEq, `K_{\\mathrm{est}}=${meta.K.toFixed(2)} \\;\\mid\\; K_{\\mathrm{hyd}}=${(1 / meta.K).toFixed(2)} \\;\\mid\\; n_{\\text{éq}}=${nEq.toFixed(3)}`);
        api.renderTex(hostEl.querySelector('#c9Val_ck'), `${meta.K.toFixed(2)} \\;/\\; ${(1 / meta.K).toFixed(2)}`);
        api.renderTex(hostEl.querySelector('#c9Val_cneq'), `${nEq.toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c9Val_cr'), `${(meta.r * 100).toFixed(1)}\\% \\;/\\; ${((1 - meta.r) * 100).toFixed(1)}\\%`);
        api.renderTex(hostEl.querySelector('#c9Val_cnnow'), `${yNow.toFixed(3)}\\,\\mathrm{mol}`);
      } else {
        const np0 = state.qriProd0;
        const na0 = 0.50;
        const nb0 = 0.50;
        const Qri = (np0 * np0) / (na0 * nb0);
        const K = 4.0;
        const xEq = solveEsterEq(na0, nb0, np0, np0, K);

        // Log-friendly visual bar comparison between Qr,i and K, plus initial vs final moles!
        const plane = c.createPlane(W, H, { originX: 60, originY: 325, scaleX: 190, scaleY: 165 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 2.9, xStep: 0.5, yMin: 0, yMax: 1.6, yStep: 0.25 });

        // Left: Bar comparison (Initial vs Equilibrium for Acid & Ester)
        const bars = [
          { lbl: '$\\mathrm{Ac}_i$', val: na0, col: 'rgba(244,63,94,0.4)' },
          { lbl: '$\\mathrm{Ac}_{\\text{éq}}$', val: na0 - xEq, col: '#f43f5e' },
          { lbl: '$\\mathrm{Est}_i$', val: np0, col: 'rgba(34,211,238,0.4)' },
          { lbl: '$\\mathrm{Est}_{\\text{éq}}$', val: np0 + xEq, col: '#22d3ee' }
        ];
        bars.forEach((b, idx) => {
          const bx = 0.14 + idx * 0.28;
          const bw = 0.20;
          const topY = plane.toPxY(Math.min(1.55, b.val));
          const botY = plane.toPxY(0);
          ctx.fillStyle = b.col;
          ctx.fillRect(plane.toPxX(bx), topY, bw * 190, botY - topY);
          c.drawLabel(ctx, b.lbl, plane.toPxX(bx + bw / 2), botY + 18, { color: '#cbd5e1', font: 'bold 10px monospace', align: 'center' });
          c.drawLabel(ctx, b.val.toFixed(2), plane.toPxX(bx + bw / 2), topY - 6, { color: '#f8fafc', font: 'bold 9.5px monospace', align: 'center' });
        });

        // Right gauge: Qr,i = np0^2 / 0.25 from 0 to 4.5+ against K = 4.0 threshold
        c.drawLine(ctx, plane, 1.50, 0, 2.82, 0, { color: '#64748b', lineWidth: 1.4 });
        const kHeight = (4.0 / 5.0) * 1.4;
        c.drawLine(ctx, plane, 1.48, kHeight, 2.82, kHeight, { color: '#fbbf24', lineWidth: 2, dash: [5, 4] });
        c.drawLabel(ctx, '$K = 4.00$', plane.toPxX(2.45), plane.toPxY(kHeight) - 8, { color: '#fde68a', font: 'bold 10px monospace' });

        const qH = Math.min(1.52, (Qri / 5.0) * 1.4);
        const qCol = Math.abs(Qri - K) < 0.05 ? '#fbbf24' : Qri < K ? '#34d399' : '#c084fc';
        ctx.fillStyle = qCol;
        ctx.fillRect(plane.toPxX(1.92), plane.toPxY(qH), 72, plane.toPxY(0) - plane.toPxY(qH));
        c.drawLabel(ctx, `$Q_{r,i} = ${Qri.toFixed(2)}$`, plane.toPxX(1.92) + 36, plane.toPxY(qH) - 8, { color: qCol, font: 'bold 10.5px monospace', align: 'center' });

        api.renderTex(sliderVal, `n_{p0} = ${np0.toFixed(2)}\\,\\mathrm{mol}`);
        const dirTxt = Math.abs(xEq) < 0.002 ? 'توازن فوري!' : xEq > 0 ? 'أسترة (مباشر $\\to$)' : 'حلمأة (عكسي $\\leftarrow$)';
        api.renderTex(statusEq, `Q_{r,i} = ${Qri.toFixed(2)} ${Qri < K ? '\\lt' : Qri > K ? '\\gt' : '='} 4.00 \\;\\mid\\; x_{\\text{éq}} = ${xEq >= 0 ? '+' : ''}${xEq.toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c9Val_qri'), Qri.toFixed(2));
        api.setMathHtml(hostEl.querySelector('#c9Val_qdir'), dirTxt);
        api.renderTex(hostEl.querySelector('#c9Val_qx'), `${xEq >= 0 ? '+' : ''}${xEq.toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c9Val_qend'), `${(np0 + xEq).toFixed(3)}\\,\\mathrm{mol}`);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'kinetics') {
        slider.min = 0; slider.max = 90; slider.step = 1; slider.value = Math.round(state.timeMin);
      } else if (modeId === 'yield-shift') {
        if (state.shiftKind === 'alcohol') {
          slider.min = 0.25; slider.max = 2.50; slider.step = 0.05; slider.value = state.n2Alcohol.toFixed(2);
        } else {
          slider.min = 0; slider.max = 0.90; slider.step = 0.02; slider.value = state.waterFrac.toFixed(2);
        }
      } else if (modeId === 'alcohol-class') {
        slider.min = 0; slider.max = 90; slider.step = 1; slider.value = Math.round(state.clsTime);
      } else {
        slider.min = 0; slider.max = 1.00; slider.step = 0.02; slider.value = state.qriProd0.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-c9-mode]');
      if (mBtn) return setMode(mBtn.dataset.c9Mode);

      const condBtn = e.target.closest('[data-c9-cond]');
      if (condBtn) {
        state.condKey = condBtn.dataset.c9Cond;
        syncChrome();
        return drawFrame();
      }

      const shBtn = e.target.closest('[data-c9-shift]');
      if (shBtn) {
        state.shiftKind = shBtn.dataset.c9Shift;
        return setMode('yield-shift');
      }

      const clBtn = e.target.closest('[data-c9-cls]');
      if (clBtn) {
        state.clsKey = clBtn.dataset.c9Cls;
        syncChrome();
        return drawFrame();
      }

      const dirBtn = e.target.closest('[data-c9-dir]');
      if (dirBtn) {
        state.dirKey = dirBtn.dataset.c9Dir;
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
      state.condKey = 'cat';
      state.timeMin = 18;
      state.shiftKind = 'alcohol';
      state.n2Alcohol = 0.50;
      state.waterFrac = 0.0;
      state.clsKey = '1';
      state.dirKey = 'est';
      state.clsTime = 25;
      state.qriProd0 = 0.15;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'kinetics') state.timeMin = v;
      else if (state.mode === 'yield-shift') {
        if (state.shiftKind === 'alcohol') state.n2Alcohol = v;
        else state.waterFrac = v;
      } else if (state.mode === 'alcohol-class') state.clsTime = v;
      else state.qriProd0 = v;
      drawFrame();
    });

    hostEl._c9SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('kinetics');
  }

  global.EulerAcademy.registerSimulator('chem-09', { mount });
})(window);
