/**
 * Euler Academy — Interactive 4-Mode Newton's Laws Laboratory for Physics Lesson 10
 * (1. Base de Frenet (u, n) & Circular Vectors aT, aN, a_G = sqrt(aT^2 + aN^2),
 *  2. Rectilinear Kinematics (MRUA) & Dot Product Sign Switch a_G . v_G,
 *  3. Inclined Plane Forces (P, RN, f, R), Tilt Angle alpha & Friction Angle phi,
 *  4. Coupled Horizontal Block S1 + Hanging Weight S2 Over Massless Pulley)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'frenet-motion', label: '1. أساس فريني ($a_T, a_N$)', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'dot-sign', label: '2. إشارة $\\vec{a}\\cdot\\vec{v}$ و MRUA', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'inclined-plane', label: '3. المستوى المائل والاحتكاك', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'pulley-couple', label: '4. جملة خيط وبكرة $(S_1, S_2)$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const FRENET_PRESETS = {
    'circ-acc': { aT: 2.0, title: 'دائرية متسارعة ($a_T \\gt 0$)', tag: '$R = 1.5\\text{ m} \\;\\mid\\; a_T = +2.0\\text{ m/s}^2$' },
    'circ-uni': { aT: 0.0, title: 'دائرية منتظمة ($a_T = 0,\\; a_N \\neq 0$)', tag: '$R = 1.5\\text{ m} \\;\\mid\\; a_T = 0\\;(\\text{Uniforme})$' },
    'circ-dec': { aT: -1.6, title: 'دائرية متباطئة ($a_T \\lt 0$)', tag: '$R = 1.5\\text{ m} \\;\\mid\\; a_T = -1.6\\text{ m/s}^2$' }
  };

  const DOT_PRESETS = {
    bounce: { v0: -6.0, a: 2.0, x0: 10.0, title: 'قذف سالب ثم رجوع ($a_x = +2$)', tag: '$v_0 = -6\\text{ m/s} \\;\\mid\\; a_x = +2\\text{ m/s}^2$' },
    brake: { v0: 8.0, a: -1.8, x0: 1.0, title: 'حركة متباطئة ($v_0 \\gt 0, a_x \\lt 0$)', tag: '$v_0 = +8\\text{ m/s} \\;\\mid\\; a_x = -1.8\\text{ m/s}^2$' },
    boost: { v0: 1.0, a: 1.5, x0: 1.0, title: 'حركة متسارعة ($v_0 \\gt 0, a_x \\gt 0$)', tag: '$v_0 = +1\\text{ m/s} \\;\\mid\\; a_x = +1.5\\text{ m/s}^2$' }
  };

  const INC_PRESETS = {
    down: { alphaDeg: 28, dir: 'down', title: 'نزول نحو الأسفل ($f$ تصعد)', tag: 'Descente $\\mid mg\\sin\\alpha - f$' },
    up: { alphaDeg: 28, dir: 'up', title: 'قذف صاعد ($P_x$ و $f$ تقاومان)', tag: 'Montée $\\mid -mg\\sin\\alpha - f$' },
    smooth: { alphaDeg: 30, dir: 'smooth', title: 'انزلاق بدون احتكاك ($f = 0$)', tag: 'Lisse $\\mid a = g\\sin 30^\\circ$' }
  };

  const SYS_PRESETS = {
    std: { m1: 0.40, m2: 0.60, f: 1.00, tag: '$m_1 = 0.40\\text{ kg},\\; f = 1.0\\text{ N}\\;(g = 10)$' },
    heavy: { m1: 0.40, m2: 1.10, f: 1.00, tag: '$m_2 = 1.10\\text{ kg} \\;\\mid\\; \\text{Forte accélération}$' },
    rough: { m1: 0.80, m2: 0.60, f: 3.20, tag: '$f = 3.20\\text{ N} \\;\\mid\\; \\text{Fort frottement}$' }
  };

  function metricCard(labelHtml, valId, initVal, valueCls = 'text-cyan-300') {
    return `
      <div class="bg-slate-950 p-3 rounded-xl border border-slate-800">
        <span class="text-slate-400 block mb-1">${labelHtml}</span>
        <span id="${valId}" class="font-mono font-bold ${valueCls} text-sm" dir="ltr">${initVal}</span>
      </div>
    `;
  }

  function drawVectorArrow(ctx, x1, y1, x2, y2, color, width = 2.4) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const ang = Math.atan2(dy, dx);
    const hl = Math.min(10, len * 0.4);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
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
      mode: 'frenet-motion',
      frKey: 'circ-acc',
      frAt: 2.0,
      frT: 1.6,
      dotKey: 'bounce',
      dotT: 1.5,
      incKey: 'down',
      incPhiDeg: 10.0,
      incTime: 0.65,
      sysKey: 'std',
      sysM2: 0.60,
      sysTime: 0.60,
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
                مختبر قوانين نيوتن • الفيزياء الدرس 10
              </span>
              <span class="text-xs text-slate-400 font-mono">Cinématique, Frenet &amp; Lois de Newton (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي أساس فريني، الجداء $\\vec{a}\\cdot\\vec{v}$، إسقاط المستوى المائل، وجملة الخيط والبكرة
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p10-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p10SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p10Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p10Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p10PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p10ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p10StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">t = 1.60 s | aG = 12.17 m/s^2</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p10SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p10SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p10Slider" min="-3" max="3" step="0.2" value="2.0" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p10MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p10Banner"></div>
            <div id="p10RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p10Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p10SubBar');
    const legend = hostEl.querySelector('#p10Legend');
    const playBtn = hostEl.querySelector('#p10PlayBtn');
    const resetBtn = hostEl.querySelector('#p10ResetBtn');
    const statusEq = hostEl.querySelector('#p10StatusEq');
    const slider = hostEl.querySelector('#p10Slider');
    const sliderLabel = hostEl.querySelector('#p10SliderLabel');
    const sliderVal = hostEl.querySelector('#p10SliderVal');
    const metricsGrid = hostEl.querySelector('#p10MetricsGrid');
    const banner = hostEl.querySelector('#p10Banner');
    const ruleBox = hostEl.querySelector('#p10RuleBox');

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

      if (state.mode === 'frenet-motion') {
        state.frT += dt * 0.7;
        if (state.frT > 3.6) state.frT = 0.0;
      } else if (state.mode === 'dot-sign') {
        state.dotT += dt * 1.1;
        if (state.dotT > 6.0) state.dotT = 0.0;
        slider.value = state.dotT.toFixed(2);
      } else if (state.mode === 'inclined-plane') {
        state.incTime += dt * 0.6;
        if (state.incTime > 1.2) state.incTime = 0.0;
      } else {
        state.sysTime += dt * 0.55;
        if (state.sysTime > 1.1) state.sysTime = 0.0;
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p10-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'frenet-motion') {
        const p = FRENET_PRESETS[state.frKey];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الحركة الدائرية:</span>
          <button type="button" data-p10-fr="circ-acc" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.frKey === 'circ-acc' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">متسارعة ($a_T \\gt 0$)</button>
          <button type="button" data-p10-fr="circ-uni" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.frKey === 'circ-uni' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">منتظمة ($a_T = 0$)</button>
          <button type="button" data-p10-fr="circ-dec" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.frKey === 'circ-dec' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">متباطئة ($a_T \\lt 0$)</button>
        `;
        legend.innerHTML = `
          <span>تفكيك متجهة التسارع <bdi class="math-inline" dir="ltr">$\\vec{a}_G = a_T\\vec{u} + a_N\\vec{n}$</bdi> على مسار دائري ($R = 1.5\\text{ m}$)</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">${p.tag}</span>
        `;
        sliderLabel.innerHTML = 'التسارع المماسي $a_T \\in [-2.5,\\; +2.5]\\text{ m/s}^2$:';
        metricsGrid.innerHTML = [
          metricCard('المماسي $a_T = \\frac{dv}{dt}$', 'p10M1', '+2.00 m/s^2', 'text-emerald-300'),
          metricCard('المنظمي $a_N = \\frac{v^2}{R}$', 'p10M2', '12.00 m/s^2', 'text-amber-300'),
          metricCard('المنظم الكلي $\\|\\vec{a}_G\\|$', 'p10M3', '12.17 m/s^2', 'text-purple-300'),
          metricCard('الجداء $\\vec{a}\\cdot\\vec{v} = v\\,a_T$', 'p10M4', '+8.49', 'text-cyan-300')
        ].join('');
        ruleBox.innerHTML = `
          <div class="font-bold text-cyan-300">📌 ملاحظة ذهبية في أساس فريني:</div>
          <p>• حتى في الحركة الدائرية المنتظمة ($a_T = 0$) لا ينعدم التسارع لأن <b>$a_N = \\frac{v^2}{R} \\neq 0$</b>.</p>
          <p>• تتجه $\\vec{a}_G$ دوماً نحو داخل الانحناء، ويتحدد تسارع أو تباطؤ المنظم عبر إشارة $a_T$ فقط.</p>
        `;
      } else if (state.mode === 'dot-sign') {
        const p = DOT_PRESETS[state.dotKey];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نظام الحركة:</span>
          <button type="button" data-p10-dot="bounce" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.dotKey === 'bounce' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">قذف سالب وارتداد ($v_0=-6, a=+2$)</button>
          <button type="button" data-p10-dot="brake" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.dotKey === 'brake' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">كبح مستقيمي ($a \\lt 0$)</button>
          <button type="button" data-p10-dot="boost" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.dotKey === 'boost' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تسارع مستمر ($a \\gt 0$)</button>
        `;
        legend.innerHTML = `
          <span>انقلاب إشارة الجداء السلمي <bdi class="math-inline" dir="ltr">$\\vec{a}_G \\cdot \\vec{v}_G = a_x v_x$</bdi> ومنحنى <bdi class="math-inline" dir="ltr">$v_x(t)$</bdi></span>
          <span class="text-emerald-300 font-semibold" dir="ltr">${p.tag}</span>
        `;
        sliderLabel.innerHTML = 'اللحظة الزمنية $t \\in [0,\\; 6.0]\\text{ s}$:';
        metricsGrid.innerHTML = [
          metricCard('الأفصول $x(t)$', 'p10M1', '0.00 m', 'text-cyan-300'),
          metricCard('السرعة الجبرية $v_x(t)$', 'p10M2', '0.00 m/s', 'text-emerald-300'),
          metricCard('التسارع الجبري $a_x$', 'p10M3', '+2.00 m/s^2', 'text-amber-300'),
          metricCard('الجداء $\\vec{a}\\cdot\\vec{v}$', 'p10M4', '0.00', 'text-purple-300')
        ].join('');
        ruleBox.innerHTML = `
          <div class="font-bold text-emerald-300">📌 قاعدة إشارة الحركة المستقيمية:</div>
          <p>• لا تكفي إشارة $a_x \\gt 0$ لوحدها! عندما يكون $v_x \\lt 0$ و$a_x \\gt 0$ تكون الحركة <b>متباطئة</b> حتى $v_x=0$.</p>
          <p>• راقب عند لحظة الانعكاس $t = 3.0\\text{ s}$ كيف ينقلب الجداء $\\vec{a}\\cdot\\vec{v}$ من سالب إلى موجب.</p>
        `;
      } else if (state.mode === 'inclined-plane') {
        const p = INC_PRESETS[state.incKey];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الوضعية على المستوى المائل:</span>
          <button type="button" data-p10-inc="down" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.incKey === 'down' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">نزول باحتكاك</button>
          <button type="button" data-p10-inc="up" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.incKey === 'up' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">قذف صعوداً</button>
          <button type="button" data-p10-inc="smooth" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.incKey === 'smooth' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">بدون احتكاك ($f=0$)</button>
        `;
        legend.innerHTML = `
          <span>إسقاط القوى ($m = 1.0\\text{ kg},\\; \\alpha = ${p.alphaDeg}^\\circ$) وتحوّل زاوية الاحتكاك <bdi class="math-inline" dir="ltr">$\\varphi$</bdi></span>
          <span class="text-amber-300 font-semibold" dir="ltr">${p.tag}</span>
        `;
        sliderLabel.innerHTML = 'زاوية الاحتكاك الصلب $\\varphi \\in [0^\\circ,\\; 24^\\circ]$:';
        metricsGrid.innerHTML = [
          metricCard('التسارع الجبري $a_x$', 'p10M1', '0.00 m/s^2', 'text-cyan-300'),
          metricCard('المركبة المنظمية $R_N$', 'p10M2', '8.83 N', 'text-emerald-300'),
          metricCard('قوة الاحتكاك $f$', 'p10M3', '1.56 N', 'text-rose-300'),
          metricCard('رد الفعل الكلي $R = \\sqrt{R_N^2+f^2}$', 'p10M4', '8.97 N', 'text-amber-300')
        ].join('');
        ruleBox.innerHTML = `
          <div class="font-bold text-amber-300">📌 تذكّر ثنائي المستوى المائل ($g = 10\\text{ m/s}^2$):</div>
          <p>• في النزول: $a_x = g\\sin\\alpha - \\frac{f}{m}$؛ وفي القذف الصعودي ($Ox$ للأعلى): $a_x = -\\left(g\\sin\\alpha + \\frac{f}{m}\\right)$.</p>
          <p>• يزداد انحراف $\\vec{R}$ عن العمودي بزاوية $\\varphi$ كلما ازداد الاحتكاك $f = R_N\\tan\\varphi$.</p>
        `;
      } else {
        const p = SYS_PRESETS[state.sysKey];
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الجملة:</span>
          <button type="button" data-p10-sys="std" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.sysKey === 'std' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">معيارية ($m_1=0.4,\\; f=1\\text{ N}$)</button>
          <button type="button" data-p10-sys="heavy" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.sysKey === 'heavy' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">ثقل كبير ($m_2 = 1.1\\text{ kg}$)</button>
          <button type="button" data-p10-sys="rough" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.sysKey === 'rough' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">احتكاك قوي ($f = 3.2\\text{ N}$)</button>
        `;
        legend.innerHTML = `
          <span>خيط غير مدود يربط $(S_1)$ على طاولة أفقية بـ $(S_2)$ المعلق عبر بكرة مهملة الكتلة</span>
          <span class="text-purple-300 font-semibold" dir="ltr">${p.tag}</span>
        `;
        sliderLabel.innerHTML = 'كتلة الجسم المعلق $m_2 \\in [0.20,\\; 1.50]\\text{ kg}$:';
        metricsGrid.innerHTML = [
          metricCard('التسارع المشترك $a$', 'p10M1', '5.00 m/s^2', 'text-purple-300'),
          metricCard('توتر الخيط $T$', 'p10M2', '3.00 N', 'text-amber-300'),
          metricCard('المسافة المقطوعة $d(t)$', 'p10M3', '0.90 m', 'text-cyan-300'),
          metricCard('السرعة الحالية $v(t)$', 'p10M4', '3.00 m/s', 'text-emerald-300')
        ].join('');
        ruleBox.innerHTML = `
          <div class="font-bold text-purple-300">📌 قانون جملة الخيط والبكرة:</div>
          <p>• بجمع معادلتي نيوتن على $(S_1)$ و $(S_2)$ يختفي التوتر $T$: <b>$a = \\frac{m_2 g - f}{m_1 + m_2}$</b> (شرط التحرك: $m_2 g \\gt f$).</p>
          <p>• لاحظ أن التوتر $T = m_2(g - a)$ دائماً أصغر من الوزن $m_2 g$ أثناء السقوط المتسارع!</p>
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);

      const m1 = hostEl.querySelector('#p10M1');
      const m2 = hostEl.querySelector('#p10M2');
      const m3 = hostEl.querySelector('#p10M3');
      const m4 = hostEl.querySelector('#p10M4');

      if (state.mode === 'frenet-motion') {
        const R = 1.5;
        const aT = state.frAt;
        const t = state.frT;
        const v0 = 2.6;
        const v = Math.max(0.6, v0 + aT * t);
        const theta = (v0 * t + 0.5 * aT * t * t) / R;
        const aN = (v * v) / R;
        const aG = Math.hypot(aT, aN);
        const dotAV = v * aT;

        const cx = 300;
        const cy = 200;
        const rPx = 128;

        // Grid subtle rings
        ctx.save();
        ctx.strokeStyle = 'rgba(51, 65, 85, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - 190, cy); ctx.lineTo(cx + 210, cy);
        ctx.moveTo(cx, cy - 170); ctx.lineTo(cx, cy + 170);
        ctx.stroke();

        // Circular Path
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        // Moving point M (CCW in math coords -> minus sin in canvas y)
        const mx = cx + rPx * Math.cos(theta);
        const my = cy - rPx * Math.sin(theta);

        // Unit tangent u (CCW): (-sin theta, -cos theta) in canvas coords!
        const ux = -Math.sin(theta);
        const uy = -Math.cos(theta);
        // Unit normal n (inward to center): (-cos theta, +sin theta)
        const nx = -Math.cos(theta);
        const ny = Math.sin(theta);

        // Scale vectors neatly
        const vPx = Math.min(95, v * 16);
        const aTpx = Math.max(-68, Math.min(68, aT * 24));
        const aNpx = Math.min(105, aN * 7.2);

        // Radius guide & Point C
        ctx.save();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(mx, my); ctx.stroke();
        ctx.restore();

        // Vector v (cyan)
        drawVectorArrow(ctx, mx, my, mx + ux * vPx, my + uy * vPx, '#22d3ee', 2.8);
        // Tangential component aT (emerald if >=0 else rose)
        if (Math.abs(aTpx) > 2) {
          drawVectorArrow(ctx, mx, my, mx + ux * aTpx, my + uy * aTpx, aT >= 0 ? '#34d399' : '#fb7185', 2.6);
        }
        // Normal component aN (amber)
        drawVectorArrow(ctx, mx, my, mx + nx * aNpx, my + ny * aNpx, '#fbbf24', 2.6);
        // Resultant aG (purple)
        const axEnd = mx + ux * aTpx + nx * aNpx;
        const ayEnd = my + uy * aTpx + ny * aNpx;
        drawVectorArrow(ctx, mx, my, axEnd, ayEnd, '#c084fc', 3.0);

        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(mx, my, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        c.drawLabel(ctx, '$C$', cx + 8, cy + 14, { color: '#94a3b8' });
        c.drawLabel(ctx, '$M$', mx + 9, my - 8, { color: '#ffffff' });
        c.drawLabel(ctx, `$v = ${v.toFixed(1)}\\text{ m/s}$`, mx + ux * vPx + 6, my + uy * vPx, { color: '#67e8f9' });
        c.drawLabel(ctx, `$a_N = ${aN.toFixed(1)}$`, mx + nx * aNpx - 22, my + ny * aNpx + 14, { color: '#fde68a' });
        c.drawLabel(ctx, `$a_G = ${aG.toFixed(1)}$`, axEnd + 8, ayEnd + 4, { color: '#d8b4fe' });
        c.drawLabel(ctx, '$\\vec{v}$ (cyan) $\\mid$ $\\vec{a}_T$ (vert/rose) $\\mid$ $\\vec{a}_N$ (or) $\\mid$ $\\vec{a}_G$ (violet)', 20, 26, { color: '#cbd5e1' });

        api.renderTex(sliderVal, `a_T = ${aT >= 0 ? '+' : ''}${aT.toFixed(1)}\\text{ m/s}^2`);
        api.renderTex(statusEq, `t = ${t.toFixed(2)}\\text{ s} \\;\\mid\\; a_G = ${aG.toFixed(2)}\\text{ m/s}^2`);
        if (m1) api.renderTex(m1, `${aT >= 0 ? '+' : ''}${aT.toFixed(2)}\\text{ m/s}^2`);
        if (m2) api.renderTex(m2, `${aN.toFixed(2)}\\text{ m/s}^2`);
        if (m3) api.renderTex(m3, `${aG.toFixed(2)}\\text{ m/s}^2`);
        if (m4) api.renderTex(m4, `${dotAV >= 0 ? '+' : ''}${dotAV.toFixed(2)}`);
        api.setMathHtml(banner, Math.abs(aT) < 0.05
          ? '<div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-bold">⭕ حركة دائرية منتظمة: $a_T = 0$ لكن التسارع المنظمي $a_N = \\frac{v^2}{R}$ غير منعدم!</div>'
          : (dotAV > 0
            ? '<div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-bold">🚀 حركة دائرية متسارعة: $\\vec{a}\\cdot\\vec{v} \\gt 0$ لأن $a_T$ في نفس منحى الحركة.</div>'
            : '<div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-bold">🛑 حركة دائرية متباطئة: $\\vec{a}\\cdot\\vec{v} \\lt 0$ لأن $a_T$ تعاكس منحى السرعة.</div>'));
      } else if (state.mode === 'dot-sign') {
        const p = DOT_PRESETS[state.dotKey];
        const t = state.dotT;
        const vx = p.v0 + p.a * t;
        const x = p.x0 + p.v0 * t + 0.5 * p.a * t * t;
        const dotAV = p.a * vx;

        // Top Strip: Horizontal Rail (Ox)
        const trackY = 90;
        const mapX = (xm) => 70 + Math.max(-1, Math.min(24, xm)) * 22;
        ctx.save();
        ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.roundRect(22, 16, 636, 128, 10); ctx.fill(); ctx.stroke();

        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(46, trackY); ctx.lineTo(632, trackY); ctx.stroke();
        ctx.restore();

        const cxPx = mapX(x);
        ctx.save();
        ctx.fillStyle = 'rgba(34, 211, 238, 0.25)';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(cxPx - 18, trackY - 26, 36, 24, 5); ctx.fill(); ctx.stroke();
        ctx.restore();

        drawVectorArrow(ctx, cxPx, trackY - 40, cxPx + vx * 9, trackY - 40, '#22d3ee', 2.6);
        drawVectorArrow(ctx, cxPx, trackY - 56, cxPx + p.a * 22, trackY - 56, '#fbbf24', 2.4);

        c.drawLabel(ctx, `Mobile $M \\;\\mid\\; x(t) = ${x.toFixed(1)}\\text{ m}$`, 38, 36, { color: '#cbd5e1' });
        c.drawLabel(ctx, `$v_x = ${vx.toFixed(1)}$`, cxPx - 14, trackY - 68, { color: '#67e8f9' });
        c.drawLabel(ctx, `$a_x = ${p.a >= 0 ? '+' : ''}${p.a.toFixed(1)}$`, cxPx + 45, trackY - 68, { color: '#fde68a' });

        // Bottom Panel: v_x(t) Graph
        const plane = c.createPlane(W, H, { originX: 76, originY: 280, scaleX: 90, scaleY: 14 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 6, xStep: 1, yMin: -6, yMax: 8, yStep: 2 });
        c.drawAxes(ctx, plane);
        c.plotCurve(ctx, plane, (tt) => p.v0 + p.a * tt, 0, 6.0, { color: '#34d399', lineWidth: 2.8 });
        c.drawProjections(ctx, plane, t, vx, { color: '#fbbf24' });
        c.drawPoint(ctx, plane, t, vx, { fill: dotAV >= 0 ? '#34d399' : '#fb7185', radius: 6.5 });
        c.drawLabel(ctx, '$t\\;(\\text{s})$', 626, 296, { color: '#94a3b8' });
        c.drawLabel(ctx, '$v_x(t)$', 32, 174, { color: '#6ee7b7' });

        api.renderTex(sliderVal, `t = ${t.toFixed(2)}\\text{ s}`);
        api.renderTex(statusEq, `v_x = ${vx.toFixed(2)}\\text{ m/s} \\;\\mid\\; \\vec{a}\\cdot\\vec{v} = ${dotAV >= 0 ? '+' : ''}${dotAV.toFixed(2)}`);
        if (m1) api.renderTex(m1, `${x.toFixed(2)}\\text{ m}`);
        if (m2) api.renderTex(m2, `${vx.toFixed(2)}\\text{ m/s}`);
        if (m3) api.renderTex(m3, `${p.a >= 0 ? '+' : ''}${p.a.toFixed(2)}\\text{ m/s}^2`);
        if (m4) api.renderTex(m4, `${dotAV >= 0 ? '+' : ''}${dotAV.toFixed(2)}`);
        api.setMathHtml(banner, Math.abs(vx) < 0.15
          ? '<div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-bold">🔄 نقطة الانعطاف ($v_x \\approx 0$): يتغيّر منحى الحركة وتنقلب إشارة $\\vec{a}\\cdot\\vec{v}$!</div>'
          : (dotAV > 0
            ? `<div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 font-bold">⚡ متسارعة: $a_x v_x = +${dotAV.toFixed(2)} \\gt 0$ (نفس المنحى الجبري لـ $v_x$ و $a_x$).</div>`
            : `<div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-bold">🛑 متباطئة: $a_x v_x = ${dotAV.toFixed(2)} \\lt 0$ (إشارتا $v_x$ و $a_x$ متعاكستان).</div>`));
      } else if (state.mode === 'inclined-plane') {
        const p = INC_PRESETS[state.incKey];
        const m = 1.0;
        const g = 10.0;
        const alpha = (p.alphaDeg * Math.PI) / 180;
        const phiDeg = p.dir === 'smooth' ? 0 : state.incPhiDeg;
        const phi = (phiDeg * Math.PI) / 180;

        const Rn = m * g * Math.cos(alpha);
        const f = Rn * Math.tan(phi);
        const R = Math.hypot(Rn, f);
        let ax;
        if (p.dir === 'up') {
          ax = -(g * Math.sin(alpha) + f / m);
        } else {
          ax = g * Math.sin(alpha) - f / m;
        }

        // Draw ramp A(75, 110) down-right to B(565, 342)
        const ax0 = 75;
        const ay0 = 105;
        const rampLen = 490;
        const bx0 = ax0 + rampLen * Math.cos(alpha);
        const by0 = ay0 + rampLen * Math.sin(alpha);

        ctx.save();
        ctx.fillStyle = 'rgba(30, 41, 59, 0.45)';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(ax0, ay0);
        ctx.lineTo(bx0, by0);
        ctx.lineTo(ax0, by0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Position block along ramp according to incTime
        let s;
        if (p.dir === 'up') {
          const v0 = 5.6;
          const dist = Math.max(0, Math.min(280, (v0 * state.incTime + 0.5 * ax * state.incTime * state.incTime) * 60));
          s = 340 - dist;
        } else {
          const dist = Math.max(0, 0.5 * Math.max(0, ax) * state.incTime * state.incTime * 75);
          s = 120 + (dist % 260);
        }

        const ca = Math.cos(alpha);
        const sa = Math.sin(alpha);
        const sx = ax0 + s * ca;
        const sy = ay0 + s * sa;
        const gx = sx + 22 * sa;
        const gy = sy - 22 * ca;

        // Draw rotated block
        const bPt = (dt, dn) => [sx + dt * ca + dn * sa, sy + dt * sa - dn * ca];
        const pts = [bPt(-30, 0), bPt(30, 0), bPt(30, 44), bPt(-30, 44)];
        ctx.save();
        ctx.fillStyle = 'rgba(34, 211, 238, 0.18)';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2;
        ctx.beginPath();
        pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Force vectors scaled nicely (9 px per Newton)
        const scaleN = 8.5;
        drawVectorArrow(ctx, gx, gy, gx, gy + m * g * scaleN, '#c084fc', 2.8); // Weight P
        drawVectorArrow(ctx, gx, gy, gx + Rn * scaleN * sa, gy - Rn * scaleN * ca, '#34d399', 2.6); // RN

        if (f > 0.05) {
          const fDir = p.dir === 'up' ? 1 : -1; // +1 down-slope opposes up; -1 up-slope opposes down
          const fx = fDir * f * scaleN * ca;
          const fy = fDir * f * scaleN * sa;
          drawVectorArrow(ctx, gx, gy, gx + fx, gy + fy, '#fb7185', 2.6); // f
          drawVectorArrow(ctx, gx, gy, gx + Rn * scaleN * sa + fx, gy - Rn * scaleN * ca + fy, '#fbbf24', 2.8); // Total R
          c.drawLabel(ctx, `$f = ${f.toFixed(2)}\\text{ N}$`, gx + fx + 6, gy + fy - 6, { color: '#fda4af' });
          c.drawLabel(ctx, `$\\vec{R}\\;(\\varphi = ${phiDeg.toFixed(0)}^\\circ)$`, gx + Rn * scaleN * sa + fx + 8, gy - Rn * scaleN * ca + fy, { color: '#fde68a' });
        }

        ctx.save();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(gx, gy, 4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        c.drawLabel(ctx, '$P = 10\\text{ N}$', gx + 8, gy + m * g * scaleN, { color: '#d8b4fe' });
        c.drawLabel(ctx, `$R_N = ${Rn.toFixed(2)}\\text{ N}$`, gx + Rn * scaleN * sa + 8, gy - Rn * scaleN * ca, { color: '#6ee7b7' });
        c.drawLabel(ctx, `$\\alpha = ${p.alphaDeg}^\\circ$`, ax0 + 36, by0 - 12, { color: '#cbd5e1' });

        api.renderTex(sliderVal, `\\varphi = ${phiDeg.toFixed(1)}^\\circ`);
        api.renderTex(statusEq, `a_x = ${ax >= 0 ? '+' : ''}${ax.toFixed(2)}\\text{ m/s}^2 \\;\\mid\\; f = ${f.toFixed(2)}\\text{ N}`);
        if (m1) api.renderTex(m1, `${ax >= 0 ? '+' : ''}${ax.toFixed(2)}\\text{ m/s}^2`);
        if (m2) api.renderTex(m2, `${Rn.toFixed(2)}\\text{ N}`);
        if (m3) api.renderTex(m3, `${f.toFixed(2)}\\text{ N}`);
        if (m4) api.renderTex(m4, `${R.toFixed(2)}\\text{ N}`);
        api.setMathHtml(banner, p.dir === 'up'
          ? `<div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-bold">⬆️ في الصعود: قوة الاحتكاك $f$ تتجه نحو الأسفل مع $mg\\sin\\alpha$ لتعطي كبحاً قوياً $a_x = ${ax.toFixed(2)}\\text{ m/s}^2$!</div>`
          : (ax <= 0
            ? '<div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 font-bold">🛑 الاحتكاك يتغلب على مركبة الوزن ($mg\\sin\\alpha \\le f$): التوقف/عدم الانزلاق!</div>'
            : `<div class="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-300 font-bold">⬇️ نزول متسارع: $a_x = g\\sin\\alpha - f/m = +${ax.toFixed(2)}\\text{ m/s}^2$ (تعاكس $\\vec{f}$ النزول).</div>`));
      } else {
        const p = SYS_PRESETS[state.sysKey];
        const m1v = p.m1;
        const m2v = state.sysM2;
        const fv = p.f;
        const g = 10.0;
        const moving = m2v * g > fv;
        const a = moving ? (m2v * g - fv) / (m1v + m2v) : 0;
        const T = m2v * (g - a);
        const d = 0.5 * a * state.sysTime * state.sysTime;
        const v = a * state.sysTime;

        // Draw Table (x: 40..440, y=150..360) + Corner Pulley at (456, 134)
        ctx.save();
        ctx.fillStyle = 'rgba(30, 41, 59, 0.55)';
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.fillRect(36, 154, 412, 206);
        ctx.strokeRect(36, 154, 412, 206);

        // Pulley wheel
        const px0 = 466;
        const py0 = 136;
        const pr = 18;
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(448, 154); ctx.lineTo(px0, py0); ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(px0, py0, pr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        // Displacement px synced for S1 right & S2 down
        const dispPx = Math.min(130, d * 95);
        const s1x = 130 + dispPx;
        const s1y = 114;
        const s2x = px0 + pr - 16;
        const s2y = 205 + dispPx;

        // String horizontal & vertical
        ctx.save();
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(s1x + 56, 118);
        ctx.lineTo(px0, 118);
        ctx.moveTo(px0 + pr, 136);
        ctx.lineTo(px0 + pr, s2y);
        ctx.stroke();

        // Block S1
        ctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(s1x, 108, 56, 44, 6); ctx.fill(); ctx.stroke();

        // Hanging S2
        ctx.fillStyle = 'rgba(168, 85, 247, 0.25)';
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(s2x, s2y, 44, 46, 6); ctx.fill(); ctx.stroke();
        ctx.restore();

        // Force arrows on S1 and S2
        drawVectorArrow(ctx, s1x + 56, 128, s1x + 56 + T * 7.5, 128, '#fbbf24', 2.4); // T on S1
        drawVectorArrow(ctx, s1x, 146, s1x - fv * 9, 146, '#fb7185', 2.2); // f on S1
        drawVectorArrow(ctx, px0 + pr, s2y, px0 + pr, s2y - T * 6.5, '#fbbf24', 2.4); // T on S2
        drawVectorArrow(ctx, px0 + pr, s2y + 46, px0 + pr, s2y + 46 + m2v * g * 5.2, '#c084fc', 2.6); // P2

        c.drawLabel(ctx, `$S_1\\;(${m1v.toFixed(2)}\\text{ kg})$`, s1x + 28, 134, { color: '#67e8f9', align: 'center' });
        c.drawLabel(ctx, `$S_2\\;(${m2v.toFixed(2)}\\text{ kg})$`, s2x + 52, s2y + 26, { color: '#d8b4fe' });
        c.drawLabel(ctx, `$T = ${T.toFixed(2)}\\text{ N}$`, s1x + 62, 110, { color: '#fde68a' });
        c.drawLabel(ctx, `$f = ${fv.toFixed(1)}\\text{ N}$`, Math.max(44, s1x - fv * 9 - 22), 140, { color: '#fda4af' });
        c.drawLabel(ctx, `$P_2 = ${(m2v * g).toFixed(1)}\\text{ N}$`, px0 + pr + 10, s2y + 82, { color: '#d8b4fe' });

        api.renderTex(sliderVal, `m_2 = ${m2v.toFixed(2)}\\text{ kg}`);
        api.renderTex(statusEq, `a = ${a.toFixed(2)}\\text{ m/s}^2 \\;\\mid\\; T = ${T.toFixed(2)}\\text{ N}`);
        if (m1) api.renderTex(m1, `${a.toFixed(2)}\\text{ m/s}^2`);
        if (m2) api.renderTex(m2, `${T.toFixed(2)}\\text{ N}`);
        if (m3) api.renderTex(m3, `${d.toFixed(2)}\\text{ m}`);
        if (m4) api.renderTex(m4, `${v.toFixed(2)}\\text{ m/s}`);
        api.setMathHtml(banner, moving
          ? `<div class="p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs text-purple-300 font-bold">⚙️ تتحرك الجملة بتسارع مشترك $a = ${a.toFixed(2)}\\text{ m/s}^2$ لأن $m_2 g (${(m2v * g).toFixed(1)}\\text{ N}) \\gt f (${fv.toFixed(1)}\\text{ N})$.</div>`
          : `<div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-bold">🛑 توازن ساكن: $m_2 g (${(m2v * g).toFixed(1)}\\text{ N}) \\le f (${fv.toFixed(1)}\\text{ N})$، لذا تبقى $a = 0$!</div>`);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'frenet-motion') {
        slider.min = -2.5; slider.max = 2.5; slider.step = 0.2; slider.value = state.frAt.toFixed(1);
      } else if (modeId === 'dot-sign') {
        slider.min = 0.0; slider.max = 6.0; slider.step = 0.1; slider.value = state.dotT.toFixed(1);
      } else if (modeId === 'inclined-plane') {
        slider.min = 0.0; slider.max = 24.0; slider.step = 1.0; slider.value = state.incPhiDeg.toFixed(0);
      } else {
        slider.min = 0.20; slider.max = 1.50; slider.step = 0.05; slider.value = state.sysM2.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p10-mode]');
      if (mBtn) return setMode(mBtn.dataset.p10Mode);

      const frBtn = e.target.closest('[data-p10-fr]');
      if (frBtn) {
        state.frKey = frBtn.dataset.p10Fr;
        state.frAt = FRENET_PRESETS[state.frKey].aT;
        return setMode('frenet-motion');
      }

      const dBtn = e.target.closest('[data-p10-dot]');
      if (dBtn) {
        state.dotKey = dBtn.dataset.p10Dot;
        state.dotT = 1.5;
        return setMode('dot-sign');
      }

      const iBtn = e.target.closest('[data-p10-inc]');
      if (iBtn) {
        state.incKey = iBtn.dataset.p10Inc;
        state.incTime = 0.65;
        syncChrome();
        return drawFrame();
      }

      const sBtn = e.target.closest('[data-p10-sys]');
      if (sBtn) {
        state.sysKey = sBtn.dataset.p10Sys;
        state.sysM2 = SYS_PRESETS[state.sysKey].m2;
        return setMode('pulley-couple');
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
      state.frKey = 'circ-acc';
      state.frAt = 2.0;
      state.frT = 1.6;
      state.dotKey = 'bounce';
      state.dotT = 1.5;
      state.incKey = 'down';
      state.incPhiDeg = 10.0;
      state.incTime = 0.65;
      state.sysKey = 'std';
      state.sysM2 = 0.60;
      state.sysTime = 0.60;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'frenet-motion') state.frAt = v;
      else if (state.mode === 'dot-sign') state.dotT = v;
      else if (state.mode === 'inclined-plane') state.incPhiDeg = v;
      else state.sysM2 = v;
      drawFrame();
    });

    hostEl._p10SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('frenet-motion');
  }

  global.EulerAcademy.registerSimulator('phys-10', { mount });
})(window);
