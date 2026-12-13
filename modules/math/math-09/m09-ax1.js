window.EulerAcademy.registerAxis('math-09', 'm09-ax1', `

              <div class="space-y-6">
                <!-- 1. First-Order Linear ODEs y' = ay + b & Initial Condition -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. حل المعادلة التفاضلية $y' = a y + b$ وتحديد الحل الخاص بشرط بدئي $y(x_0) = y_0$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 104 إلى 106</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) المعادلة المتجانسة $y' = ay$ والحالة العامة $y' = ay + b$:</b>
                      • <b>المعادلة المتجانسة ($y' = ay$، حيث $a \\in \\mathbb{R}$):</b> الحلول العامة على $\\mathbb{R}$ هي الدوال المعرّفة بـ:<br/>
                      $$y(x) = k\\,e^{ax}, \\qquad k \\in \\mathbb{R}$$
                      <i>(البرهان بملاحظة أن $h(x) = y(x)e^{-ax}$ تحقق $h'(x) = (y'-ay)e^{-ax} = 0 \\implies h(x) = k$)</i>.<br/>
                      • <b>المعادلة $y' = ay + b$ ($a \\neq 0,\\; b \\in \\mathbb{R}$):</b> الدالة الثابتة $y_p(x) = -\\frac{b}{a}$ حلّ خاص، والحل العام على $\\mathbb{R}$ هو:<br/>
                      $$y(x) = k\\,e^{ax} - \\frac{b}{a}, \\qquad k \\in \\mathbb{R}$$
                      • <b>الحالة الخاصة $a = 0$ ($y' = b$):</b> الحل العام هو مباشرة $y(x) = b x + c$ ($c \\in \\mathbb{R}$).<br/>
                      • <b>قاعدة التوحيد:</b> إذا أعطيت $\\alpha y' + \\beta y = \\gamma$ ($\\alpha \\neq 0$)، نعزل $y'$ أولاً: $y' = \\left(-\\frac{\\beta}{\\alpha}\\right) y + \\frac{\\gamma}{\\alpha}$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🎯 ب) تعيين الحل الخاص بالشرط $y(x_0) = y_0$ والسلوك المقارب:</b>
                      • يوجد <b>حل وحيد $f$</b> يحقق الشرط البدئي $y(x_0) = y_0$: نكتب أولاً الصيغة العامة $f(x) = k e^{ax} - \\frac{b}{a}$، ثم نعوّض $x = x_0$ لتحديد الثابتة $k$:<br/>
                      $$k\\,e^{a x_0} - \\frac{b}{a} = y_0 \\qquad \\Longrightarrow \\qquad k = \\left(y_0 + \\frac{b}{a}\\right)e^{-a x_0}$$
                      • <b>التأويل الهندسي والمقارب الأفقي:</b><br/>
                      — عندما <b>$a \\lt 0$</b>: تؤول كل المنحنيات المتكاملة عند $+\\infty$ نحو المقارب الأفقي <b>$y = -\\frac{b}{a}$</b> (توازن مستقر).<br/>
                      — عندما <b>$a \\gt 0$</b>: تتباعد المنحنيات عن المستقيم $y = -\\frac{b}{a}$ عند $+\\infty$ (توازن غير مستقر) وتقترب منه عند $-\\infty$.<br/>
                      • لاحظ أنه لحساب ميل المماس $f'(x_0)$ يكفي تعويض $f(x_0)=y_0$ مباشرة في المعادلة التفاضلية: $f'(x_0) = a y_0 + b$!
                    </div>
                  </div>

                  <!-- SVG Diagram: Family of Curves for y' = ay + b (a < 0 Convergent vs a > 0 Divergent) -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardFirstOrderODEFamily">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 حزمة الحلول $y(x) = k\\,e^{ax} - \\frac{b}{a}$: تقارب نحو المستقيم $y = -\\frac{b}{a}$ عند $a \\lt 0$ وتباعد عند $a \\gt 0$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$y(x) = k.\\exp (ax) - b/a \\;\\mid\\; \\text{Equilibrium} y = -b/a$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM9Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: a < 0 convergent family y' = -y + 2 -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="79.5" y="16.8" width="185.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\dot{y} = -y + 2 (a = -1 \\lt 0)"></div></foreignObject>

                        <line x1="38" y1="198" x2="318" y2="198" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM9Ax1)"/>
                        <line x1="44" y1="208" x2="44" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM9Ax1)"/>
                        <foreignObject x="268" y="201.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="-12" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                        <!-- Asymptote y = -b/a = 2 (y=124 px) -->
                        <polyline points="44.0,124.0 52.9,124.0 61.7,124.0 70.6,124.0 79.5,124.0 88.3,124.0 97.2,124.0 106.1,124.0 114.9,124.0 123.8,124.0 132.7,124.0 141.5,124.0 150.4,124.0 159.3,124.0 168.1,124.0 177.0,124.0 185.9,124.0 194.7,124.0 203.6,124.0 212.5,124.0 221.3,124.0 230.2,124.0 239.1,124.0 247.9,124.0 256.8,124.0 265.7,124.0 274.5,124.0 283.4,124.0 292.3,124.0 301.1,124.0 310.0,124.0" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5,3"/>
                        <!-- k = +1.5 (cyan) & k = -1.5 (emerald) -->
                        <polyline points="44.0,68.5 52.9,73.8 61.7,78.6 70.6,82.9 79.5,86.8 88.3,90.3 97.2,93.5 106.1,96.4 114.9,99.1 123.8,101.4 132.7,103.6 141.5,105.5 150.4,107.3 159.3,108.9 168.1,110.3 177.0,111.6 185.9,112.8 194.7,113.9 203.6,114.8 212.5,115.7 221.3,116.5 230.2,117.2 239.1,117.9 247.9,118.4 256.8,119.0 265.7,119.4 274.5,119.9 283.4,120.3 292.3,120.6 301.1,120.9 310.0,121.2" fill="none" stroke="#22d3ee" stroke-width="2.4"/>
                        <polyline points="44.0,179.5 52.9,174.2 61.7,169.4 70.6,165.1 79.5,161.2 88.3,157.7 97.2,154.5 106.1,151.6 114.9,148.9 123.8,146.6 132.7,144.4 141.5,142.5 150.4,140.7 159.3,139.1 168.1,137.7 177.0,136.4 185.9,135.2 194.7,134.1 203.6,133.2 212.5,132.3 221.3,131.5 230.2,130.8 239.1,130.1 247.9,129.6 256.8,129.0 265.7,128.6 274.5,128.1 283.4,127.7 292.3,127.4 301.1,127.1 310.0,126.8" fill="none" stroke="#34d399" stroke-width="2.2"/>

                        <circle cx="44" cy="68.5" r="3" fill="#22d3ee"/>
                        <foreignObject x="128" y="53.1" width="107.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="k \\gt 0 (y_{0}=3.5)"></div></foreignObject>
                        <foreignObject x="186" y="127.1" width="108.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="y = -b/a (k=0)"></div></foreignObject>
                        <foreignObject x="180" y="171.1" width="107.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="k \\lt 0 (y_{0}=0.5)"></div></foreignObject>
                        <foreignObject x="72.5" y="208.8" width="199.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.68px;" data-svg-math="\\text{Asymptote} y = 2 \\text{quand} x \\to +\\infty"></div></foreignObject>

                        <!-- Right Panel: a > 0 divergent family y' = 0.5y - 1 -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="402.5" y="16.8" width="211.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="\\dot{y} = 0.5y - 1 (a = +0.5 \\gt 0)"></div></foreignObject>

                        <line x1="374" y1="198" x2="654" y2="198" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM9Ax1)"/>
                        <line x1="424" y1="208" x2="424" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM9Ax1)"/>
                        <foreignObject x="604" y="201.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="368" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                        <!-- Asymptote y = -b/a = 2 -->
                        <polyline points="380.0,124.0 388.9,124.0 397.7,124.0 406.6,124.0 415.5,124.0 424.3,124.0 433.2,124.0 442.1,124.0 450.9,124.0 459.8,124.0 468.7,124.0 477.5,124.0 486.4,124.0 495.3,124.0 504.1,124.0 513.0,124.0 521.9,124.0 530.7,124.0 539.6,124.0 548.5,124.0 557.3,124.0 566.2,124.0 575.1,124.0 583.9,124.0 592.8,124.0 601.7,124.0 610.5,124.0 619.4,124.0 628.3,124.0 637.1,124.0 646.0,124.0" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5,3"/>
                        <!-- k = +0.6 (rose) & k = -0.6 (cyan) -->
                        <polyline points="380.0,106.7 388.9,105.8 397.7,104.9 406.6,103.9 415.5,102.9 424.3,101.8 433.2,100.7 442.1,99.5 450.9,98.2 459.8,96.9 468.7,95.5 477.5,94.0 486.4,92.5 495.3,90.9 504.1,89.2 513.0,87.4 521.9,85.5 530.7,83.5 539.6,81.5 548.5,79.3 557.3,77.0 566.2,74.6 575.1,72.1 583.9,69.4 592.8,66.6 601.7,63.7 610.5,60.6 619.4,57.3 628.3,53.9 637.1,50.3 646.0,46.5" fill="none" stroke="#f43f5e" stroke-width="2.4"/>
                        <polyline points="380.0,141.3 388.9,142.2 397.7,143.1 406.6,144.1 415.5,145.1 424.3,146.2 433.2,147.3 442.1,148.5 450.9,149.8 459.8,151.1 468.7,152.5 477.5,154.0 486.4,155.5 495.3,157.1 504.1,158.8 513.0,160.6 521.9,162.5 530.7,164.5 539.6,166.5 548.5,168.7 557.3,171.0 566.2,173.4 575.1,175.9 583.9,178.6 592.8,181.4 601.7,184.3 610.5,187.4 619.4,190.7 628.3,194.1 637.1,197.7 646.0,201.5" fill="none" stroke="#38bdf8" stroke-width="2.2"/>

                        <foreignObject x="515" y="53.1" width="95.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="k \\gt 0 (+\\infty )"></div></foreignObject>
                        <foreignObject x="540" y="103.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="y = -b/a"></div></foreignObject>
                        <foreignObject x="488" y="169.1" width="95.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#7dd3fc;font-size:8.16px;font-weight:700;" data-svg-math="k \\lt 0 (-\\infty )"></div></foreignObject>
                        <foreignObject x="425" y="208.8" width="166.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.68px;" data-svg-math="\\text{Divergence pour} x \\to +\\infty"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في المعادلة التفاضلية $y' = a y + b$ (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">اعزل $y'$ أولاً واحذر إشارة $-b/a$!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. الخطأ في إشارة $-\\frac{b}{a}$ أو نسيان عزل $y'$:</b>
                      في معادلة مثل $2y' + 4y = 12$، الخطأ الكلاسيكي أخذ $a = 4$! بل نقسّم أولاً على $2$ وننقل $4y$ للطرف الآخر: $y' = -2y + 6 \\implies a = -2,\\; b = 6 \\implies -\\frac{b}{a} = +3$ (وليس $+\\frac{b}{a}$)!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. التسرّع بوضع $k = y(0)$ عند $b \\neq 0$:</b>
                      صحيح أن $y(0) = k$ فقط عندما $b = 0$؛ أما عندما $b \\neq 0$ فإن <b>$y(0) = k - \\frac{b}{a}$</b> وليس $k$! عوض دائماً في صيغة الحل العام كاملة.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ قسمة الصفر ($a = 0$) أو الشرط على المشتقة $y'(x_0)$:</b>
                      عندما $a = 0$ نكامل مباشرة ($y = bx + c$). وإذا أُعطي شرط على المشتقة مثل $y'(0) = 6$ دون إعطاء $y(0)$، إما نشتق الحل العام أو نعوض مباشرة في المعادلة التفاضلية لإيجاد $y(0)$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. نسيان ذكر مجموعة الثابتة $k \\in \\mathbb{R}$ والتحقق النهائي:</b>
                      ينقص المصححون نقطة الحل العام إذا كُتب دون <b>«حيث $k \\in \\mathbb{R}$»</b> أو بدون المجال $\\mathbb{R}$. تحقق دائماً باشتقاق $f(x)$ ومطابقة الشرط البدئي $f(x_0) = y_0$.
                    </div>
                  </div>
                </div>

                <!-- 3. Two Worked National-Grade Applications with Grading Rubrics -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">2. تطبيقان نموذجيان محرران بسلم التنقيط (معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400 font-mono">المنهجية الكاملة 20/20</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800 mb-5">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): المعادلة $2y' + 4y = 12$ وشرط $f(\\ln 2) = 1$ والمماس</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر المعادلة التفاضلية $(E):\\; 2y' + 4y = 12$.<br/>
                      <b>1.</b> حدّد الحل العام للمعادلة $(E)$ على $\\mathbb{R}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> أوجد الحل الخاص $f$ للمعادلة $(E)$ الذي يمر منحناه $(C_f)$ من النقطة $A(\\ln 2,\\; 1)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب النهاية $\\lim_{x \\to +\\infty} f(x)$ واكتب معادلة المماس $(T)$ لـ $(C_f)$ عند النقطة $A$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الحل العام (0.75 ن):</b><br/>
                      • $(E) \\iff y' = -2y + 6$ ($a = -2,\\; b = 6$).<br/>
                      • الحلول العامة على $\\mathbb{R}$ هي الدوال: <b>$y(x) = k\\,e^{-2x} - \\frac{6}{-2} = k\\,e^{-2x} + 3$</b> حيث $k \\in \\mathbb{R}$.</p>
                      <p><b>2. الحل الخاص $f$ (0.75 ن):</b><br/>
                      $f(\\ln 2) = 1 \\iff k\\,e^{-2\\ln 2} + 3 = 1 \\iff k\\,e^{\\ln(1/4)} = -2 \\iff \\frac{k}{4} = -2 \\implies k = -8$.<br/>
                      ومنه لجميع $x \\in \\mathbb{R}$: <b>$f(x) = 3 - 8\\,e^{-2x}$</b>.</p>
                      <p><b>3. النهاية والمماس عند $A$ (0.50 ن):</b><br/>
                      • $\\lim_{x \\to +\\infty} f(x) = 3 - 0 = 3$ (مقارب أفقي $y = 3$).<br/>
                      • $f'(\\ln 2) = -2 f(\\ln 2) + 6 = -2(1) + 6 = 4$؛ إذن $(T):\\; y = 4(x - \\ln 2) + 1 = 4x + 1 - 4\\ln 2$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): إرجاع معادلة بطرف ثانٍ تآلفي $y' - 2y = 4x - 2$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر المعادلة التفاضلية $(E'):\\; y' - 2y = 4x - 2$.<br/>
                      <b>1.</b> حدّد عددين حقيقيين $\\alpha$ و$\\beta$ بحيث تكون الدالة التآلفية $u(x) = \\alpha x + \\beta$ حلاً خاصاً لـ $(E')$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> نضع $z = y - u$. بيّن أن $y$ حل لـ $(E')$ إذا وفقط إذا كان $z$ حلاً لـ $z' = 2z$، ثم استنتج الحل العام لـ $(E')$ والحل الخاص المار من $(0, 1)$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تحديد الدالة التآلفية $u$ (0.50 ن):</b><br/>
                      $u'(x) - 2u(x) = \\alpha - 2(\\alpha x + \\beta) = -2\\alpha x + (\\alpha - 2\\beta) = 4x - 2$.<br/>
                      بالمطابقة على $\\mathbb{R}$: $-2\\alpha = 4 \\implies \\alpha = -2$، و$-2 - 2\\beta = -2 \\implies \\beta = 0$؛ إذن <b>$u(x) = -2x$</b>.</p>
                      <p><b>2. الإرجاع واستنتاج الحل الخاص (1.00 ن):</b><br/>
                      • $z' - 2z = (y' - u') - 2(y - u) = (y' - 2y) - (u' - 2u) = (4x - 2) - (4x - 2) = 0 \\iff z' = 2z$.<br/>
                      • ومنه $z(x) = k\\,e^{2x}$ ($k \\in \\mathbb{R}$) $\\implies$ الحل العام هو <b>$y(x) = k\\,e^{2x} - 2x$</b>.<br/>
                      • بشرط $y(0) = 1$: $k\\,e^0 - 0 = 1 \\implies k = 1 \\implies$ <b>$f(x) = e^{2x} - 2x$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حل معادلة غير معزولة بشرط بدئي على المشتقة $y'(0)$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    حدّد الدالة $f$ القابلة للاشتقاق على $\\mathbb{R}$ التي تحقق المعادلة التفاضلية $3y' - 9y + 6 = 0$ وشرط المشتقة البدئية <b>$f'(0) = 6$</b> (انتبه: الشرط مُعطى على $f'(0)$ وليس $f(0)$!).
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• نعزل $y'$ أولاً: $3y' = 9y - 6 \\iff y' = 3y - 2$ ($a = 3,\\; b = -2$).<br/>
                      • الحل العام على $\\mathbb{R}$: $f(x) = k\\,e^{3x} - \\frac{-2}{3} = k\\,e^{3x} + \\frac{2}{3}$ ($k \\in \\mathbb{R}$).<br/>
                      • بالاشتقاق: $f'(x) = 3k\\,e^{3x} \\implies f'(0) = 3k = 6 \\implies k = 2$ (أو بتعويض $x=0$ في $y'=3y-2$: $3f(0)-2=6 \\implies f(0)=\\frac{8}{3} \\implies k = \\frac{8}{3} - \\frac{2}{3} = 2$).<br/>
                      • الحل الوحيد هو: <b>$f(x) = 2e^{3x} + \\frac{2}{3}$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
