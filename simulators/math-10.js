/**
 * Euler Academy — Interactive 4-Mode Integral Calculus Laboratory for Math Lesson 10
 * (1. Signed Area & Chasles Split Int(a->b) f vs Int(a->b) |f|,
 *  2. Mean Value mu & Framing Bounds m <= f <= M,
 *  3. Area Between Curves Cf & Cg with Unit Area Scaling u.a = k^2 cm^2,
 *  4. Solid of Revolution Around (Ox) & Cross-Sectional Volume V = pi * Int [f(x)]^2 dx * u.v)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'signed-area', label: '1. المساحة الجبرية وعلاقة شال', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'mean-value', label: '2. القيمة المتوسطة والتأطير $[m, M]$', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'between-curves', label: '3. المساحة بين منحنيين ووحدة $\\text{u.a}$', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'revolution', label: '4. مجسم الدوران والحجم $V$ حول $(Ox)$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const SIGNED_PRESETS = {
    sin: {
      title: '$f(x) = 1.6\\sin(x)$',
      tag: 'f(x) = 1.6 sin(x)',
      a: 0.3,
      fn: (x) => 1.6 * Math.sin(x)
    },
    poly: {
      title: '$f(x) = x(3 - x) - 0.8$',
      tag: 'f(x) = x(3 - x) - 0.8',
      a: 0.2,
      fn: (x) => x * (3 - x) - 0.8
    },
    exp: {
      title: '$f(x) = e^{0.55x} - 1.8$',
      tag: 'f(x) = exp(0.55x) - 1.8',
      a: 0.2,
      fn: (x) => Math.exp(0.55 * x) - 1.8
    }
  };

  const MV_PRESETS = {
    wave: {
      title: '$f(x) = 1.9 + 0.85\\sin(1.45x)$',
      tag: 'f(x) = 1.9 + 0.85 sin(1.45x)',
      a: 0.4,
      fn: (x) => 1.9 + 0.85 * Math.sin(1.45 * x)
    },
    log: {
      title: '$f(x) = \\ln(x + 1) + 0.7$',
      tag: 'f(x) = ln(x + 1) + 0.7',
      a: 0.3,
      fn: (x) => Math.log(x + 1) + 0.7
    },
    bell: {
      title: '$f(x) = 0.6 + 2.2 e^{-0.35(x - 2.2)^2}$',
      tag: 'f(x) = 0.6 + 2.2 exp(-0.35(x-2.2)^2)',
      a: 0.4,
      fn: (x) => 0.6 + 2.2 * Math.exp(-0.35 * (x - 2.2) * (x - 2.2))
    }
  };

  const PAIR_PRESETS = {
    xexp: {
      title: '$f(x) = x e^{-0.35x}$ و $g(x) = 0.38 x^2 e^{-0.35x}$',
      tag: '$(C_f)$ و $(C_g)$ (تقاطع $c \\approx 2.63$)',
      a: 0.0,
      b: 4.0,
      f: (x) => x * Math.exp(-0.35 * x),
      g: (x) => 0.38 * x * x * Math.exp(-0.35 * x)
    },
    trig: {
      title: '$f(x) = 1.6 + 0.9\\cos(0.85x)$ و $g(x) = 0.55x + 0.45$',
      tag: '$(C_f): \\cos$ مقابل $(C_g):$ تآلفي',
      a: 0.2,
      b: 4.0,
      f: (x) => 1.6 + 0.9 * Math.cos(0.85 * x),
      g: (x) => 0.55 * x + 0.45
    },
    sqrt: {
      title: '$f(x) = \\sqrt{x}$ و $g(x) = 0.52 x$',
      tag: '$(C_f): \\sqrt{x}$ مقابل $(C_g): 0.52x$',
      a: 0.0,
      b: 4.4,
      f: (x) => Math.sqrt(Math.max(0, x)),
      g: (x) => 0.52 * x
    }
  };

  const REV_PRESETS = {
    cone: {
      title: '$f(x) = 0.45 x + 0.35$ (مخروط ناقص)',
      tag: 'f(x) = 0.45x + 0.35 (Cone frustum)',
      a: 0.4,
      fn: (x) => 0.45 * x + 0.35
    },
    trig: {
      title: '$f(x) = 1.15\\cos(0.45x) + 0.65$',
      tag: 'f(x) = 1.15 cos(0.45x) + 0.65',
      a: 0.4,
      fn: (x) => 1.15 * Math.cos(0.45 * x) + 0.65
    },
    root: {
      title: '$f(x) = \\sqrt{0.7x + 0.35}$ (مكافئ الدوران)',
      tag: 'f(x) = sqrt(0.7x + 0.35)',
      a: 0.4,
      fn: (x) => Math.sqrt(0.7 * x + 0.35)
    }
  };

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  function simpson(fn, a, b, n = 160) {
    if (b <= a) return 0;
    const h = (b - a) / n;
    let s = fn(a) + fn(b);
    for (let i = 1; i < n; i++) {
      s += (i % 2 === 0 ? 2 : 4) * fn(a + i * h);
    }
    return (s * h) / 3;
  }

  function scanBounds(fn, a, b, samples = 200) {
    let minV = Infinity;
    let maxV = -Infinity;
    for (let i = 0; i <= samples; i++) {
      const y = fn(a + ((b - a) * i) / samples);
      if (y < minV) minV = y;
      if (y > maxV) maxV = y;
    }
    return { m: minV, M: maxV };
  }

  function findFirstCrossing(fn, target, a, b, samples = 300) {
    let prevX = a;
    let prevY = fn(a) - target;
    for (let i = 1; i <= samples; i++) {
      const x = a + ((b - a) * i) / samples;
      const y = fn(x) - target;
      if (prevY * y <= 0) {
        const d = prevY - y;
        return Math.abs(d) < 1e-9 ? x : prevX + (prevY * (x - prevX)) / d;
      }
      prevX = x;
      prevY = y;
    }
    return 0.5 * (a + b);
  }

  function shadeSignedRegion(ctx, plane, fn, a, b, steps = 160) {
    if (b <= a) return;
    const h = (b - a) / steps;
    for (let i = 0; i < steps; i++) {
      const x0 = a + i * h;
      const x1 = x0 + h;
      const y0 = fn(x0);
      const y1 = fn(x1);
      const avg = 0.5 * (y0 + y1);
      ctx.fillStyle = avg >= 0 ? 'rgba(34, 211, 238, 0.25)' : 'rgba(244, 63, 94, 0.27)';
      ctx.beginPath();
      ctx.moveTo(plane.toPxX(x0), plane.originY);
      ctx.lineTo(plane.toPxX(x0), plane.toPxY(y0));
      ctx.lineTo(plane.toPxX(x1), plane.toPxY(y1));
      ctx.lineTo(plane.toPxX(x1), plane.originY);
      ctx.closePath();
      ctx.fill();
    }
  }

  function shadeBetweenRegion(ctx, plane, f, g, a, b, steps = 160) {
    const h = (b - a) / steps;
    for (let i = 0; i < steps; i++) {
      const x0 = a + i * h;
      const x1 = x0 + h;
      const f0 = f(x0);
      const f1 = f(x1);
      const g0 = g(x0);
      const g1 = g(x1);
      const diff = 0.5 * (f0 - g0 + (f1 - g1));
      ctx.fillStyle = diff >= 0 ? 'rgba(34, 211, 238, 0.24)' : 'rgba(251, 191, 36, 0.25)';
      ctx.beginPath();
      ctx.moveTo(plane.toPxX(x0), plane.toPxY(f0));
      ctx.lineTo(plane.toPxX(x1), plane.toPxY(f1));
      ctx.lineTo(plane.toPxX(x1), plane.toPxY(g1));
      ctx.lineTo(plane.toPxX(x0), plane.toPxY(g0));
      ctx.closePath();
      ctx.fill();
    }
  }

  function mount(hostEl, api) {
    const state = {
      mode: 'signed-area',
      signedKey: 'sin',
      signedB: 3.8,
      mvKey: 'wave',
      mvB: 3.4,
      pairKey: 'xexp',
      pairScaleCm: 2.0,
      revKey: 'cone',
      revB: 2.8,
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
                مختبر الحساب التكاملي • الرياضيات الدرس 10
              </span>
              <span class="text-xs text-slate-400 font-mono">Calcul intégral, Aires &amp; Volumes (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي المساحات الجبرية والهندسية، القيمة المتوسطة، والمساحة والحجم الدوراني
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-m10-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="m10SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="m10Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="m10Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="m10PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="m10ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="m10StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">$b = 3.80 \;\mid\; \int = +2.74$</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="m10SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="m10SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="m10Slider" min="0.6" max="4.4" step="0.05" value="3.8" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="m10MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="m10Banner"></div>
            <div id="m10RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#m10Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#m10SubBar');
    const legend = hostEl.querySelector('#m10Legend');
    const playBtn = hostEl.querySelector('#m10PlayBtn');
    const resetBtn = hostEl.querySelector('#m10ResetBtn');
    const statusEq = hostEl.querySelector('#m10StatusEq');
    const slider = hostEl.querySelector('#m10Slider');
    const sliderLabel = hostEl.querySelector('#m10SliderLabel');
    const sliderVal = hostEl.querySelector('#m10SliderVal');
    const metricsGrid = hostEl.querySelector('#m10MetricsGrid');
    const banner = hostEl.querySelector('#m10Banner');
    const ruleBox = hostEl.querySelector('#m10RuleBox');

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

      if (state.mode === 'signed-area') {
        state.signedB += dt * 0.9;
        if (state.signedB > 4.4) state.signedB = 0.6;
        slider.value = state.signedB.toFixed(2);
      } else if (state.mode === 'mean-value') {
        state.mvB += dt * 0.85;
        if (state.mvB > 4.4) state.mvB = 1.2;
        slider.value = state.mvB.toFixed(2);
      } else if (state.mode === 'between-curves') {
        state.pairScaleCm += dt * 0.65;
        if (state.pairScaleCm > 3.0) state.pairScaleCm = 1.0;
        slider.value = state.pairScaleCm.toFixed(2);
      } else {
        state.revB += dt * 0.85;
        if (state.revB > 3.8) state.revB = 0.8;
        slider.value = state.revB.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-m10-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'signed-area') {
        const p = SIGNED_PRESETS[state.signedKey];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الدالة $f$:</span>
          <button type="button" data-m10-f="sin" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.signedKey === 'sin' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$1.6\\sin x$</button>
          <button type="button" data-m10-f="poly" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.signedKey === 'poly' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$x(3-x)-0.8$</button>
          <button type="button" data-m10-f="exp" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.signedKey === 'exp' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$e^{0.55x}-1.8$</button>
        `;
        legend.innerHTML = `
          <span>الفرق بين التكامل الجبري <bdi class="math-inline" dir="ltr">$\\int_a^b f(x)\\,dx$</bdi> والمساحة الهندسية <bdi class="math-inline" dir="ltr">$\\int_a^b |f(x)|\\,dx$</bdi></span>
          <span class="text-cyan-300" dir="ltr">${p.title}</span>
        `;
        sliderLabel.innerHTML = 'الحد العلوي للمجال $b \\in [0.6,\\; 4.4]$:';
        metricsGrid.innerHTML = [
          metricCard('التكامل الجبري $\\int_a^b f(x)\\,dx$', 'm10M1', '+0.000', 'text-cyan-300'),
          metricCard('المساحة الهندسية $\\int_a^b |f(x)|\\,dx$', 'm10M2', '+0.000', 'text-amber-300'),
          metricCard('الجزء الموجب $\\int_{f\\ge 0} f$', 'm10M3', '+0.000', 'text-emerald-300'),
          metricCard('الجزء السالب $\\int_{f\\le 0} f$', 'm10M4', '-0.000', 'text-rose-300')
        ].join('');
        ruleBox.innerHTML = `
          <div class="font-bold text-cyan-300">📌 قاعدة التكامل وعلاقة شال:</div>
          <p>• الأجزاء التي تقع <b>فوق $(Ox)$</b> تساهم بقيمة موجبة، والأجزاء <b>تحت $(Ox)$</b> تساهم بقيمة سالبة في $\\int_a^b f(x)\\,dx$.</p>
          <p>• لحساب المساحة نضع القيمة المطلقة $|f(x)|$ ونقسّم المجال بعلاقة شال عند نقط التقاطع مع $(Ox)$.</p>
        `;
      } else if (state.mode === 'mean-value') {
        const p = MV_PRESETS[state.mvKey];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الدالة المتصلة $f$:</span>
          <button type="button" data-m10-mv="wave" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.mvKey === 'wave' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تموجية $1.9+0.85\\sin(1.45x)$</button>
          <button type="button" data-m10-mv="log" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.mvKey === 'log' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">لوغاريتمية $\\ln(x+1)+0.7$</button>
          <button type="button" data-m10-mv="bell" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.mvKey === 'bell' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">أسّية جرسية $0.6+2.2e^{-0.35(x-2.2)^2}$</button>
        `;
        legend.innerHTML = `
          <span>المستطيل الذهبي ذو الارتفاع <bdi class="math-inline" dir="ltr">$\\mu$</bdi> يكافئ مساحة التكامل <bdi class="math-inline" dir="ltr">$\\mu(b-a) = \\int_a^b f(x)\\,dx$</bdi></span>
          <span class="text-emerald-300" dir="ltr">${p.title}</span>
        `;
        sliderLabel.innerHTML = 'نهاية القطعة $[a, b]$ حيث $b \\in [1.2,\\; 4.4]$:';
        metricsGrid.innerHTML = [
          metricCard('القيمة المتوسطة $\\mu$', 'm10M1', '0.000', 'text-amber-300'),
          metricCard('نقطة التحقيق $c \\in [a,b]$ ($f(c)=\\mu$)', 'm10M2', 'c = 0.00', 'text-cyan-300'),
          metricCard('الحد الأدنى $m(b-a)$', 'm10M3', '0.000', 'text-emerald-300'),
          metricCard('الحد الأقصى $M(b-a)$', 'm10M4', '0.000', 'text-rose-300')
        ].join('');
        ruleBox.innerHTML = `
          <div class="font-bold text-emerald-300">📌 متفاوتة القيمة المتوسطة ($a \\lt b$):</div>
          <p>• إذا كان $m \\le f(x) \\le M$ على $[a, b]$، فإن $m(b-a) \\le \\int_a^b f(x)\\,dx \\le M(b-a)$.</p>
          <p>• وباتصال $f$، توجد نقطة $c \\in [a, b]$ على الأقل تحقق $f(c) = \\mu = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$.</p>
        `;
      } else if (state.mode === 'between-curves') {
        const p = PAIR_PRESETS[state.pairKey];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">زوجا المنحنيات:</span>
          <button type="button" data-m10-uv="xexp" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.pairKey === 'xexp' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$x e^{-0.35x}$ و $0.38x^2 e^{-0.35x}$</button>
          <button type="button" data-m10-uv="trig" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.pairKey === 'trig' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\cos$ ومستقيم مائل</button>
          <button type="button" data-m10-uv="sqrt" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.pairKey === 'sqrt' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\sqrt{x}$ ومستقيم $0.52x$</button>
        `;
        legend.innerHTML = `
          <span>حساب $\\mathcal{A} = (\\int_a^b |f(x)-g(x)|\\,dx)\\cdot \\text{u.a}$ مع تقسيم شال عند تقاطع $(C_f)$ و $(C_g)$</span>
          <span class="text-amber-300" dir="ltr">${p.tag}</span>
        `;
        sliderLabel.innerHTML = 'وحدة المعلم $\\|\\vec{i}\\| = \\|\\vec{j}\\| \\in [1.0,\\; 3.0]\\text{ cm}$:';
        metricsGrid.innerHTML = [
          metricCard('التكامل العددي $\\int_a^b |f - g|\\,dx$', 'm10M1', '0.000', 'text-cyan-300'),
          metricCard('المساحة الفعلية بـ $\\text{cm}^2$', 'm10M2', '$0.00\\text{ cm}^2$', 'text-amber-300'),
          metricCard('وحدة المساحة $\\text{u.a} = k^2$', 'm10M3', '$4.00\\text{ cm}^2$', 'text-emerald-300'),
          metricCard('التكامل الجبري $\\int_a^b (f - g)\\,dx$', 'm10M4', '0.000', 'text-purple-300')
        ].join('');
        ruleBox.innerHTML = `
          <div class="font-bold text-amber-300">📌 حيلة الوحدة والوضع النسبي:</div>
          <p>• إذا تغيّرت وحدة المعلم من $1\\text{ cm}$ إلى $k\\text{ cm}$ فإن المساحة تُضرب في <b>$\\text{u.a} = k^2\\text{ cm}^2$</b> (فمثلاً $k=2\\text{ cm} \\implies \\text{u.a}=4\\text{ cm}^2$).</p>
          <p>• انتبه أن $\\int_a^b |f-g|$ يجمع المساحتين عند التقاطع بينما $\\int_a^b (f-g)$ يطرح إحداهما من الأخرى!</p>
        `;
      } else {
        const p = REV_PRESETS[state.revKey];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الدالة المولّدة:</span>
          <button type="button" data-m10-rev="cone" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.revKey === 'cone' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">مستقيم مائل (مخروط)</button>
          <button type="button" data-m10-rev="trig" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.revKey === 'trig' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">جيب تمام (مزهرية)</button>
          <button type="button" data-m10-rev="root" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.revKey === 'root' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\sqrt{0.7x+0.35}$ (مكافئ)</button>
        `;
        legend.innerHTML = `
          <span>دوران القوس حول $(Ox)$: تجميع أقراص مساحة مقطعها <bdi class="math-inline" dir="ltr">$S(x) = \\pi [f(x)]^2$</bdi></span>
          <span class="text-purple-300" dir="ltr">${p.title}</span>
        `;
        sliderLabel.innerHTML = 'الحد العلوي للمجسم $b \\in [0.8,\\; 3.8]$:';
        metricsGrid.innerHTML = [
          metricCard('معامل $\\int_a^b [f(x)]^2\\,dx$', 'm10M1', '0.000', 'text-purple-300'),
          metricCard('الحجم بوحدة $\\text{u.v}$', 'm10M2', '$0.000\\text{ u.v}$', 'text-cyan-300'),
          metricCard('الحجم بالـ $\\text{cm}^3$ (بمعلم $2\\text{ cm}$)', 'm10M3', '$0.00\\text{ cm}^3$', 'text-amber-300'),
          metricCard('شعاع القرص الأخير $r = f(b)$', 'm10M4', '0.000', 'text-emerald-300')
        ].join('');
        ruleBox.innerHTML = `
          <div class="font-bold text-purple-300">📌 حجم مجسم الدوران حول $(Ox)$:</div>
          <p>• الصيغة الرسمية: $V = \\left(\\pi\\int_a^b [f(x)]^2\\,dx\\right)\\cdot\\text{u.v}$، حيث $\\text{u.v} = \\|\\vec{i}\\|\\times\\|\\vec{j}\\|\\times\\|\\vec{k}\\|$.</p>
          <p>• بمعلم وحدته $2\\text{ cm}$ تصير $\\text{u.v} = 8\\text{ cm}^3$؛ لاحظ كيف تنمو الأقراص تدريجياً عند تحريك $b$.</p>
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);

      const m1 = hostEl.querySelector('#m10M1');
      const m2 = hostEl.querySelector('#m10M2');
      const m3 = hostEl.querySelector('#m10M3');
      const m4 = hostEl.querySelector('#m10M4');

      if (state.mode === 'signed-area') {
        const p = SIGNED_PRESETS[state.signedKey];
        const a = p.a;
        const b = state.signedB;
        const plane = c.createPlane(W, H, { originX: 70, originY: 208, scaleX: 118, scaleY: 64 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 5, xStep: 0.5, yMin: -2.5, yMax: 3.0, yStep: 1 });
        c.drawAxes(ctx, plane);

        shadeSignedRegion(ctx, plane, p.fn, a, b);
        c.plotCurve(ctx, plane, p.fn, -0.2, 4.75, { color: '#22d3ee', lineWidth: 3 });

        c.drawLine(ctx, plane, a, 0, a, p.fn(a), { color: '#94a3b8', lineWidth: 1.8, dash: [4, 4] });
        c.drawLine(ctx, plane, b, 0, b, p.fn(b), { color: '#fbbf24', lineWidth: 2, dash: [5, 4] });
        c.drawPoint(ctx, plane, a, 0, { fill: '#94a3b8', radius: 5 });
        c.drawPoint(ctx, plane, b, 0, { fill: '#fbbf24', radius: 6 });
        c.drawPoint(ctx, plane, b, p.fn(b), { fill: '#22d3ee', radius: 5 });

        const valSigned = simpson(p.fn, a, b);
        const valAbs = simpson((x) => Math.abs(p.fn(x)), a, b);
        const valPos = simpson((x) => Math.max(0, p.fn(x)), a, b);
        const valNeg = -simpson((x) => Math.max(0, -p.fn(x)), a, b);

        c.drawLabel(ctx, `$a = ${a.toFixed(1)}$`, plane.toPxX(a), plane.originY + 18, { color: '#cbd5e1', align: 'center' });
        c.drawLabel(ctx, `$b = ${b.toFixed(2)}$`, plane.toPxX(b), plane.originY + 18, { color: '#fde68a', align: 'center' });
        c.drawLabel(ctx, '$O$', plane.originX - 16, plane.originY + 16, { color: '#64748b' });
        c.drawLabel(ctx, 'مساحة موجبة ($\\gt 0$)', 95, 34, { color: '#67e8f9' });
        c.drawLabel(ctx, 'مساحة سالبة ($\\lt 0$)', 95, 52, { color: '#fda4af' });

        api.renderTex(sliderVal, `b = ${b.toFixed(2)}`);
        api.renderTex(statusEq, `a = ${a.toFixed(1)},\\; b = ${b.toFixed(2)} \\;\\mid\\; \\int = ${valSigned >= 0 ? '+' : ''}${valSigned.toFixed(3)}`);
        if (m1) m1.textContent = `${valSigned >= 0 ? '+' : ''}${valSigned.toFixed(3)}`;
        if (m2) api.renderTex(m2, `${valAbs.toFixed(3)}\\text{ u.a}`);
        if (m3) m3.textContent = `+${valPos.toFixed(3)}`;
        if (m4) m4.textContent = `${valNeg.toFixed(3)}`;
        api.setMathHtml(banner, Math.abs(valNeg) > 0.05
          ? `<div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-bold">⚖️ تنبيه شال: توجد منطقة سالبة ($ ${valNeg.toFixed(3)}$) تقلّص التكامل الجبري مقارنة بالمساحة $ ${valAbs.toFixed(3)}$!</div>`
          : `<div class="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-300 font-bold">✅ الدالة موجبة بالكامل على $[${a.toFixed(1)}, ${b.toFixed(2)}]$: التكامل الجبري يتطابق مع المساحة الهندسية.</div>`);
      } else if (state.mode === 'mean-value') {
        const p = MV_PRESETS[state.mvKey];
        const a = p.a;
        const b = state.mvB;
        const plane = c.createPlane(W, H, { originX: 70, originY: 325, scaleX: 118, scaleY: 78 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 5, xStep: 0.5, yMin: 0, yMax: 4, yStep: 1 });
        c.drawAxes(ctx, plane);

        const integral = simpson(p.fn, a, b);
        const mu = integral / (b - a);
        const { m, M } = scanBounds(p.fn, a, b);
        const cxPt = findFirstCrossing(p.fn, mu, a, b);

        // Shaded function integral
        shadeSignedRegion(ctx, plane, p.fn, a, b);

        // Mean rectangle outline and translucent gold fill
        const rx = plane.toPxX(a);
        const ry = plane.toPxY(mu);
        const rw = plane.toPxX(b) - rx;
        const rh = plane.originY - ry;
        ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(rx, ry, rw, rh);
        ctx.setLineDash([]);

        c.drawLine(ctx, plane, 0, M, b + 0.25, M, { color: '#fb7185', lineWidth: 1.4, dash: [4, 4] });
        c.drawLine(ctx, plane, 0, m, b + 0.25, m, { color: '#34d399', lineWidth: 1.4, dash: [4, 4] });

        c.plotCurve(ctx, plane, p.fn, -0.1, 4.65, { color: '#34d399', lineWidth: 3 });
        c.drawProjections(ctx, plane, cxPt, mu, { color: '#fbbf24' });
        c.drawPoint(ctx, plane, cxPt, mu, { fill: '#fbbf24', radius: 6.5 });
        c.drawPoint(ctx, plane, cxPt, 0, { fill: '#22d3ee', radius: 4.5 });

        c.drawLabel(ctx, `$M = ${M.toFixed(2)}$`, 14, plane.toPxY(M) + 4, { color: '#fda4af' });
        c.drawLabel(ctx, `$\\mu = ${mu.toFixed(2)}$`, 12, plane.toPxY(mu) + 4, { color: '#fde68a' });
        c.drawLabel(ctx, `$m = ${m.toFixed(2)}$`, 14, plane.toPxY(m) + 4, { color: '#6ee7b7' });
        c.drawLabel(ctx, `$c = ${cxPt.toFixed(2)}$`, plane.toPxX(cxPt), plane.originY + 20, { color: '#67e8f9', align: 'center' });
        c.drawLabel(ctx, `$b = ${b.toFixed(2)}$`, plane.toPxX(b), plane.originY + 20, { color: '#cbd5e1', align: 'center' });

        api.renderTex(sliderVal, `b = ${b.toFixed(2)}`);
        api.renderTex(statusEq, `\\mu = ${mu.toFixed(3)} \\;\\mid\\; \\int = ${integral.toFixed(3)} \\;\\mid\\; c = ${cxPt.toFixed(2)}`);
        if (m1) m1.textContent = mu.toFixed(3);
        if (m2) api.renderTex(m2, `c = ${cxPt.toFixed(2)}`);
        if (m3) m3.textContent = (m * (b - a)).toFixed(3);
        if (m4) m4.textContent = (M * (b - a)).toFixed(3);
        api.setMathHtml(banner, `<div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-bold">📐 الحصر متحقق: $ ${(m * (b - a)).toFixed(2)} \\le ${integral.toFixed(2)} \\le ${(M * (b - a)).toFixed(2)}$ و $f(${cxPt.toFixed(2)}) = ${mu.toFixed(2)}$</div>`);
      } else if (state.mode === 'between-curves') {
        const p = PAIR_PRESETS[state.pairKey];
        const k = state.pairScaleCm;
        const plane = c.createPlane(W, H, { originX: 70, originY: 322, scaleX: 118, scaleY: 94 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 5, xStep: 0.5, yMin: 0, yMax: 3.5, yStep: 0.5 });
        c.drawAxes(ctx, plane);

        shadeBetweenRegion(ctx, plane, p.f, p.g, p.a, p.b);
        c.plotCurve(ctx, plane, p.f, p.a, p.b + 0.15, { color: '#22d3ee', lineWidth: 3 });
        c.plotCurve(ctx, plane, p.g, p.a, p.b + 0.15, { color: '#fbbf24', lineWidth: 2.6 });

        const cCross = findFirstCrossing((x) => p.f(x) - p.g(x), 0, p.a + 0.05, p.b);
        c.drawLine(ctx, plane, cCross, 0, cCross, p.f(cCross), { color: '#ffffff', lineWidth: 1.2, dash: [4, 4] });
        c.drawPoint(ctx, plane, cCross, p.f(cCross), { fill: '#ffffff', stroke: '#fbbf24', radius: 5.5 });

        const intAbs = simpson((x) => Math.abs(p.f(x) - p.g(x)), p.a, p.b);
        const intRaw = simpson((x) => p.f(x) - p.g(x), p.a, p.b);
        const ua = k * k;
        const areaCm2 = intAbs * ua;

        c.drawLabel(ctx, '$(C_f)$', plane.toPxX(p.b) - 45, plane.toPxY(p.f(p.b)) - 14, { color: '#67e8f9' });
        c.drawLabel(ctx, '$(C_g)$', plane.toPxX(p.b) - 45, plane.toPxY(p.g(p.b)) - 12, { color: '#fde68a' });
        c.drawLabel(ctx, `$c = ${cCross.toFixed(2)}$`, plane.toPxX(cCross), plane.originY + 20, { color: '#fde68a', align: 'center' });
        c.drawLabel(ctx, `$\\text{u.a} = ${ua.toFixed(2)}\\text{ cm}^2$`, W - 16, 32, { color: '#6ee7b7', align: 'right' });

        api.renderTex(sliderVal, `\\|\\vec{i}\\| = \\|\\vec{j}\\| = ${k.toFixed(2)}\\text{ cm}`);
        api.renderTex(statusEq, `\\text{u.a} = ${ua.toFixed(2)}\\text{ cm}^2 \\;\\mid\\; \\mathcal{A} = ${areaCm2.toFixed(2)}\\text{ cm}^2`);
        if (m1) api.renderTex(m1, `${intAbs.toFixed(3)}\\text{ u.a}`);
        if (m2) api.renderTex(m2, `${areaCm2.toFixed(2)}\\text{ cm}^2`);
        if (m3) api.renderTex(m3, `${ua.toFixed(2)}\\text{ cm}^2`);
        if (m4) m4.textContent = `${intRaw >= 0 ? '+' : ''}${intRaw.toFixed(3)}`;
        api.setMathHtml(banner, `<div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-bold">📏 بوحدة رسم $ ${k.toFixed(2)}\\text{ cm}$: المساحة $= ${intAbs.toFixed(3)} \\times ${ua.toFixed(2)} = ${areaCm2.toFixed(2)}\\text{ cm}^2$ (تقسيم شال عند $c = ${cCross.toFixed(2)}$)</div>`);
      } else {
        const p = REV_PRESETS[state.revKey];
        const a = p.a;
        const b = state.revB;
        const plane = c.createPlane(W, H, { originX: 70, originY: 198, scaleX: 125, scaleY: 66 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 4.5, xStep: 0.5, yMin: -2.5, yMax: 2.5, yStep: 1 });

        // Axis of revolution (Ox)
        c.drawLine(ctx, plane, -0.3, 0, 4.6, 0, { color: '#64748b', lineWidth: 1.8, dash: [6, 4] });
        c.drawAxes(ctx, plane, { color: '#334155' });

        // Shaded revolved profile
        ctx.fillStyle = 'rgba(168, 85, 247, 0.16)';
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const x = a + ((b - a) * i) / 80;
          const px = plane.toPxX(x);
          const py = plane.toPxY(p.fn(x));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        for (let i = 80; i >= 0; i--) {
          const x = a + ((b - a) * i) / 80;
          ctx.lineTo(plane.toPxX(x), plane.toPxY(-p.fn(x)));
        }
        ctx.closePath();
        ctx.fill();

        // Isometric cross-section ellipses
        const numDiscs = 7;
        for (let i = 0; i <= numDiscs; i++) {
          const x = a + ((b - a) * i) / numDiscs;
          const ryPx = Math.abs(plane.originY - plane.toPxY(p.fn(x)));
          const rxPx = Math.max(8, ryPx * 0.24);
          const isEnd = i === numDiscs;
          ctx.save();
          ctx.strokeStyle = isEnd ? '#fbbf24' : 'rgba(192, 132, 252, 0.65)';
          ctx.fillStyle = isEnd ? 'rgba(251, 191, 36, 0.20)' : 'rgba(168, 85, 247, 0.08)';
          ctx.lineWidth = isEnd ? 2.4 : 1.3;
          ctx.beginPath();
          ctx.ellipse(plane.toPxX(x), plane.originY, rxPx, ryPx, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Top curve f(x) & reflected curve -f(x)
        c.plotCurve(ctx, plane, p.fn, a, b, { color: '#34d399', lineWidth: 3 });
        c.plotCurve(ctx, plane, (x) => -p.fn(x), a, b, { color: '#10b981', lineWidth: 1.8, dash: [5, 4] });
        c.drawLine(ctx, plane, b, 0, b, p.fn(b), { color: '#fde68a', lineWidth: 2 });
        c.drawPoint(ctx, plane, b, p.fn(b), { fill: '#fbbf24', radius: 5.5 });

        const intF2 = simpson((x) => p.fn(x) * p.fn(x), a, b);
        const volUv = Math.PI * intF2;
        const volCm3 = volUv * 8;
        const rEnd = p.fn(b);

        c.drawLabel(ctx, `$a = ${a.toFixed(1)}$`, plane.toPxX(a), plane.originY + 20, { color: '#cbd5e1', align: 'center' });
        c.drawLabel(ctx, `$b = ${b.toFixed(2)}$`, plane.toPxX(b), plane.originY + 20, { color: '#fde68a', align: 'center' });
        c.drawLabel(ctx, `$r = ${rEnd.toFixed(2)}$`, plane.toPxX(b) + 8, plane.toPxY(0.5 * rEnd), { color: '#fde68a' });
        c.drawLabel(ctx, '$(Ox)$ محور الدوران', W - 16, plane.originY - 12, { color: '#94a3b8', align: 'right' });

        api.renderTex(sliderVal, `b = ${b.toFixed(2)}`);
        api.renderTex(statusEq, `V = ${volUv.toFixed(2)}\\text{ u.v} \\;\\mid\\; ${volCm3.toFixed(1)}\\text{ cm}^3\\;(2\\text{ cm})`);
        if (m1) m1.textContent = intF2.toFixed(3);
        if (m2) api.renderTex(m2, `${volUv.toFixed(3)}\\text{ u.v}`);
        if (m3) api.renderTex(m3, `${volCm3.toFixed(2)}\\text{ cm}^3`);
        if (m4) m4.textContent = rEnd.toFixed(3);
        api.setMathHtml(banner, `<div class="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs text-purple-300 font-bold">🌀 الحجم المولد حول $(Ox)$: $V = \\pi(${intF2.toFixed(2)})\\cdot 8 = ${volCm3.toFixed(1)}\\text{ cm}^3$ (عند $\\|\\vec{i}\\|=2\\text{ cm}$)</div>`);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'signed-area') {
        slider.min = 0.6; slider.max = 4.4; slider.step = 0.05; slider.value = state.signedB.toFixed(2);
      } else if (modeId === 'mean-value') {
        slider.min = 1.2; slider.max = 4.4; slider.step = 0.05; slider.value = state.mvB.toFixed(2);
      } else if (modeId === 'between-curves') {
        slider.min = 1.0; slider.max = 3.0; slider.step = 0.1; slider.value = state.pairScaleCm.toFixed(2);
      } else {
        slider.min = 0.8; slider.max = 3.8; slider.step = 0.05; slider.value = state.revB.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-m10-mode]');
      if (mBtn) return setMode(mBtn.dataset.m10Mode);

      const fBtn = e.target.closest('[data-m10-f]');
      if (fBtn) {
        state.signedKey = fBtn.dataset.m10F;
        syncChrome();
        return drawFrame();
      }

      const mvBtn = e.target.closest('[data-m10-mv]');
      if (mvBtn) {
        state.mvKey = mvBtn.dataset.m10Mv;
        syncChrome();
        return drawFrame();
      }

      const uvBtn = e.target.closest('[data-m10-uv]');
      if (uvBtn) {
        state.pairKey = uvBtn.dataset.m10Uv;
        syncChrome();
        return drawFrame();
      }

      const revBtn = e.target.closest('[data-m10-rev]');
      if (revBtn) {
        state.revKey = revBtn.dataset.m10Rev;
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
      state.signedKey = 'sin';
      state.signedB = 3.8;
      state.mvKey = 'wave';
      state.mvB = 3.4;
      state.pairKey = 'xexp';
      state.pairScaleCm = 2.0;
      state.revKey = 'cone';
      state.revB = 2.8;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'signed-area') state.signedB = v;
      else if (state.mode === 'mean-value') state.mvB = v;
      else if (state.mode === 'between-curves') state.pairScaleCm = v;
      else state.revB = v;
      drawFrame();
    });

    hostEl._m10SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('signed-area');
  }

  global.EulerAcademy.registerSimulator('math-10', { mount });
})(window);
