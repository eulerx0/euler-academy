/**
 * Euler Academy — Interactive 4-Mode Vertical Fall & Fluid Friction Laboratory (Physics Lesson 11 — 2BAC PC)
 * (1. Fall in Viscous Fluid: Weight P, Archimedes Thrust FA, Fluid Friction f & Permanent Regime v_lim,
 *  2. Linear Model (n=1: 0.63*v_lim at tau) vs Quadratic Model (n=2: 0.76*v_lim at tau),
 *  3. Euler Iterative Numerical Method (a_i = A - B v_i^n, v_{i+1} = v_i + a_i * dt) vs Exact Solution,
 *  4. Vertical Free Fall (P only): Downward Drop vs Upward Throw & Sommet S where v=0, a=-g != 0)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'fluid-fall', label: '1. السقوط في مائع والقوى', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'n1-vs-n2', label: '2. الاحتكاك الخطي مقابل التربيعي', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'euler-step', label: '3. طريقة أولير وخطوة $\\Delta t$', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'free-fall', label: '4. السقوط الحر والقذف الصاعد', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const FLUID_PRESETS = {
    air: { A: 10.0, B: 1.0, rhoFrac: 0.0, label: 'هواء (بدون دافعة: $a_0=10$)' },
    water: { A: 6.0, B: 1.5, rhoFrac: 0.40, label: 'ماء ($\\rho_f/\\rho_s=0.40$)' },
    oil: { A: 4.0, B: 2.0, rhoFrac: 0.60, label: 'زيت ($\\rho_f/\\rho_s=0.60$)' }
  };

  const FF_PRESETS = {
    vac: { v0: 0, z0: 0, az: 10, tMax: 2.4, dir: 'down', label: 'سقوط حر ($Oz\\downarrow$, $v_0=0$)' },
    up0: { v0: 15, z0: 0, az: -10, tMax: 3.0, dir: 'up', label: 'قذف صاعد ($Oz\\uparrow$, $z_0=0$)' },
    balc: { v0: 14, z0: 3, az: -10, tMax: 3.0, dir: 'up', label: 'من شرفة ($z_0=3\\text{ m}, v_0=14$)' }
  };

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  function drawArrow2d(ctx, x1, y1, x2, y2, col, lw = 2.4) {
    const len = Math.hypot(x2 - x1, y2 - y1);
    if (len < 2) return;
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = Math.min(9, len * 0.35);
    ctx.save();
    ctx.strokeStyle = col;
    ctx.fillStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - Math.PI / 6), y2 - hl * Math.sin(ang - Math.PI / 6));
    ctx.lineTo(x2 - hl * Math.cos(ang + Math.PI / 6), y2 - hl * Math.sin(ang + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function mount(hostEl, api) {
    const state = {
      mode: 'fluid-fall',
      fluidKey: 'water', // 'air' | 'water' | 'oil'
      timeFluid: 0.50, // [0 .. 3.0] s
      modKey: 'both', // 'both' | 'lin' | 'quad'
      vLimMod: 12.0, // [4.0 .. 20.0] m/s with a0 = 8.0
      dtKey: 'med', // 'fine' (0.1) | 'med' (0.25) | 'coarse' (0.5)
      eulerStepsMax: 6, // [1 .. 10]
      ffKey: 'balc', // 'vac' | 'up0' | 'balc'
      timeFf: 1.40, // [0 .. 3.0] s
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
                مختبر السقوط الرأسي • الفيزياء الدرس 11
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Chute Fluide, Frottement, Euler &amp; Chute Libre (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي القوى المائعة $(P, F_A, f)$، الاحتكاك الخطي مقابل التربيعي ($n=1,2$)، طريقة أولير التكرارية، والسقوط الحر
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p11-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p11SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p11Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p11Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p11PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p11ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p11StatusEq" class="text-xs font-mono text-amber-300" dir="ltr">a0 = 6.00 m/s^2 | v_lim = 4.00 m/s</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p11SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p11SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p11Slider" min="0" max="3" step="0.05" value="0.5" class="w-full accent-amber-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p11MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p11Banner"></div>
            <div id="p11RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p11Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p11SubBar');
    const legend = hostEl.querySelector('#p11Legend');
    const playBtn = hostEl.querySelector('#p11PlayBtn');
    const resetBtn = hostEl.querySelector('#p11ResetBtn');
    const statusEq = hostEl.querySelector('#p11StatusEq');
    const slider = hostEl.querySelector('#p11Slider');
    const sliderLabel = hostEl.querySelector('#p11SliderLabel');
    const sliderVal = hostEl.querySelector('#p11SliderVal');
    const metricsGrid = hostEl.querySelector('#p11MetricsGrid');
    const banner = hostEl.querySelector('#p11Banner');
    const ruleBox = hostEl.querySelector('#p11RuleBox');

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

      if (state.mode === 'fluid-fall') {
        state.timeFluid += dt * 0.75;
        if (state.timeFluid > 3.0) state.timeFluid = 0;
        slider.value = state.timeFluid.toFixed(2);
      } else if (state.mode === 'n1-vs-n2') {
        state.vLimMod += dt * 4.0;
        if (state.vLimMod > 20.0) state.vLimMod = 4.0;
        slider.value = state.vLimMod.toFixed(1);
      } else if (state.mode === 'euler-step') {
        state.eulerStepsMax += dt * 3.0;
        if (state.eulerStepsMax > 10) state.eulerStepsMax = 1;
        slider.value = Math.round(state.eulerStepsMax);
      } else {
        const f = FF_PRESETS[state.ffKey];
        state.timeFf += dt * 0.85;
        if (state.timeFf > f.tMax) state.timeFf = 0;
        slider.value = state.timeFf.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p11-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'fluid-fall') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">وسط السقوط ($g=10\\text{ m/s}^2$):</span>
          ${Object.entries(FLUID_PRESETS).map(([k, p]) => `
            <button type="button" data-p11-fluid="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.fluidKey === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>تطور القوى $\\vec{P}, \\vec{F}_A, \\vec{f}(t)$ ومنحنى السرعة $v_G(t)$ نحو النظام الدائم</span>
          <span class="text-amber-300 font-semibold" dir="ltr">$t \\in [0,\\; 3.0\\text{ s}]$</span>
        `;
        sliderLabel.innerHTML = 'اللحظة الزمنية $t$ (ثانية):';
        metricsGrid.innerHTML = [
          metricCard('التسارع البدئي $a_0$:', 'p11Val_a0', '6.00 m/s^2', 'text-amber-300'),
          metricCard('التسارع اللحظي $a(t)$:', 'p11Val_at', '2.83 m/s^2', 'text-rose-300'),
          metricCard('السرعة اللحظية $v(t)$:', 'p11Val_vt', '2.11 m/s', 'text-cyan-300'),
          metricCard('السرعة الحدية $v_\\ell$:', 'p11Val_vlim', '4.00 m/s', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>🌊</span> <span>مع تزايد $v(t)$ تنمو قوة الاحتكاك $f=kv$ حتى تتساوى $F_A + f_\\ell = P$ فيبلغ الجسم النظام الدائم ($a=0, v=v_\\ell$)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>قانون التسارع البدئي والزمن المميز:</b><br/>
          <bdi class="math-inline" dir="ltr">$a_0 = A = g\\left(1 - \\frac{\\rho_f}{\\rho_s}\\right)$</bdi> و <bdi class="math-inline" dir="ltr">$\\tau = \\frac{v_\\ell}{a_0} = \\frac{1}{B}$</bdi> (لحظة تقاطع مماس الصفر مع $v_\\ell$).
        `;
      } else if (state.mode === 'n1-vs-n2') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">النموذج الحركي ($a_0=8.0\\text{ m/s}^2$):</span>
          <button type="button" data-p11-mod="both" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.modKey === 'both' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">مقارنة $n=1$ و $n=2$</button>
          <button type="button" data-p11-mod="lin" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.modKey === 'lin' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">خطي ($n=1$: $f=kv$)</button>
          <button type="button" data-p11-mod="quad" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.modKey === 'quad' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تربيعي ($n=2$: $f=kv^2$)</button>
        `;
        legend.innerHTML = `
          <span>مقارنة النموذج الخطي ($n=1$) والتربيعي ($n=2$) بنفس $a_0$ و $v_\\ell$ عند اللحظة $t = \\tau$</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$0.63\\,v_{\\text{lim}}$ vs $0.76\\,v_{\\text{lim}}$ at $\\tau$</span>
        `;
        sliderLabel.innerHTML = 'السرعة الحدية المستهدفة $v_\\ell$ ($\\text{m}\\cdot\\text{s}^{-1}$):';
        metricsGrid.innerHTML = [
          metricCard('الزمن المميز المشترك $\\tau$:', 'p11Val_tau', '1.50 s', 'text-amber-300'),
          metricCard('سرعة $n=1$ عند $\\tau$:', 'p11Val_v1tau', '7.59 m/s (63%)', 'text-cyan-300'),
          metricCard('سرعة $n=2$ عند $\\tau$:', 'p11Val_v2tau', '9.14 m/s (76%)', 'text-purple-300'),
          metricCard('وحدة معامل الاحتكاك $k$:', 'p11Val_kunit', 'kg/s أو kg/m', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>⚠️</span> <span>القاعدة الذهبية: يتقاطع المماس عند $t=0$ مع $v_\\ell$ دائماً عند $\\tau = \\frac{v_\\ell}{a_0}$، لكن قاعدة <b>$v(\\tau) = 0.63\\,v_\\ell$</b> تخص <b>$n=1$ فقط</b>!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>تحديد $n$ و $B$ من المعادلة التفاضلية:</b><br/>
          في النظام الدائم $B = \\frac{A}{v_\\ell^n}$: لـ $n=1$ فـ $[B]=\\mathrm{T}^{-1}$، بينما لـ $n=2$ فـ $[B]=\\mathrm{L}^{-1}$ و $[k]=\\mathrm{M}\\mathrm{L}^{-1}$.
        `;
      } else if (state.mode === 'euler-step') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">خطوة الحساب $\\Delta t$ ($\\frac{dv}{dt} = 10 - 1.25 v$):</span>
          <button type="button" data-p11-dt="fine" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.dtKey === 'fine' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">دقيقة $\\Delta t=0.10\\text{ s}$</button>
          <button type="button" data-p11-dt="med" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.dtKey === 'med' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">متوسطة $\\Delta t=0.25\\text{ s}$</button>
          <button type="button" data-p11-dt="coarse" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.dtKey === 'coarse' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">كبيرة $\\Delta t=0.50\\text{ s}$</button>
        `;
        legend.innerHTML = `
          <span>التقريب التكراري لأولير ($v_{i+1} = v_i + a_i\\Delta t$) مقابل الحل التحليلي المضبوط ($v_\\ell = 8.0\\text{ m/s}$)</span>
          <span class="text-emerald-300 font-semibold" dir="ltr">$a_i = 10 - 1.25\\,v_i$</span>
        `;
        sliderLabel.innerHTML = 'عدد خطوات الحساب التكرارية المنجزة ($i$):';
        metricsGrid.innerHTML = [
          metricCard('اللحظة الأخيرة $t_i$:', 'p11Val_ti', '1.50 s', 'text-amber-300'),
          metricCard('أولير التقريبي $v_i$:', 'p11Val_veul', '7.28 m/s', 'text-emerald-300'),
          metricCard('المضبوط $v_{\\text{exact}}(t_i)$:', 'p11Val_vex', '6.77 m/s', 'text-cyan-300'),
          metricCard('التسارع التالي $a_i$:', 'p11Val_ai', '0.90 m/s^2', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🧮</span> <span>كلما صغرت خطوة الحساب $\\Delta t$ (مثلاً $\\Delta t = 0.10\\text{ s} \\ll \\tau = 0.80\\text{ s}$)، تطابق منحنى أولير مع المنحنى المضبوط!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>علاقتا طريقة أولير:</b><br/>
          1) نُحدّث التسارع من السرعة الحالية: <bdi class="math-inline" dir="ltr">$a_i = A - B v_i^n$</bdi><br/>
          2) نستنتج السرعة الموالية: <bdi class="math-inline" dir="ltr">$v_{i+1} = v_i + a_i\\Delta t$</bdi>.
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">تجربة السقوط الحر ($g=10\\text{ m/s}^2$):</span>
          ${Object.entries(FF_PRESETS).map(([k, p]) => `
            <button type="button" data-p11-ff="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.ffKey === k ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>حركة جسم خاضع لوزنه فقط ($a_z = \\pm g$) ومراقبة الذروة $S$ ($v_S=0,\\; a_S=-g \\neq 0$)</span>
          <span class="text-purple-300 font-semibold" dir="ltr">Chute Libre : $a_G = g$ (cst)</span>
        `;
        sliderLabel.innerHTML = 'اللحظة الزمنية $t$ (ثانية):';
        metricsGrid.innerHTML = [
          metricCard('الأنسوب اللحظي $z(t)$:', 'p11Val_z', '12.80 m', 'text-purple-300'),
          metricCard('السرعة الجبرية $v_z(t)$:', 'p11Val_vz', '0.00 m/s', 'text-cyan-300'),
          metricCard('التسارع الثابت $a_z$:', 'p11Val_az', '-10.0 m/s^2', 'text-rose-300'),
          metricCard('حالة الحركة:', 'p11Val_state', 'الذروة S!', 'text-amber-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🪶</span> <span>انتبه في الوطني: عند الذروة $S$ تنعدم <b>السرعة $v_z = 0$ فقط</b>، بينما يبقى التسارع مساوياً لـ <b>$-g = -10\\text{ m/s}^2 \\neq 0$</b>!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلات الزمنية والعلاقة المستقلة عن الزمن:</b><br/>
          <bdi class="math-inline" dir="ltr">$v_z(t) = a_z t + v_{0z}$</bdi>، <bdi class="math-inline" dir="ltr">$z(t) = \\frac{1}{2}a_z t^2 + v_{0z} t + z_0$</bdi>، و <bdi class="math-inline" dir="ltr">$v_B^2 - v_A^2 = 2a_z(z_B - z_A)$</bdi>.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'fluid-fall') {
        const fl = FLUID_PRESETS[state.fluidKey];
        const a0 = fl.A;
        const B = fl.B;
        const vLim = a0 / B;
        const tau = vLim / a0;
        const t = state.timeFluid;
        const vt = vLim * (1 - Math.exp(-t / tau));
        const at = a0 * Math.exp(-t / tau);

        // Left Beaker Column (x: 24..210)
        ctx.fillStyle = state.fluidKey === 'air' ? 'rgba(148,163,184,0.06)' : 'rgba(34,211,238,0.10)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.4;
        ctx.fillRect(36, 40, 160, 310);
        ctx.strokeRect(36, 40, 160, 310);
        c.drawLabel(ctx, state.fluidKey === 'air' ? 'Air ($F_A \\approx 0$)' : 'Fluide visqueux', 116, 30, { color: '#67e8f9', font: 'bold 10.5px monospace', align: 'center' });

        // Sphere vertical travel y in [80..295]
        const fracY = Math.min(1, t / 3.0);
        const sy = 96 + fracY * 195;
        const sx = 116;

        ctx.beginPath();
        ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 158, 11, 0.35)';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fbbf24';
        ctx.stroke();

        // Force arrows proportional to g=10 -> scale 5.5 px per (m/s^2)
        const scF = 5.2;
        drawArrow2d(ctx, sx, sy, sx, sy + 10 * scF, '#22d3ee', 2.6);
        c.drawLabel(ctx, '$\\vec{P}$', sx + 12, sy + 10 * scF, { color: '#67e8f9', font: 'bold 10px monospace' });

        if (fl.rhoFrac > 0) {
          const faLen = 10 * fl.rhoFrac * scF;
          drawArrow2d(ctx, sx - 6, sy, sx - 6, sy - faLen, '#34d399', 2.2);
          c.drawLabel(ctx, '$\\vec{F}_A$', sx - 12, sy - faLen + 4, { color: '#6ee7b7', font: 'bold 9.5px monospace', align: 'right' });
        }

        const fAcc = B * vt;
        if (fAcc > 0.1) {
          const fLen = fAcc * scF;
          drawArrow2d(ctx, sx + 6, sy, sx + 6, sy - fLen, '#fb7185', 2.2);
          c.drawLabel(ctx, '$\\vec{f}$', sx + 14, sy - fLen + 4, { color: '#fda4af', font: 'bold 9.5px monospace' });
        }

        // Right Graph: v(t) on [0..3.0 s] x [0..11 m/s]
        const plane = c.createPlane(W, H, { originX: 256, originY: 325, scaleX: 130, scaleY: 25 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 3.0, xStep: 0.5, yMin: 0, yMax: 11.0, yStep: 2 });
        c.drawLine(ctx, plane, 0, 0, 3.08, 0, { color: '#64748b', lineWidth: 1.5 });
        c.drawLine(ctx, plane, 0, 0, 0, 11.2, { color: '#64748b', lineWidth: 1.5 });

        c.drawLine(ctx, plane, 0, vLim, 3.0, vLim, { color: '#10b981', lineWidth: 1.4, dash: [6, 4] });
        c.drawLabel(ctx, `$v_{\\text{lim}} = ${vLim.toFixed(2)}\\text{ m/s}$`, plane.toPxX(1.6), plane.toPxY(vLim) - 10, { color: '#6ee7b7', font: 'bold 10px monospace' });

        // Tangent at t=0 hitting v_lim at tau
        c.drawLine(ctx, plane, 0, 0, tau, vLim, { color: '#fbbf24', lineWidth: 1.6, dash: [4, 3] });
        c.drawLine(ctx, plane, tau, 0, tau, vLim, { color: '#fbbf24', lineWidth: 1.1, dash: [2, 3] });
        c.drawLabel(ctx, `$\\tau = ${tau.toFixed(2)}\\text{ s}$`, plane.toPxX(tau), plane.toPxY(0) + 16, { color: '#fde68a', font: 'bold 9.5px monospace', align: 'center' });

        c.plotCurve(ctx, plane, (u) => vLim * (1 - Math.exp(-u / tau)), 0, 3.0, { color: '#22d3ee', lineWidth: 2.8, step: 0.04 });
        c.drawPoint(ctx, plane, t, vt, { fill: '#f43f5e', radius: 5.5, stroke: '#ffffff' });
        c.drawLabel(ctx, `$v = ${vt.toFixed(2)}\\text{ m/s}$`, Math.min(plane.toPxX(t) + 10, W - 110), plane.toPxY(vt) - 8, { color: '#ffffff', font: 'bold 10px monospace' });

        api.renderTex(sliderVal, `t = ${t.toFixed(2)}\\text{ s}`);
        api.renderTex(statusEq, `a_0 = ${a0.toFixed(1)} \\;\\mid\\; v_{\\text{lim}} = ${vLim.toFixed(2)} \\;\\mid\\; a(t) = ${at.toFixed(2)}\\text{ m/s}^2`);
        api.renderTex(hostEl.querySelector('#p11Val_a0'), `${a0.toFixed(2)}\\text{ m/s}^2`);
        api.renderTex(hostEl.querySelector('#p11Val_at'), `${at.toFixed(2)}\\text{ m/s}^2`);
        api.renderTex(hostEl.querySelector('#p11Val_vt'), `${vt.toFixed(2)}\\text{ m/s}`);
        api.renderTex(hostEl.querySelector('#p11Val_vlim'), `${vLim.toFixed(2)}\\text{ m/s}`);
      } else if (state.mode === 'n1-vs-n2') {
        const a0 = 8.0;
        const vLim = state.vLimMod;
        const tau = vLim / a0;
        const tMax = Math.max(4.0, tau * 4.2);

        const fn1 = (t) => vLim * (1 - Math.exp(-t / tau));
        const fn2 = (t) => vLim * Math.tanh(t / tau); // Exact analytical solution for dv/dt = a0(1 - (v/v_lim)^2)

        const plane = c.createPlane(W, H, { originX: 66, originY: 325, scaleX: 550 / tMax, scaleY: 265 / 22 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: tMax, xStep: 1.0, yMin: 0, yMax: 22, yStep: 4 });
        c.drawLine(ctx, plane, 0, 0, tMax * 1.02, 0, { color: '#64748b', lineWidth: 1.5 });
        c.drawLine(ctx, plane, 0, 0, 0, 22.5, { color: '#64748b', lineWidth: 1.5 });

        c.drawLine(ctx, plane, 0, vLim, tMax, vLim, { color: '#10b981', lineWidth: 1.5, dash: [6, 4] });
        c.drawLabel(ctx, `$v_{\\text{lim}} = ${vLim.toFixed(1)}\\text{ m/s}$`, plane.toPxX(tMax * 0.62), plane.toPxY(vLim) - 10, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

        // Common initial tangent at t=0 hitting v_lim at tau
        c.drawLine(ctx, plane, 0, 0, tau, vLim, { color: '#fbbf24', lineWidth: 1.7, dash: [4, 2] });
        c.drawLine(ctx, plane, tau, 0, tau, vLim, { color: '#fbbf24', lineWidth: 1.1, dash: [3, 3] });
        c.drawLabel(ctx, `$\\tau = ${tau.toFixed(2)}\\text{ s}$`, plane.toPxX(tau), plane.toPxY(0) + 17, { color: '#fde68a', font: 'bold 10px monospace', align: 'center' });

        if (state.modKey !== 'quad') {
          c.plotCurve(ctx, plane, fn1, 0, tMax, { color: '#22d3ee', lineWidth: 2.8, step: 0.05 });
          c.drawPoint(ctx, plane, tau, fn1(tau), { fill: '#22d3ee', radius: 5, stroke: '#ffffff' });
          c.drawLabel(ctx, '$n=1\\;(63\\%)$', plane.toPxX(tau) + 10, plane.toPxY(fn1(tau)) + 10, { color: '#67e8f9', font: 'bold 10px monospace' });
        }
        if (state.modKey !== 'lin') {
          c.plotCurve(ctx, plane, fn2, 0, tMax, { color: '#c084fc', lineWidth: 2.8, step: 0.05 });
          c.drawPoint(ctx, plane, tau, fn2(tau), { fill: '#c084fc', radius: 5, stroke: '#ffffff' });
          c.drawLabel(ctx, '$n=2\\;(76\\%)$', plane.toPxX(tau) + 10, plane.toPxY(fn2(tau)) - 10, { color: '#e9d5ff', font: 'bold 10px monospace' });
        }

        api.renderTex(sliderVal, `v_{\\text{lim}} = ${vLim.toFixed(1)}\\text{ m/s}`);
        api.renderTex(statusEq, `a_0 = 8.0 \\;\\mid\\; \\tau = ${tau.toFixed(2)}\\text{ s} \\;\\mid\\; v_1(\\tau) = ${fn1(tau).toFixed(2)} \\;\\text{vs}\\; v_2(\\tau) = ${fn2(tau).toFixed(2)}`);
        api.renderTex(hostEl.querySelector('#p11Val_tau'), `${tau.toFixed(2)}\\text{ s}`);
        api.renderTex(hostEl.querySelector('#p11Val_v1tau'), `${fn1(tau).toFixed(2)}\\text{ m/s}\\;(63.2\\%)`);
        api.renderTex(hostEl.querySelector('#p11Val_v2tau'), `${fn2(tau).toFixed(2)}\\text{ m/s}\\;(76.2\\%)`);
        api.setMathHtml(hostEl.querySelector('#p11Val_kunit'), state.modKey === 'lin' ? '$\\text{kg/s}\\; (\\mathrm{M}\\cdot\\mathrm{T}^{-1})$' : state.modKey === 'quad' ? '$\\text{kg/m}\\; (\\mathrm{M}\\cdot\\mathrm{L}^{-1})$' : '$\\text{kg/s} \\;\\mid\\; \\text{kg/m}$');
      } else if (state.mode === 'euler-step') {
        const A = 10.0;
        const B = 1.25;
        const vLim = A / B; // 8.0
        const dt = state.dtKey === 'fine' ? 0.10 : state.dtKey === 'med' ? 0.25 : 0.50;
        const nSteps = Math.round(state.eulerStepsMax);

        // Compute Euler points i = 0..nSteps
        const pts = [{ t: 0, v: 0, a: A }];
        for (let i = 0; i < nSteps; i++) {
          const prev = pts[i];
          const aNext = A - B * prev.v;
          const vNext = prev.v + aNext * dt;
          pts.push({ t: (i + 1) * dt, v: vNext, a: A - B * vNext });
        }
        const lastP = pts[pts.length - 1];
        const tSpan = Math.max(2.6, lastP.t + 0.4);
        const vExLast = vLim * (1 - Math.exp(-B * lastP.t));

        const plane = c.createPlane(W, H, { originX: 66, originY: 325, scaleX: 550 / tSpan, scaleY: 265 / 9.5 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: tSpan, xStep: 0.5, yMin: 0, yMax: 9.5, yStep: 2 });
        c.drawLine(ctx, plane, 0, 0, tSpan * 1.02, 0, { color: '#64748b', lineWidth: 1.5 });
        c.drawLine(ctx, plane, 0, 0, 0, 9.8, { color: '#64748b', lineWidth: 1.5 });

        c.drawLine(ctx, plane, 0, vLim, tSpan, vLim, { color: '#38bdf8', lineWidth: 1.2, dash: [5, 4] });
        c.drawLabel(ctx, '$v_{\\text{lim}} = 8.0\\text{ m/s}$', plane.toPxX(tSpan * 0.65), plane.toPxY(vLim) - 8, { color: '#67e8f9', font: 'bold 10px monospace' });

        // Exact curve
        c.plotCurve(ctx, plane, (t) => vLim * (1 - Math.exp(-B * t)), 0, tSpan, { color: '#22d3ee', lineWidth: 2.2, dash: [4, 3], step: 0.04 });

        // Euler polyline & nodes
        ctx.save();
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        pts.forEach((p, idx) => {
          const px = plane.toPxX(p.t);
          const py = plane.toPxY(p.v);
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.restore();

        pts.forEach((p) => {
          c.drawPoint(ctx, plane, p.t, p.v, { fill: '#f59e0b', radius: 4.5, stroke: '#ffffff' });
        });
        c.drawLabel(ctx, `Euler ($i = ${nSteps}$): $ ${lastP.v.toFixed(2)}$`, Math.min(plane.toPxX(lastP.t) + 8, W - 155), plane.toPxY(lastP.v) - 10, { color: '#6ee7b7', font: 'bold 10px monospace' });

        api.setMathHtml(sliderVal, `$ ${nSteps}$ خطوات ($t = ${lastP.t.toFixed(2)}\\text{ s}$)`);
        api.renderTex(statusEq, `\\Delta t = ${dt.toFixed(2)}\\text{ s} \\;\\mid\\; v_{\\text{euler}} = ${lastP.v.toFixed(3)} \\;\\text{vs}\\; v_{\\text{exact}} = ${vExLast.toFixed(3)}`);
        api.renderTex(hostEl.querySelector('#p11Val_ti'), `${lastP.t.toFixed(2)}\\text{ s}`);
        api.renderTex(hostEl.querySelector('#p11Val_veul'), `${lastP.v.toFixed(3)}\\text{ m/s}`);
        api.renderTex(hostEl.querySelector('#p11Val_vex'), `${vExLast.toFixed(3)}\\text{ m/s}`);
        api.renderTex(hostEl.querySelector('#p11Val_ai'), `${lastP.a.toFixed(2)}\\text{ m/s}^2`);
      } else {
        const f = FF_PRESETS[state.ffKey];
        const t = Math.min(state.timeFf, f.tMax);
        const vz = f.az * t + f.v0;
        const zt = 0.5 * f.az * t * t + f.v0 * t + f.z0;

        // Left: Vertical altitude rail (x: 42..196)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.strokeStyle = '#334155';
        ctx.fillRect(36, 40, 150, 310);
        ctx.strokeRect(36, 40, 150, 310);

        const groundY = 324;
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(46, groundY);
        ctx.lineTo(176, groundY);
        ctx.stroke();

        let pyBall;
        if (f.dir === 'down') {
          // z in [0 .. 30 m] from top (y=68) to bottom (y=324)
          pyBall = 68 + Math.min(1, Math.max(0, zt / 29)) * 252;
        } else {
          // z in [0 .. 14 m] upward from groundY=324
          pyBall = groundY - Math.max(0, zt) * 16.5;
        }

        ctx.beginPath();
        ctx.arc(110, pyBall, 11, 0, Math.PI * 2);
        ctx.fillStyle = '#c084fc';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Constant gravity acceleration vector g downward (ALWAYS non-zero!)
        drawArrow2d(ctx, 110, pyBall, 110, pyBall + 42, '#f43f5e', 2.4);
        c.drawLabel(ctx, '$\\vec{a} = \\vec{g}$', 120, pyBall + 38, { color: '#fda4af', font: 'bold 9.5px monospace' });

        // Velocity vector along vertical axis
        if (Math.abs(vz) > 0.4) {
          const vPx = (f.dir === 'down' ? 1 : -1) * vz * 2.4;
          drawArrow2d(ctx, 94, pyBall, 94, pyBall + vPx, '#22d3ee', 2.2);
          c.drawLabel(ctx, '$\\vec{v}$', 78, pyBall + vPx, { color: '#67e8f9', font: 'bold 9.5px monospace' });
        } else if (f.dir === 'up') {
          c.drawLabel(ctx, '$v = 0\\;(S)$', 62, pyBall - 12, { color: '#fde68a', font: 'bold 9.5px monospace' });
        }

        // Right Graph: vz(t) linear curve centered at y_axis
        const yMin = f.dir === 'down' ? 0 : -18;
        const yMax = f.dir === 'down' ? 26 : 18;
        const scY = 265 / (yMax - yMin);
        const origY = 325 - (-yMin) * scY;
        const plane = c.createPlane(W, H, { originX: 246, originY: origY, scaleX: 400 / f.tMax, scaleY: scY });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: f.tMax, xStep: 0.5, yMin: yMin, yMax: yMax, yStep: 5 });
        c.drawLine(ctx, plane, 0, 0, f.tMax * 1.03, 0, { color: '#94a3b8', lineWidth: 1.5 });
        c.drawLine(ctx, plane, 0, yMin, 0, yMax, { color: '#94a3b8', lineWidth: 1.5 });

        c.plotCurve(ctx, plane, (u) => f.az * u + f.v0, 0, f.tMax, { color: '#fbbf24', lineWidth: 2.8, step: 0.05 });
        c.drawPoint(ctx, plane, t, vz, { fill: '#22d3ee', radius: 5.5, stroke: '#ffffff' });
        c.drawLabel(ctx, `$v_z = ${vz.toFixed(1)}\\text{ m/s}$`, Math.min(plane.toPxX(t) + 10, W - 115), plane.toPxY(vz) - 8, { color: '#ffffff', font: 'bold 10px monospace' });

        if (f.dir === 'up') {
          const tS = -f.v0 / f.az;
          c.drawPoint(ctx, plane, tS, 0, { fill: '#f43f5e', radius: 4.5, stroke: '#ffffff' });
          c.drawLabel(ctx, `$S\\;(t = ${tS.toFixed(1)}\\text{ s})$`, plane.toPxX(tS), plane.toPxY(0) - 12, { color: '#fda4af', font: 'bold 9.5px monospace', align: 'center' });
        }

        const motionHtml = f.dir === 'down'
          ? 'نزول متسارع بانتظام'
          : Math.abs(vz) < 0.35 ? 'الذروة $S$ ($v=0,\\; a=-g$)' : vz > 0 ? 'صعود متباطئ ($\\vec{a}\\cdot\\vec{v} \\lt 0$)' : 'هبوط متسارع ($\\vec{a}\\cdot\\vec{v} \\gt 0$)';

        api.renderTex(sliderVal, `t = ${t.toFixed(2)}\\text{ s}`);
        api.renderTex(statusEq, `z(t) = ${zt.toFixed(2)}\\text{ m} \\;\\mid\\; v_z(t) = ${vz.toFixed(2)}\\text{ m/s} \\;\\mid\\; a_z = ${f.az.toFixed(0)}\\text{ m/s}^2`);
        api.renderTex(hostEl.querySelector('#p11Val_z'), `${zt.toFixed(2)}\\text{ m}`);
        api.renderTex(hostEl.querySelector('#p11Val_vz'), `${vz.toFixed(2)}\\text{ m/s}`);
        api.renderTex(hostEl.querySelector('#p11Val_az'), `${f.az.toFixed(1)}\\text{ m/s}^2`);
        api.setMathHtml(hostEl.querySelector('#p11Val_state'), motionHtml);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'fluid-fall') {
        slider.min = 0; slider.max = 3.0; slider.step = 0.05; slider.value = state.timeFluid.toFixed(2);
      } else if (modeId === 'n1-vs-n2') {
        slider.min = 4.0; slider.max = 20.0; slider.step = 0.5; slider.value = state.vLimMod.toFixed(1);
      } else if (modeId === 'euler-step') {
        slider.min = 1; slider.max = 10; slider.step = 1; slider.value = Math.round(state.eulerStepsMax);
      } else {
        const f = FF_PRESETS[state.ffKey];
        state.timeFf = Math.min(state.timeFf, f.tMax);
        slider.min = 0; slider.max = f.tMax; slider.step = 0.05; slider.value = state.timeFf.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p11-mode]');
      if (mBtn) return setMode(mBtn.dataset.p11Mode);

      const flBtn = e.target.closest('[data-p11-fluid]');
      if (flBtn) {
        state.fluidKey = flBtn.dataset.p11Fluid;
        syncChrome();
        return drawFrame();
      }

      const modBtn = e.target.closest('[data-p11-mod]');
      if (modBtn) {
        state.modKey = modBtn.dataset.p11Mod;
        syncChrome();
        return drawFrame();
      }

      const dtBtn = e.target.closest('[data-p11-dt]');
      if (dtBtn) {
        state.dtKey = dtBtn.dataset.p11Dt;
        syncChrome();
        return drawFrame();
      }

      const ffBtn = e.target.closest('[data-p11-ff]');
      if (ffBtn) {
        state.ffKey = ffBtn.dataset.p11Ff;
        return setMode('free-fall');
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
      state.fluidKey = 'water';
      state.timeFluid = 0.50;
      state.modKey = 'both';
      state.vLimMod = 12.0;
      state.dtKey = 'med';
      state.eulerStepsMax = 6;
      state.ffKey = 'balc';
      state.timeFf = 1.40;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'fluid-fall') state.timeFluid = v;
      else if (state.mode === 'n1-vs-n2') state.vLimMod = v;
      else if (state.mode === 'euler-step') state.eulerStepsMax = v;
      else state.timeFf = v;
      drawFrame();
    });

    hostEl._p11SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('fluid-fall');
  }

  global.EulerAcademy.registerSimulator('phys-11', { mount });
})(window);
