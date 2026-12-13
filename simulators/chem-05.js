/**
 * Euler Academy — Interactive 4-Mode Acid-Base Equilibrium & Titration Laboratory for Chemistry Lesson 05
 * (1. Water Autoprotolysis Ke(T) & Neutrality Shift pKe/2,
 *  2. Predominance & Distribution % Curves via Henderson pH = pKa + log([A-]/[HA]),
 *  3. Exact Acid-Base pH-metric Titration Curve, Parallel Tangents, Half-Equivalence pKa, dpH/dV Peak & Indicator Zone,
 *  4. Acid-Base Pair Strength Ranking & Reaction Equilibrium Constant K = 10^(pKa2 - pKa1))
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'ke-neutral', label: '1. الجداء $K_e(T)$ والحياد الحراري', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'predominance', label: '2. الهيمنة والتوزيع المئوي $\\%$', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'titration', label: '3. المعايرة $\\mathrm{pH}$-مترية والكاشف', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'k-pairs', label: '4. ثابتة التوازن $K = 10^{\\Delta \\mathrm{p}K_A}$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const PAIR_PRESETS = [
    { id: 'hcooh', labelAr: 'الميثانويك ($\\mathrm{p}K_A = 3.75$)', labelTex: '\\mathrm{HCOOH / HCOO^-}', pKa: 3.75, col: '#22d3ee' },
    { id: 'ch3cooh', labelAr: 'الإيثانويك ($\\mathrm{p}K_A = 4.75$)', labelTex: '\\mathrm{CH_3COOH / CH_3COO^-}', pKa: 4.75, col: '#34d399' },
    { id: 'nh4', labelAr: 'الأمونيوم ($\\mathrm{p}K_A = 9.20$)', labelTex: '\\mathrm{NH_4^+ / NH_3}', pKa: 9.20, col: '#fbbf24' }
  ];

  const INDICATORS = [
    { id: 'mr', nameAr: 'أحمر الميثيل ($4.2 - 6.2$)', nameCanvas: 'أحمر الميثيل $[4.2 - 6.2]$', min: 4.2, max: 6.2, col: 'rgba(244,63,94,0.20)', stroke: '#fb7185' },
    { id: 'bbt', nameAr: 'أزرق البروموتيمول ($6.0 - 7.6$)', nameCanvas: 'أزرق البروموتيمول $[6.0 - 7.6]$', min: 6.0, max: 7.6, col: 'rgba(56,189,248,0.20)', stroke: '#38bdf8' },
    { id: 'pp', nameAr: 'الفينول فتالئين ($8.2 - 10.0$)', nameCanvas: 'الفينول فتالئين $[8.2 - 10.0]$', min: 8.2, max: 10.0, col: 'rgba(192,132,252,0.22)', stroke: '#c084fc' }
  ];

  const RX_PRESETS = [
    {
      id: 'total',
      btnText: '$\\mathrm{HCOOH} + \\mathrm{NH_3}$',
      eqTex: '\\mathrm{HCOOH} + \\mathrm{NH_3} \\rightleftharpoons \\mathrm{HCOO^-} + \\mathrm{NH_4^+}',
      pKa1: 3.75,
      pKa2: 9.20,
      noteAr: 'حمض أقوى مع قاعدة أقوى ($\\Delta \\mathrm{p}K_A = +5.45$)'
    },
    {
      id: 'limited',
      btnText: '$\\mathrm{CH_3COOH} + \\mathrm{HCOO^-}$',
      eqTex: '\\mathrm{CH_3COOH} + \\mathrm{HCOO^-} \\rightleftharpoons \\mathrm{CH_3COO^-} + \\mathrm{HCOOH}',
      pKa1: 4.75,
      pKa2: 3.75,
      noteAr: 'تفاعل محدود يرجح المنحى المعاكس ($\\Delta \\mathrm{p}K_A = -1.00$)'
    },
    {
      id: 'ho',
      btnText: '$\\mathrm{C_6H_5COOH} + \\mathrm{HO^-}$',
      eqTex: '\\mathrm{C_6H_5COOH} + \\mathrm{HO^-} \\longrightarrow \\mathrm{C_6H_5COO^-} + \\mathrm{H_2O}',
      pKa1: 4.20,
      pKa2: 14.00,
      noteAr: 'تفاعل معايرة كلي ($K = K_A / K_e = 6.31\\times 10^9$)'
    }
  ];

  function fmtSciTex(val, dec = 2) {
    if (!val) return '0';
    const exp = Math.floor(Math.log10(Math.abs(val)));
    const mant = val / Math.pow(10, exp);
    return `${mant.toFixed(dec)}\\times 10^{${exp}}`;
  }

  // Smooth experimental interpolation of pKe(T) between 0 C and 80 C
  function pKeAtTemp(tempC) {
    const pts = [
      [0, 14.94], [10, 14.53], [20, 14.17], [25, 14.00],
      [37, 13.62], [50, 13.26], [60, 13.02], [80, 12.60]
    ];
    if (tempC <= pts[0][0]) return pts[0][1];
    if (tempC >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
    for (let i = 0; i < pts.length - 1; i++) {
      const [t0, y0] = pts[i];
      const [t1, y1] = pts[i + 1];
      if (tempC >= t0 && tempC <= t1) {
        const u = (tempC - t0) / (t1 - t0);
        return y0 + u * (y1 - y0);
      }
    }
    return 14.00;
  }

  // Exact thermodynamic titration pH solver by monotone bisection on charge balance (25 C)
  function solveTitrationPH(kind, vAdd) {
    const Ke = 1e-14;
    let lo = 0.0;
    let hi = 14.0;
    if (kind === 'weak-acid') {
      // HA: Ca=0.015 M, Va=20 mL, pKa=4.75 titrated by HO-: Cb=0.020 M -> V_BE=15.0 mL
      const Ca = 0.015, Va = 20.0, Cb = 0.020, Ka = Math.pow(10, -4.75);
      const Vtot = Va + vAdd;
      const caEff = (Ca * Va) / Vtot;
      const cbEff = (Cb * vAdd) / Vtot;
      for (let i = 0; i < 36; i++) {
        const mid = 0.5 * (lo + hi);
        const h = Math.pow(10, -mid);
        const f = h + cbEff - (Ke / h) - caEff * (Ka / (h + Ka));
        if (f > 0) lo = mid;
        else hi = mid;
      }
    } else {
      // NH3: Cb=0.025 M, Vb=20 mL, pKa=9.20 titrated by H3O+: Ca=0.020 M -> V_AE=25.0 mL
      const Cb = 0.025, Vb = 20.0, Ca = 0.020, Ka = Math.pow(10, -9.20);
      const Vtot = Vb + vAdd;
      const cbEff = (Cb * Vb) / Vtot;
      const caEff = (Ca * vAdd) / Vtot;
      for (let i = 0; i < 36; i++) {
        const mid = 0.5 * (lo + hi);
        const h = Math.pow(10, -mid);
        const f = h + cbEff * (h / (h + Ka)) - (Ke / h) - caEff;
        if (f > 0) lo = mid;
        else hi = mid;
      }
    }
    return 0.5 * (lo + hi);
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
      mode: 'ke-neutral',
      tempC: 25,
      samplePH: 6.80,
      pairIdx: 1,
      phVal: 4.75,
      titrKind: 'weak-acid',
      indIdx: 2,
      vAdd: 7.5,
      rxIdx: 0,
      deltaPKa: 5.45,
      playing: false,
      lastTs: 0,
      rafId: null
    };

    hostEl.innerHTML = `
      <div class="glass rounded-3xl p-4 sm:p-8 border border-emerald-500/30">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
          <div>
            <div class="flex items-center gap-2 mb-1.5">
              <span class="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                المختبر البصري للتفاعلات حمض-قاعدة • الكيمياء الدرس 05
              </span>
              <span class="text-xs text-slate-400 font-mono">Laboratoire Acide-Base &amp; Titrage pH-métrique (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي الجداء $K_e(T)$، مخططا الهيمنة والتوزيع المئوي $\\%$، والمعايرة $\\mathrm{pH}$-مترية
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-c5-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Contextual Sub-bar -->
        <div id="c5SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <!-- Left: Interactive Canvas -->
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="c5Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="c5Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <!-- Controls Row -->
            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="c5PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل التطور</button>
                  <button type="button" id="c5ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="c5StatusEq" class="text-xs font-bold text-cyan-300" dir="ltr"></span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="c5SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="c5SliderVal" class="text-amber-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="c5Slider" min="0" max="80" step="1" value="25" class="w-full accent-emerald-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <!-- Right: Live Telemetry & Rules -->
          <div class="xl:col-span-5 space-y-4">
            <div id="c5MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="c5Banner"></div>
            <div id="c5RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#c5Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#c5SubBar');
    const legend = hostEl.querySelector('#c5Legend');
    const playBtn = hostEl.querySelector('#c5PlayBtn');
    const resetBtn = hostEl.querySelector('#c5ResetBtn');
    const statusEq = hostEl.querySelector('#c5StatusEq');
    const slider = hostEl.querySelector('#c5Slider');
    const sliderLabel = hostEl.querySelector('#c5SliderLabel');
    const sliderVal = hostEl.querySelector('#c5SliderVal');
    const metricsGrid = hostEl.querySelector('#c5MetricsGrid');
    const banner = hostEl.querySelector('#c5Banner');
    const ruleBox = hostEl.querySelector('#c5RuleBox');

    function stopAnim() {
      if (state.rafId) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.playing = false;
      playBtn.textContent = '▶ تشغيل التطور';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition';
    }

    function stepAnim(ts) {
      if (!state.playing || !canvas.isConnected) {
        stopAnim();
        return;
      }
      const dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (state.mode === 'ke-neutral') {
        state.tempC += dt * 14;
        if (state.tempC > 80) state.tempC = 0;
        slider.value = state.tempC.toFixed(0);
      } else if (state.mode === 'predominance') {
        state.phVal += dt * 2.2;
        if (state.phVal > 14) state.phVal = 0;
        slider.value = state.phVal.toFixed(2);
      } else if (state.mode === 'titration') {
        state.vAdd += dt * 4.5;
        if (state.vAdd > 32) state.vAdd = 0;
        slider.value = state.vAdd.toFixed(1);
      } else {
        state.deltaPKa += dt * 1.8;
        if (state.deltaPKa > 6.0) state.deltaPKa = -4.0;
        slider.value = state.deltaPKa.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-c5-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'ke-neutral') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">$\\mathrm{pH}$ العينة المقاس:</span>
          ${[6.40, 6.80, 7.00, 7.30].map((v) => `
            <button type="button" data-c5-ph="${v.toFixed(2)}" class="px-3 py-1.5 rounded-xl text-xs font-bold ${Math.abs(state.samplePH - v) < 0.05 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\mathrm{pH} = ${v.toFixed(2)}$</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>أثر درجة الحرارة $T$ على $K_e(T)$ وعتبة الحياد $\\mathrm{pH}_{\\mathrm{neutre}} = \\frac{\\mathrm{p}K_e}{2}$</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$\\mathrm{p}K_e = -\\log(K_e)$</span>
        `;
        sliderLabel.innerHTML = 'درجة الحرارة $T$ ($^\\circ\\mathrm{C}$):';
        metricsGrid.innerHTML = [
          metricCard('الجداء الأيوني $K_e(T)$:', 'c5Val_Ke', '$1.00\\times 10^{-14}$', 'text-cyan-300'),
          metricCard('$\\mathrm{p}K_e$ وعتبة الحياد $\\frac{\\mathrm{p}K_e}{2}$:', 'c5Val_pKe', '$14.00 \\mid 7.00$', 'text-amber-300'),
          metricCard('$[\\mathrm{H_3O^+}]$ و $[\\mathrm{HO^-}]$ ($\\mathrm{mol/L}$):', 'c5Val_ions', '$1.58\\times 10^{-7} \\mid 6.31\\times 10^{-8}$', 'text-emerald-300'),
          metricCard('طبيعة المحلول عند $T$:', 'c5Val_nat', 'حمضي', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 font-bold text-xs flex items-center gap-2">
            <span>🔥</span> <span>راقب عينة $\\mathrm{pH} = 6.80$: عند $25^\\circ\\mathrm{C}$ هي <b>حمضية</b> ($6.80 \\lt 7.00$)، وعند $60^\\circ\\mathrm{C}$ تنقلب <b>قاعدية</b> ($6.80 \\gt 6.51$)!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>القاعدة الحرارية للحياد (معيار د. الرياح):</b><br/>
          ليس الحياد مرتبطاً بالرقم $7$ إطلاقاً، بل يتحقق عندما يتساوى $[\\mathrm{H_3O^+}] = [\\mathrm{HO^-}]$ أي دائماً عند <b>$\\mathrm{pH} = \\frac{\\mathrm{p}K_e(T)}{2}$</b>.
        `;
      } else if (state.mode === 'predominance') {
        const pr = PAIR_PRESETS[state.pairIdx];
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">المزدوجة $(\\mathrm{HA}/\\mathrm{A^-})$:</span>
          ${PAIR_PRESETS.map((p, i) => `
            <button type="button" data-c5-pair="${i}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${i === state.pairIdx ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.labelAr}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <div class="flex flex-wrap items-center gap-3">
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-cyan-400 inline-block"></span> $\\%(\\mathrm{HA})$</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-emerald-400 inline-block"></span> $\\%(\\mathrm{A^-})$</span>
            <span class="text-amber-300 font-semibold" dir="ltr">$\\mathrm{p}K_A = ${pr.pKa.toFixed(2)}$</span>
          </div>
          <span class="text-emerald-300 font-semibold" dir="ltr">$50\\% \\iff \\mathrm{pH} = \\mathrm{p}K_A$</span>
        `;
        sliderLabel.innerHTML = 'قيمة $\\mathrm{pH}$ الخليط المائي:';
        metricsGrid.innerHTML = [
          metricCard('نسبة الحمض $\\%(\\mathrm{HA})$:', 'c5Val_pctHA', '$50.0\\%$', 'text-cyan-300'),
          metricCard('نسبة القاعدة $\\%(\\mathrm{A^-})$:', 'c5Val_pctA', '$50.0\\%$', 'text-emerald-300'),
          metricCard('النسبة $\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]} = 10^{\\mathrm{pH}-\\mathrm{p}K_A}$:', 'c5Val_ratio', '$1.00$', 'text-amber-300'),
          metricCard('النوع المهيمن في المحلول:', 'c5Val_dom', 'تساوي $50\\%$', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>📊</span> <span>عند $\\mathrm{pH} = \\mathrm{p}K_A = ${pr.pKa.toFixed(2)}$ يتقاطع المنحنيان بالضبط عند $50\\% - 50\\%$، وعند إزاحة $\\pm 1$ يصبح أحد النوعين $90.9\\%$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>علاقة هندرسون المرجعية:</b><br/>
          $$\\mathrm{pH} = \\mathrm{p}K_A + \\log\\left(\\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]}\\right) \\implies \\frac{[\\mathrm{A^-}]}{[\\mathrm{HA}]} = 10^{\\mathrm{pH} - \\mathrm{p}K_A}$$
        `;
      } else if (state.mode === 'titration') {
        const ind = INDICATORS[state.indIdx];
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع المعايرة:</span>
          <button type="button" data-c5-titr="weak-acid" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.titrKind === 'weak-acid' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">حمض ضعيف $\\mathrm{CH_3COOH} + \\mathrm{HO^-}$</button>
          <button type="button" data-c5-titr="weak-base" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.titrKind === 'weak-base' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">قاعدة ضعيفة $\\mathrm{NH_3} + \\mathrm{H_3O^+}$</button>
          <button type="button" data-c5-ind="cycle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 border border-purple-500/40 text-purple-300 hover:bg-slate-800 transition">الكاشف: ${ind.nameAr}</button>
        `;
        legend.innerHTML = `
          <div class="flex flex-wrap items-center gap-3">
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-cyan-400 inline-block"></span> منحنى $\\mathrm{pH}(V)$</span>
            <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-purple-400 inline-block"></span> المشتقة $\\frac{d\\,\\mathrm{pH}}{dV}$</span>
            <span class="text-emerald-300">نقطة التكافؤ $E$</span>
          </div>
          <span class="text-amber-300 font-semibold">تفاعل كلي ($\\longrightarrow$)</span>
        `;
        sliderLabel.innerHTML = state.titrKind === 'weak-acid'
          ? 'حجم المحلول القاعدي المعايِر المضاف $V_B$ ($\\mathrm{mL}$):'
          : 'حجم المحلول الحمضي المعايِر المضاف $V_A$ ($\\mathrm{mL}$):';
        metricsGrid.innerHTML = [
          metricCard('قيمة الـ $\\mathrm{pH}$ اللحظية:', 'c5Val_titPH', '$4.75$', 'text-cyan-300'),
          metricCard('التكافؤ $E(V_E,\\; \\mathrm{pH}_E)$:', 'c5Val_titE', '$15.0\\,\\mathrm{mL} \\mid 8.43$', 'text-emerald-300'),
          metricCard('نصف التكافؤ $\\frac{V_E}{2} \\Rightarrow \\mathrm{p}K_A$:', 'c5Val_titHalf', '$7.5\\,\\mathrm{mL} \\mid 4.75$', 'text-amber-300'),
          metricCard('صلاحية الكاشف المختار:', 'c5Val_titInd', 'ملائم ✓', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>🧪</span> <span>تحقق دائماً من انتماء $\\mathrm{pH}_E$ داخل منطقة انعطاف الكاشف؛ بدّل الكاشف أعلاه لترى أيهما يلتقط القفزة بدقة!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلة وعلاقة التكافؤ:</b><br/>
          ${state.titrKind === 'weak-acid'
            ? '$\\mathrm{CH_3COOH} + \\mathrm{HO^-} \\longrightarrow \\mathrm{CH_3COO^-} + \\mathrm{H_2O}$ (سهم واحد، $\\mathrm{pH}_E \\gt 7$).'
            : '$\\mathrm{NH_3} + \\mathrm{H_3O^+} \\longrightarrow \\mathrm{NH_4^+} + \\mathrm{H_2O}$ (سهم واحد، $\\mathrm{pH}_E \\lt 7$).'}
        `;
      } else {
        const rx = RX_PRESETS[state.rxIdx];
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">أمثلة مزدوجات:</span>
          ${RX_PRESETS.map((r, i) => `
            <button type="button" data-c5-rx="${i}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${i === state.rxIdx ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${r.btnText}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>حساب ثابتة التوازن $K = 10^{\\mathrm{p}K_{A2} - \\mathrm{p}K_{A1}}$ من فرق قوتَي المزدوجتين</span>
          <span class="text-purple-300 font-semibold" dir="ltr">$\\log_{10}(K) = \\mathrm{p}K_{A2} - \\mathrm{p}K_{A1}$</span>
        `;
        sliderLabel.innerHTML = 'الفرق المرجعي $\\Delta \\mathrm{p}K_A = \\mathrm{p}K_{A2}(\\mathrm{base}) - \\mathrm{p}K_{A1}(\\mathrm{acide})$:';
        metricsGrid.innerHTML = [
          metricCard('الفرق $\\Delta \\mathrm{p}K_A$:', 'c5Val_dPKa', '$5.45$', 'text-amber-300'),
          metricCard('ثابتة التوازن $K = 10^{\\Delta \\mathrm{p}K_A}$:', 'c5Val_Kpair', '$2.82\\times 10^5$', 'text-cyan-300'),
          metricCard('التصنيف التفاعلي ($10^4$):', 'c5Val_Kclass', 'تفاعل كلي ✓', 'text-emerald-300'),
          metricCard('مرجع التفاعل الحالي:', 'c5Val_Kref', rx.noteAr, 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>⚡</span> <span>عتبة المعايرة: كلما تجاوز $\\Delta \\mathrm{p}K_A \\ge +4.0$ يصبح $K \\ge 10^4$ فينحاز التوازن نحو النواتج بشكل شبه كلي!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>قاعدة التذكر السريعة في الوطني:</b><br/>
          $$\\mathrm{HA_1} + \\mathrm{A_2^-} \\rightleftharpoons \\mathrm{A_1^-} + \\mathrm{HA_2} \\implies K = \\frac{K_{A1}}{K_{A2}} = 10^{\\mathrm{p}K_{A2} - \\mathrm{p}K_{A1}}$$
        `;
      }

      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);

      if (state.mode === 'ke-neutral') {
        const T = state.tempC;
        const pKe = pKeAtTemp(T);
        const Ke = Math.pow(10, -pKe);
        const pHNeut = pKe / 2;
        const pHSol = state.samplePH;
        const h3o = Math.pow(10, -pHSol);
        const ho = Ke / h3o;

        const nat = Math.abs(pHSol - pHNeut) < 0.02
          ? 'محلول محايد'
          : (pHSol < pHNeut ? 'محلول حمضي' : 'محلول قاعدي');

        api.renderTex(sliderVal, `T = ${T.toFixed(0)}^\\circ\\mathrm{C}`);
        api.renderTex(statusEq, `\\mathrm{p}K_e = ${pKe.toFixed(2)} \\;\\mid\\; \\frac{\\mathrm{p}K_e}{2} = ${pHNeut.toFixed(2)}`);

        // Background tint for neutral threshold pKe(T)/2 across T in [0..80] and pH in [5.0..9.0]
        const yMin = 5.0, yMax = 9.0;
        const mapX = (t) => 78 + (t / 80) * 560;
        const mapY = (ph) => 332 - ((ph - yMin) / (yMax - yMin)) * 280;

        // Acid area (below pKe/2) and Base area (above pKe/2)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(5.0));
        for (let t = 0; t <= 80; t += 2) ctx.lineTo(mapX(t), mapY(pKeAtTemp(t) / 2));
        ctx.lineTo(mapX(80), mapY(5.0));
        ctx.closePath();
        ctx.fillStyle = 'rgba(244,63,94,0.14)';
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(mapX(0), mapY(9.0));
        for (let t = 0; t <= 80; t += 2) ctx.lineTo(mapX(t), mapY(pKeAtTemp(t) / 2));
        ctx.lineTo(mapX(80), mapY(9.0));
        ctx.closePath();
        ctx.fillStyle = 'rgba(52,211,153,0.14)';
        ctx.fill();

        // Grid + Axes
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        for (let t = 0; t <= 80; t += 20) {
          const x = mapX(t);
          ctx.beginPath(); ctx.moveTo(x, 52); ctx.lineTo(x, 332); ctx.stroke();
          c.drawLabel(ctx, `$ ${t}^\\circ\\mathrm{C}$`, x, 350, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'center' });
        }
        for (let ph = 5.5; ph <= 8.5; ph += 0.5) {
          const y = mapY(ph);
          ctx.beginPath(); ctx.moveTo(78, y); ctx.lineTo(638, y); ctx.stroke();
          c.drawLabel(ctx, ph.toFixed(1), 70, y + 4, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });
        }

        // Fixed horizontal sample pH line
        const ySol = mapY(pHSol);
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath(); ctx.moveTo(78, ySol); ctx.lineTo(638, ySol); ctx.stroke();
        ctx.setLineDash([]);
        c.drawLabel(ctx, `العينة: $\\mathrm{pH} = ${pHSol.toFixed(2)}$`, 628, ySol - 8, { color: '#67e8f9', font: 'bold 11px Cairo, sans-serif', align: 'right' });

        // Curve pKe(T)/2
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let t = 0; t <= 80; t += 1) {
          const x = mapX(t), y = mapY(pKeAtTemp(t) / 2);
          if (t === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Vertical T line & markers
        const xT = mapX(T);
        const yNeut = mapY(pHNeut);
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 1.3;
        ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(xT, 52); ctx.lineTo(xT, 332); ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(xT, yNeut, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22d3ee';
        ctx.beginPath(); ctx.arc(xT, ySol, 6, 0, Math.PI * 2); ctx.fill();

        c.drawLabel(ctx, 'منطقة قاعدية ($[\\mathrm{HO^-}] \\gt [\\mathrm{H_3O^+}]$)', 94, 72, { color: '#6ee7b7', font: 'bold 11px Cairo, sans-serif' });
        c.drawLabel(ctx, 'منطقة حمضية ($[\\mathrm{H_3O^+}] \\gt [\\mathrm{HO^-}]$)', 94, 318, { color: '#fda4af', font: 'bold 11px Cairo, sans-serif' });
        c.drawLabel(ctx, '$T\\;(^\\circ\\mathrm{C})$', 636, 368, { color: '#cbd5e1', font: 'bold 11px monospace', align: 'right' });
        c.drawLabel(ctx, '$\\mathrm{pH}$', 36, 40, { color: '#cbd5e1', font: 'bold 11px monospace' });
        ctx.restore();

        const elKe = hostEl.querySelector('#c5Val_Ke');
        const elPKe = hostEl.querySelector('#c5Val_pKe');
        const elIons = hostEl.querySelector('#c5Val_ions');
        const elNat = hostEl.querySelector('#c5Val_nat');
        if (elKe) api.renderTex(elKe, fmtSciTex(Ke, 2));
        if (elPKe) api.renderTex(elPKe, `${pKe.toFixed(2)} \\;\\mid\\; ${pHNeut.toFixed(2)}`);
        if (elIons) api.renderTex(elIons, `${fmtSciTex(h3o, 2)} \\;\\mid\\; ${fmtSciTex(ho, 2)}`);
        if (elNat) elNat.textContent = nat;
      } else if (state.mode === 'predominance') {
        const pr = PAIR_PRESETS[state.pairIdx];
        const ph = state.phVal;
        const ratio = Math.pow(10, ph - pr.pKa);
        const pctHA = 100 / (1 + ratio);
        const pctA = 100 - pctHA;
        const domText = Math.abs(ph - pr.pKa) < 0.08
          ? 'تساوي $[\\mathrm{HA}] = [\\mathrm{A^-}]$'
          : (ph < pr.pKa ? 'يهيمن الحمض $\\mathrm{HA}$' : 'تهيمن القاعدة $\\mathrm{A^-}$');

        api.renderTex(sliderVal, `\\mathrm{pH} = ${ph.toFixed(2)}`);
        api.renderTex(statusEq, `\\mathrm{p}K_A = ${pr.pKa.toFixed(2)} \\;\\mid\\; \\%(\\mathrm{HA}) = ${pctHA.toFixed(1)}\\% \\;\\mid\\; \\%(\\mathrm{A^-}) = ${pctA.toFixed(1)}\\%`);

        ctx.save();
        // Top Strip (y=20..88)
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(36, 18, 608, 68);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(36, 18, 608, 68);

        const sx0 = 64, sx1 = 616;
        const toStripX = (v) => sx0 + (v / 14) * (sx1 - sx0);
        const xPKa = toStripX(pr.pKa);
        const xCur = toStripX(ph);

        // Highlight dominant side on strip
        ctx.fillStyle = ph <= pr.pKa ? 'rgba(34,211,238,0.16)' : 'rgba(52,211,153,0.16)';
        if (ph <= pr.pKa) ctx.fillRect(sx0, 24, xPKa - sx0, 56);
        else ctx.fillRect(xPKa, 24, sx1 - xPKa, 56);

        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sx0, 56); ctx.lineTo(sx1, 56); ctx.stroke();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(xPKa, 24); ctx.lineTo(xPKa, 78); ctx.stroke();

        c.drawLabel(ctx, 'حمض $\\mathrm{HA}$', sx0 + 18, 44, { color: '#67e8f9', font: 'bold 11px Cairo, sans-serif' });
        c.drawLabel(ctx, 'قاعدة $\\mathrm{A^-}$', sx1 - 18, 44, { color: '#6ee7b7', font: 'bold 11px Cairo, sans-serif', align: 'right' });
        c.drawLabel(ctx, `$\\mathrm{p}K_A=${pr.pKa.toFixed(2)}$`, xPKa, 74, { color: '#fde68a', font: 'bold 10.5px monospace', align: 'center' });

        // Bottom Plot: Distribution % Curves
        const px0 = 64, px1 = 616, pyTop = 114, pyBot = 342;
        const mapX = (v) => px0 + (v / 14) * (px1 - px0);
        const mapY = (pct) => pyBot - (pct / 100) * (pyBot - pyTop);

        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        [0, 50, 100].forEach((p) => {
          const y = mapY(p);
          ctx.beginPath(); ctx.moveTo(px0, y); ctx.lineTo(px1, y); ctx.stroke();
          c.drawLabel(ctx, `$ ${p}\\%$`, 56, y + 4, { color: p === 50 ? '#fde68a' : '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });
        });
        for (let v = 0; v <= 14; v += 2) {
          const x = mapX(v);
          ctx.beginPath(); ctx.moveTo(x, pyTop); ctx.lineTo(x, pyBot); ctx.stroke();
          c.drawLabel(ctx, `${v}`, x, 362, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'center' });
        }

        // % HA curve
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let v = 0; v <= 14; v += 0.1) {
          const y = mapY(100 / (1 + Math.pow(10, v - pr.pKa)));
          if (v === 0) ctx.moveTo(mapX(v), y); else ctx.lineTo(mapX(v), y);
        }
        ctx.stroke();

        // % A- curve
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let v = 0; v <= 14; v += 0.1) {
          const y = mapY(100 / (1 + Math.pow(10, pr.pKa - v)));
          if (v === 0) ctx.moveTo(mapX(v), y); else ctx.lineTo(mapX(v), y);
        }
        ctx.stroke();

        // Cursor vertical line & dots
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(xCur, 24); ctx.lineTo(xCur, pyBot); ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#22d3ee';
        ctx.beginPath(); ctx.arc(xCur, mapY(pctHA), 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#34d399';
        ctx.beginPath(); ctx.arc(xCur, mapY(pctA), 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(xPKa, mapY(50), 5, 0, Math.PI * 2); ctx.fill();

        c.drawLabel(ctx, '$\\mathrm{pH}$', 640, 362, { color: '#cbd5e1', font: 'bold 11px monospace', align: 'right' });
        ctx.restore();

        const elHA = hostEl.querySelector('#c5Val_pctHA');
        const elA = hostEl.querySelector('#c5Val_pctA');
        const elR = hostEl.querySelector('#c5Val_ratio');
        const elDom = hostEl.querySelector('#c5Val_dom');
        if (elHA) api.renderTex(elHA, `${pctHA.toFixed(1)}\\%`);
        if (elA) api.renderTex(elA, `${pctA.toFixed(1)}\\%`);
        if (elR) api.renderTex(elR, ratio >= 100 || ratio < 0.01 ? fmtSciTex(ratio, 2) : ratio.toFixed(2));
        if (elDom) api.setMathHtml(elDom, domText);
      } else if (state.mode === 'titration') {
        const kind = state.titrKind;
        const VE = kind === 'weak-acid' ? 15.0 : 25.0;
        const pKaRef = kind === 'weak-acid' ? 4.75 : 9.20;
        const pHE = solveTitrationPH(kind, VE);
        const curPH = solveTitrationPH(kind, state.vAdd);
        const ind = INDICATORS[state.indIdx];
        const indFits = pHE >= ind.min && pHE <= ind.max;

        api.renderTex(sliderVal, `V = ${state.vAdd.toFixed(1)}\\,\\mathrm{mL}`);
        api.renderTex(statusEq, `E(${VE.toFixed(1)}\\,\\mathrm{mL},\\; ${pHE.toFixed(2)}) \\;\\mid\\; \\mathrm{pH}_{1/2} = ${pKaRef.toFixed(2)}`);

        const px0 = 64, px1 = 626, pyTop = 30, pyBot = 340;
        const mapX = (v) => px0 + (v / 32) * (px1 - px0);
        const mapY = (ph) => pyBot - (ph / 14) * (pyBot - pyTop);

        ctx.save();
        // Indicator Virage Band
        const yIndTop = mapY(ind.max);
        const yIndBot = mapY(ind.min);
        ctx.fillStyle = ind.col;
        ctx.fillRect(px0, yIndTop, px1 - px0, yIndBot - yIndTop);
        ctx.strokeStyle = ind.stroke;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 3]);
        ctx.strokeRect(px0, yIndTop, px1 - px0, yIndBot - yIndTop);
        ctx.setLineDash([]);
        c.drawLabel(ctx, ind.nameCanvas, px1 - 10, yIndTop + 16, { color: ind.stroke, font: 'bold 10.5px Cairo, sans-serif', align: 'right' });

        // Grid lines
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        for (let ph = 0; ph <= 14; ph += 2) {
          const y = mapY(ph);
          ctx.beginPath(); ctx.moveTo(px0, y); ctx.lineTo(px1, y); ctx.stroke();
          c.drawLabel(ctx, `${ph}`, 54, y + 4, { color: '#94a3b8', font: 'bold 10px monospace', align: 'right' });
        }
        for (let v = 0; v <= 30; v += 5) {
          const x = mapX(v);
          ctx.beginPath(); ctx.moveTo(x, pyTop); ctx.lineTo(x, pyBot); ctx.stroke();
          c.drawLabel(ctx, `${v}`, x, 360, { color: '#94a3b8', font: 'bold 10px monospace', align: 'center' });
        }

        // Compute curve & derivative peak
        const pts = [];
        let maxAbsSlope = 0.01;
        for (let v = 0; v <= 32.0; v += 0.25) {
          const y = solveTitrationPH(kind, v);
          pts.push({ v, ph: y });
        }
        const slopes = pts.map((pt, i) => {
          const prev = pts[Math.max(0, i - 1)];
          const next = pts[Math.min(pts.length - 1, i + 1)];
          const dv = Math.max(0.25, next.v - prev.v);
          const s = Math.abs(next.ph - prev.ph) / dv;
          if (s > maxAbsSlope) maxAbsSlope = s;
          return s;
        });

        // Draw normalized derivative dpH/dV curve in purple from bottom
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        pts.forEach((pt, i) => {
          const normH = (slopes[i] / maxAbsSlope) * 185;
          const x = mapX(pt.v), y = pyBot - normH;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Draw pH(V) titration curve
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 3;
        ctx.beginPath();
        pts.forEach((pt, i) => {
          const x = mapX(pt.v), y = mapY(pt.ph);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Half-equivalence & Equivalence guides
        const xHalf = mapX(VE / 2), yHalf = mapY(pKaRef);
        const xE = mapX(VE), yE = mapY(pHE);

        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(xE, pyTop); ctx.lineTo(xE, pyBot); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px0, yE); ctx.lineTo(xE, yE); ctx.stroke();

        ctx.strokeStyle = '#fbbf24';
        ctx.beginPath(); ctx.moveTo(xHalf, yHalf); ctx.lineTo(xHalf, pyBot); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(px0, yHalf); ctx.lineTo(xHalf, yHalf); ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#34d399';
        ctx.beginPath(); ctx.arc(xE, yE, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.arc(xHalf, yHalf, 5, 0, Math.PI * 2); ctx.fill();

        // Live slider dot
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath(); ctx.arc(mapX(state.vAdd), mapY(curPH), 6.5, 0, Math.PI * 2); ctx.fill();

        c.drawLabel(ctx, `$E(${VE.toFixed(1)},\\; ${pHE.toFixed(2)})$`, xE + 8, yE - 8, { color: '#6ee7b7', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, `$\\mathrm{p}K_A=${pKaRef.toFixed(2)}$`, xHalf + 8, yHalf + 14, { color: '#fde68a', font: 'bold 10px monospace' });
        c.drawLabel(ctx, '$V\\;(\\mathrm{mL})$', 654, 372, { color: '#cbd5e1', font: 'bold 11px monospace', align: 'right' });
        c.drawLabel(ctx, '$\\mathrm{pH}$', 26, 22, { color: '#cbd5e1', font: 'bold 11px monospace' });
        ctx.restore();

        const elPH = hostEl.querySelector('#c5Val_titPH');
        const elE = hostEl.querySelector('#c5Val_titE');
        const elH = hostEl.querySelector('#c5Val_titHalf');
        const elInd = hostEl.querySelector('#c5Val_titInd');
        if (elPH) api.renderTex(elPH, curPH.toFixed(2));
        if (elE) api.renderTex(elE, `${VE.toFixed(1)}\\,\\mathrm{mL} \\;\\mid\\; ${pHE.toFixed(2)}`);
        if (elH) api.renderTex(elH, `${(VE / 2).toFixed(1)}\\,\\mathrm{mL} \\;\\mid\\; ${pKaRef.toFixed(2)}`);
        if (elInd) api.setMathHtml(elInd, indFits ? `ملائم ✓ ($ ${pHE.toFixed(2)} \\in [${ind.min}, ${ind.max}]$)` : 'غير ملائم ✗');
      } else {
        const dPKa = state.deltaPKa;
        const Kval = Math.pow(10, dPKa);
        const kClass = Kval >= 1e4 ? 'تفاعل كلي ($K \\ge 10^4$) ✓' : (Kval >= 1 ? 'محدود مائل للنواتج' : 'محدود (يرجح المعاكس)');

        api.renderTex(sliderVal, `\\Delta\\mathrm{p}K_A = ${dPKa >= 0 ? '+' : ''}${dPKa.toFixed(2)}`);
        api.renderTex(statusEq, `K = 10^{${dPKa.toFixed(2)}} = ${fmtSciTex(Kval, 2)}`);

        ctx.save();
        const rx = RX_PRESETS[state.rxIdx];
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(34, 22, 612, 68);
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(34, 22, 612, 68);
        c.drawLabel(ctx, `النموذج: $ ${rx.eqTex}$`, 340, 48, { color: '#e9d5ff', font: 'bold 12px Cairo, sans-serif', align: 'center' });
        c.drawLabel(ctx, 'العلاقة: $\\log_{10}(K) = \\mathrm{p}K_{A2}(\\mathrm{base}) - \\mathrm{p}K_{A1}(\\mathrm{acide})$', 340, 74, { color: '#6ee7b7', font: 'bold 11px Cairo, sans-serif', align: 'center' });

        // Logarithmic scale from -4 to +10 for log10(K) = ΔpKa
        const bx0 = 70, bx1 = 610, by = 188, bh = 54;
        const mapLogX = (lv) => bx0 + ((lv + 4) / 14) * (bx1 - bx0);
        const xZero = mapLogX(0);
        const xFour = mapLogX(4);
        const xCur = mapLogX(dPKa);

        // Zones
        ctx.fillStyle = 'rgba(244,63,94,0.14)';
        ctx.fillRect(bx0, 125, xZero - bx0, 170);
        ctx.fillStyle = 'rgba(251,191,36,0.14)';
        ctx.fillRect(xZero, 125, xFour - xZero, 170);
        ctx.fillStyle = 'rgba(52,211,153,0.16)';
        ctx.fillRect(xFour, 125, bx1 - xFour, 170);

        // Threshold lines K=1 and K=10^4
        ctx.strokeStyle = '#94a3b8';
        ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(xZero, 125); ctx.lineTo(xZero, 305); ctx.stroke();
        ctx.strokeStyle = '#34d399';
        ctx.beginPath(); ctx.moveTo(xFour, 125); ctx.lineTo(xFour, 305); ctx.stroke();
        ctx.setLineDash([]);

        c.drawLabel(ctx, '$K \\lt 1$ (منحى معاكس)', (bx0 + xZero) / 2, 146, { color: '#fda4af', font: 'bold 10.5px Cairo, sans-serif', align: 'center' });
        c.drawLabel(ctx, '$1 \\le K \\lt 10^4$', (xZero + xFour) / 2, 146, { color: '#fde68a', font: 'bold 10.5px monospace', align: 'center' });
        c.drawLabel(ctx, '$K \\ge 10^4$ (كلي!)', (xFour + bx1) / 2, 146, { color: '#6ee7b7', font: 'bold 10.5px Cairo, sans-serif', align: 'center' });

        // Dynamic bar from log10=0 to ΔpKa
        const clampedX = Math.max(bx0, Math.min(bx1, xCur));
        ctx.fillStyle = Kval >= 1e4 ? 'rgba(52,211,153,0.85)' : (Kval >= 1 ? 'rgba(251,191,36,0.85)' : 'rgba(244,63,94,0.85)');
        ctx.fillRect(Math.min(xZero, clampedX), by, Math.max(4, Math.abs(clampedX - xZero)), bh);

        c.drawLabel(ctx, `$K = ${fmtSciTex(Kval, 2)}$`, Math.max(bx0 + 60, Math.min(bx1 - 60, clampedX)), by + bh + 28, { color: '#ffffff', font: 'bold 12px monospace', align: 'center' });
        c.drawLabel(ctx, '$K = 1$', xZero, 326, { color: '#94a3b8', font: 'bold 10px monospace', align: 'center' });
        c.drawLabel(ctx, '$K = 10^4$', xFour, 326, { color: '#6ee7b7', font: 'bold 10px monospace', align: 'center' });
        ctx.restore();

        const elDP = hostEl.querySelector('#c5Val_dPKa');
        const elKp = hostEl.querySelector('#c5Val_Kpair');
        const elKc = hostEl.querySelector('#c5Val_Kclass');
        if (elDP) api.renderTex(elDP, `${dPKa >= 0 ? '+' : ''}${dPKa.toFixed(2)}`);
        if (elKp) api.renderTex(elKp, fmtSciTex(Kval, 2));
        if (elKc) api.setMathHtml(elKc, kClass);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'ke-neutral') {
        slider.min = 0; slider.max = 80; slider.step = 1; slider.value = state.tempC.toFixed(0);
      } else if (modeId === 'predominance') {
        slider.min = 0; slider.max = 14; slider.step = 0.05; slider.value = state.phVal.toFixed(2);
      } else if (modeId === 'titration') {
        slider.min = 0; slider.max = 32; slider.step = 0.2; slider.value = state.vAdd.toFixed(1);
      } else {
        slider.min = -4.0; slider.max = 10.0; slider.step = 0.05; slider.value = state.deltaPKa.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-c5-mode]');
      if (mBtn) return setMode(mBtn.dataset.c5Mode);
      const phBtn = e.target.closest('[data-c5-ph]');
      if (phBtn) {
        state.samplePH = parseFloat(phBtn.dataset.c5Ph);
        syncChrome();
        return drawFrame();
      }
      const pBtn = e.target.closest('[data-c5-pair]');
      if (pBtn) {
        state.pairIdx = Number(pBtn.dataset.c5Pair);
        state.phVal = PAIR_PRESETS[state.pairIdx].pKa;
        slider.value = state.phVal.toFixed(2);
        syncChrome();
        return drawFrame();
      }
      const tBtn = e.target.closest('[data-c5-titr]');
      if (tBtn) {
        state.titrKind = tBtn.dataset.c5Titr;
        state.vAdd = state.titrKind === 'weak-acid' ? 7.5 : 12.5;
        slider.value = state.vAdd.toFixed(1);
        syncChrome();
        return drawFrame();
      }
      const iBtn = e.target.closest('[data-c5-ind]');
      if (iBtn) {
        state.indIdx = (state.indIdx + 1) % INDICATORS.length;
        syncChrome();
        return drawFrame();
      }
      const rBtn = e.target.closest('[data-c5-rx]');
      if (rBtn) {
        state.rxIdx = Number(rBtn.dataset.c5Rx);
        const rx = RX_PRESETS[state.rxIdx];
        state.deltaPKa = rx.pKa2 - rx.pKa1;
        slider.value = state.deltaPKa.toFixed(2);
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
      state.tempC = 25;
      state.samplePH = 6.80;
      state.pairIdx = 1;
      state.phVal = 4.75;
      state.titrKind = 'weak-acid';
      state.indIdx = 2;
      state.vAdd = 7.5;
      state.rxIdx = 0;
      state.deltaPKa = 5.45;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'ke-neutral') state.tempC = v;
      else if (state.mode === 'predominance') state.phVal = v;
      else if (state.mode === 'titration') state.vAdd = v;
      else state.deltaPKa = v;
      drawFrame();
    });

    hostEl._c5SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('ke-neutral');
  }

  global.EulerAcademy.registerSimulator('chem-05', { mount });
})(window);
