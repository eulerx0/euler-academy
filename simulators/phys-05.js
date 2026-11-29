/**
 * Euler Academy — Interactive 4-Mode Nuclear Mass-Energy Laboratory for Physics Lesson 05
 * (1. Aston Curve -El/A vs A & Stability Comparison, 2. Nuclear Energy Diagram & 3 Balance Methods,
 *  3. Microscopic Fission & Fusion Animator, 4. Reactor Yield, Electrical Power P_elec & Fuel Mass Consumed)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'aston', label: '1. منحنى أستون واستقرار النوى ($\\xi$)', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'diagram', label: '2. مخطط الطاقة والحصيلة $\\Delta E$', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'fission-fusion', label: '3. محاكي الانشطار والاندماج', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'reactor', label: '4. مختبر المفاعل والمردود $\\eta$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  // Realistic Aston curve smooth envelope y(A) = -xi(A) (MeV/nucleon) for visual interactive probing
  function astonNegXi(A) {
    if (A <= 2) return -1.11;
    if (A <= 10) {
      // Rapid climb down from D (1.11) through He-4 (7.07) to valley entrance
      return -(1.11 + 6.45 * (1 - Math.exp(-0.42 * (A - 2))));
    }
    const peakFe = 8.79;
    if (A <= 56) {
      return -(peakFe - 1.35 * Math.pow((56 - A) / 46, 1.8));
    }
    return -(peakFe - 1.25 * Math.pow((A - 56) / 184, 1.35));
  }

  const NUCLEI_PRESETS = [
    { id: 'h2', btnText: '$ {}_{1}^{2}\\text{H}$ (انصهار)', A: 2, Z: 1, xi: 1.11, nameFr: 'H-2 (Deuterium)', col: '#22d3ee' },
    { id: 'he4', btnText: '$ {}_{2}^{4}\\text{He}$', A: 4, Z: 2, xi: 7.07, nameFr: 'He-4', col: '#a855f7' },
    { id: 'c12', btnText: '$ {}_{6}^{12}\\text{C}$', A: 12, Z: 6, xi: 7.68, nameFr: 'C-12', col: '#38bdf8' },
    { id: 'fe56', btnText: '$ {}_{26}^{56}\\text{Fe}$ (الأكثر استقراراً)', A: 56, Z: 26, xi: 8.79, nameFr: 'Fe-56 (Max)', col: '#34d399' },
    { id: 'i127', btnText: '$ {}_{53}^{127}\\text{I}$', A: 127, Z: 53, xi: 8.45, nameFr: 'I-127', col: '#6ee7b7' },
    { id: 'u235', btnText: '$ {}_{92}^{235}\\text{U}$ (انشطار)', A: 235, Z: 92, xi: 7.59, nameFr: 'U-235', col: '#fbbf24' }
  ];

  const RX_PRESETS = [
    {
      id: 'fusion',
      btnText: 'اندماج D-T ($-17.6\\text{ MeV}$)',
      eqFr: 'H-2 + H-3 -> He-4 + n',
      elReact: 10.70,
      elProd: 28.30,
      scaleMax: 32,
      nucleonsFr: '2 p + 3 n',
      formulaHtml: '$\\Delta E = (2.22 + 8.48) - 28.30 = -17.60\\text{ MeV}$'
    },
    {
      id: 'fission',
      btnText: 'انشطار $ {}^{235}\\text{U}$ ($-179.2\\text{ MeV}$)',
      eqFr: 'U-235 + n -> Sr-94 + Xe-139 + 3n',
      elReact: 1783.6,
      elProd: 1962.8,
      scaleMax: 2150,
      nucleonsFr: '92 p + 144 n',
      formulaHtml: '$\\Delta E = 1783.6 - 1962.8 = -179.2\\text{ MeV}$'
    },
    {
      id: 'alpha',
      btnText: 'تفتت $\\alpha$ ($ {}^{210}\\text{Po}$, $-5.40\\text{ MeV}$)',
      eqFr: 'Po-210 -> Pb-206 + He-4',
      elReact: 1644.9,
      elProd: 1650.3,
      scaleMax: 1750,
      nucleonsFr: '84 p + 126 n',
      formulaHtml: '$\\Delta E = 1644.9 - (1622.0 + 28.3) = -5.40\\text{ MeV}$'
    }
  ];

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
      mode: 'aston',
      nucA: 56,
      rxId: 'fusion',
      diagStep: 100, // 0..100 %
      rxKind: 'fission', // 'fission' vs 'fusion'
      rxProg: 45, // 0..100 %
      fuelType: 'u235', // 'u235' vs 'dt'
      powerMW: 900,
      eta: 0.36,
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
                مختبر الطاقة النووية التفاعلي • الفيزياء الدرس 05
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur d’Aston, Bilan d’Énergie & Réacteur (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي منحنى أستون، مخطط الطاقة النووية $\\Delta E$، الانشطار والاندماج، ومردود المفاعل $\\eta$
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p5-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p5SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p5Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p5Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p5PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p5ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p5StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">Fe-56 : xi = 8.79 MeV/nucleon</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p5SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p5SliderVal" class="font-mono text-amber-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p5Slider" min="2" max="240" step="1" value="56" class="w-full accent-amber-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p5MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p5Banner"></div>
            <div id="p5RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p5Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p5SubBar');
    const legend = hostEl.querySelector('#p5Legend');
    const playBtn = hostEl.querySelector('#p5PlayBtn');
    const resetBtn = hostEl.querySelector('#p5ResetBtn');
    const statusEq = hostEl.querySelector('#p5StatusEq');
    const slider = hostEl.querySelector('#p5Slider');
    const sliderLabel = hostEl.querySelector('#p5SliderLabel');
    const sliderVal = hostEl.querySelector('#p5SliderVal');
    const metricsGrid = hostEl.querySelector('#p5MetricsGrid');
    const banner = hostEl.querySelector('#p5Banner');
    const ruleBox = hostEl.querySelector('#p5RuleBox');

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

      if (state.mode === 'aston') {
        state.nucA += dt * 42;
        if (state.nucA > 240) state.nucA = 2;
        slider.value = Math.round(state.nucA);
      } else if (state.mode === 'diagram') {
        state.diagStep += dt * 38;
        if (state.diagStep > 100) state.diagStep = 0;
        slider.value = Math.round(state.diagStep);
      } else if (state.mode === 'fission-fusion') {
        state.rxProg += dt * 45;
        if (state.rxProg > 100) state.rxProg = 0;
        slider.value = Math.round(state.rxProg);
      } else {
        state.powerMW += dt * 240;
        if (state.powerMW > 1500) state.powerMW = 300;
        slider.value = Math.round(state.powerMW);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p5-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'aston') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوى مرجعية:</span>
          ${NUCLEI_PRESETS.map((n) => `
            <button type="button" data-p5-nuc="${n.A}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${Math.round(state.nucA) === n.A ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${n.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>منحنى أستون: كلما انخفض الموضع زاد $\\xi = \\frac{E_\\ell}{A}$ وازداد الاستقرار</span>
          <span class="font-mono text-emerald-300" dir="ltr">Stabilite max : 40 <= A <= 190</span>
        `;
        sliderLabel.innerHTML = 'عدد النويات $A$:';
        metricsGrid.innerHTML = [
          metricCard('عدد النويات $A$:', 'p5Val_A', '56', 'text-amber-300'),
          metricCard('طاقة الربط / نويدة $\\xi$:', 'p5Val_xi', '8.79 MeV/n', 'text-emerald-300'),
          metricCard('طاقة الربط الكلية $E_\\ell$:', 'p5Val_El', '492.2 MeV', 'text-cyan-300'),
          metricCard('التصنيف على المنحنى:', 'p5Val_zone', 'منطقة الاستقرار', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>📉</span> <span>حذارِ من فخ محور الأراتيب السالب ($-\\frac{E_\\ell}{A}$)! النوى الأكثر استقراراً تقع في <b>القعر السفلي</b> قرب الحديد $ {}_{26}^{56}\\text{Fe}$ وليس في القمة!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>التفسير الطاقي لمنحنى أستون (2BAC PC):</b><br/>
          تنزل النوى الخفيفة ($A \\lt 40$) نحو القعر بـ<b>الاندماج</b>، وتنزل النوى الثقيلة ($A \\gt 190$) بـ<b>الانشطار</b> لأن ازدياد $\\xi$ يحرر طاقة!
        `;
      } else if (state.mode === 'diagram') {
        const rx = RX_PRESETS.find((x) => x.id === state.rxId) || RX_PRESETS[0];
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">التحول النووي:</span>
          ${RX_PRESETS.map((r) => `
            <button type="button" data-p5-rx="${r.id}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${r.id === state.rxId ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${r.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>تفكيك المتفاعلات (+$\\sum E_\\ell(\\text{réact})$) ثم تركيب النواتج (-$\\sum E_\\ell(\\text{prod})$)</span>
          <span class="font-mono text-emerald-300" dir="ltr">${rx.eqFr}</span>
        `;
        sliderLabel.innerHTML = 'تقدم القراءة التفاعلية على مخطط الطاقة ($\%$):';
        metricsGrid.innerHTML = [
          metricCard('تفكيك المتفاعلات $+\\sum E_\\ell$:', 'p5Val_dE1', '+10.7 MeV', 'text-amber-300'),
          metricCard('تركيب النواتج $-\\sum E_\\ell$:', 'p5Val_dE2', '-28.3 MeV', 'text-emerald-300'),
          metricCard('الحصيلة $\\Delta E$:', 'p5Val_dEnet', '-17.6 MeV', 'text-rose-300'),
          metricCard('الطاقة المحررة $E_{\\text{lib}}$:', 'p5Val_Elib', '17.6 MeV', 'text-cyan-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🔋</span> <span>${rx.formulaHtml}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>قاعدة الأمان الذهبية في الوطني:</b><br/>
          في الكتل: $\\sum m_{\\text{prod}} - \\sum m_{\\text{réact}}$؛ أما في طاقات الربط فالعكس: <b>$\\sum E_\\ell(\\text{réact}) - \\sum E_\\ell(\\text{prod})$</b> مع $E_\\ell(n) = 0$!
        `;
      } else if (state.mode === 'fission-fusion') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع التحول النووي المحرّض:</span>
          <button type="button" data-p5-type="fission" class="px-3 py-1.5 rounded-xl text-xs font-bold ${state.rxKind === 'fission' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">⚛️ الانشطار النووي ($ {}^{235}\\text{U} + n$)</button>
          <button type="button" data-p5-type="fusion" class="px-3 py-1.5 rounded-xl text-xs font-bold ${state.rxKind === 'fusion' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">☀️ الاندماج النووي ($ {}^{2}\\text{H} + {}^{3}\\text{H}$)</button>
        `;
        legend.innerHTML = `
          <span>التجسيد المجهري للتفاعل وانحفاظ قانونَي صودي $(A, Z)$</span>
          <span class="font-mono text-cyan-300" dir="ltr">${state.rxKind === 'fission' ? 'U-235 + n -> Sr-94 + Xe-139 + 3n' : 'H-2 + H-3 -> He-4 + n'}</span>
        `;
        sliderLabel.innerHTML = 'الطور الزمني للتفاعل ($\%$):';
        metricsGrid.innerHTML = [
          metricCard('انحفاظ النويات $\\sum A$:', 'p5Val_sumA', '236 = 236', 'text-emerald-300'),
          metricCard('انحفاظ الشحنة $\\sum Z$:', 'p5Val_sumZ', '92 = 92', 'text-cyan-300'),
          metricCard('الطاقة لتفاعل واحد:', 'p5Val_1rx', '179.2 MeV', 'text-amber-300'),
          metricCard('الطاقة لكل $1\\text{ kg}$ وقود:', 'p5Val_1kg', '7.35e13 J', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>💥</span> <span>${state.rxKind === 'fission' ? 'قذف الأورانيوم بنوترون بطيء يولّد $3$ نوترونات جديدة تغذي التفاعل المتسلسل داخل المفاعل!' : 'يتفوق الاندماج على الانشطار بنحو $4.6$ مرات طاقياً لكل كيلوغرام من الوقود دون نفايات ثقيلة طويلة العمر!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المقارنة الرسمية (انشطار مقابل اندماج):</b><br/>
          الانشطار سهل التحكم لكنه يخلّف نفايات مشعة؛ الاندماج طاقته الكتلية أضخم وأنقى لكنه يتطلب حرارة ملايين الكلفن لتجاوز التنافر الكولومي.
        `;
      } else {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع المفاعل والمردود:</span>
          <button type="button" data-p5-fuel="u235" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.fuelType === 'u235' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">وقود $ {}^{235}\\text{U}$ ($179.2\\text{ MeV}$)</button>
          <button type="button" data-p5-fuel="dt" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.fuelType === 'dt' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">خليط D-T ($17.6\\text{ MeV}$)</button>
          <button type="button" data-p5-eta="toggle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 border border-amber-500/40 text-amber-300 hover:bg-slate-800 transition">المردود $\\eta = ${(state.eta * 100).toFixed(0)}\\%$</button>
        `;
        legend.innerHTML = `
          <span>حساب الاستهلاك اليومي للوقود ($\\Delta t = 24\\text{ h}$) انطلاقاً من $P_{\\text{élec}}$ و $\\eta$</span>
          <span class="font-mono text-purple-300" dir="ltr">m = (P_elec * dt * M) / (eta * N_A * E_lib)</span>
        `;
        sliderLabel.innerHTML = 'القدرة الكهربائية للمحطة $P_{\\text{élec}}$ ($\\text{MW}$):';
        metricsGrid.innerHTML = [
          metricCard('الطاقة الكهربائية/اليوم:', 'p5Val_Eel', '7.78e13 J', 'text-cyan-300'),
          metricCard('الطاقة النووية اللازمة:', 'p5Val_Etot', '2.16e14 J', 'text-emerald-300'),
          metricCard('عدد التفاعلات/اليوم $N$:', 'p5Val_Nday', '7.53e24', 'text-amber-300'),
          metricCard('كتلة الوقود/اليوم $m$:', 'p5Val_mass', '2.94 kg', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🏭</span> <span>تعمل محطة $900\\text{ MW}$ طوال يوم كامل ببضع كيلوغرامات فقط من الأورانيوم، مقابل آلاف الأطنان من الفحم أو البترول!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>فخ الوحدات الإلزامي (2BAC PC):</b><br/>
          حوّل $P_{\\text{élec}}$ من $\\text{MW}$ إلى $\\text{W}$ ($\\times 10^6$) و $\\Delta t$ إلى $\\text{s}$، ثم حوّل $E_{\\text{lib}}$ من $\\text{MeV}$ إلى $\\text{J}$ ($\\times 1.6\\times 10^{-13}$) لتحصل على الكتلة بالغرام ثم بالـ $\\text{kg}$!
        `;
      }

      api.renderMath(subBar);
      api.renderMath(legend);
      api.renderMath(sliderLabel);
      api.renderMath(metricsGrid);
      api.renderMath(banner);
      api.renderMath(ruleBox);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);

      if (state.mode === 'aston') {
        const A = Math.round(state.nucA);
        const yNeg = astonNegXi(A);
        const xi = Math.abs(yNeg);
        const El = xi * A;

        sliderVal.textContent = `A = ${A}`;
        statusEq.textContent = `A = ${A}  |  xi = ${xi.toFixed(2)} MeV/nucl  |  -El/A = ${yNeg.toFixed(2)}`;

        const plane = c.createPlane(W, H, { originX: 68, originY: 44, scaleX: 2.35, scaleY: 32 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 250, xStep: 50, yMin: -10, yMax: 0.5, yStep: 2 });
        c.drawAxes(ctx, plane);

        // Stability Valley box 40 <= A <= 190
        ctx.save();
        ctx.fillStyle = 'rgba(52,211,153,0.10)';
        const x40 = plane.toPxX(40);
        const x190 = plane.toPxX(190);
        ctx.fillRect(x40, plane.toPxY(-6.5), x190 - x40, plane.toPxY(-9.4) - plane.toPxY(-6.5));
        ctx.strokeStyle = 'rgba(52,211,153,0.45)';
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(x40, plane.toPxY(-6.5), x190 - x40, plane.toPxY(-9.4) - plane.toPxY(-6.5));
        ctx.restore();

        c.plotCurve(ctx, plane, (x) => astonNegXi(x), 2, 240, { color: '#cbd5e1', lineWidth: 2.8 });
        c.drawPoint(ctx, plane, 56, astonNegXi(56), { fill: '#34d399', radius: 4.5 });
        c.drawLabel(ctx, 'Fe-56', plane.toPxX(56) - 14, plane.toPxY(-8.79) + 18, { color: '#6ee7b7', font: 'bold 10px monospace' });
        c.drawLabel(ctx, 'FUSION (A<40)', plane.toPxX(6), plane.toPxY(-2.4), { color: '#67e8f9', font: 'bold 10px monospace' });
        c.drawLabel(ctx, 'FISSION (A>190)', plane.toPxX(182), plane.toPxY(-5.6), { color: '#fde68a', font: 'bold 10px monospace' });
        c.drawLabel(ctx, '-El/A (MeV/n)', 10, H - 16, { color: '#94a3b8', font: 'bold 10px monospace' });

        // Active Cursor
        const dotCol = A < 40 ? '#22d3ee' : A > 190 ? '#fbbf24' : '#34d399';
        c.drawProjections(ctx, plane, A, yNeg, { color: 'rgba(251,191,36,0.45)', dash: [3, 3] });
        c.drawPoint(ctx, plane, A, yNeg, { fill: dotCol, radius: 6.5 });

        hostEl.querySelector('#p5Val_A').textContent = `${A}`;
        hostEl.querySelector('#p5Val_xi').textContent = `${xi.toFixed(2)} MeV/n`;
        hostEl.querySelector('#p5Val_El').textContent = `${El.toFixed(1)} MeV`;
        hostEl.querySelector('#p5Val_zone').textContent = A < 40 ? 'خفيفة (اندماج)' : A > 190 ? 'ثقيلة (انشطار)' : 'نواة مستقرة';
      } else if (state.mode === 'diagram') {
        const rx = RX_PRESETS.find((x) => x.id === state.rxId) || RX_PRESETS[0];
        const dE = rx.elReact - rx.elProd;
        const stepPct = state.diagStep;
        sliderVal.textContent = `${stepPct.toFixed(0)}%`;
        statusEq.textContent = `${rx.eqFr}  |  Delta E = ${dE.toFixed(2)} MeV`;

        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(26, 20, 628, 350);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(26, 20, 628, 350);

        // Energy axis
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(76, 350);
        ctx.lineTo(76, 40);
        ctx.stroke();
        c.drawLabel(ctx, 'E', 58, 48, { color: '#cbd5e1', font: 'bold 12px monospace' });

        // Levels calibrated inside y = 74 .. 320
        const topY = 74;
        const dropReactPx = Math.max(48, (rx.elReact / rx.elProd) * 230);
        const yReact = topY + dropReactPx;
        const yProd = topY + 230;

        // Top separated nucleons plateau
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(120, topY);
        ctx.lineTo(540, topY);
        ctx.stroke();
        ctx.setLineDash([]);
        c.drawLabel(ctx, `Nucleons separes : ${rx.nucleonsFr}`, 210, topY - 12, { color: '#f8fafc', font: 'bold 11px monospace' });

        // Reactants bar
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(120, yReact);
        ctx.lineTo(290, yReact);
        ctx.stroke();
        c.drawLabel(ctx, `Reactifs (E1)`, 132, yReact + 20, { color: '#67e8f9', font: 'bold 11px monospace' });

        // Products bar
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(320, yProd);
        ctx.lineTo(520, yProd);
        ctx.stroke();
        c.drawLabel(ctx, `Produits (E2)`, 355, yProd + 20, { color: '#6ee7b7', font: 'bold 11px monospace' });

        // Progressive Up Arrow (0..50%)
        const pUp = Math.min(1, stepPct / 50);
        const curUpY = yReact - pUp * (yReact - topY - 4);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(205, yReact);
        ctx.lineTo(205, curUpY);
        ctx.stroke();
        if (pUp > 0.2) c.drawLabel(ctx, `+${rx.elReact.toFixed(1)} MeV`, 214, (yReact + topY) / 2, { color: '#fde68a', font: 'bold 11px monospace' });

        // Progressive Down Arrow (50..100%)
        if (stepPct >= 50) {
          const pDn = Math.min(1, (stepPct - 50) / 50);
          const curDnY = topY + pDn * (yProd - topY - 4);
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(380, topY);
          ctx.lineTo(380, curDnY);
          ctx.stroke();
          if (pDn > 0.2) c.drawLabel(ctx, `-${rx.elProd.toFixed(1)} MeV`, 390, (topY + yProd) / 2, { color: '#6ee7b7', font: 'bold 11px monospace' });

          if (pDn > 0.85) {
            ctx.strokeStyle = '#f43f5e';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(500, yReact);
            ctx.lineTo(500, yProd);
            ctx.stroke();
            c.drawLabel(ctx, `Delta E = ${dE.toFixed(2)} MeV`, 508, (yReact + yProd) / 2 + 4, { color: '#fda4af', font: 'bold 11px monospace' });
          }
        }
        ctx.restore();

        hostEl.querySelector('#p5Val_dE1').textContent = `+${rx.elReact.toFixed(2)} MeV`;
        hostEl.querySelector('#p5Val_dE2').textContent = `-${rx.elProd.toFixed(2)} MeV`;
        hostEl.querySelector('#p5Val_dEnet').textContent = `${dE.toFixed(2)} MeV`;
        hostEl.querySelector('#p5Val_Elib').textContent = `${Math.abs(dE).toFixed(2)} MeV`;
      } else if (state.mode === 'fission-fusion') {
        const p = state.rxProg / 100; // 0..1
        sliderVal.textContent = `${state.rxProg.toFixed(0)}%`;

        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(24, 24, 632, 342);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(24, 24, 632, 342);

        if (state.rxKind === 'fission') {
          statusEq.textContent = 'U-235 + n -> Sr-94 + Xe-139 + 3n (+179.2 MeV)';
          const cx = 340;
          const cy = 195;
          if (p < 0.42) {
            const k = p / 0.42;
            // U-235 center + incoming neutron
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.fill();
            c.drawLabel(ctx, 'U-235', cx - 22, cy + 5, { color: '#020617', font: 'bold 12px monospace' });
            const nx = 90 + k * (cx - 128);
            ctx.fillStyle = '#22d3ee';
            ctx.beginPath(); ctx.arc(nx, cy, 9, 0, Math.PI * 2); ctx.fill();
            c.drawLabel(ctx, 'n (lent)', nx - 20, cy - 16, { color: '#67e8f9', font: 'bold 10.5px monospace' });
          } else {
            const k = (p - 0.42) / 0.58;
            // Energy flash ring
            ctx.strokeStyle = `rgba(244,63,94,${Math.max(0.1, 1 - k)})`;
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(cx, cy, 35 + k * 120, 0, Math.PI * 2); ctx.stroke();

            // Sr-94 & Xe-139 moving apart
            ctx.fillStyle = '#34d399';
            ctx.beginPath(); ctx.arc(cx - k * 120, cy - k * 55, 22, 0, Math.PI * 2); ctx.fill();
            c.drawLabel(ctx, 'Sr-94', cx - k * 120 - 18, cy - k * 55 + 4, { color: '#020617', font: 'bold 11px monospace' });

            ctx.fillStyle = '#a855f7';
            ctx.beginPath(); ctx.arc(cx - k * 110, cy + k * 65, 26, 0, Math.PI * 2); ctx.fill();
            c.drawLabel(ctx, 'Xe-139', cx - k * 110 - 22, cy + k * 65 + 4, { color: '#ffffff', font: 'bold 11px monospace' });

            // 3 Emitted neutrons heading right
            [-55, 0, 55].forEach((dy) => {
              const ex = cx + 24 + k * 210;
              const ey = cy + k * dy;
              ctx.fillStyle = '#22d3ee';
              ctx.beginPath(); ctx.arc(ex, ey, 8, 0, Math.PI * 2); ctx.fill();
              c.drawLabel(ctx, 'n', ex + 10, ey + 4, { color: '#67e8f9', font: 'bold 10px monospace' });
            });
            c.drawLabel(ctx, '+179.2 MeV liberes !', 420, 62, { color: '#fda4af', font: 'bold 13px monospace' });
          }
          hostEl.querySelector('#p5Val_sumA').textContent = '235 + 1 = 236';
          hostEl.querySelector('#p5Val_sumZ').textContent = '92 = 38 + 54';
          hostEl.querySelector('#p5Val_1rx').textContent = '179.2 MeV';
          hostEl.querySelector('#p5Val_1kg').textContent = '7.35e13 J/kg';
        } else {
          statusEq.textContent = 'H-2 + H-3 -> He-4 + n (+17.60 MeV)';
          const cx = 340;
          const cy = 195;
          if (p < 0.45) {
            const k = p / 0.45;
            ctx.fillStyle = '#22d3ee';
            ctx.beginPath(); ctx.arc(130 + k * 185, cy - 14 + k * 14, 16, 0, Math.PI * 2); ctx.fill();
            c.drawLabel(ctx, 'H-2', 118 + k * 185, cy - 34, { color: '#67e8f9', font: 'bold 11px monospace' });

            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.arc(550 - k * 185, cy + 14 - k * 14, 18, 0, Math.PI * 2); ctx.fill();
            c.drawLabel(ctx, 'H-3', 536 - k * 185, cy + 44, { color: '#fde68a', font: 'bold 11px monospace' });
          } else {
            const k = (p - 0.45) / 0.55;
            ctx.strokeStyle = `rgba(34,211,238,${Math.max(0.1, 1 - k)})`;
            ctx.lineWidth = 3;
            ctx.beginPath(); ctx.arc(cx, cy, 30 + k * 130, 0, Math.PI * 2); ctx.stroke();

            ctx.fillStyle = '#34d399';
            ctx.beginPath(); ctx.arc(cx - k * 80, cy, 24, 0, Math.PI * 2); ctx.fill();
            c.drawLabel(ctx, 'He-4', cx - k * 80 - 15, cy + 4, { color: '#020617', font: 'bold 11px monospace' });

            ctx.fillStyle = '#f43f5e';
            ctx.beginPath(); ctx.arc(cx + k * 195, cy - k * 45, 9, 0, Math.PI * 2); ctx.fill();
            c.drawLabel(ctx, 'n (rapide)', cx + k * 195 + 12, cy - k * 45 + 4, { color: '#fda4af', font: 'bold 10.5px monospace' });
            c.drawLabel(ctx, '+17.60 MeV liberes !', 420, 62, { color: '#6ee7b7', font: 'bold 13px monospace' });
          }
          hostEl.querySelector('#p5Val_sumA').textContent = '2 + 3 = 5';
          hostEl.querySelector('#p5Val_sumZ').textContent = '1 + 1 = 2';
          hostEl.querySelector('#p5Val_1rx').textContent = '17.60 MeV';
          hostEl.querySelector('#p5Val_1kg').textContent = '3.39e14 J/kg';
        }
        ctx.restore();
      } else {
        const P_W = state.powerMW * 1e6;
        const dt = 86400; // 1 jour
        const E_el = P_W * dt;
        const E_tot = E_el / state.eta;
        const isU = state.fuelType === 'u235';
        const E_1_J = (isU ? 179.2 : 17.60) * 1.6e-13;
        const M_mol = isU ? 235.0 : 5.0; // g/mol
        const N_day = E_tot / E_1_J;
        const m_g = (N_day / 6.02e23) * M_mol;
        const m_kg = m_g / 1000;

        sliderVal.textContent = `P_elec = ${state.powerMW.toFixed(0)} MW`;
        statusEq.textContent = `eta = ${(state.eta * 100).toFixed(0)}%  |  m(24h) = ${m_kg.toFixed(2)} kg (${isU ? 'U-235' : 'D+T'})`;

        ctx.save();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(24, 24, 632, 342);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(24, 24, 632, 342);

        // Energy Flow Diagram (Reactor -> Turbine -> Grid)
        const boxes = [
          { x: 48, t: isU ? 'Reacteur Fission' : 'Reacteur Fusion', v: `E_tot = ${E_tot.toExponential(2)} J`, col: '#34d399' },
          { x: 256, t: `Rendement eta = ${(state.eta * 100).toFixed(0)}%`, v: `Pertes th. = ${(E_tot - E_el).toExponential(2)} J`, col: '#fbbf24' },
          { x: 464, t: 'Reseau Electrique', v: `E_elec = ${E_el.toExponential(2)} J`, col: '#22d3ee' }
        ];
        boxes.forEach((bx) => {
          ctx.fillStyle = 'rgba(2,6,23,0.85)';
          ctx.fillRect(bx.x, 58, 174, 92);
          ctx.strokeStyle = bx.col;
          ctx.lineWidth = 2;
          ctx.strokeRect(bx.x, 58, 174, 92);
          c.drawLabel(ctx, bx.t, bx.x + 12, 88, { color: bx.col, font: 'bold 11px monospace' });
          c.drawLabel(ctx, bx.v, bx.x + 12, 122, { color: '#e2e8f0', font: 'bold 10.5px monospace' });
        });

        // Mass Comparison Gauge (1 day operation)
        c.drawLabel(ctx, `Masse de combustible consommee en 24h (${isU ? 'U-235' : 'D + T'}) :`, 54, 198, { color: '#e9d5ff', font: 'bold 12px monospace' });
        const barW = Math.min(540, Math.max(20, (m_kg / 6.0) * 540));
        ctx.fillStyle = isU ? '#a855f7' : '#22d3ee';
        ctx.fillRect(54, 222, barW, 38);
        c.drawLabel(ctx, `${m_kg.toFixed(3)} kg / jour`, 64, 246, { color: '#ffffff', font: 'bold 12px monospace' });

        // Equivalent coal bar readout
        const coalTons = E_tot / 3.0e10; // ~3e7 J/kg -> 3e10 J/ton
        c.drawLabel(ctx, `Equivalent charbon fossile : ~ ${coalTons.toFixed(0)} tonnes / jour !`, 54, 304, { color: '#fda4af', font: 'bold 12px monospace' });
        ctx.restore();

        hostEl.querySelector('#p5Val_Eel').textContent = `${E_el.toExponential(2)} J`;
        hostEl.querySelector('#p5Val_Etot').textContent = `${E_tot.toExponential(2)} J`;
        hostEl.querySelector('#p5Val_Nday').textContent = `${N_day.toExponential(2)}`;
        hostEl.querySelector('#p5Val_mass').textContent = `${m_kg.toFixed(2)} kg`;
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'aston') {
        slider.min = 2; slider.max = 240; slider.step = 1; slider.value = Math.round(state.nucA);
      } else if (modeId === 'diagram') {
        slider.min = 0; slider.max = 100; slider.step = 1; slider.value = Math.round(state.diagStep);
      } else if (modeId === 'fission-fusion') {
        slider.min = 0; slider.max = 100; slider.step = 1; slider.value = Math.round(state.rxProg);
      } else {
        slider.min = 300; slider.max = 1500; slider.step = 50; slider.value = Math.round(state.powerMW);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p5-mode]');
      if (mBtn) return setMode(mBtn.dataset.p5Mode);
      const nBtn = e.target.closest('[data-p5-nuc]');
      if (nBtn) {
        state.nucA = Number(nBtn.dataset.p5Nuc);
        slider.value = state.nucA;
        syncChrome();
        return drawFrame();
      }
      const rxBtn = e.target.closest('[data-p5-rx]');
      if (rxBtn) {
        state.rxId = rxBtn.dataset.p5Rx;
        syncChrome();
        return drawFrame();
      }
      const tBtn = e.target.closest('[data-p5-type]');
      if (tBtn) {
        state.rxKind = tBtn.dataset.p5Type;
        syncChrome();
        return drawFrame();
      }
      const fBtn = e.target.closest('[data-p5-fuel]');
      if (fBtn) {
        state.fuelType = fBtn.dataset.p5Fuel;
        syncChrome();
        return drawFrame();
      }
      const eBtn = e.target.closest('[data-p5-eta]');
      if (eBtn) {
        state.eta = state.eta < 0.38 ? 0.42 : 0.36;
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
      state.nucA = 56;
      state.rxId = 'fusion';
      state.diagStep = 100;
      state.rxKind = 'fission';
      state.rxProg = 45;
      state.fuelType = 'u235';
      state.powerMW = 900;
      state.eta = 0.36;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'aston') state.nucA = v;
      else if (state.mode === 'diagram') state.diagStep = v;
      else if (state.mode === 'fission-fusion') state.rxProg = v;
      else state.powerMW = v;
      drawFrame();
    });

    hostEl._p5SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('aston');
  }

  global.EulerAcademy.registerSimulator('phys-05', { mount });
})(window);
