/**
 * Euler Academy — Interactive 4-Mode 3D Analytical Geometry & Sphere Lab (Math Lesson 11 — 2BAC PC)
 * (1. Plane Equation, Normal Vector n & Point-to-Plane Distance d(Omega, (P)) + Orthogonal Projection H,
 *  2. Sphere (S) & Cutting Plane (P): d > R, d = R (Tangent), d < R (Circle radius r = sqrt(R^2 - d^2)),
 *  3. Cross Product u ^ v, Orientation, Collinearity (theta = 0 or 180) & Triangle/Parallelogram Area,
 *  4. Line-Sphere Intersection & Point-to-Line Distance d(Omega, D) = ||AOmega ^ u|| / ||u||)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'plane-dist', label: '1. المستوى والمسافة $d(\\Omega,(P))$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'sphere-plane', label: '2. الفلكة ومستوى ($r=\\sqrt{R^2-d^2}$)', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'cross-area', label: '3. الجداء المتجهي والمساحة', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'line-sphere', label: '4. المستقيم والفلكة $d(\\Omega,(D))$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const OMEGA_PRESETS = {
    std: { x: 4, y: 2, label: '$\\Omega(4, 2, z_0)$' },
    org: { x: 0, y: 1, label: '$\\Omega(0, 1, z_0)$' },
    alt: { x: -1, y: 3, label: '$\\Omega(-1, 3, z_0)$' }
  };

  const CROSS_PRESETS = {
    pvec: { u: 3.0, v: 4.0, label: '$\\|\\vec{u}\\|=3,\\; \\|\\vec{v}\\|=4$' },
    med: { u: 4.0, v: 2.5, label: '$\\|\\vec{u}\\|=4,\\; \\|\\vec{v}\\|=2.5$' },
    sym: { u: 3.5, v: 3.5, label: '$\\|\\vec{u}\\|=3.5,\\; \\|\\vec{v}\\|=3.5$' }
  };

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
      mode: 'plane-dist',
      omegaKey: 'std', // 'std' | 'org' | 'alt'
      z0: 1.0, // [-4.0 .. 5.0]
      R: 5.0, // Mode 2 Sphere radius [3.0 | 5.0 | 6.0]
      planeD: 3.0, // Mode 2 distance d [0.0 .. 7.0]
      crossKey: 'pvec', // 'pvec' | 'med' | 'sym'
      thetaDeg: 60, // [0 .. 180]
      lsR: 3.0, // Mode 4 Sphere radius [2.0 | 3.0 | 4.0]
      lineD: 2.24, // Mode 4 distance d [0.0 .. 5.0]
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
                مختبر الهندسة الفضائية • الرياضيات الدرس 11
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Espace, Plan, Sphère &amp; Produit Vectoriel (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي المستوى والمسقط العمودي $H$، تقاطع الفلكة ومستوى، الجداء المتجهي $\\vec{u}\\wedge\\vec{v}$، ومسافة نقطة عن مستقيم
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-m11-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="m11SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="m11Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="m11Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="m11PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="m11ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="m11StatusEq" class="text-xs font-mono text-cyan-300" dir="ltr">$d(\Omega, P) = 3.00 \;\mid\; H(2, 3, -1)$</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="m11SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="m11SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="m11Slider" min="-4" max="5" step="0.1" value="1" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="m11MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="m11Banner"></div>
            <div id="m11RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#m11Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#m11SubBar');
    const legend = hostEl.querySelector('#m11Legend');
    const playBtn = hostEl.querySelector('#m11PlayBtn');
    const resetBtn = hostEl.querySelector('#m11ResetBtn');
    const statusEq = hostEl.querySelector('#m11StatusEq');
    const slider = hostEl.querySelector('#m11Slider');
    const sliderLabel = hostEl.querySelector('#m11SliderLabel');
    const sliderVal = hostEl.querySelector('#m11SliderVal');
    const metricsGrid = hostEl.querySelector('#m11MetricsGrid');
    const banner = hostEl.querySelector('#m11Banner');
    const ruleBox = hostEl.querySelector('#m11RuleBox');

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

      if (state.mode === 'plane-dist') {
        state.z0 += dt * 2.2;
        if (state.z0 > 5.0) state.z0 = -4.0;
        slider.value = state.z0.toFixed(1);
      } else if (state.mode === 'sphere-plane') {
        state.planeD += dt * 1.6;
        if (state.planeD > 7.0) state.planeD = 0.0;
        slider.value = state.planeD.toFixed(1);
      } else if (state.mode === 'cross-area') {
        state.thetaDeg += dt * 42;
        if (state.thetaDeg > 180) state.thetaDeg = 0;
        slider.value = Math.round(state.thetaDeg);
      } else {
        state.lineD += dt * 1.25;
        if (state.lineD > 5.0) state.lineD = 0.0;
        slider.value = state.lineD.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-m11-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'plane-dist') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">إحداثيات النقطة $\\Omega$ أمام المستوى $(P): 2x-y+2z+1=0$:</span>
          ${Object.entries(OMEGA_PRESETS).map(([k, p]) => `
            <button type="button" data-m11-om="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.omegaKey === k ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>حساب $d(\\Omega, (P)) = \\frac{|2x_0 - y_0 + 2z_0 + 1|}{3}$ وإحداثيات المسقط العمودي $H$ على $(P)$</span>
          <span class="text-cyan-300" dir="ltr">$\\|\\vec{n}\\| = \\sqrt{4+1+4} = 3$</span>
        `;
        sliderLabel.innerHTML = 'الأنسوب $z_0$ للنقطة $\\Omega$ ($z_0 \\in [-4, 5]$):';
        metricsGrid.innerHTML = [
          metricCard('المسافة $d(\\Omega, (P))$:', 'm11Val_dp', '3.00', 'text-cyan-300'),
          metricCard('وسيط التقاطع $t$:', 'm11Val_t', '-1.00', 'text-amber-300'),
          metricCard('المسقط العمودي $H$:', 'm11Val_h', '$(2.0, 3.0, -1.0)$', 'text-emerald-300'),
          metricCard('وضع النقطة $\\Omega$:', 'm11Val_in', 'خارج $(P)$', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>📐</span> <span>تذكّر: تنتمي النقطة $\\Omega$ للمستوى $(P)$ عندما تنعدم المسافة $d(\\Omega,(P))=0$، وحينها ينطبق المسقط العمودي $H$ على $\\Omega$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>خوارزمية إيجاد المسقط العمودي $H$:</b><br/>
          نكتب تمثيل $(D(\\Omega, \\vec{n}))$ ثم نعوّض في $(P)$ فنجد $t = -\\frac{ax_0+by_0+cz_0+d}{a^2+b^2+c^2}$ ومنه <bdi class="math-inline" dir="ltr">$H = \\Omega + t\\vec{n}$</bdi>.
        `;
      } else if (state.mode === 'sphere-plane') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">شعاع الفلكة $(S(\\Omega, R))$:</span>
          ${[3, 5, 6].map((rv) => `
            <button type="button" data-m11-rad="${rv}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.R === rv ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$R = ${rv}.0$</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>مقارنة المسافة $d = d(\\Omega, (P))$ بالشعاع $R$ لتحديد طبيعة تقاطع الفلكة $(S)$ مع المستوى $(P)$</span>
          <span class="text-emerald-300" dir="ltr">$r = \\sqrt{R^2 - d^2}$</span>
        `;
        sliderLabel.innerHTML = 'مسافة المركز عن المستوى $d = d(\\Omega, (P))$:';
        metricsGrid.innerHTML = [
          metricCard('الشعاع $R$ مقابل $d$:', 'm11Val_dr', '$d = 3.0 \\lt R = 5.0$', 'text-cyan-300'),
          metricCard('شعاع دائرة التقاطع $r$:', 'm11Val_rc', '4.00', 'text-emerald-300'),
          metricCard('طبيعة التقاطع $(S)\\cap(P)$:', 'm11Val_spstate', 'دائرة $(\\mathcal{C})$', 'text-amber-300'),
          metricCard('قاعدة فيتاغورس:', 'm11Val_pyth', '$3^2 + 4^2 = 5^2$', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🔮</span> <span>فخ كلاسيكي: شعاع الدائرة $(\\mathcal{C})$ عند $d \\lt R$ هو <b>$r = \\sqrt{R^2 - d^2}$</b> وليس $R - d$؛ وعند $d = R$ يصبح $(P)$ مماساً في نقطة وحيدة $H$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>الحالات الثلاث لتقاطع فلكة ومستوى:</b><br/>
          • $d \\lt R \\implies$ دائرة مركزها $H$ وشعاعها $\\sqrt{R^2-d^2}$ | • $d = R \\implies$ نقطة تماس $H$ | • $d \\gt R \\implies \\emptyset$.
        `;
      } else if (state.mode === 'cross-area') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">منظما المتجهتين:</span>
          ${Object.entries(CROSS_PRESETS).map(([k, p]) => `
            <button type="button" data-m11-cr="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.crossKey === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>منظم الجداء المتجهي <bdi class="math-inline" dir="ltr">$\\|\\vec{u}\\wedge\\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\,|\\sin\\theta|$</bdi> ومساحتا متوازي الأضلاع والمثلث</span>
          <span class="text-amber-300" dir="ltr">$\\theta \\in [0^\\circ, 180^\\circ]$</span>
        `;
        sliderLabel.innerHTML = 'الزاوية الهندسية $\\theta = (\\widehat{\\vec{u}, \\vec{v}})$ بالدرجات ($^\\circ$):';
        metricsGrid.innerHTML = [
          metricCard('منظم $\\|\\vec{u}\\wedge\\vec{v}\\|$', 'm11Val_wnorm', '10.39', 'text-amber-300'),
          metricCard('مساحة متوازي الأضلاع:', 'm11Val_par', '$10.39\\text{ u.a}$', 'text-cyan-300'),
          metricCard('مساحة المثلث $\\frac{1}{2}\\|\\vec{u}\\wedge\\vec{v}\\|$', 'm11Val_tri', '$5.20\\text{ u.a}$', 'text-emerald-300'),
          metricCard('الاستقامية:', 'm11Val_col', 'غير مستقيميتين', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>⚡</span> <span>تبلغ المساحة ذروتها عند التعامد $\\theta = 90^\\circ$ ($|\\sin 90^\\circ|=1$)، وتنعدم كلياً عند $\\theta = 0^\\circ$ أو $180^\\circ$ لأن المتجهتين مستقيميتان!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>إشارات المحددات الصغرى وتطبيقات المساحة:</b><br/>
          لا تنسَ إشارة <b>($-$)</b> أمام المحدّد الثاني لـ $\\vec{j}$! ومساحة المثلث هي <b>نصف</b> منظم الجداء المتجهي بينما مساحة متوازي الأضلاع هي المنظم كاملاً.
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">شعاع الفلكة $(S(\\Omega, R))$:</span>
          ${[2, 3, 4].map((rv) => `
            <button type="button" data-m11-lsr="${rv}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.lsR === rv ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$R = ${rv}.0$</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>حساب $d(\\Omega, (D)) = \\frac{\\|\\overrightarrow{A\\Omega}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$ والوضع النسبي لمستقيم $(D)$ وفلكة $(S)$</span>
          <span class="text-purple-300" dir="ltr">$|M_1 M_2| = 2\\sqrt{R^2 - d^2}$</span>
        `;
        sliderLabel.innerHTML = 'مسافة المركز عن المستقيم $d(\\Omega, (D))$:';
        metricsGrid.innerHTML = [
          metricCard('المسافة $d(\\Omega, (D))$:', 'm11Val_ld', '2.24', 'text-purple-300'),
          metricCard('مقارنة $d$ مع $R$:', 'm11Val_lcmp', '$d \\lt R$ (نقطتان)', 'text-cyan-300'),
          metricCard('المميز الموافق $\\delta$:', 'm11Val_ldelta', '$\\delta \\gt 0$', 'text-emerald-300'),
          metricCard('طول الوتر $|M_1M_2|$:', 'm11Val_chord', '4.00', 'text-amber-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🧭</span> <span>طريقتان متطابقتان في أمثلة عددية: مقارنة $d(\\Omega,(D)) = \\frac{\\|\\overrightarrow{A\\Omega}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$ مع $R$، أو تعويض تمثيل $(D)$ في معادلة $(S)$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>نتائج الوضع النسبي لمستقيم وفلكة:</b><br/>
          • $d \\lt R \\iff \\delta \\gt 0$: نقطتا تقاطع | • $d = R \\iff \\delta = 0$: المستقيم مماس في $H$ | • $d \\gt R \\iff \\delta \\lt 0$: تقاطع فارغ.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawArrow2d(x1, y1, x2, y2, col, lw = 2.2) {
      const ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.save();
      ctx.strokeStyle = col;
      ctx.fillStyle = col;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      const head = 8;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 7), y2 - head * Math.sin(ang - Math.PI / 7));
      ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 7), y2 - head * Math.sin(ang + Math.PI / 7));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'plane-dist') {
        const om = OMEGA_PRESETS[state.omegaKey];
        const x0 = om.x;
        const y0 = om.y;
        const z0 = state.z0;
        const valP = 2 * x0 - y0 + 2 * z0 + 1;
        const d = Math.abs(valP) / 3;
        const t = -valP / 9;
        const hx = x0 + 2 * t;
        const hy = y0 - t;
        const hz = z0 + 2 * t;
        const sign = valP >= 0 ? 1 : -1;

        // Plane (P) tilted parallelogram in center-lower canvas
        ctx.fillStyle = 'rgba(34, 211, 238, 0.12)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(110, 290);
        ctx.lineTo(220, 195);
        ctx.lineTo(590, 195);
        ctx.lineTo(480, 290);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        c.drawLabel(ctx, 'المستوى $(P): 2x - y + 2z + 1 = 0$', 135, 276, { color: '#38bdf8', font: 'bold 11px monospace' });

        // Normal vector n at A=(200, 244)
        drawArrow2d(200, 244, 200, 136, '#10b981', 2.4);
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(200, 232, 12, 12);
        c.drawLabel(ctx, '$\\vec{n}(2, -1, 2) \\;\\mid\\; \\|\\vec{n}\\|=3$', 138, 124, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

        // Projected point H at center of plane & Omega offset vertically along normal
        const pxH = 405;
        const pyH = 242;
        const pyOm = pyH - sign * d * 28; // 28 px per unit

        // Vertical orthogonal line (D) through H
        ctx.save();
        ctx.strokeStyle = '#64748b';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(pxH, 42);
        ctx.lineTo(pxH, 368);
        ctx.stroke();
        ctx.restore();

        // Segment Omega-H
        if (d > 0.05) {
          ctx.save();
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(pxH, pyOm);
          ctx.lineTo(pxH, pyH);
          ctx.stroke();
          ctx.restore();
          ctx.strokeStyle = '#fde68a';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(pxH - 12, pyOm < pyH ? pyH - 12 : pyH, 12, 12);
        }

        // Points H & Omega
        ctx.beginPath();
        ctx.arc(pxH, pyH, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
        c.drawLabel(ctx, `$H(${hx.toFixed(1)}, ${hy.toFixed(1)}, ${hz.toFixed(1)})$`, pxH + 14, pyH + 4, { color: '#fde68a', font: 'bold 10.5px monospace' });

        ctx.beginPath();
        ctx.arc(pxH, pyOm, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = d < 0.08 ? '#34d399' : '#f43f5e';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        c.drawLabel(ctx, `$\\Omega(${x0}, ${y0}, ${z0.toFixed(1)})$`, pxH + 14, pyOm + 4, { color: '#fda4af', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `$d = ${d.toFixed(2)}$`, pxH - 12, 0.5 * (pyOm + pyH) + 4, { color: '#fde68a', font: 'bold 11px monospace', align: 'right' });

        api.renderTex(sliderVal, `z_0 = ${z0.toFixed(1)}`);
        api.renderTex(statusEq, `d(\\Omega, P) = ${d.toFixed(2)} \\;\\mid\\; H(${hx.toFixed(1)}, ${hy.toFixed(1)}, ${hz.toFixed(1)})`);
        hostEl.querySelector('#m11Val_dp').textContent = d.toFixed(2);
        hostEl.querySelector('#m11Val_t').textContent = t.toFixed(2);
        api.renderTex(hostEl.querySelector('#m11Val_h'), `(${hx.toFixed(1)}, ${hy.toFixed(1)}, ${hz.toFixed(1)})`);
        api.setMathHtml(hostEl.querySelector('#m11Val_in'), d < 0.08 ? 'ينتمي إلى $(P)$!' : valP > 0 ? 'فوق $(P)$ (موجب)' : 'تحت $(P)$ (سالب)');
      } else if (state.mode === 'sphere-plane') {
        const R = state.R;
        const d = state.planeD;
        const pxPerUnit = 22;
        const cx = 310;
        const cy = 205;
        const radPx = R * pxPerUnit;

        // Draw Sphere (S)
        const grad = ctx.createRadialGradient(cx - radPx * 0.3, cy - radPx * 0.3, 8, cx, cy, radPx);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
        grad.addColorStop(1, 'rgba(15, 23, 42, 0.14)');
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#38bdf8';
        ctx.stroke();

        // Cutting Plane vertical position: y = cy - d * pxPerUnit
        const pyP = cy - d * pxPerUnit;
        ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
        ctx.strokeStyle = d > R ? '#f43f5e' : Math.abs(d - R) < 0.12 ? '#fbbf24' : '#34d399';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx - 195, pyP + 14);
        ctx.lineTo(cx - 145, pyP - 14);
        ctx.lineTo(cx + 195, pyP - 14);
        ctx.lineTo(cx + 145, pyP + 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        c.drawLabel(ctx, '$(P)$', cx + 178, pyP - 4, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

        // Intersection circle (C) when d < R
        const r = d < R ? Math.sqrt(Math.max(0, R * R - d * d)) : 0;
        if (r > 0.05) {
          const rPx = r * pxPerUnit;
          ctx.beginPath();
          ctx.ellipse(cx, pyP, rPx, Math.max(4, rPx * 0.22), 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(34, 211, 238, 0.24)';
          ctx.fill();
          ctx.lineWidth = 2.4;
          ctx.strokeStyle = '#34d399';
          ctx.stroke();

          // Right triangle Omega - H - M
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx, pyP);
          ctx.lineTo(cx + rPx, pyP);
          ctx.stroke();

          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + rPx, pyP);
          ctx.stroke();

          ctx.strokeStyle = '#fde68a';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(cx, pyP, 10, 10);

          c.drawLabel(ctx, `$r = ${r.toFixed(2)}$`, cx + rPx * 0.45, pyP - 10, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
          c.drawLabel(ctx, `$R = ${R.toFixed(1)}$`, cx + rPx * 0.56, 0.5 * (cy + pyP) + 12, { color: '#fda4af', font: 'bold 10px monospace' });
        }

        // Center Omega & H
        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#f43f5e';
        ctx.fill();
        c.drawLabel(ctx, '$\\Omega$', cx - 10, cy + 5, { color: '#fda4af', font: 'bold 10.5px monospace', align: 'right' });

        ctx.beginPath();
        ctx.arc(cx, pyP, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
        c.drawLabel(ctx, `$H\\;(d=${d.toFixed(1)})$`, cx - 10, pyP - 6, { color: '#fde68a', font: 'bold 10px monospace', align: 'right' });

        const cmpLabel = Math.abs(d - R) < 0.12
          ? 'مماس في $H$ ($r=0$)'
          : d < R
            ? 'دائرة $(\\mathcal{C})$'
            : 'تقاطع فارغ ($\\emptyset$)';
        const colTag = Math.abs(d - R) < 0.12 ? 'تماس ($d = R$)' : d < R ? `دائرة ($r = ${r.toFixed(2)}$)` : 'تقاطع فارغ ($d \\gt R$)';
        c.drawLabel(ctx, colTag, 38, 36, { color: d > R ? '#fda4af' : Math.abs(d - R) < 0.12 ? '#fde68a' : '#6ee7b7', font: 'bold 12px monospace' });

        api.renderTex(sliderVal, `d = ${d.toFixed(1)}`);
        api.renderTex(statusEq, `d = ${d.toFixed(1)} \\;\\mid\\; R = ${R.toFixed(1)} \\;\\mid\\; r = ${r.toFixed(2)}`);
        api.renderTex(hostEl.querySelector('#m11Val_dr'), `d=${d.toFixed(1)} ${d < R ? '\\lt' : d > R ? '\\gt' : '='} R=${R.toFixed(1)}`);
        api.setMathHtml(hostEl.querySelector('#m11Val_rc'), d < R ? `$ ${r.toFixed(2)}$` : Math.abs(d - R) < 0.12 ? '$0$ (نقطة $H$)' : 'غير معرف ($d \\gt R$)');
        api.setMathHtml(hostEl.querySelector('#m11Val_spstate'), cmpLabel);
        api.renderTex(hostEl.querySelector('#m11Val_pyth'), d < R ? `${d.toFixed(1)}^2 + ${r.toFixed(2)}^2 = ${R.toFixed(1)}^2` : `${d.toFixed(1)}^2 \\gt ${R.toFixed(1)}^2`);
      } else if (state.mode === 'cross-area') {
        const cr = CROSS_PRESETS[state.crossKey];
        const thRad = (state.thetaDeg * Math.PI) / 180;
        const wNorm = cr.u * cr.v * Math.abs(Math.sin(thRad));
        const triArea = 0.5 * wNorm;
        const isCol = Math.abs(Math.sin(thRad)) < 0.03;

        // Origin at (240, 278), u horizontally right along oblique ground, v angled by theta in horizontal perspective
        const ox = 240;
        const oy = 278;
        const sc = 46;
        const ux = cr.u * sc;
        const uy = 0;
        // Perspective projection of horizontal vector v at angle theta
        const vx = cr.v * sc * Math.cos(thRad);
        const vy = -cr.v * sc * 0.42 * Math.sin(thRad);

        // Shaded Parallelogram (O, U, U+V, V) and Triangle (O, U, V)
        ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + ux, oy + uy);
        ctx.lineTo(ox + ux + vx, oy + uy + vy);
        ctx.lineTo(ox + vx, oy + vy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Triangle half highlight
        ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + ux, oy + uy);
        ctx.lineTo(ox + vx, oy + vy);
        ctx.closePath();
        ctx.fill();

        // Vectors u, v, and vertical normal w = u ^ v (scaled 13 px per unit)
        drawArrow2d(ox, oy, ox + ux, oy + uy, '#38bdf8', 2.8);
        c.drawLabel(ctx, `$\\vec{u}\\;(\\|\\vec{u}\\|=${cr.u})$`, ox + ux + 8, oy + 6, { color: '#67e8f9', font: 'bold 10.5px monospace' });

        drawArrow2d(ox, oy, ox + vx, oy + vy, '#34d399', 2.8);
        c.drawLabel(ctx, `$\\vec{v}\\;(\\|\\vec{v}\\|=${cr.v})$`, ox + vx - 28, oy + vy - 12, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

        const wLenPx = wNorm * 13;
        if (wLenPx > 3) {
          drawArrow2d(ox, oy, ox, oy - wLenPx, '#f59e0b', 3.0);
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.2;
          ctx.strokeRect(ox, oy - 11, 11, 11);
          c.drawLabel(ctx, `$\\vec{u} \\wedge \\vec{v}\\;(\\|\\cdot\\| = ${wNorm.toFixed(2)})$`, ox + 12, oy - wLenPx - 6, { color: '#fde68a', font: 'bold 11px monospace' });
        } else {
          c.drawLabel(ctx, '$\\vec{u} \\wedge \\vec{v} = \\vec{0}$ (متجهتان مستقيميتان!)', ox, oy - 35, { color: '#fda4af', font: 'bold 11.5px monospace', align: 'center' });
        }

        // Angle arc label
        c.drawLabel(ctx, `$\\theta = ${state.thetaDeg.toFixed(0)}^\\circ$`, 38, 36, { color: '#fde68a', font: 'bold 12px monospace' });

        api.renderTex(sliderVal, `\\theta = ${state.thetaDeg.toFixed(0)}^\\circ`);
        api.renderTex(statusEq, `\\|\\vec{u} \\wedge \\vec{v}\\| = ${wNorm.toFixed(2)} \\;\\mid\\; \\mathcal{A}_{\\text{tri}} = ${triArea.toFixed(2)}`);
        hostEl.querySelector('#m11Val_wnorm').textContent = wNorm.toFixed(2);
        api.renderTex(hostEl.querySelector('#m11Val_par'), `${wNorm.toFixed(2)}\\text{ u.a}`);
        api.renderTex(hostEl.querySelector('#m11Val_tri'), `${triArea.toFixed(2)}\\text{ u.a}`);
        api.setMathHtml(hostEl.querySelector('#m11Val_col'), isCol ? 'مستقيميتان ($\\vec{0}$)!' : 'غير مستقيميتين');
      } else {
        const R = state.lsR;
        const d = state.lineD;
        const pxPerUnit = 36;
        const cx = 330;
        const cy = 205;
        const radPx = R * pxPerUnit;

        // Draw Sphere (S)
        const grad = ctx.createRadialGradient(cx - radPx * 0.3, cy - radPx * 0.3, 8, cx, cy, radPx);
        grad.addColorStop(0, 'rgba(192, 132, 252, 0.25)');
        grad.addColorStop(1, 'rgba(15, 23, 42, 0.14)');
        ctx.beginPath();
        ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#c084fc';
        ctx.stroke();

        // Horizontal/slightly slanted line (D) at vertical offset d above center
        const pyD = cy - d * pxPerUnit;
        ctx.strokeStyle = d > R ? '#f43f5e' : Math.abs(d - R) < 0.08 ? '#fbbf24' : '#22d3ee';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(70, pyD);
        ctx.lineTo(610, pyD);
        ctx.stroke();
        c.drawLabel(ctx, '$(D(A, \\vec{u}))$', 540, pyD - 10, { color: '#67e8f9', font: 'bold 10.5px monospace' });

        // Point A and direction u on (D)
        ctx.beginPath();
        ctx.arc(140, pyD, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
        c.drawLabel(ctx, '$A$', 136, pyD - 10, { color: '#fde68a', font: 'bold 10px monospace' });
        drawArrow2d(140, pyD, 210, pyD, '#34d399', 2.4);
        c.drawLabel(ctx, '$\\vec{u}$', 175, pyD + 14, { color: '#6ee7b7', font: 'bold 10px monospace' });

        // Perpendicular drop Omega-H
        ctx.save();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, pyD);
        ctx.stroke();
        ctx.restore();
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 1.1;
        ctx.strokeRect(cx, pyD, 10, 10);

        // Vector AOmega dashed
        ctx.save();
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(140, pyD);
        ctx.lineTo(cx, cy);
        ctx.stroke();
        ctx.restore();

        // Intersection points M1, M2 if d < R
        const chordHalf = d < R ? Math.sqrt(Math.max(0, R * R - d * d)) : 0;
        if (chordHalf > 0.05) {
          const dxPx = chordHalf * pxPerUnit;
          ctx.beginPath();
          ctx.arc(cx - dxPx, pyD, 5, 0, Math.PI * 2);
          ctx.arc(cx + dxPx, pyD, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#34d399';
          ctx.fill();
          c.drawLabel(ctx, '$M_1$', cx - dxPx - 14, pyD - 10, { color: '#6ee7b7', font: 'bold 10px monospace' });
          c.drawLabel(ctx, '$M_2$', cx + dxPx + 6, pyD - 10, { color: '#6ee7b7', font: 'bold 10px monospace' });
        }

        ctx.beginPath();
        ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#f43f5e';
        ctx.fill();
        c.drawLabel(ctx, `$\\Omega\\;(R=${R.toFixed(1)})$`, cx, cy + 16, { color: '#fda4af', font: 'bold 10.5px monospace', align: 'center' });
        ctx.beginPath();
        ctx.arc(cx, pyD, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
        c.drawLabel(ctx, `$H \\;\\mid\\; d=${d.toFixed(2)}$`, cx + 10, 0.5 * (cy + pyD) + 4, { color: '#fde68a', font: 'bold 10.5px monospace' });

        const stateTxt = Math.abs(d - R) < 0.08 ? '$d = R$ (نقطة تماس $H$)' : d < R ? '$d \\lt R$ (نقطتان $M_1, M_2$)' : '$d \\gt R$ (خارج الفلكة)';
        const deltaTxt = Math.abs(d - R) < 0.08 ? '\\delta = 0' : d < R ? '\\delta \\gt 0' : '\\delta \\lt 0';
        const chordLen = 2 * chordHalf;
        c.drawLabel(ctx, Math.abs(d - R) < 0.08 ? 'تماس (نقطة وحيدة $H$)' : d < R ? `قاطع ($|M_1 M_2|=${chordLen.toFixed(2)}$)` : 'خارج الفلكة ($\\emptyset$)', 38, 36, { color: d > R ? '#fda4af' : Math.abs(d - R) < 0.08 ? '#fde68a' : '#6ee7b7', font: 'bold 12px monospace' });

        api.renderTex(sliderVal, `d = ${d.toFixed(2)}`);
        api.renderTex(statusEq, `d(\\Omega, D) = ${d.toFixed(2)} \\;\\mid\\; R = ${R.toFixed(1)} \\;\\mid\\; |M_1M_2| = ${chordLen.toFixed(2)}`);
        hostEl.querySelector('#m11Val_ld').textContent = d.toFixed(2);
        api.setMathHtml(hostEl.querySelector('#m11Val_lcmp'), stateTxt);
        api.renderTex(hostEl.querySelector('#m11Val_ldelta'), deltaTxt);
        hostEl.querySelector('#m11Val_chord').textContent = chordLen.toFixed(2);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'plane-dist') {
        slider.min = -4.0; slider.max = 5.0; slider.step = 0.1; slider.value = state.z0.toFixed(1);
      } else if (modeId === 'sphere-plane') {
        slider.min = 0.0; slider.max = 7.0; slider.step = 0.1; slider.value = state.planeD.toFixed(1);
      } else if (modeId === 'cross-area') {
        slider.min = 0; slider.max = 180; slider.step = 2; slider.value = Math.round(state.thetaDeg);
      } else {
        slider.min = 0.0; slider.max = 5.0; slider.step = 0.05; slider.value = state.lineD.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-m11-mode]');
      if (mBtn) return setMode(mBtn.dataset.m11Mode);

      const omBtn = e.target.closest('[data-m11-om]');
      if (omBtn) {
        state.omegaKey = omBtn.dataset.m11Om;
        syncChrome();
        return drawFrame();
      }

      const radBtn = e.target.closest('[data-m11-rad]');
      if (radBtn) {
        state.R = parseFloat(radBtn.dataset.m11Rad);
        syncChrome();
        return drawFrame();
      }

      const crBtn = e.target.closest('[data-m11-cr]');
      if (crBtn) {
        state.crossKey = crBtn.dataset.m11Cr;
        syncChrome();
        return drawFrame();
      }

      const lsrBtn = e.target.closest('[data-m11-lsr]');
      if (lsrBtn) {
        state.lsR = parseFloat(lsrBtn.dataset.m11Lsr);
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
      state.omegaKey = 'std';
      state.z0 = 1.0;
      state.R = 5.0;
      state.planeD = 3.0;
      state.crossKey = 'pvec';
      state.thetaDeg = 60;
      state.lsR = 3.0;
      state.lineD = 2.24;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'plane-dist') state.z0 = v;
      else if (state.mode === 'sphere-plane') state.planeD = v;
      else if (state.mode === 'cross-area') state.thetaDeg = v;
      else state.lineD = v;
      drawFrame();
    });

    hostEl._m11SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('plane-dist');
  }

  global.EulerAcademy.registerSimulator('math-11', { mount });
})(window);
