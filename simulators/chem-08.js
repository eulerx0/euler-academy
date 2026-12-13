/**
 * Euler Academy — Interactive 4-Mode Electrolysis Laboratory (Chemistry Lesson 08)
 * (1. Electrolyzer Polarity Reversal & Charge Carrier Flow (CuBr2, NaCl+BBT, CuSO4/Cu soluble),
 *  2. Galvanoplasty Electroplating (Ag z=1 vs Cu z=2) — Mass m & Layer Thickness e(t),
 *  3. Acidified Water Electrolysis Gas Ratio 2:1 (V(H2) = 2 V(O2), z=2 vs z=4),
 *  4. Lead-Acid Accumulator Reversible Cycle (Discharge Pile <-> Forced Recharge Electrolyse))
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;
  const FARADAY = 96500;

  const MODES_META = [
    { id: 'cell-electrolyzer', label: '1. المحلل الكهربائي والقطبية', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'galvano', label: '2. الطلاء الكهربائي والسُّمك $e$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'water-gas', label: '3. غازا الماء $2:1$ ($z=2,4$)', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'accumulator', label: '4. شحن وتفريغ المركم', activeCls: 'bg-purple-500 text-slate-950 shadow' }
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
      mode: 'cell-electrolyzer',
      solKind: 'cubr2', // 'cubr2' | 'nacl' | 'cuso4-cu'
      polDir: 'left-pos', // 'left-pos' | 'right-pos'
      progress: 0.45,
      metalKind: 'ag', // 'ag' | 'cu'
      galvCurrent: 0.965, // 0.965 | 1.93 A
      galvMins: 50, // 10..90 min
      waterCurrent: 1.93, // 0.50..3.00 A
      waterDt: 2500, // 2500 | 5000 s
      accMode: 'recharge', // 'recharge' | 'discharge'
      socPct: 60, // 0..100 %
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
                مختبر التحولات القسرية والتحليل الكهربائي • الكيمياء الدرس 08
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Électrolyse, Galvanoplastie & Accumulateur (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي المحلل الكهربائي القسري، الطلاء الفلزي ($e = \\frac{m}{\\rho S}$)، نسبة غازي الماء ($2:1$)، وشحن المركم
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-c8-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="c8SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="c8Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="c8Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="c8PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="c8ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="c8StatusEq" class="text-xs font-bold text-emerald-300" dir="ltr"></span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="c8SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="c8SliderVal" class="text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="c8Slider" min="0" max="1" step="0.02" value="0.45" class="w-full accent-emerald-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="c8MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="c8Banner"></div>
            <div id="c8RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#c8Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#c8SubBar');
    const legend = hostEl.querySelector('#c8Legend');
    const playBtn = hostEl.querySelector('#c8PlayBtn');
    const resetBtn = hostEl.querySelector('#c8ResetBtn');
    const statusEq = hostEl.querySelector('#c8StatusEq');
    const slider = hostEl.querySelector('#c8Slider');
    const sliderLabel = hostEl.querySelector('#c8SliderLabel');
    const sliderVal = hostEl.querySelector('#c8SliderVal');
    const metricsGrid = hostEl.querySelector('#c8MetricsGrid');
    const banner = hostEl.querySelector('#c8Banner');
    const ruleBox = hostEl.querySelector('#c8RuleBox');

    function renderDynamicMath() {
      if (api && typeof api.renderMath === 'function') {
        api.renderMath(hostEl);
      }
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

      if (state.mode === 'cell-electrolyzer') {
        state.progress = (state.progress + dt * 0.25) % 1.0;
        slider.value = state.progress.toFixed(2);
      } else if (state.mode === 'galvano') {
        state.galvMins += dt * 16;
        if (state.galvMins > 90) state.galvMins = 10;
        slider.value = Math.round(state.galvMins);
      } else if (state.mode === 'water-gas') {
        state.waterCurrent += dt * 0.65;
        if (state.waterCurrent > 3.0) state.waterCurrent = 0.50;
        slider.value = state.waterCurrent.toFixed(2);
      } else {
        state.socPct += (state.accMode === 'recharge' ? 1 : -1) * dt * 20;
        if (state.socPct > 100) state.socPct = 0;
        if (state.socPct < 0) state.socPct = 100;
        slider.value = Math.round(state.socPct);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-c8-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'cell-electrolyzer') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">المحلول:</span>
          <button type="button" data-c8-sol="cubr2" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.solKind === 'cubr2' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\mathrm{CuBr_2}$ (غرافيت)</button>
          <button type="button" data-c8-sol="nacl" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.solKind === 'nacl' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\mathrm{NaCl}$ + كاشف $\\mathrm{pH}$</button>
          <button type="button" data-c8-sol="cuso4-cu" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.solKind === 'cuso4-cu' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\mathrm{CuSO_4}$ (نحاس قابل للتآكل)</button>
          <button type="button" data-c8-pol="flip" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-emerald-300 border border-emerald-500/30 hover:bg-slate-700 transition">⇄ عكس قطبي المولد ($\\oplus \\leftrightarrow \\ominus$)</button>
        `;
        legend.innerHTML = `
          <span>حركة الإلكترونات $e^-$ خارجياً نحو $\\oplus$ ومن $\\ominus$، وهجرة الأيونات في المحلول</span>
          <span class="text-emerald-300 font-semibold">الأنود ($\\oplus$): أكسدة $\\mid$ الكاثود ($\\ominus$): اختزال</span>
        `;
        sliderLabel.innerHTML = 'نسبة التقدم الزمني للتحليل ($Q / Q_{\\mathrm{ref}}$):';
        metricsGrid.innerHTML = [
          metricCard('الإلكترود الأيسر:', 'c8Val_left', 'أنود ($\\oplus$)', 'text-rose-300'),
          metricCard('الإلكترود الأيمن:', 'c8Val_right', 'كاثود ($\\ominus$)', 'text-emerald-300'),
          metricCard('التفاعل الأنودي (أكسدة):', 'c8Val_ox', '$2\\mathrm{Br^-} = \\mathrm{Br_2} + 2e^-$', 'text-amber-300'),
          metricCard('التفاعل الكاثودي (اختزال):', 'c8Val_red', '$\\mathrm{Cu^{2+}} + 2e^- = \\mathrm{Cu}$', 'text-cyan-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>⇄</span> <span>اضغط «عكس قطبي المولد»: لاحظ أن <b>الأنود يتبع دائماً القطب $\\oplus$ للمولد</b> بغض النظر عن موضعه يميناً أم يساراً، على عكس العمود!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلة الحصيلة بسهم وحيد ($\\longrightarrow$):</b><br/>
          ${state.solKind === 'cubr2'
            ? '$\\mathrm{Cu^{2+}}(aq) + 2\\mathrm{Br^-}(aq) \\longrightarrow \\mathrm{Cu}(s) + \\mathrm{Br_2}(aq)$'
            : state.solKind === 'nacl'
              ? '$2\\mathrm{Cl^-}(aq) + 2\\mathrm{H_2O}(\\ell) \\longrightarrow \\mathrm{Cl_2}(g) + \\mathrm{H_2}(g) + 2\\mathrm{HO^-}(aq)$'
              : '$\\mathrm{Cu}_{\\mathrm{anode}}(s) \\longrightarrow \\mathrm{Cu}_{\\mathrm{cathode}}(s)$ ($[\\mathrm{Cu^{2+}}] = \\mathrm{cte}$)'}
        `;
      } else if (state.mode === 'galvano') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">معدن الطلاء ($S = 40.0\\,\\mathrm{cm^2}$):</span>
          <button type="button" data-c8-metal="ag" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.metalKind === 'ag' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">الفضة $\\mathrm{Ag}$ ($z=1$)</button>
          <button type="button" data-c8-metal="cu" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.metalKind === 'cu' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">النحاس $\\mathrm{Cu}$ ($z=2$)</button>
          <button type="button" data-c8-gi="cycle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-emerald-300 border border-emerald-500/30 hover:bg-slate-700 transition">التيار $I = ${state.galvCurrent.toFixed(3)}\\,\\mathrm{A}$</button>
        `;
        legend.innerHTML = `
          <span>توضع الفلز على الميدالية المربوطة دوماً بالـ <b>كاثود ($\\ominus$)</b> خطياً مع الزمن</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$m = \\frac{I\\cdot\\Delta t}{z\\cdot F}M \\;\\mid\\; e = \\frac{m}{\\rho\\cdot S}$</span>
        `;
        sliderLabel.innerHTML = 'مدة الطلاء الكهربائي $\\Delta t$ ($\\mathrm{min}$):';
        metricsGrid.innerHTML = [
          metricCard('كمية الإلكترونات $n(e^-)$:', 'c8Val_ne', '$0.0300\\,\\mathrm{mol}$', 'text-cyan-300'),
          metricCard('الكتلة المتوضعة $m$:', 'c8Val_mass', '$3.24\\,\\mathrm{g}$', 'text-emerald-300'),
          metricCard('سُمك الطبقة $e$ ($\\mu\\mathrm{m}$):', 'c8Val_thick', '$77.1\\,\\mu\\mathrm{m}$', 'text-amber-300'),
          metricCard('ربط القطعة المراد طلاؤها:', 'c8Val_wire', 'الكاثود ($\\ominus$)', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>🏅</span> <span>ربط القطعة بـ <b>الكاثود ($\\ominus$)</b> إجباري لاختزال الكاتيونات فوقها؛ قارن $z=1$ (فضة) مقابل $z=2$ (نحاس): نفس $Q$ ترسب مولاً كاملاً من $\\mathrm{Ag}$ مقابل نصف مول من $\\mathrm{Cu}$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>علاقات الطلاء الكهربائي:</b><br/>
          $n(M) = \\frac{I\\cdot\\Delta t}{z\\cdot F}$، ثم $m = n(M)\\cdot M$، وأخيراً السُّمك $e = \\frac{m}{\\rho\\cdot S}$ مع الانتباه لتجانس $\\mathrm{cm^2}$ و$\\mathrm{g\\cdot cm^{-3}}$.
        `;
      } else if (state.mode === 'water-gas') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">المدة الزمنية ($V_m = 24.0\\,\\mathrm{L\\cdot mol^{-1}}$):</span>
          <button type="button" data-c8-wdt="2500" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.waterDt === 2500 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\Delta t = 2500\\,\\mathrm{s}$</button>
          <button type="button" data-c8-wdt="5000" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.waterDt === 5000 ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">$\\Delta t = 5000\\,\\mathrm{s}$</button>
        `;
        legend.innerHTML = `
          <span>مقارنة حجمي غازي التحليل الكهربائي للماء المحمض: يرتفع عمود $\\mathrm{H_2}$ دائماً بـ <b>ضعف</b> ارتفاع $\\mathrm{O_2}$!</span>
          <span class="text-amber-300 font-semibold" dir="ltr">$V(\\mathrm{H_2}) = 2\\,V(\\mathrm{O_2}) \\;\\mid\\; z_{\\mathrm{H_2}}=2,\\; z_{\\mathrm{O_2}}=4$</span>
        `;
        sliderLabel.innerHTML = 'شدة التيار الثابتة $I$ ($\\mathrm{A}$):';
        metricsGrid.innerHTML = [
          metricCard('كمية الكهرباء $Q = I\\cdot\\Delta t$:', 'c8Val_wq', '$4825\\,\\mathrm{C}$', 'text-amber-300'),
          metricCard('حجم $\\mathrm{H_2}$ (عند الكاثود $\\ominus$):', 'c8Val_vh2', '$600\\,\\mathrm{mL}$', 'text-cyan-300'),
          metricCard('حجم $\\mathrm{O_2}$ (عند الأنود $\\oplus$):', 'c8Val_vo2', '$300\\,\\mathrm{mL}$', 'text-rose-300'),
          metricCard('النسبة $V(\\mathrm{H_2}) / V(\\mathrm{O_2})$:', 'c8Val_ratio', '$2.00$ (ثابتة)', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>⚗️</span> <span>فخ شائع في الامتحان: الحجمان غير متساويين! تكوّن $1\\,\\mathrm{mol}$ من $\\mathrm{O_2}$ يستهلك $4\\,\\mathrm{mol}$ إلكترون، بينما $1\\,\\mathrm{mol}$ من $\\mathrm{H_2}$ يستهلك $2\\,\\mathrm{mol}$ فقط!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>أنصاف المعادلات لغازي الماء:</b><br/>
          • كاثود ($\\ominus$): $2\\mathrm{H^+} + 2e^- \\rightleftharpoons \\mathrm{H_2}(g) \\implies n(\\mathrm{H_2})=\\frac{n(e^-)}{2}$<br/>
          • أنود ($\\oplus$): $2\\mathrm{H_2O} \\rightleftharpoons \\mathrm{O_2}(g) + 4\\mathrm{H^+} + 4e^- \\implies n(\\mathrm{O_2})=\\frac{n(e^-)}{4}$.
        `;
      } else {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">وضع اشتغال مركم الرصاص ($\\mathrm{Pb}/\\mathrm{PbO_2}$):</span>
          <button type="button" data-c8-acc="discharge" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.accMode === 'discharge' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تفريغ (عمود تلقائي)</button>
          <button type="button" data-c8-acc="recharge" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.accMode === 'recharge' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">شحن (تحليل كهربائي قسري)</button>
        `;
        legend.innerHTML = `
          <span>تتبع شحن مركم الرصاص: استرجاع $\\mathrm{Pb}(s)$ و$\\mathrm{PbO_2}(s)$ وارتفاع تركيز $[\\mathrm{H^+}]$ أثناء الشحن</span>
          <span class="text-purple-300 font-semibold" dir="ltr">$2\\mathrm{PbSO_4} + 2\\mathrm{H_2O} \\longrightarrow \\mathrm{Pb} + \\mathrm{PbO_2} + 4\\mathrm{H^+} + 2\\mathrm{SO_4^{2-}}$</span>
        `;
        sliderLabel.innerHTML = 'حالة الشحن الحالية ($\\mathrm{SoC}\\,\\%$):';
        metricsGrid.innerHTML = [
          metricCard('نوع التحول الحالي:', 'c8Val_acckind', 'قسري (محلل)', 'text-purple-300'),
          metricCard('كتلة $\\mathrm{PbO_2}$ عند الموجب:', 'c8Val_pbo2', '$14.3\\,\\mathrm{g}$', 'text-amber-300'),
          metricCard('منحى تطور تركيز $[\\mathrm{H^+}]$:', 'c8Val_hconc', 'يرتفع ($\\mathrm{pH}$ ينخفض)', 'text-cyan-300'),
          metricCard('وظيفة القطب الموجب ($\\oplus$):', 'c8Val_posrole', 'أنود (أكسدة)', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🔋</span> <span>${state.accMode === 'recharge' ? 'أثناء <b>الشحن</b>، يتحوّل القطب الموجب ($\\oplus$) لمركم الرصاص إلى <b>أنود</b> تتجدد عليه $\\mathrm{PbO_2}(s)$ ويُحرَّر $\\mathrm{H^+}$ ليعود الحمض قوياً!' : 'أثناء <b>التفريغ</b> (تلقائي)، يعمل القطب الموجب ($\\oplus$) كـ <b>كاثود</b> فتُستهلك $\\mathrm{PbO_2}$ وأيونات $\\mathrm{H^+}$ وتترسب $\\mathrm{PbSO_4}$!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>التحول العكوس لمركم الرصاص:</b><br/>
          • شحن: $2\\mathrm{PbSO_4} + 2\\mathrm{H_2O} \\longrightarrow \\mathrm{Pb} + \\mathrm{PbO_2} + 4\\mathrm{H^+} + 2\\mathrm{SO_4^{2-}}$<br/>
          • تفريغ: $\\mathrm{Pb} + \\mathrm{PbO_2} + 4\\mathrm{H^+} + 2\\mathrm{SO_4^{2-}} \\longrightarrow 2\\mathrm{PbSO_4} + 2\\mathrm{H_2O}$.
        `;
      }
      renderDynamicMath();
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'cell-electrolyzer') {
        const leftIsAnode = state.polDir === 'left-pos';
        const phase = state.progress;

        api.setMathHtml(
          statusEq,
          leftIsAnode
            ? 'يسار ($\\oplus$) = أنود (أكسدة) $\\mid$ يمين ($\\ominus$) = كاثود (اختزال)'
            : 'يسار ($\\ominus$) = كاثود (اختزال) $\\mid$ يمين ($\\oplus$) = أنود (أكسدة)'
        );
        api.renderTex(sliderVal, `\\frac{Q}{Q_{\\mathrm{ref}}} = ${(phase * 100).toFixed(0)}\\%`);

        // Draw Top DC Generator
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(185, 225);
        ctx.lineTo(185, 62);
        ctx.lineTo(314, 62);
        ctx.moveTo(366, 62);
        ctx.lineTo(495, 62);
        ctx.lineTo(495, 225);
        ctx.stroke();

        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(340, 62, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        c.drawLabel(ctx, '$\\mathrm{G}$', 340, 68, { color: '#6ee7b7', font: 'bold 16px monospace', align: 'center' });
        c.drawLabel(ctx, leftIsAnode ? '$(\\oplus)$' : '$(\\ominus)$', 292, 54, { color: leftIsAnode ? '#fda4af' : '#67e8f9', font: 'bold 13px monospace', align: 'center' });
        c.drawLabel(ctx, leftIsAnode ? '$(\\ominus)$' : '$(\\oplus)$', 388, 54, { color: leftIsAnode ? '#67e8f9' : '#fda4af', font: 'bold 13px monospace', align: 'center' });

        // Animated electrons e- in wires: always from Anode(+) -> Gen(+) and Gen(-) -> Cathode(-)
        const dir = leftIsAnode ? 1 : -1; // +1 means left->right across top wires
        ctx.fillStyle = '#fbbf24';
        for (let i = 0; i < 4; i++) {
          const frac = ((phase + i * 0.25) % 1);
          const xTopL = leftIsAnode ? (190 + frac * 115) : (305 - frac * 115);
          const xTopR = leftIsAnode ? (375 + frac * 115) : (490 - frac * 115);
          ctx.beginPath();
          ctx.arc(xTopL, 62, 4, 0, Math.PI * 2);
          ctx.arc(xTopR, 62, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        c.drawLabel(ctx, dir === 1 ? '$e^- \\longrightarrow$' : '$\\longleftarrow e^-$', 245, 42, { color: '#fde68a', font: 'bold 11px monospace', align: 'center' });
        c.drawLabel(ctx, dir === 1 ? '$\\longleftarrow I$' : '$I \\longrightarrow$', 435, 42, { color: '#fda4af', font: 'bold 11px monospace', align: 'center' });

        // Beaker
        const bgCol = state.solKind === 'cubr2'
          ? 'rgba(14,165,233,0.16)'
          : state.solKind === 'nacl'
            ? 'rgba(148,163,184,0.14)'
            : 'rgba(56,189,248,0.22)';
        ctx.fillStyle = bgCol;
        ctx.fillRect(105, 195, 470, 158);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 2.2;
        ctx.strokeRect(105, 195, 470, 158);

        // Cathode/Anode pink BBT halo for NaCl at Cathode
        if (state.solKind === 'nacl') {
          const cathX = leftIsAnode ? 495 : 185;
          ctx.fillStyle = `rgba(236,72,153,${0.12 + 0.16 * phase})`;
          ctx.beginPath();
          ctx.arc(cathX, 275, 48, 0, Math.PI * 2);
          ctx.fill();
        }
        // CuBr2 brown Br2 plume at Anode
        if (state.solKind === 'cubr2') {
          const anX = leftIsAnode ? 185 : 495;
          ctx.fillStyle = `rgba(217,119,6,${0.16 + 0.18 * phase})`;
          ctx.beginPath();
          ctx.arc(anX, 275, 44, 0, Math.PI * 2);
          ctx.fill();
        }

        // Left & Right Electrodes
        const colL = state.solKind === 'cuso4-cu' ? '#d97706' : '#475569';
        const colR = state.solKind === 'cuso4-cu' ? '#d97706' : '#475569';
        const thickAnode = state.solKind === 'cuso4-cu' ? Math.max(8, 20 - 8 * phase) : 18;
        const thickCathode = (state.solKind === 'cubr2' || state.solKind === 'cuso4-cu') ? (18 + 8 * phase) : 18;
        const wL = leftIsAnode ? thickAnode : thickCathode;
        const wR = leftIsAnode ? thickCathode : thickAnode;

        ctx.fillStyle = colL;
        ctx.fillRect(185 - wL / 2, 165, wL, 155);
        ctx.strokeStyle = leftIsAnode ? '#fda4af' : '#6ee7b7';
        ctx.lineWidth = 2;
        ctx.strokeRect(185 - wL / 2, 165, wL, 155);

        ctx.fillStyle = colR;
        ctx.fillRect(495 - wR / 2, 165, wR, 155);
        ctx.strokeStyle = leftIsAnode ? '#6ee7b7' : '#fda4af';
        ctx.strokeRect(495 - wR / 2, 165, wR, 155);

        // Cu deposit tint on Cathode for CuBr2
        if (state.solKind === 'cubr2') {
          const cx = leftIsAnode ? 495 : 185;
          ctx.fillStyle = 'rgba(217,119,6,0.75)';
          ctx.fillRect(cx - 12, 220, 24, 100);
        }

        // Gas bubbles if nacl (both)
        if (state.solKind === 'nacl') {
          ctx.fillStyle = '#e2e8f0';
          for (let b = 0; b < 5; b++) {
            const by = 300 - ((phase * 140 + b * 24) % 105);
            ctx.beginPath();
            ctx.arc(172 + (b % 2) * 26, by, 3, 0, Math.PI * 2);
            ctx.arc(482 + (b % 2) * 26, by, 3, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        c.drawLabel(ctx, leftIsAnode ? 'أنود $(\\oplus)$ [أكسدة]' : 'كاثود $(\\ominus)$ [اختزال]', 185, 148, { color: leftIsAnode ? '#fda4af' : '#6ee7b7', font: 'bold 11px Cairo, sans-serif', align: 'center' });
        c.drawLabel(ctx, leftIsAnode ? 'كاثود $(\\ominus)$ [اختزال]' : 'أنود $(\\oplus)$ [أكسدة]', 495, 148, { color: leftIsAnode ? '#6ee7b7' : '#fda4af', font: 'bold 11px Cairo, sans-serif', align: 'center' });

        // Ion migration arrows inside middle of electrolyte
        const anArrow = leftIsAnode ? '$\\longleftarrow$' : '$\\longrightarrow$';
        const catArrow = leftIsAnode ? '$\\longrightarrow$' : '$\\longleftarrow$';
        c.drawLabel(ctx, `${anArrow} أنيونات (نحو الأنود $\\oplus$)`, 340, 250, { color: '#fde68a', font: 'bold 10.5px Cairo, sans-serif', align: 'center' });
        c.drawLabel(ctx, `${catArrow} كاتيونات (نحو الكاثود $\\ominus$)`, 340, 295, { color: '#67e8f9', font: 'bold 10.5px Cairo, sans-serif', align: 'center' });

        api.setMathHtml(hostEl.querySelector('#c8Val_left'), leftIsAnode ? 'أنود ($\\oplus$) [أكسدة]' : 'كاثود ($\\ominus$) [اختزال]');
        api.setMathHtml(hostEl.querySelector('#c8Val_right'), leftIsAnode ? 'كاثود ($\\ominus$) [اختزال]' : 'أنود ($\\oplus$) [أكسدة]');
        api.renderTex(hostEl.querySelector('#c8Val_ox'), state.solKind === 'cubr2' ? '2\\mathrm{Br^-} = \\mathrm{Br_2} + 2e^-' : state.solKind === 'nacl' ? '2\\mathrm{Cl^-} = \\mathrm{Cl_2} + 2e^-' : '\\mathrm{Cu}(s) = \\mathrm{Cu^{2+}} + 2e^-');
        api.renderTex(hostEl.querySelector('#c8Val_red'), state.solKind === 'nacl' ? '2\\mathrm{H_2O} + 2e^- = \\mathrm{H_2} + 2\\mathrm{HO^-}' : '\\mathrm{Cu^{2+}} + 2e^- = \\mathrm{Cu}(s)');
      } else if (state.mode === 'galvano') {
        const isAg = state.metalKind === 'ag';
        const z = isAg ? 1 : 2;
        const M = isAg ? 108.0 : 63.5;
        const rho = isAg ? 10.5 : 8.96;
        const S = 40.0;
        const I = state.galvCurrent;
        const dtNow_s = state.galvMins * 60;
        const neNow = (I * dtNow_s) / FARADAY;
        const mNow = (neNow / z) * M;
        const e_um = ((mNow / rho) / S) * 1e4;

        api.renderTex(statusEq, `m(t) = ${mNow.toFixed(2)}\\,\\mathrm{g} \\;\\mid\\; e = ${e_um.toFixed(1)}\\,\\mu\\mathrm{m}\\;(${isAg ? '\\mathrm{Ag}\\;z=1' : '\\mathrm{Cu}\\;z=2'})`);
        api.renderTex(sliderVal, `\\Delta t = ${state.galvMins.toFixed(0)}\\,\\mathrm{min}\\;(${dtNow_s}\\,\\mathrm{s})`);

        const plane = c.createPlane(W, H, { originX: 60, originY: 334, scaleX: 5.8, scaleY: 22.0 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 95, xStep: 15, yMin: 0, yMax: 13, yStep: 2 });
        c.drawAxes(ctx, plane);

        const maxM = ((I * 90 * 60) / (z * FARADAY)) * M;
        const scaleFit = maxM > 12 ? 12 / maxM : 1.0;

        c.plotCurve(ctx, plane, (tm) => (((I * tm * 60) / (z * FARADAY)) * M) * scaleFit, 0, 90, { color: isAg ? '#22d3ee' : '#fbbf24', lineWidth: 3 });
        c.drawProjections(ctx, plane, state.galvMins, mNow * scaleFit, { color: 'rgba(52,211,153,0.55)', dash: [3, 3] });
        c.drawPoint(ctx, plane, state.galvMins, mNow * scaleFit, { fill: '#34d399', radius: 6 });

        // Coating thickness bar indicator at top right
        ctx.fillStyle = 'rgba(15,23,42,0.85)';
        ctx.fillRect(410, 26, 240, 82);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(410, 26, 240, 82);
        c.drawLabel(ctx, `ترسب كاثودي ($\\mathrm{${isAg ? 'Ag' : 'Cu'}}$):`, 422, 46, { color: '#cbd5e1', font: 'bold 10.5px Cairo, sans-serif' });
        const barW = Math.min(210, (e_um / 260) * 210);
        ctx.fillStyle = isAg ? '#22d3ee' : '#d97706';
        ctx.fillRect(422, 58, Math.max(4, barW), 16);
        c.drawLabel(ctx, `$e = ${e_um.toFixed(1)}\\,\\mu\\mathrm{m} \\;\\mid\\; m = ${mNow.toFixed(2)}\\,\\mathrm{g}$`, 422, 94, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

        c.drawLabel(ctx, `$m\\;(\\mathrm{${isAg ? 'Ag' : 'Cu'}})$`, 10, 22, { color: isAg ? '#67e8f9' : '#fde68a', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\mathrm{min})$', W - 20, plane.originY + 22, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#c8Val_ne'), `${neNow.toFixed(4)}\\,\\mathrm{mol}`);
        api.renderTex(hostEl.querySelector('#c8Val_mass'), `${mNow.toFixed(2)}\\,\\mathrm{g}`);
        api.renderTex(hostEl.querySelector('#c8Val_thick'), `${e_um.toFixed(1)}\\,\\mu\\mathrm{m}`);
        api.setMathHtml(hostEl.querySelector('#c8Val_wire'), 'الكاثود ($\\ominus$)');
      } else if (state.mode === 'water-gas') {
        const I = state.waterCurrent;
        const dt = state.waterDt;
        const Vm = 24.0;
        const Q = I * dt;
        const ne = Q / FARADAY;
        const VH2_mL = (ne / 2) * Vm * 1000;
        const VO2_mL = (ne / 4) * Vm * 1000;

        api.renderTex(statusEq, `V(\\mathrm{H_2}) = ${VH2_mL.toFixed(0)}\\,\\mathrm{mL} \\;\\mid\\; V(\\mathrm{O_2}) = ${VO2_mL.toFixed(0)}\\,\\mathrm{mL}`);
        api.renderTex(sliderVal, `I = ${I.toFixed(2)}\\,\\mathrm{A} \\;\\mid\\; Q = ${Q.toFixed(0)}\\,\\mathrm{C}`);

        // Plot V(H2) and V(O2) vs time on left half + Burettes visual on right half
        const plane = c.createPlane(390, H, { originX: 56, originY: 334, scaleX: 0.062, scaleY: 0.14 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 5200, xStep: 1000, yMin: 0, yMax: 2100, yStep: 500 });
        c.drawAxes(ctx, plane);

        c.plotCurve(ctx, plane, (tSec) => (((I * tSec) / FARADAY) / 2) * Vm * 1000, 0, dt, { color: '#22d3ee', lineWidth: 3, step: 100 });
        c.plotCurve(ctx, plane, (tSec) => (((I * tSec) / FARADAY) / 4) * Vm * 1000, 0, dt, { color: '#f43f5e', lineWidth: 3, step: 100 });
        c.drawPoint(ctx, plane, dt, VH2_mL, { fill: '#22d3ee', radius: 5.5 });
        c.drawPoint(ctx, plane, dt, VO2_mL, { fill: '#f43f5e', radius: 5.5 });
        c.drawLabel(ctx, '$V\\;(\\mathrm{mL})$', 10, 22, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\mathrm{s})$', 366, plane.originY + 22, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        // Twin Hofman tubes on right side (x = 430..650)
        ctx.fillStyle = 'rgba(15,23,42,0.85)';
        ctx.fillRect(420, 26, 240, 326);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(420, 26, 240, 326);
        c.drawLabel(ctx, 'فولطامتر ($V(\\mathrm{H_2}) = 2\\,V(\\mathrm{O_2})$)', 540, 46, { color: '#fde68a', font: 'bold 10.5px Cairo, sans-serif', align: 'center' });

        const maxGasBar = 210;
        const norm = Math.min(1.0, VH2_mL / 2000);
        const hH2 = Math.max(12, norm * maxGasBar);
        const hO2 = Math.max(6, hH2 / 2);

        // Tube H2 (x=462, y=72..300)
        ctx.strokeStyle = '#475569';
        ctx.strokeRect(462, 72, 48, 228);
        ctx.fillStyle = 'rgba(34,211,238,0.28)';
        ctx.fillRect(464, 74, 44, hH2);
        c.drawLabel(ctx, '$\\mathrm{H_2}\\;(\\ominus)$', 486, 318, { color: '#67e8f9', font: 'bold 10.5px monospace', align: 'center' });
        c.drawLabel(ctx, `$ ${VH2_mL.toFixed(0)}\\,\\mathrm{mL}$`, 486, 336, { color: '#67e8f9', font: 'bold 10px monospace', align: 'center' });

        // Tube O2 (x=560, y=72..300)
        ctx.strokeRect(560, 72, 48, 228);
        ctx.fillStyle = 'rgba(244,63,94,0.28)';
        ctx.fillRect(562, 74, 44, hO2);
        c.drawLabel(ctx, '$\\mathrm{O_2}\\;(\\oplus)$', 584, 318, { color: '#fda4af', font: 'bold 10.5px monospace', align: 'center' });
        c.drawLabel(ctx, `$ ${VO2_mL.toFixed(0)}\\,\\mathrm{mL}$`, 584, 336, { color: '#fda4af', font: 'bold 10px monospace', align: 'center' });

        api.renderTex(hostEl.querySelector('#c8Val_wq'), `${Q.toFixed(0)}\\,\\mathrm{C}\\;(${ne.toFixed(3)}\\,\\mathrm{mol}\\;e^-)`);
        api.renderTex(hostEl.querySelector('#c8Val_vh2'), `${VH2_mL.toFixed(0)}\\,\\mathrm{mL}`);
        api.renderTex(hostEl.querySelector('#c8Val_vo2'), `${VO2_mL.toFixed(0)}\\,\\mathrm{mL}`);
        api.setMathHtml(hostEl.querySelector('#c8Val_ratio'), '$2.00$ (ثابتة)');
      } else {
        const isRech = state.accMode === 'recharge';
        const soc = state.socPct;
        const frac = soc / 100;
        const mPbO2 = frac * 23.9; // max 0.10 mol * 239 g/mol = 23.9 g
        const hConc = 0.50 + frac * 1.50; // rises 0.50 -> 2.00 M with SoC

        api.setMathHtml(statusEq, `${isRech ? 'شحن ($\\oplus \\to$ أنود)' : 'تفريغ ($\\oplus \\to$ كاثود)'} $\\mid [\\mathrm{H^+}] = ${hConc.toFixed(2)}\\,\\mathrm{mol/L}$`);
        api.renderTex(sliderVal, `\\mathrm{SoC} = ${soc.toFixed(0)}\\% \\;\\mid\\; m(\\mathrm{PbO_2}) = ${mPbO2.toFixed(1)}\\,\\mathrm{g}`);

        const plane = c.createPlane(W, H, { originX: 60, originY: 334, scaleX: 5.6, scaleY: 110.0 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 105, xStep: 20, yMin: 0, yMax: 2.5, yStep: 0.5 });
        c.drawAxes(ctx, plane);

        // Plot [H+] concentration vs SoC & normalized PbO2
        c.plotCurve(ctx, plane, (s) => 0.50 + (s / 100) * 1.50, 0, 100, { color: '#22d3ee', lineWidth: 3 });
        c.plotCurve(ctx, plane, (s) => (s / 100) * 2.0, 0, 100, { color: '#fbbf24', lineWidth: 2.5, dash: [5, 3] });
        c.drawProjections(ctx, plane, soc, hConc, { color: isRech ? 'rgba(168,85,247,0.55)' : 'rgba(52,211,153,0.55)', dash: [3, 3] });
        c.drawPoint(ctx, plane, soc, hConc, { fill: '#22d3ee', radius: 6 });

        c.drawLabel(ctx, '$[\\mathrm{H^+}]\\;(\\mathrm{mol/L})$ و $\\mathrm{PbO_2}$', 10, 22, { color: '#67e8f9', font: 'bold 10.5px Cairo, sans-serif' });
        c.drawLabel(ctx, 'حالة الشحن ($\\%$)', W - 20, plane.originY + 22, { color: '#94a3b8', font: 'bold 10.5px Cairo, sans-serif', align: 'right' });
        c.drawLabel(ctx, isRech ? 'منحى الشحن $\\longrightarrow$ ($[\\mathrm{H^+}]$ يرتفع)' : '$\\longleftarrow$ منحى التفريغ ($[\\mathrm{H^+}]$ ينخفض)', 340, 44, { color: isRech ? '#d8b4fe' : '#6ee7b7', font: 'bold 11px Cairo, sans-serif', align: 'center' });

        hostEl.querySelector('#c8Val_acckind').textContent = isRech ? 'قسري (محلل)' : 'تلقائي (عمود)';
        api.renderTex(hostEl.querySelector('#c8Val_pbo2'), `${mPbO2.toFixed(1)}\\,\\mathrm{g}`);
        api.setMathHtml(hostEl.querySelector('#c8Val_hconc'), isRech ? 'يرتفع ($\\mathrm{pH}$ ينخفض)' : 'ينخفض ($\\mathrm{pH}$ يرتفع)');
        api.setMathHtml(hostEl.querySelector('#c8Val_posrole'), isRech ? 'أنود ($\\oplus$، أكسدة)' : 'كاثود ($\\oplus$، اختزال)');
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'cell-electrolyzer') {
        slider.min = 0; slider.max = 1; slider.step = 0.02; slider.value = state.progress.toFixed(2);
      } else if (modeId === 'galvano') {
        slider.min = 10; slider.max = 90; slider.step = 2; slider.value = Math.round(state.galvMins);
      } else if (modeId === 'water-gas') {
        slider.min = 0.50; slider.max = 3.00; slider.step = 0.05; slider.value = state.waterCurrent.toFixed(2);
      } else {
        slider.min = 0; slider.max = 100; slider.step = 2; slider.value = Math.round(state.socPct);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-c8-mode]');
      if (mBtn) return setMode(mBtn.dataset.c8Mode);
      const sBtn = e.target.closest('[data-c8-sol]');
      if (sBtn) {
        state.solKind = sBtn.dataset.c8Sol;
        syncChrome();
        return drawFrame();
      }
      const pBtn = e.target.closest('[data-c8-pol]');
      if (pBtn) {
        state.polDir = state.polDir === 'left-pos' ? 'right-pos' : 'left-pos';
        syncChrome();
        return drawFrame();
      }
      const metBtn = e.target.closest('[data-c8-metal]');
      if (metBtn) {
        state.metalKind = metBtn.dataset.c8Metal;
        syncChrome();
        return drawFrame();
      }
      const giBtn = e.target.closest('[data-c8-gi]');
      if (giBtn) {
        state.galvCurrent = state.galvCurrent < 1.2 ? 1.930 : 0.965;
        syncChrome();
        return drawFrame();
      }
      const wdtBtn = e.target.closest('[data-c8-wdt]');
      if (wdtBtn) {
        state.waterDt = parseInt(wdtBtn.dataset.c8Wdt, 10);
        syncChrome();
        return drawFrame();
      }
      const accBtn = e.target.closest('[data-c8-acc]');
      if (accBtn) {
        state.accMode = accBtn.dataset.c8Acc;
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
      state.solKind = 'cubr2';
      state.polDir = 'left-pos';
      state.progress = 0.45;
      state.metalKind = 'ag';
      state.galvCurrent = 0.965;
      state.galvMins = 50;
      state.waterCurrent = 1.93;
      state.waterDt = 2500;
      state.accMode = 'recharge';
      state.socPct = 60;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'cell-electrolyzer') state.progress = v;
      else if (state.mode === 'galvano') state.galvMins = v;
      else if (state.mode === 'water-gas') state.waterCurrent = v;
      else state.socPct = v;
      drawFrame();
    });

    hostEl._c8SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('cell-electrolyzer');
  }

  global.EulerAcademy.registerSimulator('chem-08', { mount });
})(window);
