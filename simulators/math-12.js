/**
 * Euler Academy — Interactive 4-Mode Probability & Binomial Laboratory (Math Lesson 12 — 2BAC PC)
 * (1. Combinatorial Sampling Urn (Simultaneous C(n,p), Ordered without Replacement A(n,p), Ordered with Replacement n^p),
 *  2. Weighted Probability Tree, Law of Total Probabilities P(B) & Inverse Conditioning P_B(A),
 *  3. Discrete Random Variable X: Law Bar Chart, Center-of-Mass Fulcrum E(X) & Standard Deviation sigma(X),
 *  4. Binomial Distribution B(n, p): Live PMF Histogram, Skewness & At-Least-One Rule P(Y >= 1) = 1 - (1-p)^n)
 */
(function (global) {
  'use strict';

  const C = () => global.EulerCanvas;

  const MODES_META = [
    { id: 'tirages', label: '1. نماذج السحب ومعامل الترتيب', activeCls: 'bg-cyan-500 text-slate-950 shadow' },
    { id: 'cond-tree', label: '2. شجرة الاحتمالات و $P_B(A)$', activeCls: 'bg-emerald-500 text-slate-950 shadow' },
    { id: 'va-stats', label: '3. المتغير العشوائي $E(X)$ و $\\sigma(X)$', activeCls: 'bg-purple-500 text-slate-950 shadow' },
    { id: 'binomial', label: '4. التوزيع الحداني $\\mathcal{B}(n, p)$', activeCls: 'bg-amber-500 text-slate-950 shadow' }
  ];

  const DRAW_MODES = {
    sim: { label: 'في آن واحد ($C_n^p$)' },
    sans: { label: 'بالتتابع وبدون إحلال ($A_n^p$)' },
    avec: { label: 'بالتتابع وبإحلال ($n^p$)' }
  };

  const TREE_PRESETS = {
    urns: { pa: 0.35, pba: 0.67, pbaBar: 0.38, label: 'صندوقان ($U_1 / U_2$)' },
    diag: { pa: 0.15, pba: 0.92, pbaBar: 0.06, label: 'اختبار طبي ($M / \\bar{M}$)' },
    prod: { pa: 0.60, pba: 0.05, pbaBar: 0.10, label: 'خطا إنتاج ($M_1 / M_2$)' }
  };

  const LAW_PRESETS = {
    urn: { x: [0, 1, 2], base: [0.30, 0.60, 0.10], label: 'سحب $3B+2R$' },
    dice: { x: [1, 2, 3, 4], base: [0.25, 0.35, 0.25, 0.15], label: 'مجموع نقطتين' },
    gain: { x: [-9, 0, 9, 18], base: [0.296, 0.444, 0.222, 0.038], label: 'لعبة رهان $G$' }
  };

  const BINOM_N_PRESETS = {
    four: { n: 4, label: '$n = 4$ اختبارات' },
    six: { n: 6, label: '$n = 6$ اختبارات' },
    ten: { n: 10, label: '$n = 10$ اختبارات' }
  };

  function comb(n, k) {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    let res = 1;
    for (let i = 1; i <= Math.min(k, n - k); i++) {
      res = (res * (n - i + 1)) / i;
    }
    return Math.round(res);
  }

  function perm(n, k) {
    if (k < 0 || k > n) return 0;
    let res = 1;
    for (let i = 0; i < k; i++) res *= (n - i);
    return res;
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
      mode: 'tirages',
      drawKey: 'sim', // 'sim' | 'sans' | 'avec'
      nRed: 4, // Red balls [2..6] with Blue fixed at 4 -> N = nRed + 4
      treeKey: 'urns', // 'urns' | 'diag' | 'prod'
      priorPa: 0.35, // [0.10 .. 0.90]
      lawKey: 'urn', // 'urn' | 'dice' | 'gain'
      bias: 0.50, // [0.10 .. 0.90]
      binomKey: 'four', // 'four' | 'six' | 'ten'
      pSucc: 0.35, // [0.05 .. 0.95]
      animPhase: 0,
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
                مختبر حساب الاحتمالات • الرياضيات الدرس 12
              </span>
              <span class="text-xs text-slate-400 font-mono">Simulateur Dénombrement, Arbre, V.A. &amp; Loi Binomiale (4 Modes)</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-extrabold text-white">
              محاكي نماذج السحب الثلاثة، شجرة الاحتمالات الكلية، المتغير العشوائي $E(X)$، والتوزيع الحداني $\\mathcal{B}(n, p)$
            </h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${MODES_META.map((m) => `
              <button type="button" data-m12-mode="${m.id}" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-400 hover:text-white transition">
                ${m.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div id="m12SubBar" class="mb-4 flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-slate-950/75 border border-slate-800"></div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div class="xl:col-span-7 bg-[#050811] rounded-2xl border border-slate-800 p-2 sm:p-4 flex flex-col">
            <div id="m12Legend" class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 mb-3 px-1"></div>

            <div class="w-full overflow-x-auto pb-1">
              <canvas id="m12Canvas" width="680" height="390" class="w-full h-auto block mx-auto rounded-xl bg-slate-950/70 border border-slate-800/80"></canvas>
            </div>

            <div class="mt-4 pt-4 border-t border-slate-800/80 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" id="m12PlayBtn" class="px-3.5 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold transition">▶ تشغيل المحاكاة</button>
                  <button type="button" id="m12ResetBtn" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">↺ إعادة ضبط</button>
                </div>
                <span id="m12StatusEq" class="text-xs font-mono text-cyan-300" dir="ltr">$\text{Card}(\Omega)=56 \;\mid\; P(2R,1B)=0.429$</span>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-1">
                  <span id="m12SliderLabel" class="text-slate-300 font-semibold"></span>
                  <span id="m12SliderVal" class="font-mono text-cyan-300 font-bold" dir="ltr"></span>
                </div>
                <input type="range" id="m12Slider" min="2" max="6" step="1" value="4" class="w-full accent-cyan-400 cursor-pointer" dir="ltr" />
              </div>
            </div>
          </div>

          <div class="xl:col-span-5 space-y-4">
            <div id="m12MetricsGrid" class="grid grid-cols-2 gap-3 text-xs"></div>
            <div id="m12Banner"></div>
            <div id="m12RuleBox" class="p-4 rounded-2xl bg-slate-950/90 border border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = hostEl.querySelector('#m12Canvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const subBar = hostEl.querySelector('#m12SubBar');
    const legend = hostEl.querySelector('#m12Legend');
    const playBtn = hostEl.querySelector('#m12PlayBtn');
    const resetBtn = hostEl.querySelector('#m12ResetBtn');
    const statusEq = hostEl.querySelector('#m12StatusEq');
    const slider = hostEl.querySelector('#m12Slider');
    const sliderLabel = hostEl.querySelector('#m12SliderLabel');
    const sliderVal = hostEl.querySelector('#m12SliderVal');
    const metricsGrid = hostEl.querySelector('#m12MetricsGrid');
    const banner = hostEl.querySelector('#m12Banner');
    const ruleBox = hostEl.querySelector('#m12RuleBox');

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
      state.animPhase = (state.animPhase + dt * 2.2) % (Math.PI * 2);

      if (state.mode === 'cond-tree') {
        state.priorPa += dt * 0.16;
        if (state.priorPa > 0.90) state.priorPa = 0.10;
        slider.value = state.priorPa.toFixed(2);
      } else if (state.mode === 'va-stats') {
        state.bias += dt * 0.22;
        if (state.bias > 0.90) state.bias = 0.10;
        slider.value = state.bias.toFixed(2);
      } else if (state.mode === 'binomial') {
        state.pSucc += dt * 0.18;
        if (state.pSucc > 0.95) state.pSucc = 0.05;
        slider.value = state.pSucc.toFixed(2);
      }

      drawFrame();
      state.rafId = global.requestAnimationFrame(stepAnim);
    }

    function syncModeButtons() {
      MODES_META.forEach((m) => {
        const b = hostEl.querySelector(`[data-m12-mode="${m.id}"]`);
        if (!b) return;
        b.className = m.id === state.mode
          ? `px-3 py-2 rounded-xl text-xs font-bold transition ${m.activeCls}`
          : 'px-3 py-2 rounded-xl text-xs font-bold transition bg-slate-900 text-slate-400 hover:text-white';
      });
    }

    function syncChrome() {
      if (state.mode === 'tirages') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">نوع السحب لـ $3$ كرات ($2$ حمراء + $1$ زرقاء):</span>
          ${Object.entries(DRAW_MODES).map(([k, m]) => `
            <button type="button" data-m12-draw="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.drawKey === k ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${m.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>صندوق يحتوي على $n_R$ كرة حمراء و $4$ كرات زرقاء ($N = n_R + 4$)، نسحب $p = 3$ كرات</span>
          <span class="text-cyan-300" dir="ltr">معامل الترتيب: $\\frac{3!}{2!1!} = 3$ (عند التتابع)</span>
        `;
        sliderLabel.innerHTML = 'عدد الكرات الحمراء في الصندوق $n_R$:';
        metricsGrid.innerHTML = [
          metricCard('كون الإمكانيات $\\text{Card}(\\Omega)$:', 'm12Val_omega', '56', 'text-cyan-300'),
          metricCard('معامل الترتيب المستعمل:', 'm12Val_ord', '$1$ (تزامني)', 'text-amber-300'),
          metricCard('$\\text{Card}(2R + 1B)$:', 'm12Val_fav', '24', 'text-purple-300'),
          metricCard('الاحتمال $P(2R + 1B)$:', 'm12Val_prob', '0.4286', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center gap-2">
            <span>🎲</span> <span>في السحب التزامني $C_n^p$ لا يُضرب في معامل الترتيب أبداً، بينما في السحب بالتتابع ($A_n^p$ أو $n^p$) نضرب في $\\frac{3!}{2!1!} = 3$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>ملخص السحب الثلاثة:</b><br/>
          • تزامني: <bdi class="math-inline" dir="ltr">$\\frac{C_{n_R}^2 C_4^1}{C_N^3}$</bdi>؛ • بدون إحلال: <bdi class="math-inline" dir="ltr">$\\frac{3 A_{n_R}^2 A_4^1}{A_N^3}$</bdi>؛ • بإحلال: <bdi class="math-inline" dir="ltr">$\\frac{3 n_R^2 \\cdot 4}{N^3}$</bdi>.
        `;
      } else if (state.mode === 'cond-tree') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">الوضعية التطبيقية:</span>
          ${Object.entries(TREE_PRESETS).map(([k, p]) => `
            <button type="button" data-m12-tree="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.treeKey === k ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>شجرة الاحتمالات المرجحة لتجزيء $\\{A, \\bar{A}\\}$ وحساب $P(B)$ والاحتمال العكسي $P_B(A)$</span>
          <span class="text-emerald-300" dir="ltr">$P_B(A) = \\frac{P(A \\cap B)}{P(B)}$</span>
        `;
        sliderLabel.innerHTML = 'الاحتمال القبلي $P(A)$:';
        metricsGrid.innerHTML = [
          metricCard('المسار الأول $P(A \\cap B)$:', 'm12Val_pab', '0.2345', 'text-cyan-300'),
          metricCard('المسار الثاني $P(\\bar{A} \\cap B)$:', 'm12Val_pnab', '0.2470', 'text-purple-300'),
          metricCard('الاحتمالات الكلية $P(B)$:', 'm12Val_pb', '0.4815', 'text-emerald-300'),
          metricCard('الاحتمال العكسي $P_B(A)$:', 'm12Val_pba', '0.4870', 'text-amber-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-2">
            <span>🌿</span> <span>لاحظ كيف يتأثر $P_B(A)$ بقوة بالاحتمال القبلي $P(A)$ وليس فقط بـ $P_A(B)$ — خصوصاً في الاختبارات الطبية النادرة!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>قاعدتا الشجرة في الوطني:</b><br/>
          <bdi class="math-inline" dir="ltr">$P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)$</bdi> و <bdi class="math-inline" dir="ltr">$P_B(A) = \\frac{P(A\\cap B)}{P(B)}$</bdi>.
        `;
      } else if (state.mode === 'va-stats') {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">مثال المتغير العشوائي $X$:</span>
          ${Object.entries(LAW_PRESETS).map(([k, p]) => `
            <button type="button" data-m12-law="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.lawKey === k ? 'bg-purple-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>مخطط قانون احتمال $X$، نقطة التوازن $E(X)$، وتشتت $\\sigma(X) = \\sqrt{V(X)}$</span>
          <span class="text-purple-300" dir="ltr">$\\sum p_i = 1 \\;\\mid\\; V(X) = E(X^2) - [E(X)]^2$</span>
        `;
        sliderLabel.innerHTML = 'انزياح ثقل التوزيع نحو القيم الكبرى ($\\alpha$):';
        metricsGrid.innerHTML = [
          metricCard('الأمل الرياضي $E(X)$:', 'm12Val_ex', '0.800', 'text-amber-300'),
          metricCard('عزم التربيع $E(X^2)$:', 'm12Val_ex2', '1.000', 'text-cyan-300'),
          metricCard('المغايرة $V(X)$:', 'm12Val_vx', '0.360', 'text-purple-300'),
          metricCard('الانحراف الطرازي $\\sigma(X)$:', 'm12Val_sig', '0.600', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-purple-500/15 border border-purple-500/40 text-purple-300 font-bold text-xs flex items-center gap-2">
            <span>⚖️</span> <span>الأمل الرياضي $E(X)$ هو مركز ثقل التوزيع، والمغايرة $V(X) = E(X^2) - [E(X)]^2 \\ge 0$ تقيس اتساع تشتت القيم حوله!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>التحقق قبل الحساب:</b><br/>
          تأكد دوماً من <bdi class="math-inline" dir="ltr">$\\sum P(X=x_i) = 1$</bdi>، ثم استعمل <bdi class="math-inline" dir="ltr">$\\sigma(X) = \\sqrt{E(X^2) - (E(X))^2}$</bdi>.
        `;
      } else {
        subBar.innerHTML = `
          <span class="text-xs text-slate-400 font-semibold px-1">عدد الاختبارات المستقلة $n$:</span>
          ${Object.entries(BINOM_N_PRESETS).map(([k, p]) => `
            <button type="button" data-m12-n="${k}" class="px-2.5 py-1.5 rounded-xl text-xs font-bold ${state.binomKey === k ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'} transition">${p.label}</button>
          `).join('')}
        `;
        legend.innerHTML = `
          <span>التوزيع الحداني $Y \\sim \\mathcal{B}(n, p)$: احتمال كل $k \\in \\{0,\\dots,n\\}$ وقاعدة «على الأقل نجاح واحد»</span>
          <span class="text-amber-300" dir="ltr">$P(Y=k) = C_n^k\\,p^k(1-p)^{n-k}$</span>
        `;
        sliderLabel.innerHTML = 'احتمال النجاح الفردي $p$:';
        metricsGrid.innerHTML = [
          metricCard('الأمل الرياضي $E(Y) = np$:', 'm12Val_ey', '1.40', 'text-amber-300'),
          metricCard('المغايرة $V(Y) = np(1-p)$:', 'm12Val_vy', '0.910', 'text-cyan-300'),
          metricCard('الانحراف الطرازي $\\sigma(Y)$:', 'm12Val_sigy', '0.954', 'text-purple-300'),
          metricCard('$P(Y \\ge 1) = 1-(1-p)^n$:', 'm12Val_pge1', '0.8215', 'text-emerald-300')
        ].join('');
        banner.innerHTML = `
          <div class="p-3 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2">
            <span>📊</span> <span>ذروة المدرج تتجه دوماً نحو $E(Y) = np$! وعند $p = 0.5$ يصبح التوزيع الحداني متماثلاً تماماً حول $\\frac{n}{2}$!</span>
          </div>
        `;
        ruleBox.innerHTML = `
          <b>مفاتيح $\\mathcal{B}(n, p)$ السريعة:</b><br/>
          تأكد أن السحب <b>بإحلال/باستقلالية</b>، واحسب مباشرة <bdi class="math-inline" dir="ltr">$E=np$</bdi> و <bdi class="math-inline" dir="ltr">$V=np(1-p)$</bdi> و <bdi class="math-inline" dir="ltr">$P(Y\\ge 1) = 1 - (1-p)^n$</bdi>.
        `;
      }
      api.renderMath(hostEl);
    }

    function drawFrame() {
      const c = C();
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, W, H);

      if (state.mode === 'tirages') {
        const nR = state.nRed;
        const nB = 4;
        const N = nR + nB;
        let omega = 1;
        let fav = 1;
        let ord = 1;
        if (state.drawKey === 'sim') {
          omega = comb(N, 3);
          ord = 1;
          fav = comb(nR, 2) * comb(nB, 1);
        } else if (state.drawKey === 'sans') {
          omega = perm(N, 3);
          ord = 3;
          fav = ord * perm(nR, 2) * perm(nB, 1);
        } else {
          omega = Math.pow(N, 3);
          ord = 3;
          fav = ord * nR * nR * nB;
        }
        const prob = fav / omega;

        // Left Urn Panel (x: 24..274)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(24, 34, 240, 326, 16);
        ctx.fill();
        ctx.stroke();
        c.drawLabel(ctx, `الصندوق: $ ${nR}$ حمراء $+$ $ ${nB}$ زرقاء ($N=${N}$)`, 38, 22, { color: '#67e8f9', font: 'bold 11px monospace' });

        // Draw balls inside urn with gentle hover oscillation when playing
        const balls = [];
        for (let i = 0; i < nR; i++) balls.push({ col: '#f43f5e', stroke: '#fda4af', txt: 'R' });
        for (let j = 0; j < nB; j++) balls.push({ col: '#38bdf8', stroke: '#bae6fd', txt: 'B' });

        balls.forEach((b, idx) => {
          const colIdx = idx % 3;
          const rowIdx = Math.floor(idx / 3);
          const bx = 66 + colIdx * 76 + (state.playing ? 3 * Math.sin(state.animPhase + idx) : 0);
          const by = 84 + rowIdx * 70 + (state.playing ? 3 * Math.cos(state.animPhase + idx * 0.7) : 0);
          ctx.beginPath();
          ctx.arc(bx, by, 21, 0, Math.PI * 2);
          ctx.fillStyle = b.col;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = b.stroke;
          ctx.stroke();
          c.drawLabel(ctx, `$ ${b.txt}_{${idx + 1}}$`, bx, by, { color: '#ffffff', font: 'bold 11px monospace', align: 'center', baseline: 'middle' });
        });

        // Right Combinatorial Breakdown & Visual Meter (x: 292..656)
        ctx.fillStyle = 'rgba(15, 23, 42, 0.65)';
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(292, 34, 364, 326, 16);
        ctx.fill();
        ctx.stroke();

        const modeFormula = state.drawKey === 'sim' ? 'C_n^p' : state.drawKey === 'sans' ? 'A_n^p' : 'n^p';
        c.drawLabel(ctx, `سحب $p = 3$ : نمط $ ${modeFormula}$`, 312, 62, { color: '#fde68a', font: 'bold 12px monospace' });
        c.drawLabel(ctx, `$\\text{Card}(\\Omega) = ${omega}$`, 312, 94, { color: '#67e8f9', font: 'bold 12px monospace' });
        c.drawLabel(ctx, ord === 1 ? 'معامل الترتيب $= 1$ (تزامني: لا ترتيب)' : 'معامل الترتيب $= \\frac{3!}{2!1!} = 3$', 312, 122, { color: ord === 1 ? '#cbd5e1' : '#fcd34d', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `$\\text{Card}(2R, 1B) = ${fav}$`, 312, 150, { color: '#e9d5ff', font: 'bold 12px monospace' });

        // Horizontal Probability Bar
        c.drawLabel(ctx, `$P(2R, 1B) = \\frac{${fav}}{${omega}} = ${prob.toFixed(4)}$`, 312, 198, { color: '#6ee7b7', font: 'bold 12px monospace' });
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#334155';
        ctx.beginPath();
        ctx.roundRect(312, 214, 324, 28, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.roundRect(312, 214, Math.max(8, 324 * prob), 28, 8);
        ctx.fill();

        // Draw 3 sampled slots preview at bottom
        c.drawLabel(ctx, ord === 1 ? 'تأليفة بدون ترتيب: $\\{R, R, B\\}$' : 'ترتيبات ممكنة ($\\times 3$):', 312, 274, { color: '#cbd5e1', font: 'bold 10.5px monospace' });
        const sampleColors = ord === 1
          ? [['#f43f5e', '#f43f5e', '#38bdf8']]
          : [['#f43f5e', '#f43f5e', '#38bdf8'], ['#f43f5e', '#38bdf8', '#f43f5e'], ['#38bdf8', '#f43f5e', '#f43f5e']];
        sampleColors.forEach((row, rIdx) => {
          row.forEach((col, cIdx) => {
            ctx.beginPath();
            ctx.arc(334 + rIdx * 108 + cIdx * 26, 308, 10, 0, Math.PI * 2);
            ctx.fillStyle = col;
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1;
            ctx.stroke();
          });
        });

        api.renderTex(sliderVal, `n_R = ${nR} \\;(N = ${N})`);
        api.renderTex(statusEq, `\\text{Card}(\\Omega)=${omega} \\;\\mid\\; \\text{Card}(A)=${fav} \\;\\mid\\; P=${prob.toFixed(4)}`);
        hostEl.querySelector('#m12Val_omega').textContent = String(omega);
        api.setMathHtml(hostEl.querySelector('#m12Val_ord'), ord === 1 ? '$1$ (لا يُستعمل)' : '$3 = \\frac{3!}{2!1!}$');
        hostEl.querySelector('#m12Val_fav').textContent = String(fav);
        api.renderTex(hostEl.querySelector('#m12Val_prob'), `\\frac{${fav}}{${omega}} \\approx ${prob.toFixed(4)}`);
      } else if (state.mode === 'cond-tree') {
        const pr = TREE_PRESETS[state.treeKey];
        const pA = state.priorPa;
        const pNA = 1 - pA;
        const pAB = pA * pr.pba;
        const pNAB = pNA * pr.pbaBar;
        const pB = pAB + pNAB;
        const pBA = pB > 0 ? pAB / pB : 0;

        // Weighted Tree Layout on Canvas (W=680, H=390)
        const ox = 64;
        const oy = 195;
        const ax = 248;
        const ay1 = 104;
        const ay2 = 286;
        const bx = 468;
        const by = [54, 154, 236, 336];

        // Lines
        const edge = (x1, y1, x2, y2, col, lw = 2.4) => {
          ctx.save();
          ctx.strokeStyle = col;
          ctx.lineWidth = lw;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
          ctx.restore();
        };

        edge(ox, oy, ax, ay1, '#22d3ee', 2.8);
        edge(ox, oy, ax, ay2, '#94a3b8', 2.2);
        edge(ax, ay1, bx, by[0], '#10b981', 3.0);
        edge(ax, ay1, bx, by[1], '#fb7185', 1.8);
        edge(ax, ay2, bx, by[2], '#10b981', 2.6);
        edge(ax, ay2, bx, by[3], '#fb7185', 1.8);

        // Edge Labels
        c.drawLabel(ctx, `$P(A) = ${pA.toFixed(2)}$`, 124, 134, { color: '#67e8f9', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `$P(\\bar{A}) = ${pNA.toFixed(2)}$`, 116, 268, { color: '#cbd5e1', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `${pr.pba.toFixed(2)}`, 345, 68, { color: '#6ee7b7', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `${(1 - pr.pba).toFixed(2)}`, 345, 146, { color: '#fda4af', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, `${pr.pbaBar.toFixed(2)}`, 345, 250, { color: '#6ee7b7', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `${(1 - pr.pbaBar).toFixed(2)}`, 345, 328, { color: '#fda4af', font: 'bold 10.5px monospace' });

        // Nodes
        const node = (nx, ny, col, lbl) => {
          ctx.beginPath();
          ctx.arc(nx, ny, 14, 0, Math.PI * 2);
          ctx.fillStyle = '#0f172a';
          ctx.fill();
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.2;
          ctx.stroke();
          c.drawLabel(ctx, lbl, nx, ny, { color: '#ffffff', font: 'bold 10.5px monospace', align: 'center', baseline: 'middle' });
        };

        node(ox, oy, '#fbbf24', '$O$');
        node(ax, ay1, '#22d3ee', '$A$');
        node(ax, ay2, '#94a3b8', '$\\bar{A}$');
        node(bx, by[0], '#10b981', '$B$');
        node(bx, by[1], '#fb7185', '$\\bar{B}$');
        node(bx, by[2], '#10b981', '$B$');
        node(bx, by[3], '#fb7185', '$\\bar{B}$');

        // Path probabilities
        c.drawLabel(ctx, `$P(A \\cap B) = ${pAB.toFixed(4)}$`, 494, by[0] + 4, { color: '#6ee7b7', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `$P(A \\cap \\bar{B}) = ${(pA - pAB).toFixed(4)}$`, 494, by[1] + 4, { color: '#fda4af', font: 'bold 10.5px monospace' });
        c.drawLabel(ctx, `$P(\\bar{A} \\cap B) = ${pNAB.toFixed(4)}$`, 494, by[2] + 4, { color: '#a7f3d0', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `$P(\\bar{A} \\cap \\bar{B}) = ${(pNA - pNAB).toFixed(4)}$`, 494, by[3] + 4, { color: '#fda4af', font: 'bold 10.5px monospace' });

        // Animated signal along P(A->B) when playing
        if (state.playing) {
          const u = (state.animPhase / (Math.PI * 2)) * 2;
          const sx = u < 1 ? ox + (ax - ox) * u : ax + (bx - ax) * (u - 1);
          const sy = u < 1 ? oy + (ay1 - oy) * u : ay1 + (by[0] - ay1) * (u - 1);
          ctx.beginPath();
          ctx.arc(sx, sy, 6, 0, Math.PI * 2);
          ctx.fillStyle = '#fbbf24';
          ctx.fill();
        }

        // Bottom Totals Banner inside Canvas
        ctx.fillStyle = 'rgba(16, 185, 129, 0.14)';
        ctx.strokeStyle = '#10b981';
        ctx.beginPath();
        ctx.roundRect(42, 354, 596, 26, 8);
        ctx.fill();
        ctx.stroke();
        c.drawLabel(ctx, `الكلية $P(B) = ${pB.toFixed(4)}$ $\\mid$ العكسي $P_B(A) = \\frac{P(A \\cap B)}{P(B)} = ${pBA.toFixed(4)}$`, W / 2, 367, { color: '#a7f3d0', font: 'bold 11px monospace', align: 'center', baseline: 'middle' });

        api.renderTex(sliderVal, `P(A) = ${pA.toFixed(2)}`);
        api.renderTex(statusEq, `P(B) = ${pB.toFixed(4)} \\;\\mid\\; P_B(A) = ${pBA.toFixed(4)}`);
        hostEl.querySelector('#m12Val_pab').textContent = pAB.toFixed(4);
        hostEl.querySelector('#m12Val_pnab').textContent = pNAB.toFixed(4);
        hostEl.querySelector('#m12Val_pb').textContent = pB.toFixed(4);
        api.renderTex(hostEl.querySelector('#m12Val_pba'), `${pBA.toFixed(4)} \\;(${(pBA * 100).toFixed(1)}\\%)`);
      } else if (state.mode === 'va-stats') {
        const law = LAW_PRESETS[state.lawKey];
        const m = law.x.length;
        // Blend weights smoothly toward higher indices based on bias in [0.1..0.9]
        const raw = law.base.map((w, i) => w * (1 + (state.bias - 0.5) * 1.4 * ((2 * i) / (m - 1) - 1)));
        const sumW = raw.reduce((s, v) => s + v, 0);
        const probs = raw.map((v) => v / sumW);

        let ex = 0;
        let ex2 = 0;
        for (let i = 0; i < m; i++) {
          ex += law.x[i] * probs[i];
          ex2 += law.x[i] * law.x[i] * probs[i];
        }
        const vx = Math.max(0, ex2 - ex * ex);
        const sig = Math.sqrt(vx);

        const baseY = 302;
        const chartL = 82;
        const chartR = 610;
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(chartL - 20, baseY);
        ctx.lineTo(chartR + 20, baseY);
        ctx.moveTo(chartL, 46);
        ctx.lineTo(chartL, baseY + 12);
        ctx.stroke();

        const slotW = (chartR - chartL) / m;
        const xMin = law.x[0];
        const xMax = law.x[m - 1];
        const mapX = (val) => chartL + slotW * 0.5 + ((val - xMin) / Math.max(1, xMax - xMin)) * (chartR - chartL - slotW);

        law.x.forEach((xi, i) => {
          const cx = mapX(xi);
          const bh = probs[i] * 260;
          const bw = Math.min(64, slotW * 0.55);
          ctx.fillStyle = 'rgba(192, 132, 252, 0.35)';
          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(cx - bw / 2, baseY - bh, bw, bh, 6);
          ctx.fill();
          ctx.stroke();

          c.drawLabel(ctx, probs[i].toFixed(3), cx, baseY - bh - 8, { color: '#e9d5ff', font: 'bold 10.5px monospace', align: 'center' });
          c.drawLabel(ctx, `$x = ${xi}$`, cx, baseY + 20, { color: '#cbd5e1', font: 'bold 10.5px monospace', align: 'center' });
        });

        // Fulcrum Triangle & Vertical Marker at Mean E(X)
        const exPx = mapX(ex);
        ctx.save();
        ctx.strokeStyle = '#fbbf24';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(exPx, 46);
        ctx.lineTo(exPx, baseY);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.moveTo(exPx, baseY + 2);
        ctx.lineTo(exPx - 10, baseY + 18);
        ctx.lineTo(exPx + 10, baseY + 18);
        ctx.closePath();
        ctx.fill();
        c.drawLabel(ctx, `$E(X) = ${ex.toFixed(2)}$`, Math.max(92, Math.min(W - 92, exPx)), 36, { color: '#fde68a', font: 'bold 11px monospace', align: 'center' });

        // Spread bar for +/- sigma
        const sigSpan = (sig / Math.max(1, xMax - xMin)) * (chartR - chartL - slotW);
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(Math.max(chartL, exPx - sigSpan), baseY + 48);
        ctx.lineTo(Math.min(chartR, exPx + sigSpan), baseY + 48);
        ctx.stroke();
        c.drawLabel(ctx, `$[E(X) - \\sigma,\\; E(X) + \\sigma] \\;\\mid\\; \\sigma = ${sig.toFixed(3)}$`, W / 2, baseY + 68, { color: '#6ee7b7', font: 'bold 11px monospace', align: 'center' });

        api.renderTex(sliderVal, `\\alpha = ${state.bias.toFixed(2)}`);
        api.renderTex(statusEq, `E(X) = ${ex.toFixed(3)} \\;\\mid\\; V(X) = ${vx.toFixed(3)} \\;\\mid\\; \\sigma = ${sig.toFixed(3)}`);
        hostEl.querySelector('#m12Val_ex').textContent = ex.toFixed(3);
        hostEl.querySelector('#m12Val_ex2').textContent = ex2.toFixed(3);
        hostEl.querySelector('#m12Val_vx').textContent = vx.toFixed(3);
        hostEl.querySelector('#m12Val_sig').textContent = sig.toFixed(3);
      } else {
        const n = BINOM_N_PRESETS[state.binomKey].n;
        const p = state.pSucc;
        const q = 1 - p;
        const pmf = [];
        let maxP = 0.01;
        for (let k = 0; k <= n; k++) {
          const pk = comb(n, k) * Math.pow(p, k) * Math.pow(q, n - k);
          pmf.push(pk);
          if (pk > maxP) maxP = pk;
        }
        const ey = n * p;
        const vy = n * p * q;
        const sigy = Math.sqrt(vy);
        const pge1 = 1 - pmf[0];

        const baseY = 326;
        const chartL = 64;
        const chartR = 632;
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(chartL - 12, baseY);
        ctx.lineTo(chartR + 12, baseY);
        ctx.moveTo(chartL, 48);
        ctx.lineTo(chartL, baseY + 10);
        ctx.stroke();

        const stepW = (chartR - chartL) / (n + 1);
        const barW = Math.min(48, stepW * 0.68);
        const scaleH = 240 / Math.max(0.32, maxP * 1.15);

        pmf.forEach((pk, k) => {
          const cx = chartL + (k + 0.5) * stepW;
          const bh = Math.max(2, pk * scaleH);
          ctx.fillStyle = k === 0 ? 'rgba(244, 63, 94, 0.36)' : 'rgba(245, 158, 11, 0.36)';
          ctx.strokeStyle = k === 0 ? '#fb7185' : '#fbbf24';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(cx - barW / 2, baseY - bh, barW, bh, 5);
          ctx.fill();
          ctx.stroke();

          if (n <= 6 || pk > 0.025) {
            c.drawLabel(ctx, pk.toFixed(2), cx, baseY - bh - 7, { color: k === 0 ? '#fda4af' : '#fde68a', font: 'bold 9.5px monospace', align: 'center' });
          }
          c.drawLabel(ctx, String(k), cx, baseY + 18, { color: '#cbd5e1', font: 'bold 10.5px monospace', align: 'center' });
        });

        // Vertical dashed line at E(Y) = np
        const eyPx = chartL + (ey + 0.5) * stepW;
        ctx.save();
        ctx.strokeStyle = '#22d3ee';
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(eyPx, 46);
        ctx.lineTo(eyPx, baseY);
        ctx.stroke();
        ctx.restore();

        c.drawLabel(ctx, `$E(Y) = np = ${ey.toFixed(2)}$`, Math.min(eyPx + 6, W - 150), 58, { color: '#67e8f9', font: 'bold 11px monospace' });
        c.drawLabel(ctx, `$P(Y=0)=${pmf[0].toFixed(3)}$ (أحمر) $\\mid$ $P(Y\\ge 1)=${pge1.toFixed(3)}$ (ذهبي)`, W / 2, 366, { color: '#e2e8f0', font: 'bold 10.5px monospace', align: 'center' });

        api.renderTex(sliderVal, `p = ${p.toFixed(2)} \\;(n = ${n})`);
        api.renderTex(statusEq, `\\mathcal{B}(${n}, ${p.toFixed(2)}) \\;\\mid\\; E = ${ey.toFixed(2)} \\;\\mid\\; V = ${vy.toFixed(3)}`);
        hostEl.querySelector('#m12Val_ey').textContent = ey.toFixed(3);
        hostEl.querySelector('#m12Val_vy').textContent = vy.toFixed(3);
        hostEl.querySelector('#m12Val_sigy').textContent = sigy.toFixed(3);
        hostEl.querySelector('#m12Val_pge1').textContent = pge1.toFixed(4);
      }
    }

    function setMode(modeId) {
      stopAnim();
      state.mode = modeId;
      syncModeButtons();
      if (modeId === 'tirages') {
        slider.min = 2; slider.max = 6; slider.step = 1; slider.value = String(state.nRed);
      } else if (modeId === 'cond-tree') {
        slider.min = 0.10; slider.max = 0.90; slider.step = 0.05; slider.value = state.priorPa.toFixed(2);
      } else if (modeId === 'va-stats') {
        slider.min = 0.10; slider.max = 0.90; slider.step = 0.05; slider.value = state.bias.toFixed(2);
      } else {
        slider.min = 0.05; slider.max = 0.95; slider.step = 0.05; slider.value = state.pSucc.toFixed(2);
      }
      syncChrome();
      drawFrame();
    }

    hostEl.addEventListener('click', (e) => {
      const mBtn = e.target.closest('[data-m12-mode]');
      if (mBtn) return setMode(mBtn.dataset.m12Mode);

      const dBtn = e.target.closest('[data-m12-draw]');
      if (dBtn) {
        state.drawKey = dBtn.dataset.m12Draw;
        syncChrome();
        return drawFrame();
      }

      const tBtn = e.target.closest('[data-m12-tree]');
      if (tBtn) {
        state.treeKey = tBtn.dataset.m12Tree;
        state.priorPa = TREE_PRESETS[state.treeKey].pa;
        slider.value = state.priorPa.toFixed(2);
        syncChrome();
        return drawFrame();
      }

      const lBtn = e.target.closest('[data-m12-law]');
      if (lBtn) {
        state.lawKey = lBtn.dataset.m12Law;
        state.bias = 0.50;
        slider.value = '0.50';
        syncChrome();
        return drawFrame();
      }

      const nBtn = e.target.closest('[data-m12-n]');
      if (nBtn) {
        state.binomKey = nBtn.dataset.m12N;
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
      state.drawKey = 'sim';
      state.nRed = 4;
      state.treeKey = 'urns';
      state.priorPa = 0.35;
      state.lawKey = 'urn';
      state.bias = 0.50;
      state.binomKey = 'four';
      state.pSucc = 0.35;
      setMode(state.mode);
    });

    slider.addEventListener('input', () => {
      stopAnim();
      const v = parseFloat(slider.value);
      if (state.mode === 'tirages') state.nRed = Math.round(v);
      else if (state.mode === 'cond-tree') state.priorPa = v;
      else if (state.mode === 'va-stats') state.bias = v;
      else state.pSucc = v;
      drawFrame();
    });

    hostEl._m12SimApi = { setMode, drawFrame };
    api.renderMath(hostEl);
    setMode('tirages');
  }

  global.EulerAcademy.registerSimulator('math-12', { mount });
})(window);
