window.EulerAcademy.registerAxis('phys-15', 'p15-ax2', `

              <div class="space-y-6">
                <!-- 1. Energy Study of Torsion Pendulum & Compound Pendulum + Conservation -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الدراسة الطاقية لنواس اللي ($E_{pt}$) وللنواس الوازن ($E_{pp}$) وانحفاظ الطاقة الميكانيكية $E_m$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتا 74 و 75</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🌀 أ) الدراسة الطاقية لنواس اللي (Pendule de torsion):</b>
                      • شغل مزدوجة اللي $\\mathcal{M}_C = -C\\theta$ عند انتقال الزاوية من $\\theta_1$ إلى $\\theta_2$ ($\\text{rad}$):<br/>
                      $$W_{1\\to 2}(\\mathcal{M}_C) = \\int_{\\theta_1}^{\\theta_2} (-C\\theta)\\,d\\theta = \\frac{1}{2}C\\left(\\theta_1^2 - \\theta_2^2\\right) = -\\Delta E_{pt}$$
                      • <b>طاقة وضع اللي والطاقة الميكانيكية</b> (باعتبار $E_{pt}(0) = 0$ عند التوازن غير المفتول):<br/>
                      $$E_{pt}(\\theta) = \\frac{1}{2}C\\,\\theta^2 \\qquad ; \\qquad E_m = E_c + E_{pt} = \\frac{1}{2}J_{\\Delta}\\,\\dot{\\theta}^2 + \\frac{1}{2}C\\,\\theta^2$$
                      • في غياب الاحتكاكات ($\\Delta E_m = 0$): <b>$E_m = \\frac{1}{2}C\\,\\theta_m^2 = \\frac{1}{2}J_{\\Delta}\\,\\dot{\\theta}_{\\max}^2 = \\text{Cte}$</b> (وباشتقاقها $\\frac{dE_m}{dt}=0$ نستنتج $\\ddot{\\theta} + \\frac{C}{J_{\\Delta}}\\theta = 0$).<br/>
                      • عند وجود عزم احتكاك $\\mathcal{M}_f$: <b>$\\Delta E_m = W(\\mathcal{M}_f) = -|\\mathcal{M}_f|\\cdot \\Delta\\theta_{\\text{tot}} \\lt 0$</b>.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🕰️ ب) الدراسة الطاقية للنواس الوازن (Pendule pesant):</b>
                      • باختيار الحالة المرجعية لطاقة الوضع الثقالية عند التوازن المستقر الأدنى ($\\theta = 0 \\implies z = 0$): يرتفع مركز القصور $G$ بالارتفاع $z = d(1 - \\cos\\theta)$ حيث $d = OG$:<br/>
                      $$E_{pp}(\\theta) = m\\,g\\,z = m\\,g\\,d\\,(1 - \\cos\\theta)$$
                      • <b>تقريب الذبذبات الصغيرة ($\\theta \\le 15^\\circ$ بالراديان: $\\cos\\theta \\approx 1 - \\frac{\\theta^2}{2}$):</b><br/>
                      $$E_{pp}(\\theta) \\approx \\frac{1}{2}m\\,g\\,d\\,\\theta^2 \\implies E_m \\approx \\frac{1}{2}J_{\\Delta}\\,\\dot{\\theta}^2 + \\frac{1}{2}m\\,g\\,d\\,\\theta^2$$
                      • <b>تعبير $E_m$ الدقيقة (صالحة لجميع الزوايا الكبيرة!):</b><br/>
                      $$E_m = \\frac{1}{2}J_{\\Delta}\\,\\dot{\\theta}^2 + m\\,g\\,d\\,(1 - \\cos\\theta) = \\text{Cte}$$
                      <span class="text-[11px] text-emerald-200">عتبة التذبذب مقابل الدوران المستمر: إذا كان $E_m \\lt 2mgd$ يتذبذب النواس؛ وإذا كان $E_m \\gt 2mgd$ يتجاوز القمة $\\pi$ ويدور باستمرار!</span>
                    </div>
                  </div>

                  <!-- SVG Diagram: Torsion Parabolic Energy vs Compound Potential Well & Height d(1-cos theta) -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardP15Ax2AngularEnergy">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 مقارنة المنحنيات الطاقية: نواس اللي (قطع مكافئ تام) مقابل النواس الوازن (بئر الجهد $mgd(1-\\cos\\theta)$ وعتبة $2mgd$)</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$E_{pt} = \\frac{1}{2}C\\theta^2 \\;\\mid\\; E_{pp} = mgd(1-\\cos\\theta) \\approx \\frac{1}{2}mgd\\theta^2$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP15Ax2Ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Torsion Energy Parabola E(theta) (x: 12..340) -->
                        <rect x="12" y="12" width="328" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="176" y="29" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Pendule de Torsion: E(theta)</text>

                        <!-- Axes -->
                        <line x1="42" y1="196" x2="320" y2="196" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP15Ax2Ax)"/>
                        <line x1="176" y1="208" x2="176" y2="42" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP15Ax2Ax)"/>
                        <foreignObject x="132" y="36" width="38" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.8px;font-weight:700;" data-svg-math="E\\;(\\text{J})"></div>
                        </foreignObject>
                        <foreignObject x="304" y="199" width="24" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8px;font-weight:700;" data-svg-math="\\theta"></div>
                        </foreignObject>

                        <!-- Em line y=68 -->
                        <line x1="80" y1="68" x2="272" y2="68" stroke="#34d399" stroke-width="2.2"/>
                        <foreignObject x="210" y="49" width="90" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.4px;font-weight:700;" data-svg-math="E_m=\\frac{1}{2}C\\theta_m^2"></div>
                        </foreignObject>

                        <!-- Parabolas Ept (up) and Ec (down) -->
                        <path d="M 80 68 Q 176 324 272 68" fill="none" stroke="#fbbf24" stroke-width="2.3"/>
                        <path d="M 80 196 Q 176 -60 272 196" fill="none" stroke="#22d3ee" stroke-width="2.3"/>
                        <line x1="80" y1="68" x2="80" y2="196" stroke="#475569" stroke-width="1" stroke-dasharray="3,2"/>
                        <line x1="272" y1="68" x2="272" y2="196" stroke="#475569" stroke-width="1" stroke-dasharray="3,2"/>
                        <foreignObject x="52" y="200" width="56" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.5px;font-weight:700;" data-svg-math="-\\theta_m"></div>
                        </foreignObject>
                        <foreignObject x="244" y="200" width="56" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.5px;font-weight:700;" data-svg-math="+\\theta_m"></div>
                        </foreignObject>
                        <foreignObject x="82" y="96" width="36" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.8px;font-weight:700;" data-svg-math="E_{pt}"></div>
                        </foreignObject>
                        <foreignObject x="130" y="74" width="36" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.8px;font-weight:700;" data-svg-math="E_c"></div>
                        </foreignObject>
                        <text x="176" y="225" fill="#94a3b8" font-size="7.2" font-family="monospace" text-anchor="middle">Exact pour tout angle elastique</text>

                        <!-- Right Panel: Compound Pendulum Potential Well Epp = mgd(1-cos theta) (x: 352..668) -->
                        <rect x="352" y="12" width="316" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="510" y="29" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Pendule Pesant: Puits Epp(theta)</text>

                        <!-- Axes centered at (510, 196), +/- pi at 386 and 634 -->
                        <line x1="370" y1="196" x2="652" y2="196" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP15Ax2Ax)"/>
                        <line x1="510" y1="208" x2="510" y2="42" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP15Ax2Ax)"/>
                        <foreignObject x="516" y="36" width="42" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.6px;font-weight:700;" data-svg-math="E_{pp}"></div>
                        </foreignObject>
                        <foreignObject x="642" y="176" width="20" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.8px;font-weight:700;" data-svg-math="\\theta"></div>
                        </foreignObject>

                        <!-- Barrier 2mgd at y=60 -->
                        <line x1="386" y1="60" x2="634" y2="60" stroke="#fb7185" stroke-width="1.2" stroke-dasharray="3,2"/>
                        <foreignObject x="356" y="51" width="52" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:7.4px;font-weight:700;" data-svg-math="2mgd"></div>
                        </foreignObject>

                        <!-- Exact Epp(theta) cosine bell well from (-pi,60) through (0,196) to (+pi,60) -->
                        <path d="M 386 60 C 430 60 456 196 510 196 C 564 196 590 60 634 60" fill="none" stroke="#fbbf24" stroke-width="2.4"/>

                        <!-- Small-angle oscillation line Em < 2mgd at y=144 -->
                        <line x1="452" y1="144" x2="568" y2="144" stroke="#34d399" stroke-width="2"/>
                        <foreignObject x="454" y="124" width="112" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.2px;font-weight:700;" data-svg-math="E_m \\lt 2mgd"></div>
                        </foreignObject>

                        <foreignObject x="366" y="200" width="40" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.4px;font-weight:700;" data-svg-math="-\\pi"></div>
                        </foreignObject>
                        <foreignObject x="614" y="200" width="40" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.4px;font-weight:700;" data-svg-math="+\\pi"></div>
                        </foreignObject>
                        <text x="510" y="225" fill="#94a3b8" font-size="7.2" font-family="monospace" text-anchor="middle">Si |theta| petit: Epp ~ 1/2 mgd theta^2</text>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Classic Dr. Riah Traps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">2. فخاخ قاتلة في التمارين — معيار د. الرياح</span>
                    <span class="text-xs text-slate-400 font-mono">4 أخطاء شائعة في طاقة نواسي اللي والوازن</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: حساب $\\frac{1}{2}C\\theta^2$ أو $\\frac{1}{2}mgd\\theta^2$ بالدرجات بدل الراديان!</b>
                      جميع التعابير الطاقية الزاوية تفترض $\\theta$ بوحدة <b>الراديان ($\\text{rad}$)</b>! ترك الزاوية $\\theta = 10^\\circ$ دون تحويلها إلى $\\theta = \\frac{\\pi}{18}\\text{ rad}$ ينتج خطأً بأكثر من $3280$ ضعفاً!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: تطبيق التقريب $E_{pp} \\approx \\frac{1}{2}mgd\\theta^2$ في الزوايا الكبيرة</b>
                      إذا تحرر النواس الوازن من زاوية كبيرة (مثل $\\theta_0 = 60^\\circ$ أو $90^\\circ$)، يفشل تقريب الذبذبات الصغيرة! يجب حتماً استعمال العلاقة الدقيقة <b>$E_{pp} = mgd(1 - \\cos\\theta)$</b>.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: استعمال $\\frac{1}{2}m v^2$ بدل $\\frac{1}{2}J_{\\Delta}\\dot{\\theta}^2$ في النواس الوازن</b>
                      الجسم الصلب (عارضة أو قرص) في دوران حول محور ثابت $(\\Delta)$ يمتلك <b>طاقة حركية دورانية</b> $E_c = \\frac{1}{2}J_{\\Delta}\\dot{\\theta}^2$؛ لا تستعمل $\\frac{1}{2}mv^2$ إلا لنقطة مادية وحيدة (النواس البسيط).
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: الخلط في إشارة شغل المزدوجات وعزم الاحتكاك</b>
                      شغل مزدوجة اللي $W_{1\\to 2} = \\frac{1}{2}C(\\theta_1^2 - \\theta_2^2)$ (الوضع البدئي ناقص النهائي)؛ بينما شغل الاحتكاك بالمحور يكون دائماً <b>سالباً مقاوماً</b> $W(\\mathcal{M}_f) = -|\\mathcal{M}_f|\\cdot\\Delta\\theta_{\\text{tot}} = \\Delta E_m \\lt 0$.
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): نواس اللي — استثمار $E_m$، شغل مزدوجة اللي، وحساب احتكاك المحور من ضياع الطاقة</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يتكون نواس لي من قضيب أفقي عزم قصوره $J_{\\Delta} = 2.0 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$ وسلك ثابتة ليه $C$. نختار $E_{pt}(0) = 0$.<br/>
                      <b>1.</b> يُحرر القضيب دون سرعة بدئية عند $\\theta_m = 0.40\\text{ rad}$، فتبلغ الطاقة الميكانيكية في غياب الاحتكاك $E_m = 16.0\\text{ mJ}$. احسب ثابتة اللي $C$ والسرعة الزاوية القصوى $\\dot{\\theta}_{\\max}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> احسب شغل مزدوجة اللي $W_{1\\to 2}(\\mathcal{M}_C)$ عند انتقال القضيب من $\\theta_1 = +0.40\\text{ rad}$ إلى $\\theta_2 = -0.20\\text{ rad}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> بوجود احتكاك ثابت عزم مقاومته $|\\mathcal{M}_f|$، يتناقص الوسع بعد ذبذبة كاملة ($\\Delta\\theta_{\\text{tot}} = 1.40\\text{ rad}$) من $0.40\\text{ rad}$ إلى $\\theta'_m = 0.30\\text{ rad}$. احسب $|\\mathcal{M}_f|$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. ثابتة اللي $C$ والسرعة الزاوية القصوى $\\dot{\\theta}_{\\max}$ ($E_m = 0.016\\text{ J}$) (1.00 ن):</b><br/>
                      • $E_m = \\frac{1}{2}C\\theta_m^2 \\implies 0.016 = 0.5\\,C(0.40)^2 = 0.080\\,C \\implies$ <b>$C = 0.20\\text{ N}\\cdot\\text{m}\\cdot\\text{rad}^{-1}$</b>.<br/>
                      • عند $\\theta=0$: $E_m = \\frac{1}{2}J_{\\Delta}\\dot{\\theta}_{\\max}^2 \\implies 0.016 = 1.0\\times 10^{-3}\\,\\dot{\\theta}_{\\max}^2 \\implies \\dot{\\theta}_{\\max}^2 = 16.0 \\implies$ <b>$\\dot{\\theta}_{\\max} = 4.00\\text{ rad}\\cdot\\text{s}^{-1}$</b>.</p>
                      <p><b>2. شغل مزدوجة اللي $W_{1\\to 2}(\\mathcal{M}_C)$ (0.75 ن):</b><br/>
                      $$W_{1\\to 2} = \\frac{1}{2}C(\\theta_1^2 - \\theta_2^2) = 0.10(0.40^2 - (-0.20)^2) = 0.10(0.16 - 0.04) = \\mathbf{+0.012\\text{ J} = +12.0\\text{ mJ}}$$</p>
                      <p><b>3. عزم الاحتكاك المقاوم $|\\mathcal{M}_f|$ (0.75 ن):</b> $E_{m,2} = \\frac{1}{2}(0.20)(0.30)^2 = 9.00\\text{ mJ} \\implies \\Delta E_m = 9.00 - 16.0 = -7.00\\text{ mJ}$.<br/>
                      من $\\Delta E_m = -|\\mathcal{M}_f|\\cdot\\Delta\\theta_{\\text{tot}}$: <b>$|\\mathcal{M}_f| = \\frac{7.00\\times 10^{-3}}{1.40} = 5.00\\times 10^{-3}\\text{ N}\\cdot\\text{m}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): نواس وازن بالزوايا الكبيرة ($\\theta_0 = 60^\\circ$) — الصيغة الدقيقة لـ $E_{pp}$ والسرعة الزاوية والخطية</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ساق متجانسة $OA$ كتلتها $m = 0.50\\text{ kg}$ وطولها $L = 0.60\\text{ m}$ ($d = OG = 0.30\\text{ m}$, $J_{\\Delta} = \\frac{1}{3}mL^2 = 0.060\\text{ kg}\\cdot\\text{m}^2$) تتذبذب دون احتكاك حول محور $(\\Delta)$ يمر من $O$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$، نختار $E_{pp}(0) = 0$). تُحرر الساق دون سرعة بدئية من الزاوية الكبيرة <b>$\\theta_0 = 60^\\circ$</b>.<br/>
                      <b>1.</b> احسب الطاقة الميكانيكية البدئية $E_m$ باستعمال الصيغة الدقيقة لـ $E_{pp}(\\theta)$ (علل لماذا يرفض تقريب $\\frac{1}{2}mgd\\theta^2$). <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> احسب السرعة الزاوية $\\dot{\\theta}_{\\max}$ للساق والسرعة الخطية $v_A$ لطرفها السفلي $A$ عند المرور بموضع التوازن المستقر ($\\theta = 0$). <span class="text-emerald-400 font-mono">(1.25 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الطاقة الميكانيكية الدقيقة (1.00 ن):</b> لأن $\\theta_0 = 60^\\circ \\gg 15^\\circ$ لا يصح تقريب الذبذبات الصغيرة.<br/>
                      عند الانطلاق ($\\dot{\\theta}_0 = 0, \\cos 60^\\circ = 0.50$):<br/>
                      $$E_m = E_{pp}(\\theta_0) = m g d(1 - \\cos\\theta_0) = 0.50 \\times 10 \\times 0.30(1 - 0.50) = \\mathbf{0.750\\text{ J}}$$</p>
                      <p><b>2. السرعتان الزاوية والخطية عند $\\theta = 0$ (1.25 ن):</b> عند $\\theta = 0$ تكون $E_{pp}(0) = 0$، وبانحفاظ $E_m$:<br/>
                      $$\\frac{1}{2}J_{\\Delta}\\dot{\\theta}_{\\max}^2 = E_m \\implies 0.030\\,\\dot{\\theta}_{\\max}^2 = 0.750 \\implies \\dot{\\theta}_{\\max}^2 = 25.0 \\implies \\mathbf{\\dot{\\theta}_{\\max} = 5.00\\text{ rad}\\cdot\\text{s}^{-1}}$$
                      السرعة الخطية للطرف $A$ (يبعد بـ $L = 0.60\\text{ m}$ عن $O$): <b>$v_A = L\\cdot\\dot{\\theta}_{\\max} = 0.60 \\times 5.00 = 3.00\\text{ m}\\cdot\\text{s}^{-1}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حاجز الطاقة $2mgd$ اللازم لقلب النواس الوازن نحو القمة $\\theta = \\pi$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نأخذ نفس الساق السابقة في وضع التوازن المستقر ($\\theta = 0$؛ $m = 0.50\\text{ kg}$, $d = 0.30\\text{ m}$, $J_{\\Delta} = 0.060\\text{ kg}\\cdot\\text{m}^2$, $g = 10\\text{ m}\\cdot\\text{s}^{-2}$).<br/>
                    احسب السرعة الزاوية البدئية الدنيا $\\dot{\\theta}_0$ التي يجب منحها للساق عند $\\theta = 0$ لكي تصل تماماً إلى الوضع العلوي غير المستقر $\\theta = \\pi = 180^\\circ$ بسرعة منعدمة!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• عند الوضع السفلي ($\\theta=0$): $E_{pp}=0$ فتكون $E_m = \\frac{1}{2}J_{\\Delta}\\dot{\\theta}_0^2$.<br/>
                      • للوصول إلى القمة ($\\theta = \\pi$ حيث $\\cos\\pi = -1$ وبسرعة منعدمة): $E_m = mgd(1 - \\cos\\pi) = 2mgd = 2(0.50)(10)(0.30) =$ <b>$3.00\\text{ J}$</b>.<br/>
                      • بانحفاظ الطاقة الميكانيكية: $0.030\\,\\dot{\\theta}_0^2 = 3.00 \\implies \\dot{\\theta}_0^2 = 100 \\implies$ <b>$\\dot{\\theta}_0 = 10.0\\text{ rad}\\cdot\\text{s}^{-1}$</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);