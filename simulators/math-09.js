/**
 * Euler Academy — Interactive 4-Mode Differential Equations Laboratory for Math Lesson 09
 * (1. First-Order y' = ay + b: Equilibrium -b/a, Integral Family & Initial Tangent Slope,
 *  2. Second-Order y'' + ay' + by = 0: Characteristic Discriminant Delta > 0, = 0, < 0 Transitions,
 *  3. Double Initial Conditions y(0) & y'(0): Live Pivot of Constants (alpha, beta) & Tangent,
 *  4. Reducible ODEs: Auxiliary Substitution z = y - x and z = y')
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'order1', label: '1. الرتبة الأولى $y\' = ay + b$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'char-delta', label: '2. المميز $\\Delta$ والأنظمة الثلاثة', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'ivp-2nd', label: '3. تزاوج الشرطين $y(0), y\'(0)$', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'reducible', label: '4. اختزال المعادلات بـ $z$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const O1_PRESETS = {
    neg: { a: -1, b: 2, eqLabel: '$y\' = -y + 2$', title: '$y\' = -y + 2$' },
    pos: { a: 0.5, b: -1, eqLabel: '$y\' = 0.5y - 1$', title: '$y\' = \\frac{1}{2}y - 1$' },
    two: { a: -1.5, b: 3, eqLabel: '$2y\' + 3y = 6$', title: '$2y\' + 3y = 6$' }
  };

  const IVP_PRESETS = {
    damped: { a: 1, b: 4.25, tex: '$y\'\' + y\' + \\frac{17}{4}y = 0$', rootsTex: '$r = -\\frac{1}{2} \\pm 2i$' },
    undamped: { a: 0, b: 4, tex: '$y\'\' + 4y = 0$', rootsTex: '$r = \\pm 2i$' },
    double: { a: 2, b: 1, tex: '$y\'\' + 2y\' + y = 0$', rootsTex: '$r_0 = -1$ (مضاعف)' }
  };

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  function solve2nd(a, b, y0, yp0) {
    const delta = a * a - 4 * b;
    const p = -a / 2;
    if (Math.abs(delta) <= 1e-4) {
      const alpha = yp0 - p * y0;
      const beta = y0;
      return {
        regime: 'zero',
        delta: 0,
        r1: p,
        r2: p,
        i1: 0,
        alpha,
        beta,
        fn: (x) => (alpha * x + beta) * Math.exp(p * x)
      };
    }
    if (delta > 0) {
      const sd = Math.sqrt(delta);
      const r1 = (-a + sd) / 2;
      const r2 = (-a - sd) / 2;
      const alpha = (yp0 - r2 * y0) / (r1 - r2);
      const beta = (r1 * y0 - yp0) / (r1 - r2);
      return {
        regime: 'pos',
        delta,
        r1,
        r2,
        i1: 0,
        alpha,
        beta,
        fn: (x) => alpha * Math.exp(r1 * x) + beta * Math.exp(r2 * x)
      };
    }
    const q = Math.sqrt(-delta) / 2;
    const alpha = y0;
    const beta = (yp0 - p * y0) / q;
    return {
      regime: 'neg',
      delta,
      r1: p,
      r2: p,
      i1: q,
      alpha,
      beta,
      fn: (x) => Math.exp(p * x) * (alpha * Math.cos(q * x) + beta * Math.sin(q * x))
    };
  }

  function drawComplexRootsBadge(ctx, W, H, sol) {
    const bw = 128;
    const bh = 86;
    const bx = W - bw - 14;
    const by = 14;
    const cx = bx + 68;
    const cy = by + 46;
    const sc = 11;

    ctx.save();
    ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.9)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 10);
    ctx.fill();
    ctx.stroke();

    C().drawLabel(ctx, 'الجذور في $\\mathbb{C}$', bx + 8, by + 14, { color: '#94a3b8', font: 'bold 9.5px monospace' });

    // Mini axes
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx + 12, cy);
    ctx.lineTo(bx + bw - 10, cy);
    ctx.moveTo(cx, by + 20);
    ctx.lineTo(cx, by + bh - 8);
    ctx.stroke();

    const clampPlot = (vx, vy) => [
      Math.max(bx + 14, Math.min(bx + bw - 14, cx + vx * sc)),
      Math.max(by + 24, Math.min(by + bh - 12, cy - vy * sc))
    ];

    if (sol.regime === 'zero') {
      const [px, py] = clampPlot(sol.r1, 0);
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(px, py, 7.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (sol.regime === 'pos') {
      [sol.r1, sol.r2].forEach((r, idx) => {
        const [px, py] = clampPlot(r, 0);
        ctx.fillStyle = idx === 0 ? '#22d3ee' : '#10b981';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      [sol.i1, -sol.i1].forEach((im) => {
        const [px, py] = clampPlot(sol.r1, im);
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();
  }

  function drawTangentSegment(c, ctx, plane, x0, y0, slope, halfSpan, color) {
    c.drawLine(
      ctx,
      plane,
      x0 - halfSpan,
      y0 - slope * halfSpan,
      x0 + halfSpan,
      y0 + slope * halfSpan,
      { color, lineWidth: 2.2, dash: [5, 4] }
    );
  }

  function mount(hostEl, api) {
    const state = {
      mode: 'order1',
      o1Key: 'neg',
      o1Y0: 0,
      dPreset: 'neg',
      dA: 2,
      dB: 5,
      ivpKey: 'damped',
      ivpY0: 2,
      ivpYp0: 0,
      redKey: 'affine',
      redLam: 2,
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
                مختبر المعادلات التفاضلية • الرياضيات الدرس 09
              </span>
              <span class="text-xs text-slate-400 font-mono">Équations différentielles (1er & 2nd ordre — 4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي الحلول الخاصة، عائلات المنحنيات التكاملية، أنظمة المميز $\\Delta$، والاختزال المساعد
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-m9-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="m9SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="m9Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="m9Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="m9PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="m9ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="m9StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">$y(0) = 0.00 \;\mid\; y'(0) = +2.00$</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="m9SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="m9SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="m9Slider" min="-2" max="6" step="0.2" value="0" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="m9MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="m9Banner"></div>
            <div id="m9RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#m9Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#m9SubBar');
    const legend = hostEl.querySelector('#m9Legend');
    const playBtn = hostEl.querySelector('#m9PlayBtn');
    const resetBtn = hostEl.querySelector('#m9ResetBtn');
    const statusEq = hostEl.querySelector('#m9StatusEq');
    const slider = hostEl.querySelector('#m9Slider');
    const sliderLabel = hostEl.querySelector('#m9SliderLabel');
    const sliderVal = hostEl.querySelector('#m9SliderVal');
    const metricsGrid = hostEl.querySelector('#m9MetricsGrid');
    const banner = hostEl.querySelector('#m9Banner');
    const ruleBox = hostEl.querySelector('#m9RuleBox');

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

      if (state.mode === 'order1') {
        state.o1Y0 += dt * 1.5;
        if (state.o1Y0 > 6) state.o1Y0 = -2;
        slider.value = state.o1Y0.toFixed(1);
      } else if (state.mode === 'char-delta') {
        const mx = state.dPreset === 'pure' ? 6 : 5;
        const mn = state.dPreset === 'pure' ? 0.5 : -3;
        state.dB += dt * 1.4;
        if (state.dB > mx) state.dB = mn;
        slider.value = state.dB.toFixed(2);
      } else if (state.mode === 'ivp-2nd') {
        state.ivpYp0 += dt * 2.0;
        if (state.ivpYp0 > 5) state.ivpYp0 = -5;
        slider.value = state.ivpYp0.toFixed(1);
      } else {
        state.redLam += dt * 1.4;
        if (state.redLam > 3) state.redLam = -3;
        slider.value = state.redLam.toFixed(1);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-m9-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'order1') {
        const p = O1_PRESETS[state.o1Key];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">المعادلة:</span>
          <button type="button" data-m9-o1="neg" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.o1Key === 'neg' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$y' = -y + 2$ ($a \\lt 0$)</button>
          <button type="button" data-m9-o1="pos" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.o1Key === 'pos' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$y' = \\frac{1}{2}y - 1$ ($a \\gt 0$)</button>
          <button type="button" data-m9-o1="two" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.o1Key === 'two' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$2y' + 3y = 6$ (توحيد)</button>
        `;
        legend.innerHTML = `
          <span>عائلة الحلول للمعادلة <bdi class="math-inline" dir="ltr">${p.title}</bdi> حول الحل الثابت <bdi class="math-inline" dir="ltr">$y = -\\frac{b}{a} = 2$</bdi></span>
          <span class="text-cyan-300" dir="ltr">${p.eqLabel}</span>
        `;
        sliderLabel.innerHTML = 'الشرط البدئي <bdi class="math-inline" dir="ltr">$y_0 = y(0)$</bdi>:';
        metricsGrid.innerHTML = [
          metricCard('الشرط البدئي <bdi class="math-inline" dir="ltr">$y(0)$</bdi>:', 'm9Val_y0', '0.00', 'text-cyan-300'),
          metricCard('ميل المماس <bdi class="math-inline" dir="ltr">$y\'(0) = a y_0 + b$</bdi>:', 'm9Val_yp0', '+2.00', 'text-amber-300'),
          metricCard('الثابت <bdi class="math-inline" dir="ltr">$\\lambda = y_0 + \\frac{b}{a}$</bdi>:', 'm9Val_lam', '-2.00', 'text-emerald-300'),
          metricCard('السلوك عند <bdi class="math-inline" dir="ltr">$+\\infty$</bdi>:', 'm9Val_lim', '2.00', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>⚡</span> <span>عند <bdi class="math-inline" dir="ltr">$y_0 = -\\frac{b}{a} = 2$</bdi> ينعدم الثابت $\\lambda = 0$ وينطبق المنحنى على المقارب الأفقي!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>صيغة الحل العام والخاص:</b><br/>
          الحل العام على $\\mathbb{R}$ هو <bdi class="math-inline" dir="ltr">$y(x) = \\lambda e^{ax} - \\frac{b}{a}$</bdi> مع $\\lambda \\in \\mathbb{R}$. لاحظ أن إشارة $a$ تحدد التقارب أو التباعد عند $+\\infty$!
        `;
      } else if (state.mode === 'char-delta') {
        const isPure = state.dPreset === 'pure';
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نظام المميز <bdi class="math-inline" dir="ltr">$\\Delta = a^2 - 4b$</bdi>:</span>
          <button type="button" data-m9-d="pos" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${!isPure && state.dB < 0.99 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\Delta \\gt 0$ ($b=-3$)</button>
          <button type="button" data-m9-d="zero" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${!isPure && Math.abs(state.dB - 1) < 0.05 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\Delta = 0$ ($b=1$)</button>
          <button type="button" data-m9-d="neg" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${!isPure && state.dB > 1.05 ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\Delta \\lt 0$ ($b=5$)</button>
          <button type="button" data-m9-d="pure" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${isPure ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$y\'\' + b y = 0$ ($a=0$)</button>
        `;
        legend.innerHTML = isPure
          ? `<span>تذبذب دوري خالص للمعادلة <bdi class="math-inline" dir="ltr">$y'' + b y = 0$</bdi> ($a = 0, b \\gt 0$) بشروط <bdi class="math-inline" dir="ltr">$y(0)=1,\\; y'(0)=2$</bdi></span><span class="text-emerald-300" dir="ltr">$a = 0,\\; r = \\pm i\\sqrt{b}$</span>`
          : `<span>انتقال مستمر للمعادلة <bdi class="math-inline" dir="ltr">$y'' + 2y' + b y = 0$</bdi> عبر المميز <bdi class="math-inline" dir="ltr">$\\Delta = 4(1 - b)$</bdi> بشروط <bdi class="math-inline" dir="ltr">$y(0)=1,\\; y'(0)=2$</bdi></span><span class="text-emerald-300" dir="ltr">$y'' + 2y' + by = 0$</span>`;
        sliderLabel.innerHTML = isPure ? 'المعامل الموجب <bdi class="math-inline" dir="ltr">$b = \\omega^2$</bdi>:' : 'الوسيط <bdi class="math-inline" dir="ltr">$b$</bdi> (الحالة الحرجة عند $b = 1$):';
        metricsGrid.innerHTML = [
          metricCard('المميز <bdi class="math-inline" dir="ltr">$\\Delta = a^2 - 4b$</bdi>:', 'm9Val_delta', '-16.00', 'text-amber-300'),
          metricCard('نوع النظام:', 'm9Val_regime', 'تذبذبي مخمد', 'text-purple-300'),
          metricCard('جذور المميزة $r_{1,2}$:', 'm9Val_roots', '$-1.00 \\pm 2.00i$', 'text-cyan-300'),
          metricCard('ثوابت الحل ($\\alpha, \\beta$):', 'm9Val_ab', '1.00 , 1.50', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🔷</span> <span>راقب الصندوق في الزاوية العليا للرسم: عندما يلتقي الجذران الحقيقيان عند $b=1$ ($\\Delta=0$) ينقسمان رأسياً نحو المستوى العقدي!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>الحالات الثلاث للمعادلة المميزة $r^2 + ar + b = 0$:</b><br/>
          • $\\Delta \\gt 0$: $\\alpha e^{r_1 x} + \\beta e^{r_2 x}$ | • $\\Delta = 0$: $(\\alpha x + \\beta)e^{r_0 x}$ | • $\\Delta \\lt 0$: $e^{px}(\\alpha\\cos(qx) + \\beta\\sin(qx))$.
        `;
      } else if (state.mode === 'ivp-2nd') {
        const pr = IVP_PRESETS[state.ivpKey];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">المعادلة:</span>
          <button type="button" data-m9-ivp="damped" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.ivpKey === 'damped' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$y\'\'+y\'+\\frac{17}{4}y=0$</button>
          <button type="button" data-m9-ivp="undamped" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.ivpKey === 'undamped' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$y\'\'+4y=0$</button>
          <button type="button" data-m9-ivp="double" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.ivpKey === 'double' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$y\'\'+2y\'+y=0$</button>
          <span class="text-xs text-slate-400 font-semibold px-1">$y(0)$:</span>
          <button type="button" data-m9-y0="-1" class="px-2 py-1 rounded-lg text-xs font-mono font-bold ${state.ivpY0 === -1 ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">-1</button>
          <button type="button" data-m9-y0="0" class="px-2 py-1 rounded-lg text-xs font-mono font-bold ${state.ivpY0 === 0 ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">0</button>
          <button type="button" data-m9-y0="2" class="px-2 py-1 rounded-lg text-xs font-mono font-bold ${state.ivpY0 === 2 ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">+2</button>
        `;
        legend.innerHTML = `
          <span>تأثير تغيّر الميل البدئي <bdi class="math-inline" dir="ltr">$y'(0)$</bdi> على المماس وعلى <bdi class="math-inline" dir="ltr">$(\\alpha, \\beta)$</bdi> للمعادلة <bdi class="math-inline" dir="ltr">${pr.tex}</bdi></span>
          <span class="text-amber-300">المماس عند $x = 0$</span>
        `;
        sliderLabel.innerHTML = 'الميل البدئي <bdi class="math-inline" dir="ltr">$y\'(0)$</bdi> (معامل توجيه المماس عند $0$):';
        metricsGrid.innerHTML = [
          metricCard('القيمة البدئية <bdi class="math-inline" dir="ltr">$y(0)$</bdi>:', 'm9Val_iy0', '2.00', 'text-cyan-300'),
          metricCard('الميل البدئي <bdi class="math-inline" dir="ltr">$y\'(0)$</bdi>:', 'm9Val_iyp0', '0.00', 'text-amber-300'),
          metricCard('الثابت الأول $\\alpha$:', 'm9Val_ialpha', '2.00', 'text-emerald-300'),
          metricCard('الثابت الثاني $\\beta$:', 'm9Val_ibeta', '0.50', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>📐</span> <span>تذكير د. الرياح: لا تنسَ أبداً ضرب الدالة الأسية في <bdi class="math-inline" dir="ltr">$\\cos/\\sin$</bdi> عبر قاعدة الجداء <bdi class="math-inline" dir="ltr">$(uv)' = u'v + uv'$</bdi> عند حساب $y'(0)$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلة والجذور:</b> <bdi class="math-inline" dir="ltr">${pr.tex}</bdi> $\\implies$ <bdi class="math-inline" dir="ltr">${pr.rootsTex}</bdi><br/>
          بتحديد النقطة $(0, y(0))$ ومماسها ذي الميل $y'(0)$ يتعين الحل الخاص الوحيد على $\\mathbb{R}$.
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع الاختزال المعطى في التمرين:</span>
          <button type="button" data-m9-red="affine" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.redKey === 'affine' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$y\' + y = x + 1$ ($z = y - x$)</button>
          <button type="button" data-m9-red="deriv" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.redKey === 'deriv' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$y\'\' + 2y\' = 0$ ($z = y\'$)</button>
        `;
        legend.innerHTML = state.redKey === 'affine'
          ? `<span>المعادلة غير المتجانسة <bdi class="math-inline" dir="ltr">$y'+y=x+1$</bdi>: تقترب كل الحلول من المقارب المائل <bdi class="math-inline" dir="ltr">$\\varphi(x)=x$</bdi> عبر الفرق <bdi class="math-inline" dir="ltr">$z(x)=\\lambda e^{-x}$</bdi></span><span class="text-purple-300" dir="ltr">$y = x + z(x)$</span>`
          : `<span>الرتبة الثانية بدون $y$: نضع <bdi class="math-inline" dir="ltr">$z = y'$</bdi> فنحل <bdi class="math-inline" dir="ltr">$z' + 2z = 0$</bdi> ثم نكامل مع $y(0)=1$</span><span class="text-cyan-300" dir="ltr">$z = y',\\; y'' + 2y' = 0$</span>`;
        sliderLabel.innerHTML = 'الوسيط التكاملي <bdi class="math-inline" dir="ltr">$\\lambda$</bdi>:';
        metricsGrid.innerHTML = state.redKey === 'affine'
          ? [
              metricCard('المعادلة المختزلة في $z$:', 'm9Val_req', "$z' + z = 0$", 'text-purple-300'),
              metricCard('الحل المساعد <bdi class="math-inline" dir="ltr">$z(x)$</bdi>:', 'm9Val_rz', '$2.00\\,e^{-x}$', 'text-emerald-300'),
              metricCard('قيمة $y(0)$:', 'm9Val_ry0', '2.00', 'text-cyan-300'),
              metricCard('الفرق $y(2) - \\varphi(2)$:', 'm9Val_rdiff', '+0.271', 'text-amber-300')
            ].join('')
          : [
              metricCard('المعادلة المختزلة في $z=y\'$:', 'm9Val_req', "$z' = -2z$", 'text-purple-300'),
              metricCard('المشتقة <bdi class="math-inline" dir="ltr">$z(x) = y\'(x)$</bdi>:', 'm9Val_rz', '$2.00\\,e^{-2x}$', 'text-emerald-300'),
              metricCard('ثابت التكامل <bdi class="math-inline" dir="ltr">$y(0)=1 \\implies C$</bdi>:', 'm9Val_ry0', '2.00', 'text-cyan-300'),
              metricCard('النهاية <bdi class="math-inline" dir="ltr">$\\lim_{+\\infty} y(x)$</bdi>:', 'm9Val_rdiff', '+2.000', 'text-amber-300')
            ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🔗</span> <span>الخط المتقطع هو الدالة المرجعية (<bdi class="math-inline" dir="ltr">$\\varphi(x)=x$</bdi> أو المشتقة <bdi class="math-inline" dir="ltr">$z=y'$</bdi>)، والخط السماوي هو الحل الكامل <bdi class="math-inline" dir="ltr">$y(x)$</bdi>!</span>
          </div>
        `;
        ruleBox.innerHTML = state.redKey === 'affine'
          ? `<b>طريقة التغيير التآلفي:</b> نعوض $y = z + x$ و$y' = z' + 1$ في $(E)$ فتختفي $x$ ويصبح لدينا $z' + z = 0 \\implies y(x) = x + \\lambda e^{-x}$.`
          : `<b>اختزال $y''+2y'=0$:</b> نضع $z=y'$ فنحصل على $z(x) = \\lambda e^{-2x}$، ثم بدالة أصلية نجد $y(x) = -\\frac{\\lambda}{2}e^{-2x} + C$.`;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'order1') {
        const p = O1_PRESETS[state.o1Key];
        const eqY = -p.b / p.a;
        const y0 = state.o1Y0;
        const lam = y0 - eqY;
        const yp0 = p.a * y0 + p.b;
        const plane = c.createPlane(W, H, { originX: 210, originY: 255, scaleX: 62, scaleY: 36 });
        c.drawGrid(ctx, plane, { xMin: -3, xMax: 7, xStep: 1, yMin: -3, yMax: 7, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Family of integral curves
        [-3, -1.5, 1.5, 3].forEach((k) => {
          c.plotCurve(ctx, plane, (x) => k * Math.exp(p.a * x) + eqY, -3, 7, {
            color: 'rgba(148, 163, 184, 0.25)',
            lineWidth: 1.3,
            step: 0.05
          });
        });

        // Equilibrium asymptote y = -b/a
        c.drawLine(ctx, plane, -3, eqY, 7, eqY, { color: '#f59e0b', lineWidth: 2.0, dash: [7, 5] });
        c.drawLabel(ctx, `$y = -\\frac{b}{a} = ${eqY}$`, plane.toPxX(4.4), plane.toPxY(eqY) - 8, { color: '#fcd34d', font: 'bold 11px monospace' });

        // Particular curve
        const fn = (x) => lam * Math.exp(p.a * x) + eqY;
        c.plotCurve(ctx, plane, fn, -3, 7, { color: '#22d3ee', lineWidth: 3.0, step: 0.04 });

        // Tangent at x = 0
        drawTangentSegment(c, ctx, plane, 0, y0, yp0, 0.9, '#34d399');
        c.drawPoint(ctx, plane, 0, y0, { fill: '#f43f5e', radius: 6, stroke: '#ffffff' });
        c.drawLabel(ctx, `$(0, ${y0.toFixed(1)})$`, plane.toPxX(0) + 10, plane.toPxY(y0) - 8, { color: '#fda4af', font: 'bold 11px monospace' });

        api.renderTex(sliderVal, `y_0 = ${y0.toFixed(1)}`);
        api.renderTex(statusEq, `y(0) = ${y0.toFixed(2)} \\;\\mid\\; y'(0) = ${yp0 >= 0 ? '+' : ''}${yp0.toFixed(2)}`);
        hostEl.querySelector('#m9Val_y0').textContent = y0.toFixed(2);
        hostEl.querySelector('#m9Val_yp0').textContent = `${yp0 >= 0 ? '+' : ''}${yp0.toFixed(2)}`;
        hostEl.querySelector('#m9Val_lam').textContent = lam.toFixed(2);
        api.setMathHtml(hostEl.querySelector('#m9Val_lim'), Math.abs(lam) < 1e-4
          ? `$ ${eqY.toFixed(2)}$ (ثابت)`
          : p.a < 0
            ? `$ ${eqY.toFixed(2)}$ (متقارب)`
            : lam > 0 ? '$+\\infty$ (متباعد)' : '$-\\infty$ (متباعد)');
      } else if (state.mode === 'char-delta') {
        const a = state.dA;
        const b = state.dB;
        const sol = solve2nd(a, b, 1, 2);
        const plane = c.createPlane(W, H, { originX: 165, originY: 220, scaleX: 68, scaleY: 36 });
        c.drawGrid(ctx, plane, { xMin: -2, xMax: 7, xStep: 1, yMin: -4, yMax: 5, yStep: 1 });
        c.drawAxes(ctx, plane);

        const curveColor = sol.regime === 'pos' ? '#22d3ee' : sol.regime === 'zero' ? '#f59e0b' : '#c084fc';
        c.plotCurve(ctx, plane, sol.fn, -2, 7, { color: curveColor, lineWidth: 3.0, step: 0.03 });
        drawTangentSegment(c, ctx, plane, 0, 1, 2, 0.75, '#34d399');
        c.drawPoint(ctx, plane, 0, 1, { fill: '#f43f5e', radius: 5.5, stroke: '#ffffff' });
        c.drawLabel(ctx, "$y(0)=1,\\; y'(0)=2$", plane.toPxX(0) + 10, plane.toPxY(1) + 14, { color: '#cbd5e1', font: 'bold 10.5px monospace' });
        drawComplexRootsBadge(ctx, W, H, sol);

        api.renderTex(sliderVal, `b = ${b.toFixed(2)}`);
        api.renderTex(statusEq, `a = ${a},\\; b = ${b.toFixed(2)} \\;\\mid\\; \\Delta = ${sol.delta.toFixed(2)}`);
        hostEl.querySelector('#m9Val_delta').textContent = sol.delta.toFixed(2);
        hostEl.querySelector('#m9Val_regime').textContent = sol.regime === 'pos'
          ? 'حقيقي متمايز (لا دوري)'
          : sol.regime === 'zero'
            ? 'حالة حرجة (جذر مزدوج)'
            : a === 0 ? 'تذبذب دوري خالص' : 'تذبذب مخمد (عقدي)';
        api.renderTex(hostEl.querySelector('#m9Val_roots'), sol.regime === 'zero'
          ? `r_0 = ${sol.r1.toFixed(2)}\\;(\\text{double})`
          : sol.regime === 'pos'
            ? `${sol.r1.toFixed(2)} \\;;\\; ${sol.r2.toFixed(2)}`
            : `${sol.r1.toFixed(2)} \\pm ${sol.i1.toFixed(2)}i`);
        hostEl.querySelector('#m9Val_ab').textContent = `${sol.alpha.toFixed(2)} , ${sol.beta.toFixed(2)}`;
      } else if (state.mode === 'ivp-2nd') {
        const pr = IVP_PRESETS[state.ivpKey];
        const sol = solve2nd(pr.a, pr.b, state.ivpY0, state.ivpYp0);
        const plane = c.createPlane(W, H, { originX: 165, originY: 205, scaleX: 72, scaleY: 36 });
        c.drawGrid(ctx, plane, { xMin: -2, xMax: 6.5, xStep: 1, yMin: -4.5, yMax: 5, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Zero-slope comparison ghost curve y'(0)=0
        const ghost = solve2nd(pr.a, pr.b, state.ivpY0, 0);
        c.plotCurve(ctx, plane, ghost.fn, -2, 6.5, { color: 'rgba(148, 163, 184, 0.3)', lineWidth: 1.4, dash: [4, 4], step: 0.04 });

        c.plotCurve(ctx, plane, sol.fn, -2, 6.5, { color: '#f59e0b', lineWidth: 3.0, step: 0.03 });
        drawTangentSegment(c, ctx, plane, 0, state.ivpY0, state.ivpYp0, 0.85, '#22d3ee');
        c.drawPoint(ctx, plane, 0, state.ivpY0, { fill: '#f43f5e', radius: 6, stroke: '#ffffff' });
        c.drawLabel(ctx, `الميل $y'(0) = ${state.ivpYp0.toFixed(1)}$`, plane.toPxX(0) + 12, plane.toPxY(state.ivpY0) - 10, { color: '#67e8f9', font: 'bold 11px monospace' });

        api.renderTex(sliderVal, `y'(0) = ${state.ivpYp0.toFixed(1)}`);
        api.renderTex(statusEq, `y(0) = ${state.ivpY0.toFixed(1)} \\;\\mid\\; y'(0) = ${state.ivpYp0.toFixed(1)}`);
        hostEl.querySelector('#m9Val_iy0').textContent = state.ivpY0.toFixed(2);
        hostEl.querySelector('#m9Val_iyp0').textContent = `${state.ivpYp0 >= 0 ? '+' : ''}${state.ivpYp0.toFixed(2)}`;
        hostEl.querySelector('#m9Val_ialpha').textContent = sol.alpha.toFixed(2);
        hostEl.querySelector('#m9Val_ibeta').textContent = sol.beta.toFixed(2);
      } else {
        const lam = state.redLam;
        const plane = c.createPlane(W, H, { originX: 205, originY: 225, scaleX: 68, scaleY: 42 });
        c.drawGrid(ctx, plane, { xMin: -2.5, xMax: 6.5, xStep: 1, yMin: -3.5, yMax: 4.5, yStep: 1 });
        c.drawAxes(ctx, plane);

        if (state.redKey === 'affine') {
          c.plotCurve(ctx, plane, (x) => x, -2.5, 6.5, { color: '#f59e0b', lineWidth: 2.0, dash: [6, 5], step: 0.08 });
          c.plotCurve(ctx, plane, (x) => lam * Math.exp(-x), -2.5, 6.5, { color: '#34d399', lineWidth: 1.8, dash: [3, 4], step: 0.04 });
          c.plotCurve(ctx, plane, (x) => x + lam * Math.exp(-x), -2.5, 6.5, { color: '#22d3ee', lineWidth: 3.0, step: 0.04 });
          c.drawPoint(ctx, plane, 0, lam, { fill: '#f43f5e', radius: 5.5, stroke: '#ffffff' });
          c.drawLabel(ctx, '$\\varphi(x) = x$', plane.toPxX(3.1), plane.toPxY(3.1) - 10, { color: '#fcd34d', font: 'bold 10.5px monospace' });
          c.drawLabel(ctx, '$y(x) = x + z(x)$', plane.toPxX(1.2), plane.toPxY(1.2 + lam * Math.exp(-1.2)) - 12, { color: '#67e8f9', font: 'bold 10.5px monospace' });

          api.renderTex(sliderVal, `\\lambda = ${lam.toFixed(1)}`);
          api.renderTex(statusEq, `y(x) = x + (${lam.toFixed(1)})e^{-x}`);
          api.renderTex(hostEl.querySelector('#m9Val_req'), "z' + z = 0");
          api.renderTex(hostEl.querySelector('#m9Val_rz'), `${lam.toFixed(2)}\\,e^{-x}`);
          hostEl.querySelector('#m9Val_ry0').textContent = lam.toFixed(2);
          hostEl.querySelector('#m9Val_rdiff').textContent = `${(lam * Math.exp(-2)).toFixed(3)}`;
        } else {
          const cst = 1 + lam / 2;
          const fnY = (x) => -0.5 * lam * Math.exp(-2 * x) + cst;
          const fnZ = (x) => lam * Math.exp(-2 * x);
          c.drawLine(ctx, plane, -2.5, cst, 6.5, cst, { color: '#f59e0b', lineWidth: 1.8, dash: [6, 5] });
          c.plotCurve(ctx, plane, fnZ, -2.5, 6.5, { color: '#34d399', lineWidth: 2.0, dash: [4, 3], step: 0.04 });
          c.plotCurve(ctx, plane, fnY, -2.5, 6.5, { color: '#22d3ee', lineWidth: 3.0, step: 0.04 });
          c.drawPoint(ctx, plane, 0, 1, { fill: '#f43f5e', radius: 5.5, stroke: '#ffffff' });
          c.drawLabel(ctx, `$y_{\\infty} = ${cst.toFixed(2)}$`, plane.toPxX(3.8), plane.toPxY(cst) - 8, { color: '#fcd34d', font: 'bold 10.5px monospace' });
          c.drawLabel(ctx, "$z(x) = y'(x)$", plane.toPxX(0.35), plane.toPxY(fnZ(0.35)) + 14, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

          api.renderTex(sliderVal, `\\lambda = ${lam.toFixed(1)}`);
          api.renderTex(statusEq, `z(x) = (${lam.toFixed(1)})e^{-2x} \\;\\mid\\; y(0) = 1`);
          api.renderTex(hostEl.querySelector('#m9Val_req'), "z' = -2z");
          api.renderTex(hostEl.querySelector('#m9Val_rz'), `${lam.toFixed(2)}\\,e^{-2x}`);
          hostEl.querySelector('#m9Val_ry0').textContent = cst.toFixed(2);
          hostEl.querySelector('#m9Val_rdiff').textContent = cst.toFixed(3);
        }
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'order1') {
        slider.min = -2; slider.max = 6; slider.step = 0.2; slider.value = state.o1Y0.toFixed(1);
      } else if (modeId === 'char-delta') {
        if (state.dPreset === 'pure') {
          slider.min = 0.5; slider.max = 6; slider.step = 0.25; slider.value = state.dB.toFixed(2);
        } else {
          slider.min = -3; slider.max = 5; slider.step = 0.25; slider.value = state.dB.toFixed(2);
        }
      } else if (modeId === 'ivp-2nd') {
        slider.min = -5; slider.max = 5; slider.step = 0.2; slider.value = state.ivpYp0.toFixed(1);
      } else {
        slider.min = -3; slider.max = 3; slider.step = 0.2; slider.value = state.redLam.toFixed(1);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-m9-mode]');
      if (mBtn) return setMode(mBtn.dataset.m9Mode);

      const o1Btn = e.target.closest('[data-m9-o1]');
      if (o1Btn) {
        state.o1Key = o1Btn.dataset.m9O1;
        syncChrome();
        return drawFrame();
      }

      const dBtn = e.target.closest('[data-m9-d]');
      if (dBtn) {
        state.dPreset = dBtn.dataset.m9D;
        if (state.dPreset === 'pos') { state.dA = 2; state.dB = -3; }
        else if (state.dPreset === 'zero') { state.dA = 2; state.dB = 1; }
        else if (state.dPreset === 'neg') { state.dA = 2; state.dB = 5; }
        else { state.dA = 0; state.dB = 4; }
        return setMode('char-delta');
      }

      const ivpBtn = e.target.closest('[data-m9-ivp]');
      if (ivpBtn) {
        state.ivpKey = ivpBtn.dataset.m9Ivp;
        syncChrome();
        return drawFrame();
      }

      const y0Btn = e.target.closest('[data-m9-y0]');
      if (y0Btn) {
        state.ivpY0 = parseFloat(y0Btn.dataset.m9Y0);
        syncChrome();
        return drawFrame();
      }

      const redBtn = e.target.closest('[data-m9-red]');
      if (redBtn) {
        state.redKey = redBtn.dataset.m9Red;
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
      state.o1Key = 'neg';
      state.o1Y0 = 0;
      state.dPreset = 'neg';
      state.dA = 2;
      state.dB = 5;
      state.ivpKey = 'damped';
      state.ivpY0 = 2;
      state.ivpYp0 = 0;
      state.redKey = 'affine';
      state.redLam = 2;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'order1') {
        state.o1Y0 = v;
      } else if (state.mode === 'char-delta') {
        state.dB = v;
        drawFrame();
        return;
      } else if (state.mode === 'ivp-2nd') {
        state.ivpYp0 = v;
      } else {
        state.redLam = v;
      }
      drawFrame();
    });

    hostEl._m9SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('order1');
  }

  global.EulerAcademy.registerSimulator('math-09', { mount });
})(window);
