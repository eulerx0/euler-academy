/**
 * Euler Academy — Interactive 4-Mode Rotational Dynamics Laboratory (Physics Lesson 13 — 2BAC PC)
 * (1. Frenet Kinematics in Fixed-Axis Rotation: a_T = r*theta'', a_N = r*(theta')^2 & Total ||a||,
 *  2. RFD Torque vs Moment of Inertia: F*R - |M_f| = J_Delta * theta'' & Angular Speed Curve omega(t),
 *  3. Coupled System (Translating Mass m + Rotating Pulley C): a = r*theta'', T = T' & T = m(g-a) < mg,
 *  4. Real Atwood Machine (m1, m2) with Non-Zero Pulley Inertia J_Delta != 0 proving T1 != T2)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'frenet-kin', label: '1. فريني: $(a_T, a_N)$ و $\\theta(t)$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'rfd-torque', label: '2. RFD: عزم القوة و $J_{\\Delta}$', activeCls: 'bg-purple-500 text-slate-950 shadow' },
    { id: 'coupled-drop', label: '3. مجموعة: جسم + بكرة', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'atwood-real', label: '4. آتوود ببكرة $J_{\\Delta} \\neq 0$', activeCls: 'bg-emerald-500 text-slate-950 shadow' }
  ];

  const KIN_PRESETS = {
    unif: { ddTheta: 0, dTheta0: 4.0, tag: 'دوران منتظم', label: 'منتظم ($\\ddot{\\theta}=0, \\dot{\\theta}_0=4$)' },
    accel: { ddTheta: 2.0, dTheta0: 0, tag: 'متسارع بانتظام', label: 'متسارع ($\\ddot{\\theta}=+2, \\dot{\\theta}_0=0$)' },
    brake: { ddTheta: -2.0, dTheta0: 8.0, tag: 'فرملة متباطئة', label: 'متباطئ ($\\ddot{\\theta}=-2, \\dot{\\theta}_0=8$)' }
  };

  const INERT_PRESETS = {
    light: { J: 0.08, label: 'أسطوانة خفيفة ($J=0.08\\text{ kg}\\cdot\\text{m}^2$)' },
    med: { J: 0.16, label: 'قرص متوسط ($J=0.16\\text{ kg}\\cdot\\text{m}^2$)' },
    heavy: { J: 0.32, label: 'طوق ثقيل ($J=0.32\\text{ kg}\\cdot\\text{m}^2$)' }
  };

  const PUL_PRESETS = {
    tiny: { J: 0.02, label: 'بكرة خفيفة ($J_{\\Delta}=0.02\\text{ SI}$)' },
    std: { J: 0.04, label: 'بكرة قياسية ($J_{\\Delta}=0.04\\text{ SI}$)' },
    fly: { J: 0.12, label: 'دولاب ثقيل ($J_{\\Delta}=0.12\\text{ SI}$)' }
  };

  const ATW_PRESETS = {
    ideal: { M: 0, J: 0, label: 'مهملة ($J_{\\Delta}=0 \\Rightarrow T_1=T_2$)' },
    real: { M: 0.80, J: 0.016, label: 'متجانسة ($J_{\\Delta}=0.016\\text{ SI}$)' },
    heavy: { M: 2.00, J: 0.040, label: 'ثقيلة ($J_{\\Delta}=0.040\\text{ SI}$)' }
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

  function drawWheel(ctx, cx, cy, rPx, angleRad, rimCol, spokeCol) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = rimCol;
    ctx.stroke();

    // 4 spokes rotating by angleRad
    ctx.strokeStyle = spokeCol;
    ctx.lineWidth = 1.4;
    for (let k = 0; k < 4; k++) {
      const a = angleRad + (k * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + rPx * Math.cos(a), cy - rPx * Math.sin(a));
      ctx.stroke();
    }

    // Center fixed axis Delta
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#fbbf24';
    ctx.fill();
    ctx.restore();
  }

  function mount(hostEl, api) {
    const state = {
      mode: 'frenet-kin',
      kinKey: 'accel', // 'unif' | 'accel' | 'brake'
      radiusM: 0.25, // [0.15 .. 0.45] m
      kinT: 1.6, // [0 .. 4.0] s
      inertKey: 'med', // 'light' | 'med' | 'heavy'
      forceN: 8.0, // [2 .. 12] N
      rfdT: 2.0, // [0 .. 5.0] s
      pulKey: 'std', // 'tiny' | 'std' | 'fly'
      massKg: 1.0, // [0.4 .. 2.0] kg
      dropT: 0.65, // [0 .. 1.6] s
      atwKey: 'real', // 'ideal' | 'real' | 'heavy'
      m1Kg: 0.9, // [0.4 .. 1.4] kg (m2 fixed 0.40 kg)
      atwT: 0.65, // [0 .. 1.5] s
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
                مختبر دوران جسم صلب • الفيزياء الدرس 13
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Cinématique &amp; Dynamique de Rotation (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي أساس فريني $(a_T, a_N)$، العلاقة الأساسية $\\sum \\mathcal{M}_{\\Delta} = J_{\\Delta}\\ddot{\\theta}$، والمجموعات المقترنة $(T_1 \\neq T_2)$
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p13-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p13SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p13Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p13Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p13PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p13ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p13StatusEq" class="text-xs font-mono text-cyan-300" dir="ltr">theta'' = 2.00 rad/s^2</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p13SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p13SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p13Slider" min="0.15" max="0.45" step="0.05" value="0.25" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p13MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p13Banner"></div>
            <div id="p13RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p13Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p13SubBar');
    const legend = hostEl.querySelector('#p13Legend');
    const playBtn = hostEl.querySelector('#p13PlayBtn');
    const resetBtn = hostEl.querySelector('#p13ResetBtn');
    const statusEq = hostEl.querySelector('#p13StatusEq');
    const slider = hostEl.querySelector('#p13Slider');
    const sliderLabel = hostEl.querySelector('#p13SliderLabel');
    const sliderVal = hostEl.querySelector('#p13SliderVal');
    const metricsGrid = hostEl.querySelector('#p13MetricsGrid');
    const banner = hostEl.querySelector('#p13Banner');
    const ruleBox = hostEl.querySelector('#p13RuleBox');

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

      if (state.mode === 'frenet-kin') {
        state.kinT += dt;
        if (state.kinT > 4.0) state.kinT = 0;
      } else if (state.mode === 'rfd-torque') {
        state.rfdT += dt;
        if (state.rfdT > 5.0) state.rfdT = 0;
      } else if (state.mode === 'coupled-drop') {
        state.dropT += dt;
        const r = 0.20;
        const J = PUL_PRESETS[state.pulKey].J;
        const a = (state.massKg * 10 * r * r) / (J + state.massKg * r * r);
        const tMax = Math.sqrt(3.2 / Math.max(0.5, a));
        if (state.dropT > tMax) state.dropT = 0;
      } else {
        state.atwT += dt;
        const r = 0.20;
        const m1 = state.m1Kg;
        const m2 = 0.40;
        const J = ATW_PRESETS[state.atwKey].J;
        const a = Math.abs(m1 - m2) * 10 / (m1 + m2 + J / (r * r));
        const tMax = a > 0.05 ? Math.sqrt(2.4 / a) : 1.5;
        if (state.atwT > Math.min(2.2, tMax)) state.atwT = 0;
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p13-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'frenet-kin') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نظام الدوران المختار:</span>
          ${Object.entries(KIN_PRESETS).map(([k, p]) => `
            <button type="button" data-p13-kin="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.kinKey === k ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>نقطة $M$ على مسافة $r$: متجهة السرعة $\\vec{v}$ ومركبتا التسارع $(a_T, a_N)$ في أساس فريني</span>
          <span class="text-cyan-300" dir="ltr">$a_T = r\\ddot{\\theta} \\;\\mid\\; a_N = r\\dot{\\theta}^2$</span>
        `;
        sliderLabel.innerHTML = 'شعاع مسار النقطة $r$ ($\\text{m}$):';
        metricsGrid.innerHTML = [
          metricCard('الأفصول الزاوي $\\theta(t)$:', 'p13Val_th', '2.56 rad', 'text-amber-300'),
          metricCard('السرعة الزاوية $\\dot{\\theta}(t)$:', 'p13Val_om', '3.20 rad/s', 'text-cyan-300'),
          metricCard('التسارعان $a_T / a_N$:', 'p13Val_atan', '0.50 / 2.56', 'text-rose-300'),
          metricCard('التسارع الكلي $\\|\\vec{a}\\|$', 'p13Val_atot', '2.61 m/s^2', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>🌀</span> <span>حتى في الدوران المنتظم ($a_T = 0$) يظل التسارع المنظمي <b>$a_N = r\\dot{\\theta}^2 \\gt 0$</b> موجهاً نحو المحور $(\\Delta)$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>علاقات الربط في أساس فريني:</b><br/>
          <bdi class="math-inline" dir="ltr">$v = r|\\dot{\\theta}|$</bdi>، <bdi class="math-inline" dir="ltr">$a_T = r\\ddot{\\theta}$</bdi>، <bdi class="math-inline" dir="ltr">$a_N = r\\dot{\\theta}^2$</bdi>، و <bdi class="math-inline" dir="ltr">$\\|\\vec{a}\\| = \\sqrt{a_T^2 + a_N^2}$</bdi>.
        `;
      } else if (state.mode === 'rfd-torque') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">عزم القصور ($R = 0.20\\text{ m}, \\mathcal{M}_f = -0.40\\text{ N}\\cdot\\text{m}$):</span>
          ${Object.entries(INERT_PRESETS).map(([k, p]) => `
            <button type="button" data-p13-inert="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.inertKey === k ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>تطبيق RFD على أسطوانة تخضع لقوة مماسية $\\vec{F}$ واحتكاك محور $\\mathcal{M}_f = -0.40\\text{ N}\\cdot\\text{m}$</span>
          <span class="text-purple-300" dir="ltr">$\\ddot{\\theta} = \\frac{F\\cdot R - |\\mathcal{M}_f|}{J_\\Delta}$</span>
        `;
        sliderLabel.innerHTML = 'شدة القوة المماسية $F$ ($\\text{N}$):';
        metricsGrid.innerHTML = [
          metricCard('عزم القوة $\\mathcal{M}_{\\Delta}(\\vec{F})$:', 'p13Val_mf', '1.60 N.m', 'text-amber-300'),
          metricCard('العزم المحرك الصافي $\\sum \\mathcal{M}$:', 'p13Val_mnet', '1.20 N.m', 'text-purple-300'),
          metricCard('التسارع الزاوي $\\ddot{\\theta}$:', 'p13Val_ddth', '7.50 rad/s^2', 'text-cyan-300'),
          metricCard('عدد الدورات خلال $t$:', 'p13Val_turns', '2.39 tours', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>⚙️</span> <span>تتناسب مقاومة الجسم لتغير سرعة دورانه مع <b>عزم القصور $J_{\\Delta}$</b>؛ وإذا كان $F\\cdot R \\le |\\mathcal{M}_f|$ لا ينطلق الدوران!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>العلاقة الأساسية للتحريك في الدوران (RFD):</b><br/>
          <bdi class="math-inline" dir="ltr">$\\sum \\mathcal{M}_{\\Delta}(\\vec{F}_{\\text{ext}}) = J_{\\Delta}\\cdot\\ddot{\\theta} \\implies \\ddot{\\theta} = \\frac{F\\cdot R - |\\mathcal{M}_f|}{J_{\\Delta}}$</bdi>.
        `;
      } else if (state.mode === 'coupled-drop') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">البكرة الدوارة ($r = 0.20\\text{ m}, g = 10\\text{ m/s}^2$):</span>
          ${Object.entries(PUL_PRESETS).map(([k, p]) => `
            <button type="button" data-p13-pul="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.pulKey === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>حركة جسم معلق $(S)$ يجر بكرة $(C)$ بخيط غير مدود: تساوي $T = T'$ واقتران $a = r\\ddot{\\theta}$</span>
          <span class="text-amber-300" dir="ltr">$T = m(g - a) \\lt mg \\;\\mid\\; a = \\frac{mgr^2}{J_\\Delta + mr^2}$</span>
        `;
        sliderLabel.innerHTML = 'كتلة الجسم المعلق $m$ ($\\text{kg}$):';
        metricsGrid.innerHTML = [
          metricCard('التسارع الخطي $a = r\\ddot{\\theta}$:', 'p13Val_ac', '5.00 m/s^2', 'text-cyan-300'),
          metricCard('التسارع الزاوي $\\ddot{\\theta}$:', 'p13Val_thc', '25.0 rad/s^2', 'text-purple-300'),
          metricCard('التوتر الفعلي $T = T\'$:', 'p13Val_tc', '5.00 N', 'text-amber-300'),
          metricCard('مقارنة بالوزن $mg$:', 'p13Val_mg', 'mg = 10.0 N (T < mg)', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>🔗</span> <span>فخ شائع: الخيط مشدود بقوة <b>$T = m(g-a)$ أصغر قطعاً من $mg$</b> أثناء الهبوط المتسارع، وإلا لما سقط الجسم!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>إقصاء التوتر بين معادلتي $(S)$ و $(C)$:</b><br/>
          <bdi class="math-inline" dir="ltr">$mg - T = ma$</bdi> و <bdi class="math-inline" dir="ltr">$Tr = J_{\\Delta}\\ddot{\\theta} \\implies a = \\frac{mgr^2}{J_{\\Delta} + mr^2}$</bdi>.
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">قصور البكرة $(r = 0.20\\text{ m}, m_2 = 0.40\\text{ kg})$:</span>
          ${Object.entries(ATW_PRESETS).map(([k, p]) => `
            <button type="button" data-p13-atw="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.atwKey === k ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>جسمان على طرفي بكرة: التوترات متساوية فقط إذا أُهملت كتلة البكرة ($J_{\\Delta} = 0$)</span>
          <span class="text-emerald-300" dir="ltr">$(T_1 - T_2)\\,r = J_\\Delta\\,\\ddot{\\theta}$</span>
        `;
        sliderLabel.innerHTML = 'الكتلة الأولى $m_1$ ($\\text{kg}$, بينما $m_2 = 0.40\\text{ kg}$):';
        metricsGrid.innerHTML = [
          metricCard('التسارع $a$ للكتلتين:', 'p13Val_aa', '2.94 m/s^2', 'text-cyan-300'),
          metricCard('توتر $T_1$ (جهة $m_1$):', 'p13Val_t1', '6.35 N', 'text-amber-300'),
          metricCard('توتر $T_2$ (جهة $m_2$):', 'p13Val_t2', '5.18 N', 'text-emerald-300'),
          metricCard('الفرق $T_1 - T_2$:', 'p13Val_dt', '1.18 N (T1 != T2)', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>⚖️</span> <span>جرّب زر <b>«مهملة ($J_{\\Delta}=0$)»</b> لملاحظة تساوي $T_1 = T_2$ فوراً، مقابل $T_1 \\neq T_2$ لبكرة حقيقية ذات $J_{\\Delta} \\gt 0$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>التسارع الحقيقي لآلة آتوود ($J_{\\Delta} \\neq 0$):</b><br/>
          <bdi class="math-inline" dir="ltr">$a = \\frac{|m_1 - m_2|\\,g}{m_1 + m_2 + \\frac{J_{\\Delta}}{r^2}}$</bdi> مع <bdi class="math-inline" dir="ltr">$|T_1 - T_2| = \\frac{J_{\\Delta}}{r^2}\\,a$</bdi>.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'frenet-kin') {
        const p = KIN_PRESETS[state.kinKey];
        const r = state.radiusM;
        const t = state.kinT;
        const omega = Math.max(0, p.dTheta0 + p.ddTheta * t);
        const effT = p.ddTheta < 0 ? Math.min(t, p.dTheta0 / Math.abs(p.ddTheta)) : t;
        const theta = p.dTheta0 * effT + 0.5 * p.ddTheta * effT * effT;
        const ddEff = p.ddTheta < 0 && t >= p.dTheta0 / Math.abs(p.ddTheta) ? 0 : p.ddTheta;

        const v = r * Math.abs(omega);
        const aT = r * ddEff;
        const aN = r * omega * omega;
        const aTot = Math.hypot(aT, aN);

        const cx = 195;
        const cy = 196;
        const rPx = 64 + ((r - 0.15) / 0.30) * 62;
        drawWheel(ctx, cx, cy, rPx, theta, '#22d3ee', '#334155');

        // Reference line M0
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = '#475569';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rPx + 22, cy);
        ctx.stroke();
        ctx.restore();

        // Point M position
        const mx = cx + rPx * Math.cos(theta);
        const my = cy - rPx * Math.sin(theta);

        // Unit vectors in canvas coordinates (CCW theta increases upward)
        const utX = -Math.sin(theta);
        const utY = -Math.cos(theta);
        const unX = -Math.cos(theta);
        const unY = Math.sin(theta);

        // Velocity vector v (cyan)
        const vLen = Math.min(72, v * 28);
        drawArrow2d(ctx, mx, my, mx + utX * vLen, my + utY * vLen, '#22d3ee', 2.4);
        if (vLen > 12) c.drawLabel(ctx, '$\\vec{v}$', mx + utX * vLen + 5, my + utY * vLen, { color: '#67e8f9', font: 'bold 10.5px monospace' });

        // Normal acceleration aN inward (rose)
        const anLen = Math.min(76, Math.sqrt(aN) * 14);
        drawArrow2d(ctx, mx, my, mx + unX * anLen, my + unY * anLen, '#fb7185', 2.4);
        if (anLen > 12) c.drawLabel(ctx, '$\\vec{a}_N$', mx + unX * anLen + 4, my + unY * anLen + 10, { color: '#fda4af', font: 'bold 10.5px monospace' });

        // Tangential acceleration aT (amber)
        const atLen = Math.max(-44, Math.min(44, aT * 38));
        if (Math.abs(atLen) > 4) {
          drawArrow2d(ctx, mx, my, mx + utX * atLen, my + utY * atLen, '#fbbf24', 2.2);
          c.drawLabel(ctx, '$\\vec{a}_T$', mx + utX * atLen - 18, my + utY * atLen - 6, { color: '#fde68a', font: 'bold 10.5px monospace' });
        }

        // Resultant a = aT + aN (emerald)
        const axTot = unX * anLen + utX * atLen;
        const ayTot = unY * anLen + utY * atLen;
        if (Math.hypot(axTot, ayTot) > 8) {
          drawArrow2d(ctx, mx, my, mx + axTot, my + ayTot, '#34d399', 2.4);
          c.drawLabel(ctx, '$\\vec{a}$', mx + axTot - 14, my + ayTot, { color: '#6ee7b7', font: 'bold 11px monospace' });
        }

        // Point M dot
        ctx.beginPath();
        ctx.arc(mx, my, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        c.drawLabel(ctx, `$M$`, mx + 8, my - 6, { color: '#ffffff', font: 'bold 11px monospace' });

        // Right panel: Vector Magnitude Comparison Bars (x: 380..652)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.strokeStyle = '#1e293b';
        ctx.fillRect(380, 42, 276, 304);
        ctx.strokeRect(380, 42, 276, 304);
        c.drawLabel(ctx, `$t = ${effT.toFixed(2)}\\text{ s} \\;\\mid\\; r = ${r.toFixed(2)}\\text{ m}$`, 396, 66, { color: '#67e8f9', font: 'bold 11px monospace' });

        const maxBar = Math.max(4, aTot * 1.15, 16);
        const bars = [
          { lbl: '|a_T| = r|\\ddot{\\theta}|', val: Math.abs(aT), col: '#fbbf24', y: 112 },
          { lbl: 'a_N = r\\dot{\\theta}^2', val: aN, col: '#fb7185', y: 174 },
          { lbl: '\\|\\vec{a}\\| = \\sqrt{a_T^2 + a_N^2}', val: aTot, col: '#34d399', y: 236 }
        ];
        bars.forEach((b) => {
          c.drawLabel(ctx, `$ ${b.lbl} = ${b.val.toFixed(2)}\\text{ m/s}^2$`, 398, b.y, { color: b.col, font: 'bold 10.5px monospace' });
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(398, b.y + 8, 236, 16);
          const bw = Math.min(236, (b.val / maxBar) * 236);
          ctx.fillStyle = b.col;
          ctx.fillRect(398, b.y + 8, bw, 16);
        });
        c.drawLabel(ctx, `$v = r|\\dot{\\theta}| = ${v.toFixed(2)}\\text{ m/s}$`, 398, 308, { color: '#67e8f9', font: 'bold 11px monospace' });

        api.renderTex(sliderVal, `r = ${r.toFixed(2)}\\text{ m}`);
        api.renderTex(statusEq, `\\ddot{\\theta} = ${ddEff.toFixed(1)} \\;\\mid\\; \\dot{\\theta} = ${omega.toFixed(2)}\\text{ rad/s} \\;\\mid\\; \\|\\vec{a}\\| = ${aTot.toFixed(2)}`);
        hostEl.querySelector('#p13Val_th').textContent = `${theta.toFixed(2)} rad`;
        hostEl.querySelector('#p13Val_om').textContent = `${omega.toFixed(2)} rad/s`;
        hostEl.querySelector('#p13Val_atan').textContent = `${aT.toFixed(2)} / ${aN.toFixed(2)}`;
        hostEl.querySelector('#p13Val_atot').textContent = `${aTot.toFixed(2)} m/s^2`;
      } else if (state.mode === 'rfd-torque') {
        const J = INERT_PRESETS[state.inertKey].J;
        const R = 0.20;
        const Mf = 0.40;
        const MF = state.forceN * R;
        const Mnet = Math.max(0, MF - Mf);
        const ddTheta = Mnet / J;
        const theta = 0.5 * ddTheta * state.rfdT * state.rfdT;
        const omega = ddTheta * state.rfdT;
        const turns = theta / (Math.PI * 2);

        const cx = 175;
        const cy = 190;
        drawWheel(ctx, cx, cy, 82, -theta, '#a78bfa', '#475569');
        c.drawLabel(ctx, '$R = 0.20\\text{ m}$', cx - 32, cy - 92, { color: '#cbd5e1', font: 'bold 10.5px monospace' });

        // Tangent downward force F on right rim
        const fLen = 30 + (state.forceN - 2) * 5;
        drawArrow2d(ctx, cx + 82, cy, cx + 82, cy + fLen, '#22d3ee', 2.8);
        c.drawLabel(ctx, `$F = ${state.forceN.toFixed(0)}\\text{ N}$`, cx + 90, cy + 28, { color: '#67e8f9', font: 'bold 10.5px monospace' });

        // Opposing bearing friction arc near center
        ctx.save();
        ctx.strokeStyle = '#fb7185';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, 24, 0.2, 2.5);
        ctx.stroke();
        c.drawLabel(ctx, '$\\mathcal{M}_f$', cx - 36, cy + 26, { color: '#fda4af', font: 'bold 10px monospace' });
        ctx.restore();

        // Right panel: omega(t) live graph (x: 345..655)
        const plane = c.createPlane(W, H, { originX: 375, originY: 325, scaleX: 265 / 5.0, scaleY: 255 / 45 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 5, xStep: 1, yMin: 0, yMax: 45, yStep: 15 });
        c.drawLine(ctx, plane, 0, 0, 5.1, 0, { color: '#64748b', lineWidth: 1.4 });
        c.drawLine(ctx, plane, 0, 0, 0, 46, { color: '#64748b', lineWidth: 1.4 });
        c.plotCurve(ctx, plane, (x) => Math.min(45, ddTheta * x), 0, 5.0, { color: '#a78bfa', lineWidth: 2.6, step: 0.1 });
        c.drawPoint(ctx, plane, state.rfdT, Math.min(45, omega), { fill: '#fbbf24', radius: 4.5, stroke: '#ffffff' });
        c.drawLabel(ctx, '$\\dot{\\theta}(t)\\;(\\text{rad/s})$', 384, 54, { color: '#c4b5fd', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, `$t = ${state.rfdT.toFixed(1)}\\text{ s}$`, Math.min(plane.toPxX(state.rfdT) - 10, 600), 344, { color: '#fde68a', font: 'bold 10px monospace' });

        api.renderTex(sliderVal, `F = ${state.forceN.toFixed(1)}\\text{ N}`);
        api.renderTex(statusEq, `\\sum\\mathcal{M} = ${Mnet.toFixed(2)}\\text{ N}\\cdot\\text{m} \\;\\mid\\; \\ddot{\\theta} = ${ddTheta.toFixed(2)}\\text{ rad/s}^2`);
        hostEl.querySelector('#p13Val_mf').textContent = `${MF.toFixed(2)} N.m`;
        hostEl.querySelector('#p13Val_mnet').textContent = `${Mnet.toFixed(2)} N.m`;
        hostEl.querySelector('#p13Val_ddth').textContent = `${ddTheta.toFixed(2)} rad/s^2`;
        hostEl.querySelector('#p13Val_turns').textContent = `${turns.toFixed(2)} tours`;
      } else if (state.mode === 'coupled-drop') {
        const J = PUL_PRESETS[state.pulKey].J;
        const r = 0.20;
        const g = 10;
        const m = state.massKg;
        const a = (m * g * r * r) / (J + m * r * r);
        const ddTheta = a / r;
        const T = m * (g - a);
        const xM = 0.5 * a * state.dropT * state.dropT;
        const theta = xM / r;

        const cx = 168;
        const cy = 110;
        const rPx = 56;
        // Ceiling support
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx - 38, 28);
        ctx.lineTo(cx + 38, 28);
        ctx.moveTo(cx, 28);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        drawWheel(ctx, cx, cy, rPx, -theta, '#fbbf24', '#475569');
        c.drawLabel(ctx, '$(C)\\;(r = 0.2\\text{ m})$', cx - 36, cy + rPx + 18, { color: '#fde68a', font: 'bold 10px monospace' });

        // String + Hanging block S
        const blockTop = 196 + Math.min(118, xM * 62);
        const sx = cx + rPx;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(sx, cy);
        ctx.lineTo(sx, blockTop);
        ctx.stroke();

        // T' downward on pulley rim, T upward on block
        drawArrow2d(ctx, sx, cy, sx, cy + 34, '#fbbf24', 2.4);
        c.drawLabel(ctx, `$T' = ${T.toFixed(2)}\\text{ N}$`, sx + 10, cy + 28, { color: '#fde68a', font: 'bold 10px monospace' });
        drawArrow2d(ctx, sx, blockTop, sx, blockTop - 34, '#22d3ee', 2.4);
        c.drawLabel(ctx, `$T = ${T.toFixed(2)}\\text{ N}$`, sx + 10, blockTop - 16, { color: '#67e8f9', font: 'bold 10px monospace' });

        // Mass block S
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1.8;
        ctx.fillRect(sx - 22, blockTop, 44, 32);
        ctx.strokeRect(sx - 22, blockTop, 44, 32);
        c.drawLabel(ctx, '$(S)$', sx - 8, blockTop + 20, { color: '#ffffff', font: 'bold 11px monospace' });

        // Weight mg downward
        const wLen = Math.min(48, 20 + m * 14);
        drawArrow2d(ctx, sx, blockTop + 32, sx, blockTop + 32 + wLen, '#fb7185', 2.4);
        c.drawLabel(ctx, `$P = ${(m * g).toFixed(1)}\\text{ N}$`, sx + 10, blockTop + 32 + wLen - 4, { color: '#fda4af', font: 'bold 10px monospace' });

        // Right panel: Force balance T vs mg bar chart
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.strokeStyle = '#1e293b';
        ctx.fillRect(376, 46, 276, 294);
        ctx.strokeRect(376, 46, 276, 294);
        c.drawLabel(ctx, `$m = ${m.toFixed(1)}\\text{ kg} \\;\\mid\\; J_\\Delta = ${J.toFixed(2)}\\text{ kg}\\cdot\\text{m}^2$`, 394, 74, { color: '#fde68a', font: 'bold 10.5px monospace' });
        const mg = m * g;
        c.drawLabel(ctx, `$mg = ${mg.toFixed(2)}\\text{ N}$`, 394, 120, { color: '#fda4af', font: 'bold 10.5px monospace' });
        ctx.fillStyle = '#fb7185';
        ctx.fillRect(394, 128, Math.min(232, (mg / 20) * 232), 18);

        c.drawLabel(ctx, `$T = ${T.toFixed(2)}\\text{ N} \\lt mg$`, 394, 184, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(394, 192, Math.min(232, (T / 20) * 232), 18);

        c.drawLabel(ctx, `$a = ${(a).toFixed(2)}\\text{ m/s}^2 \\;(\\lt g=${g})$`, 394, 250, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, `$\\ddot{\\theta} = \\frac{a}{r} = ${ddTheta.toFixed(1)}\\text{ rad/s}^2$`, 394, 278, { color: '#c4b5fd', font: 'bold 10.5px monospace' });

        api.renderTex(sliderVal, `m = ${m.toFixed(1)}\\text{ kg}`);
        api.renderTex(statusEq, `a = ${a.toFixed(2)}\\text{ m/s}^2 \\;\\mid\\; T = ${T.toFixed(2)}\\text{ N} \\lt mg = ${mg.toFixed(1)}\\text{ N}`);
        hostEl.querySelector('#p13Val_ac').textContent = `${a.toFixed(2)} m/s^2`;
        hostEl.querySelector('#p13Val_thc').textContent = `${ddTheta.toFixed(1)} rad/s^2`;
        hostEl.querySelector('#p13Val_tc').textContent = `${T.toFixed(2)} N`;
        hostEl.querySelector('#p13Val_mg').textContent = `${mg.toFixed(1)} N (T < mg)`;
      } else {
        const atw = ATW_PRESETS[state.atwKey];
        const r = 0.20;
        const g = 10;
        const m1 = state.m1Kg;
        const m2 = 0.40;
        const sign = m1 >= m2 ? 1 : -1;
        const aMag = (Math.abs(m1 - m2) * g) / (m1 + m2 + atw.J / (r * r));
        const a = sign * aMag;
        const ddTheta = a / r;
        const T1 = m1 * (g - a);
        const T2 = m2 * (g + a);
        const disp = sign * Math.min(72, 0.5 * aMag * state.atwT * state.atwT * 52);
        const theta = (0.5 * a * state.atwT * state.atwT) / r;

        const cx = 195;
        const cy = 96;
        const rPx = 56;
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx - 38, 22);
        ctx.lineTo(cx + 38, 22);
        ctx.moveTo(cx, 22);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        drawWheel(ctx, cx, cy, rPx, theta, '#34d399', '#475569');
        c.drawLabel(ctx, `$J_\\Delta = ${atw.J.toFixed(3)}$`, cx - 28, cy + 74, { color: '#6ee7b7', font: 'bold 9.5px monospace' });

        // Left mass S1 (x = cx - rPx)
        const x1 = cx - rPx;
        const y1 = 226 + disp;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(x1, cy);
        ctx.lineTo(x1, y1);
        ctx.stroke();
        drawArrow2d(ctx, x1, y1, x1, y1 - 32, '#fbbf24', 2.4);
        c.drawLabel(ctx, `$T_1 = ${T1.toFixed(2)}\\text{ N}$`, x1 - 76, y1 - 14, { color: '#fde68a', font: 'bold 10px monospace' });
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#fbbf24';
        ctx.fillRect(x1 - 22, y1, 44, 30);
        ctx.strokeRect(x1 - 22, y1, 44, 30);
        c.drawLabel(ctx, '$m_1$', x1 - 8, y1 + 19, { color: '#fde68a', font: 'bold 10.5px monospace' });

        // Right mass S2 (x = cx + rPx)
        const x2 = cx + rPx;
        const y2 = 226 - disp;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(x2, cy);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        drawArrow2d(ctx, x2, y2, x2, y2 - 32, '#34d399', 2.4);
        c.drawLabel(ctx, `$T_2 = ${T2.toFixed(2)}\\text{ N}$`, x2 + 8, y2 - 14, { color: '#6ee7b7', font: 'bold 10px monospace' });
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#34d399';
        ctx.fillRect(x2 - 22, y2, 44, 30);
        ctx.strokeRect(x2 - 22, y2, 44, 30);
        c.drawLabel(ctx, '$m_2$', x2 - 8, y2 + 19, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

        // Right comparison panel (x: 376..652)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.strokeStyle = '#1e293b';
        ctx.fillRect(376, 46, 276, 294);
        ctx.strokeRect(376, 46, 276, 294);
        c.drawLabel(ctx, `$m_1 = ${m1.toFixed(1)}\\text{ kg} \\;\\text{vs}\\; m_2 = ${m2.toFixed(1)}\\text{ kg}$`, 394, 74, { color: '#cbd5e1', font: 'bold 11px monospace' });

        c.drawLabel(ctx, `$T_1 = ${T1.toFixed(2)}\\text{ N}$`, 394, 120, { color: '#fde68a', font: 'bold 10.5px monospace' });
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(394, 128, Math.min(232, (T1 / 14) * 232), 18);

        c.drawLabel(ctx, `$T_2 = ${T2.toFixed(2)}\\text{ N}$`, 394, 178, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
        ctx.fillStyle = '#34d399';
        ctx.fillRect(394, 186, Math.min(232, (T2 / 14) * 232), 18);

        const diff = T1 - T2;
        c.drawLabel(ctx, `$T_1 - T_2 = ${diff.toFixed(2)}\\text{ N}$`, 394, 244, { color: Math.abs(diff) < 0.01 ? '#67e8f9' : '#fda4af', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `$(T_1 - T_2)r = ${(diff * r).toFixed(3)} = J_\\Delta\\ddot{\\theta}$`, 394, 274, { color: '#cbd5e1', font: 'bold 10px monospace' });

        api.renderTex(sliderVal, `m_1 = ${m1.toFixed(1)}\\text{ kg}`);
        api.renderTex(statusEq, `a = ${aMag.toFixed(2)}\\text{ m/s}^2 \\;\\mid\\; T_1 = ${T1.toFixed(2)}\\text{ N} \\;\\mid\\; T_2 = ${T2.toFixed(2)}\\text{ N}`);
        hostEl.querySelector('#p13Val_aa').textContent = `${aMag.toFixed(2)} m/s^2`;
        hostEl.querySelector('#p13Val_t1').textContent = `${T1.toFixed(2)} N`;
        hostEl.querySelector('#p13Val_t2').textContent = `${T2.toFixed(2)} N`;
        hostEl.querySelector('#p13Val_dt').textContent = `${diff.toFixed(2)} N ${Math.abs(diff) < 0.01 ? '(T1 = T2)' : '(T1 != T2)'}`;
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'frenet-kin') {
        slider.min = 0.15; slider.max = 0.45; slider.step = 0.05; slider.value = String(state.radiusM);
      } else if (modeId === 'rfd-torque') {
        slider.min = 2; slider.max = 12; slider.step = 1; slider.value = String(state.forceN);
      } else if (modeId === 'coupled-drop') {
        slider.min = 0.4; slider.max = 2.0; slider.step = 0.2; slider.value = String(state.massKg);
      } else {
        slider.min = 0.2; slider.max = 1.2; slider.step = 0.1; slider.value = String(state.m1Kg);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p13-mode]');
      if (mBtn) return setMode(mBtn.dataset.p13Mode);

      const kBtn = e.target.closest('[data-p13-kin]');
      if (kBtn) {
        state.kinKey = kBtn.dataset.p13Kin;
        state.kinT = 1.6;
        syncChrome();
        return drawFrame();
      }

      const iBtn = e.target.closest('[data-p13-inert]');
      if (iBtn) {
        state.inertKey = iBtn.dataset.p13Inert;
        syncChrome();
        return drawFrame();
      }

      const pBtn = e.target.closest('[data-p13-pul]');
      if (pBtn) {
        state.pulKey = pBtn.dataset.p13Pul;
        syncChrome();
        return drawFrame();
      }

      const aBtn = e.target.closest('[data-p13-atw]');
      if (aBtn) {
        state.atwKey = aBtn.dataset.p13Atw;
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
      state.kinKey = 'accel';
      state.radiusM = 0.25;
      state.kinT = 1.6;
      state.inertKey = 'med';
      state.forceN = 8.0;
      state.rfdT = 2.0;
      state.pulKey = 'std';
      state.massKg = 1.0;
      state.dropT = 0.65;
      state.atwKey = 'real';
      state.m1Kg = 0.9;
      state.atwT = 0.65;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'frenet-kin') state.radiusM = v;
      else if (state.mode === 'rfd-torque') state.forceN = v;
      else if (state.mode === 'coupled-drop') state.massKg = v;
      else state.m1Kg = v;
      drawFrame();
    });

    hostEl._p13SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('frenet-kin');
  }

  global.EulerAcademy.registerSimulator('phys-13', { mount });
})(window);