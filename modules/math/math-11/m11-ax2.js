window.EulerAcademy.registerAxis('math-11', 'm11-ax2', `

              <div class="space-y-6">
                <!-- 1. Sphere Equations, Parametric Sphere, Tangent Plane & Relative Positions (Numerical Examples) -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الفلكة $(S)$: المعادلة الديكارتية، التمثيل البارامتري، المستوى المماس، والأوضاع النسبية (أمثلة عددية)</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 116 إلى 120 و125ب</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🔮 أ) المعادلة الديكارتية، التمثيل البارامتري، والشكل القانوني:</b>
                      • <b>فلكة مركزها $\\Omega(x_0, y_0, z_0)$ وشعاعها $R \\gt 0$:</b><br/>
                      $$(S): (x-x_0)^2 + (y-y_0)^2 + (z-z_0)^2 = R^2$$
                      • <b>فلكة معرّفة بأحد أقطارها $[AB]$:</b> $M \\in (S) \\iff \\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$ (المركز $\\Omega$ منتصف $[AB]$، $R = \\frac{AB}{2}$).<br/>
                      • <b>التمثيل البارامتري للفلكة $(S(\\Omega, R))$:</b><br/>
                      $$\\begin{cases} x = x_0 + R\\sin\\varphi\\cos\\theta \\\\ y = y_0 + R\\sin\\varphi\\sin\\theta \\\\ z = z_0 + R\\cos\\varphi \\end{cases} \\quad (\\varphi, \\theta \\in \\mathbb{R})$$
                      • <b>دراسة $x^2+y^2+z^2+ax+by+cz+d=0$ (بإتمام المربع أو بحساب $\\Delta = a^2+b^2+c^2-4d$):</b><br/>
                      — $\\Delta \\gt 0$: فلكة مركزها $\\Omega\\left(-\\frac{a}{2}, -\\frac{b}{2}, -\\frac{c}{2}\\right)$ وشعاعها $R = \\frac{\\sqrt{\\Delta}}{2}$.<br/>
                      — $\\Delta = 0$: نقطة وحيدة $\\{\\Omega\\}$؛ و $\\Delta \\lt 0$: المجموعة الفارغة $\\emptyset$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🎯 ب) المستوى المماس والأوضاع النسبية لفلكة ومستوى/مستقيم:</b>
                      • <b>المستوى المماس لـ $(S)$ في نقطة $A \\in (S)$:</b> المتجهة $\\overrightarrow{\\Omega A}$ منظمية عليه، فمعادلته هي:<br/>
                      $$(T): \\overrightarrow{\\Omega A}\\cdot\\overrightarrow{AM} = 0$$
                      • <b>الوضع النسبي لفلكة $(S(\\Omega, R))$ ومستوى $(P)$</b> (نحسب $d = d(\\Omega, (P))$):<br/>
                      1) $d \\gt R \\implies (S)\\cap(P) = \\emptyset$.<br/>
                      2) $d = R \\implies (P)$ <b>مماس</b> لـ $(S)$ في نقطة وحيدة $H$ (المسقط العمودي لـ $\\Omega$ على $(P)$).<br/>
                      3) $d \\lt R \\implies (S)\\cap(P)$ <b>دائرة $(\\mathcal{C})$</b> مركزها $H$ (المسقط العمودي لـ $\\Omega$ على $(P)$) وشعاعها:<br/>
                      $$r = \\sqrt{R^2 - d^2}$$
                      • <b>الوضع النسبي لفلكة $(S)$ ومستقيم $(D)$ (في أمثلة عددية فقط):</b> نعوّض التمثيل البارامتري لـ $(D)$ في معادلة $(S)$ فنحصل على معادلة $At^2+Bt+C=0$، ومميزها $\\delta = B^2-4AC$ يحدد: $\\delta \\lt 0 \\implies \\emptyset$، $\\delta = 0 \\implies$ تماس في نقطة، $\\delta \\gt 0 \\implies$ تقاطع في نقطتين $M(t_1), M(t_2)$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Sphere Intersected by Plane (r^2 = R^2 - d^2), Tangent Plane (T) & Sphere-Line Cases -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardSpherePlaneLinePositions">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 الأوضاع الهندسية للفلكة $(S(\\Omega,R))$: التقاطع مع مستوى ($r=\\sqrt{R^2-d^2}$)، المستوى المماس $(T)$، والمستقيم</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$d \\lt R \\implies r=\\sqrt{R^{2}-d^{2}} \\;\\mid\\; \\text{Tangent} : \\overrightarrow{\\Omega A} \\cdot \\overrightarrow{AM} = 0$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <radialGradient id="sphGradM11" cx="38%" cy="35%" r="65%">
                            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.26"/>
                            <stop offset="100%" stop-color="#0f172a" stop-opacity="0.12"/>
                          </radialGradient>
                        </defs>

                        <!-- Left Panel: Sphere + Cutting Plane Circle + Right Triangle (d, r, R) + Tangent Plane (x: 12..366) -->
                        <rect x="12" y="12" width="354" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="42" y="17.8" width="294.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Intersection } (S)\\text{ et }(P) + \\text{Tangente en } A"></div></foreignObject>

                        <!-- Sphere (center 172, 134, radius 74) -->
                        <circle cx="172" cy="134" r="74" fill="url(#sphGradM11)" stroke="#38bdf8" stroke-width="1.8"/>
                        <!-- Equator subtle dashed -->
                        <ellipse cx="172" cy="134" rx="74" ry="18" fill="none" stroke="#334155" stroke-width="1" stroke-dasharray="3,3"/>

                        <!-- Cutting Plane (P) intersecting at y = 94 -->
                        <polygon points="62,102 106,82 284,82 240,102" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1.2"/>
                        <text x="274" y="96" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace">(P)</text>
                        <!-- Intersection Circle (C) center H=(172, 92) with radius rx=60, ry=13 -->
                        <ellipse cx="172" cy="92" rx="60" ry="13" fill="rgba(34,211,238,0.18)" stroke="#34d399" stroke-width="2"/>

                        <!-- Right Triangle Omega - H - M (M at right edge of circle: 232, 92) -->
                        <circle cx="172" cy="134" r="3.6" fill="#f43f5e" stroke="#ffffff" stroke-width="1"/>
                        <foreignObject x="152" y="133.4" width="57.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="\\Omega"></div></foreignObject>
                        <circle cx="172" cy="92" r="3.2" fill="#fbbf24"/>
                        <foreignObject x="160" y="79.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="H"></div></foreignObject>
                        <circle cx="232" cy="92" r="3.2" fill="#34d399"/>

                        <line x1="172" y1="134" x2="172" y2="92" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="3,2"/>
                        <line x1="172" y1="92" x2="232" y2="92" stroke="#34d399" stroke-width="1.8"/>
                        <line x1="172" y1="134" x2="232" y2="92" stroke="#f43f5e" stroke-width="1.8"/>

                        <polyline points="172,101 181,101 181,92" fill="none" stroke="#fde68a" stroke-width="1.2"/>
                        <foreignObject x="176" y="107.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="d"></div></foreignObject>
                        <foreignObject x="200" y="77.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="r"></div></foreignObject>
                        <foreignObject x="207" y="110.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="R"></div></foreignObject>

                        <!-- Tangent point A at bottom (172, 208) and Tangent Plane (T) -->
                        <circle cx="172" cy="208" r="3.4" fill="#a855f7" stroke="#ffffff" stroke-width="1"/>
                        <line x1="172" y1="134" x2="172" y2="208" stroke="#c084fc" stroke-width="1.4" stroke-dasharray="3,2"/>
                        <line x1="94" y1="208" x2="250" y2="208" stroke="#c084fc" stroke-width="2"/>
                        <foreignObject x="256" y="200.1" width="76.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e9d5ff;font-size:8.16px;font-weight:700;" data-svg-math="(T)\\;\\text{en}\\;A"></div></foreignObject>
                        <foreignObject x="150" y="210.5" width="186.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.49px;" data-svg-math="A \\in (S): \\overrightarrow{\\Omega A} \\cdot \\overrightarrow{AM} = 0"></div></foreignObject>

                        <!-- Right Panel: Case Decision Grid (x: 378..668) -->
                        <rect x="378" y="12" width="290" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="523" y="30" fill="#6ee7b7" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Positions Relatives (Ex. Numeriques)</text>

                        <!-- Sphere vs Plane -->
                        <rect x="392" y="42" width="262" height="86" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <foreignObject x="395" y="46.1" width="256.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.97px;font-weight:700;" data-svg-math="\\text{Sphère } (S)\\text{ et Plan } (P) : \\text{comparer } d\\text{ et } R"></div></foreignObject>
                        <foreignObject x="404" y="64.8" width="225.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:7.49px;font-weight:700;" data-svg-math="d \\gt R \\implies \\text{Vide } (\\text{aucune intersection})"></div></foreignObject>
                        <foreignObject x="404" y="82.8" width="236.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.49px;font-weight:700;" data-svg-math="d = R \\implies \\text{Tangent en } H\\;(\\text{projet\\'{e} de }\\Omega)"></div></foreignObject>
                        <foreignObject x="404" y="98.1" width="228.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.02px;font-weight:700;" data-svg-math="d \\lt R \\implies \\text{Cercle } (H, r=\\sqrt{R^{2}-d^{2}})"></div></foreignObject>

                        <!-- Sphere vs Line -->
                        <rect x="392" y="138" width="262" height="83" rx="7" fill="#0f172a" stroke="#f59e0b" stroke-width="0.9"/>
                        <foreignObject x="401" y="142.1" width="244.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.97px;font-weight:700;" data-svg-math="\\text{Sphère } (S)\\text{ et Droite } (D) : At^{2}+Bt+C=0"></div></foreignObject>
                        <foreignObject x="404" y="160.8" width="214.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:7.49px;font-weight:700;" data-svg-math="\\delta \\lt 0 \\implies \\text{Vide } ((D)\\;\\text{ext\\'{e}rieure})"></div></foreignObject>
                        <foreignObject x="404" y="178.8" width="198.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.49px;font-weight:700;" data-svg-math="\\delta = 0 \\implies 1\\text{ point } (\\text{Tangente})"></div></foreignObject>
                        <foreignObject x="404" y="196.8" width="214.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.49px;font-weight:700;" data-svg-math="\\delta \\gt 0 \\implies 2\\text{ points } M(t_{1}), M(t_{2})"></div></foreignObject>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: معامل $x^2+y^2+z^2$ أو إشارة المركز $\\Omega$</b>
                      لا تستعمل صيغة $\\Omega\\left(-\\frac{a}{2}, -\\frac{b}{2}, -\\frac{c}{2}\\right)$ و $\\Delta = a^2+b^2+c^2-4d$ إلا إذا كان معامل $x^2, y^2, z^2$ يساوي <b>$1$</b>! وإذا أُعطيت $2x^2+2y^2+2z^2+\\dots=0$ اقسم أولاً المعادلة كلها على $2$، ولا تنسَ فحص علامة $\\Delta \\gt 0$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: شعاع دائرة التقاطع $r = \\sqrt{R^2 - d^2}$ وليس $R - d$</b>
                      عندما $d \\lt R$، شعاع الدائرة $(\\mathcal{C}) = (S)\\cap(P)$ يُحسب بمبرهنة فيتاغورس: <b>$r = \\sqrt{R^2 - d^2}$</b> وليس $R - d$؛ ومركزها هو $H$ (المسقط العمودي لـ $\\Omega$ على $(P)$)، وليس $\\Omega$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: معادلة المستوى المماس $\\overrightarrow{\\Omega A}\\cdot\\overrightarrow{AM} = 0$</b>
                      يخلط التلاميذ فيكتبون $\\overrightarrow{\\Omega A}\\cdot\\overrightarrow{\\Omega M} = 0$ (وهذا يعطي مستوى يمر بالمركز $\\Omega$ بدل $A$!). الصحيح أن المستوى المماس يمر بالنقطة $A \\in (S)$ لذا نستعمل $\\overrightarrow{AM}$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: تقاطع مستقيم وفلكة وإهمال التوجيه في أمثلة عددية</b>
                      بعد حل $At^2+Bt+C=0$، لا تتوقف عند قيمتَي $t_1, t_2$ بل عوّضهما في التمثيل البارامتري للمستقيم $(D)$ للحصول على الإحداثيات $(x, y, z)$ لنقطتَي التقاطع؛ مع الالتزام بـ<b>الأمثلة العددية</b> دون الحالة الوسيطية العامة كما ينص المقرر الرسمي.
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): عناصر الفلكة، تقاطعها مع مستوى $(d \\lt R)$، والمستوى المماس في نقطة</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر الفلكة $(S)$ ذات المعادلة: $x^2 + y^2 + z^2 - 4x + 2y - 4z - 16 = 0$ والمستوى $(P): 2x - y + 2z = 0$.<br/>
                      <b>1.</b> حدّد مركز الفلكة $\\Omega$ وشعاعها $R$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب $d(\\Omega, (P))$ ثم بيّن أن $(P)$ يقطع $(S)$ وفق دائرة $(\\mathcal{C})$ يطلب تحديد شعاعها $r$ وإحداثيات مركزها $H$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> تحقق أن النقطة $A(2, 2, 6)$ تنتمي إلى $(S)$، ثم أوجد معادلة ديكارتية للمستوى $(T)$ المماس لـ $(S)$ في $A$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. مركز وشعاع $(S)$ (0.75 ن):</b><br/>
                      بإتمام المربع: $(x-2)^2 - 4 + (y+1)^2 - 1 + (z-2)^2 - 4 - 16 = 0 \\iff (x-2)^2 + (y+1)^2 + (z-2)^2 = 25 = 5^2$.<br/>
                      إذن الفلكة مركزها <b>$\\Omega(2, -1, 2)$</b> وشعاعها <b>$R = 5$</b>.</p>
                      <p><b>2. التقاطع $(P)\\cap(S)$ (1.00 ن):</b><br/>
                      • $\\vec{n}(2, -1, 2) \\implies \\|\\vec{n}\\| = 3$؛ $d(\\Omega, (P)) = \\frac{|2(2)-(-1)+2(2)|}{3} = \\frac{9}{3} = \\mathbf{3} \\lt R = 5$.<br/>
                      • إذن $(P)$ يقطع $(S)$ وفق <b>دائرة $(\\mathcal{C})$</b> شعاعها: $r = \\sqrt{R^2 - d^2} = \\sqrt{5^2 - 3^2} = \\sqrt{16} = \\mathbf{4}$.<br/>
                      • مركزها $H$ هو تقاطع $(P)$ والمستقيم $(\\Omega, \\vec{n})$: $x=2+2t,\\; y=-1-t,\\; z=2+2t$. بالتعويض في $(P)$:<br/>
                      $2(2+2t) - (-1-t) + 2(2+2t) = 0 \\iff 9 + 9t = 0 \\iff t = -1 \\implies$ <b>$H(0, 0, 0)$</b>.</p>
                      <p><b>3. المستوى المماس في $A(2, 2, 6)$ (0.50 ن):</b><br/>
                      • تحقق: $(2-2)^2 + (2+1)^2 + (6-2)^2 = 0 + 9 + 16 = 25 \\implies A \\in (S)$.<br/>
                      • $\\overrightarrow{\\Omega A}(0, 3, 4)$ منظمية على $(T)$ المار من $A$: $0(x-2) + 3(y-2) + 4(z-6) = 0 \\iff \\mathbf{3y + 4z - 30 = 0}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): فلكة قطرها $[EF]$، تمثيلها البارامتري، وتقاطعها مع مستقيم</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر النقطتين $E(1, 0, -2)$ و $F(-3, 2, 2)$ والمستقيم $(D)$ ذا التمثيل البارامتري: $\\begin{cases} x = 2 + t \\\\ y = 1 + 2t \\\\ z = 2t \\end{cases} \\;(t \\in \\mathbb{R})$.<br/>
                      <b>1.</b> حدّد معادلة الفلكة $(S')$ التي أحد أقطارها $[EF]$ باستعمال $\\overrightarrow{ME}\\cdot\\overrightarrow{MF}=0$ واستنتج مركزها $C$ وشعاعها $R'$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> اكتب تمثيلاً بارامترياً للفلكة $(S')$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>3.</b> ادرس تقاطع المستقيم $(D)$ والفلكة $(S')$ وحدّد إحداثيات نقطتَي التقاطع. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. معادلة $(S')$ عبر $[EF]$ (0.75 ن):</b><br/>
                      $\\overrightarrow{ME}(1-x, -y, -2-z)$ و $\\overrightarrow{MF}(-3-x, 2-y, 2-z)$؛ ومنه:<br/>
                      $(x-1)(x+3) + y(y-2) + (z+2)(z-2) = 0 \\iff x^2 + y^2 + z^2 + 2x - 2y - 7 = 0 \\iff \\mathbf{(x+1)^2 + (y-1)^2 + z^2 = 9}$.<br/>
                      المركز <b>$C(-1, 1, 0)$</b> والشعاع <b>$R' = 3$</b>.</p>
                      <p><b>2. التمثيل البارامتري لـ $(S')$ (0.50 ن):</b><br/>
                      $$(S'): \\begin{cases} x = -1 + 3\\sin\\varphi\\cos\\theta \\\\ y = 1 + 3\\sin\\varphi\\sin\\theta \\\\ z = 3\\cos\\varphi \\end{cases} \\quad (\\varphi, \\theta \\in \\mathbb{R})$$</p>
                      <p><b>3. تقاطع $(D)$ و $(S')$ (0.75 ن):</b><br/>
                      نعوض تمثيل $(D)$ في $(S')$: $((2+t)+1)^2 + ((1+2t)-1)^2 + (2t)^2 = 9 \\iff (t+3)^2 + 4t^2 + 4t^2 = 9 \\iff 9t^2 + 6t = 0 \\iff t(3t+2)=0$.<br/>
                      للمعادلة حلان مختلفان $t_1 = 0$ و $t_2 = -\\frac{2}{3}$، إذن $(D)$ يخترق $(S')$ في نقطتين:<br/>
                      • عند $t_1 = 0$: <b>$M_1(2, 1, 0)$</b>. • عند $t_2 = -\\frac{2}{3}$: <b>$M_2\\left(\\frac{4}{3}, -\\frac{1}{3}, -\\frac{4}{3}\\right)$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">عائلة فلكات $(S_m)$ ذات شعاع ثابت وشرط التماس المزدوج!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    لكل $m \\in \\mathbb{R}$، نعتبر المجموعة $(S_m): x^2 + y^2 + z^2 - 2mx + 4y + 2mz + 2m^2 - 5 = 0$ والمستوى $(P): x - 2y + 2z - 5 = 0$.<br/>
                    1) برهن أن $(S_m)$ <b>فلكة دائماً</b> كيفما كان $m \\in \\mathbb{R}$ وحدّد مركزها $\\Omega_m$ وشعاعها الثابت $R$.<br/>
                    2) عيّن قيمتي العدد الحقيقي $m$ بحيث يكون المستوى $(P)$ <b>مماساً</b> للفلكة $(S_m)$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• بإتمام المربع (أو حساب $\\Delta$):<br/>
                      $(x-m)^2 - m^2 + (y+2)^2 - 4 + (z+m)^2 - m^2 + 2m^2 - 5 = 0 \\iff \\mathbf{(x-m)^2 + (y+2)^2 + (z+m)^2 = 9 = 3^2}$.<br/>
                      بما أن $9 \\gt 0$، فلكل $m \\in \\mathbb{R}$ المجموعة $(S_m)$ فلكة مركزها <b>$\\Omega_m(m, -2, -m)$</b> وشعاعها الثابت <b>$R = 3$</b>.<br/>
                      • المسافة إلى $(P)$ ($\\vec{n}(1, -2, 2)$، $\\|\\vec{n}\\| = 3$):<br/>
                      $$d(\\Omega_m, (P)) = \\frac{|m - 2(-2) + 2(-m) - 5|}{3} = \\frac{|-m - 1|}{3} = \\frac{|m+1|}{3}$$
                      يكون $(P)$ مماساً لـ $(S_m)$ إذا وفقط إذا كان $d = R = 3 \\iff |m+1| = 9 \\iff m+1 = 9$ أو $m+1 = -9$ أي: <b>$m = 8$ أو $m = -10$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
