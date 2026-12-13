/**
 * Euler Academy — Interactive 4-Mode Mechanical Oscillators & Resonance Laboratory (Physics Lesson 14 — 2BAC PC)
 * (1. Elastic Spring Pendulum (Horizontal, Inclined, Vertical): Static Elongation Delta_l0 vs Invariant Period T0,
 *  2. Torsion vs Compound & Synchronous Simple Pendulum: Earth vs Moon Gravity & l_sync = J_Delta/(m*d),
 *  3. Mechanical Damping Types: Fluid Exponential Decay (T ~ T0 / Aperiodic) vs Solid Dry Friction Linear Decay,
 *  4. Forced Mechanical Resonance: Exciter Ne vs Resonator N0=2.0 Hz & Sharp vs Blurred Damped Peak)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'elastic-osc', label: '1. النواس المرن ($\\Delta\\ell_0$ و $T_0$)', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'torsion-pesant', label: '2. اللي والوازن والمواقت', activeCls: 'bg-purple-500 text-slate-950 shadow' },
    { id: 'damping-types', label: '3. الخمود المائع والصلب', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'resonance', label: '4. الرنين الحاد والضبابي', activeCls: 'bg-emerald-500 text-slate-950 shadow' }
  ];

  const CFG_PRESETS = {
    horiz: { alphaDeg: 0, label: 'أفقي ($\\alpha=0^\\circ$)' },
    incline: { alphaDeg: 30, label: 'مائل ($\\alpha=30^\\circ$)' },
    vert: { alphaDeg: 90, label: 'رأسي ($\\alpha=90^\\circ$)' }
  };

  const PEND_PRESETS = {
    torsion: { kind: 'torsion', gVal: 9.81, label: 'نواس اللي ($C, J_{\\Delta}$)' },
    pesant: { kind: 'pesant', gVal: 9.81, label: 'طوق وازن + مواقت ($g_T$)' },
    moon: { kind: 'pesant', gVal: 1.63, label: 'الوازن على القمر ($g_L = g_T/6$)' }
  };

  const DAMP_PRESETS = {
    fluid_weak: { kind: 'fluid_weak', label: 'مائع ضعيف (شبه دوري أسي)' },
    aperiodic: { kind: 'aperiodic', label: 'مائع قوي (نظام لادوري)' },
    solid_dry: { kind: 'solid_dry', label: 'صلب باحتكاك جاف (خطي)' }
  };

  const RES_PRESETS = {
    weak: { zeta: 0.08, label: 'خمود ضعيف (رنين حاد)' },
    med: { zeta: 0.25, label: 'خمود متوسط' },
    strong: { zeta: 0.58, label: 'خمود قوي (رنين ضبابي)' }
  };

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  function drawArrow2d(ctx, x1, y1, x2, y2, col, lw = 2.3) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const ang = Math.atan2(dy, dx);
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

  function drawSpring(ctx, x1, y1, x2, y2, coils, widthPx, strokeCol) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 12) return;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy;
    const ny = ux;
    const lead = 12;
    const bodyLen = Math.max(8, len - 2 * lead);
    ctx.save();
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = 1.9;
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

  function mount(hostEl, api) {
    const state = {
      mode: 'elastic-osc',
      cfgKey: 'incline', // 'horiz' | 'incline' | 'vert'
      stiffnessK: 40, // [10 .. 60] N/m (m = 0.40 kg)
      elasticT: 0.45,
      pendKey: 'pesant', // 'torsion' | 'pesant' | 'moon'
      pendLength: 0.40, // [0.20 .. 1.00] m
      pendT: 0.65,
      dampKey: 'fluid_weak', // 'fluid_weak' | 'aperiodic' | 'solid_dry'
      dampCoeff: 0.55, // [0.15 .. 1.50]
      dampT: 1.8,
      resKey: 'weak', // 'weak' | 'med' | 'strong'
      freqNe: 2.0, // [0.5 .. 4.0] Hz (N0 = 2.00 Hz)
      resT: 0.4,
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
                مختبر المتذبذبات الميكانيكية • الفيزياء الدرس 14
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Oscillateurs Mécaniques, Amortissement &amp; Résonance (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي النواس المرن ($\\Delta\\ell_0, T_0$)، نواس اللي والوازن والمواقت، الخمود المائع والصلب، والرنين القسري
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p14-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p14SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p14Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p14Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p14PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p14ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p14StatusEq" class="text-xs font-mono text-cyan-300" dir="ltr">T0 = 0.63 s</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p14SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p14SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p14Slider" min="10" max="60" step="5" value="40" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p14MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p14Banner"></div>
            <div id="p14RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p14Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p14SubBar');
    const legend = hostEl.querySelector('#p14Legend');
    const playBtn = hostEl.querySelector('#p14PlayBtn');
    const resetBtn = hostEl.querySelector('#p14ResetBtn');
    const statusEq = hostEl.querySelector('#p14StatusEq');
    const slider = hostEl.querySelector('#p14Slider');
    const sliderLabel = hostEl.querySelector('#p14SliderLabel');
    const sliderVal = hostEl.querySelector('#p14SliderVal');
    const metricsGrid = hostEl.querySelector('#p14MetricsGrid');
    const banner = hostEl.querySelector('#p14Banner');
    const ruleBox = hostEl.querySelector('#p14RuleBox');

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

      if (state.mode === 'elastic-osc') {
        state.elasticT = (state.elasticT + dt) % 2.4;
      } else if (state.mode === 'torsion-pesant') {
        state.pendT = (state.pendT + dt) % 8.0;
      } else if (state.mode === 'damping-types') {
        state.dampT += dt;
        if (state.dampT > 4.0) state.dampT = 0;
      } else {
        state.resT = (state.resT + dt) % 4.0;
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p14-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'elastic-osc') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">وضعية النواس المرن ($m = 0.40\\text{ kg}, X_m = 4.0\\text{ cm}$):</span>
          ${Object.entries(CFG_PRESETS).map(([k, p]) => `
            <button type="button" data-p14-cfg="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.cfgKey === k ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>استطالة التوازن $\\Delta\\ell_0 = \\frac{mg\\sin\\alpha}{K}$ تتغير بالزاوية $\\alpha$ بينما الدور الخاص $T_0$ ثابت تماماً!</span>
          <span class="text-cyan-300" dir="ltr">$\\ddot{x} + \\frac{K}{m}x = 0 \\;\\mid\\; T_0 = 2\\pi\\sqrt{\\frac{m}{K}}$</span>
        `;
        sliderLabel.innerHTML = 'صلابة النابض $K$ ($\\text{N}\\cdot\\text{m}^{-1}$):';
        metricsGrid.innerHTML = [
          metricCard('استطالة التوازن $\\Delta\\ell_0$:', 'p14Val_dl0', '5.00 cm', 'text-amber-300'),
          metricCard('الدور الخاص $T_0$:', 'p14Val_t0e', '0.628 s', 'text-cyan-300'),
          metricCard('النبض الخاص $\\omega_0$:', 'p14Val_w0e', '10.0 rad/s', 'text-purple-300'),
          metricCard('التوتر الأقصى $T_{\\max}$:', 'p14Val_tmax', '3.60 N', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>🧲</span> <span>بدّل بين الوضع <b>الأفقي والمائل والرأسي</b>: يزداد $\\Delta\\ell_0$ لكن $T_0 = 2\\pi\\sqrt{\\frac{m}{K}}$ لا يتغير إطلاقاً!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلة التفاضلية في كل الأوضاع:</b><br/>
          <bdi class="math-inline" dir="ltr">$mg\\sin\\alpha = K\\,\\Delta\\ell_0 \\implies \\ddot{x} + \\frac{K}{m}x = 0$</bdi>.
        `;
      } else if (state.mode === 'torsion-pesant') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">مقارنة النواس اللي والوازن ($g_T = 9.81$, $g_L = 1.63\\text{ m/s}^2$):</span>
          ${Object.entries(PEND_PRESETS).map(([k, p]) => `
            <button type="button" data-p14-pend="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.pendKey === k ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>التزامن التام بين النواس الوازن والطول المواقت $\\ell = \\frac{J_\\Delta}{md}$ مقابل استقلالية نواس اللي عن $g$</span>
          <span class="text-purple-300" dir="ltr">$T_{\\text{torsion}} = 2\\pi\\sqrt{\\frac{J_\\Delta}{C}} \\;\\mid\\; \\ell_{\\text{sync}} = \\frac{J_\\Delta}{m d}$</span>
        `;
        sliderLabel.innerHTML = 'الطول المواقت $\\ell$ ($\\text{m}$, للوازن) / عامل القصور ($J/C$):';
        metricsGrid.innerHTML = [
          metricCard('الدور الخاص $T_0$:', 'p14Val_t0p', '1.27 s', 'text-purple-300'),
          metricCard('التردد الخاص $N_0$:', 'p14Val_n0p', '0.788 Hz', 'text-cyan-300'),
          metricCard('الطول المواقت $\\ell = 2R$:', 'p14Val_lsync', '0.40 m', 'text-emerald-300'),
          metricCard('شدة الثقالة / التأثير:', 'p14Val_geff', 'g = 9.81 m/s^2', 'text-amber-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🕰️</span> <span>على سطح <b>القمر ($g_L=g_T/6$)</b> يتضاعف دور النواس الوازن والبسيط بـ $\\sqrt{6}\\approx 2.45$، بينما نواس اللي لا يتأثر!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>شرط الذبذبات الصغيرة والطول المواقت:</b><br/>
          <bdi class="math-inline" dir="ltr">$\\sin\\theta \\approx \\theta\\;(\\text{rad}) \\implies T_0 = 2\\pi\\sqrt{\\frac{J_\\Delta}{mgd}} = 2\\pi\\sqrt{\\frac{\\ell}{g}}$</bdi>.
        `;
      } else if (state.mode === 'damping-types') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع الخمود الميكانيكي ($T_0 = 0.60\\text{ s}$):</span>
          ${Object.entries(DAMP_PRESETS).map(([k, p]) => `
            <button type="button" data-p14-damp="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.dampKey === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>التناقص الأسي للوسع (خمود مائع) مقابل التناقص الخطي المستقيمي للقمم (خمود صلب باحتكاك جاف)</span>
          <span class="text-amber-300" dir="ltr">$\\text{Fluide}: e^{-\\lambda t} \\;\\mid\\; \\text{Solide}: X_k = X_0 - k\\Delta X$</span>
        `;
        sliderLabel.innerHTML = 'شدة الخمود (معامل الاحتكاك $\\lambda / f$):';
        metricsGrid.innerHTML = [
          metricCard('نوع النظام المبياني:', 'p14Val_reg', 'شبه دوري (مائع)', 'text-cyan-300'),
          metricCard('قانون غلاف القمم:', 'p14Val_env', 'أسي exp(-lambda*t)', 'text-amber-300'),
          metricCard('شبه الدور $T$ مقابل $T_0$:', 'p14Val_tpp', 'T ~ T0 = 0.60 s', 'text-emerald-300'),
          metricCard('الأفصول اللحظي $x(t)$:', 'p14Val_xd', '0.00 cm', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>📉</span> <span>لاحظ الخط المتقطع المماس للقمم: <b>منحنٍ أسي</b> في الخمود المائع، و<b>مستقيم مائل</b> في الخمود الصلب!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>معيار التمييز الرسمي في الامتحان الوطني:</b><br/>
          إذا كانت $\\frac{X_{k+1}}{X_k} = \\text{Cte} \\implies$ خمود مائع؛ وإذا كان $X_k - X_{k+1} = \\text{Cte} \\implies$ خمود صلب.
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">درجة خمود الرنان ($N_0 = 2.00\\text{ Hz}$):</span>
          ${Object.entries(RES_PRESETS).map(([k, p]) => `
            <button type="button" data-p14-res="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.resKey === k ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>المتذبذب القسري يتحرك دائماً بتردد المثير $N_e$؛ وتبلغ السعة $X_m$ أقصاها عند $N_e \\approx N_0 = 2.00\\text{ Hz}$</span>
          <span class="text-emerald-300" dir="ltr">$N_e \\approx N_0 = 2.00\\text{ Hz}$</span>
        `;
        sliderLabel.innerHTML = 'تردد المثير الخارجي $N_e$ ($\\text{Hz}$):';
        metricsGrid.innerHTML = [
          metricCard('تردد المثير المفروض $N_e$:', 'p14Val_ne', '2.00 Hz', 'text-cyan-300'),
          metricCard('الوسع القسري $X_m(N_e)$:', 'p14Val_xm', '6.25 cm', 'text-emerald-300'),
          metricCard('حالة الرنين:', 'p14Val_rstat', 'رنين حاد (ذروة)', 'text-amber-300'),
          metricCard('سرعة المحرك الموافقة:', 'p14Val_rpm', '120 tr/min', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🔔</span> <span>حرّك $N_e$ نحو <b>$2.00\\text{ Hz}$</b>: في الخمود الضعيف ينفجر الوسع (<b>رنين حاد</b>)، أما الخمود القوي فيُخمده (<b>رنين ضبابي</b>)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>دور مخمدات الصدمات في الواقع:</b><br/>
          زيادة معامل الخمود تحول الرنين الحاد الخطر إلى رنين ضبابي آمن بقمة منخفضة، وتنزيح قليلاً نحو $N_r \\lt N_0$.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'elastic-osc') {
        const cfg = CFG_PRESETS[state.cfgKey];
        const m = 0.40;
        const g = 10;
        const K = state.stiffnessK;
        const rad = (cfg.alphaDeg * Math.PI) / 180;
        const dl0Cm = ((m * g * Math.sin(rad)) / K) * 100;
        const w0 = Math.sqrt(K / m);
        const T0 = (Math.PI * 2) / w0;
        const XmCm = 4.0;
        const xCm = XmCm * Math.cos(w0 * state.elasticT);
        const tmax = K * (dl0Cm / 100 + 0.04);

        // Left Mechanical Diagram (x: 16..345)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.strokeStyle = '#1e293b';
        ctx.fillRect(16, 20, 326, 350);
        ctx.strokeRect(16, 20, 326, 350);

        const ux = Math.cos(rad);
        const uy = Math.sin(rad);
        const nx = uy;
        const ny = -ux;
        const ax = state.cfgKey === 'vert' ? 176 : (state.cfgKey === 'incline' ? 68 : 48);
        const ay = state.cfgKey === 'vert' ? 46 : (state.cfgKey === 'incline' ? 112 : 200);
        const railLen = 250;
        const eqDist = 112 + dl0Cm * 3.0; // visual static shift proportional to dl0
        const posDist = eqDist + xCm * 6.5;

        // Track surface
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(ax + ux * railLen, ay + uy * railLen);
        ctx.stroke();

        // Anchor wall perpendicular to axis
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ax - nx * 24, ay - ny * 24);
        ctx.lineTo(ax + nx * 24, ay + ny * 24);
        ctx.stroke();

        // Equilibrium marker O (x=0)
        const ox = ax + ux * eqDist + nx * 16;
        const oy = ay + uy * eqDist + ny * 16;
        ctx.beginPath();
        ctx.arc(ox, oy, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#34d399';
        ctx.fill();
        c.drawLabel(ctx, '$O\\,(x=0)$', ox + (state.cfgKey === 'vert' ? 28 : nx * 22), oy + (state.cfgKey === 'vert' ? 4 : ny * 22), { color: '#6ee7b7', font: 'bold 10px monospace' });

        // Moving block + spring
        const bx = ax + ux * posDist + nx * 16;
        const by = ay + uy * posDist + ny * 16;
        const spEndX = bx - ux * 18;
        const spEndY = by - uy * 18;
        drawSpring(ctx, ax + nx * 16, ay + ny * 16, spEndX, spEndY, 9, 8, '#94a3b8');

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(rad);
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2;
        ctx.fillRect(-18, -16, 36, 32);
        ctx.strokeRect(-18, -16, 36, 32);
        ctx.restore();
        c.drawLabel(ctx, '$m$', bx - 6, by + 4, { color: '#f8fafc', font: 'bold 10.5px monospace' });

        // Restoring vector along rail (proportional to -(dl0 + x))
        const totExt = dl0Cm + xCm * 1.5;
        const tLen = Math.max(-52, Math.min(52, -totExt * 2.2));
        if (Math.abs(tLen) > 4) {
          drawArrow2d(ctx, bx, by, bx + ux * tLen, by + uy * tLen, '#fbbf24', 2.4);
          c.drawLabel(ctx, '$\\vec{T}$', bx + ux * tLen - 8, by + uy * tLen - 10, { color: '#fde68a', font: 'bold 10px monospace' });
        }
        // Weight mg downward
        drawArrow2d(ctx, bx, by, bx, by + 40, '#fb7185', 2.2);
        c.drawLabel(ctx, '$\\vec{P}$', bx + 8, by + 36, { color: '#fda4af', font: 'bold 10px monospace' });

        c.drawLabel(ctx, `$\\Delta\\ell_0 = ${dl0Cm.toFixed(2)}\\text{ cm}$`, 32, 344, { color: '#fde68a', font: 'bold 10.5px monospace' });

        // Right Plot: x(t) = Xm cos(w0 t) (x: 360..660)
        const plane = c.createPlane(W, H, { originX: 392, originY: 196, scaleX: 256 / 1.8, scaleY: 118 / 5.0 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 1.8, xStep: 0.45, yMin: -5, yMax: 5, yStep: 2.5 });
        c.drawLine(ctx, plane, 0, 0, 1.85, 0, { color: '#64748b', lineWidth: 1.4 });
        c.drawLine(ctx, plane, 0, -5, 0, 5.2, { color: '#64748b', lineWidth: 1.4 });
        c.plotCurve(ctx, plane, (t) => XmCm * Math.cos(w0 * t), 0, 1.8, { color: '#22d3ee', lineWidth: 2.4, step: 0.015 });
        c.drawPoint(ctx, plane, state.elasticT % 1.8, XmCm * Math.cos(w0 * (state.elasticT % 1.8)), { fill: '#fbbf24', radius: 4.5, stroke: '#ffffff' });
        c.drawLabel(ctx, '$x(t)\\;(\\text{cm})$', 402, 50, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, `$T_0 = ${T0.toFixed(3)}\\text{ s}$`, 494, 344, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

        sliderVal.textContent = `K = ${K} N/m`;
        statusEq.textContent = `Dl0=${dl0Cm.toFixed(2)} cm | T0=${T0.toFixed(3)} s`;
        hostEl.querySelector('#p14Val_dl0').textContent = `${dl0Cm.toFixed(2)} cm`;
        hostEl.querySelector('#p14Val_t0e').textContent = `${T0.toFixed(3)} s`;
        hostEl.querySelector('#p14Val_w0e').textContent = `${w0.toFixed(2)} rad/s`;
        hostEl.querySelector('#p14Val_tmax').textContent = `${tmax.toFixed(2)} N`;
      } else if (state.mode === 'torsion-pesant') {
        const preset = PEND_PRESETS[state.pendKey];
        const ell = state.pendLength;
        const gVal = preset.gVal;
        const thetaM = 0.22; // ~12.6 deg small-angle regime

        let T0;
        let omega;
        if (preset.kind === 'torsion') {
          // Vary effective ratio with ell parameter seamlessly for live interaction: J/C = ell * 0.10 s^2
          T0 = Math.PI * 2 * Math.sqrt(ell * 0.10);
          omega = (Math.PI * 2) / T0;
        } else {
          T0 = Math.PI * 2 * Math.sqrt(ell / gVal);
          omega = Math.sqrt(gVal / ell);
        }
        const th = thetaM * Math.cos(omega * state.pendT);

        // Left: animated pendulum pair (x: 16..345)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.strokeStyle = '#1e293b';
        ctx.fillRect(16, 20, 326, 350);
        ctx.strokeRect(16, 20, 326, 350);

        if (preset.kind === 'torsion') {
          const cx = 179;
          const cy = 225;
          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(cx - 46, 48);
          ctx.lineTo(cx + 46, 48);
          ctx.moveTo(cx, 48);
          ctx.lineTo(cx, cy);
          ctx.stroke();

          // Elliptical perspective twisting bar
          const halfSpan = 96;
          const dxBar = halfSpan * Math.cos(th * 2.2);
          const dyBar = halfSpan * Math.sin(th * 2.2) * 0.42;
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx - dxBar, cy + dyBar);
          ctx.lineTo(cx + dxBar, cy - dyBar);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(cx, cy, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#fbbf24';
          ctx.fill();
          c.drawLabel(ctx, '$\\mathcal{M}_C = -C\\theta$', cx - 44, cy + 56, { color: '#fde68a', font: 'bold 11px monospace' });
          c.drawLabel(ctx, '$T_0$ مستقل عن $g$!', cx - 64, 336, { color: '#6ee7b7', font: 'bold 11px Cairo' });
        } else {
          // Side-by-side: Hoop Compound Pendulum (R = ell/2) + Synchronous Simple Pendulum (ell)
          const ox1 = 114;
          const oy1 = 56;
          const rPx = 38 + ell * 36;
          const ox2 = 258;
          const oy2 = 56;
          const lPx = 2 * rPx;

          ctx.strokeStyle = '#64748b';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(50, oy1);
          ctx.lineTo(312, oy1);
          ctx.stroke();

          // Hoop displaced by angle th
          const gx = ox1 + rPx * Math.sin(th);
          const gy = oy1 + rPx * Math.cos(th);
          ctx.beginPath();
          ctx.arc(gx, gy, rPx, 0, Math.PI * 2);
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 3.2;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(ox1, oy1, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = '#fbbf24';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(gx, gy, 3.8, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
          drawArrow2d(ctx, gx, gy, gx, gy + 38, '#fb7185', 2.2);
          c.drawLabel(ctx, 'طوق وازن', ox1 - 30, 326, { color: '#67e8f9', font: 'bold 10.5px Cairo' });

          // Synchronous simple pendulum moving identically at same angle th!
          const bx2 = ox2 + lPx * Math.sin(th);
          const by2 = oy2 + lPx * Math.cos(th);
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(ox2, oy2);
          ctx.lineTo(bx2, by2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(bx2, by2, 7.5, 0, Math.PI * 2);
          ctx.fillStyle = '#34d399';
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          c.drawLabel(ctx, '$\\ell=2R$', ox2 + 12, oy2 + lPx * 0.45, { color: '#6ee7b7', font: 'bold 10px monospace' });
          c.drawLabel(ctx, 'بسيط مواقت', ox2 - 34, 326, { color: '#6ee7b7', font: 'bold 10.5px Cairo' });
        }

        // Right Plot: theta(t) (x: 360..660)
        const plane = c.createPlane(W, H, { originX: 392, originY: 196, scaleX: 256 / 4.0, scaleY: 118 / 0.30 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 4.0, xStep: 1.0, yMin: -0.30, yMax: 0.30, yStep: 0.15 });
        c.drawLine(ctx, plane, 0, 0, 4.1, 0, { color: '#64748b', lineWidth: 1.4 });
        c.drawLine(ctx, plane, 0, -0.30, 0, 0.31, { color: '#64748b', lineWidth: 1.4 });
        c.plotCurve(ctx, plane, (t) => thetaM * Math.cos(omega * t), 0, 4.0, { color: '#a78bfa', lineWidth: 2.5, step: 0.025 });
        c.drawPoint(ctx, plane, state.pendT % 4.0, thetaM * Math.cos(omega * (state.pendT % 4.0)), { fill: '#fbbf24', radius: 4.5, stroke: '#ffffff' });
        c.drawLabel(ctx, '$\\theta(t)\\;(\\text{rad})$', 402, 50, { color: '#c4b5fd', font: 'bold 10.5px monospace' });

        sliderVal.textContent = `ell = ${ell.toFixed(2)} m`;
        statusEq.textContent = `T0 = ${T0.toFixed(2)} s | N0 = ${(1 / T0).toFixed(3)} Hz`;
        hostEl.querySelector('#p14Val_t0p').textContent = `${T0.toFixed(2)} s`;
        hostEl.querySelector('#p14Val_n0p').textContent = `${(1 / T0).toFixed(3)} Hz`;
        hostEl.querySelector('#p14Val_lsync').textContent = preset.kind === 'torsion' ? `J/C=${(ell * 0.10).toFixed(3)} s^2` : `${ell.toFixed(2)} m`;
        hostEl.querySelector('#p14Val_geff').textContent = preset.kind === 'torsion' ? 'مستقل عن g' : `g = ${gVal.toFixed(2)} m/s^2`;
      } else if (state.mode === 'damping-types') {
        const dp = DAMP_PRESETS[state.dampKey];
        const T0 = 0.60;
        const w0 = (Math.PI * 2) / T0;
        const cDamp = state.dampCoeff;
        const X0 = 4.0;

        const evalX = (t) => {
          if (dp.kind === 'fluid_weak') return X0 * Math.exp(-cDamp * t) * Math.cos(w0 * 0.96 * t);
          if (dp.kind === 'aperiodic') return X0 * (1 + 2.2 * cDamp * t) * Math.exp(-2.2 * cDamp * t);
          const dropRate = cDamp * 1.4; // linear peak slope cm/s
          const amp = Math.max(0, X0 - dropRate * t);
          return amp * Math.cos(w0 * t);
        };
        const xNow = evalX(state.dampT);

        // Left: Tank / Track Mechanical Diagram (x: 16..345)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.strokeStyle = '#1e293b';
        ctx.fillRect(16, 20, 326, 350);
        ctx.strokeRect(16, 20, 326, 350);

        const cx = 179;
        const yEq = 212;
        const pxY = yEq + xNow * 18;
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx - 48, 48);
        ctx.lineTo(cx + 48, 48);
        ctx.stroke();
        drawSpring(ctx, cx, 48, cx, pxY - 18, 9, 9, '#94a3b8');

        if (dp.kind !== 'solid_dry') {
          ctx.fillStyle = dp.kind === 'aperiodic' ? 'rgba(245,158,11,0.18)' : 'rgba(34,211,238,0.12)';
          ctx.strokeStyle = '#334155';
          ctx.fillRect(cx - 58, 140, 116, 178);
          ctx.strokeRect(cx - 58, 140, 116, 178);
        } else {
          ctx.strokeStyle = '#fb7185';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(cx + 26, 128);
          ctx.lineTo(cx + 26, 314);
          ctx.stroke();
        }
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = dp.kind === 'solid_dry' ? '#fb7185' : '#22d3ee';
        ctx.lineWidth = 2;
        ctx.fillRect(cx - 22, pxY - 18, 44, 36);
        ctx.strokeRect(cx - 22, pxY - 18, 44, 36);
        c.drawLabel(ctx, '$m$', cx - 6, pxY + 4, { color: '#ffffff', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, dp.kind === 'fluid_weak' ? 'وسط مائع ضعيف' : (dp.kind === 'aperiodic' ? 'زيت كثيف (لادوري)' : 'سكة خشنة (احتكاك صلب)'), 76, 344, { color: '#cbd5e1', font: 'bold 10.5px Cairo' });

        // Right: Damped x(t) curve WITH envelope! (x: 360..660)
        const plane = c.createPlane(W, H, { originX: 392, originY: 196, scaleX: 256 / 3.6, scaleY: 118 / 4.5 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 3.6, xStep: 0.9, yMin: -4.5, yMax: 4.5, yStep: 1.5 });
        c.drawLine(ctx, plane, 0, 0, 3.7, 0, { color: '#64748b', lineWidth: 1.4 });
        c.drawLine(ctx, plane, 0, -4.5, 0, 4.7, { color: '#64748b', lineWidth: 1.4 });

        if (dp.kind === 'fluid_weak') {
          c.plotCurve(ctx, plane, (t) => X0 * Math.exp(-cDamp * t), 0, 3.6, { color: '#fbbf24', lineWidth: 1.4, dash: [5, 4], step: 0.04 });
          c.plotCurve(ctx, plane, (t) => -X0 * Math.exp(-cDamp * t), 0, 3.6, { color: '#fbbf24', lineWidth: 1.4, dash: [5, 4], step: 0.04 });
        } else if (dp.kind === 'solid_dry') {
          const drop = cDamp * 1.4;
          const tEnd = Math.min(3.6, X0 / drop);
          c.plotCurve(ctx, plane, (t) => Math.max(0, X0 - drop * t), 0, tEnd, { color: '#fbbf24', lineWidth: 1.6, dash: [5, 4], step: 0.04 });
          c.plotCurve(ctx, plane, (t) => -Math.max(0, X0 - drop * t), 0, tEnd, { color: '#fbbf24', lineWidth: 1.6, dash: [5, 4], step: 0.04 });
        }
        c.plotCurve(ctx, plane, evalX, 0, 3.6, { color: dp.kind === 'solid_dry' ? '#fb7185' : '#22d3ee', lineWidth: 2.4, step: 0.018 });
        c.drawPoint(ctx, plane, Math.min(3.6, state.dampT), evalX(Math.min(3.6, state.dampT)), { fill: '#fbbf24', radius: 4.5, stroke: '#ffffff' });
        c.drawLabel(ctx, '$x(t)\\;(\\text{cm})$', 402, 50, { color: '#67e8f9', font: 'bold 10.5px monospace' });

        sliderVal.textContent = `coeff = ${cDamp.toFixed(2)}`;
        statusEq.textContent = `x(t) = ${xNow.toFixed(2)} cm`;
        hostEl.querySelector('#p14Val_reg').textContent = dp.kind === 'fluid_weak' ? 'شبه دوري' : (dp.kind === 'aperiodic' ? 'لادوري (دون تذبذب)' : 'متناقص خطياً');
        hostEl.querySelector('#p14Val_env').textContent = dp.kind === 'solid_dry' ? 'مستقيم X0 - k*DX' : 'منحنٍ أسي exp(-lt)';
        hostEl.querySelector('#p14Val_tpp').textContent = dp.kind === 'aperiodic' ? 'غير دوري' : 'T ~ T0 = 0.60 s';
        hostEl.querySelector('#p14Val_xd').textContent = `${xNow.toFixed(2)} cm`;
      } else {
        const res = RES_PRESETS[state.resKey];
        const N0 = 2.00;
        const Ne = state.freqNe;
        const zeta = res.zeta;
        const xmCm = (1.0 / Math.hypot(1 - (Ne / N0) * (Ne / N0), 2 * zeta * (Ne / N0))) * 1.0;
        const wE = Math.PI * 2 * Ne;
        const dispPx = Math.min(82, xmCm * 10.5) * Math.cos(wE * state.resT);

        // Left: Driven Oscillator + Rotating Exciter Motor (x: 16..345)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.strokeStyle = '#1e293b';
        ctx.fillRect(16, 20, 326, 350);
        ctx.strokeRect(16, 20, 326, 350);

        const cx = 179;
        // Rotating eccentric disk at top representing Exciter (frequency Ne)
        ctx.beginPath();
        ctx.arc(cx, 78, 28, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2;
        ctx.stroke();
        const pinX = cx + 18 * Math.cos(wE * state.resT);
        const pinY = 78 + 18 * Math.sin(wE * state.resT);
        ctx.beginPath();
        ctx.arc(pinX, pinY, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
        c.drawLabel(ctx, `المثير ($N_e=${Ne.toFixed(1)}\\text{ Hz}$)`, cx + 38, 80, { color: '#6ee7b7', font: 'bold 10px Cairo' });

        const boxY = 232 + dispPx;
        drawSpring(ctx, cx, pinY, cx, boxY - 18, 9, 8, '#94a3b8');
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = Math.abs(Ne - N0) <= 0.25 && res.zeta < 0.15 ? '#fb7185' : '#22d3ee';
        ctx.lineWidth = 2.2;
        ctx.fillRect(cx - 24, boxY - 18, 48, 36);
        ctx.strokeRect(cx - 24, boxY - 18, 48, 36);
        c.drawLabel(ctx, 'الرنان', cx - 15, boxY + 4, { color: '#ffffff', font: 'bold 10px Cairo' });

        // Right Plot: Resonance Curve Xm(Ne) (x: 360..660)
        const plane = c.createPlane(W, H, { originX: 392, originY: 325, scaleX: 256 / 4.2, scaleY: 255 / 7.2 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 4.2, xStep: 1.0, yMin: 0, yMax: 7.2, yStep: 1.8 });
        c.drawLine(ctx, plane, 0, 0, 4.3, 0, { color: '#64748b', lineWidth: 1.4 });
        c.drawLine(ctx, plane, 0, 0, 0, 7.4, { color: '#64748b', lineWidth: 1.4 });
        c.drawLine(ctx, plane, N0, 0, N0, 7.2, { color: '#94a3b8', dash: [4, 3], lineWidth: 1.3 });

        c.plotCurve(ctx, plane, (f) => Math.min(7.2, 1.0 / Math.hypot(1 - (f / N0) * (f / N0), 2 * zeta * (f / N0))), 0.2, 4.2, { color: '#34d399', lineWidth: 2.6, step: 0.03 });
        c.drawPoint(ctx, plane, Ne, Math.min(7.2, xmCm), { fill: '#fbbf24', radius: 5.5, stroke: '#ffffff' });
        c.drawLabel(ctx, '$X_m\\;(\\text{cm})$', 402, 50, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$N_0=2\\text{ Hz}$', plane.toPxX(N0) - 24, 344, { color: '#fde68a', font: 'bold 10px monospace' });

        sliderVal.textContent = `Ne = ${Ne.toFixed(2)} Hz`;
        statusEq.textContent = `Ne=${Ne.toFixed(2)} Hz | Xm=${xmCm.toFixed(2)} cm`;
        hostEl.querySelector('#p14Val_ne').textContent = `${Ne.toFixed(2)} Hz`;
        hostEl.querySelector('#p14Val_xm').textContent = `${xmCm.toFixed(2)} cm`;
        const atRes = Math.abs(Ne - N0) <= 0.20;
        hostEl.querySelector('#p14Val_rstat').textContent = atRes ? (zeta < 0.15 ? 'رنين حاد (خطير!)' : 'رنين ضبابي (ممتص)') : 'خارج الرنين';
        hostEl.querySelector('#p14Val_rpm').textContent = `${Math.round(Ne * 60)} tr/min`;
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'elastic-osc') {
        slider.min = 10; slider.max = 60; slider.step = 5; slider.value = String(state.stiffnessK);
      } else if (modeId === 'torsion-pesant') {
        slider.min = 0.20; slider.max = 1.00; slider.step = 0.10; slider.value = String(state.pendLength);
      } else if (modeId === 'damping-types') {
        slider.min = 0.15; slider.max = 1.50; slider.step = 0.15; slider.value = String(state.dampCoeff);
      } else {
        slider.min = 0.50; slider.max = 4.00; slider.step = 0.10; slider.value = String(state.freqNe);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p14-mode]');
      if (mBtn) return setMode(mBtn.dataset.p14Mode);

      const cBtn = e.target.closest('[data-p14-cfg]');
      if (cBtn) {
        state.cfgKey = cBtn.dataset.p14Cfg;
        syncChrome();
        return drawFrame();
      }

      const pBtn = e.target.closest('[data-p14-pend]');
      if (pBtn) {
        state.pendKey = pBtn.dataset.p14Pend;
        syncChrome();
        return drawFrame();
      }

      const dBtn = e.target.closest('[data-p14-damp]');
      if (dBtn) {
        state.dampKey = dBtn.dataset.p14Damp;
        state.dampT = 1.8;
        syncChrome();
        return drawFrame();
      }

      const rBtn = e.target.closest('[data-p14-res]');
      if (rBtn) {
        state.resKey = rBtn.dataset.p14Res;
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
      state.cfgKey = 'incline';
      state.stiffnessK = 40;
      state.elasticT = 0.45;
      state.pendKey = 'pesant';
      state.pendLength = 0.40;
      state.pendT = 0.65;
      state.dampKey = 'fluid_weak';
      state.dampCoeff = 0.55;
      state.dampT = 1.8;
      state.resKey = 'weak';
      state.freqNe = 2.0;
      state.resT = 0.4;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'elastic-osc') state.stiffnessK = v;
      else if (state.mode === 'torsion-pesant') state.pendLength = v;
      else if (state.mode === 'damping-types') state.dampCoeff = v;
      else state.freqNe = v;
      drawFrame();
    });

    hostEl._p14SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('elastic-osc');
  }

  global.EulerAcademy.registerSimulator('phys-14', { mount });
})(window);