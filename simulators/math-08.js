/**
 * Euler Academy — Interactive 4-Mode Complex Numbers Laboratory (Part 2) for Math Lesson 08
 * (1. Exponential Form r.e^(it), Mid-Angle Factoring 1 +- e^(it) & Negative Modulus Trap,
 *  2. Moivre & Euler Linearization vs Exact Product Function Graph & Verification,
 *  3. Real-Coefficient Quadratic Roots az^2+bz+c=0 (Delta < 0 Conjugate Symmetry & Parametric Theta),
 *  4. Complex Plane Transformations: Translation T_u, Homothety h(Omega,k) & Rotation R(Omega,theta))
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'euler-half', label: '1. الترميز الأسي وزاوية المنتصف', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'moivre-lin', label: '2. موافر وأويلر والإخطاط', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'roots-eq', label: '3. المعادلات والمميز $\\Delta$ في $\\mathbb{C}$', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'transforms', label: '4. الإزاحة والتحاكي والدوران', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  function drawVec(ctx, plane, x1, y1, x2, y2, color, lw = 2.4) {
    const p1x = plane.toPxX(x1);
    const p1y = plane.toPxY(y1);
    const p2x = plane.toPxX(x2);
    const p2y = plane.toPxY(y2);
    const ang = Math.atan2(p2y - p1y, p2x - p1x);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(p1x, p1y);
    ctx.lineTo(p2x, p2y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p2x, p2y);
    ctx.lineTo(p2x - 8 * Math.cos(ang - 0.42), p2y - 8 * Math.sin(ang - 0.42));
    ctx.lineTo(p2x - 8 * Math.cos(ang + 0.42), p2y - 8 * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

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
      mode: 'euler-half',
      eulerKind: 'plus', // 'plus' (1 + e^it) | 'minus' (1 - e^it)
      thetaDeg: 60, // [20..340]
      linKind: 'cos3', // 'cos3' | 'sin3' | 'cs23'
      linX: 0.8, // [0..6.28]
      eqKind: 'conj', // 'conj' (a<sqrt5) | 'real' (a>=sqrt5) | 'param'
      eqAlpha: 1.5, // [-3.2..+3.2] or angle in param mode
      trKind: 'rot', // 'rot' | 'hom' | 'trans'
      trParam: 60, // deg [-180..180] for rot, scaled k or dx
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
                مختبر الأعداد العقدية 2 • الرياضيات الدرس 08
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Euler/Moivre, Équations ℝ[z] & Transformations (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي الترميز الأسي ($1 \\pm e^{i\\theta}$)، الإخطاط بأويلر، المعادلات في $\\mathbb{C}$، والتحويلات النقطية
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-m8-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="m8SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="m8Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="m8Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="m8PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="m8ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="m8StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">$|1 + e^{i60^\circ}| = 1.732$</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="m8SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="m8SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="m8Slider" min="20" max="340" step="2" value="60" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="m8MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="m8Banner"></div>
            <div id="m8RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#m8Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#m8SubBar');
    const legend = hostEl.querySelector('#m8Legend');
    const playBtn = hostEl.querySelector('#m8PlayBtn');
    const resetBtn = hostEl.querySelector('#m8ResetBtn');
    const statusEq = hostEl.querySelector('#m8StatusEq');
    const slider = hostEl.querySelector('#m8Slider');
    const sliderLabel = hostEl.querySelector('#m8SliderLabel');
    const sliderVal = hostEl.querySelector('#m8SliderVal');
    const metricsGrid = hostEl.querySelector('#m8MetricsGrid');
    const banner = hostEl.querySelector('#m8Banner');
    const ruleBox = hostEl.querySelector('#m8RuleBox');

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

      if (state.mode === 'euler-half') {
        state.thetaDeg += dt * 55;
        if (state.thetaDeg > 340) state.thetaDeg = 20;
        slider.value = Math.round(state.thetaDeg);
      } else if (state.mode === 'moivre-lin') {
        state.linX += dt * 1.3;
        if (state.linX > 6.28) state.linX = 0;
        slider.value = state.linX.toFixed(2);
      } else if (state.mode === 'roots-eq') {
        state.eqAlpha += dt * 1.1;
        if (state.eqAlpha > 3.2) state.eqAlpha = -3.2;
        slider.value = state.eqAlpha.toFixed(2);
      } else {
        state.trParam += dt * (state.trKind === 'rot' ? 65 : 1.0);
        const mx = state.trKind === 'rot' ? 180 : 2.5;
        const mn = state.trKind === 'rot' ? -180 : -2.5;
        if (state.trParam > mx) state.trParam = mn;
        slider.value = state.trKind === 'rot' ? Math.round(state.trParam) : state.trParam.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-m8-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'euler-half') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">التعبير المدروس:</span>
          <button type="button" data-m8-eul="plus" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.eulerKind === 'plus' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">الجمع $1 + e^{i\\theta}$</button>
          <button type="button" data-m8-eul="minus" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.eulerKind === 'minus' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">الفرق $1 - e^{i\\theta}$</button>
        `;
        legend.innerHTML = `
          <span>التعميل بزاوية المنتصف في المستوى العقدي: راقب تغيّر إشارة $\\cos(\\theta/2)$ عند $\\theta \\gt 180^\\circ$!</span>
          <span class="text-cyan-300" dir="ltr">$\\theta \\in [20^\\circ, 340^\\circ]$</span>
        `;
        sliderLabel.innerHTML = 'الزاوية $\\theta$ بالدرجات ($^\\circ$):';
        metricsGrid.innerHTML = [
          metricCard('المعيار الصارم $|z| \\gt 0$:', 'm8Val_mod', '1.732', 'text-cyan-300'),
          metricCard('العمدة الأساسي $\\arg(z)$:', 'm8Val_arg', '$+30.0^\\circ$', 'text-emerald-300'),
          metricCard('قيمة العامل المثلثي:', 'm8Val_fac', '+0.866', 'text-amber-300'),
          metricCard('الربع وفخ الإشارة:', 'm8Val_trap', 'سليم (+)', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div id="m8EulBanner" class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>⚡</span> <span id="m8EulBannerTxt">عندما $\\theta \\gt 180^\\circ$ يصبح $\\cos(\\theta/2) \\lt 0$؛ يجب أخذ القيمة المطلقة وإضافة $\\pi$ للعمدة!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>قاعدة زاوية المنتصف والشرط الموجب:</b><br/>
          $1 + e^{i\\theta} = 2\\cos\\frac{\\theta}{2}\\,e^{i\\theta/2}$، فإذا كان $\\cos\\frac{\\theta}{2} \\lt 0$ نكتب $-2\\cos\\frac{\\theta}{2}\\,e^{i(\\frac{\\theta}{2}+\\pi)}$.
        `;
      } else if (state.mode === 'moivre-lin') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الإخطاط عبر أويلر:</span>
          <button type="button" data-m8-trig="cos3" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.linKind === 'cos3' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\cos^3 x$</button>
          <button type="button" data-m8-trig="sin3" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.linKind === 'sin3' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\sin^3 x$</button>
          <button type="button" data-m8-trig="cs23" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.linKind === 'cs23' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\cos^2 x\\sin^3 x$</button>
        `;
        legend.innerHTML = `
          <span>تطابق تام بين الدالة الأصلية (الخط المتصل) وبين مجموعها المخطط بصيغتي أويلر (النقط المتقطعة)!</span>
          <span class="text-emerald-300" dir="ltr">$x \\in [0, 2\\pi]$</span>
        `;
        sliderLabel.innerHTML = 'نقطة الاختبار العددي $x$ (راديان):';
        metricsGrid.innerHTML = [
          metricCard('قيمة الأصلية $f(x)$:', 'm8Val_orig', '0.338', 'text-emerald-300'),
          metricCard('قيمة المخططة $f_{\\text{lin}}(x)$:', 'm8Val_lin', '0.338', 'text-cyan-300'),
          metricCard('الترددات المكونة:', 'm8Val_freq', '$x, 3x$', 'text-amber-300'),
          metricCard('الفرق الجبري:', 'm8Val_err', '0.00e+0', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>✅</span> <span>المطابقة العددية عند $x$ تثبت عدم ضياع أي إشارة أو عامل $2i$ أثناء النشر!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>الصيغة المخططة المختارة:</b><br/>
          ${state.linKind === 'cos3'
            ? '$\\cos^3 x = \\frac{1}{4}\\cos(3x) + \\frac{3}{4}\\cos(x)$'
            : state.linKind === 'sin3'
              ? '$\\sin^3 x = \\frac{3}{4}\\sin(x) - \\frac{1}{4}\\sin(3x)$'
              : '$\\cos^2 x\\sin^3 x = \\frac{1}{16}(2\\sin x + \\sin 3x - \\sin 5x)$'}
        `;
      } else if (state.mode === 'roots-eq') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">صنف المعادلة ($a,b,c \\in \\mathbb{R}$):</span>
          <button type="button" data-m8-eq="conj" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.eqKind === 'conj' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$z^2 - 2\\alpha z + 5 = 0$</button>
          <button type="button" data-m8-eq="param" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.eqKind === 'param' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">الوسيطية $\\Delta = -4\\sin^2\\theta$</button>
        `;
        legend.innerHTML = state.eqKind === 'conj'
          ? `<span>المعادلة $z^2 - 2\\alpha z + 5 = 0$: تتحول من حلين مترافقين ($|\\alpha|\\lt\\sqrt{5}$) إلى حقيقيين ($|\\alpha|\\gt\\sqrt{5}$)</span><span class="text-amber-300" dir="ltr">$\\Delta = 4(\\alpha^2 - 5)$</span>`
          : `<span>المعادلة $z^2 - 2(1-\\cos\\theta)z + 2(1-\\cos\\theta) = 0$: الحلان $1 - e^{\\mp i\\theta}$</span><span class="text-cyan-300" dir="ltr">$z_{1,2} = 1 - e^{\\mp i\\theta}$</span>`;
        sliderLabel.innerHTML = state.eqKind === 'conj' ? 'الوسيط الحقيقي $\\alpha$:' : 'الزاوية $\\theta$ (بالراديان في $]0, \\pi[$):';
        metricsGrid.innerHTML = [
          metricCard('المميز $\\Delta$:', 'm8Val_del', '-11.00', 'text-amber-300'),
          metricCard('الجذر الأول $z_1$:', 'm8Val_z1', '$1.50 + 1.66i$', 'text-cyan-300'),
          metricCard('الجذر الثاني $z_2$:', 'm8Val_z2', '$1.50 - 1.66i$', 'text-rose-300'),
          metricCard('الطبيعة (مترافقان/حقيقيان):', 'm8Val_nature', 'عقديان مترافقان', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>🔷</span> <span>عندما $\\Delta \\lt 0$ بمعاملات حقيقية، يكون الجذران دوماً <b>متماثلين بالنسبة للمحور الحقيقي</b> ($z_2 = \\overline{z_1}$)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>علاقتا فييت:</b><br/>
          $z_1 + z_2 = -\\frac{b}{a} \\in \\mathbb{R}$ و$z_1 z_2 = \\frac{c}{a}$ (في الحالة $\\Delta \\lt 0$: $|z_1| = |z_2| = \\sqrt{c/a}$).
        `;
      } else {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع التحويل الاعتيادي (2BAC PC):</span>
          <button type="button" data-m8-tr="rot" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.trKind === 'rot' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">دوران $R(\\Omega, \\theta)$</button>
          <button type="button" data-m8-tr="hom" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.trKind === 'hom' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تحاكٍ $h(\\Omega, k)$</button>
          <button type="button" data-m8-tr="trans" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.trKind === 'trans' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">إزاحة $T_{\\vec{u}}$</button>
        `;
        legend.innerHTML = `
          <span>صورة المثلث $\\Omega AB$ بالتحويل المختار مع إظهار المركز الصامد $\\Omega(1 + i)$</span>
          <span class="font-mono text-purple-300" dir="ltr">2BAC PC Standard Only</span>
        `;
        sliderLabel.innerHTML = state.trKind === 'rot' ? 'زاوية الدوران $\\theta$ ($^\\circ$):' : state.trKind === 'hom' ? 'نسبة التحاكي $k$:' : 'إزاحة المتجهة $\\text{Re}(b)$:';
        metricsGrid.innerHTML = [
          metricCard('الصيغة العقدية $z\'$:', 'm8Val_trEq', '$z\'-(1+i) = e^{i60^\\circ}(z-1-i)$', 'text-purple-300'),
          metricCard('صورة النقطة $A(2.5+i)$:', 'm8Val_trA', '...', 'text-cyan-300'),
          metricCard('تغيّر الأطوال:', 'm8Val_trLen', 'متقايس ($1\\times$)', 'text-emerald-300'),
          metricCard('النقطة الصامدة $\\Omega$:', 'm8Val_trFix', '$1 + i$', 'text-amber-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🔄</span> <span>الإزاحة تحفظ المتجهات، التحاكي يضرب الأطوال في $|k|$ ويحفظ الاستقامية مع $\\Omega$، والدوران يحفظ الأطوال ويدير الزوايا بـ $\\theta$.</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلة $z' = a z + b$:</b><br/>
          الإزاحة: $a=1$؛ التحاكي: $a = k \\in \\mathbb{R}^* \\setminus \\{1\\}$؛ الدوران: $|a| = 1$ و$a \\neq 1$.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'euler-half') {
        const rad = (state.thetaDeg * Math.PI) / 180;
        const cosT = Math.cos(rad);
        const sinT = Math.sin(rad);
        const isPlus = state.eulerKind === 'plus';

        // z = 1 +- e^(i theta)
        const zx = isPlus ? 1 + cosT : 1 - cosT;
        const zy = isPlus ? sinT : -sinT;
        const modZ = Math.hypot(zx, zy);
        let argDeg = (Math.atan2(zy, zx) * 180) / Math.PI;

        const halfFactor = isPlus ? Math.cos(rad / 2) : Math.sin(rad / 2);
        const negTrap = isPlus && halfFactor < 0;

        api.renderTex(statusEq, `|z| = ${modZ.toFixed(3)} \\;\\mid\\; \\arg(z) = ${argDeg >= 0 ? '+' : ''}${argDeg.toFixed(1)}^\\circ`);
        api.renderTex(sliderVal, `\\theta = ${Math.round(state.thetaDeg)}^\\circ \\;(${(state.thetaDeg / 180).toFixed(2)}\\pi)`);

        const plane = c.createPlane(W, H, { originX: 250, originY: 195, scaleX: 72, scaleY: 72 });
        c.drawGrid(ctx, plane, { xMin: -3, xMax: 4, xStep: 1, yMin: -2.2, yMax: 2.2, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Unit circle
        ctx.strokeStyle = 'rgba(148,163,184,0.35)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(plane.originX, plane.originY, 72, 0, Math.PI * 2);
        ctx.stroke();

        // Point 1, e^(it) and z
        drawVec(ctx, plane, 0, 0, 1, 0, '#94a3b8', 2);
        drawVec(ctx, plane, 0, 0, cosT, sinT, '#34d399', 2.2);
        drawVec(ctx, plane, 0, 0, zx, zy, negTrap ? '#f43f5e' : '#22d3ee', 3);

        c.drawPoint(ctx, plane, 1, 0, { fill: '#cbd5e1', radius: 4.5 });
        c.drawPoint(ctx, plane, cosT, sinT, { fill: '#34d399', radius: 5 });
        c.drawPoint(ctx, plane, zx, zy, { fill: negTrap ? '#f43f5e' : '#22d3ee', radius: 6.5 });

        c.drawLabel(ctx, '1', plane.toPxX(1) + 6, plane.toPxY(0) + 14, { color: '#cbd5e1', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$e^{i\\theta}$', plane.toPxX(cosT) + 8, plane.toPxY(sinT) - 6, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, isPlus ? '$1 + e^{i\\theta}$' : '$1 - e^{i\\theta}$', plane.toPxX(zx) + 8, plane.toPxY(zy) - 8, { color: negTrap ? '#fda4af' : '#67e8f9', font: 'bold 11px monospace' });

        hostEl.querySelector('#m8Val_mod').textContent = modZ.toFixed(3);
        api.renderTex(hostEl.querySelector('#m8Val_arg'), `${argDeg >= 0 ? '+' : ''}${argDeg.toFixed(1)}^\\circ`);
        hostEl.querySelector('#m8Val_fac').textContent = halfFactor.toFixed(3);
        api.setMathHtml(hostEl.querySelector('#m8Val_trap'), negTrap ? 'فخ المعيار السالب ($+\\pi$) !' : 'موجب مباشر');
      } else if (state.mode === 'moivre-lin') {
        const evalPair = (x) => {
          if (state.linKind === 'cos3') return [Math.pow(Math.cos(x), 3), (Math.cos(3 * x) + 3 * Math.cos(x)) / 4];
          if (state.linKind === 'sin3') return [Math.pow(Math.sin(x), 3), (3 * Math.sin(x) - Math.sin(3 * x)) / 4];
          return [Math.pow(Math.cos(x), 2) * Math.pow(Math.sin(x), 3), (2 * Math.sin(x) + Math.sin(3 * x) - Math.sin(5 * x)) / 16];
        };
        const [fVal, lVal] = evalPair(state.linX);
        const amp = state.linKind === 'cs23' ? 0.35 : 1.15;

        api.renderTex(statusEq, `f(${state.linX.toFixed(2)}) = ${fVal.toFixed(4)} = f_{\\text{lin}}`);
        api.renderTex(sliderVal, `x = ${state.linX.toFixed(2)}\\text{ rad } (${(state.linX * 180 / Math.PI).toFixed(0)}^\\circ)`);

        const plane = c.createPlane(W, H, { originX: 70, originY: 195, scaleX: 90, scaleY: state.linKind === 'cs23' ? 420 : 130 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 6.4, xStep: 1, yMin: -amp, yMax: amp, yStep: state.linKind === 'cs23' ? 0.1 : 0.5 });
        c.drawAxes(ctx, plane);

        c.plotCurve(ctx, plane, (x) => evalPair(x)[0], 0, 6.28, { color: '#34d399', lineWidth: 3.2 });
        c.plotCurve(ctx, plane, (x) => evalPair(x)[1], 0, 6.28, { color: '#fbbf24', lineWidth: 2.2, dash: [6, 5] });
        c.drawProjections(ctx, plane, state.linX, fVal, { color: 'rgba(34,211,238,0.5)', dash: [3, 3] });
        c.drawPoint(ctx, plane, state.linX, fVal, { fill: '#22d3ee', radius: 6.5 });

        c.drawLabel(ctx, 'الأصلية (أخضر) $=$ المخططة (ذهبي متقطع)', 16, 24, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$x\\;(\\text{rad})$', W - 12, plane.originY + 20, { color: '#94a3b8', font: 'bold 10px monospace', align: 'right' });

        hostEl.querySelector('#m8Val_orig').textContent = fVal.toFixed(4);
        hostEl.querySelector('#m8Val_lin').textContent = lVal.toFixed(4);
        api.renderTex(hostEl.querySelector('#m8Val_freq'), state.linKind === 'cs23' ? '\\sin(x, 3x, 5x)' : state.linKind === 'cos3' ? '\\cos(x, 3x)' : '\\sin(x, 3x)');
        hostEl.querySelector('#m8Val_err').textContent = Math.abs(fVal - lVal).toExponential(1);
      } else if (state.mode === 'roots-eq') {
        const isParam = state.eqKind === 'param';
        let delta, r1x, r1y, r2x, r2y;

        if (!isParam) {
          const al = state.eqAlpha;
          delta = 4 * (al * al - 5);
          if (delta >= 0) {
            const sd = Math.sqrt(delta) / 2;
            r1x = al + sd; r1y = 0;
            r2x = al - sd; r2y = 0;
          } else {
            const sd = Math.sqrt(-delta) / 2;
            r1x = al; r1y = sd;
            r2x = al; r2y = -sd;
          }
          api.renderTex(sliderVal, `\\alpha = ${al.toFixed(2)} \\;(|\\alpha|_{\\text{crit}} \\approx 2.24)`);
        } else {
          const th = Math.max(0.15, Math.min(2.99, Math.abs(state.eqAlpha)));
          delta = -4 * Math.pow(Math.sin(th), 2);
          r1x = 1 - Math.cos(th); r1y = Math.sin(th);
          r2x = 1 - Math.cos(th); r2y = -Math.sin(th);
          api.renderTex(sliderVal, `\\theta = ${th.toFixed(2)}\\text{ rad } (${(th * 180 / Math.PI).toFixed(0)}^\\circ)`);
        }

        api.setMathHtml(statusEq, `$\\Delta = ${delta.toFixed(2)}$ (${delta < 0 ? '$\\lt 0$ مترافقان' : '$\\ge 0$ حقيقيان'})`);

        const plane = c.createPlane(W, H, { originX: 340, originY: 195, scaleX: 52, scaleY: 52 });
        c.drawGrid(ctx, plane, { xMin: -5.5, xMax: 5.5, xStep: 1, yMin: -3.2, yMax: 3.2, yStep: 1 });
        c.drawAxes(ctx, plane);

        if (delta < 0) {
          const rad = Math.hypot(r1x, r1y) * 52;
          ctx.strokeStyle = 'rgba(251,191,36,0.28)';
          ctx.lineWidth = 1.3;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(plane.originX, plane.originY, rad, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        c.drawLine(ctx, plane, r1x, r1y, r2x, r2y, { color: 'rgba(148,163,184,0.45)', dash: [3, 3] });
        c.drawPoint(ctx, plane, r1x, r1y, { fill: '#22d3ee', radius: 6.5 });
        c.drawPoint(ctx, plane, r2x, r2y, { fill: '#f43f5e', radius: 6.5 });
        c.drawLabel(ctx, '$z_1$', plane.toPxX(r1x) + 8, plane.toPxY(r1y) - 8, { color: '#67e8f9', font: 'bold 11px monospace' });
        c.drawLabel(ctx, '$z_2$', plane.toPxX(r2x) + 8, plane.toPxY(r2y) + 14, { color: '#fda4af', font: 'bold 11px monospace' });

        const fmtRoot = (x, y) => Math.abs(y) < 1e-4 ? x.toFixed(2) : `${x.toFixed(2)} ${y >= 0 ? '+' : '-'} ${Math.abs(y).toFixed(2)}i`;
        hostEl.querySelector('#m8Val_del').textContent = delta.toFixed(2);
        api.renderTex(hostEl.querySelector('#m8Val_z1'), fmtRoot(r1x, r1y));
        api.renderTex(hostEl.querySelector('#m8Val_z2'), fmtRoot(r2x, r2y));
        api.setMathHtml(hostEl.querySelector('#m8Val_nature'), delta < -1e-4 ? 'مترافقان في $\\mathbb{C}$' : delta > 1e-4 ? 'حقيقيان متمايزان' : 'حقيقي مزدوج');
      } else {
        // Mode 4: Transformations around Omega(1, 1) acting on A(2.5, 1) and B(2, 2.3)
        const ox = 1.0, oy = 1.0;
        const ax = 2.5, ay = 1.0;
        const bx = 2.0, by = 2.3;
        let apx, apy, bpx, bpy, opx = ox, opy = oy;

        if (state.trKind === 'rot') {
          const rad = (state.trParam * Math.PI) / 180;
          const co = Math.cos(rad), si = Math.sin(rad);
          apx = ox + (ax - ox) * co - (ay - oy) * si;
          apy = oy + (ax - ox) * si + (ay - oy) * co;
          bpx = ox + (bx - ox) * co - (by - oy) * si;
          bpy = oy + (bx - ox) * si + (by - oy) * co;
          api.renderTex(sliderVal, `\\theta = ${Math.round(state.trParam)}^\\circ`);
          api.renderTex(statusEq, `R(1+i,\\; ${Math.round(state.trParam)}^\\circ)`);
          api.renderTex(hostEl.querySelector('#m8Val_trEq'), `e^{i(${Math.round(state.trParam)}^\\circ)}`);
          api.setMathHtml(hostEl.querySelector('#m8Val_trLen'), 'متقايس ($1.0\\times$)');
          api.renderTex(hostEl.querySelector('#m8Val_trFix'), '\\Omega(1 + i)');
        } else if (state.trKind === 'hom') {
          const k = Math.abs(state.trParam) < 0.2 ? 0.5 : state.trParam;
          apx = ox + k * (ax - ox);
          apy = oy + k * (ay - oy);
          bpx = ox + k * (bx - ox);
          bpy = oy + k * (by - oy);
          api.renderTex(sliderVal, `k = ${k.toFixed(2)}`);
          api.renderTex(statusEq, `h(1+i,\\; k = ${k.toFixed(2)})`);
          api.renderTex(hostEl.querySelector('#m8Val_trEq'), `z' - \\omega = ${k.toFixed(2)}(z - \\omega)`);
          api.renderTex(hostEl.querySelector('#m8Val_trLen'), `|k| = ${Math.abs(k).toFixed(2)}\\times`);
          api.renderTex(hostEl.querySelector('#m8Val_trFix'), '\\Omega(1 + i)');
        } else {
          const dx = state.trParam;
          const dy = 0.6;
          opx = ox + dx; opy = oy + dy;
          apx = ax + dx; apy = ay + dy;
          bpx = bx + dx; bpy = by + dy;
          api.renderTex(sliderVal, `\\vec{u} = ${dx.toFixed(2)} + 0.60i`);
          api.renderTex(statusEq, `T_{\\vec{u}} : z' = z + (${dx.toFixed(1)} + 0.6i)`);
          api.renderTex(hostEl.querySelector('#m8Val_trEq'), `z' = z + ${dx.toFixed(1)} + 0.6i`);
          hostEl.querySelector('#m8Val_trLen').textContent = 'متقايس + توازي';
          hostEl.querySelector('#m8Val_trFix').textContent = 'لا نقطة صامدة';
        }

        const plane = c.createPlane(W, H, { originX: 300, originY: 225, scaleX: 48, scaleY: 48 });
        c.drawGrid(ctx, plane, { xMin: -5.5, xMax: 6.5, xStep: 1, yMin: -3, yMax: 4.5, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Original triangle Omega-A-B
        ctx.fillStyle = 'rgba(148,163,184,0.14)';
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(plane.toPxX(ox), plane.toPxY(oy));
        ctx.lineTo(plane.toPxX(ax), plane.toPxY(ay));
        ctx.lineTo(plane.toPxX(bx), plane.toPxY(by));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Image triangle
        ctx.fillStyle = 'rgba(34,211,238,0.18)';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(plane.toPxX(opx), plane.toPxY(opy));
        ctx.lineTo(plane.toPxX(apx), plane.toPxY(apy));
        ctx.lineTo(plane.toPxX(bpx), plane.toPxY(bpy));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        c.drawPoint(ctx, plane, ox, oy, { fill: '#f43f5e', radius: 5.5 });
        c.drawPoint(ctx, plane, ax, ay, { fill: '#cbd5e1', radius: 4.5 });
        c.drawPoint(ctx, plane, apx, apy, { fill: '#22d3ee', radius: 5.5 });
        c.drawLabel(ctx, '$\\Omega$', plane.toPxX(ox) - 8, plane.toPxY(oy) + 14, { color: '#fda4af', font: 'bold 10px monospace', align: 'right' });
        c.drawLabel(ctx, '$A$', plane.toPxX(ax) + 6, plane.toPxY(ay) + 12, { color: '#cbd5e1', font: 'bold 10px monospace' });
        c.drawLabel(ctx, "$A'$", plane.toPxX(apx) + 6, plane.toPxY(apy) - 6, { color: '#67e8f9', font: 'bold 10.5px monospace' });

        api.renderTex(hostEl.querySelector('#m8Val_trA'), `${apx.toFixed(2)} ${apy >= 0 ? '+' : '-'} ${Math.abs(apy).toFixed(2)}i`);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'euler-half') {
        slider.min = 20; slider.max = 340; slider.step = 2; slider.value = Math.round(state.thetaDeg);
      } else if (modeId === 'moivre-lin') {
        slider.min = 0; slider.max = 6.28; slider.step = 0.05; slider.value = state.linX.toFixed(2);
      } else if (modeId === 'roots-eq') {
        slider.min = -3.2; slider.max = 3.2; slider.step = 0.05; slider.value = state.eqAlpha.toFixed(2);
      } else {
        if (state.trKind === 'rot') {
          slider.min = -180; slider.max = 180; slider.step = 5; slider.value = Math.round(state.trParam);
        } else {
          if (Math.abs(state.trParam) > 3) state.trParam = state.trKind === 'hom' ? -1.5 : 2.0;
          slider.min = -2.5; slider.max = 2.5; slider.step = 0.1; slider.value = state.trParam.toFixed(2);
        }
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-m8-mode]');
      if (mBtn) return setMode(mBtn.dataset.m8Mode);
      const eulBtn = e.target.closest('[data-m8-eul]');
      if (eulBtn) {
        state.eulerKind = eulBtn.dataset.m8Eul;
        syncChrome();
        return drawFrame();
      }
      const trBtn = e.target.closest('[data-m8-trig]');
      if (trBtn) {
        state.linKind = trBtn.dataset.m8Trig;
        syncChrome();
        return drawFrame();
      }
      const eqBtn = e.target.closest('[data-m8-eq]');
      if (eqBtn) {
        state.eqKind = eqBtn.dataset.m8Eq;
        if (state.eqKind === 'param') state.eqAlpha = 1.5;
        syncChrome();
        return drawFrame();
      }
      const tfBtn = e.target.closest('[data-m8-tr]');
      if (tfBtn) {
        state.trKind = tfBtn.dataset.m8Tr;
        state.trParam = state.trKind === 'rot' ? 60 : state.trKind === 'hom' ? -1.5 : 2.0;
        setMode('transforms');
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
      state.eulerKind = 'plus';
      state.thetaDeg = 60;
      state.linKind = 'cos3';
      state.linX = 0.8;
      state.eqKind = 'conj';
      state.eqAlpha = 1.5;
      state.trKind = 'rot';
      state.trParam = 60;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'euler-half') state.thetaDeg = v;
      else if (state.mode === 'moivre-lin') state.linX = v;
      else if (state.mode === 'roots-eq') state.eqAlpha = v;
      else state.trParam = v;
      drawFrame();
    });

    hostEl._m8SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('euler-half');
  }

  global.EulerAcademy.registerSimulator('math-08', { mount });
})(window);
