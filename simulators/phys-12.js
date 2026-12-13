/**
 * Euler Academy — Interactive 4-Mode Planar Mechanics Laboratory (Physics Lesson 12 — 2BAC PC)
 * (1. Projectile Motion in Uniform Gravity: Parabola y(x), Apex S (vy=0, vS=vx), Range P & Max Range at 45 deg,
 *  2. Circular Satellites & Kepler's Laws: Orbit Altitude h, Speed v = sqrt(GM/r), Period T & Geostationary Check,
 *  3. Charged Particle in Uniform B: Lorentz Force q(v ^ B), Charge Sign Flip (+ vs -), Radius R = mv0/(|q|B),
 *  4. Magnetic Deflection D_m = (ell * L) / R & Isotope Mass Spectrometry Separation on Collector Screen)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'projectile', label: '1. القذيفة: المسار، $S$ والمدى', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'kepler-orbit', label: '2. الأقمار وقوانين كيبلر', activeCls: 'bg-purple-500 text-slate-950 shadow' },
    { id: 'lorentz-circle', label: '3. قوة لورنتز والمسار الدائري', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'mag-deflect', label: '4. الانحراف المغناطيسي وفرز النظائر', activeCls: 'bg-emerald-500 text-slate-950 shadow' }
  ];

  const PROJ_PRESETS = {
    vlow: { v0: 16, label: '$v_0 = 16\\text{ m/s}$' },
    vmid: { v0: 20, label: '$v_0 = 20\\text{ m/s}$' },
    vhigh: { v0: 24, label: '$v_0 = 24\\text{ m/s}$' }
  };

  const ORB_PRESETS = {
    leo: { hKm: 400, tag: 'ISS (منخفض)', label: 'مدار منخفض ($400\\text{ km}$)' },
    gps: { hKm: 20200, tag: 'GPS (متوسط)', label: 'ملاحة ($20200\\text{ km}$)' },
    geo: { hKm: 35800, tag: 'Géostationnaire (24h)', label: 'جيوساكن ($35800\\text{ km}$)' }
  };

  const PART_PRESETS = {
    prot: { qSign: 1, massU: 1.0, label: 'بروتون $^1\\text{H}^+$ ($q=+e$)' },
    deut: { qSign: 1, massU: 2.0, label: 'دوتريوم $^2\\text{H}^+$ ($2m_p$)' },
    elec: { qSign: -1, massU: 0.5, label: 'دقيقة سالبة ($q=-e$)' }
  };

  const ISO_PRESETS = {
    cl: { m1: 35, m2: 37, n1Tex: '{}^{35}\\text{Cl}^-', n2Tex: '{}^{37}\\text{Cl}^-', q: -1, label: 'الكلور $^{35}\\text{Cl}^- / ^{37}\\text{Cl}^-$' },
    ne: { m1: 20, m2: 22, n1Tex: '{}^{20}\\text{Ne}^+', n2Tex: '{}^{22}\\text{Ne}^+', q: 1, label: 'النيون $^{20}\\text{Ne}^+ / ^{22}\\text{Ne}^+$' },
    li: { m1: 6, m2: 7, n1Tex: '{}^{6}\\text{Li}^+', n2Tex: '{}^{7}\\text{Li}^+', q: 1, label: 'الليثيوم $^6\\text{Li}^+ / ^7\\text{Li}^+$' }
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

  function mount(hostEl, api) {
    const state = {
      mode: 'projectile',
      projKey: 'vmid', // 'vlow' | 'vmid' | 'vhigh'
      alphaDeg: 45, // [15 .. 75]
      projT: 1.41, // [0 .. tP]
      orbKey: 'geo', // 'leo' | 'gps' | 'geo'
      hKm: 35800, // [400 .. 42000] km
      orbAngle: 1.2,
      partKey: 'prot', // 'prot' | 'deut' | 'elec'
      bMt: 30, // [10 .. 60] mT
      partPhase: 0.7,
      isoKey: 'cl', // 'cl' | 'ne' | 'li'
      bDefMt: 25, // [10 .. 50] mT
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
                مختبر الحركات المستوية • الفيزياء الدرس 12
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Projectile, Kepler &amp; Champ Magnétique B (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي القذيفة في الثقالة، المدارات والأقمار، قوة لورنتز $q(\\vec{v}\\wedge\\vec{B})$، والانحراف المغناطيسي $D_m$
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p12-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p12SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p12Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p12Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p12PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p12ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p12StatusEq" class="text-xs font-mono text-cyan-300" dir="ltr">yS = 10.00 m | xP = 40.00 m</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p12SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p12SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p12Slider" min="15" max="75" step="5" value="45" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p12MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p12Banner"></div>
            <div id="p12RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p12Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p12SubBar');
    const legend = hostEl.querySelector('#p12Legend');
    const playBtn = hostEl.querySelector('#p12PlayBtn');
    const resetBtn = hostEl.querySelector('#p12ResetBtn');
    const statusEq = hostEl.querySelector('#p12StatusEq');
    const slider = hostEl.querySelector('#p12Slider');
    const sliderLabel = hostEl.querySelector('#p12SliderLabel');
    const sliderVal = hostEl.querySelector('#p12SliderVal');
    const metricsGrid = hostEl.querySelector('#p12MetricsGrid');
    const banner = hostEl.querySelector('#p12Banner');
    const ruleBox = hostEl.querySelector('#p12RuleBox');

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

      if (state.mode === 'projectile') {
        const v0 = PROJ_PRESETS[state.projKey].v0;
        const rad = (state.alphaDeg * Math.PI) / 180;
        const tP = (2 * v0 * Math.sin(rad)) / 10;
        state.projT += dt * 1.1;
        if (state.projT > tP) state.projT = 0;
      } else if (state.mode === 'kepler-orbit') {
        const omegaVis = Math.max(0.35, 3.2 * Math.pow(6800 / (6400 + state.hKm), 0.7));
        state.orbAngle = (state.orbAngle + dt * omegaVis) % (Math.PI * 2);
      } else if (state.mode === 'lorentz-circle') {
        state.partPhase = (state.partPhase + dt * (state.bMt / 22)) % (Math.PI * 2);
      } else {
        state.bDefMt += dt * 6;
        if (state.bDefMt > 50) state.bDefMt = 10;
        slider.value = String(Math.round(state.bDefMt));
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p12-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'projectile') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">السرعة البدئية $v_0$ ($g = 10\\text{ m/s}^2$):</span>
          ${Object.entries(PROJ_PRESETS).map(([k, p]) => `
            <button type="button" data-p12-proj="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.projKey === k ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>المسار الشلجمي $y(x)$، إحداثيات الذروة $S$ ($v_y=0$ فقط)، والمدى الأفقي $x_P$</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$x_P$ max at $\\alpha = 45^\\circ$</span>
        `;
        sliderLabel.innerHTML = 'زاوية الإطلاق $\\alpha$ (درجة):';
        metricsGrid.innerHTML = [
          metricCard('زمن الوصول للقمة $t_S$:', 'p12Val_ts', '1.41 s', 'text-amber-300'),
          metricCard('ارتفاع الذروة $y_S$ (السهم):', 'p12Val_ys', '10.00 m', 'text-emerald-300'),
          metricCard('المدى الأفقي $x_P$:', 'p12Val_xp', '40.00 m', 'text-cyan-300'),
          metricCard('السرعة عند القمة $v_S$:', 'p12Val_vs', '14.14 m/s', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>🏹</span> <span>عند القمة $S$ تبقى السرعة الأفقية $v_S = v_0\\cos\\alpha \\neq 0$ والتسارع $\\vec{g}$ نحو الأسفل، ويبلغ المدى أقصاه عند $\\alpha = 45^\\circ$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>علاقتا الذروة والمدى ($y_0 = 0$):</b><br/>
          <bdi class="math-inline" dir="ltr">$y_S = \\frac{v_0^2\\sin^2\\alpha}{2g}$</bdi> و <bdi class="math-inline" dir="ltr">$x_P = \\frac{v_0^2\\sin(2\\alpha)}{g}$</bdi> (أما إذا أُطلقت من $y_0 \\gt 0$، فنحل $y(t) = 0$).
        `;
      } else if (state.mode === 'kepler-orbit') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">مدارات حول الأرض ($R_T = 6400\\text{ km}$):</span>
          ${Object.entries(ORB_PRESETS).map(([k, p]) => `
            <button type="button" data-p12-orb="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.orbKey === k ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>حركة دائرية منتظمة في أساس فريني ($\\vec{v} \\perp \\vec{F}_{T/S}$): السرعة المدارية والدور المداري</span>
          <span class="text-purple-300 font-semibold" dir="ltr">$\\frac{T^2}{r^3} = \\frac{4\\pi^2}{G M_T} = 9.85\\times 10^{-14}\\text{ s}^2/\\text{m}^3$</span>
        `;
        sliderLabel.innerHTML = 'الارتفاع عن سطح الأرض $h$ ($\\text{km}$):';
        metricsGrid.innerHTML = [
          metricCard('شعاع المدار $r = R_T + h$:', 'p12Val_rorb', '42200 km', 'text-amber-300'),
          metricCard('السرعة المدارية $v$:', 'p12Val_vorb', '3.08 km/s', 'text-cyan-300'),
          metricCard('الدور المداري $T$:', 'p12Val_torb', '23.9 h', 'text-emerald-300'),
          metricCard('شدة الثقالة $g(h)$:', 'p12Val_gh', '0.225 m/s^2', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🛰️</span> <span>كلما زاد الارتفاع $h$، <b>تتناقص</b> السرعة المدارية $v = R_T\\sqrt{\\frac{g_0}{R_T+h}}$ و<b>يزداد</b> الدور المداري $T$؛ وعند $h\\approx 35800\\text{ km}$ يصبح $T \\approx 24\\text{ h}$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>القانون الثالث لكيبلر ودلالة $g_0$:</b><br/>
          <bdi class="math-inline" dir="ltr">$\\frac{T^2}{r^3} = \\frac{4\\pi^2}{GM_T} = \\frac{4\\pi^2}{g_0 R_T^2}$</bdi> (نتذكر دائماً $r = R_T + h$).
        `;
      } else if (state.mode === 'lorentz-circle') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الدقيقة المشحونة ($v_0 = 2.0\\times 10^5\\text{ m/s}$, $\\vec{B} \\perp \\vec{v}_0$):</span>
          ${Object.entries(PART_PRESETS).map(([k, p]) => `
            <button type="button" data-p12-part="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.partKey === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>انحراف الدقيقة حسب إشارة الشحنة $q$: $\\vec{F} = q(\\vec{v} \\wedge \\vec{B})$ عمودية دوماً على $\\vec{v}$ ($v = v_0$)</span>
          <span class="text-amber-300 font-semibold" dir="ltr">$\\vec{B}\\;(\\odot)$ vers l'avant $\\mid a_T = 0$</span>
        `;
        sliderLabel.innerHTML = 'شدة المجال المغناطيسي $B$ ($\\text{mT}$):';
        metricsGrid.innerHTML = [
          metricCard('إشارة الشحنة والمنحى:', 'p12Val_qsign', '+e (نحو الأسفل)', 'text-rose-300'),
          metricCard('شعاع المسار الدائري $R$:', 'p12Val_rcirc', '6.96 cm', 'text-amber-300'),
          metricCard('الدور السيكلوتروني $T$:', 'p12Val_tcyc', '2.19 us', 'text-cyan-300'),
          metricCard('تغير منظم السرعة:', 'p12Val_vchg', '0 (v = v0 ثابت)', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>🧲</span> <span>قوة لورنتز تغير <b>اتجاه $\\vec{v}$ فقط</b> ولا تغيّر منظمها؛ لاحظ كيف تنعكس جهة الدوران فوراً عند اختيار شحنة سالبة ($q \\lt 0$)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>نتيجة أساس فريني ($\\vec{B} \\perp \\vec{v}_0$):</b><br/>
          <bdi class="math-inline" dir="ltr">$R = \\frac{m v_0}{|q| B}$</bdi> و <bdi class="math-inline" dir="ltr">$T = \\frac{2\\pi m}{|q| B}$</bdi> (الدور $T$ مستقل عن سرعة الدخول $v_0$!).
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">زوج النظائر المفروز ($\\ell = 4.0\\text{ cm}, L = 45.0\\text{ cm}$):</span>
          ${Object.entries(ISO_PRESETS).map(([k, p]) => `
            <button type="button" data-p12-iso="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.isoKey === k ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>حيز مجال ضيق $\\ell \\ll R$ وشاشة استقبال على بعد $L$: الانحراف $D_m \\propto \\frac{1}{m}$ يفصل النظائر</span>
          <span class="text-emerald-300 font-semibold" dir="ltr">$D_m = \\frac{\\ell\\cdot L}{R} = \\frac{|q|\\,B\\,\\ell\\,L}{m\\,v_0}$</span>
        `;
        sliderLabel.innerHTML = 'شدة المجال المغناطيسي $B$ ($\\text{mT}$):';
        metricsGrid.innerHTML = [
          metricCard('انحراف النظير الأخف $D_{m,1}$:', 'p12Val_dm1', '2.47 cm', 'text-cyan-300'),
          metricCard('انحراف النظير الأثقل $D_{m,2}$:', 'p12Val_dm2', '2.34 cm', 'text-amber-300'),
          metricCard('الفرق على الشاشة $\\Delta D_m$:', 'p12Val_ddm', '1.33 mm', 'text-emerald-300'),
          metricCard('نسبة الانحرافين $D_{m,1}/D_{m,2}$:', 'p12Val_rat', 'm2/m1 = 1.057', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🔭</span> <span>النظير <b>الأخف كتلة</b> ($m_1 \\lt m_2$) يمتلك قصوراً أصغر وشعاع انحناء أصغر ($R_1 \\lt R_2$)، فينحرف <b>أكبر</b> ($D_{m,1} \\gt D_{m,2}$)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>صيغة الانحراف بالزوايا الصغيرة ($\\ell \\ll R$):</b><br/>
          <bdi class="math-inline" dir="ltr">$D_m \\approx \\frac{\\ell \\cdot L}{R} = \\frac{|q|\\,B\\,\\ell\\,L}{m\\,v_0}$</bdi>.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'projectile') {
        const g = 10;
        const v0 = PROJ_PRESETS[state.projKey].v0;
        const rad = (state.alphaDeg * Math.PI) / 180;
        const vx0 = v0 * Math.cos(rad);
        const vy0 = v0 * Math.sin(rad);
        const tS = vy0 / g;
        const xS = vx0 * tS;
        const yS = (vy0 * vy0) / (2 * g);
        const tP = 2 * tS;
        const xP = 2 * xS;
        const t = Math.min(state.projT, tP);

        const plane = c.createPlane(W, H, { originX: 66, originY: 325, scaleX: 550 / 62, scaleY: 265 / 30 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 62, xStep: 10, yMin: 0, yMax: 30, yStep: 5 });
        c.drawLine(ctx, plane, 0, 0, 63, 0, { color: '#64748b', lineWidth: 1.5 });
        c.drawLine(ctx, plane, 0, 0, 0, 31, { color: '#64748b', lineWidth: 1.5 });

        c.plotCurve(ctx, plane, (x) => (-g / (2 * vx0 * vx0)) * x * x + Math.tan(rad) * x, 0, xP, { color: '#34d399', lineWidth: 2.8, step: 0.4 });
        c.drawPoint(ctx, plane, xS, yS, { fill: '#fbbf24', radius: 4.5, stroke: '#ffffff' });
        c.drawLabel(ctx, `$S(${xS.toFixed(1)},\\; ${yS.toFixed(1)})$`, plane.toPxX(xS), plane.toPxY(yS) - 12, { color: '#fde68a', font: 'bold 10px monospace', align: 'center' });
        c.drawPoint(ctx, plane, xP, 0, { fill: '#fb7185', radius: 4.5, stroke: '#ffffff' });
        c.drawLabel(ctx, `$x_P = ${xP.toFixed(1)}\\text{ m}$`, Math.min(plane.toPxX(xP), W - 55), plane.toPxY(0) + 18, { color: '#fda4af', font: 'bold 10px monospace', align: 'center' });

        // Moving projectile with vx & vy vectors
        const xt = vx0 * t;
        const yt = Math.max(0, -0.5 * g * t * t + vy0 * t);
        const px = plane.toPxX(xt);
        const py = plane.toPxY(yt);
        const vyt = vy0 - g * t;

        ctx.beginPath();
        ctx.arc(px, py, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#22d3ee';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Constant horizontal vx (cyan), vertical vy (amber), gravity g (rose)
        drawArrow2d(ctx, px, py, px + vx0 * 2.2, py, '#22d3ee', 2.2);
        drawArrow2d(ctx, px, py, px, py - vyt * 2.2, '#fbbf24', 2.0);
        drawArrow2d(ctx, px, py, px, py + 28, '#f43f5e', 2.0);
        c.drawLabel(ctx, '$\\vec{v}_x$', px + vx0 * 2.2 + 4, py + 4, { color: '#67e8f9', font: 'bold 9.5px monospace' });

        api.renderTex(sliderVal, `\\alpha = ${state.alphaDeg}^\\circ`);
        api.renderTex(statusEq, `y_S = ${yS.toFixed(2)}\\text{ m} \\;\\mid\\; x_P = ${xP.toFixed(2)}\\text{ m} \\;\\mid\\; v_S = ${vx0.toFixed(2)}\\text{ m/s}`);
        api.renderTex(hostEl.querySelector('#p12Val_ts'), `${tS.toFixed(2)}\\text{ s}`);
        api.renderTex(hostEl.querySelector('#p12Val_ys'), `${yS.toFixed(2)}\\text{ m}`);
        api.renderTex(hostEl.querySelector('#p12Val_xp'), `${xP.toFixed(2)}\\text{ m}`);
        api.renderTex(hostEl.querySelector('#p12Val_vs'), `${vx0.toFixed(2)}\\text{ m/s}`);
      } else if (state.mode === 'kepler-orbit') {
        const RT = 6400e3;
        const hM = state.hKm * 1e3;
        const rM = RT + hM;
        const g0 = 9.80;
        const vOrb = RT * Math.sqrt(g0 / rM);
        const TOrb = (2 * Math.PI * rM) / vOrb;
        const gh = g0 * Math.pow(RT / rM, 2);

        // Orbit diagram centered in left/middle of canvas
        const cx = 340;
        const cy = 195;
        const rOrbPx = 56 + ((state.hKm - 400) / (42000 - 400)) * 105;

        ctx.beginPath();
        ctx.arc(cx, cy, rOrbPx, 0, Math.PI * 2);
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Earth sphere
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.25)';
        ctx.fill();
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.stroke();
        c.drawLabel(ctx, 'Terre', cx, cy + 4, { color: '#67e8f9', font: 'bold 10.5px monospace', align: 'center' });

        // Satellite position on circle
        const ang = state.orbAngle;
        const sx = cx + rOrbPx * Math.cos(ang);
        const sy = cy - rOrbPx * Math.sin(ang);

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sx, sy, 7, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Tangent speed v (counterclockwise: dx = -sin, dy = -cos)
        const vScale = Math.min(72, 24 + (vOrb / 8000) * 52);
        const tx = -Math.sin(ang);
        const ty = -Math.cos(ang);
        drawArrow2d(ctx, sx, sy, sx + tx * vScale, sy + ty * vScale, '#22d3ee', 2.4);
        c.drawLabel(ctx, '$\\vec{v} \\parallel \\vec{u}$', sx + tx * (vScale + 12), sy + ty * (vScale + 12), { color: '#67e8f9', font: 'bold 10px monospace', align: 'center' });

        // Centripetal gravitational force along -r_hat
        const rx = -Math.cos(ang);
        const ry = Math.sin(ang);
        drawArrow2d(ctx, sx, sy, sx + rx * 42, sy + ry * 42, '#fb7185', 2.4);
        c.drawLabel(ctx, '$\\vec{F} \\parallel \\vec{n}$', sx + rx * 48, sy + ry * 48 + 4, { color: '#fda4af', font: 'bold 10px monospace', align: 'center' });

        // Top-left & bottom labels
        c.drawLabel(ctx, ORB_PRESETS[state.orbKey].tag, 26, 32, { color: '#e9d5ff', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `$T = ${(TOrb / 3600).toFixed(2)}\\text{ h}\\; (${Math.round(TOrb / 60)}\\text{ min})$`, 26, 366, { color: '#6ee7b7', font: 'bold 11px monospace' });

        api.renderTex(sliderVal, `h = ${Math.round(state.hKm)}\\text{ km}`);
        api.renderTex(statusEq, `r = ${Math.round(rM / 1e3)}\\text{ km} \\;\\mid\\; v = ${(vOrb / 1e3).toFixed(2)}\\text{ km/s} \\;\\mid\\; T = ${(TOrb / 3600).toFixed(2)}\\text{ h}`);
        api.renderTex(hostEl.querySelector('#p12Val_rorb'), `${Math.round(rM / 1e3)}\\text{ km}`);
        api.renderTex(hostEl.querySelector('#p12Val_vorb'), `${(vOrb / 1e3).toFixed(3)}\\text{ km/s}`);
        api.renderTex(hostEl.querySelector('#p12Val_torb'), `${(TOrb / 3600).toFixed(2)}\\text{ h}`);
        api.renderTex(hostEl.querySelector('#p12Val_gh'), `${gh.toFixed(3)}\\text{ m/s}^2`);
      } else if (state.mode === 'lorentz-circle') {
        const pt = PART_PRESETS[state.partKey];
        const eCharge = 1.60e-19;
        const mp = 1.67e-27;
        const mKg = pt.massU * mp;
        const v0 = 2.0e5;
        const B = state.bMt * 1e-3;
        const R = (mKg * v0) / (eCharge * B); // e.g. ~ 0.0696 m = 6.96 cm
        const T = (2 * Math.PI * mKg) / (eCharge * B);

        // Background Magnetic Field grid B out of page (.)
        ctx.strokeStyle = '#334155';
        ctx.fillStyle = 'rgba(245, 158, 11, 0.06)';
        ctx.beginPath();
        ctx.roundRect(120, 34, 520, 322, 14);
        ctx.fill();
        ctx.stroke();
        c.drawLabel(ctx, `Champ $\\vec{B}$ uniforme ($\\odot$) : $B = ${state.bMt}\\text{ mT}$`, 140, 24, { color: '#fde68a', font: 'bold 11px monospace' });

        for (let gx = 165; gx <= 610; gx += 65) {
          for (let gy = 65; gy <= 325; gy += 65) {
            ctx.beginPath();
            ctx.arc(gx, gy, 8, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.25)';
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(gx, gy, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
            ctx.fill();
          }
        }

        // Visual circle radius scaled proportionally to real R (capped nicely in px)
        const rPx = Math.min(130, Math.max(36, R * 1050));
        const ox = 150;
        const oy = 195;
        // Center C: for B out (+z) and v0 right (+x), v^B = -y (down on physical oy? wait visual y DOWN -> +q bends DOWNWARD if y_screen points down; wait: physics up=+y, screen -y. With B out (+z) & v0 right (+x): (+x)^(+z)=-y_phys -> DOWN on screen if q>0; UP on screen if q<0!)
        const cyC = oy + pt.qSign * rPx;

        // Entry velocity arrow
        drawArrow2d(ctx, 42, oy, ox - 8, oy, '#22d3ee', 2.6);
        c.drawLabel(ctx, '$\\vec{v}_0$', 64, oy - 12, { color: '#67e8f9', font: 'bold 11px monospace' });

        // Circular arc inside B
        ctx.beginPath();
        ctx.arc(ox, cyC, rPx, 0, Math.PI * 2);
        ctx.strokeStyle = pt.qSign > 0 ? '#34d399' : '#f43f5e';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([5, 3]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        ctx.arc(ox, cyC, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
        c.drawLabel(ctx, `$C\\;(R = ${(R * 100).toFixed(2)}\\text{ cm})$`, ox + 8, cyC + 4, { color: '#fde68a', font: 'bold 10px monospace' });

        // Particle angular position from entry point O:
        // If q > 0 (cyC = oy + rPx), entry O is at angle -pi/2 relative to C, sweeping clockwise (+phase) on screen!
        // If q < 0 (cyC = oy - rPx), entry O is at angle +pi/2 relative to C, sweeping counterclockwise (-phase) on screen!
        const th = pt.qSign > 0 ? -Math.PI / 2 + state.partPhase : Math.PI / 2 - state.partPhase;
        const px = ox + rPx * Math.cos(th);
        const py = cyC + rPx * Math.sin(th);

        ctx.beginPath();
        ctx.arc(px, py, 8, 0, Math.PI * 2);
        ctx.fillStyle = pt.qSign > 0 ? '#22d3ee' : '#fb7185';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Velocity tangent & centripetal Lorentz force F
        const vxU = pt.qSign > 0 ? -Math.sin(th) : Math.sin(th);
        const vyU = pt.qSign > 0 ? Math.cos(th) : -Math.cos(th);
        drawArrow2d(ctx, px, py, px + vxU * 48, py + vyU * 48, '#22d3ee', 2.4);
        drawArrow2d(ctx, px, py, px + (ox - px) * (42 / rPx), py + (cyC - py) * (42 / rPx), '#fb7185', 2.4);
        c.drawLabel(ctx, '$\\vec{v}$', px + vxU * 54, py + vyU * 54, { color: '#67e8f9', font: 'bold 10px monospace' });
        c.drawLabel(ctx, '$\\vec{F}$', px + (ox - px) * (48 / rPx), py + (cyC - py) * (48 / rPx), { color: '#fda4af', font: 'bold 10px monospace' });

        api.renderTex(sliderVal, `B = ${state.bMt}\\text{ mT}`);
        api.renderTex(statusEq, `R = ${(R * 100).toFixed(2)}\\text{ cm} \\;\\mid\\; T = ${(T * 1e6).toFixed(2)}\\;\\mu\\text{s} \\;\\mid\\; q = ${pt.qSign > 0 ? '+e' : '-e'}`);
        api.setMathHtml(hostEl.querySelector('#p12Val_qsign'), pt.qSign > 0 ? '$+e$ (انحراف نحو الأسفل)' : '$-e$ (انعكاس نحو الأعلى)');
        api.renderTex(hostEl.querySelector('#p12Val_rcirc'), `${(R * 100).toFixed(2)}\\text{ cm}`);
        api.renderTex(hostEl.querySelector('#p12Val_tcyc'), `${(T * 1e6).toFixed(2)}\\;\\mu\\text{s}`);
        api.setMathHtml(hostEl.querySelector('#p12Val_vchg'), '$0$ ($v = v_0$ ثابتة)');
      } else {
        const iso = ISO_PRESETS[state.isoKey];
        const uKg = 1.66e-27;
        const eC = 1.60e-19;
        const v0 = 3.0e5;
        const ell = 0.04; // 4.0 cm
        const L = 0.45; // 45.0 cm
        const B = state.bDefMt * 1e-3;

        const R1 = (iso.m1 * uKg * v0) / (eC * B);
        const R2 = (iso.m2 * uKg * v0) / (eC * B);
        const Dm1 = (ell * L) / R1;
        const Dm2 = (ell * L) / R2;

        // Horizontal optical axis O - O'
        const oy = 278;
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(32, oy);
        ctx.lineTo(618, oy);
        ctx.stroke();
        ctx.setLineDash([]);

        // Magnetic zone box ell (x: 110..210)
        ctx.fillStyle = 'rgba(245, 158, 11, 0.09)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.4;
        ctx.fillRect(110, 62, 100, 260);
        ctx.strokeRect(110, 62, 100, 260);
        c.drawLabel(ctx, `Zone $\\vec{B}$ ($\\ell = 4\\text{ cm},\\; B = ${Math.round(state.bDefMt)}\\text{ mT}$)`, 110, 50, { color: '#fde68a', font: 'bold 10.5px monospace' });

        // Screen at x=608
        const scrX = 608;
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(scrX, 42);
        ctx.lineTo(scrX, 340);
        ctx.stroke();
        c.drawLabel(ctx, "$O'$", scrX + 8, oy + 4, { color: '#cbd5e1', font: 'bold 10.5px monospace' });

        // Entry beam
        drawArrow2d(ctx, 42, oy, 106, oy, '#22d3ee', 2.4);
        c.drawLabel(ctx, '$O$', 96, oy + 18, { color: '#cbd5e1', font: 'bold 10.5px monospace' });

        // Visual deflection scaled cleanly so pixel impacts stay within [62 .. 270]
        const pxPerCm = 34;
        const iy1 = Math.max(58, oy - Dm1 * 100 * pxPerCm);
        const iy2 = Math.max(58, oy - Dm2 * 100 * pxPerCm);
        const exitY1 = oy - (oy - iy1) * 0.14;
        const exitY2 = oy - (oy - iy2) * 0.14;

        // Light isotope curve + tangent ray
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(110, oy);
        ctx.quadraticCurveTo(160, oy, 210, exitY1);
        ctx.lineTo(scrX, iy1);
        ctx.stroke();

        // Heavy isotope curve + tangent ray
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(110, oy);
        ctx.quadraticCurveTo(160, oy, 210, exitY2);
        ctx.lineTo(scrX, iy2);
        ctx.stroke();

        // Impact spots I1, I2
        ctx.beginPath();
        ctx.arc(scrX, iy1, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#22d3ee';
        ctx.fill();
        c.drawLabel(ctx, `$ ${iso.n1Tex} : ${(Dm1 * 100).toFixed(2)}\\text{ cm}$`, scrX - 8, iy1 - 8, { color: '#67e8f9', font: 'bold 10px monospace', align: 'right' });

        ctx.beginPath();
        ctx.arc(scrX, iy2, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#fbbf24';
        ctx.fill();
        c.drawLabel(ctx, `$ ${iso.n2Tex} : ${(Dm2 * 100).toFixed(2)}\\text{ cm}$`, scrX - 8, iy2 + 16, { color: '#fde68a', font: 'bold 10px monospace', align: 'right' });

        c.drawLabel(ctx, '$L = 45\\text{ cm}$', 409, 316, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'center' });

        api.renderTex(sliderVal, `B = ${Math.round(state.bDefMt)}\\text{ mT}`);
        api.renderTex(statusEq, `D_{m,1} = ${(Dm1 * 100).toFixed(2)}\\text{ cm} \\;\\mid\\; D_{m,2} = ${(Dm2 * 100).toFixed(2)}\\text{ cm}`);
        api.renderTex(hostEl.querySelector('#p12Val_dm1'), `${(Dm1 * 100).toFixed(2)}\\text{ cm}`);
        api.renderTex(hostEl.querySelector('#p12Val_dm2'), `${(Dm2 * 100).toFixed(2)}\\text{ cm}`);
        api.renderTex(hostEl.querySelector('#p12Val_ddm'), `${Math.abs((Dm1 - Dm2) * 1000).toFixed(2)}\\text{ mm}`);
        api.renderTex(hostEl.querySelector('#p12Val_rat'), `\\frac{m_2}{m_1} = ${(iso.m2 / iso.m1).toFixed(3)}`);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'projectile') {
        slider.min = 15; slider.max = 75; slider.step = 5; slider.value = String(state.alphaDeg);
      } else if (modeId === 'kepler-orbit') {
        slider.min = 400; slider.max = 42000; slider.step = 400; slider.value = String(Math.round(state.hKm));
      } else if (modeId === 'lorentz-circle') {
        slider.min = 10; slider.max = 60; slider.step = 5; slider.value = String(state.bMt);
      } else {
        slider.min = 10; slider.max = 50; slider.step = 5; slider.value = String(Math.round(state.bDefMt));
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p12-mode]');
      if (mBtn) return setMode(mBtn.dataset.p12Mode);

      const pBtn = e.target.closest('[data-p12-proj]');
      if (pBtn) {
        state.projKey = pBtn.dataset.p12Proj;
        state.projT = 0.7;
        syncChrome();
        return drawFrame();
      }

      const oBtn = e.target.closest('[data-p12-orb]');
      if (oBtn) {
        state.orbKey = oBtn.dataset.p12Orb;
        state.hKm = ORB_PRESETS[state.orbKey].hKm;
        slider.value = String(state.hKm);
        syncChrome();
        return drawFrame();
      }

      const ptBtn = e.target.closest('[data-p12-part]');
      if (ptBtn) {
        state.partKey = ptBtn.dataset.p12Part;
        syncChrome();
        return drawFrame();
      }

      const iBtn = e.target.closest('[data-p12-iso]');
      if (iBtn) {
        state.isoKey = iBtn.dataset.p12Iso;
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
      state.projKey = 'vmid';
      state.alphaDeg = 45;
      state.projT = 1.41;
      state.orbKey = 'geo';
      state.hKm = 35800;
      state.partKey = 'prot';
      state.bMt = 30;
      state.isoKey = 'cl';
      state.bDefMt = 25;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'projectile') state.alphaDeg = Math.round(v);
      else if (state.mode === 'kepler-orbit') state.hKm = v;
      else if (state.mode === 'lorentz-circle') state.bMt = Math.round(v);
      else state.bDefMt = v;
      drawFrame();
    });

    hostEl._p12SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('projectile');
  }

  global.EulerAcademy.registerSimulator('phys-12', { mount });
})(window);
