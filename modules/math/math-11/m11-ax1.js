window.EulerAcademy.registerAxis('math-11', 'm11-ax1', `

              <div class="space-y-6">
                <!-- 1. Dot Product in Space, Plane Equation & Point-to-Plane Distance -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الجداء السلمي في الفضاء، المعادلة الديكارتية لمستوى، ومسافة نقطة عن مستوى $d(\\Omega, (P))$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 111 إلى 115</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) التعبير التحليلي للجداء السلمي والمسافة والزاوية:</b>
                      • في معلم متعامد ممنظم $(O, \\vec{i}, \\vec{j}, \\vec{k})$، ليكن $\\vec{u}(x, y, z)$ و $\\vec{v}(x', y', z')$:<br/>
                      $$\\vec{u}\\cdot\\vec{v} = xx' + yy' + zz' \\qquad ; \\qquad \\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}$$
                      • <b>المسافة بين نقطتين $A$ و $B$:</b> $AB = \\sqrt{(x_B-x_A)^2 + (y_B-y_A)^2 + (z_B-z_A)^2}$.<br/>
                      • <b>التعامد وجيب تمام الزاوية:</b> $\\vec{u}\\perp\\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0$؛ وإذا كانا غير منعدمين:<br/>
                      $$\\cos(\\vec{u}, \\vec{v}) = \\frac{\\vec{u}\\cdot\\vec{v}}{\\|\\vec{u}\\|\\|\\vec{v}\\|}$$
                      • <b>المجموعة $\\{M \\in \\mathcal{E} / \\vec{u}\\cdot\\overrightarrow{AM} = k\\}$ ($\\vec{u} \\neq \\vec{0}$):</b> هي <b>مستوى</b> متجهته المنظمية $\\vec{u}$!
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📐 ب) معادلة المستوى، التوازي والتعامد، والمسافة $d(\\Omega, (P))$:</b>
                      • <b>المستوى المار من $A$ ومنظميته $\\vec{n}(a,b,c) \\neq \\vec{0}$:</b> يكتب $\\vec{n}\\cdot\\overrightarrow{AM} = 0$ أي:<br/>
                      $$(P): ax + by + cz + d = 0$$
                      • <b>دراسة التوازي والتعامد عبر المتجهات المنظمية $\\vec{n}, \\vec{n}'$ والموجهة $\\vec{u}$:</b><br/>
                      1) مستويان متوازيان $(P)\\parallel(P') \\iff \\vec{n}$ و $\\vec{n}'$ مستقيميتان ($\\vec{n} = k\\vec{n}'$).<br/>
                      2) مستويان متعامدان $(P)\\perp(P') \\iff \\vec{n}\\cdot\\vec{n}' = 0$.<br/>
                      3) مستقيم عمودي على مستوى $(D(A,\\vec{u}))\\perp(P) \\iff \\vec{u}$ و $\\vec{n}$ مستقيميتان (متجهته الموجهة هي $\\vec{n}$!).<br/>
                      4) مستقيم يوازي مستوى $(D(A,\\vec{u}))\\parallel(P) \\iff \\vec{u}\\cdot\\vec{n} = 0$.<br/>
                      • <b>مسافة نقطة $\\Omega(x_0, y_0, z_0)$ عن مستوى $(P): ax+by+cz+d=0$:</b>
                      $$d(\\Omega, (P)) = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}$$
                      (لتعيين المسقط العمودي $H$ لـ $\\Omega$ على $(P)$، نعوّض التمثيل البارامتري للمستقيم المار من $\\Omega$ والموجه بـ $\\vec{n}$ داخل معادلة $(P)$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Plane Normal Vector, Orthogonal Projection H, Distance Point-Plane & Orthogonality Rules -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardDotProductPlaneAndDistance">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 التأويل الهندسي في الفضاء: المتجهة المنظمية $\\vec{n}$، المسقط العمودي $H$، والمسافة $d(\\Omega,(P))$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$n . AM = 0 \\;\\mid\\; H = (D) \\text{inter} (P) \\;\\mid\\; d = |ax0+by0+cz0+d| / \\|\\vec{n}\\|$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM11Ax1C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrM11Ax1G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Plane (P), Normal n, External point Omega & Projection H (x: 12..354) -->
                        <rect x="12" y="12" width="342" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="26" y="17.8" width="314.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Plan} (P): ax+by+cz+d=0 \\&amp; \\text{Distance} d(\\Omega ,P)"></div></foreignObject>

                        <!-- Oblique Parallelogram representing Plane (P) -->
                        <polygon points="44,195 106,132 328,132 266,195" fill="rgba(34,211,238,0.10)" stroke="#38bdf8" stroke-width="1.5"/>
                        <text x="64" y="187" fill="#38bdf8" font-size="9" font-weight="bold" font-family="monospace">(P)</text>

                        <!-- Point A on (P) and Normal vector n at A -->
                        <circle cx="136" cy="166" r="3.5" fill="#fbbf24"/>
                        <foreignObject x="125" y="166.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                        <line x1="136" y1="166" x2="136" y2="106" stroke="#22d3ee" stroke-width="2.2" marker-end="url(#arrM11Ax1C)"/>
                        <foreignObject x="115" y="90.4" width="75.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="n(a,b,c)"></div></foreignObject>
                        <!-- Right angle box at A -->
                        <polyline points="136,156 146,156 146,166" fill="none" stroke="#94a3b8" stroke-width="1.2"/>
                        <!-- Vector AM inside plane -->
                        <line x1="136" y1="166" x2="196" y2="166" stroke="#34d399" stroke-width="1.8" marker-end="url(#arrM11Ax1G)"/>
                        <circle cx="198" cy="166" r="3.2" fill="#34d399"/>
                        <foreignObject x="204" y="159.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="M"></div></foreignObject>

                        <!-- Point Omega outside (P) and Orthogonal Projection H on (P) -->
                        <circle cx="256" cy="64" r="4.2" fill="#f43f5e" stroke="#ffffff" stroke-width="1.1"/>
                        <foreignObject x="266" y="53.8" width="123.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="\\Omega (x_{0},y_{0},z_{0})"></div></foreignObject>

                        <line x1="256" y1="68" x2="256" y2="160" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4,3"/>
                        <circle cx="256" cy="160" r="3.8" fill="#fbbf24" stroke="#ffffff" stroke-width="1"/>
                        <foreignObject x="264" y="152.4" width="93.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="H (\\text{Projete})"></div></foreignObject>
                        <!-- Right angle box at H -->
                        <polyline points="246,160 246,150 256,150" fill="none" stroke="#fde68a" stroke-width="1.2"/>

                        <foreignObject x="144" y="103.1" width="82.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="d = \\text{OmegaH}"></div></foreignObject>
                        <foreignObject x="48.5" y="207.8" width="269.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.49px;" data-svg-math="(D) \\text{perp} (P) \\text{passant par} \\Omega \\implies u(D) = n(P)"></div></foreignObject>

                        <!-- Right Panel: Analytical Criteria Summary Box (x: 368..668) -->
                        <rect x="368" y="12" width="300" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="406" y="17.8" width="224.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Reflexes Analytiques} (2BAC PC)"></div></foreignObject>

                        <rect x="382" y="42" width="272" height="40" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <foreignObject x="414" y="46.1" width="208.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.87px;font-weight:700;" data-svg-math="1. \\text{Plan orthogonal} / \\text{parallele} :"></div></foreignObject>
                        <foreignObject x="376.5" y="60.5" width="283.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.3px;" data-svg-math="(P) \\perp (P') \\iff \\vec{n}\\cdot\\vec{n}'=0 \\;\\mid\\; (P)//(P') \\iff \\vec{n} = k\\cdot\\vec{n}'"></div></foreignObject>

                        <rect x="382" y="90" width="272" height="40" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <foreignObject x="427.5" y="94.1" width="181.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.87px;font-weight:700;" data-svg-math="2. \\text{Droite} (D) \\text{et Plan} (P) :"></div></foreignObject>
                        <foreignObject x="381.5" y="110.5" width="273.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.3px;" data-svg-math="(D) \\text{perp} (P) \\iff u = k \\cdot n \\;\\mid\\; (D)//(P) \\iff u.n = 0"></div></foreignObject>

                        <rect x="382" y="138" width="272" height="40" rx="7" fill="#0f172a" stroke="#f59e0b" stroke-width="0.9"/>
                        <foreignObject x="436" y="142.1" width="164.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="3. \\text{Distance point}-plan :"></div></foreignObject>
                        <foreignObject x="381.5" y="155.8" width="273.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:6.84px;" data-svg-math="d(\\Omega ,(P)) = |ax0+by0+cz0+d| / \\sqrt{a2+b2+c2}"></div></foreignObject>

                        <rect x="382" y="186" width="272" height="36" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <text x="518" y="201" fill="#fda4af" font-size="8.0" font-weight="bold" font-family="monospace" text-anchor="middle">4. Projete orthogonal H :</text>
                        <foreignObject x="379" y="204.5" width="278.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.01px;" data-svg-math="\\text{Param}(D) \\text{dans} (P) \\implies t \\text{unique} \\implies H(x(t),y(t),z(t))"></div></foreignObject>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: المتغير الغائب في $\\vec{n}$ ونسيان القيمة المطلقة</b>
                      في المعادلة $2x - z + 3 = 0$ المتجهة المنظمية هي $\\vec{n}(2, \\mathbf{0}, -1)$ وليس $(2, -1, 3)$! وفي صيغة $d(\\Omega, (P))$ لا تسقط أبداً القيمة المطلقة $|ax_0+by_0+cz_0+d|$ وإلا حصلت على مسافة سالبة أو ضيّعت حلاً ثانياً!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: قلب شرطي التعامد والتوازي بين مستقيم ومستوى</b>
                      بالنسبة لمستقيم $(D)$ موجه بـ $\\vec{u}$ ومستوى $(P)$ منظميته $\\vec{n}$: <b>التعامد $(D)\\perp(P)$ يعني التوازي الخطي $\\vec{u} = k\\vec{n}$</b>؛ بينما <b>التوازي $(D)\\parallel(P)$ يعني التعامد السلمي $\\vec{u}\\cdot\\vec{n} = 0$</b> (عكس حالة مستويين!).
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: قراءة نقطة من $(P)$ بشكل خاطئ أو إدخال $d$ في $\\vec{n}$</b>
                      الثابت $d$ يحدد موضع المستوى ولا يدخل في $\\|\\vec{n}\\| = \\sqrt{a^2+b^2+c^2}$! وللتحقق من أن نقطتين $A, B \\in (P)$ نتحقق بتعويض إحداثياتهما في معادلة $(P)$ للحصول على $0=0$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: إهمال توحيد التمثيل البارامتري عند تعيين المسقط العمودي $H$</b>
                      لإيجاد $H$ مسقط $\\Omega$ العمودي على $(P)$، نكتب تمثيل $(D(\\Omega, \\vec{n}))$ ونعوض في $(P)$ لإيجاد $t$ ثم نعوض $t$ في $(x, y, z)$. وتحقق دوماً أن $H \\in (P)$ وأن $\\|\\overrightarrow{\\Omega H}\\| = d(\\Omega, (P))$!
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): مسافة نقطة عن مستوى، التمثيل البارامتري للعمودي، والمسقط العمودي $H$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في الفضاء المنسوب إلى معلم متعامد ممنظم $(O, \\vec{i}, \\vec{j}, \\vec{k})$، نعتبر النقطة $\\Omega(4, 2, 1)$ والمستوى $(P)$ ذا المعادلة الديكارتية: $2x - y + 2z + 1 = 0$.<br/>
                      <b>1.</b> احسب مسافة النقطة $\\Omega$ عن المستوى $(P)$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> أوجد تمثيلاً بارامترياً للمستقيم $(D)$ المار من $\\Omega$ والعمودي على المستوى $(P)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> استنتج إحداثيات النقطة $H$ المسقط العمودي للنقطة $\\Omega$ على $(P)$، وتحقق أن $\\Omega H = d(\\Omega, (P))$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب المسافة $d(\\Omega, (P))$ (0.50 ن):</b><br/>
                      المتجهة $\\vec{n}(2, -1, 2)$ منظمية على $(P)$ ومنظمها $\\|\\vec{n}\\| = \\sqrt{2^2 + (-1)^2 + 2^2} = \\sqrt{9} = 3$.<br/>
                      $$d(\\Omega, (P)) = \\frac{|2(4) - 2 + 2(1) + 1|}{3} = \\frac{|8 - 2 + 2 + 1|}{3} = \\frac{9}{3} = \\mathbf{3}$$</p>
                      <p><b>2. التمثيل البارامتري للمستقيم $(D)$ (0.75 ن):</b><br/>
                      بما أن $(D)\\perp(P)$، فإن المتجهة المنظمية $\\vec{n}(2, -1, 2)$ هي <b>متجهة موجهة</b> لـ $(D)$، وبما أنه يمر من $\\Omega(4, 2, 1)$ فتمثيله البارامتري هو:<br/>
                      $$(D): \\begin{cases} x = 4 + 2t \\\\ y = 2 - t \\\\ z = 1 + 2t \\end{cases} \\quad (t \\in \\mathbb{R})$$</p>
                      <p><b>3. إحداثيات المسقط العمودي $H$ (0.75 ن):</b><br/>
                      النقطة $H$ هي نقطة تقاطع $(D)$ و $(P)$، نعوّض $(x, y, z)$ في معادلة $(P)$:<br/>
                      $$2(4 + 2t) - (2 - t) + 2(1 + 2t) + 1 = 0 \\iff 9t + 9 = 0 \\iff \\mathbf{t = -1}$$
                      نعوض $t=-1$ في التمثيل البارامتري فنجد: <b>$H(2, 3, -1)$</b>.<br/>
                      <i>تحقق:</i> $\\Omega H = \\sqrt{(2-4)^2 + (3-2)^2 + (-1-1)^2} = \\sqrt{4+1+4} = 3 = d(\\Omega, (P))$!</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): المجموعة $\\vec{u}\\cdot\\overrightarrow{AM} = k$، التوازي والتعامد بين مستويات، وزاوية متجهتين</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر النقط $A(1, -2, 3)$ و $B(2, 0, -1)$ و $C(4, 1, 1)$ والمستويين $(Q): 4x + 2y + 4z - 7 = 0$ و $(R): x + 2y - 2z + 5 = 0$.<br/>
                      <b>1.</b> حدّد طبيعة ومعادلة المجموعة $(\\mathcal{E})$ للنقط $M(x,y,z)$ التي تحقق $\\overrightarrow{BC}\\cdot\\overrightarrow{AM} = 6$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> ادرس الوضع النسبي للمستوى $(P): 2x + y + 2z - 6 = 0$ مع كل من $(Q)$ و $(R)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب $\\cos(\\overrightarrow{AB}, \\overrightarrow{BC})$ ثم استنتج طبيعة المثلث $ABC$ هل هو قائم الزاوية في $B$؟ <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المجموعة $(\\mathcal{E})$ (0.75 ن):</b><br/>
                      لدينا $\\overrightarrow{BC}(2, 1, 2) \\neq \\vec{0}$ و $\\overrightarrow{AM}(x-1, y+2, z-3)$؛ ومنه $(\\mathcal{E})$ <b>مستوى</b> متجهته المنظمية $\\overrightarrow{BC}$ ومعادلته:<br/>
                      $$2(x-1) + 1(y+2) + 2(z-3) = 6 \\iff \\mathbf{2x + y + 2z - 12 = 0}$$</p>
                      <p><b>2. الوضع النسبي مع $(Q)$ و $(R)$ (0.75 ن):</b><br/>
                      • $(P)$ منظميته $\\vec{n}_P(2, 1, 2)$ و $(Q)$ منظميته $\\vec{n}_Q(4, 2, 4) = 2\\vec{n}_P$، إذن $(P)\\parallel(Q)$؛ وبما أن $2(4x+2y+4z-7) = 0$ لا تطابق $2(2x+y+2z-6)=0$ ($-7 \\neq -12$) فهما <b>متوازيان قطعاً</b>.<br/>
                      • بالنسبة لـ $(R)$ منظميته $\\vec{n}_R(1, 2, -2)$: $\\vec{n}_P\\cdot\\vec{n}_R = 2(1) + 1(2) + 2(-2) = 2+2-4 = 0 \\implies$ <b>$(P)\\perp(R)$</b>.</p>
                      <p><b>3. حساب $\\cos(\\overrightarrow{AB}, \\overrightarrow{BC})$ (0.50 ن):</b><br/>
                      $\\overrightarrow{AB}(1, 2, -4) \\implies \\|\\overrightarrow{AB}\\| = \\sqrt{1+4+16} = \\sqrt{21}$، و $\\|\\overrightarrow{BC}\\| = \\sqrt{4+1+4} = 3$.<br/>
                      $\\overrightarrow{AB}\\cdot\\overrightarrow{BC} = 1(2) + 2(1) - 4(2) = -4 \\neq 0 \\implies$ ليس قائماً في $B$، و $\\cos(\\overrightarrow{AB}, \\overrightarrow{BC}) = \\frac{-4}{3\\sqrt{21}}$.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">فخ القيمة المطلقة في تعيين الوسيط $m$ انطلاقاً من مسافة نقطة عن مستوى!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نعتبر النقطة $K(1, m, -1)$ والمستوى $(P): 2x + 2y - z - 7 = 0$ حيث $m \\in \\mathbb{R}$.<br/>
                    أوجد <b>جميع قيم</b> $m$ الممكنة بحيث تكون مسافة $K$ عن $(P)$ تساوي $d(K, (P)) = 2$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• المتجهة المنظمية على $(P)$ هي $\\vec{n}(2, 2, -1)$ ومنظمها $\\|\\vec{n}\\| = \\sqrt{2^2 + 2^2 + (-1)^2} = \\sqrt{9} = 3$.<br/>
                      • نطبّق صيغة المسافة <b>مع القيمة المطلقة</b>:<br/>
                      $$d(K, (P)) = \\frac{|2(1) + 2m - (-1) - 7|}{3} = \\frac{|2m - 4|}{3} = 2 \\iff |2m - 4| = 6$$
                      • لا تنسَ الحلين: إما $2m - 4 = 6 \\implies \\mathbf{m = 5}$، أو $2m - 4 = -6 \\implies \\mathbf{m = -1}$! (حلاّن يحققان الشرط: $S = \\{-1, 5\\}$).</p>
                    </div>
                  </details>
                </div>
              </div>

`);
