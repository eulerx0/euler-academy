/**
 * Euler Academy — Interactive 4-Mode Control of Chemical Systems & Saponification Lab (Chemistry Lesson 10)
 * (1. Acid vs Acid Anhydride Kinetics & Yield: Catalytic Acceleration vs Total Reaction to 100%,
 *  2. Quantitative Yield r = m_exp / m_th & Limiting Reagent Detector via Density & Volume,
 *  3. Saponification (1:3:3:1 Triester Stoichiometry & Conductimetric Tracking sigma(t)),
 *  4. Soap Amphiphilic Action, Micelles & Precipitation in Hard Water (Ca2+, Mg2+) or Acidic Medium)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'anhydride', label: '1. الأنهيدريد مقابل الحمض', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'yield-calc', label: '2. المردود $r$ والمحدّ', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'saponification', label: '3. التصبن والمواصلة $\\sigma(t)$', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'micelle', label: '4. الميسيل وعسر الماء', activeCls: 'bg-purple-500 text-slate-950 shadow' }
  ];

  const MIX_PRESETS = {
    'alc-lim': { label: 'كحول محدّ ($V_1=20, V_2=9.0$)', V1: 20.0, V2: 9.0, mExpInit: 13.8 },
    'stoech': { label: 'متساوي المولات ($V_1=18.9, V_2=15.0$)', V1: 18.9, V2: 15.0, mExpInit: 18.4 },
    'anh-lim': { label: 'أنهيدريد محدّ ($V_1=14.0, V_2=25.0$)', V1: 14.0, V2: 25.0, mExpInit: 13.6 }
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
      mode: 'anhydride',
      condKey: 'anhydride', // 'std-acid' | 'cat-acid' | 'anhydride'
      timeMin: 12, // 0..60 min
      mixKey: 'alc-lim', // 'alc-lim' | 'stoech' | 'anh-lim'
      mExpG: 13.8, // slider in Mode 2 [0 .. mTh]
      sapSub: 'triester', // 'triester' | 'cond'
      nNaoh: 0.080, // Mode 3 triester slider [0.020 .. 0.120] mol against 0.020 mol triester
      condTime: 8.0, // Mode 3 cond slider [0 .. 40] min
      medKey: 'eau-pure', // 'eau-pure' | 'eau-dure' | 'acide'
      agitationPct: 75, // Mode 4 slider [0 .. 100]%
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
                مختبر التحكم في تطور المجموعات • الكيمياء الدرس 10
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Anhydride, Rendement, Saponification &amp; Savon (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي اصطناع الإستر بالأنهيدريد، حساب المردود $r$، التصبن $1:3:3:1$ والمواصلة $\\sigma(t)$، وعمل الصابون
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-c10-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="c10SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="c10Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="c10Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="c10PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="c10ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="c10StatusEq" class="text-xs font-bold text-emerald-300" dir="ltr"></span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="c10SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="c10SliderVal" class="text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="c10Slider" min="0" max="60" step="1" value="12" class="w-full accent-emerald-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="c10MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="c10Banner"></div>
            <div id="c10RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#c10Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#c10SubBar');
    const legend = hostEl.querySelector('#c10Legend');
    const playBtn = hostEl.querySelector('#c10PlayBtn');
    const resetBtn = hostEl.querySelector('#c10ResetBtn');
    const statusEq = hostEl.querySelector('#c10StatusEq');
    const slider = hostEl.querySelector('#c10Slider');
    const sliderLabel = hostEl.querySelector('#c10SliderLabel');
    const sliderVal = hostEl.querySelector('#c10SliderVal');
    const metricsGrid = hostEl.querySelector('#c10MetricsGrid');
    const banner = hostEl.querySelector('#c10Banner');
    const ruleBox = hostEl.querySelector('#c10RuleBox');

    function getYieldMixStats() {
      const p = MIX_PRESETS[state.mixKey];
      const nAnh = (1.08 * p.V1) / 102;
      const nAlc = (0.80 * p.V2) / 60;
      const xMax = Math.min(nAnh, nAlc);
      const mTh = xMax * 102; // ester = ethanoate de propyle M=102 g/mol
      const lim = Math.abs(nAnh - nAlc) < 1e-3 ? 'ستكيومتري (معاً)' : nAlc < nAnh ? 'البروبان-1-ول' : 'أنهيدريد الإيثانويك';
      return { nAnh, nAlc, xMax, mTh, lim, V1: p.V1, V2: p.V2 };
    }

    function stopAnim() {
      if (state.rafId) {
        global.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
      state.playing = false;
      playBtn.textContent = '▶ تشغيل المحاكاة';
      playBtn.className = 'px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition';
    }

    function stepAnim(ts) {
      if (!state.playing || !canvas.isConnected) {
        stopAnim();
        return;
      }
      const dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
      state.lastTs = ts;

      if (state.mode === 'anhydride') {
        state.timeMin += dt * 12;
        if (state.timeMin > 60) state.timeMin = 0;
        slider.value = Math.round(state.timeMin);
      } else if (state.mode === 'yield-calc') {
        const { mTh } = getYieldMixStats();
        state.mExpG += dt * (mTh * 0.25);
        if (state.mExpG > mTh) state.mExpG = 0;
        slider.value = state.mExpG.toFixed(1);
      } else if (state.mode === 'saponification') {
        if (state.sapSub === 'triester') {
          state.nNaoh += dt * 0.025;
          if (state.nNaoh > 0.12) state.nNaoh = 0.02;
          slider.value = state.nNaoh.toFixed(3);
        } else {
          state.condTime += dt * 8;
          if (state.condTime > 40) state.condTime = 0;
          slider.value = state.condTime.toFixed(1);
        }
      } else {
        state.agitationPct += dt * 28;
        if (state.agitationPct > 100) state.agitationPct = 0;
        slider.value = Math.round(state.agitationPct);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-c10-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'anhydride') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">طريقة الاصطناع ($n_0=0.20\\,\\mathrm{mol}$):</span>
          <button type="button" data-c10-cond="std-acid" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.condKey === 'std-acid' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">حمض + كحول ($\\rightleftharpoons$ بطيء)</button>
          <button type="button" data-c10-cond="cat-acid" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.condKey === 'cat-acid' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">حمض + كحول + حفاز $\\mathrm{H_3O^+}$</button>
          <button type="button" data-c10-cond="anhydride" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.condKey === 'anhydride' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">أنهيدريد الحمض + كحول ($\\longrightarrow$ كلي)</button>
        `;
        legend.innerHTML = `
          <span>نسبة التقدم <bdi class="math-inline" dir="ltr">$\\tau(t) = \\frac{x(t)}{x_{\\max}}$</bdi> بدلالة الزمن $t$ — مقارنة الحفاز بتعويض المتفاعل</span>
          <span class="text-emerald-300 font-semibold" dir="ltr">$t \\in [0,\\; 60\\,\\mathrm{min}]$</span>
        `;
        sliderLabel.innerHTML = 'اللحظة الزمنية $t$ (دقيقة):';
        metricsGrid.innerHTML = [
          metricCard('نوع التحول:', 'c10Val_type', 'سريع وكلي ($\\to$)', 'text-emerald-300'),
          metricCard('التقدم الحالي <bdi class="math-inline" dir="ltr">$x(t)$</bdi>:', 'c10Val_xt', '$0.190\\,\\mathrm{mol}$', 'text-cyan-300'),
          metricCard('النسبة اللحظية <bdi class="math-inline" dir="ltr">$x/x_{\\max}$</bdi>:', 'c10Val_pct', '$95.0\\%$', 'text-amber-300'),
          metricCard('الناتج الثانوي:', 'c10Val_sec', '$\\mathrm{R-COOH}$', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>⚗️</span> <span>الحفاز $\\mathrm{H_3O^+}$ يسرّع الأسترة فقط عند $67\\%$؛ أما تعويض الحمض بـ<b>أنهيدريد الحمض</b> فيُغيّر المعادلة ($\\longrightarrow$) ويُعطي مردوداً نظرياً <b>$100\\%$</b> لعدم تشكل الماء!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلة بالسهم الواحد وخصائصها:</b><br/>
          <bdi class="math-inline" dir="ltr">$\\mathrm{R-CO-O-CO-R} + \\mathrm{R'-OH} \\longrightarrow \\mathrm{R-COO-R'} + \\mathrm{R-COOH}$</bdi>. ممنوع إضافة الماء لأنه يحلمئ الأنهيدريد!
        `;
      } else if (state.mode === 'yield-calc') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">خليط اصطناع إيثانوات البروبيل ($M_E=102$):</span>
          ${Object.entries(MIX_PRESETS).map(([k, p]) => `
            <button type="button" data-c10-mix="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.mixKey === k ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>حساب $n_0 = \\frac{d\\cdot \\rho_{\\mathrm{eau}}\\cdot V}{M}$ وتعيين $x_{\\max}$ لاستنتاج $m_{\\mathrm{th}}$ ومردود الفصل $r$</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$d_{\\mathrm{anh}}=1.08 \\;\\mid\\; d_{\\mathrm{alc}}=0.80$</span>
        `;
        sliderLabel.innerHTML = 'الكتلة التجريبية المفصولة $m_{\\mathrm{exp}}$ ($\\mathrm{g}$):';
        metricsGrid.innerHTML = [
          metricCard('المتفاعل المحدّ:', 'c10Val_lim', 'البروبان-1-ول', 'text-rose-300'),
          metricCard('التقدم الأقصى <bdi class="math-inline" dir="ltr">$x_{\\max}$</bdi>:', 'c10Val_xmax', '$0.120\\,\\mathrm{mol}$', 'text-amber-300'),
          metricCard('الكتلة النظرية <bdi class="math-inline" dir="ltr">$m_{\\mathrm{th}}$</bdi>:', 'c10Val_mth', '$12.24\\,\\mathrm{g}$', 'text-cyan-300'),
          metricCard('المردود التجريبي $r$:', 'c10Val_rend', '$90.0\\%$', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>📐</span> <span>خطأ قاتل في الوطني: استخراج $m_{\\mathrm{th}}$ دون فحص أي المتفاعلين أصغر كميةً! تحوّل أولاً كل حجم $V$ إلى $n_0 = \\frac{d\\cdot\\rho\\cdot V}{M}$.</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>سلسلة الحساب الدقيق للمردود:</b><br/>
          <bdi class="math-inline" dir="ltr">$r = \\frac{m_{\\mathrm{exp}}}{m_{\\mathrm{th}}} = \\frac{m_{\\mathrm{exp}}}{x_{\\max}\\cdot M(E)}$</bdi>. وضياع جزء من $m_{\\mathrm{exp}}$ أثناء التسخين بالارتداد والتقطير المجزأ يفسر كون $r \\lt 100\\%$.
        `;
      } else if (state.mode === 'saponification') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">دراسة التصبن:</span>
          <button type="button" data-c10-sap="triester" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.sapSub === 'triester' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">1. ثلاثي الإستر ($1:3:3:1$)</button>
          <button type="button" data-c10-sap="cond" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.sapSub === 'cond' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">2. التتبع بالمواصلة $\\sigma(t)$</button>
        `;
        if (state.sapSub === 'triester') {
          legend.innerHTML = `
            <span>تصبن $0.020\\,\\mathrm{mol}$ من ثلاثي الأوليين ($M=884$) مع تغيير $n_0(\\mathrm{HO^-})$ ومقارنة $n_0(\\mathrm{HO^-})/3$</span>
            <span class="text-amber-300 font-semibold" dir="ltr">$n_{\\mathrm{th}}(\\mathrm{savon}) = 3\\,x_{\\max}$</span>
          `;
          sliderLabel.innerHTML = 'كمية مادة هيدروكسيد الصوديوم $n_0(\\mathrm{HO^-})$ ($\\mathrm{mol}$):';
          metricsGrid.innerHTML = [
            metricCard('اختبار المحد <bdi class="math-inline" dir="ltr">$n_0(\\mathrm{HO^-})/3$</bdi>:', 'c10Val_ratio', '$0.027\\,\\mathrm{mol}$', 'text-cyan-300'),
            metricCard('المتفاعل المحدّ:', 'c10Val_saplim', 'ثلاثي الأوليين', 'text-rose-300'),
            metricCard('كمية الصابون <bdi class="math-inline" dir="ltr">$3x_{\\max}$</bdi>:', 'c10Val_nsav', '$0.060\\,\\mathrm{mol}$', 'text-amber-300'),
            metricCard('الكتلة النظرية للصابون:', 'c10Val_msav', '$18.24\\,\\mathrm{g}$', 'text-emerald-300')
          ].join('');
          banner.innerHTML = `
            <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
              <span>🧼</span> <span>حذارِ! عندما يكون <bdi class="math-inline" dir="ltr">$n_0(\\mathrm{HO^-}) \\lt 0.060\\,\\mathrm{mol}$</bdi> تصبح الصودا محدّة ($x_{\\max}=n_0/3$) ويبقى زيت غير متفاعل؛ والعتبة هي $3 \\times 0.020$!</span>
            </div>
          `;
          ruleBox.innerHTML = `
            <b>بروتوكول التصبن الكلي:</b><br/>
            الإيثانول <b>مذيب مشترك</b> (خارج المعادلة) + تسخين بالارتداد لتسريع التفاعل الكلي + تمليح بـ $\\mathrm{NaCl}$ مشبع لترسيب الصابون ثم الترشيح بـ <code>Büchner</code>.
          `;
        } else {
          legend.innerHTML = `
            <span>تناقص المواصلة $\\sigma(t)$ عند حلمأة إيثانوات الإيثيل ($C=10\\,\\mathrm{mol/m^3}$) لضعف $\\lambda_{\\mathrm{CH_3COO^-}}$ مقارنة بـ $\\lambda_{\\mathrm{HO^-}}$</span>
            <span class="text-cyan-300 font-semibold" dir="ltr">$\\sigma: 249 \\to 91\\,\\mathrm{mS/m}$</span>
          `;
          sliderLabel.innerHTML = 'اللحظة الزمنية $t$ (دقيقة):';
          metricsGrid.innerHTML = [
            metricCard('المواصلة اللحظية $\\sigma(t)$:', 'c10Val_sig', '$170\\,\\mathrm{mS/m}$', 'text-cyan-300'),
            metricCard('التقدم الحالي <bdi class="math-inline" dir="ltr">$x(t)$</bdi>:', 'c10Val_xsig', '$1.00\\,\\mathrm{mmol}$', 'text-amber-300'),
            metricCard('نسبة التقدم <bdi class="math-inline" dir="ltr">$x/x_{\\max}$</bdi>:', 'c10Val_tausig', '$50.0\\%$', 'text-emerald-300'),
            metricCard('النهاية غير المنعدمة $\\sigma_f$:', 'c10Val_sigf', '$91\\,\\mathrm{mS/m}$', 'text-purple-300')
          ].join('');
          banner.innerHTML = `
            <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
              <span>⚡</span> <span>تنخفض المواصلة لأن $\\lambda_{\\mathrm{HO^-}}=19.9 \\gt \\lambda_{\\mathrm{CH_3COO^-}}=4.1$، لكنها <b>لا تنعدم</b> لبقاء $\\mathrm{Na^+}$ وأيونات الكربوكسيلات!</span>
            </div>
          `;
          ruleBox.innerHTML = `
            <b>قانون التتبع الخطي بالمواصلة:</b><br/>
            <bdi class="math-inline" dir="ltr">$x(t) = x_{\\max}\\cdot\\frac{\\sigma_0 - \\sigma(t)}{\\sigma_0 - \\sigma_f}$</bdi> حيث $\\sigma_0 = 249\\,\\mathrm{mS/m}$ و$\\sigma_f = 91\\,\\mathrm{mS/m}$ وزمن نصف التفاعل $t_{1/2} = 8.0\\,\\mathrm{min}$.
          `;
        }
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">وسط الغسل المستعمل:</span>
          <button type="button" data-c10-med="eau-pure" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.medKey === 'eau-pure' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">ماء نقي دافئ (فعال)</button>
          <button type="button" data-c10-med="eau-dure" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.medKey === 'eau-dure' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">ماء عسر ($\\mathrm{Ca^{2+}},\\; \\mathrm{Mg^{2+}}$)</button>
          <button type="button" data-c10-med="acide" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.medKey === 'acide' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">وسط حمضي ($\\mathrm{pH} \\lt 4.8$)</button>
        `;
        legend.innerHTML = `
          <span>تفاعل البنية الأمفيليكية للصابون (رأس محب للماء $-\\mathrm{COO^-}$ وذيل كاره للماء $-\\mathrm{R}$) مع بقعة الدهن</span>
          <span class="text-purple-300 font-semibold">الميسيل والأثر الكاره للماء</span>
        `;
        sliderLabel.innerHTML = 'تقدم عملية الفرك والتحريك ($\\%$):';
        metricsGrid.innerHTML = [
          metricCard('نوع الوسط:', 'c10Val_med', 'ماء نقي', 'text-purple-300'),
          metricCard('حالة الصابون:', 'c10Val_sstat', 'أيونات حرة نشطة', 'text-emerald-300'),
          metricCard('انتزاع الدهن:', 'c10Val_clean', '$75\\%$', 'text-cyan-300'),
          metricCard('الناتج المترسب:', 'c10Val_prec', 'لا يوجد ($0\\%$)', 'text-amber-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🫧</span> <span>يفقد الصابون قدرته المنظفة في <b>الماء العسر</b> ($\\mathrm{Ca^{2+}},\\mathrm{Mg^{2+}}$) لترسبه ككربوكسيلات الكالسيوم، وفي <b>الوسط الحمضي</b> لتكون $\\mathrm{RCOOH}$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>آلية التنظيف بالميسيلات (<code>Micelles</code>):</b><br/>
          تغوص الذيول $-\\mathrm{R}$ الكارهة للماء داخل الدهن وتبقى الرؤوس $-\\mathrm{COO^-}$ نحو الماء؛ وبفعل التنافر الكهربائي السلبي تتفكك البقعة وتُجرف بالماء.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'anhydride') {
        const n0 = 0.20;
        const fnStd = (t) => 0.667 * n0 * (1 - Math.exp(-0.045 * t));
        const fnCat = (t) => 0.667 * n0 * (1 - Math.exp(-0.14 * t));
        const fnAnh = (t) => 1.00 * n0 * (1 - Math.exp(-0.26 * t));

        const plane = c.createPlane(W, H, { originX: 64, originY: 326, scaleX: 9.4, scaleY: 1120 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 60, xStep: 10, yMin: 0, yMax: 0.22, yStep: 0.05 });
        c.drawLine(ctx, plane, 0, 0, 61, 0, { color: '#64748b', lineWidth: 1.5 });
        c.drawLine(ctx, plane, 0, 0, 0, 0.23, { color: '#64748b', lineWidth: 1.5 });

        // Asymptotes 100% (0.200 mol) and 66.7% (0.133 mol)
        c.drawLine(ctx, plane, 0, n0, 60, n0, { color: '#10b981', lineWidth: 1.4, dash: [6, 4] });
        c.drawLabel(ctx, '$100\\%\\;(x_{\\max} = 0.200\\,\\mathrm{mol})$', plane.toPxX(35), plane.toPxY(n0) - 9, { color: '#6ee7b7', font: 'bold 10px monospace' });
        c.drawLine(ctx, plane, 0, 0.1333, 60, 0.1333, { color: '#fbbf24', lineWidth: 1.3, dash: [5, 4] });
        c.drawLabel(ctx, '$66.7\\%\\;(0.133\\,\\mathrm{mol})$', plane.toPxX(41), plane.toPxY(0.1333) + 14, { color: '#fde68a', font: 'bold 9.5px monospace' });

        c.plotCurve(ctx, plane, fnStd, 0, 60, {
          color: '#f59e0b',
          lineWidth: state.condKey === 'std-acid' ? 3.2 : 1.7,
          dash: state.condKey === 'std-acid' ? null : [4, 4],
          step: 0.6
        });
        c.plotCurve(ctx, plane, fnCat, 0, 60, {
          color: '#22d3ee',
          lineWidth: state.condKey === 'cat-acid' ? 3.2 : 1.7,
          dash: state.condKey === 'cat-acid' ? null : [4, 4],
          step: 0.6
        });
        c.plotCurve(ctx, plane, fnAnh, 0, 60, {
          color: '#10b981',
          lineWidth: state.condKey === 'anhydride' ? 3.2 : 1.7,
          dash: state.condKey === 'anhydride' ? null : [4, 4],
          step: 0.6
        });

        const t0 = state.timeMin;
        const activeFn = state.condKey === 'std-acid' ? fnStd : state.condKey === 'cat-acid' ? fnCat : fnAnh;
        const xVal = activeFn(t0);
        c.drawPoint(ctx, plane, t0, xVal, { fill: '#f43f5e', radius: 5.5, stroke: '#ffffff' });
        c.drawLabel(ctx, `$x(${t0.toFixed(0)}) = ${xVal.toFixed(3)}\\,\\mathrm{mol}$`, Math.min(plane.toPxX(t0) + 10, W - 175), plane.toPxY(xVal) - 8, { color: '#ffffff', font: 'bold 10px monospace' });
        c.drawLabel(ctx, '$x\\;(\\mathrm{mol})$', 12, 24, { color: '#cbd5e1', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\mathrm{min})$', W - 20, plane.originY + 22, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(sliderVal, `t = ${t0.toFixed(0)}\\,\\mathrm{min}`);
        const pct = (xVal / n0) * 100;
        api.setMathHtml(
          statusEq,
          state.condKey === 'anhydride'
            ? `أنهيدريد + كحول $\\longrightarrow$ كلي ($x=${xVal.toFixed(3)},\\; ${pct.toFixed(1)}\\%$)`
            : `حمض + كحول $\\rightleftharpoons$ توازن ($ ${pct.toFixed(1)}\\%$ / حد $66.7\\%$)`
        );
        api.setMathHtml(hostEl.querySelector('#c10Val_type'), state.condKey === 'anhydride' ? 'سريع وكلي ($\\to$)' : state.condKey === 'cat-acid' ? 'مسرّع ومحدود' : 'بطيء ومحدود');
        api.renderTex(hostEl.querySelector('#c10Val_xt'), `${xVal.toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c10Val_pct'), `${pct.toFixed(1)}\\%`);
        api.setMathHtml(hostEl.querySelector('#c10Val_sec'), state.condKey === 'anhydride' ? '$\\mathrm{R-COOH}$' : '$\\mathrm{H_2O}$ (مذيب عكسي)');
      } else if (state.mode === 'yield-calc') {
        const st = getYieldMixStats();
        const mExp = Math.min(st.mTh, state.mExpG);
        const rPct = st.mTh > 0 ? (mExp / st.mTh) * 100 : 0;

        // Left: Reactant moles comparison (x: 0.1..1.4) | Right: Theoretical vs Experimental mass & Yield Gauge
        const plane = c.createPlane(W, H, { originX: 60, originY: 325, scaleX: 195, scaleY: 500 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 2.9, xStep: 0.5, yMin: 0, yMax: 0.52, yStep: 0.1 });

        const bars = [
          { x: 0.22, lbl: '$n_0(\\mathrm{Anh})$', val: st.nAnh, col: '#fbbf24' },
          { x: 0.62, lbl: '$n_0(\\mathrm{Alc})$', val: st.nAlc, col: '#22d3ee' },
          { x: 1.02, lbl: '$x_{\\max}$', val: st.xMax, col: '#f43f5e' }
        ];
        bars.forEach((b) => {
          const topY = plane.toPxY(Math.min(0.50, b.val));
          const botY = plane.toPxY(0);
          ctx.fillStyle = b.col;
          ctx.globalAlpha = 0.78;
          ctx.fillRect(plane.toPxX(b.x), topY, 0.24 * 195, botY - topY);
          ctx.globalAlpha = 1;
          c.drawLabel(ctx, b.lbl, plane.toPxX(b.x + 0.12), botY + 18, { color: b.col, font: 'bold 10px monospace', align: 'center' });
          c.drawLabel(ctx, b.val.toFixed(3), plane.toPxX(b.x + 0.12), topY - 8, { color: b.col, font: 'bold 10px monospace', align: 'center' });
        });

        // Right Mass comparison bar & Yield % gauge (pixel coordinates for clean layout)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.fillRect(390, 56, 260, 260);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(390, 56, 260, 260);

        c.drawLabel(ctx, 'مقارنة الكتلتين ($\\mathrm{g}$)', 520, 82, { color: '#cbd5e1', font: 'bold 11.5px Cairo, sans-serif', align: 'center' });

        // m_th bar
        const maxBarW = 200;
        ctx.fillStyle = 'rgba(34, 211, 238, 0.25)';
        ctx.fillRect(420, 108, maxBarW, 28);
        ctx.strokeStyle = '#22d3ee';
        ctx.strokeRect(420, 108, maxBarW, 28);
        c.drawLabel(ctx, `$m_{\\mathrm{th}} = ${st.mTh.toFixed(2)}\\,\\mathrm{g}\\;(100\\%)$`, 426, 126, { color: '#bae6fd', font: 'bold 10.5px monospace' });

        // m_exp bar scaled by rPct
        const expW = Math.max(2, (rPct / 100) * maxBarW);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.72)';
        ctx.fillRect(420, 154, expW, 28);
        ctx.strokeStyle = '#10b981';
        ctx.strokeRect(420, 154, maxBarW, 28);
        c.drawLabel(ctx, `$m_{\\mathrm{exp}} = ${mExp.toFixed(2)}\\,\\mathrm{g}$`, 426, 172, { color: '#ffffff', font: 'bold 10.5px monospace' });

        // Large Yield Display
        c.drawLabel(ctx, `المردود $r = ${rPct.toFixed(1)}\\%$`, 520, 232, { color: rPct >= 80 ? '#34d399' : '#fde68a', font: 'bold 15px Cairo, sans-serif', align: 'center' });
        c.drawLabel(ctx, `الضياع (التقطير) $= ${(st.mTh - mExp).toFixed(2)}\\,\\mathrm{g}$`, 520, 264, { color: '#fda4af', font: 'bold 10.5px Cairo, sans-serif', align: 'center' });

        api.renderTex(sliderVal, `m_{\\mathrm{exp}} = ${mExp.toFixed(1)}\\,\\mathrm{g} \\;/\\; ${st.mTh.toFixed(2)}\\,\\mathrm{g}`);
        api.renderTex(statusEq, `x_{\\max} = ${st.xMax.toFixed(3)}\\,\\mathrm{mol} \\;\\mid\\; m_{\\mathrm{th}} = ${st.mTh.toFixed(2)}\\,\\mathrm{g} \\;\\mid\\; r = ${rPct.toFixed(1)}\\%`);
        hostEl.querySelector('#c10Val_lim').textContent = st.lim;
        api.renderTex(hostEl.querySelector('#c10Val_xmax'), `${st.xMax.toFixed(3)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c10Val_mth'), `${st.mTh.toFixed(2)}\\,\\mathrm{g}`);
        api.renderTex(hostEl.querySelector('#c10Val_rend'), `${rPct.toFixed(1)}\\%`);
      } else if (state.mode === 'saponification') {
        if (state.sapSub === 'triester') {
          const nTri0 = 0.020;
          const nHo0 = state.nNaoh;
          const xMax = Math.min(nTri0, nHo0 / 3);
          const triRem = nTri0 - xMax;
          const hoRem = nHo0 - 3 * xMax;
          const nSavon = 3 * xMax;
          const nGly = xMax;
          const mSavon = nSavon * 304;
          const limTxt = Math.abs(nTri0 - nHo0 / 3) < 1e-4 ? 'خليط متكافئ (معاً)' : (nHo0 / 3) < nTri0 ? 'الصودا $\\mathrm{HO^-}$ (نقص!)' : 'ثلاثي الأوليين';

          const plane = c.createPlane(W, H, { originX: 68, originY: 325, scaleX: 145, scaleY: 3800 });
          c.drawGrid(ctx, plane, { xMin: 0, xMax: 3.9, xStep: 1, yMin: 0, yMax: 0.072, yStep: 0.015 });

          const items = [
            { x: 0.25, lbl: 'ثلاثي الإستر', val: triRem, col: '#f43f5e' },
            { x: 1.15, lbl: '$\\mathrm{HO^-}$', val: hoRem, col: '#38bdf8' },
            { x: 2.05, lbl: 'صابون ($3x$)', val: nSavon, col: '#10b981' },
            { x: 2.95, lbl: 'غليسيرول ($x$)', val: nGly, col: '#fbbf24' }
          ];
          items.forEach((it) => {
            const topY = plane.toPxY(Math.min(0.070, it.val));
            const botY = plane.toPxY(0);
            ctx.fillStyle = it.col;
            ctx.globalAlpha = 0.78;
            ctx.fillRect(plane.toPxX(it.x), topY, 0.55 * 145, botY - topY);
            ctx.globalAlpha = 1;
            c.drawLabel(ctx, it.lbl, plane.toPxX(it.x + 0.275), botY + 18, { color: it.col, font: 'bold 10px Cairo, sans-serif', align: 'center' });
            c.drawLabel(ctx, it.val.toFixed(3), plane.toPxX(it.x + 0.275), topY - 8, { color: it.col, font: 'bold 10px monospace', align: 'center' });
          });

          c.drawLine(ctx, plane, 0, 0.060, 3.85, 0.060, { color: '#34d399', lineWidth: 1.3, dash: [5, 4] });
          c.drawLabel(ctx, 'سقف الصابون $= 3 \\times 0.020 = 0.060\\,\\mathrm{mol}$', plane.toPxX(1.30), plane.toPxY(0.060) - 9, { color: '#6ee7b7', font: 'bold 10px Cairo, sans-serif' });

          api.renderTex(sliderVal, `n_0(\\mathrm{HO^-}) = ${nHo0.toFixed(3)}\\,\\mathrm{mol}`);
          api.renderTex(statusEq, `x_{\\max} = ${xMax.toFixed(3)}\\,\\mathrm{mol} \\;\\mid\\; n(\\mathrm{savon}) = 3x_{\\max} = ${nSavon.toFixed(3)}\\,\\mathrm{mol}`);
          api.renderTex(hostEl.querySelector('#c10Val_ratio'), `${(nHo0 / 3).toFixed(3)}\\,\\mathrm{mol}`);
          api.setMathHtml(hostEl.querySelector('#c10Val_saplim'), limTxt);
          api.renderTex(hostEl.querySelector('#c10Val_nsav'), `${nSavon.toFixed(3)}\\,\\mathrm{mol}`);
          api.renderTex(hostEl.querySelector('#c10Val_msav'), `${mSavon.toFixed(2)}\\,\\mathrm{g}`);
        } else {
          // sigma(t) conductimetric decay from 249 to 91 mS/m with half-reaction at t_1/2 = 8.0 min
          const s0 = 249.0;
          const sf = 91.0;
          const kRate = Math.LN2 / 8.0; // t_1/2 = 8.0 min exact!
          const fnSigma = (t) => sf + (s0 - sf) * Math.exp(-kRate * t);

          const plane = c.createPlane(W, H, { originX: 66, originY: 325, scaleX: 14.2, scaleY: 0.96 });
          c.drawGrid(ctx, plane, { xMin: 0, xMax: 40, xStep: 5, yMin: 0, yMax: 280, yStep: 50 });
          c.drawLine(ctx, plane, 0, 0, 41, 0, { color: '#64748b', lineWidth: 1.5 });
          c.drawLine(ctx, plane, 0, 0, 0, 285, { color: '#64748b', lineWidth: 1.5 });

          c.drawLine(ctx, plane, 0, sf, 40, sf, { color: '#c084fc', lineWidth: 1.4, dash: [6, 4] });
          c.drawLabel(ctx, '$\\sigma_f = 91\\,\\mathrm{mS/m}\\;(\\mathrm{Na^+}$ و $\\mathrm{CH_3COO^-})$', plane.toPxX(15), plane.toPxY(sf) + 15, { color: '#e9d5ff', font: 'bold 10px Cairo, sans-serif' });

          c.drawLine(ctx, plane, 0, 170, 8.0, 170, { color: '#fbbf24', lineWidth: 1.1, dash: [3, 3] });
          c.drawLine(ctx, plane, 8.0, 0, 8.0, 170, { color: '#fbbf24', lineWidth: 1.1, dash: [3, 3] });
          c.drawLabel(ctx, '$t_{1/2} = 8.0\\,\\mathrm{min}$', plane.toPxX(8.4), plane.toPxY(22), { color: '#fde68a', font: 'bold 10px monospace' });

          c.plotCurve(ctx, plane, fnSigma, 0, 40, { color: '#22d3ee', lineWidth: 2.8, step: 0.4 });

          const tNow = state.condTime;
          const sigNow = fnSigma(tNow);
          const frac = (s0 - sigNow) / (s0 - sf);
          const xMmol = 2.0 * frac;

          c.drawPoint(ctx, plane, tNow, sigNow, { fill: '#f59e0b', radius: 5.5, stroke: '#ffffff' });
          c.drawLabel(ctx, `$\\sigma=${sigNow.toFixed(1)}\\,\\mathrm{mS/m}$`, Math.min(plane.toPxX(tNow) + 10, W - 155), plane.toPxY(sigNow) - 10, { color: '#ffffff', font: 'bold 10px monospace' });
          c.drawLabel(ctx, '$\\sigma\\;(\\mathrm{mS/m})$', 12, 24, { color: '#67e8f9', font: 'bold 10.5px monospace' });
          c.drawLabel(ctx, '$t\\;(\\mathrm{min})$', W - 20, plane.originY + 22, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

          api.renderTex(sliderVal, `t = ${tNow.toFixed(1)}\\,\\mathrm{min}`);
          api.renderTex(statusEq, `\\sigma = ${sigNow.toFixed(1)}\\,\\mathrm{mS/m} \\;\\mid\\; x = ${xMmol.toFixed(2)}\\,\\mathrm{mmol}\\;(${(frac * 100).toFixed(1)}\\%)`);
          api.renderTex(hostEl.querySelector('#c10Val_sig'), `${sigNow.toFixed(1)}\\,\\mathrm{mS/m}`);
          api.renderTex(hostEl.querySelector('#c10Val_xsig'), `${xMmol.toFixed(2)}\\,\\mathrm{mmol}`);
          api.renderTex(hostEl.querySelector('#c10Val_tausig'), `${(frac * 100).toFixed(1)}\\%`);
          api.renderTex(hostEl.querySelector('#c10Val_sigf'), '91.0\\,\\mathrm{mS/m}');
        }
      } else {
        // Mode 4: Soap Amphiphile Action, Micelle vs Hard Water / Acidic Precipitation
        const ag = state.agitationPct / 100;

        // Fabric substrate at bottom
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(40, 290, 600, 62);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(40, 290, 600, 62);
        c.drawLabel(ctx, 'نسيج / ليف نسيجي', 340, 326, { color: '#94a3b8', font: 'bold 11.5px Cairo, sans-serif', align: 'center' });

        if (state.medKey === 'eau-pure') {
          // Grease lifts linearly with agitation
          const liftY = 278 - ag * 118;
          const cx = 340;
          const cy = liftY;

          // Grease sphere
          ctx.beginPath();
          ctx.arc(cx, cy, 42, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#fbbf24';
          ctx.stroke();
          c.drawLabel(ctx, 'بقعة دهن', cx, cy + 4, { color: '#fef3c7', font: 'bold 11px Cairo, sans-serif', align: 'center' });

          // 12 radial soap amphiphilic ions attaching as agitation builds
          const numAttach = Math.max(2, Math.round(ag * 12));
          for (let i = 0; i < numAttach; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const xIn = cx + Math.cos(ang) * 34;
            const yIn = cy + Math.sin(ang) * 34;
            const xOut = cx + Math.cos(ang) * 74;
            const yOut = cy + Math.sin(ang) * 74;
            ctx.beginPath();
            ctx.moveTo(xIn, yIn);
            ctx.lineTo(xOut, yOut);
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.4;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(xOut, yOut, 8, 0, Math.PI * 2);
            ctx.fillStyle = '#0ea5e9';
            ctx.fill();
            ctx.strokeStyle = '#e0f2fe';
            ctx.lineWidth = 1.2;
            ctx.stroke();
            c.drawLabel(ctx, '$-$', xOut, yOut + 3.5, { color: '#ffffff', font: 'bold 10px monospace', align: 'center' });
          }

          c.drawLabel(
            ctx,
            ag > 0.55 ? 'انفصال الميسيل في الطور المائي $\\longrightarrow$ تنظيف!' : 'امتزاز الذيول الكارهة للماء ($-\\mathrm{R}$) في الدهن...',
            340,
            42,
            { color: '#6ee7b7', font: 'bold 12px Cairo, sans-serif', align: 'center' }
          );
          hostEl.querySelector('#c10Val_med').textContent = 'ماء نقي';
          hostEl.querySelector('#c10Val_sstat').textContent = 'أيونات نشطة';
          api.renderTex(hostEl.querySelector('#c10Val_clean'), `${Math.round(ag * 100)}\\%`);
          api.setMathHtml(hostEl.querySelector('#c10Val_prec'), '$0\\%$ (ذواب كلياً)');
        } else {
          // Grease stays stuck at fabric surface (y=276)!
          const cx = 340;
          const cy = 266;
          ctx.beginPath();
          ctx.arc(cx, cy, 42, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#fbbf24';
          ctx.stroke();
          c.drawLabel(ctx, 'دهن ملتصق', cx, cy + 4, { color: '#fef3c7', font: 'bold 10.5px Cairo, sans-serif', align: 'center' });

          const count = 4 + Math.round(ag * 4);
          for (let i = 0; i < count; i++) {
            const px = 90 + i * 70;
            const py = 115 + (i % 2) * 38;
            if (state.medKey === 'eau-dure') {
              // Precipitate clump: (RCOO)2Ca
              ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
              ctx.beginPath();
              ctx.arc(px, py, 10, 0, Math.PI * 2);
              ctx.fill();
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(px - 22, py - 8);
              ctx.lineTo(px, py);
              ctx.lineTo(px + 22, py + 8);
              ctx.stroke();
              c.drawLabel(ctx, '$\\mathrm{Ca^{2+}}$', px, py - 14, { color: '#fde68a', font: 'bold 9.5px monospace', align: 'center' });
            } else {
              // Fatty acid R-COOH clump
              ctx.fillStyle = 'rgba(244, 63, 94, 0.85)';
              ctx.beginPath();
              ctx.arc(px, py, 9, 0, Math.PI * 2);
              ctx.fill();
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(px - 24, py);
              ctx.lineTo(px, py);
              ctx.stroke();
              c.drawLabel(ctx, '$\\mathrm{R-COOH}$', px, py - 14, { color: '#fda4af', font: 'bold 9.5px monospace', align: 'center' });
            }
          }

          c.drawLabel(
            ctx,
            state.medKey === 'eau-dure'
              ? 'ترسب $(\\mathrm{R-COO})_2\\mathrm{Ca}$ غير ذواب $\\implies$ فقدان الرغوة والفعالية!'
              : 'برتنة إلى $\\mathrm{R-COOH}$ غير ذواب $\\implies$ يفقد الصابون قدرته المنظفة!',
            340,
            42,
            { color: '#fda4af', font: 'bold 11.5px Cairo, sans-serif', align: 'center' }
          );
          api.setMathHtml(hostEl.querySelector('#c10Val_med'), state.medKey === 'eau-dure' ? 'ماء عسر $\\mathrm{Ca^{2+}}$' : 'وسط حمضي');
          api.setMathHtml(hostEl.querySelector('#c10Val_sstat'), state.medKey === 'eau-dure' ? 'ترسب $(\\mathrm{RCOO})_2\\mathrm{Ca}$' : 'تحول لـ $\\mathrm{R-COOH}$');
          api.setMathHtml(hostEl.querySelector('#c10Val_clean'), `$ ${Math.max(4, Math.round(12 * (1 - ag * 0.7)))}\\%$ (ضعيف!)`);
          api.renderTex(hostEl.querySelector('#c10Val_prec'), `${Math.round(65 + ag * 32)}\\%`);
        }

        api.renderTex(sliderVal, `${Math.round(state.agitationPct)}\\%`);
        api.setMathHtml(
          statusEq,
          state.medKey === 'eau-pure'
            ? `تكون الميسيل ($ ${Math.round(state.agitationPct)}\\%$) $\\longrightarrow$ انتزاع الدهن`
            : state.medKey === 'eau-dure'
              ? '$\\mathrm{Ca^{2+}/Mg^{2+}} + 2\\,\\mathrm{R-COO^-} \\longrightarrow (\\mathrm{RCOO})_2\\mathrm{Ca}(s)$'
              : '$\\mathrm{R-COO^-} + \\mathrm{H_3O^+} \\longrightarrow \\mathrm{R-COOH}(s) + \\mathrm{H_2O}$'
        );
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'anhydride') {
        slider.min = 0; slider.max = 60; slider.step = 1; slider.value = Math.round(state.timeMin);
      } else if (modeId === 'yield-calc') {
        const st = getYieldMixStats();
        state.mExpG = Math.min(st.mTh, state.mExpG);
        slider.min = 0; slider.max = st.mTh.toFixed(1); slider.step = 0.1; slider.value = state.mExpG.toFixed(1);
      } else if (modeId === 'saponification') {
        if (state.sapSub === 'triester') {
          slider.min = 0.020; slider.max = 0.120; slider.step = 0.005; slider.value = state.nNaoh.toFixed(3);
        } else {
          slider.min = 0; slider.max = 40; slider.step = 0.5; slider.value = state.condTime.toFixed(1);
        }
      } else {
        slider.min = 0; slider.max = 100; slider.step = 1; slider.value = Math.round(state.agitationPct);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-c10-mode]');
      if (mBtn) return setMode(mBtn.dataset.c10Mode);

      const condBtn = e.target.closest('[data-c10-cond]');
      if (condBtn) {
        state.condKey = condBtn.dataset.c10Cond;
        syncChrome();
        return drawFrame();
      }

      const mixBtn = e.target.closest('[data-c10-mix]');
      if (mixBtn) {
        state.mixKey = mixBtn.dataset.c10Mix;
        state.mExpG = MIX_PRESETS[state.mixKey].mExpInit;
        return setMode('yield-calc');
      }

      const sapBtn = e.target.closest('[data-c10-sap]');
      if (sapBtn) {
        state.sapSub = sapBtn.dataset.c10Sap;
        return setMode('saponification');
      }

      const medBtn = e.target.closest('[data-c10-med]');
      if (medBtn) {
        state.medKey = medBtn.dataset.c10Med;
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
      state.condKey = 'anhydride';
      state.timeMin = 12;
      state.mixKey = 'alc-lim';
      state.mExpG = 13.8;
      state.sapSub = 'triester';
      state.nNaoh = 0.080;
      state.condTime = 8.0;
      state.medKey = 'eau-pure';
      state.agitationPct = 75;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'anhydride') state.timeMin = v;
      else if (state.mode === 'yield-calc') state.mExpG = v;
      else if (state.mode === 'saponification') {
        if (state.sapSub === 'triester') state.nNaoh = v;
        else state.condTime = v;
      } else state.agitationPct = v;
      drawFrame();
    });

    hostEl._c10SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('anhydride');
  }

  global.EulerAcademy.registerSimulator('chem-10', { mount });
})(window);
