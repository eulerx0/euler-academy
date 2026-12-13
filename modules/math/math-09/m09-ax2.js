window.EulerAcademy.registerAxis('math-09', 'm09-ax2', `

              <div class="space-y-6">
                <!-- 1. Second-Order Linear ODEs y'' + ay' + by = 0 & Reducible Equations -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. حل $y'' + a y' + b y = 0$ بالمعادلة المميزة، والمعادلات القابلة للإرجاع</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 107 إلى 110</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) المعادلة المميزة $r^2 + ar + b = 0$ والحالات الثلاث لـ $\\Delta$:</b>
                      لحل $y'' + ay' + by = 0$ ($a, b \\in \\mathbb{R}$)، نكتب <b>معادلتها المميزة</b> $r^2 + a r + b = 0$ بمميزها $\\Delta = a^2 - 4b$:<br/>
                      1) <b>إذا كان $\\Delta \\gt 0$:</b> حلان حقيقيان مختلفان $r_1, r_2 \\in \\mathbb{R}$:<br/>
                      $$y(x) = \\alpha\\,e^{r_1 x} + \\beta\\,e^{r_2 x}, \\qquad (\\alpha, \\beta) \\in \\mathbb{R}^2$$
                      2) <b>إذا كان $\\Delta = 0$:</b> حل حقيقي مزدوج $r_0 = -\\frac{a}{2}$:<br/>
                      $$y(x) = (\\alpha\\,x + \\beta)\\,e^{r_0 x}, \\qquad (\\alpha, \\beta) \\in \\mathbb{R}^2$$
                      3) <b>إذا كان $\\Delta \\lt 0$:</b> حلان عقديان مترافقان $r_{1,2} = p \\pm i q$ ($q = \\frac{\\sqrt{-\\Delta}}{2} \\gt 0$):<br/>
                      $$y(x) = (\\alpha\\cos(qx) + \\beta\\sin(qx))\\,e^{px}, \\qquad (\\alpha, \\beta) \\in \\mathbb{R}^2$$
                      <i>(حالة خاصة $a = 0,\\; b = \\omega^2 \\gt 0$: $y'' + \\omega^2 y = 0 \\implies y(x) = \\alpha\\cos(\\omega x) + \\beta\\sin(\\omega x)$).</i>
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🛠️ ب) الشروط البدئية المزدوجة والمعادلات القابلة للإرجاع:</b>
                      • <b>تعيين الحل الخاص الوحيد:</b> بوجود ثابتتين $(\\alpha, \\beta)$، يلزمنا <b>شرطان</b> (عادة $y(x_0) = y_0$ و$y'(x_0) = y'_0$) لحل نظمة خطية من معادلتين.<br/>
                      • <b>الأنماط الثلاثة للمعادلات القابلة للإرجاع (فقرة 110):</b><br/>
                      1) <b>معادلة غير منمّطة:</b> $\\lambda y'' + \\mu y' + \\nu y = 0$ ($\\lambda \\neq 0$) $\\implies$ نقسم الكل على $\\lambda$ أولاً لتصبح $y'' + a y' + b y = 0$.<br/>
                      2) <b>طرف ثانٍ $c$ أو $g(x)$ مع دالة مساعدة مقترحة:</b> وضع $z = y - u$ يزيل الطرف الثاني ويُرجع $z$ إلى معادلة متجانسة ($y'' + ay' + by = c$ مع $b \\neq 0 \\implies z = y - \\frac{c}{b}$).<br/>
                      3) <b>معادلة ينقصها $y$ مثل $y'' + a y' = c$:</b> نضع $z = y'$ فتؤول إلى رتبة أولى $z' = -a z + c$، ثم نستنتج $y$ بالدالة الأصلية!
                    </div>
                  </div>

                  <!-- SVG Diagram: Three Second-Order Regimes (Delta>0, Delta=0, Delta<0 damped/pure) -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardSecondOrderODERegimes">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🌊 سلوك الحلول في الرتبة الثانية حسب إشارة $\\Delta$: أسي ($\\Delta \\gt 0$)، مضروب في خطية ($\\Delta = 0$)، وجيبي ($\\Delta \\lt 0$)</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\Delta \\gt 0 \\;\\mid\\; \\Delta = 0 \\;\\mid\\; \\Delta \\lt 0 (p +- iq)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM9Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Delta = 0 vs Delta > 0 -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="50.5" y="16.8" width="243.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="Cas \\text{reels}: \\Delta = 0 \\text{vs} \\Delta \\gt 0"></div></foreignObject>

                        <line x1="38" y1="172" x2="318" y2="172" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM9Ax2)"/>
                        <line x1="44" y1="200" x2="44" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM9Ax2)"/>
                        <foreignObject x="268" y="175.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="-12" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                        <!-- Delta = 0 (amber curve) & Delta > 0 (cyan curve) -->
                        <polyline points="44.0,100.0 51.7,86.7 59.3,77.3 67.0,71.1 74.6,67.6 82.3,66.1 89.9,66.3 97.6,67.8 105.3,70.3 112.9,73.6 120.6,77.4 128.2,81.7 135.9,86.2 143.5,90.8 151.2,95.5 158.9,100.1 166.5,104.7 174.2,109.2 181.8,113.5 189.5,117.6 197.1,121.6 204.8,125.3 212.5,128.9 220.1,132.2 227.8,135.4 235.4,138.3 243.1,141.0 250.7,143.6 258.4,146.0 266.1,148.2 273.7,150.2 281.4,152.1 289.0,153.8 296.7,155.4 304.3,156.9 312.0,158.2" fill="none" stroke="#fbbf24" stroke-width="2.4"/>
                        <polyline points="44.0,100.0 51.7,104.5 59.3,109.3 67.0,114.2 74.6,119.0 82.3,123.6 89.9,128.0 97.6,132.1 105.3,135.9 112.9,139.5 120.6,142.7 128.2,145.7 135.9,148.4 143.5,150.9 151.2,153.1 158.9,155.1 166.5,156.9 174.2,158.6 181.8,160.0 189.5,161.3 197.1,162.5 204.8,163.5 212.5,164.5 220.1,165.3 227.8,166.1 235.4,166.7 243.1,167.3 250.7,167.8 258.4,168.3 266.1,168.7 273.7,169.1 281.4,169.4 289.0,169.7 296.7,170.0 304.3,170.2 312.0,170.4" fill="none" stroke="#22d3ee" stroke-width="2.2"/>

                        <foreignObject x="158" y="53.1" width="154.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="\\Delta =0: (ax+b)e^(r0.x)"></div></foreignObject>
                        <foreignObject x="148" y="131.1" width="182.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.87px;font-weight:700;" data-svg-math="\\Delta \\gt 0: ae^(r1.x)+be^(r2.x)"></div></foreignObject>
                        <text x="172" y="218" fill="#94a3b8" font-size="8" font-family="monospace" text-anchor="middle">Facteur x crucial en racine double</text>

                        <!-- Right Panel: Delta < 0 Complex Roots p +- iq -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="386.5" y="16.8" width="243.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="Cas \\text{complexe}: \\Delta \\lt 0 (p +- iq)"></div></foreignObject>

                        <line x1="376" y1="122" x2="654" y2="122" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM9Ax2)"/>
                        <line x1="382" y1="194" x2="382" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM9Ax2)"/>
                        <foreignObject x="604" y="125.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="326" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                        <!-- p=0 dashed cyan, p<0 solid emerald -->
                        <polyline points="382.0,71.6 387.9,73.6 393.8,79.3 399.7,88.4 405.6,100.0 411.6,113.4 417.5,127.5 423.4,141.1 429.3,153.3 435.2,163.0 441.1,169.5 447.0,172.3 452.9,171.2 458.8,166.3 464.8,157.9 470.7,146.7 476.6,133.6 482.5,119.6 488.4,105.8 494.3,93.2 500.2,82.9 506.1,75.6 512.0,72.0 518.0,72.2 523.9,76.3 529.8,84.0 535.7,94.6 541.6,107.4 547.5,121.3 553.4,135.2 559.3,148.2 565.2,159.1 571.2,167.1 577.1,171.5 583.0,172.2 588.9,168.9 594.8,162.0 600.7,151.9 606.6,139.5 612.5,125.8 618.4,111.8 624.4,98.5 630.3,87.1 636.2,78.4 642.1,73.1 648.0,71.6" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4,2" opacity="0.8"/>
                        <polyline points="382.0,66.0 387.9,70.4 393.8,78.4 399.7,89.0 405.6,101.4 411.6,114.3 417.5,126.7 423.4,137.8 429.3,146.8 435.2,153.2 441.1,156.7 447.0,157.2 452.9,155.0 458.8,150.5 464.8,144.1 470.7,136.6 476.6,128.6 482.5,120.7 488.4,113.5 494.3,107.6 500.2,103.3 506.1,100.7 512.0,99.9 518.0,100.9 523.9,103.5 529.8,107.2 535.7,111.8 541.6,116.8 547.5,121.8 553.4,126.4 559.3,130.2 565.2,133.2 571.2,135.1 577.1,135.8 583.0,135.4 588.9,134.0 594.8,131.8 600.7,129.0 606.6,126.0 612.5,122.8 618.4,119.9 624.4,117.3 630.3,115.4 636.2,114.0 642.1,113.4 648.0,113.5" fill="none" stroke="#34d399" stroke-width="2.4"/>

                        <foreignObject x="446.5" y="43.1" width="147.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#7dd3fc;font-size:7.87px;font-weight:700;" data-svg-math="p = 0: \\text{sinusoide pure}"></div></foreignObject>
                        <foreignObject x="398" y="187.1" width="220.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.87px;font-weight:700;" data-svg-math="p \\lt 0: (a \\cos qx + b \\sin qx)e^(px)"></div></foreignObject>
                        <foreignObject x="408.5" y="205.1" width="199.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.2px;" data-svg-math="\\text{Toujours} q = \\sqrt{-\\Delta }/2 \\gt 0"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في الرتبة الثانية والإرجاع (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">احذر عامل الضرب بـ $x$ واشتقاق الجداء!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. نسيان القسمة على معامل $y''$ في المعادلة المميزة:</b>
                      للمعادلة $4y'' + 4y' + y = 0$، معادلتها المميزة هي $4r^2 + 4r + 1 = 0$ (أي $r^2 + r + \\frac{1}{4} = 0$)؛ استعمال $(a=4, b=1)$ مع نسيان $4$ أمام $r^2$ يُدمّر المميز والجذور تماماً!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. خطأ الحذف في الجذر المزدوج ($\\Delta = 0$) والـ $i$ في $\\Delta \\lt 0$:</b>
                      عند $\\Delta = 0$ يجب كتابة <b>$(\\alpha x + \\beta)e^{r_0 x}$</b> (مضروباً في $x$!). وعند $\\Delta \\lt 0$ في حالة $r = p \\pm iq$ نكتب دوماً الحل الحقيقي $(\\alpha\\cos(qx) + \\beta\\sin(qx))e^{px}$ <b>بدون العدد العقدي $i$</b>!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ اشتقاق الجداء $(u\\cdot e^{px})'$ عند تطبيق شرط $y'(0) = y'_0$:</b>
                      في الحالة الثالثة، مشتقة $(\\alpha\\cos(qx)+\\beta\\sin(qx))e^{px}$ تُحسب بقاعدة الجداء $(u v)' = u' v + u v'$! ومنه عند $x = 0$: <b>$y'(0) = q\\beta + p\\alpha$</b> (وليس $q\\beta$ فقط إلا إذا $p = 0$!).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. الخلط بين $y'' + ay' = 0$ و$y'' + ay = 0$ أو وجود طرف ثانٍ:</b>
                      لـ $y'' - 4y = 0$: المميزة $r^2 - 4 = 0 \\implies \\alpha e^{2x} + \\beta e^{-2x}$. أما لـ $y'' + 4y = 0$: المميزة $r^2 + 4 = 0 \\implies \\alpha\\cos(2x) + \\beta\\sin(2x)$. وإذا وُجد طرف ثانٍ ($= c$ أو $g(x)$)، لا تطبق المميزة إلا بعد تغيير الدالة!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): المعادلة $y'' - 4y' + 13y = 0$ ($\\Delta \\lt 0$) وشرطا $(0, 2)$ و$y'(0) = 7$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر المعادلة التفاضلية $(E):\\; y'' - 4y' + 13y = 0$.<br/>
                      <b>1.</b> حل المعادلة المميزة لـ $(E)$ في $\\mathbb{C}$ ثم استنتج الحل العام لـ $(E)$ على $\\mathbb{R}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> أوجد الحل الخاص $f$ الذي يحقق الشرطين البدئيين: $f(0) = 2$ و$f'(0) = 7$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة المميزة والحل العام (1.00 ن):</b><br/>
                      • المعادلة المميزة: $r^2 - 4r + 13 = 0 \\implies \\Delta = (-4)^2 - 4(1)(13) = 16 - 52 = -36 = (6i)^2 \\lt 0$.<br/>
                      • الجذران العقديان: $r_1 = \\frac{4 + 6i}{2} = 2 + 3i$ و$r_2 = 2 - 3i$ ($p = 2,\\; q = 3$).<br/>
                      • الحل العام على $\\mathbb{R}$: <b>$y(x) = (\\alpha\\cos(3x) + \\beta\\sin(3x))\\,e^{2x}$</b> حيث $(\\alpha, \\beta) \\in \\mathbb{R}^2$.</p>
                      <p><b>2. تحديد الثابتتين $\\alpha$ و$\\beta$ (1.00 ن):</b><br/>
                      • $f(0) = (\\alpha\\cos 0 + \\beta\\sin 0)e^0 = \\alpha = 2$.<br/>
                      • نشتق $f$ (جداء دالتين):<br/>
                      $$f'(x) = (-3\\alpha\\sin(3x) + 3\\beta\\cos(3x))e^{2x} + 2(\\alpha\\cos(3x) + \\beta\\sin(3x))e^{2x}$$
                      • عند $x = 0$: $f'(0) = 3\\beta + 2\\alpha = 7 \\implies 3\\beta + 2(2) = 7 \\implies 3\\beta = 3 \\implies \\beta = 1$.<br/>
                      • الحل الخاص الوحيد: <b>$f(x) = (2\\cos(3x) + \\sin(3x))\\,e^{2x}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (معيار د. الرياح): إرجاع $4y'' + 4y' + y = x + 3$ بتغيير دالة ومماس أفقي</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر المعادلة التفاضلية $(E'):\\; 4y'' + 4y' + y = x + 3$.<br/>
                      <b>1.</b> أوجد الدالة التآلفية $u(x) = a_1 x + b_1$ التي تحقق المعادلة $(E')$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> نضع $z = y - u$. بيّن أن $z$ حل لـ $4z'' + 4z' + z = 0$ وحلّها، ثم استنتج الحل العام لـ $(E')$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> حدّد الحل الوحيد $f$ لـ $(E')$ الذي يمر منحناه من أصل المعلم $O(0,0)$ ويقبل فيه مماساً أفقياً. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الحل الخاص التآلفي $u$ (0.50 ن):</b><br/>
                      $u'=a_1,\\; u''=0 \\implies 4(0) + 4a_1 + (a_1 x + b_1) = x + 3 \\implies a_1 = 1$ و$4 + b_1 = 3 \\implies b_1 = -1$؛ إذن <b>$u(x) = x - 1$</b>.</p>
                      <p><b>2. الإرجاع والجذر المزدوج (0.75 ن):</b><br/>
                      • بالطرح: $4z'' + 4z' + z = (4y''+4y'+y) - (4u''+4u'+u) = (x+3) - (x+3) = 0$.<br/>
                      • المعادلة المميزة $4r^2 + 4r + 1 = 0 \\iff (2r + 1)^2 = 0 \\implies \\Delta = 0,\\; r_0 = -\\frac{1}{2}$ (جذر مزدوج).<br/>
                      • إذن $z(x) = (\\alpha x + \\beta)e^{-x/2}$، وبالتالي الحل العام لـ $(E')$ هو: <b>$y(x) = (\\alpha x + \\beta)e^{-x/2} + x - 1$</b>.</p>
                      <p><b>3. الحل الخاص المار من $O$ بمماس أفقي (0.75 ن):</b><br/>
                      • $f(0) = 0 \\iff \\beta - 1 = 0 \\implies \\beta = 1$.<br/>
                      • $f'(x) = \\left(\\alpha - \\frac{1}{2}(\\alpha x + \\beta)\\right)e^{-x/2} + 1 \\implies f'(0) = \\alpha - \\frac{1}{2} + 1 = 0 \\implies \\alpha = -\\frac{1}{2}$.<br/>
                      • ومنه الحل الوحيد: <b>$f(x) = \\left(-\\frac{1}{2}x + 1\\right)e^{-x/2} + x - 1$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حل $\\Delta \\gt 0$ ثم استثمار نهاية الدالة في $+\\infty$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    حل في $\\mathbb{R}$ المعادلة التفاضلية $y'' - 5y' + 6y = 0$، ثم حدّد الحل الخاص $f$ الذي يحقق $f(0) = 3$ و$f'(0) = 8$، واحسب أخيراً النهاية $\\lim_{x \\to +\\infty} f(x)\\,e^{-3x}$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• المعادلة المميزة: $r^2 - 5r + 6 = 0 \\implies \\Delta = 25 - 24 = 1 \\gt 0 \\implies r_1 = 2,\\; r_2 = 3$.<br/>
                      • الحل العام: $f(x) = \\alpha e^{2x} + \\beta e^{3x}$ ($(\\alpha, \\beta) \\in \\mathbb{R}^2$).<br/>
                      • الشروط البدئية: $\\begin{cases} \\alpha + \\beta = 3 \\\\ 2\\alpha + 3\\beta = 8 \\end{cases} \\implies \\beta = 2,\\; \\alpha = 1 \\implies$ <b>$f(x) = e^{2x} + 2e^{3x}$</b>.<br/>
                      • النهاية: $f(x)e^{-3x} = e^{-x} + 2 \\xrightarrow{x \\to +\\infty}$ <b>$2$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
