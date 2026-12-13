window.EulerAcademy.registerAxis('phys-12', 'p12-ax1', `

              <div class="space-y-6">
                <!-- 1. Projectile Kinematics, Trajectory Equation, Apex S & Range P -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. حركة قذيفة في مجال الثقالة المنتظم: المعادلات الزمنية، معادلة المسار $y(x)$، قمة المسار $S$، والمدى $P$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتا 58 و 59</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🎯 أ) الدراسة التحريكية والمعادلات الزمنية ومعادلة المسار:</b>
                      • عند إطلاق قذيفة كتلتها $m$ بسرعة بدئية $\\vec{v}_0$ تصنع زاوية $\\alpha$ مع الأفقي من نقطة $(x_0, y_0)$ (بإهمال احتكاك الهواء ودافعة أرخميدس)، تخضع <b>لوزنها $\\vec{P} = m\\vec{g}$ فقط</b>:<br/>
                      $$m\\vec{g} = m\\vec{a}_G \\implies \\mathbf{\\vec{a}_G = \\vec{g}} \\quad (a_x = 0,\\; a_y = -g)$$
                      • <b>مركبتا متجهة السرعة</b> (الشروط البدئية: $v_{0x} = v_0\\cos\\alpha$، $v_{0y} = v_0\\sin\\alpha$):<br/>
                      $$\\begin{cases} v_x(t) = v_0\\cos\\alpha = \\text{Cte} \\\\ v_y(t) = -g\\,t + v_0\\sin\\alpha \\end{cases}$$
                      • <b>المعادلتان الزمنيتان</b> (على محور أفقي $Ox$ وحركته مستقيمية منتظمة، وشاقولي $Oy$ نحو الأعلى وحركته متغيرة بانتظام):<br/>
                      $$\\begin{cases} x(t) = (v_0\\cos\\alpha)\\,t + x_0 \\\\ y(t) = -\\frac{1}{2}g\\,t^2 + (v_0\\sin\\alpha)\\,t + y_0 \\end{cases}$$
                      • <b>معادلة المسار</b> (عند $x_0 = 0$ بإقصاء $t = \\frac{x}{v_0\\cos\\alpha}$):<br/>
                      $$y(x) = -\\frac{g}{2\\,v_0^2\\cos^2\\alpha}\\,x^2 + (\\tan\\alpha)\\,x + y_0$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">⛰️ ب) قمة المسار (السهم $S$) والمدى الأفقي $P$:</b>
                      • <b>1. قمة المسار (La flèche $S$):</b> عند أعلى نقطة تبلغها القذيفة تكون متجهة السرعة <b>أفقية</b>، أي تنعدم المركبة الشاقولية فقط <b>$v_y(t_S) = 0$</b> (بينما $v_S = v_x = v_0\\cos\\alpha \\neq 0$ والتسارع يظل $a_S = -g$):<br/>
                      $$t_S = \\frac{v_0\\sin\\alpha}{g} \\quad ; \\quad x_S = \\frac{v_0^2\\sin(2\\alpha)}{2g} + x_0 \\quad ; \\quad y_S = \\frac{v_0^2\\sin^2\\alpha}{2g} + y_0$$
                      • <b>2. المدى الأفقي (La portée $P$):</b> هو أفصول نقطة اصطدام القذيفة بالمستوى الأفقي المرجعي $y_P = y_0$ (مثل $y_0 = 0$):<br/>
                      عند الإطلاق من $O(0, 0)$ والوصول إلى $y_P = 0$:<br/>
                      $$t_P = 2\\,t_S = \\frac{2\\,v_0\\sin\\alpha}{g} \\qquad ; \\qquad x_P = 2\\,x_S = \\frac{v_0^2\\sin(2\\alpha)}{g}$$
                      • يبلغ المدى أقصاه عند $\\alpha = 45^\\circ$ ($\\sin 90^\\circ = 1 \\implies x_{P,\\max} = \\frac{v_0^2}{g}$).<br/>
                      • <b>انتبه لحالة $y_0 \\gt 0$ والسقوط إلى الأرض ($y = 0$):</b> نحل المعادلة $-\\frac{1}{2}gt^2 + (v_0\\sin\\alpha)t + y_0 = 0$ لإيجاد $t_{\\text{sol}} \\gt 0$، ولا نطبق $x_P = 2x_S$!
                    </div>
                  </div>

                  <!-- SVG Diagram: Projectile Parabola with v_0, Apex S (vx only) & Range P -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardProjectileTrajectoryAndApex">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 التحليل الهندسي لحركة القذيفة في $(O, \\vec{i}, \\vec{j})$: السرعة في الذروة $S$ وتماثل المسار الشلجمي</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$vx = v_{0} \\cdot \\cos (\\alpha ) = Cte \\;\\mid\\; S: vy=0 \\implies \\text{vS} = vx \\;\\mid\\; ax=0, ay=-g$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP12Ax1Ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                          <marker id="arrP12Ax1V" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP12Ax1G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Parabolic Trajectory (x: 12..386) -->
                        <rect x="12" y="12" width="374" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="199" y="30" fill="#67e8f9" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Trajectoire Parabolique &amp; Sommet S</text>

                        <!-- Axes x, y -->
                        <line x1="42" y1="192" x2="366" y2="192" stroke="#64748b" stroke-width="1.4" marker-end="url(#arrP12Ax1Ax)"/>
                        <line x1="56" y1="202" x2="56" y2="42" stroke="#64748b" stroke-width="1.4" marker-end="url(#arrP12Ax1Ax)"/>
                        <foreignObject x="-2" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="y"></div></foreignObject>
                        <foreignObject x="316" y="195.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="-4" y="195.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.87px;" data-svg-math="O"></div></foreignObject>

                        <!-- Parabola y(x) centered at S(196, 68), O(56, 192), P(336, 192) -->
                        <path d="M 56 192 Q 196 -56 336 192" fill="none" stroke="#34d399" stroke-width="2.4" stroke-linecap="round"/>

                        <!-- Guide lines for Apex S(196, 68) -->
                        <line x1="196" y1="68" x2="196" y2="192" stroke="#475569" stroke-width="1" stroke-dasharray="3,2"/>
                        <line x1="56" y1="68" x2="196" y2="68" stroke="#475569" stroke-width="1" stroke-dasharray="3,2"/>
                        <circle cx="196" cy="68" r="3.6" fill="#fbbf24" stroke="#ffffff" stroke-width="1"/>
                        <text x="48" y="72" fill="#fde68a" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="end">yS</text>
                        <text x="196" y="206" fill="#fde68a" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">xS</text>

                        <!-- Horizontal v_S = vx arrow & downward g arrow at Apex S -->
                        <line x1="196" y1="68" x2="254" y2="68" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP12Ax1V)"/>
                        <foreignObject x="185" y="46.1" width="86.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.87px;font-weight:700;" data-svg-math="S: \\text{vS} = vx"></div></foreignObject>
                        <line x1="196" y1="68" x2="196" y2="108" stroke="#fb7185" stroke-width="1.8" marker-end="url(#arrP12Ax1G)"/>
                        <foreignObject x="206" y="92.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:7.68px;font-weight:700;" data-svg-math="g"></div></foreignObject>

                        <!-- Launch v0 vector at O(56, 192) -->
                        <line x1="56" y1="192" x2="106" y2="106" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP12Ax1V)"/>
                        <text x="98" y="100" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="start">v0</text>
                        <foreignObject x="96" y="171.8" width="53.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.68px;" data-svg-math="\\alpha"></div></foreignObject>

                        <!-- Range P -->
                        <circle cx="336" cy="192" r="3.4" fill="#fb7185"/>
                        <foreignObject x="296" y="195.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.87px;font-weight:700;" data-svg-math="xP = 2xS"></div></foreignObject>
                        <foreignObject x="56.5" y="214.5" width="285.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a7f3d0;font-size:7.2px;font-weight:700;" data-svg-math="MRU \\text{selon} \\mathrm{Ox} (ax=0) \\;\\mid\\; \\text{Chute libre selon} Oy (ay=-g)"></div></foreignObject>

                        <!-- Right Panel: Key Equations Card (x: 398..668) -->
                        <rect x="398" y="12" width="270" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="446" y="18.4" width="174.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.83px;font-weight:700;" data-svg-math="\\text{Formules Cles} (2BAC PC)"></div></foreignObject>

                        <rect x="410" y="42" width="246" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <foreignObject x="452.5" y="46.8" width="161.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.68px;font-weight:700;" data-svg-math="1. \\text{Equation horaire} (O):"></div></foreignObject>
                        <foreignObject x="416" y="61.5" width="234.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.01px;" data-svg-math="x=(v_{0} \\cos a)t \\;\\mid\\; y = -1/2 gt^{2}+(v_{0} \\sin a)t"></div></foreignObject>

                        <rect x="410" y="88" width="246" height="38" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <text x="533" y="103" fill="#6ee7b7" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">2. Equation trajectoire:</text>
                        <foreignObject x="414" y="107.5" width="238.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.01px;" data-svg-math="y(x) = -[g/(2 v_{0}^{2} \\cos ^{2} a)]x^{2} + (\\tan a)x"></div></foreignObject>

                        <rect x="410" y="134" width="246" height="38" rx="7" fill="#0f172a" stroke="#f59e0b" stroke-width="0.9"/>
                        <foreignObject x="442" y="138.8" width="182.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="3. \\text{Fleche} S \\&amp; \\text{Portee} (y_{0}=0):"></div></foreignObject>
                        <foreignObject x="418.5" y="153.5" width="229.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.01px;" data-svg-math="yS=(v_{0} \\sin a)^{2}/(2g) \\;\\mid\\; xP=v_{0}^{2} \\sin (2a)/g"></div></foreignObject>

                        <rect x="410" y="180" width="246" height="40" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <foreignObject x="447.5" y="184.8" width="171.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.68px;font-weight:700;" data-svg-math="4. \\text{Si lancement de} y_{0} \\gt 0:"></div></foreignObject>
                        <foreignObject x="430" y="199.5" width="206.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:6.91px;" data-svg-math="\\text{Resoudre} y(t) = 0 (\\text{JAMAIS} xP = 2xS!)"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Classic Dr. Riah Traps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">2. فخاخ قاتلة في التمارين — معيار د. الرياح</span>
                    <span class="text-xs text-slate-400 font-mono">4 أخطاء متكررة في الوطني والامتحانات</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: اعتبار السرعة منعدمة عند قمة المسار $S$</b>
                      عند القمة $S$ تنعدم <b>$v_y = 0$ فقط</b>، أما المركبة الأفقية فتظل ثابتة لا تنعدم: <b>$v_S = v_x = v_0\\cos\\alpha \\neq 0$</b> (إلا إذا قُذف شاقولياً $\\alpha = 90^\\circ$)، ويظل التسارع $\\vec{a}_S = \\vec{g} \\neq \\vec{0}$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: تطبيق صيغة $x_P = \\frac{v_0^2\\sin(2\\alpha)}{g}$ عندما $y_0 \\gt 0$</b>
                      الصيغة $x_P = 2x_S = \\frac{v_0^2\\sin(2\\alpha)}{g}$ خاصة فقط بالوصول إلى <b>نفس الارتفاع البدئي</b> ($y_P = y_0$). عند القذف من جرف أو شرفة ارتفاعها $y_0 \\gt 0$ نحو الأرض ($y = 0$)، يجب حل المعادلة $-\\frac{1}{2}gt^2 + (v_0\\sin\\alpha)t + y_0 = 0$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: نسيان التربيع في $\\cos^2\\alpha$ داخل معادلة المسار</b>
                      في تعويض $t = \\frac{x}{v_0\\cos\\alpha}$ داخل $-\\frac{1}{2}gt^2$ نحصل على $-\\frac{g}{2v_0^2\\mathbf{\\cos^2\\alpha}}x^2$ (التربيع يعم $v_0$ و $\\cos\\alpha$ معاً!)، والحد من الدرجة الأولى هو $\\frac{v_0\\sin\\alpha}{v_0\\cos\\alpha}x = (\\tan\\alpha)x$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: إهمال توجيه المحور $(Oy)$ عند قذف أفقي ($\\alpha = 0$) نحو الأسفل</b>
                      اقرأ التمرين بعناية: إذا وجّه المعلم المحور $(Oy)$ <b>نحو الأعلى</b> فـ $a_y = -g$ و $y(t) = -\\frac{1}{2}gt^2 + y_0$؛ أما إذا وُجّه نحو <b>الأسفل</b> فـ $a_y = +g$ و $y(t) = +\\frac{1}{2}gt^2$!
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): قذف من $O(0,0)$ بزاوية $\\alpha = 30^\\circ$ — المسار، القمة $S$، المدى $P$، واجتياز حاجز</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نطلق كرة كتلتها $m = 0.40\\text{ kg}$ عند $t = 0$ من أصل المعلم $O(0, 0)$ بسرعة بدئية $v_0 = 20.0\\text{ m}\\cdot\\text{s}^{-1}$ تصنع زاوية $\\alpha = 30^\\circ$ مع الأفقي ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$، نهمل تأثير الهواء).<br/>
                      <b>1.</b> بتطبيق القانون الثاني لنيوتن، أوجد المعادلتين الزمنيتين $x(t)$ و $y(t)$ ثم استنتج معادلة المسار $y(x)$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> احسب إحداثيتي قمة المسار $S$ وسرعة الكرة عند $S$، ثم حدّد المدى الأفقي $x_P$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> يوجد حاجز شاقولي ارتفاعه $h = 3.80\\text{ m}$ على مسافة أفقية $x_A = 6\\sqrt{3}\\text{ m} \\approx 10.39\\text{ m}$ من $O$. هل تمر الكرة فوق الحاجز؟ <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلات الزمنية ومعادلة المسار (1.00 ن):</b> في المعلم الأرضي الغاليلي: $m\\vec{g} = m\\vec{a}_G \\implies a_x = 0$ و $a_y = -g = -10\\text{ m/s}^2$.<br/>
                      الشروط البدئية: $v_{0x} = 20\\cos 30^\\circ = 10\\sqrt{3}\\text{ m/s}$، $v_{0y} = 20\\sin 30^\\circ = 10.0\\text{ m/s}$، $x_0 = y_0 = 0$:<br/>
                      $$x(t) = (10\\sqrt{3})\\,t \\qquad ; \\qquad y(t) = -5.0\\,t^2 + 10.0\\,t$$
                      بإقصاء $t = \\frac{x}{10\\sqrt{3}}$ نجد معادلة المسار الشلجمية: <b>$y(x) = -\\frac{1}{60}\\,x^2 + \\frac{1}{\\sqrt{3}}\\,x$</b>.</p>
                      <p><b>2. قمة المسار $S$ والمدى $x_P$ (0.75 ن):</b> عند القمة $S$: $v_y(t_S) = 0 \\implies -10\\,t_S + 10 = 0 \\implies t_S = 1.00\\text{ s}$.<br/>
                      • <b>$x_S = 10\\sqrt{3} \\approx 17.32\\text{ m}$</b> و <b>$y_S = -5(1)^2 + 10(1) = 5.00\\text{ m}$</b>؛ والسرعة عند القمة: <b>$v_S = v_x = 10\\sqrt{3} \\approx 17.32\\text{ m/s}$</b>.<br/>
                      • المدى الأفقي ($y_0 = 0$): <b>$x_P = 2\\,x_S = 20\\sqrt{3} \\approx 34.64\\text{ m}$</b> (عند $t_P = 2.00\\text{ s}$).</p>
                      <p><b>3. اجتياز الحاجز (0.50 ن):</b> نعوض $x_A = 6\\sqrt{3}\\text{ m}$ في معادلة المسار:<br/>
                      $y(x_A) = -\\frac{(6\\sqrt{3})^2}{60} + \\frac{6\\sqrt{3}}{\\sqrt{3}} = -\\frac{108}{60} + 6.00 = -1.80 + 6.00 =$ <b>$4.20\\text{ m}$</b>. وبما أن $4.20\\text{ m} \\gt h = 3.80\\text{ m}$، فالكرة <b>تمر فوق الحاجز</b> بهامش $+0.40\\text{ m}$!</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): القذف الأفقي ($\\alpha = 0$) في كرة التنس — اجتياز الشبكة، نقطة السقوط، ومنظم سرعة الاصطدام</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يضرب لاعب كرة تنس أفقياً ($\\alpha = 0^\\circ$) من ارتفاع $y_0 = 1.80\\text{ m}$ بسرعة $v_0 = 12.0\\text{ m}\\cdot\\text{s}^{-1}$ نحو شبكة ارتفاعها $h_{\\text{net}} = 0.90\\text{ m}$ توجد على بعد أفقي $x_F = 4.80\\text{ m}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$، $(Oy)$ موجه نحو الأعلى والأرض عند $y = 0$).<br/>
                      <b>1.</b> استخرج المعادلة الديكارتية للمسار $y(x)$ ثم تحقق هل تمر الكرة فوق الشبكة. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> حدّد لحظة اصطدام الكرة بالأرض $t_{\\text{sol}}$ والأفصول الأفقي لنقطة السقوط $x_P$، ثم احسب منظم سرعتها $\\|\\vec{v}_{\\text{sol}}\\|$ لحظة الاصطدام. <span class="text-emerald-400 font-mono">(1.25 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المسار واجتياز الشبكة (1.00 ن):</b> $v_{0x} = 12.0\\text{ m/s}$ و $v_{0y} = 0$, إذن $x(t) = 12.0\\,t$ و $y(t) = -5.0\\,t^2 + 1.80$.<br/>
                      معادلة المسار: <b>$y(x) = -\\frac{5}{144}\\,x^2 + 1.80$</b>.<br/>
                      عند الشبكة ($x_F = 4.80\\text{ m}$, الموافق لـ $t_F = \\frac{4.80}{12} = 0.40\\text{ s}$): $y_F = -5(0.40)^2 + 1.80 = -0.80 + 1.80 =$ <b>$1.00\\text{ m} \\gt 0.90\\text{ m}$</b>، إذن الكرة <b>تجتاز الشبكة</b> بنجاح.</p>
                      <p><b>2. نقطة السقوط ومنظم السرعة (1.25 ن):</b> عند سطح الأرض $y = 0 \\implies 5.0\\,t_{\\text{sol}}^2 = 1.80 \\implies t_{\\text{sol}}^2 = 0.36 \\implies$ <b>$t_{\\text{sol}} = 0.60\\text{ s}$</b>.<br/>
                      • أفصول السقوط: <b>$x_P = 12.0 \\times 0.60 = 7.20\\text{ m}$</b>.<br/>
                      • مركبتا السرعة عند $t_{\\text{sol}} = 0.60\\text{ s}$: $v_x = 12.0\\text{ m/s}$ و $v_y = -10(0.60) = -6.00\\text{ m/s}$.<br/>
                      • المنظم: <b>$\\|\\vec{v}_{\\text{sol}}\\| = \\sqrt{12.0^2 + (-6.00)^2} = \\sqrt{180} = 6\\sqrt{5} \\approx 13.42\\text{ m}\\cdot\\text{s}^{-1}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">احذر فخ تطبيق صيغة المدى الجاهزة عند القذف من فوق جرف $y_0 = 20.0\\text{ m}$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نطلق قذيفة من حافة جرف ارتفاعه $y_0 = 20.0\\text{ m}$ فوق سطح الأرض ($y = 0$) بسرعة $v_0 = 25.0\\text{ m/s}$ وبزاوية $\\alpha$ حيث $\\cos\\alpha = 0.80$ و $\\sin\\alpha = 0.60$ ($g = 10\\text{ m/s}^2$).<br/>
                    احسب الأفصول الأفقي الحقيقي لنقطة ارتطامها بسطح الأرض $x_{\\text{imp}}$، وقارنه بالقيمة المغلوطة الناتجة عن تطبيق $x_P = \\frac{v_0^2\\sin(2\\alpha)}{g}$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• $v_{0x} = 25.0 \\times 0.80 = 20.0\\text{ m/s}$، و $v_{0y} = 25.0 \\times 0.60 = 15.0\\text{ m/s}$.<br/>
                      • المعادلة الزمنية على $(Oy)$: $y(t) = -5.0\\,t^2 + 15.0\\,t + 20.0$.<br/>
                      • عند ملامسة سطح الأرض ($y = 0$): $-5t^2 + 15t + 20 = 0 \\iff t^2 - 3t - 4 = 0 \\iff (t - 4)(t + 1) = 0 \\implies$ <b>$t_{\\text{imp}} = 4.00\\text{ s}$</b>.<br/>
                      • الأفصول الحقيقي للسقوط على الأرض: <b>$x_{\\text{imp}} = 20.0 \\times 4.00 = 80.0\\text{ m}$</b>!<br/>
                      (أما الصيغة الجاهزة $\\frac{v_0^2\\sin(2\\alpha)}{g} = \\frac{625 \\times (2 \\times 0.80 \\times 0.60)}{10} = 60.0\\text{ m}$ فتعطي فقط عبور القذيفة بنفس مستوى الجرف $y = 20.0\\text{ m}$ عند $t = 3.00\\text{ s}$ وليس سطح الأرض!)</p>
                    </div>
                  </details>
                </div>
              </div>

`);
