/**
 * Euler Academy — Interactive 4-Mode Complex Numbers Laboratory (Part 1) for Math Lesson 06
 * (1. Algebraic z = a+ib, Conjugate Symmetry z_bar, Origin Opposite -z & Modulus |z|,
 *  2. Trigonometric Form [r, theta], Powers z^n = [r^n, n*theta] & Negative Radius Trap,
 *  3. Complex Plane Geometric Loci: Circle |z-zW|=R, Perpendicular Bisector |z-zA|=|z-zB| & Orthogonal Circle,
 *  4. Triangle Classification & Cocyclicity via Quotient W = (zC-zA)/(zB-zA))
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'alg-conj', label: '1. الجبر والمرافق $\\bar{z}$ والمعيار', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'trig-polar', label: '2. الشكل المثلثي $[r,\\theta]$ والقوى $z^n$', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'loci-angles', label: '3. الدائرة والواسط والتعامد', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'tri-cocyc', label: '4. المثلثات والاستقامية والتداور', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const LOCI_PRESETS = [
    { id: 'circle', btnText: 'الدائرة $|z - z_\\Omega| = R$', formulaAr: '$|z - (1+i)| = 2.2 \\iff \\Omega M = 2.2$', col: '#22d3ee' },
    { id: 'mediatrice', btnText: 'الواسط $|z - z_A| = |z - z_B|$', formulaAr: '$|z - (-1)| = |z - (2+2i)| \\iff MA = MB$', col: '#34d399' },
    { id: 'orthog', btnText: 'قطرها $[AB]$: $\\frac{z-z_B}{z-z_A} \\in i\\mathbb{R}^*$', formulaAr: '$(\\widehat{\\overrightarrow{AM}, \\overrightarrow{BM}}) \\equiv \\pm\\frac{\\pi}{2}\\;[\\pi]$', col: '#fbbf24' }
  ];

  const GEO_PRESETS = [
    { id: 'equilateral', btnText: 'متساوي الأضلاع ($\\frac{\\pi}{3}$)', deg: 60, ratioMod: 1.0 },
    { id: 'right-iso', btnText: 'قائم متساوي الساقين ($\\frac{\\pi}{2}$)', deg: 90, ratioMod: 1.0 },
    { id: 'collinear', btnText: 'استقامية ($0$ أو $\\pi$)', deg: 0, ratioMod: 1.8 },
    { id: 'cocyclic', btnText: 'رباعي متداور ($A,B,C,D$)', deg: 120, ratioMod: 1.0 }
  ];

  function drawVec(ctx, plane, x1, y1, x2, y2, opts = {}) {
    const p1x = plane.toPxX(x1);
    const p1y = plane.toPxY(y1);
    const p2x = plane.toPxX(x2);
    const p2y = plane.toPxY(y2);
    const ang = Math.atan2(p2y - p1y, p2x - p1x);
    const head = 9;
    ctx.save();
    ctx.strokeStyle = opts.color || '#22d3ee';
    ctx.fillStyle = opts.color || '#22d3ee';
    ctx.lineWidth = opts.lineWidth || 2.4;
    ctx.beginPath();
    ctx.moveTo(p1x, p1y);
    ctx.lineTo(p2x, p2y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(p2x, p2y);
    ctx.lineTo(p2x - head * Math.cos(ang - Math.PI / 6), p2y - head * Math.sin(ang - Math.PI / 6));
    ctx.lineTo(p2x - head * Math.cos(ang + Math.PI / 6), p2y - head * Math.sin(ang + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function fmtC(re, im) {
    const r = Math.abs(re) < 1e-3 ? 0 : re;
    const i = Math.abs(im) < 1e-3 ? 0 : im;
    if (i === 0) return r.toFixed(2);
    const sign = i >= 0 ? '+' : '-';
    return `${r.toFixed(2)} ${sign} ${Math.abs(i).toFixed(2)}i`;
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
      mode: 'alg-conj',
      reVal: 2.0,
      imVal: 2.0,
      trigDeg: 60,
      trigR: 1.5,
      powN: 2,
      locusId: 'circle',
      locusParam: 1.2,
      geoId: 'equilateral',
      geoDeg: 60,
      geoMod: 1.0,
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
                المختبر التفاعلي للأعداد العقدية (الجزء 1) • الرياضيات 06
              </span>
              <span class="text-xs text-slate-400 font-mono">Laboratoire Plan Complexe, Affixes &amp; Forme Trigonométrique (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي المستوى العقدي: المرافق $\\bar{z}$، الشكل المثلثي $[r, \\theta]$، الواسط، والزوايا الموجهة
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-m6-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="m6SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="m6Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="m6Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="m6PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل الحركة</button>
                  <button type="button" id="m6ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="m6StatusEq" class="text-xs font-mono text-cyan-300" dir="ltr">$z = 2.00 + 2.00i \;\mid\; |z| = 2.83$</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="m6SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="m6SliderVal" class="font-mono text-amber-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="m6Slider" min="-4" max="4" step="0.1" value="2" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="m6MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="m6Banner"></div>
            <div id="m6RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#m6Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#m6SubBar');
    const legend = hostEl.querySelector('#m6Legend');
    const playBtn = hostEl.querySelector('#m6PlayBtn');
    const resetBtn = hostEl.querySelector('#m6ResetBtn');
    const statusEq = hostEl.querySelector('#m6StatusEq');
    const slider = hostEl.querySelector('#m6Slider');
    const sliderLabel = hostEl.querySelector('#m6SliderLabel');
    const sliderVal = hostEl.querySelector('#m6SliderVal');
    const metricsGrid = hostEl.querySelector('#m6MetricsGrid');
    const banner = hostEl.querySelector('#m6Banner');
    const ruleBox = hostEl.querySelector('#m6RuleBox');

    function stopAnim() {
      if (state.rafId) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.playing = false;
      playBtn.textContent = '▶ تشغيل الحركة';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition';
    }

    function stepAnim(ts) {
      if (!state.playing || !canvas.isConnected) {
        stopAnim();
        return;
      }
      const dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (state.mode === 'alg-conj') {
        state.reVal += dt * 1.4;
        if (state.reVal > 4.0) state.reVal = -4.0;
        slider.value = state.reVal.toFixed(1);
      } else if (state.mode === 'trig-polar') {
        state.trigDeg += dt * 42;
        if (state.trigDeg > 180) state.trigDeg -= 360;
        slider.value = state.trigDeg.toFixed(0);
      } else if (state.mode === 'loci-angles') {
        state.locusParam += dt * 1.5;
        if (state.locusParam > 6.28) state.locusParam -= 6.28;
        slider.value = state.locusParam.toFixed(2);
      } else {
        state.geoDeg += dt * 28;
        if (state.geoDeg > 180) state.geoDeg = 0;
        slider.value = state.geoDeg.toFixed(0);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-m6-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'alg-conj') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الجزء التخيلي $b = \\text{Im}(z)$:</span>
          ${[-3, -1, 0, 2, 3].map((v) => `
            <button type="button" data-m6-im="${v}" class="px-3 py-1.5 rounded-xl text-xs font-bold ${Math.abs(state.imVal - v) < 0.05 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$b = ${v}$</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <div class="flex flex-wrap items-center gap-3">
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-cyan-400 inline-block"></span> $M(z)$</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-emerald-400 inline-block"></span> $M'(\\bar{z})$</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-rose-400 inline-block"></span> $M''(-z)$</span>
          </div>
          <span class="text-cyan-300" dir="ltr">$z \\cdot \\bar{z} = |z|^2$</span>
        `;
        sliderLabel.innerHTML = 'الجزء الحقيقي $a = \\text{Re}(z)$:';
        metricsGrid.innerHTML = [
          metricCard('العدد الجبري $z = a + ib$:', 'm6Val_z', '2.00 + 2.00i', 'text-cyan-300'),
          metricCard('المرافق $\\bar{z} = a - ib$:', 'm6Val_zb', '2.00 - 2.00i', 'text-emerald-300'),
          metricCard('المعيار $|z| = \\sqrt{a^2+b^2}$:', 'm6Val_mod', '2.83', 'text-amber-300'),
          metricCard('المربع $|z|^2 = z\\bar{z}$ والانتماء:', 'm6Val_cls', '8.00 | عقدي', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>🪞</span> <span>عند وضع $b = 0$ ينطبق $M(z)$ مع $M'(\\bar{z})$ ($z\\in\\mathbb{R}$)، وعند $a = 0$ ينطبق $M'(\\bar{z})$ مع $M''(-z)$ ($z\\in i\\mathbb{R}$)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعيار الذهبي لـ $b = \\text{Im}(z)$ والمرافق:</b><br/>
          $b = \\text{Im}(z) \\in \\mathbb{R}$ عدد حقيقي دائماً (بدون $i$!)، ويتحقق دائماً $z\\bar{z} = |z|^2 = a^2 + b^2 \\ge 0$.
        `;
      } else if (state.mode === 'trig-polar') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">المعيار $r$ والأس $n$:</span>
          ${[1.0, 1.5, 2.0].map((rv) => `
            <button type="button" data-m6-r="${rv}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${Math.abs(state.trigR - rv) < 0.05 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$r=${rv.toFixed(1)}$</button>
          `).join('')}
          ${[2, 3, 4].map((nv) => `
            <button type="button" data-m6-n="${nv}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.powN === nv ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$z^{${nv}}$</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <div class="flex flex-wrap items-center gap-3">
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-cyan-400 inline-block"></span> $z = [r, \\theta]$</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-amber-400 inline-block"></span> $z^n = [r^n, n\\theta]$</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-rose-400 inline-block"></span> $-z = [r, \\theta+\\pi]$</span>
          </div>
          <span class="text-emerald-300" dir="ltr">$r \\gt 0$ إجباري!</span>
        `;
        sliderLabel.innerHTML = 'العمدة الرئيسية $\\theta = \\arg(z)$ (بالدرجات والراديان):';
        metricsGrid.innerHTML = [
          metricCard('الشكل المثلثي $z = [r, \\theta]$:', 'm6Val_trZ', '$[1.50, 1.05\\text{ rad}]$', 'text-cyan-300'),
          metricCard('الشكل الجبري $a + ib$:', 'm6Val_algZ', '$0.75 + 1.30i$', 'text-emerald-300'),
          metricCard('القوة $z^n = [r^n, n\\theta]$:', 'm6Val_trPow', '$[2.25, 2.09\\text{ rad}]$', 'text-amber-300'),
          metricCard('المقابل $-z$ والمرافق $\\bar{z}$:', 'm6Val_negConj', '$[r, \\theta+\\pi] \\mid [r, -\\theta]$', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>⚡</span> <span>تذكّر: ضرب $z$ في نفسها $n$ مرة يرفع المعيار للأس $n$ ويضاعف الزاوية $n$ مرة! والمقابل $-z$ يضيف $\\pi$ للعمدة ولا يعكس إشارة $r$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>قواعد الشكل المثلثي الصارمة:</b><br/>
          $[r, \\theta] \\times [r', \\theta'] = [rr', \\theta+\\theta']$ و $-[r, \\theta] = [r, \\theta+\\pi]$؛ يجب أن يبقى المعيار دائماً $r \\gt 0$.
        `;
      } else if (state.mode === 'loci-angles') {
        const lp = LOCI_PRESETS.find((x) => x.id === state.locusId) || LOCI_PRESETS[0];
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع المجموعة الهندسية:</span>
          ${LOCI_PRESETS.map((l) => `
            <button type="button" data-m6-loc="${l.id}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${l.id === state.locusId ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${l.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>تحرّك النقطة $M(z)$ على المحل الهندسي مع تحقق الخاصية المترية أو الزاوية في كل لحظة</span>
          <span class="text-amber-300" dir="ltr">$AB = |z_B - z_A|$</span>
        `;
        sliderLabel.innerHTML = 'وسيط موضع النقطة $M(z)$ على المحل الهندسي:';
        metricsGrid.innerHTML = [
          metricCard('المعادلة العقدية المكافئة:', 'm6Val_locEq', lp.formulaAr, 'text-amber-300'),
          metricCard('لحق النقطة $M(z)$ اللحظي:', 'm6Val_locZ', '$2.00 + 2.50i$', 'text-cyan-300'),
          metricCard('المسافات المحققة:', 'm6Val_locDist', '$MA = MB$', 'text-emerald-300'),
          metricCard('المجموعة الهندسية الناتجة:', 'm6Val_locName', 'الدائرة $\\mathcal{C}(\\Omega, R)$', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>📏</span> <span>حرّك المزلق لتتأكد أن النقطة $M(z)$ تحقق العلاقة الهندسية نفسها عند كل موضع (باستثناء $A$ و$B$ في حالة القطر)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>فخ في الامتحان:</b><br/>
          في حالة $\\frac{z - z_B}{z - z_A} \\in i\\mathbb{R}^*$: الدائرة التي قطرها $[AB]$ تكون <b>محرومة وجوباً من $A$ و $B$</b> ($z \\neq z_A$ لتجنب المقام المعدوم!).
        `;
      } else {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">وضعية النقط:</span>
          ${GEO_PRESETS.map((g) => `
            <button type="button" data-m6-geo="${g.id}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${g.id === state.geoId ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${g.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>التحكم في زاوية $W = \\frac{z_C - z_A}{z_B - z_A}$ لتشخيص المثلث والاستقامية والتداور</span>
          <span class="text-purple-300" dir="ltr">$W = \\frac{z_C - z_A}{z_B - z_A}$</span>
        `;
        sliderLabel.innerHTML = 'قياس الزاوية الموجهة $(\\widehat{\\overrightarrow{AB}, \\overrightarrow{AC}})$ بالدرجات:';
        metricsGrid.innerHTML = [
          metricCard('الخارج العقدي $W = \\frac{z_C-z_A}{z_B-z_A}$:', 'm6Val_geoW', '$0.50 + 0.87i$', 'text-cyan-300'),
          metricCard('المعيار $|W| = \\frac{AC}{AB}$:', 'm6Val_geoMod', '$1.00$', 'text-emerald-300'),
          metricCard('العمدة $\\arg(W)$:', 'm6Val_geoArg', '$+\\frac{\\pi}{3}\\;(+60^\\circ)$', 'text-amber-300'),
          metricCard('التأويل الهندسي المستنتج:', 'm6Val_geoType', 'مثلث متساوي الأضلاع', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🔺</span> <span>تتغير طبيعة المثلث لحظياً عند بلوغ $\\theta = 0^\\circ, 180^\\circ$ (استقامية)، $90^\\circ$ (تعامد)، أو $(|W|=1,\\; \\theta=60^\\circ)$ (متساوي الأضلاع)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>شرط تداور 4 نقط $A, B, C, D$:</b><br/>
          غير مستقيمية ويحقق خارجها $\\frac{z_D - z_A}{z_D - z_B} \\times \\frac{z_C - z_B}{z_C - z_A} \\in \\mathbb{R}^*$.
        `;
      }

      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);

      if (state.mode === 'alg-conj') {
        const a = state.reVal;
        const b = state.imVal;
        const mod = Math.hypot(a, b);
        const modSq = a * a + b * b;
        const clsStr = Math.abs(b) < 1e-2 ? 'حقيقي ($z \\in \\mathbb{R}$)' : (Math.abs(a) < 1e-2 ? 'تخيلي صرف ($i\\mathbb{R}$)' : 'عقدي عام');

        api.renderTex(sliderVal, `a = ${a.toFixed(1)},\\; b = ${b.toFixed(1)}`);
        api.renderTex(statusEq, `z = ${fmtC(a, b)} \\;\\mid\\; |z| = ${mod.toFixed(2)}`);

        const plane = c.createPlane(W, H, { originX: W / 2, originY: H / 2, scaleX: 54, scaleY: 42 });
        c.drawGrid(ctx, plane, { xMin: -5, xMax: 5, xStep: 1, yMin: -4, yMax: 4, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Projections and right triangle for M(a, b)
        const pxM = plane.toPxX(a), pyM = plane.toPxY(b);
        const pxO = plane.toPxX(0), pyO = plane.toPxY(0);
        const pxB = plane.toPxX(a), pyB = plane.toPxY(-b);
        const pxNeg = plane.toPxX(-a), pyNeg = plane.toPxY(-b);

        ctx.save();
        ctx.fillStyle = 'rgba(34,211,238,0.12)';
        ctx.beginPath();
        ctx.moveTo(pxO, pyO); ctx.lineTo(pxM, pyO); ctx.lineTo(pxM, pyM); ctx.closePath();
        ctx.fill();

        // Conjugate symmetry line
        c.drawLine(ctx, plane, a, b, a, -b, { color: '#fbbf24', lineWidth: 1.3, dash: [4, 3] });
        c.drawLine(ctx, plane, -a, -b, a, b, { color: '#fb7185', lineWidth: 1.2, dash: [3, 4] });

        // Vectors O->M, O->M', O->M''
        drawVec(ctx, plane, 0, 0, a, b, { color: '#22d3ee', lineWidth: 2.8 });
        drawVec(ctx, plane, 0, 0, a, -b, { color: '#34d399', lineWidth: 2.2 });
        drawVec(ctx, plane, 0, 0, -a, -b, { color: '#f43f5e', lineWidth: 2.0 });

        c.drawLabel(ctx, '$M(z)$', pxM + 8, pyM - 8, { color: '#67e8f9', font: 'bold 11.5px monospace' });
        c.drawLabel(ctx, "$M'(\\bar{z})$", pxB + 8, pyB + 16, { color: '#6ee7b7', font: 'bold 11.5px monospace' });
        c.drawLabel(ctx, "$M''(-z)$", pxNeg - 8, pyNeg + 16, { color: '#fda4af', font: 'bold 11px monospace', align: 'right' });
        c.drawLabel(ctx, '$\\text{Re}(z)$', W - 12, pyO - 8, { color: '#94a3b8', font: 'bold 11px monospace', align: 'right' });
        c.drawLabel(ctx, '$\\text{Im}(z)$', pxO + 8, 22, { color: '#94a3b8', font: 'bold 11px monospace' });
        ctx.restore();

        const elZ = hostEl.querySelector('#m6Val_z');
        const elZb = hostEl.querySelector('#m6Val_zb');
        const elM = hostEl.querySelector('#m6Val_mod');
        const elC = hostEl.querySelector('#m6Val_cls');
        if (elZ) api.renderTex(elZ, fmtC(a, b));
        if (elZb) api.renderTex(elZb, fmtC(a, -b));
        if (elM) elM.textContent = mod.toFixed(2);
        if (elC) api.setMathHtml(elC, `$ ${modSq.toFixed(2)}$ | ${clsStr}`);
      } else if (state.mode === 'trig-polar') {
        const thRad = (state.trigDeg * Math.PI) / 180;
        const r = state.trigR;
        const n = state.powN;
        const reZ = r * Math.cos(thRad);
        const imZ = r * Math.sin(thRad);

        const rPow = Math.pow(r, n);
        const thPow = n * thRad;
        // Wrap angle in (-pi, pi] for crisp display
        const thPowMod = ((thPow + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
        const rePow = Math.cos(thPow) * Math.min(rPow, 3.2);
        const imPow = Math.sin(thPow) * Math.min(rPow, 3.2);

        api.renderTex(sliderVal, `\\theta = ${state.trigDeg.toFixed(0)}^\\circ \\;(${thRad.toFixed(2)}\\text{ rad})`);
        api.renderTex(statusEq, `z = [${r.toFixed(1)}, ${thRad.toFixed(2)}] \\;\\mid\\; z^{${n}} = [${rPow.toFixed(2)}, ${thPowMod.toFixed(2)}]`);

        const plane = c.createPlane(W, H, { originX: W / 2, originY: H / 2, scaleX: 58, scaleY: 54 });
        c.drawGrid(ctx, plane, { xMin: -5, xMax: 5, xStep: 1, yMin: -3, yMax: 3, yStep: 1 });
        c.drawAxes(ctx, plane);

        // Circle of radius r
        const pxO = plane.toPxX(0), pyO = plane.toPxY(0);
        ctx.save();
        ctx.strokeStyle = 'rgba(34,211,238,0.28)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.ellipse(pxO, pyO, r * 58, r * 54, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Angle arc for z
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pxO, pyO, 34, 0, -thRad, thRad > 0);
        ctx.stroke();

        // Draw z, -z, z^n
        drawVec(ctx, plane, 0, 0, reZ, imZ, { color: '#22d3ee', lineWidth: 3 });
        drawVec(ctx, plane, 0, 0, -reZ, -imZ, { color: '#f43f5e', lineWidth: 2 });
        drawVec(ctx, plane, 0, 0, rePow, imPow, { color: '#fbbf24', lineWidth: 2.6 });

        c.drawLabel(ctx, '$z = [r, \\theta]$', plane.toPxX(reZ) + 8, plane.toPxY(imZ) - 6, { color: '#67e8f9', font: 'bold 11px monospace' });
        c.drawLabel(ctx, '$-z = [r, \\theta+\\pi]$', plane.toPxX(-reZ) - 8, plane.toPxY(-imZ) + 14, { color: '#fda4af', font: 'bold 10.5px monospace', align: 'right' });
        c.drawLabel(ctx, `$z^{${n}}$`, plane.toPxX(rePow) + 8, plane.toPxY(imPow) - 8, { color: '#fde68a', font: 'bold 11.5px monospace' });
        ctx.restore();

        const elTZ = hostEl.querySelector('#m6Val_trZ');
        const elAZ = hostEl.querySelector('#m6Val_algZ');
        const elTP = hostEl.querySelector('#m6Val_trPow');
        const elNC = hostEl.querySelector('#m6Val_negConj');
        if (elTZ) api.renderTex(elTZ, `[${r.toFixed(2)}, ${thRad.toFixed(2)}\\text{ rad}]`);
        if (elAZ) api.renderTex(elAZ, fmtC(reZ, imZ));
        if (elTP) api.renderTex(elTP, `[${rPow.toFixed(2)}, ${thPowMod.toFixed(2)}\\text{ rad}]`);
        if (elNC) api.renderTex(elNC, `[${r.toFixed(1)}, ${(thRad >= 0 ? thRad - Math.PI : thRad + Math.PI).toFixed(2)}] \\mid [${r.toFixed(1)}, ${(-thRad).toFixed(2)}]`);
      } else if (state.mode === 'loci-angles') {
        const lp = LOCI_PRESETS.find((x) => x.id === state.locusId) || LOCI_PRESETS[0];
        const t = state.locusParam;
        const plane = c.createPlane(W, H, { originX: W / 2 - 20, originY: H / 2 + 25, scaleX: 54, scaleY: 46 });
        c.drawGrid(ctx, plane, { xMin: -5, xMax: 6, xStep: 1, yMin: -3, yMax: 4, yStep: 1 });
        c.drawAxes(ctx, plane);

        let mx = 0, my = 0, distTxt = '', locusName = '';
        ctx.save();
        if (state.locusId === 'circle') {
          const wx = 1, wy = 1, R = 2.2;
          mx = wx + R * Math.cos(t);
          my = wy + R * Math.sin(t);
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(plane.toPxX(wx), plane.toPxY(wy), R * 54, R * 46, 0, 0, Math.PI * 2);
          ctx.stroke();
          c.drawPoint(ctx, plane, wx, wy, { fill: '#fbbf24', radius: 5 });
          c.drawLine(ctx, plane, wx, wy, mx, my, { color: '#67e8f9', lineWidth: 2 });
          c.drawLabel(ctx, '$\\Omega(1+i)$', plane.toPxX(wx) + 8, plane.toPxY(wy) + 14, { color: '#fde68a', font: 'bold 11px monospace' });
          distTxt = `\\Omega M = ${Math.hypot(mx - wx, my - wy).toFixed(2)} \\;(R=2.20)`;
          locusName = 'الدائرة $\\mathcal{C}(\\Omega, 2.2)$';
        } else if (state.locusId === 'mediatrice') {
          const ax = -1, ay = 0, bx = 2, by = 2;
          // Midpoint I(0.5, 1), normal vector AB=(3,2), tangent dir=(-2, 3) normalized
          const s = (t - 3.14) * 0.9;
          mx = 0.5 - 0.55 * s;
          my = 1.0 + 0.83 * s;
          c.drawLine(ctx, plane, ax, ay, bx, by, { color: '#475569', lineWidth: 1.4, dash: [4, 4] });
          c.drawLine(ctx, plane, 0.5 + 1.8, 1.0 - 2.7, 0.5 - 1.8, 1.0 + 2.7, { color: '#34d399', lineWidth: 2.5 });
          c.drawLine(ctx, plane, ax, ay, mx, my, { color: '#22d3ee', lineWidth: 1.6, dash: [3, 3] });
          c.drawLine(ctx, plane, bx, by, mx, my, { color: '#fbbf24', lineWidth: 1.6, dash: [3, 3] });
          c.drawPoint(ctx, plane, ax, ay, { fill: '#22d3ee', radius: 5 });
          c.drawPoint(ctx, plane, bx, by, { fill: '#fbbf24', radius: 5 });
          c.drawLabel(ctx, '$A(-1)$', plane.toPxX(ax) - 8, plane.toPxY(ay) + 16, { color: '#67e8f9', font: 'bold 11px monospace', align: 'right' });
          c.drawLabel(ctx, '$B(2+2i)$', plane.toPxX(bx) + 8, plane.toPxY(by) - 6, { color: '#fde68a', font: 'bold 11px monospace' });
          const dA = Math.hypot(mx - ax, my - ay);
          distTxt = `MA = MB = ${dA.toFixed(2)}`;
          locusName = 'واسط القطعة $[AB]$';
        } else {
          const ax = -1.5, ay = 0.5, bx = 2.5, by = 0.5;
          const cx0 = 0.5, cy0 = 0.5, R = 2.0;
          mx = cx0 + R * Math.cos(t);
          my = cy0 + R * Math.sin(t);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.3;
          ctx.beginPath();
          ctx.ellipse(plane.toPxX(cx0), plane.toPxY(cy0), R * 54, R * 46, 0, 0, Math.PI * 2);
          ctx.stroke();
          c.drawLine(ctx, plane, ax, ay, mx, my, { color: '#22d3ee', lineWidth: 2 });
          c.drawLine(ctx, plane, bx, by, mx, my, { color: '#34d399', lineWidth: 2 });
          c.drawPoint(ctx, plane, ax, ay, { fill: '#f43f5e', radius: 5 });
          c.drawPoint(ctx, plane, bx, by, { fill: '#f43f5e', radius: 5 });
          c.drawLabel(ctx, '$A$ (مستثناة)', plane.toPxX(ax) - 8, plane.toPxY(ay) + 16, { color: '#fda4af', font: 'bold 10.5px monospace', align: 'right' });
          c.drawLabel(ctx, '$B$ (مستثناة)', plane.toPxX(bx) + 8, plane.toPxY(by) + 16, { color: '#fda4af', font: 'bold 10.5px monospace' });
          distTxt = `(AM) \\perp (BM) : 90^\\circ`;
          locusName = 'الدائرة قطرها $[AB] \\setminus \\{A, B\\}$';
        }

        c.drawPoint(ctx, plane, mx, my, { fill: '#f43f5e', radius: 6.5 });
        c.drawLabel(ctx, '$M(z)$', plane.toPxX(mx) + 8, plane.toPxY(my) - 8, { color: '#fda4af', font: 'bold 11.5px monospace' });
        ctx.restore();

        api.renderTex(sliderVal, `t = ${t.toFixed(2)}`);
        api.renderTex(statusEq, distTxt);
        const elZ = hostEl.querySelector('#m6Val_locZ');
        const elD = hostEl.querySelector('#m6Val_locDist');
        const elN = hostEl.querySelector('#m6Val_locName');
        if (elZ) api.renderTex(elZ, fmtC(mx, my));
        if (elD) api.renderTex(elD, distTxt);
        if (elN) api.setMathHtml(elN, locusName);
      } else {
        const deg = state.geoDeg;
        const th = (deg * Math.PI) / 180;
        const r = state.geoMod;
        const reW = r * Math.cos(th);
        const imW = r * Math.sin(th);

        // Fixed A(0, 0), B(2.5, 0) for instant intuition -> C = B rotated/scaled by W
        const ax = -1.4, ay = -0.8;
        const lenAB = 2.8;
        const bx = ax + lenAB, by = ay;
        const cxPt = ax + lenAB * reW;
        const cyPt = ay + lenAB * imW;

        let triType = 'مثلث كيفي';
        if (deg === 0 || deg === 180) triType = 'نقط مستقيمية ($W \\in \\mathbb{R}^*$)';
        else if (Math.abs(deg - 90) <= 1 && Math.abs(r - 1.0) < 0.05) triType = 'قائم ومتساوي الساقين في $A$ ✓';
        else if (Math.abs(deg - 90) <= 1) triType = 'مثلث قائم الزاوية في $A$ ✓';
        else if (Math.abs(deg - 60) <= 1 && Math.abs(r - 1.0) < 0.05) triType = 'مثلث متساوي الأضلاع ✓';
        else if (state.geoId === 'cocyclic') triType = 'متداورة $A,B,C,D$ (النسبة $\\in \\mathbb{R}^*$) ✓';

        api.renderTex(sliderVal, `\\theta = ${deg.toFixed(0)}^\\circ \\;(${th.toFixed(2)}\\text{ rad})`);
        api.renderTex(statusEq, `W = ${fmtC(reW, imW)} \\;\\mid\\; |W| = ${r.toFixed(2)}`);

        const plane = c.createPlane(W, H, { originX: W / 2 - 40, originY: H / 2 + 45, scaleX: 56, scaleY: 50 });
        c.drawGrid(ctx, plane, { xMin: -5, xMax: 6, xStep: 1, yMin: -2, yMax: 4, yStep: 1 });
        c.drawAxes(ctx, plane);

        ctx.save();
        if (state.geoId === 'cocyclic') {
          const ox = 0.0, oy = 0.6, rc = 2.0;
          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(plane.toPxX(ox), plane.toPxY(oy), rc * 56, rc * 50, 0, 0, Math.PI * 2);
          ctx.stroke();
          const pts = [
            { l: 'A', x: ox + rc * Math.cos(0.3), y: oy + rc * Math.sin(0.3) },
            { l: 'B', x: ox + rc * Math.cos(1.6), y: oy + rc * Math.sin(1.6) },
            { l: 'C', x: ox + rc * Math.cos(3.2), y: oy + rc * Math.sin(3.2) },
            { l: 'D', x: ox + rc * Math.cos(4.8), y: oy + rc * Math.sin(4.8) }
          ];
          pts.forEach((pt) => {
            c.drawPoint(ctx, plane, pt.x, pt.y, { fill: '#34d399', radius: 5.5 });
            c.drawLabel(ctx, `$ ${pt.l}$`, plane.toPxX(pt.x) + 8, plane.toPxY(pt.y) - 6, { color: '#6ee7b7', font: 'bold 12px monospace' });
          });
          c.drawLabel(ctx, 'النسبة المزدوجة $\\in \\mathbb{R}^*$', plane.toPxX(ox) + 122, plane.toPxY(oy), { color: '#d8b4fe', font: 'bold 11.5px monospace' });
        } else {
          c.drawLine(ctx, plane, bx, by, cxPt, cyPt, { color: '#475569', lineWidth: 1.5, dash: [4, 3] });
          drawVec(ctx, plane, ax, ay, bx, by, { color: '#22d3ee', lineWidth: 2.8 });
          drawVec(ctx, plane, ax, ay, cxPt, cyPt, { color: '#34d399', lineWidth: 2.8 });

          const pxA = plane.toPxX(ax), pyA = plane.toPxY(ay);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(pxA, pyA, 34, 0, -th, true);
          ctx.stroke();

          c.drawLabel(ctx, '$A$', pxA - 14, pyA + 16, { color: '#cbd5e1', font: 'bold 12px monospace' });
          c.drawLabel(ctx, '$B$', plane.toPxX(bx) + 6, plane.toPxY(by) + 16, { color: '#67e8f9', font: 'bold 12px monospace' });
          c.drawLabel(ctx, '$C$', plane.toPxX(cxPt) + 8, plane.toPxY(cyPt) - 8, { color: '#6ee7b7', font: 'bold 12px monospace' });
        }
        ctx.restore();

        const elW = hostEl.querySelector('#m6Val_geoW');
        const elM = hostEl.querySelector('#m6Val_geoMod');
        const elA = hostEl.querySelector('#m6Val_geoArg');
        const elT = hostEl.querySelector('#m6Val_geoType');
        if (elW) api.renderTex(elW, fmtC(reW, imW));
        if (elM) elM.textContent = r.toFixed(2);
        if (elA) api.renderTex(elA, `${th.toFixed(2)}\\text{ rad } (${deg.toFixed(0)}^\\circ)`);
        if (elT) api.setMathHtml(elT, triType);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'alg-conj') {
        slider.min = -4.0; slider.max = 4.0; slider.step = 0.1; slider.value = state.reVal.toFixed(1);
      } else if (modeId === 'trig-polar') {
        slider.min = -180; slider.max = 180; slider.step = 1; slider.value = state.trigDeg.toFixed(0);
      } else if (modeId === 'loci-angles') {
        slider.min = 0; slider.max = 6.28; slider.step = 0.05; slider.value = state.locusParam.toFixed(2);
      } else {
        slider.min = 0; slider.max = 180; slider.step = 1; slider.value = state.geoDeg.toFixed(0);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-m6-mode]');
      if (mBtn) return setMode(mBtn.dataset.m6Mode);
      const imBtn = e.target.closest('[data-m6-im]');
      if (imBtn) {
        state.imVal = parseFloat(imBtn.dataset.m6Im);
        syncChrome();
        return drawFrame();
      }
      const rBtn = e.target.closest('[data-m6-r]');
      if (rBtn) {
        state.trigR = parseFloat(rBtn.dataset.m6R);
        syncChrome();
        return drawFrame();
      }
      const nBtn = e.target.closest('[data-m6-n]');
      if (nBtn) {
        state.powN = parseInt(nBtn.dataset.m6N, 10);
        syncChrome();
        return drawFrame();
      }
      const locBtn = e.target.closest('[data-m6-loc]');
      if (locBtn) {
        state.locusId = locBtn.dataset.m6Loc;
        syncChrome();
        return drawFrame();
      }
      const gBtn = e.target.closest('[data-m6-geo]');
      if (gBtn) {
        state.geoId = gBtn.dataset.m6Geo;
        const gp = GEO_PRESETS.find((x) => x.id === state.geoId);
        if (gp) {
          state.geoDeg = gp.deg;
          state.geoMod = gp.ratioMod;
          slider.value = state.geoDeg.toFixed(0);
        }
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
      state.reVal = 2.0;
      state.imVal = 2.0;
      state.trigDeg = 60;
      state.trigR = 1.5;
      state.powN = 2;
      state.locusId = 'circle';
      state.locusParam = 1.2;
      state.geoId = 'equilateral';
      state.geoDeg = 60;
      state.geoMod = 1.0;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'alg-conj') state.reVal = v;
      else if (state.mode === 'trig-polar') state.trigDeg = v;
      else if (state.mode === 'loci-angles') state.locusParam = v;
      else state.geoDeg = v;
      drawFrame();
    });

    hostEl._m6SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('alg-conj');
  }

  global.EulerAcademy.registerSimulator('math-06', { mount });
})(window);
