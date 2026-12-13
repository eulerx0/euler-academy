window.EulerAcademy.registerAxis('math-06', 'm06-ax3', `

              <div class="space-y-6">
                <!-- 1. Argument, Trigonometric Form & Geometric Interpretation of Oriented Angles -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. عمدة عدد عقدي غير منعدم $\\arg(z)$، الشكل المثلثي $[r, \\theta]$، والزوايا الموجهة</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🧭 أ) العمدة $\\arg(z)$ والشكل المثلثي $[r, \\theta]$ والعمليات:</b>
                      لكل عدد عقدي غير منعدم $z = a + ib \\in \\mathbb{C}^*$ صورته $M(z)$ في $(O;\\vec{u},\\vec{v})$:<br/>
                      • <b>العمدة:</b> $\\arg(z) \\equiv (\\widehat{\\vec{u}, \\overrightarrow{OM}}) \\; [2\\pi]$ (ملاحظة: العدد $0$ <b>ليس له عمدة</b>!).<br/>
                      • <b>الشكل المثلثي ($r = |z| \\gt 0$):</b>
                      $$z = r(\\cos\\theta + i\\sin\\theta) = [r,\\; \\theta], \\qquad \\cos\\theta = \\frac{a}{r}, \\quad \\sin\\theta = \\frac{b}{r}$$
                      • <b>الانتقال عبر الأرباع والإشارات:</b><br/>
                      – $\\overline{[r, \\theta]} = [r, -\\theta]$ (أي $\\arg(\\bar{z}) \\equiv -\\arg(z) \\; [2\\pi]$).<br/>
                      – <b>$-[r, \\theta] = [r, \\theta + \\pi]$</b> (أي $\\arg(-z) \\equiv \\arg(z) + \\pi \\; [2\\pi]$؛ وحذارِ من كتابة $r \\lt 0$!).<br/>
                      • <b>عمليات العمدة ($z_1 = [r_1,\\theta_1]$, $z_2 = [r_2,\\theta_2]$, $n\\in\\mathbb{Z}$):</b><br/>
                      $$z_1 z_2 = [r_1 r_2,\\; \\theta_1 + \\theta_2], \\qquad \\frac{z_1}{z_2} = \\left[\\frac{r_1}{r_2},\\; \\theta_1 - \\theta_2\\right], \\qquad z_1^n = [r_1^n,\\; n\\theta_1]$$
                      $$\\arg(kz) \\equiv \\arg(z) \\; [2\\pi] \\text{ (} k\\gt 0 \\text{)}, \\qquad \\arg(kz) \\equiv \\arg(z) + \\pi \\; [2\\pi] \\text{ (} k\\lt 0 \\text{)}$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📐 ب) الزاوية الموجهة وطبيعة المثلث عبر الخارج $W = \\frac{z_C - z_A}{z_B - z_A}$:</b>
                      لتكن $A(z_A)$ و$B(z_B)$ و$C(z_C)$ و$D(z_D)$ نقطاً متمايزة:<br/>
                      • <b>زاوية متجهة وحيدة:</b> $(\\widehat{\\vec{u}, \\overrightarrow{AB}}) \\equiv \\arg(z_B - z_A) \\; [2\\pi]$.<br/>
                      • <b>الزاوية الموجهة بين متجهتين ($A\\neq B$, $C\\neq D$):</b>
                      $$(\\widehat{\\overrightarrow{AB}, \\overrightarrow{CD}}) \\equiv \\arg\\left(\\frac{z_D - z_C}{z_B - z_A}\\right) [2\\pi], \\quad (\\widehat{\\overrightarrow{AB}, \\overrightarrow{AC}}) \\equiv \\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) [2\\pi]$$
                      • <b>ترجمة طبيعة المثلث $ABC$ من المعيار $|W|$ والعمدة $\\arg(W)$:</b><br/>
                      1) $\\arg(W) \\equiv 0 \\; [\\pi] \\iff W \\in \\mathbb{R}^* \\iff A, B, C$ مستقيمية.<br/>
                      2) $\\arg(W) \\equiv \\pm\\frac{\\pi}{2} \\; [2\\pi] \\iff W \\in i\\mathbb{R}^* \\iff (AB) \\perp (AC)$ (قائم في $A$).<br/>
                      3) $|W| = 1$ و $\\arg(W) \\equiv \\pm\\frac{\\pi}{2} \\; [2\\pi]$ ($W = \\pm i$) $\\iff$ قائم ومتساوي الساقين في $A$.<br/>
                      4) <b>$|W| = 1$ و $\\arg(W) \\equiv \\pm\\frac{\\pi}{3} \\; [2\\pi]$</b> ($W = \\left[1, \\pm\\frac{\\pi}{3}\\right]$) $\\iff$ <b>مثلث متساوي الأضلاع</b> ($AB = AC = BC$)!
                    </div>
                  </div>

                  <!-- SVG Diagram: Trigonometric Form & Oriented Vector Angle -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardTrigFormAndOrientedAngle">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📏 الشكل المثلثي $[r, \\theta]$، تمثيل $-z = [r, \\theta+\\pi]$، وقياس الزاوية الموجهة $(\\widehat{\\overrightarrow{AB}, \\overrightarrow{AC}})$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$z = [r, \\theta ] \\;\\mid\\; (AB, AC) = arg((zC-zA)/(zB-zA))$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM6Ax3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                          <marker id="vecM6Ax3Cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="vecM6Ax3Emer" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Trigonometric Form & Reflection -z -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="43" y="18.4" width="258.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:10.08px;font-weight:700;" data-svg-math="\\text{Forme Trigonometrique} z = [r, t]"></div></foreignObject>
                        <line x1="26" y1="42" x2="318" y2="42" stroke="#334155" stroke-width="1"/>

                        <line x1="30" y1="152" x2="312" y2="152" stroke="#475569" stroke-width="1.4" marker-end="url(#arrM6Ax3)"/>
                        <line x1="116" y1="222" x2="116" y2="54" stroke="#475569" stroke-width="1.4" marker-end="url(#arrM6Ax3)"/>
                        <foreignObject x="260" y="153.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:9.6px;font-weight:700;" data-svg-math="u"></div></foreignObject>
                        <foreignObject x="56" y="45.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:9.6px;font-weight:700;" data-svg-math="v"></div></foreignObject>
                        <foreignObject x="54" y="153.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:9.12px;font-weight:700;" data-svg-math="O"></div></foreignObject>

                        <!-- Vector OM to (244, 82) -->
                        <line x1="116" y1="152" x2="244" y2="82" stroke="#22d3ee" stroke-width="2.4" marker-end="url(#vecM6Ax3Cyan)"/>
                        <line x1="244" y1="82" x2="244" y2="152" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,3"/>
                        <line x1="116" y1="82" x2="244" y2="82" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,3"/>
                        <path d="M 150 152 A 34 34 0 0 0 145.6 135.7" fill="none" stroke="#fbbf24" stroke-width="2"/>
                        <foreignObject x="158" y="127.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="t"></div></foreignObject>
                        <foreignObject x="116" y="95.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="r=|z|"></div></foreignObject>
                        <text x="252" y="84" fill="#67e8f9" font-size="9.5" font-weight="bold" font-family="monospace">M([r, t])</text>
                        <foreignObject x="204" y="154.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.64px;" data-svg-math="r.\\cos (t)"></div></foreignObject>
                        <foreignObject x="31" y="74.4" width="75.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.64px;" data-svg-math="r.\\sin (t)"></div></foreignObject>

                        <!-- Opposite point -z at (52, 187) -->
                        <line x1="116" y1="152" x2="52" y2="187" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="4,3"/>
                        <circle cx="52" cy="187" r="4" fill="#f43f5e"/>
                        <foreignObject x="40" y="193.8" width="129.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="-z = [r, t + \\pi ]"></div></foreignObject>

                        <!-- Right Panel: Oriented Angle & Triangles -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <foreignObject x="407.5" y="18.4" width="201.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:10.08px;font-weight:700;" data-svg-math="\\text{Angles Orientes} (AB, AC)"></div></foreignObject>
                        <line x1="362" y1="42" x2="654" y2="42" stroke="#334155" stroke-width="1"/>

                        <!-- Vertex A(398, 150) -> B(560, 150) & C(502, 74) -->
                        <line x1="398" y1="150" x2="560" y2="150" stroke="#22d3ee" stroke-width="2.2" marker-end="url(#vecM6Ax3Cyan)"/>
                        <line x1="398" y1="150" x2="502" y2="74" stroke="#34d399" stroke-width="2.2" marker-end="url(#vecM6Ax3Emer)"/>
                        <path d="M 440 150 A 42 42 0 0 0 431.7 125.2" fill="none" stroke="#fbbf24" stroke-width="2.2"/>
                        <circle cx="398" cy="150" r="4" fill="#cbd5e1"/>

                        <foreignObject x="334" y="153.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="A(zA)"></div></foreignObject>
                        <foreignObject x="526" y="153.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="B(zB)"></div></foreignObject>
                        <foreignObject x="506" y="55.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="C(zC)"></div></foreignObject>
                        <foreignObject x="448" y="119.8" width="155.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="arg((zC-zA)/(zB-zA))"></div></foreignObject>

                        <!-- Triangle summary rules -->
                        <line x1="362" y1="180" x2="654" y2="180" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="389.5" y="186.8" width="237.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="[1, +-\\pi /2] \\implies Rec. \\text{Isocele en} A"></div></foreignObject>
                        <foreignObject x="396" y="205.8" width="224.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="[1, +-\\pi /3] \\implies \\text{Equilateral} ABC"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ المعيار السالب وتبديل sin و cos والترتيب</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «ترك معيار سالب داخل الشكل المثلثي: $[-2, \\frac{\\pi}{3}]$ أو $2\\cos\\frac{\\theta}{2}$ عندما $\\theta\\in]\\pi,2\\pi[$!»</b>
                      في الشكل المثلثي $[r,\\theta]$ يجب وجوباً أن يكون <b>$r \\gt 0$</b>! إذا ظهر معامل سالب $-r$ ($r \\gt 0$) فيجب إدخال إشارة السالب داخل الزاوية بإضافة $\\pi$: <b>$[-r, \\theta]$ ممنوع؛ الصحيح $[r, \\theta + \\pi]$</b>!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «كتابة $\\sin\\theta + i\\cos\\theta$ كشكل مثلثي مباشر!»</b>
                      الشكل المثلثي يشترط <b>$\\cos\\alpha + i\\sin\\alpha$</b> (الجيب التمام حقيقياً والجيب تخيلياً)! استعمل دائماً تحولات $\\frac{\\pi}{2}$:<br/>
                      $\\sin\\theta + i\\cos\\theta = \\cos\\left(\\frac{\\pi}{2} - \\theta\\right) + i\\sin\\left(\\frac{\\pi}{2} - \\theta\\right)$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «نسيان إشارة العمدة في الصيغة $\\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right)$!»</b>
                      تذكّر قاعدة البسط والمقام: <b>المقام هو المتجهة الأولى والبسط هو المتجهة الثانية</b>! أي $(\\widehat{\\overrightarrow{AB}, \\overrightarrow{AC}}) \\equiv \\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) \\; [2\\pi]$؛ وعكس الكسر يعكس إشارة الزاوية ($-\\theta$)!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «الاختلاف في الشرط الكافي لـ $z^n \\in \\mathbb{R}$ مقابل $z^n \\in i\\mathbb{R}$!»</b>
                      إذا كان $z = [r, \\theta]$ فإن $z^n = [r^n, n\\theta]$:<br/>
                      • $z^n \\in \\mathbb{R} \\iff n\\theta \\equiv 0 \\; [\\pi]$ (تشمل الحالتين $0$ و$\\pi$!)؛<br/>
                      • $z^n \\in \\mathbb{R}_+ \\iff n\\theta \\equiv 0 \\; [2\\pi]$؛<br/>
                      • $z^n \\in i\\mathbb{R} \\iff n\\theta \\equiv \\frac{\\pi}{2} \\; [\\pi]$.
                    </div>
                  </div>
                </div>

                <!-- 3. Worked National-Grade Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">2. تطبيقان نموذجيان محرران بسلم التنقيط (معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400 font-mono">المنهجية الكاملة 20/20</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800 mb-5">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): الشكل المثلثي للخارج، استنتاج $\\cos\\frac{\\pi}{12}$ و$\\sin\\frac{\\pi}{12}$، وقوى $Z^n \\in \\mathbb{R}$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر العددين العقديين $z_1 = 1 + i\\sqrt{3}$ و$z_2 = 1 + i$، ونضع $Z = \\frac{z_1}{z_2}$.<br/>
                      <b>1.</b> اكتب $z_1$ و$z_2$ ثم $Z$ على الشكل المثلثي. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> اكتب $Z$ على الشكل الجبري، ثم استنتج القيمتين المضبوطتين لـ $\\cos\\left(\\frac{\\pi}{12}\\right)$ و$\\sin\\left(\\frac{\\pi}{12}\\right)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> حدّد أصغر عدد صحيح طبيعي غير منعدم $n \\in \\mathbb{N}^*$ بحيث يكون $Z^n$ عدداً حقيقياً، ثم احسب قيمة $Z^{12}$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الأشكال المثلثية (0.75 ن):</b><br/>
                      • $|z_1| = \\sqrt{1 + 3} = 2 \\implies z_1 = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = \\left[2,\\; \\frac{\\pi}{3}\\right]$.<br/>
                      • $|z_2| = \\sqrt{1 + 1} = \\sqrt{2} \\implies z_2 = \\sqrt{2}\\left(\\frac{\\sqrt{2}}{2} + i\\frac{\\sqrt{2}}{2}\\right) = \\left[\\sqrt{2},\\; \\frac{\\pi}{4}\\right]$.<br/>
                      • ومنه $Z = \\frac{z_1}{z_2} = \\left[\\frac{2}{\\sqrt{2}},\\; \\frac{\\pi}{3} - \\frac{\\pi}{4}\\right] = \\left[\\sqrt{2},\\; \\frac{\\pi}{12}\\right]$.</p>
                      <p><b>2. الشكل الجبري واستنتاج $\\cos\\frac{\\pi}{12}$ و$\\sin\\frac{\\pi}{12}$ (0.75 ن):</b><br/>
                      • $Z = \\frac{(1 + i\\sqrt{3})(1 - i)}{1^2 + 1^2} = \\frac{1 - i + i\\sqrt{3} + \\sqrt{3}}{2} = \\frac{\\sqrt{3} + 1}{2} + i\\frac{\\sqrt{3} - 1}{2}$.<br/>
                      • بمطابقة الشكل الجبري والشكل المثلثي $Z = \\sqrt{2}\\cos\\frac{\\pi}{12} + i\\sqrt{2}\\sin\\frac{\\pi}{12}$:<br/>
                      $$\\cos\\left(\\frac{\\pi}{12}\\right) = \\frac{\\sqrt{3} + 1}{2\\sqrt{2}} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}, \\qquad \\sin\\left(\\frac{\\pi}{12}\\right) = \\frac{\\sqrt{3} - 1}{2\\sqrt{2}} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}$$
                      </p>
                      <p><b>3. شرط $Z^n \\in \\mathbb{R}$ وقيمة $Z^{12}$ (0.50 ن):</b><br/>
                      • $Z^n = \\left[(\\sqrt{2})^n,\\; \\frac{n\\pi}{12}\\right] \\in \\mathbb{R} \\iff \\frac{n\\pi}{12} \\equiv 0 \\; [\\pi] \\iff \\frac{n}{12} \\in \\mathbb{Z}$؛ إذن أصغر قيمة $n \\in \\mathbb{N}^*$ هي <b>$n = 12$</b>.<br/>
                      • قيمة $Z^{12}$: $Z^{12} = (\\sqrt{2})^{12}(\\cos\\pi + i\\sin\\pi) = 2^6 \\times (-1) = -64 \\in \\mathbb{R}^-$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: إثبات مثلث متساوي الأضلاع عبر العمدة، وفخ إشارة المعيار في $1 + \\cos\\theta + i\\sin\\theta$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> نعتبر النقط $A(a = 1 + i)$ و$B(b = 3 + i)$ و$C(c = 2 + i(1 + \\sqrt{3}))$. حدّد الشكل المثلثي للعدد $W = \\frac{c - a}{b - a}$ ثم استنتج طبيعة المثلث $ABC$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> ليكن $\\theta \\in ]0, 2\\pi[ \\setminus \\{\\pi\\}$. حدّد حسب مجال $\\theta$ الشكل المثلثي للعدد العقدي: $w = 1 + \\cos\\theta + i\\sin\\theta$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. طبيعة المثلث $ABC$ عبر الشكل المثلثي (0.75 ن):</b><br/>
                      • $b - a = 2$ و$c - a = 1 + i\\sqrt{3} \\implies W = \\frac{1 + i\\sqrt{3}}{2} = \\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = \\left[1,\\; \\frac{\\pi}{3}\\right]$.<br/>
                      • ومنه $\\frac{AC}{AB} = |W| = 1$ (أي $AC = AB = 2$) و$(\\widehat{\\overrightarrow{AB}, \\overrightarrow{AC}}) \\equiv \\frac{\\pi}{3} \\; [2\\pi]$.<br/>
                      • إذن المثلث $ABC$ <b>متساوي الأضلاع</b> (وموجه توجيهاً مباشراً).</p>
                      <p><b>2. تعميل نصف الزاوية ومناقشة الإشارة (0.75 ن):</b><br/>
                      باستعمال $1 + \\cos\\theta = 2\\cos^2\\frac{\\theta}{2}$ و$\\sin\\theta = 2\\sin\\frac{\\theta}{2}\\cos\\frac{\\theta}{2}$:<br/>
                      $$w = 2\\cos\\left(\\frac{\\theta}{2}\\right)\\left(\\cos\\frac{\\theta}{2} + i\\sin\\frac{\\theta}{2}\\right)$$
                      • إذا كان <b>$\\theta \\in ]0, \\pi[$</b> فإن $\\frac{\\theta}{2} \\in ]0, \\frac{\\pi}{2}[$ أي $\\cos\\frac{\\theta}{2} \\gt 0$، ومنه الشكل المثلثي: <b>$\\left[2\\cos\\frac{\\theta}{2},\\; \\frac{\\theta}{2}\\right]$</b>.<br/>
                      • إذا كان <b>$\\theta \\in ]\\pi, 2\\pi[$</b> فإن $\\frac{\\theta}{2} \\in ]\\frac{\\pi}{2}, \\pi[$ أي <b>$\\cos\\frac{\\theta}{2} \\lt 0$</b>! نغيّر الإشارة بإضافة $\\pi$:<br/>
                      $$w = \\left(-2\\cos\\frac{\\theta}{2}\\right)\\left(\\cos\\left(\\frac{\\theta}{2} + \\pi\\right) + i\\sin\\left(\\frac{\\theta}{2} + \\pi\\right)\\right) = \\left[-2\\cos\\frac{\\theta}{2},\\; \\frac{\\theta}{2} + \\pi\\right]$$</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">قوى عدد مثلثي $w^6$ ومجموعة النقط عبر عمدة موجهة</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    1) حدّد الشكل المثلثي للعدد $w = -\\sqrt{2} + i\\sqrt{6}$ ثم احسب $w^6$.<br/>
                    2) لتكن النقطتان $A(1)$ و$B(i)$. حدّد مجموعة النقط $M(z)$ ($z \\neq 1, z \\neq i$) بحيث: $\\arg\\left(\\frac{z - i}{z - 1}\\right) \\equiv \\frac{\\pi}{2} \\; [2\\pi]$ (مقارناً مع الحالة $[\\pi]$!).
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p><b>1. الشكل المثلثي لـ $w$ وقوته السادسة:</b><br/>
                      $|w| = \\sqrt{2 + 6} = \\sqrt{8} = 2\\sqrt{2}$، ومنه $w = 2\\sqrt{2}\\left(-\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = \\left[2\\sqrt{2},\\; \\frac{2\\pi}{3}\\right]$.<br/>
                      إذن $w^6 = \\left[(2\\sqrt{2})^6,\\; 6 \\times \\frac{2\\pi}{3}\\right] = \\left[(\\sqrt{8})^6,\\; 4\\pi\\right] = 8^3(\\cos 0 + i\\sin 0) = 512$.</p>
                      <p><b>2. مجموعة النقط الموجهة:</b><br/>
                      $\\arg\\left(\\frac{z - i}{z - 1}\\right) = \\arg\\left(\\frac{z_M - z_B}{z_M - z_A}\\right) \\equiv (\\widehat{\\overrightarrow{AM}, \\overrightarrow{BM}}) \\; [2\\pi]$.<br/>
                      • الشرط $(\\widehat{\\overrightarrow{AM}, \\overrightarrow{BM}}) \\equiv \\frac{\\pi}{2} \\; [2\\pi]$ يعني أن المثلث $AMB$ قائم الزاوية في $M$ وموجّه مباشرة (مثل $O(0)$ حيث $\\frac{-i}{-1} = i$)؛ إذن المجموعة هي <b>نصف الدائرة التي قطرها $[AB]$ المفتوح (محروماً من $A$ و$B$) والمار من الأصل $O$</b>!<br/>
                      • أما لو كان الشرط بترديد $[\\pi]$ لأعطى الدائرة كاملةً باستثناء $A$ و$B$.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
