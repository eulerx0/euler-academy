/**
 * Euler Academy — Interactive 4-Mode Mechanical Energy Laboratory (Physics Lesson 15 — 2BAC PC)
 * (1. Elastic Oscillator Energy Diagrams E(x) & E(t) across Horizontal/Inclined/Vertical Setups,
 *  2. Non-Conservative Dry Friction Dissipation ΔEm = W(f) = -f·d < 0,
 *  3. Torsion Pendulum Rotational Energy & Torsion Work W_{1->2} = ½C(θ₁² - θ₂²),
 *  4. Compound Pendulum Exact Potential Well mgd(1 - cosθ) vs Small-Angle ½mgdθ² & 2mgd Escape)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'elastic-parabola', label: '1. مخططا E(x) و E(t) للمرن', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'damped-work', label: '2. تبديد الاحتكاك والشغل', activeCls: 'bg-rose-500 text-slate-950 shadow' },
    { id: 'torsion-energy', label: '3. طاقة نواس اللي وشغله', activeCls: 'bg-purple-500 text-slate-950 shadow' },
    { id: 'pesant-barrier', label: '4. بئر الوازن وعَتَبة 2mgd', activeCls: 'bg-amber-500 text-slate-950 shadow' }
  ];

  const SETUP_PRESETS = {
    horiz: { alphaDeg: 0, label: 'أفقي ($\\alpha=0^\\circ$)' },
    incline: { alphaDeg: 30, label: 'مائل ($\\alpha=30^\\circ$)' },
    vert: { alphaDeg: 90, label: 'رأسي ($\\alpha=90^\\circ$)' }
  };

  const FRIC_PRESETS = {
    none: { fVal: 0, label: 'منعدم ($f = 0$, انحفاظ)' },
    light: { fVal: 0.10, label: 'ضعيف ($f = 0.10\\text{ N}$)' },
    strong: { fVal: 0.22, label: 'ملحوظ ($f = 0.22\\text{ N}$)' }
  };

  const TORS_PRESETS = {
    free: { mfVal: 0, label: 'حر محافظ ($|\\mathcal{M}_f|=0$)' },
    braked: { mfVal: 0.004, label: 'باحتكاك محور ($4.0\\text{ mN}\\cdot\\text{m}$)' },
    work: { mfVal: 0, label: 'تحليل الشغل $W_{0\\to\\theta}$' }
  };

  const PESANT_PRESETS = {
    osc: { w0Init: 4.5, label: 'ذبذبات صغيرة ($E_m \\ll 2mgd$)' },
    large: { w0Init: 9.4, label: 'سعة كبيرة ($E_m \\approx 0.88\\cdot 2mgd$)' },
    rotate: { w0Init: 11.2, label: 'دوران مستمر ($E_m \\gt 2mgd$)' }
  };

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  function drawSpring(ctx, x1, y1, x2, y2, coils, widthPx, strokeCol) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 14) return;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const lead = 10;
    const bodyLen = Math.max(8, len - 2 * lead);
    ctx.save();
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 1.8;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 + ux * lead, y1 + uy * lead);
    const segs = coils * 2;
    for (let i = 1; i <= segs; i++) {
      const along = lead + (bodyLen * (i - 0.5)) / segs;
      const side = i % 2 === 1 ? widthPx : -widthPx;
      ctx.lineTo(x1 + ux * along + nx * side, y1 + uy * along + ny * side);
    }
    ctx.lineTo(x2 - ux * lead, y2 - uy * lead);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // Piecewise exact dry Coulomb friction state at time t (m = 0.40 kg, K = 40 N/m -> w0 = 10 rad/s, T0/2 = pi/10 s)
  function evalCoulombOscillator(x0M, fN, t) {
    const m = 0.40;
    const K = 40.0;
    const w0 = Math.sqrt(K / m);
    const halfT = Math.PI / w0;
    if (fN <= 1e-6) {
      const x = x0M * Math.cos(w0 * t);
      const v = -w0 * x0M * Math.sin(w0 * t);
      return { x, v, dist: (t / halfT) * 2 * x0M - Math.abs(x0M - Math.abs(x)), peakNow: x0M, stopped: false };
    }
    const xf = fN / K;
    let peak = x0M;
    let signDir = -1; // starts going from +peak toward -
    let remT = t;
    let totalDist = 0;

    for (let k = 0; k < 40; k++) {
      if (peak <= xf + 1e-5) {
        return { x: signDir === -1 ? peak : -peak, v: 0, dist: totalDist, peakNow: peak, stopped: true };
      }
      const nextPeakMag = Math.max(0, peak - 2 * xf);
      if (remT <= halfT) {
        const amp = peak - xf;
        const eqCenter = signDir === -1 ? xf : -xf;
        const signedPeak = signDir === -1 ? peak : -peak;
        const rel = amp * Math.cos(w0 * remT);
        const x = eqCenter + (signedPeak - eqCenter) * Math.cos(w0 * remT);
        const v = -(signedPeak - eqCenter) * w0 * Math.sin(w0 * remT);
        totalDist += Math.abs(x - signedPeak);
        return { x, v, dist: totalDist, peakNow: peak, stopped: false };
      }
      totalDist += peak + nextPeakMag;
      peak = nextPeakMag;
      signDir = -signDir;
      remT -= halfT;
    }
    return { x: 0, v: 0, dist: totalDist, peakNow: peak, stopped: true };
  }

  // Exact RK4 integration of undamped compound pendulum E_m = 1/2 J theta'^2 + mgd(1 - cos theta)
  function evalPesantAtTime(w0Init, t) {
    const m = 0.50;
    const g = 10.0;
    const d = 0.30;
    const J = 0.060;
    const kCoef = (m * g * d) / J; // 1.5 / 0.06 = 25 s^-2
    let theta = 0;
    let omega = w0Init;
    const step = 0.004;
    const steps = Math.max(0, Math.round(t / step));
    const dt = steps > 0 ? t / steps : 0;
    for (let i = 0; i < steps; i++) {
      const a1 = -kCoef * Math.sin(theta);
      const t2 = theta + 0.5 * dt * omega;
      const w2 = omega + 0.5 * dt * a1;
      const a2 = -kCoef * Math.sin(t2);
      const t3 = theta + 0.5 * dt * w2;
      const w3 = omega + 0.5 * dt * a2;
      const a3 = -kCoef * Math.sin(t3);
      const t4 = theta + dt * w3;
      const w4 = omega + dt * a3;
      const a4 = -kCoef * Math.sin(t4);
      theta += (dt / 6) * (omega + 2 * w2 + 2 * w3 + w4);
      omega += (dt / 6) * (a1 + 2 * a2 + 2 * a3 + a4);
    }
    const Ec = 0.5 * J * omega * omega;
    const Epp = m * g * d * (1 - Math.cos(theta));
    const Em = 0.5 * J * w0Init * w0Init;
    return { theta, omega, Ec, Epp, Em };
  }

  function mount(hostEl, api) {
    const state = {
      mode: 'elastic-parabola',
      setupKey: 'incline',
      xmCm: 4.5, // [2.0 .. 6.0] cm
      elasticT: 0.28,
      fricKey: 'light',
      x0FricCm: 5.0, // [3.0 .. 6.0] cm
      fricT: 0.55,
      torsKey: 'work',
      thetaM: 0.50, // [0.20 .. 0.80] rad
      torsT: 0.25,
      pesantKey: 'large',
      pesantW0: 9.4, // [2.0 .. 14.0] rad/s
      pesantT: 0.35,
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
                مختبر الطاقة الميكانيكية • الفيزياء الدرس 15
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Aspects Énergétiques des Oscillateurs (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي مخططات الطاقة ($E_c, E_p, E_m$)، تبديد الاحتكاك ($W(\\vec{f})$)، نواس اللي، وعَتَبة $2mgd$ للنواس الوازن
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p15-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p15SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p15Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p15Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p15PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p15ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p15StatusEq" class="text-xs font-mono text-cyan-300" dir="ltr">Te = T0 / 2</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p15SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p15SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p15Slider" min="2.0" max="6.0" step="0.5" value="4.5" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p15MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p15Banner"></div>
            <div id="p15RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p15Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p15SubBar');
    const legend = hostEl.querySelector('#p15Legend');
    const playBtn = hostEl.querySelector('#p15PlayBtn');
    const resetBtn = hostEl.querySelector('#p15ResetBtn');
    const statusEq = hostEl.querySelector('#p15StatusEq');
    const slider = hostEl.querySelector('#p15Slider');
    const sliderLabel = hostEl.querySelector('#p15SliderLabel');
    const sliderVal = hostEl.querySelector('#p15SliderVal');
    const metricsGrid = hostEl.querySelector('#p15MetricsGrid');
    const banner = hostEl.querySelector('#p15Banner');
    const ruleBox = hostEl.querySelector('#p15RuleBox');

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
      const dt = state.lastTs ? Math.min(0.04, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (state.mode === 'elastic-parabola') {
        state.elasticT = (state.elasticT + dt) % 1.2566;
      } else if (state.mode === 'damped-work') {
        state.fricT += dt;
        if (state.fricT > 3.2) state.fricT = 0;
      } else if (state.mode === 'torsion-energy') {
        state.torsT = (state.torsT + dt) % 2.513;
      } else {
        state.pesantT += dt;
        if (state.pesantT > 3.0) state.pesantT = 0;
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p15-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'elastic-parabola') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">وضعية النواس ($m=0.40\\text{ kg},\\; K=40.0\\text{ N/m}$):</span>
          ${Object.entries(SETUP_PRESETS).map(([k, p]) => `
            <button type="button" data-p15-setup="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.setupKey === k ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>المخططان المتكافئان $E(x)$ و $E(t)$: تتبادل $E_c$ و $E_p$ في نصف دور خاص $T_e = \\frac{T_0}{2}$!</span>
          <span class="text-cyan-300" dir="ltr">$E_m = \\frac{1}{2}m\\dot{x}^2 + \\frac{1}{2}K x^2 = \\text{Cte}$</span>
        `;
        sliderLabel.innerHTML = 'وسع التذبذب $X_m$ ($\\text{cm}$):';
        metricsGrid.innerHTML = [
          metricCard('الطاقة الميكانيكية $E_m$:', 'p15Val_em', '40.5 mJ', 'text-emerald-300'),
          metricCard('طاقة الوضع اللحظية $E_p(x)$:', 'p15Val_ep', '0.0 mJ', 'text-amber-300'),
          metricCard('الطاقة الحركية $E_c(x)$:', 'p15Val_ec', '0.0 mJ', 'text-cyan-300'),
          metricCard('السرعة القصوى $v_{\\max}$:', 'p15Val_vmax', '0.45 m/s', 'text-purple-300')
        ].join('');
        ruleBox.innerHTML = `
          <p class="font-bold text-cyan-300">📌 قاعدة الامتحان الوطني (الفقرة 73):</p>
          <p>• في الأوضاع المائل والرأسي، تُدمج $E_{pp} + E_{pe} = \\frac{1}{2}Kx^2$ باختيار مرجعها $E_p(0)=0$ عند التوازن ($K\\Delta\\ell_0 = mg\\sin\\alpha$)!<br/>
          • تتساوى $E_c = E_p = \\frac{E_m}{2}$ دائماً عند $x = \\pm\\frac{X_m}{\\sqrt{2}}$، ويكون الدور الطاقي $T_e = \\frac{T_0}{2}$!</p>
        `;
      } else if (state.mode === 'damped-work') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">شدة الاحتكاك الصلب $f$:</span>
          ${Object.entries(FRIC_PRESETS).map(([k, p]) => `
            <button type="button" data-p15-fric="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.fricKey === k ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>انظر التناقص المدرج للطاقة $E_m(t)$ وفق مبرهنة الطاقة الميكانيكية $\\Delta E_m = W(\\vec{f}) = -f\\cdot d \\lt 0$!</span>
          <span class="text-rose-300" dir="ltr">$\\Delta E_m = E_m(t) - E_{m,0} = -f\\cdot d$</span>
        `;
        sliderLabel.innerHTML = 'الوسع البدئي $X_0$ ($\\text{cm}$):';
        metricsGrid.innerHTML = [
          metricCard('الطاقة البدئية $E_{m,0}$:', 'p15Val_em0', '50.0 mJ', 'text-slate-200'),
          metricCard('الطاقة الحالية $E_m(t)$:', 'p15Val_emn', '0.0 mJ', 'text-emerald-300'),
          metricCard('الطاقة المبددة $|W(\\vec{f})|$:', 'p15Val_wf', '0.0 mJ', 'text-rose-300'),
          metricCard('المسافة المقطوعة $d$:', 'p15Val_dist', '0.00 cm', 'text-amber-300')
        ].join('');
        ruleBox.innerHTML = `
          <p class="font-bold text-rose-300">📌 قاعدة الامتحان الوطني (تطبيقات $\\Delta E_m$):</p>
          <p>• بين موضعين يتوقف فيهما الجسم مؤقتاً ($v=0$)، تختزل $\\Delta E_m$ إلى $\\frac{1}{2}K(x_f^2 - X_0^2)$!<br/>
          • احسب دائماً المسافة الفعلية الكلية $d = X_0 + 2|x_1| + \\dots$ لتجنب إغفال الانعطافات!</p>
        `;
      } else if (state.mode === 'torsion-energy') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نظام نواس اللي ($C=0.20\\text{ N}\\cdot\\text{m/rad},\\; J_\\Delta=2.0\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$):</span>
          ${Object.entries(TORS_PRESETS).map(([k, p]) => `
            <button type="button" data-p15-tors="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.torsKey === k ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>الدوران الزاوي للنواس مع المخطط التربيعي الدقيق $E_{pt}(\\theta)=\\frac{1}{2}C\\theta^2$ وشغل المزدوجة $W(\\mathcal{M}_C)$!</span>
          <span class="text-purple-300" dir="ltr">$W_{1\\to 2} = \\frac{1}{2}C(\\theta_1^2 - \\theta_2^2)$</span>
        `;
        sliderLabel.innerHTML = 'الوسع الزاوي البدئي $\\theta_m$ ($\\text{rad}$):';
        metricsGrid.innerHTML = [
          metricCard('طاقة الوضع $E_{pt}(\\theta)$:', 'p15Val_ept', '0.0 mJ', 'text-amber-300'),
          metricCard('الطاقة الحركية $E_c(\\dot{\\theta})$:', 'p15Val_ecr', '0.0 mJ', 'text-cyan-300'),
          metricCard('شغل اللي $W_{\\theta_m \\to \\theta}$:', 'p15Val_wt', '0.0 mJ', 'text-purple-300'),
          metricCard('السرعة $\\dot{\\theta}_{\\max}$:', 'p15Val_wmax', '0.0 rad/s', 'text-emerald-300')
        ].join('');
        ruleBox.innerHTML = `
          <p class="font-bold text-purple-300">📌 قاعدة الامتحان الوطني (الفقرة 74):</p>
          <p>• جميع الحسابات الطاقية الزاوية تستوجب $\\theta$ و $\\theta_m$ <b>بالراديان ($\\text{rad}$)</b> حصراً.<br/>
          • $W_{1\\to 2}(\\mathcal{M}_C) = E_{pt}(\\theta_1) - E_{pt}(\\theta_2)$ موجبة أثناء الرجوع للتوازن وسالبة أثناء زيادة الفتل!</p>
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نظام الطاقة في النواس الوازن ($2mgd = 3.00\\text{ J}$):</span>
          ${Object.entries(PESANT_PRESETS).map(([k, p]) => `
            <button type="button" data-p15-pesant="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.pesantKey === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>مقارنة بئر الجهد الدقيق $E_{pp}=mgd(1-\\cos\\theta)$ بالتقريب $\\frac{1}{2}mgd\\theta^2$ وحاجز القمة $2mgd$!</span>
          <span class="text-amber-300" dir="ltr">$E_m = \\frac{1}{2}J_\\Delta\\dot{\\theta}^2 + mgd(1-\\cos\\theta)$</span>
        `;
        sliderLabel.innerHTML = 'السرعة الزاوية البدئية عند التوازن $\\dot{\\theta}_0$ ($\\text{rad/s}$):';
        metricsGrid.innerHTML = [
          metricCard('الطاقة الميكانيكية $E_m$:', 'p15Val_pem', '0.00 J', 'text-emerald-300'),
          metricCard('الحاجز عند القمة $2mgd$:', 'p15Val_bar', '3.00 J', 'text-rose-300'),
          metricCard('الزاوية الحالية $\\theta$:', 'p15Val_ang', '0.0°', 'text-cyan-300'),
          metricCard('طاقة الوضع $E_{pp}$:', 'p15Val_epp', '0.00 J', 'text-amber-300')
        ].join('');
        ruleBox.innerHTML = `
          <p class="font-bold text-amber-300">📌 قاعدة الامتحان الوطني (الفقرة 75):</p>
          <p>• في الذبذبات الصغيرة ($\\theta \\le 15^\\circ$ بالراديان): $E_{pp} \\approx \\frac{1}{2}mgd\\theta^2$ (الخط المنقط الأبيض).<br/>
          • في الزوايا الكبيرة أو لاختبار اجتياز القمة ($\\theta = \\pi$): نستعمل وجوباً الصيغة الدقيقة $mgd(1-\\cos\\theta)$، وعند $\\dot{\\theta}_0 \\gt 10.0\\text{ rad/s}$ تصبح $E_m \\gt 2mgd = 3.00\\text{ J}$ فيدور النواس باستمرار!</p>
        `;
      }
      api.renderMath(hostEl);
    }

    function drawElasticMode() {
      const m = 0.40;
      const K = 40.0;
      const w0 = Math.sqrt(K / m); // 10 rad/s
      const T0 = (2 * Math.PI) / w0;
      const Te = T0 / 2;
      const XmM = state.xmCm / 100;
      const Em = 0.5 * K * XmM * XmM;
      const x = XmM * Math.cos(w0 * state.elasticT);
      const v = -w0 * XmM * Math.sin(w0 * state.elasticT);
      const Ep = 0.5 * K * x * x;
      const Ec = Math.max(0, Em - Ep);
      const vmax = w0 * XmM;
      const alpha = SETUP_PRESETS[state.setupKey].alphaDeg * (Math.PI / 180);

      // Left Stage: animated spring oscillator (x: 16..270, y: 16..374)
      ctx.fillStyle = '#090e1c';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(14, 14, 252, 362, 12);
      ctx.fill();
      ctx.stroke();

      C().drawLabel(ctx, `${SETUP_PRESETS[state.setupKey].label} | $\\omega_0 = 10\\text{ rad/s}$`, 140, 32, { color: '#67e8f9', font: 'bold 11px Cairo', align: 'center' });

      // Tilted oscillator track centered around (140, 145)
      const cx = 140;
      const cy = 142;
      const angPlot = alpha === 0 ? 0 : (state.setupKey === 'vert' ? Math.PI / 2 : 0.46);
      const staticPx = state.setupKey === 'horiz' ? 0 : (state.setupKey === 'vert' ? 24 : 13);
      const ux = Math.cos(angPlot);
      const uy = Math.sin(angPlot);
      const wallDist = -92;
      const eqDist = -12 + staticPx;
      const curDist = eqDist + (x / 0.06) * 42;

      const wx = cx + ux * wallDist;
      const wy = cy + uy * wallDist;
      const mx = cx + ux * curDist;
      const my = cy + uy * curDist;

      // Track & wall
      ctx.save();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + ux * (wallDist - 6), cy + uy * (wallDist - 6) + 14);
      ctx.lineTo(cx + ux * 102, cy + uy * 102 + 14);
      ctx.stroke();

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      const perpX = -uy * 16;
      const perpY = ux * 16;
      ctx.moveTo(wx - perpX, wy - perpY);
      ctx.lineTo(wx + perpX, wy + perpY);
      ctx.stroke();

      // Equilibrium tick
      const ex = cx + ux * eqDist;
      const ey = cy + uy * eqDist;
      ctx.strokeStyle = '#34d399';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(ex - perpX * 1.1, ey - perpY * 1.1);
      ctx.lineTo(ex + perpX * 1.1, ey + perpY * 1.1);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      drawSpring(ctx, wx, wy, mx - ux * 14, my - uy * 14, 9, 8, '#38bdf8');

      // Block mass
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(angPlot);
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-14, -12, 28, 24, 5);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Instantaneous Energy Bar Chart inside left lower box
      ctx.fillStyle = '#050811';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(28, 250, 224, 114, 8);
      ctx.fill();
      ctx.stroke();
      const emMaxBar = Math.max(0.072, Em);
      const barBaseY = 344;
      const barMaxH = 70;
      const drawBar = (bx, val, col, lbl) => {
        const bh = (val / emMaxBar) * barMaxH;
        ctx.fillStyle = col;
        ctx.fillRect(bx, barBaseY - bh, 38, Math.max(1.5, bh));
        C().drawLabel(ctx, lbl, bx + 19, barBaseY + 12, { color: col, font: 'bold 10.5px monospace', align: 'center' });
      };
      drawBar(50, Ec, '#22d3ee', '$E_c$');
      drawBar(121, Ep, '#fbbf24', '$E_p$');
      drawBar(192, Em, '#34d399', '$E_m$');
      C().drawLabel(ctx, 'توزيع الطاقة اللحظية', 140, 265, { color: '#94a3b8', font: 'bold 10.5px Cairo', align: 'center' });

      // Right Stage top: E(x) Parabolas (x: 280..666, y: 14..186)
      ctx.fillStyle = '#090e1c';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(280, 14, 386, 174, 12);
      ctx.fill();
      ctx.stroke();
      C().drawLabel(ctx, 'المخطط الموضعي $E(x) = E_c(x) + E_p(x)$', 473, 30, { color: '#fde68a', font: 'bold 11px Cairo', align: 'center' });

      const pxOx = 473;
      const pxOy = 166;
      const scalePxX = 148 / 0.06;
      const scalePxE = 112 / 0.072;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(310, pxOy);
      ctx.lineTo(638, pxOy);
      ctx.moveTo(pxOx, 174);
      ctx.lineTo(pxOx, 44);
      ctx.stroke();

      // Draw Ep(x) & Ec(x) & Em
      const yEm = pxOy - Em * scalePxE;
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(pxOx - XmM * scalePxX, yEm);
      ctx.lineTo(pxOx + XmM * scalePxX, yEm);
      ctx.stroke();

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const xi = -XmM + (2 * XmM * i) / 80;
        const eVal = 0.5 * K * xi * xi;
        const gx = pxOx + xi * scalePxX;
        const gy = pxOy - eVal * scalePxE;
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const xi = -XmM + (2 * XmM * i) / 80;
        const eVal = Em - 0.5 * K * xi * xi;
        const gx = pxOx + xi * scalePxX;
        const gy = pxOy - eVal * scalePxE;
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      // Current x markers on E(x)
      const curGx = pxOx + x * scalePxX;
      ctx.strokeStyle = 'rgba(248,250,252,0.35)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(curGx, pxOy);
      ctx.lineTo(curGx, yEm);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(curGx, pxOy - Ep * scalePxE, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(curGx, pxOy - Ec * scalePxE, 4.5, 0, Math.PI * 2);
      ctx.fill();
      C().drawLabel(ctx, '$-X_m$', pxOx - XmM * scalePxX, 176, { color: '#fda4af', font: 'bold 10px monospace', align: 'center' });
      C().drawLabel(ctx, '$+X_m$', pxOx + XmM * scalePxX, 176, { color: '#fda4af', font: 'bold 10px monospace', align: 'center' });

      // Right Stage bottom: E(t) curves (x: 280..666, y: 198..376)
      ctx.fillStyle = '#090e1c';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(280, 198, 386, 178, 12);
      ctx.fill();
      ctx.stroke();
      C().drawLabel(ctx, 'المخطط الزمني $E(t)$ — الدور الطاقي $T_e = T_0/2$', 473, 214, { color: '#6ee7b7', font: 'bold 11px Cairo', align: 'center' });

      const ptOx = 312;
      const ptOy = 352;
      const tMax = 1.2566;
      const scalePtX = 330 / tMax;
      const scalePtE = 104 / 0.072;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ptOx, ptOy);
      ctx.lineTo(652, ptOy);
      ctx.moveTo(ptOx, 360);
      ctx.lineTo(ptOx, 232);
      ctx.stroke();

      const yEmT = ptOy - Em * scalePtE;
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(ptOx, yEmT);
      ctx.lineTo(642, yEmT);
      ctx.stroke();

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const ti = (tMax * i) / 120;
        const xi = XmM * Math.cos(w0 * ti);
        const gy = ptOy - 0.5 * K * xi * xi * scalePtE;
        const gx = ptOx + ti * scalePtX;
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const ti = (tMax * i) / 120;
        const xi = XmM * Math.cos(w0 * ti);
        const gy = ptOy - (Em - 0.5 * K * xi * xi) * scalePtE;
        const gx = ptOx + ti * scalePtX;
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      const curTx = ptOx + state.elasticT * scalePtX;
      ctx.strokeStyle = 'rgba(248,250,252,0.4)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(curTx, ptOy);
      ctx.lineTo(curTx, yEmT);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(curTx, ptOy - Ep * scalePtE, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(curTx, ptOy - Ec * scalePtE, 4.5, 0, Math.PI * 2);
      ctx.fill();
      C().drawLabel(ctx, '$T_0/2$', ptOx + Te * scalePtX, 364, { color: '#fde68a', font: 'bold 10px monospace', align: 'center' });
      C().drawLabel(ctx, '$T_0$', ptOx + T0 * scalePtX, 364, { color: '#67e8f9', font: 'bold 10px monospace', align: 'center' });

      sliderVal.textContent = `${state.xmCm.toFixed(1)} cm`;
      api.renderTex(statusEq, `T_0 = ${T0.toFixed(3)}\\text{ s} \\;\\mid\\; T_e = ${Te.toFixed(3)}\\text{ s}`, false);
      hostEl.querySelector('#p15Val_em').textContent = `${(Em * 1000).toFixed(2)} mJ`;
      hostEl.querySelector('#p15Val_ep').textContent = `${(Ep * 1000).toFixed(2)} mJ`;
      hostEl.querySelector('#p15Val_ec').textContent = `${(Ec * 1000).toFixed(2)} mJ`;
      hostEl.querySelector('#p15Val_vmax').textContent = `${vmax.toFixed(3)} m/s`;
      api.setMathHtml(banner, `<div class="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-200">✅ <b>انحفاظ كامل:</b> $x(t)=${(x * 100).toFixed(2)}\\text{ cm}$، مجموع الطاقة ثابت دائماً $E_c + E_p = ${(Em * 1000).toFixed(2)}\\text{ mJ}$!</div>`);
    }

    function drawDampedWorkMode() {
      const m = 0.40;
      const K = 40.0;
      const x0M = state.x0FricCm / 100;
      const fVal = FRIC_PRESETS[state.fricKey].fVal;
      const Em0 = 0.5 * K * x0M * x0M;
      const st = evalCoulombOscillator(x0M, fVal, state.fricT);
      const Ep = 0.5 * K * st.x * st.x;
      const Ec = 0.5 * m * st.v * st.v;
      const EmNow = Ep + Ec;
      const dEmLoss = Math.max(0, Em0 - EmNow);

      // Top: x(t) curve (x: 16..664, y: 14..186)
      ctx.fillStyle = '#090e1c';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(16, 14, 648, 174, 12);
      ctx.fill();
      ctx.stroke();
      C().drawLabel(ctx, `مبيان الاستطالة المخمدة $x(t)$ ($f = ${fVal.toFixed(2)}\\text{ N}$)`, 340, 30, { color: '#67e8f9', font: 'bold 11.5px Cairo', align: 'center' });

      const ox = 56;
      const oy = 108;
      const tMax = 3.2;
      const sx = 588 / tMax;
      const sy = 64 / 0.06;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(652, oy);
      ctx.moveTo(ox, 174);
      ctx.lineTo(ox, 42);
      ctx.stroke();

      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const ti = (tMax * i) / 220;
        const s = evalCoulombOscillator(x0M, fVal, ti);
        const gx = ox + ti * sx;
        const gy = oy - s.x * sy;
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(ox + state.fricT * sx, oy - st.x * sy, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Bottom: Stepped decay Em(t) vs Ep(t) & W(f) (x: 16..664, y: 198..376)
      ctx.fillStyle = '#090e1c';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(16, 198, 648, 178, 12);
      ctx.fill();
      ctx.stroke();
      C().drawLabel(ctx, 'تطور الطاقة الميكانيكية $E_m(t)$ وتبديدها بشغل قوة الاحتكاك $W(\\vec{f}) = -f \\cdot d$', 340, 214, { color: '#fda4af', font: 'bold 11.5px Cairo', align: 'center' });

      const eOy = 354;
      const scaleE = 114 / 0.072;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ox, eOy);
      ctx.lineTo(652, eOy);
      ctx.moveTo(ox, 362);
      ctx.lineTo(ox, 232);
      ctx.stroke();

      // Em0 reference dashed
      const yEm0 = eOy - Em0 * scaleE;
      ctx.strokeStyle = 'rgba(148,163,184,0.45)';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(ox, yEm0);
      ctx.lineTo(644, yEm0);
      ctx.stroke();
      ctx.setLineDash([]);
      C().drawLabel(ctx, `$E_{m,0}=${(Em0 * 1000).toFixed(1)}\\text{ mJ}$`, 640, yEm0 - 9, { color: '#94a3b8', font: 'bold 10px monospace', align: 'right' });

      // Curve Em(t)
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 220; i++) {
        const ti = (tMax * i) / 220;
        const s = evalCoulombOscillator(x0M, fVal, ti);
        const eTot = 0.5 * K * s.x * s.x + 0.5 * m * s.v * s.v;
        const gx = ox + ti * sx;
        const gy = eOy - eTot * scaleE;
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      // Current vertical marker
      const curGx = ox + state.fricT * sx;
      const curEy = eOy - EmNow * scaleE;
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(curGx, yEm0);
      ctx.lineTo(curGx, curEy);
      ctx.stroke();
      ctx.fillStyle = '#34d399';
      ctx.beginPath();
      ctx.arc(curGx, curEy, 4.5, 0, Math.PI * 2);
      ctx.fill();

      sliderVal.textContent = `${state.x0FricCm.toFixed(1)} cm`;
      api.renderTex(statusEq, `\\Delta E_m = -${(dEmLoss * 1000).toFixed(1)}\\text{ mJ} \\approx W(\\vec{f})`, false);
      hostEl.querySelector('#p15Val_em0').textContent = `${(Em0 * 1000).toFixed(2)} mJ`;
      hostEl.querySelector('#p15Val_emn').textContent = `${(EmNow * 1000).toFixed(2)} mJ`;
      hostEl.querySelector('#p15Val_wf').textContent = `${(dEmLoss * 1000).toFixed(2)} mJ`;
      hostEl.querySelector('#p15Val_dist').textContent = `${(st.dist * 100).toFixed(1)} cm`;
      api.setMathHtml(banner, fVal === 0
        ? `<div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200">✅ احتكاك منعدم: $W(\\vec{f}) = 0 \\implies E_m$ منحفظة تماماً!</div>`
        : `<div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200">⚠️ الاحتكاك الصلب بدّد <b>${(dEmLoss * 1000).toFixed(2)}\\text{ mJ}</b> حرارياً عبر مسافة $d = ${(st.dist * 100).toFixed(1)}\\text{ cm}$ (${st.stopped ? 'توقف الجسم كلياً!' : 'التذبذب يتخامد خطياً'})!</div>`
      );
    }

    function drawTorsionMode() {
      const Ck = 0.20;
      const J = 2.0e-3;
      const w0 = Math.sqrt(Ck / J); // 10 rad/s
      const mf = TORS_PRESETS[state.torsKey].mfVal;
      // Exponential-free piecewise decay ~ 2Mf/C per half turn
      const dThetaHalf = (2 * mf) / Ck;
      const halfT = Math.PI / w0;
      const nHalf = Math.floor(state.torsT / halfT);
      const effAmp = Math.max(0, state.thetaM - nHalf * dThetaHalf);
      const theta = effAmp * Math.cos(w0 * state.torsT);
      const dtheta = -w0 * effAmp * Math.sin(w0 * state.torsT);
      const Em0 = 0.5 * Ck * state.thetaM * state.thetaM;
      const Ept = 0.5 * Ck * theta * theta;
      const Ec = 0.5 * J * dtheta * dtheta;
      const EmNow = Ept + Ec;
      const workFromPeak = 0.5 * Ck * (state.thetaM * state.thetaM - theta * theta);

      // Left stage: Torsion top-down rotor + wire
      ctx.fillStyle = '#090e1c';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(14, 14, 260, 362, 12);
      ctx.fill();
      ctx.stroke();
      C().drawLabel(ctx, 'منظور علوي لنواس اللي ($\\theta_m$ بالراديان)', 144, 32, { color: '#d8b4fe', font: 'bold 11px Cairo', align: 'center' });

      const rcx = 144;
      const rcy = 186;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(rcx, rcy, 92, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rcx - 95, rcy);
      ctx.lineTo(rcx + 95, rcy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Angle sector
      ctx.fillStyle = 'rgba(168,85,247,0.18)';
      ctx.beginPath();
      ctx.moveTo(rcx, rcy);
      ctx.arc(rcx, rcy, 62, theta >= 0 ? -theta : 0, theta >= 0 ? 0 : -theta);
      ctx.closePath();
      ctx.fill();

      // Rotating rod
      ctx.save();
      ctx.translate(rcx, rcy);
      ctx.rotate(-theta);
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-84, 0);
      ctx.lineTo(84, 0);
      ctx.stroke();
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(-84, 0, 7, 0, Math.PI * 2);
      ctx.arc(84, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(rcx, rcy, 5, 0, Math.PI * 2);
      ctx.fill();
      C().drawLabel(ctx, `$\\theta = ${theta.toFixed(2)}\\text{ rad}$`, 144, 320, { color: '#fde68a', font: 'bold 12px monospace', align: 'center' });

      // Right stage: E(theta) parabola (x: 288..666, y: 14..376)
      ctx.fillStyle = '#090e1c';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(288, 14, 378, 362, 12);
      ctx.fill();
      ctx.stroke();
      C().drawLabel(ctx, 'منحنيَا الطاقة $E_{pt}(\\theta)=\\frac{1}{2}C\\theta^2$ و $E_c(\\theta)$', 477, 32, { color: '#67e8f9', font: 'bold 11.5px Cairo', align: 'center' });

      const ox = 477;
      const oy = 332;
      const sx = 152 / 0.85;
      const maxE = 0.5 * Ck * 0.85 * 0.85;
      const sy = 258 / maxE;
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(312, oy);
      ctx.lineTo(646, oy);
      ctx.moveTo(ox, 344);
      ctx.lineTo(ox, 56);
      ctx.stroke();

      const yEm = oy - EmNow * sy;
      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ox - effAmp * sx, yEm);
      ctx.lineTo(ox + effAmp * sx, yEm);
      ctx.stroke();

      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const ti = -state.thetaM + (2 * state.thetaM * i) / 90;
        const gx = ox + ti * sx;
        const gy = oy - 0.5 * Ck * ti * ti * sy;
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const ti = -effAmp + (2 * effAmp * i) / 90;
        const gx = ox + ti * sx;
        const gy = oy - Math.max(0, EmNow - 0.5 * Ck * ti * ti) * sy;
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      const gxNow = ox + theta * sx;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(gxNow, oy - Ept * sy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(gxNow, oy - Ec * sy, 5, 0, Math.PI * 2);
      ctx.fill();
      C().drawLabel(ctx, '$-\\theta_m$', ox - state.thetaM * sx, 348, { color: '#fda4af', font: 'bold 10.5px monospace', align: 'center' });
      C().drawLabel(ctx, '$+\\theta_m$', ox + state.thetaM * sx, 348, { color: '#fda4af', font: 'bold 10.5px monospace', align: 'center' });

      sliderVal.textContent = `${state.thetaM.toFixed(2)} rad`;
      api.renderTex(statusEq, `E_{m,0} = ${(Em0 * 1000).toFixed(1)}\\text{ mJ} \\;\\mid\\; W = +${(workFromPeak * 1000).toFixed(1)}\\text{ mJ}`, false);
      hostEl.querySelector('#p15Val_ept').textContent = `${(Ept * 1000).toFixed(2)} mJ`;
      hostEl.querySelector('#p15Val_ecr').textContent = `${(Ec * 1000).toFixed(2)} mJ`;
      hostEl.querySelector('#p15Val_wt').textContent = `+${(workFromPeak * 1000).toFixed(2)} mJ`;
      hostEl.querySelector('#p15Val_wmax').textContent = `${(w0 * effAmp).toFixed(2)} rad/s`;
      api.setMathHtml(banner, `<div class="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs text-purple-200">✅ شغل مزدوجة اللي من $+\\theta_m$ إلى الموضع الحالي $\\theta = ${theta.toFixed(2)}\\text{ rad}$: $W = +${(workFromPeak * 1000).toFixed(2)}\\text{ mJ}$!</div>`);
    }

    function drawPesantBarrierMode() {
      const m = 0.50;
      const g = 10.0;
      const d = 0.30;
      const st = evalPesantAtTime(state.pesantW0, state.pesantT);
      const barrier = 2 * m * g * d; // 3.00 J
      const canEscape = st.Em > barrier + 1e-4;
      const thetaNorm = ((st.theta + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      const deg = (thetaNorm * 180) / Math.PI;
      const eppApprox = 0.5 * m * g * d * thetaNorm * thetaNorm;

      // Left stage: animated physical pendulum rod
      ctx.fillStyle = '#090e1c';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(14, 14, 240, 362, 12);
      ctx.fill();
      ctx.stroke();
      C().drawLabel(ctx, 'النواس الوازن ($E_m \\text{ vs } 2mgd$)', 134, 32, { color: '#fde68a', font: 'bold 11px Cairo', align: 'center' });

      const pivX = 134;
      const pivY = 186;
      const Lpx = 104;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.arc(pivX, pivY, Lpx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pivX, pivY - 115);
      ctx.lineTo(pivX, pivY + 115);
      ctx.stroke();
      ctx.setLineDash([]);

      const tipX = pivX + Lpx * Math.sin(thetaNorm);
      const tipY = pivY + Lpx * Math.cos(thetaNorm);
      ctx.strokeStyle = canEscape ? '#f43f5e' : '#38bdf8';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pivX, pivY);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc((pivX + tipX) / 2, (pivY + tipY) / 2, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.arc(pivX, pivY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      C().drawLabel(ctx, canEscape ? 'تجاوز القمة $\\pi$!' : 'نظام تذبذبي محصور', 134, 344, { color: canEscape ? '#fda4af' : '#6ee7b7', font: 'bold 11px Cairo', align: 'center' });

      // Right stage: Potential Well mgd(1 - cos theta) vs parabolic approximation (x: 268..666, y: 14..376)
      ctx.fillStyle = '#090e1c';
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(268, 14, 398, 362, 12);
      ctx.fill();
      ctx.stroke();
      C().drawLabel(ctx, 'بئر الجهد الدقيق $E_{pp} = mgd(1-\\cos\\theta)$ والتقريب التربيعي', 467, 32, { color: '#67e8f9', font: 'bold 11px Cairo', align: 'center' });

      const ox = 467;
      const oy = 336;
      const sx = 165 / Math.PI;
      const eScaleMax = Math.max(4.5, st.Em * 1.15);
      const sy = 250 / eScaleMax;

      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(290, oy);
      ctx.lineTo(648, oy);
      ctx.moveTo(ox, 348);
      ctx.lineTo(ox, 54);
      ctx.stroke();

      // Barrier 2mgd
      const yBar = oy - barrier * sy;
      ctx.strokeStyle = '#fb7185';
      ctx.setLineDash([5, 3]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(298, yBar);
      ctx.lineTo(638, yBar);
      ctx.stroke();
      ctx.setLineDash([]);
      C().drawLabel(ctx, '$2mgd = 3.00\\text{ J}$', 636, yBar - 10, { color: '#fda4af', font: 'bold 10px monospace', align: 'right' });

      // Small-angle quadratic approximation curve (dashed white)
      ctx.strokeStyle = 'rgba(226,232,240,0.45)';
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      let startedQ = false;
      for (let i = 0; i <= 120; i++) {
        const ti = -Math.PI + (2 * Math.PI * i) / 120;
        const eq = 0.5 * m * g * d * ti * ti;
        if (eq > eScaleMax) continue;
        const gx = ox + ti * sx;
        const gy = oy - eq * sy;
        if (!startedQ) { ctx.moveTo(gx, gy); startedQ = true; } else ctx.lineTo(gx, gy);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Exact cosine well mgd(1 - cos theta)
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const ti = -Math.PI + (2 * Math.PI * i) / 120;
        const ee = m * g * d * (1 - Math.cos(ti));
        const gx = ox + ti * sx;
        const gy = oy - ee * sy;
        if (i === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.stroke();

      // Current Em horizontal energy line
      const yEm = oy - st.Em * sy;
      ctx.strokeStyle = canEscape ? '#f43f5e' : '#34d399';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(300, yEm);
      ctx.lineTo(636, yEm);
      ctx.stroke();

      const gxCur = ox + thetaNorm * sx;
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(gxCur, oy - st.Epp * sy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      C().drawLabel(ctx, '$-\\pi$', ox - Math.PI * sx, 350, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'center' });
      C().drawLabel(ctx, '$+\\pi$', ox + Math.PI * sx, 350, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'center' });

      sliderVal.textContent = `${state.pesantW0.toFixed(1)} rad/s`;
      api.renderTex(statusEq, `E_m = ${st.Em.toFixed(2)}\\text{ J} \\;${canEscape ? '\\gt' : '\\lt'}\\; 2mgd = 3.00\\text{ J}`, false);
      hostEl.querySelector('#p15Val_pem').textContent = `${st.Em.toFixed(2)} J`;
      hostEl.querySelector('#p15Val_bar').textContent = `${barrier.toFixed(2)} J`;
      hostEl.querySelector('#p15Val_ang').textContent = `${deg.toFixed(1)}° (${thetaNorm.toFixed(2)} rad)`;
      hostEl.querySelector('#p15Val_epp').textContent = `${st.Epp.toFixed(2)} J`;
      api.setMathHtml(banner, canEscape
        ? `<div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200">🚀 <b>حالة الدوران المستمر:</b> الطاقة البدئية (${st.Em.toFixed(2)}\\text{ J}) تجاوزت عتبة القمة $2mgd = 3.00\\text{ J}$!</div>`
        : `<div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-200">🔄 <b>حالة التذبذب في البئر:</b> الدقيق $E_{pp}=${st.Epp.toFixed(2)}\\text{ J}$ مقابل التقريب $\\frac{1}{2}mgd\\theta^2=${eppApprox.toFixed(2)}\\text{ J}$!</div>`
      );
    }

    function drawFrame() {
      ctx.clearRect(0, 0, W, H);
      if (state.mode === 'elastic-parabola') drawElasticMode();
      else if (state.mode === 'damped-work') drawDampedWorkMode();
      else if (state.mode === 'torsion-energy') drawTorsionMode();
      else drawPesantBarrierMode();
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'elastic-parabola') {
        slider.min = 2.0; slider.max = 6.0; slider.step = 0.5; slider.value = String(state.xmCm);
      } else if (modeId === 'damped-work') {
        slider.min = 3.0; slider.max = 6.0; slider.step = 0.5; slider.value = String(state.x0FricCm);
      } else if (modeId === 'torsion-energy') {
        slider.min = 0.20; slider.max = 0.80; slider.step = 0.05; slider.value = String(state.thetaM);
      } else {
        slider.min = 2.0; slider.max = 14.0; slider.step = 0.5; slider.value = String(state.pesantW0);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p15-mode]');
      if (mBtn) return setMode(mBtn.dataset.p15Mode);

      const sBtn = e.target.closest('[data-p15-setup]');
      if (sBtn) {
        state.setupKey = sBtn.dataset.p15Setup;
        syncChrome();
        return drawFrame();
      }

      const fBtn = e.target.closest('[data-p15-fric]');
      if (fBtn) {
        state.fricKey = fBtn.dataset.p15Fric;
        state.fricT = 0.55;
        syncChrome();
        return drawFrame();
      }

      const tBtn = e.target.closest('[data-p15-tors]');
      if (tBtn) {
        state.torsKey = tBtn.dataset.p15Tors;
        state.torsT = 0.25;
        syncChrome();
        return drawFrame();
      }

      const pBtn = e.target.closest('[data-p15-pesant]');
      if (pBtn) {
        state.pesantKey = pBtn.dataset.p15Pesant;
        state.pesantW0 = PESANT_PRESETS[state.pesantKey].w0Init;
        state.pesantT = 0.35;
        slider.value = String(state.pesantW0);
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
      state.setupKey = 'incline';
      state.xmCm = 4.5;
      state.elasticT = 0.28;
      state.fricKey = 'light';
      state.x0FricCm = 5.0;
      state.fricT = 0.55;
      state.torsKey = 'work';
      state.thetaM = 0.50;
      state.torsT = 0.25;
      state.pesantKey = 'large';
      state.pesantW0 = 9.4;
      state.pesantT = 0.35;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'elastic-parabola') state.xmCm = v;
      else if (state.mode === 'damped-work') state.x0FricCm = v;
      else if (state.mode === 'torsion-energy') state.thetaM = v;
      else state.pesantW0 = v;
      drawFrame();
    });

    hostEl._p15SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('elastic-parabola');
  }

  global.EulerAcademy.registerSimulator('phys-15', { mount });
})(window);
