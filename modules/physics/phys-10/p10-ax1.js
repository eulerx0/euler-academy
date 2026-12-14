window.EulerAcademy.registerAxis('phys-10', 'p10-ax1', `

              <div class="space-y-6">
                <!-- 1. Cartesian Kinematics vs Frenet Frame & Nature of Motion via a.v -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. متجهات السرعة والتسارع في المعلم الديكارتي وأساس فريني وطبيعة الحركة</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتان 49 و 50</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🧭 أ) المعلم الديكارتي $(O, \\vec{i}, \\vec{j}, \\vec{k})$ ومتجهات الحركة:</b>
                      • <b>متجهة الموضع:</b> $\\overrightarrow{OG}(t) = x(t)\\vec{i} + y(t)\\vec{j} + z(t)\\vec{k}$.<br/>
                      • <b>متجهة السرعة اللحظية</b> (مماسة دائماً للمسار في منحى الحركة، وحدتها $\\text{m}\\cdot\\text{s}^{-1}$):<br/>
                      $$\\vec{v}_G = \\frac{d\\overrightarrow{OG}}{dt} = \\dot{x}\\vec{i} + \\dot{y}\\vec{j} + \\dot{z}\\vec{k}, \\qquad v_G = \\sqrt{\\dot{x}^2 + \\dot{y}^2 + \\dot{z}^2}$$
                      • <b>متجهة التسارع اللحظي</b> (موجهة دائماً نحو تقعر المسار، وحدتها $\\text{m}\\cdot\\text{s}^{-2}$):<br/>
                      $$\\vec{a}_G = \\frac{d\\vec{v}_G}{dt} = \\ddot{x}\\vec{i} + \\ddot{y}\\vec{j} + \\ddot{z}\\vec{k}, \\qquad a_G = \\sqrt{\\ddot{x}^2 + \\ddot{y}^2 + \\ddot{z}^2}$$
                      • <b>حساب التأطير التجريبي</b> (شريط تسجيلي بفواصل زمنية متساوية $\\tau$): $v_i = \\frac{M_{i-1}M_{i+1}}{2\\tau}$ و $a_i = \\frac{v_{i+1} - v_{i-1}}{2\\tau}$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🌀 ب) أساس فريني $(M, \\vec{u}, \\vec{n})$ ومعيار طبيعة الحركة $\\vec{a}_G \\cdot \\vec{v}_G$:</b>
                      أساس محلي مرتبط بالمتحرك: $\\vec{u}$ واحدية مماسية في منحى الحركة ($\\vec{v}_G = v\\vec{u}$)، و$\\vec{n}$ واحدية منظمية عمودية على $\\vec{u}$ وموجهة نحو <b>مركز تقعر المسار</b>:<br/>
                      $$\\vec{a}_G = a_T\\,\\vec{u} + a_N\\,\\vec{n}, \\qquad a_T = \\frac{dv}{dt}, \\qquad a_N = \\frac{v^2}{\\rho}$$
                      حيث $\\rho$ شعاع الانحناء ($\\rho = R$ في المسار الدائري؛ وفي المسار المستقيمي $a_N = 0$). المنظم الكلي: $a_G = \\sqrt{a_T^2 + a_N^2}$.<br/>
                      • <b>طبيعة الحركة بالجداء السلمي ($\\vec{a}_G \\cdot \\vec{v}_G = v\\,a_T = v\\frac{dv}{dt}$):</b><br/>
                      — <b>$\\vec{a}_G \\cdot \\vec{v}_G \\gt 0$</b>: حركة <b>متسارعة</b> (تتزايد قيمة السرعة $v$).<br/>
                      — <b>$\\vec{a}_G \\cdot \\vec{v}_G \\lt 0$</b>: حركة <b>متباطئة</b> (تتناقص قيمة السرعة $v$).<br/>
                      — <b>$\\vec{a}_G \\cdot \\vec{v}_G = 0$</b>: حركة <b>منتظمة</b> ($v = \\text{Cte} \\implies a_T = 0$؛ وفي الدائرية المنتظمة يبقى $a_N = \\frac{v^2}{R} \\neq 0$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Frenet Frame vs Dot Product Nature of Motion -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardCartesianVsFrenetKinematics">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 أساس فريني $(M, \\vec{u}, \\vec{n})$ وتحليل التسارع $\\vec{a} = a_T\\vec{u} + a_N\\vec{n}$ مقابل الجداء السلمي $\\vec{a}\\cdot\\vec{v}$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\vec{a} = \\frac{dv}{dt}\\,\\vec{u} + \\frac{v^{2}}{\\rho}\\,\\vec{n} \\;\\mid\\; \\text{Dot Product Test}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP10Ax1C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP10Ax1G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                          <marker id="arrP10Ax1A" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrP10Ax1R" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Base de Frenet -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="31" y="16.8" width="282.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Base de Frenet} (u, n) : a = a_T.u + a_N.n"></div></foreignObject>

                        <!-- Curvature center & radius -->
                        <circle cx="192" cy="184" r="3" fill="#94a3b8"/>
                        <foreignObject x="199" y="180.1" width="82.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:7.87px;" data-svg-math="C (\\text{centre})"></div></foreignObject>
                        <line x1="159.2" y1="93.8" x2="192" y2="184" stroke="#475569" stroke-width="1.1" stroke-dasharray="4,3"/>

                        <!-- Trajectory Arc -->
                        <polyline points="105.0,143.4 107.2,138.9 109.7,134.6 112.4,130.3 115.3,126.2 118.5,122.3 121.8,118.5 125.3,114.9 129.0,111.5 132.9,108.4 136.9,105.4 141.1,102.6 145.5,100.0 149.9,97.7 154.5,95.6 159.2,93.8 163.9,92.2 168.8,90.9 173.7,89.8 178.6,88.9 183.6,88.4 188.6,88.1 193.7,88.0 198.7,88.2 203.7,88.7 208.7,89.5 213.6,90.5 218.5,91.7 223.3,93.2 228.0,95.0 232.6,97.0 237.1,99.2 241.4,101.7 245.7,104.4 249.8,107.3 253.7,110.5 257.5,113.8 261.1,117.3 264.5,121.0 267.6,124.9 270.6,128.9 273.4,133.1 276.0,137.5 278.3,141.9" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6,3"/>

                        <!-- Tangential aT / u and Normal aN / n -->
                        <line x1="159.2" y1="93.8" x2="204.3" y2="77.4" stroke="#22d3ee" stroke-width="2.2" marker-end="url(#arrP10Ax1C)"/>
                        <line x1="159.2" y1="93.8" x2="174.2" y2="135.1" stroke="#34d399" stroke-width="2.2" marker-end="url(#arrP10Ax1G)"/>
                        <!-- Resultant a -->
                        <line x1="159.2" y1="93.8" x2="208.2" y2="129.1" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#arrP10Ax1A)"/>
                        <line x1="191.2" y1="82.1" x2="208.2" y2="129.1" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3,2"/>
                        <line x1="174.2" y1="135.1" x2="208.2" y2="129.1" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3,2"/>

                        <circle cx="159.2" cy="93.8" r="4" fill="#ffffff"/>
                        <foreignObject x="148" y="71.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#ffffff;font-size:8.64px;font-weight:700;" data-svg-math="M"></div></foreignObject>
                        <text x="205" y="70" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace">v, aT.u</text>
                        <text x="152" y="150" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">aN.n</text>
                        <foreignObject x="215" y="120.4" width="81.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="a = a_T+a_N"></div></foreignObject>
                        <foreignObject x="47" y="207.8" width="250.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.58px;" data-svg-math="n \\text{pointe toujours vers la concavite} (\\rho )"></div></foreignObject>

                        <!-- Right Panel: Dot product a . v -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="508" y="29" fill="#6ee7b7" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Nature du mouvement : Signe de (a . v)</text>

                        <!-- Row 1: Accelerated -->
                        <rect x="364" y="42" width="288" height="52" rx="8" fill="rgba(16,185,129,0.09)" stroke="#10b981" stroke-width="1"/>
                        <circle cx="386" cy="70" r="3.5" fill="#ffffff"/>
                        <line x1="386" y1="70" x2="444" y2="70" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP10Ax1C)"/>
                        <line x1="386" y1="70" x2="432" y2="85" stroke="#34d399" stroke-width="2" marker-end="url(#arrP10Ax1G)"/>
                        <foreignObject x="415" y="50.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.68px;font-weight:700;" data-svg-math="v"></div></foreignObject>
                        <foreignObject x="438" y="77.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.68px;font-weight:700;" data-svg-math="a"></div></foreignObject>
                        <foreignObject x="466" y="51.1" width="131.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.26px;font-weight:700;" data-svg-math="a . v \\gt 0 (a_T \\gt 0)"></div></foreignObject>
                        <text x="466" y="79" fill="#cbd5e1" font-size="8.1" font-family="monospace">Accelere : ||v|| augmente</text>

                        <!-- Row 2: Decelerated -->
                        <rect x="364" y="102" width="288" height="52" rx="8" fill="rgba(244,63,94,0.09)" stroke="#f43f5e" stroke-width="1"/>
                        <circle cx="418" cy="130" r="3.5" fill="#ffffff"/>
                        <line x1="418" y1="130" x2="464" y2="130" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP10Ax1C)"/>
                        <line x1="418" y1="130" x2="378" y2="144" stroke="#fb7185" stroke-width="2" marker-end="url(#arrP10Ax1R)"/>
                        <foreignObject x="444" y="110.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.68px;font-weight:700;" data-svg-math="v"></div></foreignObject>
                        <foreignObject x="382" y="111.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:7.68px;font-weight:700;" data-svg-math="a"></div></foreignObject>
                        <foreignObject x="476" y="111.1" width="131.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.26px;font-weight:700;" data-svg-math="a . v \\lt 0 (a_T \\lt 0)"></div></foreignObject>
                        <text x="476" y="139" fill="#cbd5e1" font-size="8.1" font-family="monospace">Retarde : ||v|| diminue</text>

                        <!-- Row 3: Uniform -->
                        <rect x="364" y="162" width="288" height="54" rx="8" fill="rgba(245,158,11,0.09)" stroke="#f59e0b" stroke-width="1"/>
                        <circle cx="404" cy="176" r="3.5" fill="#ffffff"/>
                        <line x1="404" y1="176" x2="452" y2="176" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP10Ax1C)"/>
                        <line x1="404" y1="176" x2="404" y2="210" stroke="#fbbf24" stroke-width="2" marker-end="url(#arrP10Ax1A)"/>
                        <rect x="404" y="176" width="8" height="8" fill="none" stroke="#94a3b8" stroke-width="1"/>
                        <foreignObject x="430" y="158.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.68px;font-weight:700;" data-svg-math="v"></div></foreignObject>
                        <foreignObject x="416" y="195.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="a=a_N"></div></foreignObject>
                        <foreignObject x="466" y="171.1" width="131.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.26px;font-weight:700;" data-svg-math="a . v = 0 (a_T = 0)"></div></foreignObject>
                        <foreignObject x="466" y="188.8" width="147.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.78px;" data-svg-math="\\text{Uniforme} : \\|\\vec{v}\\| = Cte"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في الكينماتيك وأساس فريني (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">لا تخلط بين $\\frac{dv}{dt}$ (المركبة المماسية) ومنظم التسارع $\\|\\vec{a}\\|$!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. وهم انعدام التسارع في الحركة الدائرية المنتظمة:</b>
                      كون السرعة ثابتة ($v = \\text{Cte}$) يجعل <b>$a_T = \\frac{dv}{dt} = 0$</b> فقط، لكن اتجاه $\\vec{v}$ يتغير باستمرار فينشأ تسارع منظمي <b>$a_N = \\frac{v^2}{R} \\neq 0$</b> موجه نحو المركز!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. التمييز الصارم بين $\\left|\\frac{d\\vec{v}}{dt}\\right|$ و $\\frac{dv}{dt}$:</b>
                      في أي مسار منحني: $\\left\\|\\frac{d\\vec{v}}{dt}\\right\\| = \\sqrt{\\left(\\frac{dv}{dt}\\right)^2 + \\left(\\frac{v^2}{\\rho}\\right)^2} \\ge \\left|\\frac{dv}{dt}\\right|$! لا يتساوى المقداران إلا في المسار المستقيمي ($\\rho \\to +\\infty$).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ إشارة الحركة المتسارعة في المنحى السالب:</b>
                      لا تكفي إشارة $a_x \\gt 0$ للحكم بتسارع الحركة! مثال: إذا كان $v_x = -4\\text{ m/s}$ و $a_x = -2\\text{ m/s}^2$ فإن <b>$\\vec{a}\\cdot\\vec{v} = +8 \\gt 0$</b>، أي أن الحركة <b>متسارعة</b> نحو المنحى السالب للمحور!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. نسيان العامل $2\\tau$ في التأطير التجريبي:</b>
                      عند استثمار تسجيلات نقطية بميقاتية دورها $\\tau$، المدة الفاصلة بين الموضعين $M_{i-1}$ و $M_{i+1}$ هي <b>$2\\tau$</b>، وليس $\\tau$! وبإقصاء الزمن $t$ من $x(t)$ و $y(t)$ نحصل على معادلة المسار $y(x)$.
                    </div>
                  </div>
                </div>

                <!-- 3. Two Worked National-Grade Applications with Grading Rubrics -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">2. تطبيقان نموذجيان محرران بسلم التنقيط (معيار د. الرياح والوطني)</span>
                    <span class="text-xs text-slate-400 font-mono">المنهجية الكاملة 20/20</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800 mb-5">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (وطني متكامل): المعادلات الزمنية، معادلة المسار، الجداء $\\vec{a}\\cdot\\vec{v}$، وشعاع الانحناء $\\rho_S$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في معلم متعامد ممنظم $(O, \\vec{i}, \\vec{j})$، تعطى المعادلتان الزمنيتان لحركة مركز قصور $G$ بـ (في النظام العالمي SI):<br/>
                      $x(t) = 2t$ و $y(t) = -5t^2 + 4t + 1$ ($t \\ge 0$).<br/>
                      <b>1.</b> أوجد تعبيري $\\vec{v}_G(t)$ و $\\vec{a}_G(t)$ في المعلم الديكارتي، واستنتج معادلة المسار $y(x)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> استنتج طبيعة الحركة عند $t_1 = 0\\text{ s}$ ثم عند $t_2 = 1.0\\text{ s}$ باستعمال $\\vec{a}_G \\cdot \\vec{v}_G$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> عند الذروة $S$ ($t_S = 0.40\\text{ s}$)، حدّد $a_T$ و $a_N$ ثم استنتج شعاع انحناء المسار $\\rho_S$ عند الذروة! <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. السرعة والتسارع ومعادلة المسار (0.75 ن):</b><br/>
                      • $\\vec{v}_G(t) = \\dot{x}\\vec{i} + \\dot{y}\\vec{j} =$ <b>$2\\vec{i} + (-10t + 4)\\vec{j}$</b> ($\\text{m/s}$).<br/>
                      • $\\vec{a}_G(t) = \\ddot{x}\\vec{i} + \\ddot{y}\\vec{j} =$ <b>$-10\\vec{j}$</b> ($\\text{m/s}^2$).<br/>
                      • من $x = 2t \\implies t = \\frac{x}{2}$، وبالتعويض في $y(t)$: <b>$y(x) = -\\frac{5}{4}x^2 + 2x + 1$</b> (مسار شلجمي).</p>
                      <p><b>2. طبيعة الحركة عبر $\\vec{a}_G \\cdot \\vec{v}_G$ (0.75 ن):</b><br/>
                      $\\vec{a}_G \\cdot \\vec{v}_G = 0(2) + (-10)(-10t + 4) = 100t - 40$.<br/>
                      • عند $t_1 = 0\\text{ s}$: $\\vec{a}_G \\cdot \\vec{v}_G = -40 \\lt 0 \\implies$ الحركة <b>متباطئة</b>.<br/>
                      • عند $t_2 = 1.0\\text{ s}$: $\\vec{a}_G \\cdot \\vec{v}_G = +60 \\gt 0 \\implies$ الحركة <b>متسارعة</b>.</p>
                      <p><b>3. شعاع الانحناء $\\rho_S$ عند الذروة $t_S = 0.40\\text{ s}$ (0.50 ن):</b><br/>
                      عند $t_S = 0.40\\text{ s}$ لدينا $v_y = -10(0.40) + 4 = 0$، إذن السرعة أفقية: $v_S = 2.0\\text{ m/s}$ و $\\vec{a}_G \\perp \\vec{v}_G$.<br/>
                      ومنه <b>$a_T = 0$</b> و <b>$a_N = \\|\\vec{a}_G\\| = 10\\text{ m/s}^2 = \\frac{v_S^2}{\\rho_S}$</b> $\\implies$ <b>$\\rho_S = \\frac{2^2}{10} = 0.40\\text{ m}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): حركة دائرية غير منتظمة في أساس فريني ($a_T, a_N, a_G$)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يتحرك جسم نقطي $M$ على مسار دائري شعاعه $R = 0.50\\text{ m}$ حيث يتغير منظم سرعته وفق: $v(t) = 2t + 1$ ($\\text{m}\\cdot\\text{s}^{-1}$).<br/>
                      <b>1.</b> احسب التسارع المماسي $a_T$، التسارع المنظمي $a_N$ ومنظم التسارع الكلي $a_G$ عند اللحظة $t = 1.0\\text{ s}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> استنتج قياس الزاوية $\\alpha = (\\widehat{\\vec{u}, \\vec{a}_G})$ عند $t = 1.0\\text{ s}$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المركبتان والمنظم عند $t = 1.0\\text{ s}$ (1.00 ن):</b><br/>
                      • التسارع المماسي: <b>$a_T = \\frac{dv}{dt} = 2.0\\text{ m}\\cdot\\text{s}^{-2}$</b> (ثابت).<br/>
                      • عند $t = 1.0\\text{ s}$: $v(1) = 2(1) + 1 = 3.0\\text{ m/s}$ $\\implies$ <b>$a_N = \\frac{v(1)^2}{R} = \\frac{3.0^2}{0.50} = 18.0\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                      • منظم التسارع الكلي: <b>$a_G = \\sqrt{a_T^2 + a_N^2} = \\sqrt{2^2 + 18^2} = \\sqrt{328} \\approx 18.11\\text{ m}\\cdot\\text{s}^{-2}$</b>.</p>
                      <p><b>2. الزاوية مع المماس $\\alpha$ (0.50 ن):</b><br/>
                      $\\tan\\alpha = \\frac{a_N}{a_T} = \\frac{18.0}{2.0} = 9.0 \\implies$ <b>$\\alpha = \\arctan(9) \\approx 83.7^\\circ$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">انقلاب طبيعة الحركة رغم ثبات إشارة التسارع $a_x$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يتحرك جسم على محور أفقي $(Ox)$ وفق المعادلة الزمنية $x(t) = t^2 - 6t + 5$ ($\\text{m}$)، حيث $t \\ge 0$.<br/>
                    بيّن باستعمال إشارة $\\vec{a}_G \\cdot \\vec{v}_G$ أن الحركة <b>متباطئة</b> على $[0,\\; 3\\text{ s}[$ ثم <b>متسارعة</b> على $]3\\text{ s},\\; +\\infty[$ رغم أن $a_x = +2\\text{ m}\\cdot\\text{s}^{-2} \\gt 0$ دائماً!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• نشتق للحصول على السرعة والتسارع: $v_x(t) = \\dot{x}(t) = 2t - 6$، و $a_x(t) = \\ddot{x}(t) = +2\\text{ m}\\cdot\\text{s}^{-2}$.<br/>
                      • الجداء السلمي: <b>$\\vec{a}_G \\cdot \\vec{v}_G = a_x \\cdot v_x = 2(2t - 6) = 4(t - 3)$</b>.<br/>
                      — على $[0,\\; 3\\text{ s}[$: $v_x(t) \\lt 0$ بينما $a_x \\gt 0$ إذن $\\vec{a}_G \\cdot \\vec{v}_G \\lt 0$: يتحرك الجسم في المنحى السالب مع تناقص $|v_x|$ نحو التوقف اللحظي عند $t=3\\text{ s}$ (حركة <b>متباطئة</b>).<br/>
                      — على $]3\\text{ s},\\; +\\infty[$: ينعكس منحى الحركة فتصير $v_x(t) \\gt 0$ في نفس منحى $a_x \\gt 0$، ومنه $\\vec{a}_G \\cdot \\vec{v}_G \\gt 0$ (حركة <b>متسارعة</b>).</p>
                    </div>
                  </details>
                </div>
              </div>

`);
