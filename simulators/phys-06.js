/**
 * Euler Academy — Interactive 4-Mode RC Dipole Laboratory for Physics Lesson 06
 * (1. Step Response Charge/Discharge & uC(0)!=0 + i(t) discontinuity,
 *  2. Time Constant tau = RC graphical tangent / 0.63E / 0.37E & R/C/E parametric impact,
 *  3. Ideal Current Charging uC=(I0/C)t & Series/Parallel Associations,
 *  4. Electrical Energy Ee(t), 50% Charge Yield Balance & Discharge Time Constant tau/2)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'step-rc', label: '1. الشحن والتفريغ و $u_C(0)\\neq 0$', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'tau-dim', label: '2. ثابتة الزمن $\\tau$ وأثر $R,C,E$', activeCls: 'bg-amber-500 text-slate-950 shadow' },
    { id: 'ideal-assoc', label: '3. المولد $I_0$ وتجميع المكثفات', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'energy-rc', label: '4. الطاقة $E_e(t)$ والمردود $50\\%$', activeCls: 'bg-purple-500 text-slate-950 shadow' }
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
      mode: 'step-rc',
      stepType: 'charge', // 'charge' | 'discharge' | 'init-u0'
      showCurrent: true,
      tRatio: 1.0, // t / tau in [0..5.5]
      tauType: 'charge', // 'charge' | 'discharge'
      R_ohm: 500,
      C_uF: 50,
      E_volt: 10.0,
      assocKind: 'ideal', // 'ideal' | 'parallel' | 'series'
      C2_uF: 30,
      energyKind: 'charge-bil', // 'charge-bil' | 'discharge-e'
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
                مختبر ثنائي القطب RC التفاعلي • الفيزياء الدرس 06
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Dipôle RC, τ = RC & Bilan Énergétique (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي استجابة ثنائي القطب $RC$، ثابتة الزمن $\\tau$، تجميع المكثفات، والحصيلة الطاقية ($50\\%$)
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-p6-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="p6SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="p6Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="p6Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="p6PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="p6ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="p6StatusEq" class="text-xs font-mono text-emerald-300" dir="ltr">uC(tau) = 6.32 V | tau = 25.0 ms</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="p6SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="p6SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="p6Slider" min="0" max="5.5" step="0.05" value="1.0" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="p6MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="p6Banner"></div>
            <div id="p6RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#p6Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#p6SubBar');
    const legend = hostEl.querySelector('#p6Legend');
    const playBtn = hostEl.querySelector('#p6PlayBtn');
    const resetBtn = hostEl.querySelector('#p6ResetBtn');
    const statusEq = hostEl.querySelector('#p6StatusEq');
    const slider = hostEl.querySelector('#p6Slider');
    const sliderLabel = hostEl.querySelector('#p6SliderLabel');
    const sliderVal = hostEl.querySelector('#p6SliderVal');
    const metricsGrid = hostEl.querySelector('#p6MetricsGrid');
    const banner = hostEl.querySelector('#p6Banner');
    const ruleBox = hostEl.querySelector('#p6RuleBox');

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

      if (state.mode === 'step-rc' || state.mode === 'energy-rc') {
        state.tRatio += dt * 1.4;
        if (state.tRatio > 5.5) state.tRatio = 0;
        slider.value = state.tRatio.toFixed(2);
      } else if (state.mode === 'tau-dim') {
        state.R_ohm += dt * 420;
        if (state.R_ohm > 1600) state.R_ohm = 200;
        slider.value = Math.round(state.R_ohm);
      } else {
        if (state.assocKind === 'ideal') {
          state.tRatio += dt * 1.4;
          if (state.tRatio > 5.5) state.tRatio = 0;
          slider.value = state.tRatio.toFixed(2);
        } else {
          state.C2_uF += dt * 28;
          if (state.C2_uF > 100) state.C2_uF = 10;
          slider.value = Math.round(state.C2_uF);
        }
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-p6-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'step-rc') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع الاستجابة:</span>
          <button type="button" data-p6-step="charge" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.stepType === 'charge' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">شحن ($u_C(0)=0$)</button>
          <button type="button" data-p6-step="discharge" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.stepType === 'discharge' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تفريغ ($u_C(0)=E$)</button>
          <button type="button" data-p6-step="init-u0" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.stepType === 'init-u0' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">شحن بـ $u_C(0)=2.0\\text{ V}$</button>
          <button type="button" data-p6-curr="toggle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.showCurrent ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300' : 'bg-slate-800 text-slate-400'} transition">${state.showCurrent ? '✓ إظهار انقطاع $i(t)$' : '+ إظهار $i(t)$'}</button>
        `;
        legend.innerHTML = `
          <span>التوتر $u_C(t)$ دالة <b>متصلة</b> عند $t=0$، بينما تقفز شدة التيار $i(t)$ فجأة</span>
          <span class="text-cyan-300 font-semibold" dir="ltr">$R = 500\\;\\Omega \\;\\mid\\; C = 50\\;\\mu\\text{F} \\;\\mid\\; E = 10\\text{ V}$</span>
        `;
        sliderLabel.innerHTML = 'الزمن النسبي $t / \\tau$:';
        metricsGrid.innerHTML = [
          metricCard('التوتر $u_C(t)$:', 'p6Val_uC', '6.32 V', 'text-cyan-300'),
          metricCard('شدة التيار $i(t)$:', 'p6Val_i', '7.36 mA', 'text-emerald-300'),
          metricCard('توتر المقاومة $u_R(t)$:', 'p6Val_uR', '3.68 V', 'text-amber-300'),
          metricCard('النظام الكهربائي:', 'p6Val_reg', 'انتقالي (t < 5tau)', 'text-purple-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>⚡</span> <span>${state.stepType === 'init-u0' ? 'انتبه! هنا $u_C(0) = 2.0\\text{ V} \\neq 0$، فالحل هو $10 - 8e^{-t/\\tau}$ وعند $t=\\tau$: $u_C(\\tau) = 7.06\\text{ V} \\neq 0.63E$!' : state.stepType === 'discharge' ? 'أثناء التفريغ ينعكس منحى التيار $i(t) \\lt 0$ وتتحقق $u_C + u_R = 0 \\implies u_R = -u_C$!' : 'عند $t=0^+$ يقفز التيار من $0$ إلى $I_0 = \\frac{E}{R} = 20.0\\text{ mA}$ ثم يتناقص أسياً نحو $0$ في النظام الدائم ($t \\ge 5\\tau$)!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>المعادلة التفاضلية والحل (2BAC PC):</b><br/>
          ${state.stepType === 'discharge'
            ? '$u_C + RC\\frac{du_C}{dt} = 0 \\implies u_C(t) = E\\,e^{-t/\\tau}$ و $i(t) = -\\frac{E}{R}\\,e^{-t/\\tau}$.'
            : state.stepType === 'init-u0'
              ? '$u_C + RC\\frac{du_C}{dt} = E \\implies u_C(t) = E + (U_0 - E)e^{-t/\\tau}$، $i(0^+) = \\frac{E-U_0}{R}$.'
              : '$u_C + RC\\frac{du_C}{dt} = E \\implies u_C(t) = E(1 - e^{-t/\\tau})$، $i(t) = \\frac{E}{R}e^{-t/\\tau}$.'}
        `;
      } else if (state.mode === 'tau-dim') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">أثر الثوابت ($R, C, E$):</span>
          <button type="button" data-p6-tautype="charge" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.tauType === 'charge' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">مماس الشحن ($0.63E$)</button>
          <button type="button" data-p6-tautype="discharge" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.tauType === 'discharge' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">مماس التفريغ ($0.37E$)</button>
          <button type="button" data-p6-c="cycle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-cyan-300 border border-cyan-500/30 hover:bg-slate-700 transition">تغيير $C = ${state.C_uF}\\;\\mu\\text{F}$</button>
          <button type="button" data-p6-e="cycle" class="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 text-emerald-300 border border-emerald-500/30 hover:bg-slate-700 transition">تغيير $E = ${state.E_volt.toFixed(0)}\\text{ V}$</button>
        `;
        legend.innerHTML = `
          <span>قارن المنحنى الأصفر المتحرك مع المرجع الرمادي ($R_0=500\\;\\Omega, C_0=50\\;\\mu\\text{F}, \\tau_0=25\\text{ ms}$)</span>
          <span class="text-amber-300 font-semibold" dir="ltr">$[\\tau] = [R][C] = [T]$</span>
        `;
        sliderLabel.innerHTML = 'المقاومة الكلية للدارة $R$ ($\\Omega$):';
        metricsGrid.innerHTML = [
          metricCard('ثابتة الزمن $\\tau = RC$:', 'p6Val_tau', '25.0 ms', 'text-amber-300'),
          metricCard('مدة النظام الانتقالي $5\\tau$:', 'p6Val_5tau', '125 ms', 'text-emerald-300'),
          metricCard('القيمة المبيانية عند $\\tau$:', 'p6Val_utau', '6.32 V', 'text-cyan-300'),
          metricCard('شدة البدء $I_0 = E/R$:', 'p6Val_i0', '20.0 mA', 'text-rose-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>⏱️</span> <span>جرّب زر تغيير $E$ ($10\\text{ V} \\leftrightarrow 14\\text{ V}$): لاحظ أن تقاطع المماس عند $t=0$ مع $E$ يبقى ثابتاً عند نفس $\\tau$ لأن $\\tau = RC$ لا تتعلق بـ $E$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>معادلة الأبعاد والنتيجة المبيانية:</b><br/>
          $[\\tau] = [R][C] = \\frac{[U]}{[I]}\\cdot\\frac{[I][T]}{[U]} = [T]$؛ خفض $R$ أو $C$ يُنقص $\\tau$ فيتسارع بلوغ النظام الدائم.
        `;
      } else if (state.mode === 'ideal-assoc') {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الدراسة:</span>
          <button type="button" data-p6-assoc="ideal" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.assocKind === 'ideal' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">شحن بتيار ثابت $I_0$</button>
          <button type="button" data-p6-assoc="parallel" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.assocKind === 'parallel' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">توازي ($C_1 + C_2$)</button>
          <button type="button" data-p6-assoc="series" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.assocKind === 'series' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">توالي (حماية $U_{\\max}=12\\text{ V}$)</button>
        `;
        if (state.assocKind === 'ideal') {
          legend.innerHTML = `
            <span>شحن بتيار مستمر ثابت $I_0 = 0.50\\text{ mA}$ لمكثف $C = 50\\;\\mu\\text{F}$: ميل المستقيم $k = I_0/C$</span>
            <span class="text-emerald-300 font-semibold" dir="ltr">$u_C(t) = \\frac{I_0}{C}\\,t$</span>
          `;
          sliderLabel.innerHTML = 'الزمن (بالثانية، نسبةً إلى مرجع المقياس):';
          metricsGrid.innerHTML = [
            metricCard('الميل الموجه $I_0/C$:', 'p6Val_slope', '10.0 V/s', 'text-emerald-300'),
            metricCard('التوتر الخطي $u_C(t)$:', 'p6Val_linU', '10.0 V', 'text-cyan-300'),
            metricCard('الشحنة $q = I_0 t$:', 'p6Val_q', '0.50 mC', 'text-amber-300'),
            metricCard('الطاقة $E_e = \\frac{1}{2}qu_C$:', 'p6Val_elin', '2.50 mJ', 'text-purple-300')
          ].join('');
          banner.innerHTML = `
            <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
              <span>📈</span> <span>عكس الدارة $RC$، يرتفع $u_C(t)$ هنا <b>خطياً</b> ($q = I_0 t$) ويُستنتج من ميله مباشرة $C = \\frac{I_0}{\\Delta u_C / \\Delta t}$!</span>
            </div>
          `;
          ruleBox.innerHTML = `
            <b>ملاحظة تجريبية هامة (2BAC PC):</b><br/>
            الطاقة تساوي المساحة تحت منحنى $u_C(q)$ الخطي، وتواصل $u_C$ الارتفاع دون سقف إلا إذا فُصل المولد قبل توتر الانهيار!
          `;
        } else {
          legend.innerHTML = `
            <span>$C_1 = 40\\;\\mu\\text{F}$ ثابت وتغيير $C_2$ تحت توتر مطبق $U = 18.0\\text{ V}$ (حد التحمل الفردي $U_{\\max}=12.0\\text{ V}$)</span>
            <span class="text-emerald-300 font-semibold" dir="ltr">$ ${state.assocKind === 'parallel' ? 'C_{\\text{éq}} = C_1 + C_2' : '\\frac{1}{C_{\\text{éq}}} = \\frac{1}{C_1} + \\frac{1}{C_2}'}$</span>
          `;
          sliderLabel.innerHTML = 'سعة المكثف المضاف $C_2$ ($\\mu\\text{F}$):';
          metricsGrid.innerHTML = [
            metricCard('السعة المكافئة $C_{\\text{éq}}$:', 'p6Val_ceq', '70.0 uF', 'text-emerald-300'),
            metricCard('التوتر $u_1$ على $C_1$:', 'p6Val_u1', '18.0 V', 'text-cyan-300'),
            metricCard('التوتر $u_2$ على $C_2$:', 'p6Val_u2', '18.0 V', 'text-amber-300'),
            metricCard('الطاقة الكلية $E_{\\text{tot}}$:', 'p6Val_etot', '11.3 mJ', 'text-purple-300')
          ].join('');
          banner.innerHTML = `
            <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
              <span>🔌</span> <span>${state.assocKind === 'parallel' ? 'التوازي يجمع السعات ($C_{\\text{éq}} \\gt C_1$) لتضخيم الشحنة والطاقة تحت نفس التوتر!' : 'التوالي يوزع التوتر الكلي $18\\text{ V}$ ($u_1 + u_2 = U$)، مما يحمي المكثفين إذا بقيا دون $12\\text{ V}$!'}</span>
            </div>
          `;
          ruleBox.innerHTML = `
            <b>الفائدة العملية في الوطني:</b><br/>
            التوازي: تعظيم السعة والشحنة ($q_{\\text{éq}}=q_1+q_2$)؛ التوالي: تصغير السعة والقدرة على تحمّل توتر أرفع ($u_1=q/C_1$).
          `;
        }
      } else {
        subBar.classList.remove('hidden');
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">التحليل الطاقي:</span>
          <button type="button" data-p6-en="charge-bil" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.energyKind === 'charge-bil' ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">شحن وحصيلة $50\\%$</button>
          <button type="button" data-p6-en="discharge-e" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.energyKind === 'discharge-e' ? 'bg-rose-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">تفريغ ومماس $\\tau_E = \\frac{\\tau}{2}$</button>
        `;
        legend.innerHTML = `
          <span>تتبع الطاقة المخزونة $E_e(t)$ والطاقة المبددة بمفعول جول $E_J(t)$ ($C = 50\\;\\mu\\text{F}, E = 10\\text{ V} \\implies E_{\\max} = 2.50\\text{ mJ}$)</span>
          <span class="text-purple-300 font-semibold" dir="ltr">$E_{\\max} = \\frac{1}{2}C E^2 = 2.50\\text{ mJ}$</span>
        `;
        sliderLabel.innerHTML = 'الزمن النسبي $t / \\tau$:';
        metricsGrid.innerHTML = [
          metricCard('الطاقة المخزونة $E_e(t)$:', 'p6Val_ee', '1.00 mJ', 'text-cyan-300'),
          metricCard('الطاقة المبددة $E_J(0\\to t)$:', 'p6Val_ej', '2.16 mJ', 'text-rose-300'),
          metricCard('طاقة المولد $E_{\\text{gén}}(0\\to t)$:', 'p6Val_egen', '3.16 mJ', 'text-amber-300'),
          metricCard('المردود $\\rho(t)$:', 'p6Val_rho', '31.6 %', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>🔥</span> <span>${state.energyKind === 'charge-bil' ? 'عند $t=\\tau$ لا تبلغ الطاقة سوى $0.40\\,E_{\\max}$، وفي نهاية الشحن ($t \\ge 5\\tau$) يضيع نصف طاقة المولد ($50\\%$) بمفعول جول!' : 'في التفريغ، المماس لـ $E_e(t)$ عند $t=0$ يقطع محور الزمن في $\\tau/2$ وليس $\\tau$، وتتحول 100% من الطاقة إلى حرارة!'}</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>برهان القدرة والطاقة (2BAC PC):</b><br/>
          $P = u_C\\,i = C u_C \\frac{du_C}{dt} = \\frac{d}{dt}(\\frac{1}{2}Cu_C^2) \\implies E_e = \\frac{1}{2}Cu_C^2 = \\frac{1}{2}\\frac{q^2}{C}$.
        `;
      }

      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);

      if (state.mode === 'step-rc') {
        const R = 500, Cval = 50e-6, E = 10.0, tau = 25.0; // ms
        const u0 = state.stepType === 'discharge' ? E : (state.stepType === 'init-u0' ? 2.0 : 0.0);
        const uInf = state.stepType === 'discharge' ? 0.0 : E;
        const calcUc = (tr) => uInf + (u0 - uInf) * Math.exp(-tr);
        const calcI_mA = (tr) => (tr <= 0 && state.stepType === 'charge' ? 0 : ((uInf - u0) / R) * 1000 * Math.exp(-tr));
        const curTr = state.tRatio;
        const uc = calcUc(curTr);
        const imA = ((uInf - u0) / R) * 1000 * Math.exp(-curTr);
        const uR = state.stepType === 'discharge' ? -uc : (E - uc);

        api.renderTex(sliderVal, `t = ${(curTr * tau).toFixed(1)}\\text{ ms}\\; (${curTr.toFixed(2)}\\,\\tau)`);
        api.renderTex(statusEq, `u_C = ${uc.toFixed(2)}\\text{ V} \\;\\mid\\; i = ${imA.toFixed(2)}\\text{ mA} \\;\\mid\\; \\tau = ${tau.toFixed(1)}\\text{ ms}`);

        const plane = c.createPlane(W, H, { originX: 72, originY: 292, scaleX: 88, scaleY: 18 });
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 6, xStep: 1, yMin: -4, yMax: 12, yStep: 2 });
        c.drawAxes(ctx, plane);

        // 5tau boundary & asymptote
        c.drawLine(ctx, plane, 5.0, -3, 5.0, 11.5, { color: 'rgba(168,85,247,0.45)', dash: [5, 3] });
        c.drawLabel(ctx, '$5\\tau$ (Permanent)', plane.toPxX(4.15), plane.toPxY(11.6), { color: '#d8b4fe', font: 'bold 10px monospace' });
        if (uInf > 0) c.drawLine(ctx, plane, 0, E, 5.8, E, { color: 'rgba(148,163,184,0.45)', dash: [4, 3] });

        // Curve uC(t)
        c.plotCurve(ctx, plane, (x) => calcUc(x), 0, 5.8, { color: '#22d3ee', lineWidth: 3 });

        // Current i(t) scaled (20 mA -> 10 V visual scale: 0.5x)
        if (state.showCurrent) {
          c.plotCurve(ctx, plane, (x) => 0.5 * ((uInf - u0) / R) * 1000 * Math.exp(-x), 0.001, 5.8, { color: '#34d399', lineWidth: 2, dash: [5, 3] });
          c.drawPoint(ctx, plane, 0, 0, { fill: '#475569', radius: 4 });
          c.drawPoint(ctx, plane, 0, 0.5 * ((uInf - u0) / R) * 1000, { fill: '#34d399', radius: 4.5 });
          c.drawLabel(ctx, '$i(t)\\;(\\times 0.5\\text{ mA})$', plane.toPxX(0.18), plane.toPxY(state.stepType === 'discharge' ? -7.5 : 8.5), { color: '#6ee7b7', font: 'bold 10px monospace' });
        }

        c.drawProjections(ctx, plane, curTr, uc, { color: 'rgba(251,191,36,0.45)', dash: [3, 3] });
        c.drawPoint(ctx, plane, curTr, uc, { fill: '#fbbf24', radius: 6.5 });

        // Live Capacitor Plate Visual Box in top-right
        ctx.save();
        ctx.fillStyle = 'rgba(15,23,42,0.92)';
        ctx.fillRect(514, 18, 150, 96);
        ctx.strokeStyle = '#334155';
        ctx.strokeRect(514, 18, 150, 96);
        c.drawLabel(ctx, 'Charge Condensateur', 589, 36, { color: '#cbd5e1', font: 'bold 10px monospace', align: 'center' });
        const fillRatio = Math.max(0, Math.min(1, uc / E));
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(530, 50, 118, 22);
        ctx.fillStyle = '#22d3ee';
        ctx.fillRect(530, 50, 118 * fillRatio, 22);
        c.drawLabel(ctx, `$u_C/E = ${(fillRatio * 100).toFixed(0)}\\%$`, 589, 94, { color: '#67e8f9', font: 'bold 11px monospace', align: 'center' });
        ctx.restore();

        c.drawLabel(ctx, '$u_C\\;(\\text{V})$', 12, 24, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t / \\tau$', W - 18, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#p6Val_uC'), `${uc.toFixed(2)}\\text{ V}`);
        api.renderTex(hostEl.querySelector('#p6Val_i'), `${imA.toFixed(2)}\\text{ mA}`);
        api.renderTex(hostEl.querySelector('#p6Val_uR'), `${uR.toFixed(2)}\\text{ V}`);
        api.setMathHtml(hostEl.querySelector('#p6Val_reg'), curTr < 5 ? 'انتقالي ($t \\lt 5\\tau$)' : 'دائم ($t \\ge 5\\tau$)');
      } else if (state.mode === 'tau-dim') {
        const tauMs = state.R_ohm * state.C_uF * 1e-3;
        const E = state.E_volt;
        const I0_mA = (E / state.R_ohm) * 1000;
        const isCh = state.tauType === 'charge';

        api.renderTex(sliderVal, `R = ${state.R_ohm.toFixed(0)}\\;\\Omega \\;\\mid\\; C = ${state.C_uF}\\;\\mu\\text{F}`);
        api.renderTex(statusEq, `\\tau = RC = ${tauMs.toFixed(1)}\\text{ ms} \\;\\mid\\; 5\\tau = ${(5 * tauMs).toFixed(0)}\\text{ ms}`);

        const plane = c.createPlane(W, H, { originX: 68, originY: 325, scaleX: 3.4, scaleY: 18 }); // x in ms [0..170], y in V [0..16]
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 170, xStep: 25, yMin: 0, yMax: 16, yStep: 2 });
        c.drawAxes(ctx, plane);

        // Reference curve tau0 = 25 ms (R0=500, C0=50)
        c.plotCurve(ctx, plane, (t) => (isCh ? E * (1 - Math.exp(-t / 25.0)) : E * Math.exp(-t / 25.0)), 0, 165, { color: 'rgba(148,163,184,0.45)', lineWidth: 2, dash: [4, 3] });

        // Active curve
        c.plotCurve(ctx, plane, (t) => (isCh ? E * (1 - Math.exp(-t / tauMs)) : E * Math.exp(-t / tauMs)), 0, 165, { color: isCh ? '#fbbf24' : '#f43f5e', lineWidth: 3 });

        // Tangent at t = 0 hitting E (or 0) at t = tauMs
        if (tauMs <= 165) {
          c.drawLine(ctx, plane, 0, isCh ? 0 : E, tauMs, isCh ? E : 0, { color: '#22d3ee', lineWidth: 2, dash: [5, 3] });
          const yTau = isCh ? 0.63212 * E : 0.36788 * E;
          c.drawProjections(ctx, plane, tauMs, yTau, { color: '#22d3ee', dash: [3, 3] });
          c.drawPoint(ctx, plane, tauMs, yTau, { fill: '#22d3ee', radius: 6 });
          c.drawLabel(ctx, `$\\tau = ${tauMs.toFixed(1)}\\text{ ms}$`, Math.min(W - 95, plane.toPxX(tauMs) + 6), plane.toPxY(yTau) - 8, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        }

        c.drawLine(ctx, plane, 0, E, 165, E, { color: 'rgba(52,211,153,0.45)', dash: [4, 3] });
        c.drawLabel(ctx, `$E = ${E.toFixed(0)}\\text{ V}$`, plane.toPxX(5), plane.toPxY(E) - 6, { color: '#6ee7b7', font: 'bold 10px monospace' });
        c.drawLabel(ctx, '$u_C\\;(\\text{V})$', 10, 24, { color: '#fde68a', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t\\;(\\text{ms})$', W - 18, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#p6Val_tau'), `${tauMs.toFixed(1)}\\text{ ms}`);
        api.renderTex(hostEl.querySelector('#p6Val_5tau'), `${(5 * tauMs).toFixed(0)}\\text{ ms}`);
        api.renderTex(hostEl.querySelector('#p6Val_utau'), `${(isCh ? 0.632 * E : 0.368 * E).toFixed(2)}\\text{ V}`);
        api.renderTex(hostEl.querySelector('#p6Val_i0'), `${I0_mA.toFixed(1)}\\text{ mA}`);
      } else if (state.mode === 'ideal-assoc') {
        if (state.assocKind === 'ideal') {
          const I0 = 0.50e-3, Cval = 50e-6; // slope k = 10 V/s
          const tSec = (state.tRatio / 5.5) * 1.4; // up to 1.4 s
          const uC = (I0 / Cval) * tSec;
          const q_mC = I0 * tSec * 1e3;
          const Ee_mJ = 0.5 * Cval * uC * uC * 1e3;

          api.renderTex(sliderVal, `t = ${tSec.toFixed(2)}\\text{ s}`);
          api.renderTex(statusEq, `u_C(t) = ${(I0 / Cval).toFixed(1)}\\,t = ${uC.toFixed(2)}\\text{ V} \\;\\mid\\; q = ${q_mC.toFixed(2)}\\text{ mC}`);

          const plane = c.createPlane(W, H, { originX: 72, originY: 326, scaleX: 360, scaleY: 18 });
          c.drawGrid(ctx, plane, { xMin: 0, xMax: 1.5, xStep: 0.25, yMin: 0, yMax: 16, yStep: 2 });
          c.drawAxes(ctx, plane);
          c.plotCurve(ctx, plane, (x) => (I0 / Cval) * x, 0, 1.45, { color: '#34d399', lineWidth: 3 });

          // Shade energy triangle on uC vs t visually? Note Ee = area of q vs uC, draw slope triangle cleanly
          c.drawProjections(ctx, plane, tSec, uC, { color: 'rgba(34,211,238,0.45)', dash: [3, 3] });
          c.drawPoint(ctx, plane, tSec, uC, { fill: '#22d3ee', radius: 6.5 });
          c.drawLabel(ctx, '$u_C(t) = \\frac{I_0}{C}\\,t$ (linéaire !)', plane.toPxX(0.42), plane.toPxY(11.5), { color: '#6ee7b7', font: 'bold 11px monospace' });
          c.drawLabel(ctx, '$t\\;(\\text{s})$', W - 18, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });
          c.drawLabel(ctx, '$u_C\\;(\\text{V})$', 10, 24, { color: '#6ee7b7', font: 'bold 10.5px monospace' });

          api.renderTex(hostEl.querySelector('#p6Val_slope'), `${(I0 / Cval).toFixed(1)}\\text{ V/s}`);
          api.renderTex(hostEl.querySelector('#p6Val_linU'), `${uC.toFixed(2)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p6Val_q'), `${q_mC.toFixed(2)}\\text{ mC}`);
          api.renderTex(hostEl.querySelector('#p6Val_elin'), `${Ee_mJ.toFixed(2)}\\text{ mJ}`);
        } else {
          const C1 = 40.0, C2 = state.C2_uF, U = 18.0, Umax = 12.0;
          const isPar = state.assocKind === 'parallel';
          const Ceq = isPar ? (C1 + C2) : (C1 * C2) / (C1 + C2);
          const u1 = isPar ? U : (Ceq * U) / C1;
          const u2 = isPar ? U : (Ceq * U) / C2;
          const Etot_mJ = 0.5 * Ceq * 1e-6 * U * U * 1e3;

          api.renderTex(sliderVal, `C_2 = ${C2.toFixed(0)}\\;\\mu\\text{F} \\;\\mid\\; C_1 = ${C1}\\;\\mu\\text{F}`);
          api.renderTex(statusEq, `C_{\\text{éq}} = ${Ceq.toFixed(1)}\\;\\mu\\text{F} \\;\\mid\\; u_1 = ${u1.toFixed(1)}\\text{ V} \\;\\mid\\; u_2 = ${u2.toFixed(1)}\\text{ V}`);

          ctx.save();
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(24, 24, 632, 342);
          ctx.strokeStyle = '#334155';
          ctx.strokeRect(24, 24, 632, 342);

          c.drawLabel(ctx, isPar ? 'ASSOCIATION PARALLÈLE ($u = 18\\text{ V}$ sur chacun)' : 'ASSOCIATION SÉRIE ($u_1 + u_2 = 18\\text{ V},\\; U_{\\max} = 12\\text{ V}$)', 46, 56, { color: '#fde68a', font: 'bold 12px monospace' });

          // Bar gauges for u1, u2 relative to Umax = 12V danger threshold
          const drawGauge = (labelTex, val, yPos) => {
            const safe = val <= Umax;
            c.drawLabel(ctx, `$ ${labelTex} = ${val.toFixed(1)}\\text{ V}$ ${safe ? '(SÛR)' : '(CLAQUAGE $\\gt 12\\text{ V}$ !)'}`, 48, yPos - 10, { color: safe ? '#6ee7b7' : '#fda4af', font: 'bold 11px monospace' });
            ctx.fillStyle = '#020617';
            ctx.fillRect(48, yPos, 540, 34);
            ctx.fillStyle = safe ? '#34d399' : '#f43f5e';
            ctx.fillRect(48, yPos, Math.min(540, (val / 20.0) * 540), 34);
            // Umax = 12V marker line
            const xMax = 48 + (Umax / 20.0) * 540;
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.5;
            ctx.beginPath(); ctx.moveTo(xMax, yPos - 6); ctx.lineTo(xMax, yPos + 40); ctx.stroke();
          };
          drawGauge('u_1\\; (C_1 = 40\\;\\mu\\text{F})', u1, 118);
          drawGauge(`u_2\\; (C_2 = ${C2.toFixed(0)}\\;\\mu\\text{F})`, u2, 204);

          c.drawLabel(ctx, 'Seuil $U_{\\max} = 12\\text{ V}$', 48 + (Umax / 20.0) * 540, 272, { color: '#fde68a', font: 'bold 10.5px monospace', align: 'center' });
          c.drawLabel(ctx, `Capacité équivalente $C_{\\text{éq}} = ${Ceq.toFixed(1)}\\;\\mu\\text{F}$  $\\mid$  Énergie $= ${Etot_mJ.toFixed(2)}\\text{ mJ}$`, 48, 326, { color: '#67e8f9', font: 'bold 12px monospace' });
          ctx.restore();

          api.renderTex(hostEl.querySelector('#p6Val_ceq'), `${Ceq.toFixed(1)}\\;\\mu\\text{F}`);
          api.renderTex(hostEl.querySelector('#p6Val_u1'), `${u1.toFixed(1)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p6Val_u2'), `${u2.toFixed(1)}\\text{ V}`);
          api.renderTex(hostEl.querySelector('#p6Val_etot'), `${Etot_mJ.toFixed(2)}\\text{ mJ}`);
        }
      } else {
        const Emax = 2.50; // mJ for 50 uF & 10 V
        const tr = state.tRatio;
        const isCh = state.energyKind === 'charge-bil';
        let Ee, Ej, Egen, rho;
        if (isCh) {
          const factor = 1 - Math.exp(-tr);
          Ee = Emax * factor * factor;
          Egen = 2 * Emax * factor; // since C*E^2 = 2*Emax
          Ej = Math.max(0, Egen - Ee);
          rho = Egen > 1e-6 ? (Ee / Egen) * 100 : 0;
        } else {
          Ee = Emax * Math.exp(-2 * tr);
          Ej = Emax - Ee;
          Egen = 0;
          rho = 0;
        }

        api.renderTex(sliderVal, `t = ${tr.toFixed(2)}\\,\\tau`);
        api.renderTex(statusEq, isCh
          ? `E_e = ${Ee.toFixed(2)}\\text{ mJ} \\;\\mid\\; E_J = ${Ej.toFixed(2)}\\text{ mJ} \\;\\mid\\; \\rho = ${rho.toFixed(1)}\\%`
          : `E_e = ${Ee.toFixed(2)}\\text{ mJ} \\;\\mid\\; E_J = ${Ej.toFixed(2)}\\text{ mJ}\\; (100\\% \\to \\text{Joule})`);

        const plane = c.createPlane(W, H, { originX: 72, originY: 320, scaleX: 90, scaleY: 94 }); // x: t/tau [0..5.5], y: Ee (mJ) [0..3.0]
        c.drawGrid(ctx, plane, { xMin: 0, xMax: 5.5, xStep: 1, yMin: 0, yMax: 2.8, yStep: 0.5 });
        c.drawAxes(ctx, plane);

        c.drawLine(ctx, plane, 0, Emax, 5.4, Emax, { color: 'rgba(148,163,184,0.45)', dash: [4, 3] });
        c.drawLabel(ctx, '$E_{\\max} = 2.50\\text{ mJ}$', plane.toPxX(0.15), plane.toPxY(Emax) - 8, { color: '#cbd5e1', font: 'bold 10px monospace' });

        if (isCh) {
          c.plotCurve(ctx, plane, (x) => Emax * Math.pow(1 - Math.exp(-x), 2), 0, 5.4, { color: '#22d3ee', lineWidth: 3 });
          c.plotCurve(ctx, plane, (x) => 2 * Emax * (1 - Math.exp(-x)) - Emax * Math.pow(1 - Math.exp(-x), 2), 0, 5.4, { color: '#f43f5e', lineWidth: 2.4, dash: [5, 3] });
          c.drawPoint(ctx, plane, 1.0, Emax * Math.pow(1 - Math.exp(-1), 2), { fill: '#a855f7', radius: 4.5 });
          c.drawLabel(ctx, '$E_e(\\tau) = 0.40\\,E_{\\max}$', plane.toPxX(1.1), plane.toPxY(1.0) + 14, { color: '#d8b4fe', font: 'bold 10px monospace' });
          c.drawLabel(ctx, '$E_J(t)$ dissipée', plane.toPxX(3.2), plane.toPxY(2.25), { color: '#fda4af', font: 'bold 10px monospace' });
        } else {
          c.plotCurve(ctx, plane, (x) => Emax * Math.exp(-2 * x), 0, 5.4, { color: '#f43f5e', lineWidth: 3 });
          // Tangent at t = 0 hitting axis at 0.5 tau
          c.drawLine(ctx, plane, 0, Emax, 0.5, 0, { color: '#fbbf24', lineWidth: 2, dash: [5, 3] });
          c.drawPoint(ctx, plane, 0.5, 0, { fill: '#fbbf24', radius: 5 });
          c.drawLabel(ctx, 'Tangente $\\to \\tau/2$ !', plane.toPxX(0.55), plane.toPxY(0.15) - 6, { color: '#fde68a', font: 'bold 10.5px monospace' });
        }

        c.drawProjections(ctx, plane, tr, Ee, { color: 'rgba(168,85,247,0.5)', dash: [3, 3] });
        c.drawPoint(ctx, plane, tr, Ee, { fill: '#22d3ee', radius: 6.5 });
        c.drawLabel(ctx, '$E_e\\;(\\text{mJ})$', 10, 24, { color: '#67e8f9', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, '$t / \\tau$', W - 18, plane.originY + 20, { color: '#94a3b8', font: 'bold 10.5px monospace', align: 'right' });

        api.renderTex(hostEl.querySelector('#p6Val_ee'), `${Ee.toFixed(2)}\\text{ mJ}`);
        api.renderTex(hostEl.querySelector('#p6Val_ej'), `${Ej.toFixed(2)}\\text{ mJ}`);
        api.renderTex(hostEl.querySelector('#p6Val_egen'), isCh ? `${Egen.toFixed(2)}\\text{ mJ}` : '0.00\\text{ mJ}');
        api.renderTex(hostEl.querySelector('#p6Val_rho'), isCh ? `${rho.toFixed(1)}\\,\\%` : '\\text{—}');
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'step-rc' || modeId === 'energy-rc') {
        slider.min = 0; slider.max = 5.5; slider.step = 0.05; slider.value = state.tRatio.toFixed(2);
      } else if (modeId === 'tau-dim') {
        slider.min = 100; slider.max = 1600; slider.step = 25; slider.value = Math.round(state.R_ohm);
      } else {
        if (state.assocKind === 'ideal') {
          slider.min = 0; slider.max = 5.5; slider.step = 0.05; slider.value = state.tRatio.toFixed(2);
        } else {
          slider.min = 10; slider.max = 100; slider.step = 2; slider.value = Math.round(state.C2_uF);
        }
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-p6-mode]');
      if (mBtn) return setMode(mBtn.dataset.p6Mode);
      const sBtn = e.target.closest('[data-p6-step]');
      if (sBtn) {
        state.stepType = sBtn.dataset.p6Step;
        syncChrome();
        return drawFrame();
      }
      const cBtn = e.target.closest('[data-p6-curr]');
      if (cBtn) {
        state.showCurrent = !state.showCurrent;
        syncChrome();
        return drawFrame();
      }
      const ttBtn = e.target.closest('[data-p6-tautype]');
      if (ttBtn) {
        state.tauType = ttBtn.dataset.p6TauType || ttBtn.dataset.p6Tautype;
        syncChrome();
        return drawFrame();
      }
      const capBtn = e.target.closest('[data-p6-c]');
      if (capBtn) {
        state.C_uF = state.C_uF === 50 ? 80 : state.C_uF === 80 ? 20 : 50;
        syncChrome();
        return drawFrame();
      }
      const eBtn = e.target.closest('[data-p6-e]');
      if (eBtn) {
        state.E_volt = state.E_volt < 12 ? 14.0 : 10.0;
        syncChrome();
        return drawFrame();
      }
      const aBtn = e.target.closest('[data-p6-assoc]');
      if (aBtn) {
        state.assocKind = aBtn.dataset.p6Assoc;
        setMode('ideal-assoc');
        return;
      }
      const enBtn = e.target.closest('[data-p6-en]');
      if (enBtn) {
        state.energyKind = enBtn.dataset.p6En;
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
      state.stepType = 'charge';
      state.showCurrent = true;
      state.tRatio = 1.0;
      state.tauType = 'charge';
      state.R_ohm = 500;
      state.C_uF = 50;
      state.E_volt = 10.0;
      state.assocKind = 'ideal';
      state.C2_uF = 30;
      state.energyKind = 'charge-bil';
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'step-rc' || state.mode === 'energy-rc') state.tRatio = v;
      else if (state.mode === 'tau-dim') state.R_ohm = v;
      else if (state.assocKind === 'ideal') state.tRatio = v;
      else state.C2_uF = v;
      drawFrame();
    });

    hostEl._p6SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('step-rc');
  }

  global.EulerAcademy.registerSimulator('phys-06', { mount });
})(window);
