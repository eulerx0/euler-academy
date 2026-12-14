window.EulerAcademy.registerAxis('phys-15', 'p15-ax1', `

              <div class="space-y-6">
                <!-- 1. Elastic Restoring Work, Potential Energy & Mechanical Energy of Spring Oscillator -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. شغل قوة الارتداد، طاقة الوضع المرنة $E_{pe}$، والطاقة الميكانيكية $E_m$ للنواس المرن</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 73</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) شغل قوة الارتداد وطاقة الوضع المرنة ($E_{pe}$):</b>
                      • قوة ارتداد نابض صلابته $K$ متغيرة مع التشوه $\\vec{T} = -K\\,x\\,\\vec{i}$، لذا يُحسب شغلها بين موضعين $A(x_A)$ و $B(x_B)$ بالتكامل:<br/>
                      $$W_{A\\to B}(\\vec{T}) = \\int_{x_A}^{x_B} (-Kx)\\,dx = \\frac{1}{2}K\\left(x_A^2 - x_B^2\\right) = -\\Delta E_{pe}$$
                      • <b>تعبير طاقة الوضع المرنة:</b> باختيار الحالة المرجعية عند طوله الأصلي ($\\Delta\\ell = 0 \\implies E_{pe} = 0$):<br/>
                      <div class="my-1 text-center">$E_{pe}(x) = \\frac{1}{2}K\\,x^2 + \\text{Cte}$ &nbsp; <span class="text-slate-400">(أفقياً:</span> $E_{pe} = \\frac{1}{2}K\\,x^2$<span class="text-slate-400">)</span></div>
                      • <b>النواس المرن المائل ($\\alpha$) والرأسي ($\\alpha=90^\\circ$):</b> عند دمج طاقتي الوضع الثقالية والمرنة مع اختيار المرجع $E_p(0) = 0$ عند موضع التوازن المستقر ($mg\\sin\\alpha = K\\Delta\\ell_0$) تختزل الحدود الخطية فنحصل على نفس التعبير التربيعي:<br/>
                      $$E_p(x) = E_{pp} + E_{pe} = \\frac{1}{2}K\\,x^2$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔄 ب) الطاقة الميكانيكية ($E_m = E_c + E_p$)، الانحفاظ والمخططات:</b>
                      • تعبير الطاقة الميكانيكية الكلية للنواس المرن غير المخمد في كل لحظة:<br/>
                      $$E_m = E_c + E_p = \\frac{1}{2}m\\,\\dot{x}^2 + \\frac{1}{2}K\\,x^2$$
                      • <b>في غياب الاحتكاكات (مجموعة محافظة):</b> تنحفظ الطاقة الميكانيكية ($\\Delta E_m = 0$ أي $E_m = \\text{Cte}$):<br/>
                      $$E_m = \\frac{1}{2}K\\,X_m^2 = \\frac{1}{2}m\\,v_{\\max}^2 = \\text{Cte}$$
                      باشتقاق $E_m$ بالنسبة للزمن ($\\frac{dE_m}{dt} = \\dot{x}(m\\ddot{x} + Kx) = 0$) نستنتج المعادلة التفاضلية $\\ddot{x} + \\frac{K}{m}x = 0$!<br/>
                      • <b>دور تبادل الطاقة:</b> تتبادل $E_c(t)$ و $E_p(t)$ بدور يساوي <b>نصف الدور الخاص $T_e = \\frac{T_0}{2}$</b>!<br/>
                      • <b>في وجود احتكاك صلب $\\vec{f}$:</b> تتناقص الطاقة الميكانيكية وفق <b>$\\Delta E_m = W(\\vec{f}) = -f\\cdot d \\lt 0$</b>.
                    </div>
                  </div>

                  <!-- SVG Diagram: Energy vs Position E(x) Parabola + Energy Exchange E(t) -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardP15Ax1ElasticEnergy">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 مخططا الطاقة للنواس المرن: تغيرات $(E_c, E_p, E_m)$ بدلالة الأفصول $x$ وبدلالة الزمن $t$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$E_m = \\frac{1}{2}K X_m^2 = \\frac{1}{2}m v_{\\max}^2 \\;\\mid\\; T_e = \\frac{T_0}{2}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP15Ax1Ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: E(x) Parabolic Diagram (x: 12..340) -->
                        <rect x="12" y="12" width="328" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="176" y="29" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Diagramme Energetique E(x)</text>

                        <!-- Axes: origin O(176, 198), x in [56..296] (+/- Xm at 76, 276), Em top at y=66 -->
                        <line x1="42" y1="198" x2="320" y2="198" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP15Ax1Ax)"/>
                        <line x1="176" y1="210" x2="176" y2="42" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP15Ax1Ax)"/>
                        <foreignObject x="132" y="36" width="38" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.8px;font-weight:700;" data-svg-math="E\\;(\\text{J})"></div>
                        </foreignObject>
                        <foreignObject x="304" y="200" width="22" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8px;font-weight:700;" data-svg-math="x"></div>
                        </foreignObject>

                        <!-- Constant Em horizontal line (y=66) -->
                        <line x1="76" y1="66" x2="276" y2="66" stroke="#34d399" stroke-width="2.2"/>
                        <foreignObject x="212" y="48" width="88" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.5px;font-weight:700;" data-svg-math="E_m = \\text{Cte}"></div>
                        </foreignObject>

                        <!-- Upward Parabola Ep(x): vertices at (76,66), (176,198), (276,66) -> Q control point at (176, 330) -->
                        <path d="M 76 66 Q 176 330 276 66" fill="none" stroke="#fbbf24" stroke-width="2.3"/>
                        <!-- Inverted Parabola Ec(x): vertices at (76,198), (176,66), (276,198) -> Q control point at (176, -66) -->
                        <path d="M 76 198 Q 176 -66 276 198" fill="none" stroke="#22d3ee" stroke-width="2.3"/>

                        <!-- Turning point guides +/- Xm -->
                        <line x1="76" y1="66" x2="76" y2="198" stroke="#475569" stroke-width="1" stroke-dasharray="3,2"/>
                        <line x1="276" y1="66" x2="276" y2="198" stroke="#475569" stroke-width="1" stroke-dasharray="3,2"/>
                        <foreignObject x="48" y="201" width="54" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.6px;font-weight:700;" data-svg-math="-X_m"></div>
                        </foreignObject>
                        <foreignObject x="248" y="201" width="54" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.6px;font-weight:700;" data-svg-math="+X_m"></div>
                        </foreignObject>

                        <!-- Curve labels well clear -->
                        <foreignObject x="82" y="96" width="36" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.8px;font-weight:700;" data-svg-math="E_p"></div>
                        </foreignObject>
                        <foreignObject x="130" y="74" width="36" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.8px;font-weight:700;" data-svg-math="E_c"></div>
                        </foreignObject>
                        <text x="176" y="225" fill="#94a3b8" font-size="7.2" font-family="monospace" text-anchor="middle">En x=0: Ec max, Ep=0 | En +/-Xm: v=0</text>

                        <!-- Right Panel: Time Domain Exchange E(t) (x: 352..668) -->
                        <rect x="352" y="12" width="316" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="510" y="29" fill="#6ee7b7" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Evolution Temporelle E(t)</text>

                        <line x1="388" y1="196" x2="646" y2="196" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP15Ax1Ax)"/>
                        <line x1="388" y1="204" x2="388" y2="44" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP15Ax1Ax)"/>
                        <foreignObject x="356" y="38" width="30" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.8px;font-weight:700;" data-svg-math="E"></div>
                        </foreignObject>
                        <foreignObject x="634" y="200" width="22" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.8px;font-weight:700;" data-svg-math="t"></div>
                        </foreignObject>

                        <!-- Em line at y=74 -->
                        <line x1="388" y1="74" x2="626" y2="74" stroke="#34d399" stroke-width="2"/>
                        <foreignObject x="394" y="54" width="60" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.5px;font-weight:700;" data-svg-math="E_m"></div>
                        </foreignObject>

                        <!-- Ep(t) cos^2 curve: peaks at 388, 502, 616 (T0/2 = 114 px!) -->
                        <path d="M 388 74 C 414 74 420 196 445 196 C 470 196 476 74 502 74 C 528 74 534 196 559 196 C 584 196 590 74 616 74" fill="none" stroke="#fbbf24" stroke-width="2.2"/>
                        <!-- Ec(t) sin^2 curve: peaks at 445, 559 -->
                        <path d="M 388 196 C 414 196 420 74 445 74 C 470 74 476 196 502 196 C 528 196 534 74 559 74 C 584 74 590 196 616 196" fill="none" stroke="#22d3ee" stroke-width="2.2"/>

                        <!-- Period T0/2 bracket -->
                        <line x1="388" y1="52" x2="502" y2="52" stroke="#fde68a" stroke-width="1.1"/>
                        <line x1="502" y1="48" x2="502" y2="74" stroke="#475569" stroke-width="0.9" stroke-dasharray="2,2"/>
                        <foreignObject x="418" y="34" width="60" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.5px;font-weight:700;" data-svg-math="T_0 / 2"></div>
                        </foreignObject>
                        <foreignObject x="498" y="200" width="44" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.4px;font-weight:700;" data-svg-math="T_0/2"></div>
                        </foreignObject>
                        <text x="510" y="225" fill="#94a3b8" font-size="7.2" font-family="monospace" text-anchor="middle">Ec (cyan) + Ep (or) = Em (vert)</text>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Classic Dr. Riah Traps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">2. فخاخ قاتلة في التمارين — معيار د. الرياح</span>
                    <span class="text-xs text-slate-400 font-mono">4 أخطاء متكررة في الدراسة الطاقية للنواس المرن</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: نسيان طاقة الوضع الثقالية $E_{pp}$ في الوضعين المائل والرأسي</b>
                      في النواس المرن الرأسي أو المائل، $E_{pe}(0) = \\frac{1}{2}K\\Delta\\ell_0^2 \\neq 0$! الطاقة التي تساوي $\\frac{1}{2}Kx^2$ عند التوازن ($x=0$) هي <b>طاقة الوضع الكلية المدمجة</b> $E_p = E_{pp} + E_{pe}$ بعد اختيار مرجعها $E_p(0)=0$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: الخلط بين الدور الطاقي $T_e = \\frac{T_0}{2}$ والدور الخاص $T_0$</b>
                      عند قراءة منحنيات $E_c(t)$ أو $E_p(t)$، تبلغ الطاقة ذروتها <b>مرتين</b> في كل ذبذبة ميكانيكية! لذا الفاصل بين قمتين (أو صفرين متتاليين) على مبيان الطاقة يساوي <b>$T_e = \\frac{T_0}{2}$</b> وليس $T_0$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: عكس إشارة شغل قوة الارتداد $W_{A\\to B}(\\vec{T})$</b>
                      الشغل يساوي دائماً <b>$W_{A\\to B}(\\vec{T}) = E_{pe}(A) - E_{pe}(B) = \\frac{1}{2}K(x_A^2 - x_B^2)$</b> (البدئية ناقص النهائية!). عند التمدد نحو الأقصى ($|x_B| \\gt |x_A|$) يكون الشغل <b>مقاوماً (سالباً)</b>، وعند الرجوع للتوازن يكون <b>محركاً (موجباً)</b>.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: حساب $E_p$ بالسنتيمتر دون التحويل إلى المتر</b>
                      الجول ($\\text{J}$) ينتج حصراً عن ضرب $\\text{N}\\cdot\\text{m}^{-1}$ في $\\text{m}^2$! إهمال تحويل $X_m = 4.0\\text{ cm} \\to 0.040\\text{ m}$ يضخّم الطاقة بـ $10^4$ ضعفاً ($10000\\times$ خطأ)!
                    </div>
                  </div>
                </div>

                <!-- 3. Two Rigorous Worked Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6 space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">3. تطبيقان نموذجيان محلولان بسلم التنقيط الرسمي</span>
                    <span class="text-xs text-slate-400 font-mono">تحرير كامل — صفر ضياع للنقط</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): نواس مرن أفقي — استثمار $E_m$، شغل قوة الارتداد، وقوة الاحتكاك $f$ من ضياع الطاقة</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يتذبذب جسم $(S)$ كتلته $m = 0.40\\text{ kg}$ فوق مستوى أفقي مرتبطاً بنابض صلابته $K = 40.0\\text{ N}\\cdot\\text{m}^{-1}$. نختار $E_{pe}(0) = 0$ عند التوازن.<br/>
                      <b>1.</b> في غياب الاحتكاك، تبلغ الطاقة الميكانيكية $E_m = 32.0\\text{ mJ}$. احسب الوسع $X_m$ والسرعة القصوى $v_{\\max}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> عندما يكون الجسم في $x_A = +2.00\\text{ cm}$، احسب $E_{pe}(A)$ و $E_c(A)$ ومنظم سرعته $|v_A|$، ثم احسب شغل قوة الارتداد $W_{A\\to B}(\\vec{T})$ عند انتقاله إلى $x_B = +X_m$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> في تجربة ثانية بوجود احتكاك صلب ثابت $f$، ننطلق من السكون عند $+X_m = 4.00\\text{ cm}$ فيبلغ الجسم أول قمة سالبة عند $x_1 = -3.00\\text{ cm}$ ويتوقف لحظياً. استنتج شدة قوة الاحتكاك $f$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الوسع $X_m$ والسرعة القصوى $v_{\\max}$ ($E_m = 0.032\\text{ J}$) (0.75 ن):</b><br/>
                      • $E_m = \\frac{1}{2}K X_m^2 \\implies 0.032 = 20.0\\,X_m^2 \\implies X_m^2 = 1.6\\times 10^{-3} \\implies$ <b>$X_m = 0.040\\text{ m} = 4.00\\text{ cm}$</b>.<br/>
                      • $E_m = \\frac{1}{2}m v_{\\max}^2 \\implies 0.032 = 0.20\\,v_{\\max}^2 \\implies v_{\\max}^2 = 0.16 \\implies$ <b>$v_{\\max} = 0.40\\text{ m}\\cdot\\text{s}^{-1}$</b>.</p>
                      <p><b>2. الطاقات والسرعة عند $x_A = 0.020\\text{ m}$ والشغل إلى $B$ (1.00 ن):</b><br/>
                      • $E_{pe}(A) = \\frac{1}{2}(40.0)(0.020)^2 = 8.0\\times 10^{-3}\\text{ J} = \\mathbf{8.00\\text{ mJ}}$.<br/>
                      • بانحفاظ الطاقة: $E_c(A) = E_m - E_{pe}(A) = 32.0 - 8.00 = \\mathbf{24.0\\text{ mJ}}$، ومنه $|v_A| = \\sqrt{\\frac{2(0.024)}{0.40}} = \\sqrt{0.12} \\approx \\mathbf{0.346\\text{ m}\\cdot\\text{s}^{-1}}$.<br/>
                      • الشغل إلى $x_B = X_m$: <b>$W_{A\\to B}(\\vec{T}) = E_{pe}(A) - E_{pe}(B) = 8.00 - 32.0 = -24.0\\text{ mJ} = -0.024\\text{ J}$</b>.</p>
                      <p><b>3. شدة قوة الاحتكاك $f$ (0.75 ن):</b> المسافة المقطوعة $d = X_m + |x_1| = 0.040 + 0.030 = 0.070\\text{ m}$.<br/>
                      $E_{m,1} = \\frac{1}{2}(40.0)(0.030)^2 = 18.0\\text{ mJ} \\implies \\Delta E_m = 18.0 - 32.0 = -14.0\\text{ mJ} = -0.014\\text{ J}$.<br/>
                      بما أن $\\Delta E_m = W(\\vec{f}) = -f\\cdot d$: <b>$f = \\frac{0.014}{0.070} = 0.20\\text{ N}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): النواس المرن الرأسي — برهان دمج $E_{pp} + E_{pe} = \\frac{1}{2}Kx^2$ وحساب السرعة العظمى</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعلق رأسياً بطرف نابض ($K = 50.0\\text{ N}\\cdot\\text{m}^{-1}$) جسماً $(S)$ كتلته $m = 0.50\\text{ kg}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$، احتكاك مهمل). نختار أصل المحور $(Oz)$ النازل في التوازن $O$، والمرجع $E_{pp}(0) = 0$ و $E_{pe} = \\frac{1}{2}K(\\Delta\\ell)^2$.<br/>
                      <b>1.</b> احسب الاستطالة عند التوازن $\\Delta\\ell_0$ ثم عبّر عن $E_{pe}(z)$ و $E_{pp}(z)$، وأثبت أن طاقة الوضع الكلية هي $E_p(z) = \\frac{1}{2}Kz^2 + E_p(0)$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> نزح الجسم نحو الأسفل بمسافة $z_m = +6.00\\text{ cm}$ ونحرره من السكون. احسب تغير طاقة الوضع المرنة ثم طاقة الوضع الثقالية، وتحقق عددياً من مساهمة $E_p = \\frac{1}{2}K z_m^2$ والسرعة العظمى $v_{\\max}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الدمج الحرفي لـ $E_p(z) = E_{pp} + E_{pe}$ (1.00 ن):</b> $\\Delta\\ell_0 = \\frac{mg}{K} = \\frac{0.50 \\times 10}{50.0} = \\mathbf{0.10\\text{ m} = 10.0\\text{ cm}}$.<br/>
                      • $E_{pp}(z) = -mgz$ (محور موجه نحو الأسفل) و $E_{pe}(z) = \\frac{1}{2}K(\\Delta\\ell_0 + z)^2 = \\frac{1}{2}K\\Delta\\ell_0^2 + K\\Delta\\ell_0\\,z + \\frac{1}{2}Kz^2$.<br/>
                      • بالجمع واستثمار $mg = K\\Delta\\ell_0$: $E_p(z) = (-mg + K\\Delta\\ell_0)z + \\frac{1}{2}Kz^2 + \\frac{1}{2}K\\Delta\\ell_0^2 = \\mathbf{\\frac{1}{2}K\\,z^2 + E_p(0)}$!</p>
                      <p><b>2. التحقق العددي وحساب $v_{\\max}$ (1.25 ن):</b> عند $z_m = 0.060\\text{ m}$ ($\\Delta\\ell = 0.160\\text{ m}$):<br/>
                      • $E_{pe}(z_m) = 25(0.16)^2 = 0.640\\text{ J}$ مقابل $E_{pe}(0) = 25(0.10)^2 = 0.250\\text{ J} \\implies \\Delta E_{pe} = +0.390\\text{ J}$.<br/>
                      • $E_{pp}(z_m) = -5.00(0.060) = -0.300\\text{ J} \\implies \\Delta E_{pp} = -0.300\\text{ J}$.<br/>
                      • المجموع الدقيق: $\\Delta E_p = +0.390 - 0.300 = \\mathbf{0.090\\text{ J}} = \\frac{1}{2}(50.0)(0.060)^2$ تماماً!<br/>
                      • بانحفاظ $E_m$: $\\frac{1}{2}(0.50)v_{\\max}^2 = 0.090 \\implies v_{\\max}^2 = 0.36 \\implies$ <b>$v_{\\max} = 0.60\\text{ m}\\cdot\\text{s}^{-1}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">عند أي أفصول يتساوى نصيبا الطاقة الحركية وطاقة الوضع المرنة؟</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يتذبذب نواس مرن أفقي دون احتكاك بوسع $X_m = 4\\sqrt{2}\\text{ cm}$.<br/>
                    أوجد قيمتي الأفصول $x$ اللتين تتساوى عندهما الطاقة الحركية وطاقة الوضع المرنة ($E_c = E_{pe}$)، واحسب عندئذ النسبة $\\frac{|v|}{v_{\\max}}$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• من انحفاظ الطاقة $E_m = E_c + E_{pe} = 2\\,E_{pe} \\implies \\frac{1}{2}K X_m^2 = 2\\left(\\frac{1}{2}K x^2\\right) \\implies x^2 = \\frac{X_m^2}{2}$.<br/>
                      • إذن: <b>$x = \\pm\\frac{X_m}{\\sqrt{2}} = \\pm\\frac{4\\sqrt{2}}{\\sqrt{2}} = \\pm 4.00\\text{ cm}$</b> (وهو موضع كوني مستقل عن $m$ و $K$!).<br/>
                      • وبالمثل: $\\frac{1}{2}m v^2 = E_c = \\frac{E_m}{2} = \\frac{1}{2}\\left(\\frac{1}{2}m v_{\\max}^2\\right) \\implies$ <b>$\\frac{|v|}{v_{\\max}} = \\frac{1}{\\sqrt{2}} \\approx 0.707$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);