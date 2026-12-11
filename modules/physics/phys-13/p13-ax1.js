window.EulerAcademy.registerAxis('phys-13', 'p13-ax1', `

              <div class="space-y-6">
                <!-- 1. Angular Kinematics, Linear-Angular Couplings & Uniform/Varied Rotation -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الأفصول الزاوي، مركبتا التسارع $(a_T, a_N)$ في أساس فريني، ومعادلات الدوران المتغير بانتظام</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتا 65 و 66</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🌀 أ) المقادير الزاوية والربط بالمقادير الخطية (أساس فريني):</b>
                      • نمعلم نقطة $M$ من جسم صلب يدور حول محور ثابت $(\\Delta)$ على بعد $r$ منه (شعاع المسار الدائري) بـ:<br/>
                      1. <b>الأفصول الزاوي $\\theta(t)$ ($\\text{rad}$):</b> زاوية موجهة $(\\overrightarrow{OM_0}, \\overrightarrow{OM})$، ويرتبط بعدد الدورات $n$ بالعلاقة $|\\Delta\\theta| = 2\\pi n$.<br/>
                      2. <b>السرعة الزاوية $\\dot{\\theta}(t)$ ($\\text{rad}\\cdot\\text{s}^{-1}$):</b> $\\omega = \\dot{\\theta} = \\frac{d\\theta}{dt}$ (تذكير: $N\\text{ tr}\\cdot\\text{min}^{-1} \\implies \\omega = \\frac{2\\pi N}{60}\\text{ rad}\\cdot\\text{s}^{-1}$).<br/>
                      3. <b>التسارع الزاوي $\\ddot{\\theta}(t)$ ($\\text{rad}\\cdot\\text{s}^{-2}$):</b> $\\ddot{\\theta} = \\frac{d\\dot{\\theta}}{dt} = \\frac{d^2\\theta}{dt^2}$.<br/>
                      • <b>العلاقات الخطية–الزاوية في أساس فريني $(M, \\vec{u}_T, \\vec{u}_N)$:</b><br/>
                      $$s = r\\theta \\quad ; \\quad v = r|\\dot{\\theta}| \\quad ; \\quad \\begin{cases} a_T = \\frac{dv}{dt} = r\\ddot{\\theta} \\\\ a_N = \\frac{v^2}{r} = r\\dot{\\theta}^2 \\ge 0 \\end{cases}$$
                      <span class="text-[11px] text-cyan-200">منظم التسارع الكلي: $\\|\\vec{a}\\| = \\sqrt{a_T^2 + a_N^2} = r\\sqrt{\\ddot{\\theta}^2 + \\dot{\\theta}^4}$.</span>
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">⏱️ ب) معادلات حركة الدوران المنتظم والمتغير بانتظام:</b>
                      • <b>1. الدوران المنتظم ($\\ddot{\\theta} = 0$ و $\\dot{\\theta} = \\omega_0 = \\text{Cte} \\neq 0$):</b><br/>
                      $$\\theta(t) = \\omega_0\\,t + \\theta_0 \\qquad ; \\qquad T = \\frac{2\\pi}{|\\omega_0|} \\qquad ; \\qquad f = \\frac{1}{T}$$
                      في هذه الحالة <b>$a_T = 0$</b>، لكن التسارع لا ينعدم: $\\|\\vec{a}\\| = a_N = r\\omega_0^2 \\neq 0$ (تسارع منظمي انجذابي دائم نحو المحور).<br/>
                      • <b>2. الدوران المتغير بانتظام ($\\ddot{\\theta} = \\text{Cte} \\neq 0$):</b><br/>
                      $$\\begin{cases} \\dot{\\theta}(t) = \\ddot{\\theta}\\,t + \\dot{\\theta}_0 \\\\ \\theta(t) = \\frac{1}{2}\\ddot{\\theta}\\,t^2 + \\dot{\\theta}_0\\,t + \\theta_0 \\end{cases}$$
                      • <b>العلاقة المستقلة عن الزمن (بين وضعين $A$ و $B$):</b><br/>
                      $$\\dot{\\theta}_B^2 - \\dot{\\theta}_A^2 = 2\\ddot{\\theta}(\\theta_B - \\theta_A)$$
                      <span class="text-[11px] text-emerald-200">طبيعة الحركة: إذا كان $\\dot{\\theta}\\cdot\\ddot{\\theta} \\gt 0$ فالدوران <b>متسارع</b>، وإذا كان $\\dot{\\theta}\\cdot\\ddot{\\theta} \\lt 0$ فالدوران <b>متباطئ</b>.</span>
                    </div>
                  </div>

                  <!-- SVG Diagram: Rigid Body Rotation around Fixed Axis with Frenet Frame & Kinematics Summary -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardP13Ax1Kinematics">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 التحليل الهندسي لحركة نقطة $M$ في أساس فريني $(M, \\vec{u}_T, \\vec{u}_N)$ أثناء الدوران المتسارع</span>
                      <span class="text-[11px] font-mono text-cyan-400">s = r*theta | v = r*theta' | aT = r*theta'' | aN = r*(theta')^2</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP13Ax1Cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP13Ax1Amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrP13Ax1Rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                          <marker id="arrP13Ax1Em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Circular Trajectory & Frenet Frame (x: 12..368) -->
                        <rect x="12" y="12" width="356" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="190" y="30" fill="#67e8f9" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Cinematique d'un Point M (Base de Frenet)</text>

                        <!-- Rotating Disk & Circular Trajectory of M centered at O(155, 134), radius R_disk=76 -->
                        <circle cx="155" cy="134" r="76" fill="rgba(34,211,238,0.06)" stroke="#334155" stroke-width="1.8" stroke-dasharray="5,3"/>
                        <circle cx="155" cy="134" r="76" fill="none" stroke="#22d3ee" stroke-width="1.4" stroke-opacity="0.35"/>

                        <!-- Reference Horizontal Ray O-M0 -->
                        <line x1="155" y1="134" x2="246" y2="134" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <text x="252" y="137" fill="#94a3b8" font-size="8" font-family="monospace" text-anchor="start">M0 (t=0)</text>

                        <!-- Fixed Axis O(155,134) -->
                        <circle cx="155" cy="134" r="5" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
                        <circle cx="155" cy="134" r="1.6" fill="#fbbf24"/>
                        <text x="150" y="152" fill="#fde68a" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="end">O (Delta)</text>

                        <!-- Radius OM at angle 48 deg CCW: M = (206, 78) -->
                        <line x1="155" y1="134" x2="206" y2="78" stroke="#94a3b8" stroke-width="1.4"/>
                        <text x="172" y="125" fill="#cbd5e1" font-size="8.3" font-weight="bold" font-family="monospace" text-anchor="end">r</text>

                        <!-- Angle arc theta -->
                        <path d="M 183 134 A 28 28 0 0 0 174 113" fill="none" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arrP13Ax1Amb)"/>
                        <text x="189" y="128" fill="#fde68a" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="start">theta</text>

                        <!-- Arc s highlight from M0(231,134) to M(206,78) -->
                        <path d="M 231 134 A 76 76 0 0 0 206 78" fill="none" stroke="#34d399" stroke-width="2.4"/>
                        <text x="234" y="104" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="start">s = r.theta</text>

                        <!-- Vector v / aT along tangent from M(206,78) to (171, 47) -->
                        <line x1="206" y1="78" x2="171" y2="47" stroke="#22d3ee" stroke-width="2.1" marker-end="url(#arrP13Ax1Cyan)"/>
                        <text x="179" y="48" fill="#67e8f9" font-size="8.3" font-weight="bold" font-family="monospace" text-anchor="start">v, aT (uT)</text>

                        <!-- Vector aN inward toward O along OM: M(206,78) -> (171, 117) -->
                        <line x1="206" y1="78" x2="171" y2="117" stroke="#fb7185" stroke-width="2.1" marker-end="url(#arrP13Ax1Rose)"/>
                        <text x="195" y="107" fill="#fda4af" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="start">aN</text>

                        <!-- Parallelogram & Total Acceleration a = aT + aN -> (136, 86) -->
                        <line x1="171" y1="47" x2="136" y2="86" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
                        <line x1="171" y1="117" x2="136" y2="86" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
                        <line x1="206" y1="78" x2="136" y2="86" stroke="#34d399" stroke-width="2.2" marker-end="url(#arrP13Ax1Em)"/>
                        <text x="128" y="88" fill="#6ee7b7" font-size="8.4" font-weight="bold" font-family="monospace" text-anchor="end">a = aT+aN</text>

                        <!-- Positive rotation sense indicator on clean left arc -->
                        <path d="M 72 108 A 87 87 0 0 0 72 160" fill="none" stroke="#a78bfa" stroke-width="1.6" marker-end="url(#arrP13Ax1Cyan)"/>
                        <text x="61" y="138" fill="#c4b5fd" font-size="8.3" font-weight="bold" font-family="monospace" text-anchor="end">(+)</text>

                        <circle cx="206" cy="78" r="3.8" fill="#ffffff" stroke="#22d3ee" stroke-width="1.4"/>
                        <text x="215" y="75" fill="#ffffff" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="start">M</text>

                        <text x="190" y="224" fill="#94a3b8" font-size="7.4" font-weight="bold" font-family="monospace" text-anchor="middle">Toujours centripete: aN = r(theta')^2 &gt;= 0 | aT = r(theta'')</text>

                        <!-- Right Panel: Key Laws & Regimes (x: 380..668) -->
                        <rect x="380" y="12" width="288" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="524" y="30" fill="#6ee7b7" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Correspondance &amp; Regimes (2BAC PC)</text>

                        <rect x="392" y="42" width="264" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <text x="524" y="57" fill="#67e8f9" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">1. Passage Lineaire &lt;-&gt; Angulaire</text>
                        <text x="524" y="71" fill="#e2e8f0" font-size="7.3" font-family="monospace" text-anchor="middle">s = r*theta | v = r*theta' | aT = r*theta''</text>

                        <rect x="392" y="88" width="264" height="38" rx="7" fill="#0f172a" stroke="#fb7185" stroke-width="0.9"/>
                        <text x="524" y="103" fill="#fda4af" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">2. Norme de l'acceleration (Frenet)</text>
                        <text x="524" y="117" fill="#e2e8f0" font-size="7.3" font-family="monospace" text-anchor="middle">||a|| = sqrt(aT^2 + aN^2), aN = r*(theta')^2</text>

                        <rect x="392" y="134" width="264" height="38" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <text x="524" y="149" fill="#6ee7b7" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">3. Rotation Uniformement Variee (MCUV)</text>
                        <text x="524" y="163" fill="#e2e8f0" font-size="7.2" font-family="monospace" text-anchor="middle">theta = (1/2)theta'' t^2 + theta'0 t + theta0</text>

                        <rect x="392" y="180" width="264" height="40" rx="7" fill="rgba(245,158,11,0.10)" stroke="#fbbf24" stroke-width="0.9"/>
                        <text x="524" y="195" fill="#fde68a" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">4. Relation Independante du Temps &amp; Tours</text>
                        <text x="524" y="209" fill="#cbd5e1" font-size="7.2" font-family="monospace" text-anchor="middle">wB^2 - wA^2 = 2*theta''*(Delta theta), n = |Dtheta|/(2pi)</text>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Classic Dr. Riah Traps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">2. فخاخ قاتلة في التمارين — معيار د. الرياح</span>
                    <span class="text-xs text-slate-400 font-mono">4 أخطاء قاتلة في الكينيماتيك الدوراني</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: الاعتقاد بأن $\\vec{a} = \\vec{0}$ في الدوران المنتظم ($\\ddot{\\theta} = 0$)</b>
                      في الدوران المنتظم تنعدم المركبة المماسية <b>$a_T = r\\ddot{\\theta} = 0$ فقط</b>! أما المركبة المنظمية <b>$a_N = r\\dot{\\theta}^2 = \\frac{v^2}{r} \\neq 0$</b> فتظل موجبة ومتجهة نحو محور الدوران لتغيير منحى $\\vec{v}$ باستمرار.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: نسيان التحويل للراديان والراديان/ثانية ($\\text{rad}, \\text{rad}\\cdot\\text{s}^{-1}$)</b>
                      جميع علاقات الربط ($s = r\\theta$، $v = r\\dot{\\theta}$) تفترض $\\theta$ بـ <b>$\\text{rad}$</b> و $\\dot{\\theta}$ بـ <b>$\\text{rad}\\cdot\\text{s}^{-1}$</b>! إذا أُعطيت السرعة بالدورات/الدقيقة ($N\\text{ tr}\\cdot\\text{min}^{-1}$) فحوّل فوراً: $\\dot{\\theta} = \\frac{2\\pi N}{60}$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: الخلط بين إشارة $\\ddot{\\theta} \\lt 0$ والحركة المتباطئة</b>
                      الدوران المتباطئ يتحقق عندما يكون الجداء <b>$\\dot{\\theta}\\cdot\\ddot{\\theta} \\lt 0$</b> (أي لإشارتي $\\dot{\\theta}$ و $\\ddot{\\theta}$ منحيان متعاكسان)، وليس مجرد $\\ddot{\\theta} \\lt 0$! فإذا كان الجسم يدور في المنحى السالب ($\\dot{\\theta} \\lt 0$) مع $\\ddot{\\theta} \\lt 0$ فإن دورانه <b>متسارع</b> في المنحى السالب.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: تعميم نفس $v$ أو $\\|\\vec{a}\\|$ على جميع نقط الجسم الصلب</b>
                      في جسم صلب في دوران، تشترك جميع نقطه (خارج المحور) في نفس <b>$\\theta, \\dot{\\theta}, \\ddot{\\theta}$</b>، بينما تتناسب المقادير الخطية ($s, v, a_T, a_N, \\|\\vec{a}\\|$) <b>طرداً مع بعدها $r$ عن المحور $(\\Delta)$</b>!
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): فرملة قرص — تحويل $\\text{tr/min}$، معادلتا الحركة، عدد الدورات، ومركبتا التسارع</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يدور قرص متجانس شعاعه $R = 0.20\\text{ m}$ بسرعة زاوية بدئية موافقة لتردد دوراني $N_0 = 300\\text{ tr}\\cdot\\text{min}^{-1}$. عند اللحظة $t = 0$ ($\\theta_0 = 0$) نطبق عليه مزدوجة فرملة ثابتة، فيتوقف عن الدوران كلياً بعد مدة $\\Delta t = 5.0\\text{ s}$ بحركة متغيرة بانتظام.<br/>
                      <b>1.</b> احسب السرعة الزاوية البدئية $\\dot{\\theta}_0$ بوحدة $\\text{rad}\\cdot\\text{s}^{-1}$، ثم حدّد التسارع الزاوي $\\ddot{\\theta}$ للقرص. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> اكتب المعادلتين الزمنيتين $\\dot{\\theta}(t)$ و $\\theta(t)$ ثم احسب عدد الدورات $n$ المنجزة قبل التوقف. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> عند اللحظة $t_1 = 2.0\\text{ s}$، احسب السرعة الخطية $v$ ومنظم متجهة التسارع $\\|\\vec{a}\\|$ لنقطة $M$ تنتمي إلى محيط القرص. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. السرعة الزاوية البدئية والتسارع الزاوي (0.75 ن):</b><br/>
                      $$\\dot{\\theta}_0 = \\frac{2\\pi N_0}{60} = \\frac{2\\pi \\times 300}{60} = \\mathbf{10\\pi\\text{ rad}\\cdot\\text{s}^{-1}} \\approx 31.42\\text{ rad}\\cdot\\text{s}^{-1}$$
                      بما أن التسارع الزاوي ثابت: $\\ddot{\\theta} = \\frac{\\dot{\\theta}(\\Delta t) - \\dot{\\theta}_0}{\\Delta t - 0} = \\frac{0 - 10\\pi}{5.0} =$ <b>$-2\\pi\\text{ rad}\\cdot\\text{s}^{-2}$</b> ($\\approx -6.28\\text{ rad}\\cdot\\text{s}^{-2}$؛ حركة متباطئة بانتظام لأن $\\dot{\\theta}\\cdot\\ddot{\\theta} \\lt 0$).</p>
                      <p><b>2. المعادلتان الزمنيتان وعدد الدورات (0.75 ن):</b><br/>
                      $$\\dot{\\theta}(t) = -2\\pi\\,t + 10\\pi \\quad (\\text{rad}\\cdot\\text{s}^{-1}) \\qquad ; \\qquad \\theta(t) = -\\pi\\,t^2 + 10\\pi\\,t \\quad (\\text{rad})$$
                      عند التوقف ($t = 5.0\\text{ s}$): $\\Delta\\theta = \\theta(5.0) = -\\pi(25) + 10\\pi(5) = 25\\pi\\text{ rad}$ (أو بالعلاقة المستقلة عن الزمن: $0 - (10\\pi)^2 = 2(-2\\pi)\\Delta\\theta \\implies \\Delta\\theta = 25\\pi\\text{ rad}$).<br/>
                      عدد الدورات المنجزة: <b>$n = \\frac{\\Delta\\theta}{2\\pi} = \\frac{25\\pi}{2\\pi} = 12.5\\text{ tours}$</b>.</p>
                      <p><b>3. السرعة ومنظم التسارع عند $t_1 = 2.0\\text{ s}$ لنقطة من المحيط ($r = R = 0.20\\text{ m}$) (0.75 ن):</b><br/>
                      • $\\dot{\\theta}(2.0) = -2\\pi(2.0) + 10\\pi = 6\\pi\\text{ rad}\\cdot\\text{s}^{-1} \\implies$ <b>$v_1 = R\\dot{\\theta}(2.0) = 0.20 \\times 6\\pi = 1.2\\pi \\approx 3.77\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                      • مركبتا التسارع: $a_T = R\\ddot{\\theta} = 0.20 \\times (-2\\pi) = -0.4\\pi \\approx -1.26\\text{ m}\\cdot\\text{s}^{-2}$، و $a_N = R\\,\\dot{\\theta}(2.0)^2 = 0.20 \\times (6\\pi)^2 = 7.2\\pi^2 \\approx 71.06\\text{ m}\\cdot\\text{s}^{-2}$.<br/>
                      • منظم التسارع الكلي: <b>$\\|\\vec{a}_1\\| = \\sqrt{a_T^2 + a_N^2} = \\sqrt{(-1.26)^2 + (71.06)^2} \\approx 71.07\\text{ m}\\cdot\\text{s}^{-2}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): بكرة مدرّجة ذات شعاعين $r_A$ و $r_B$ — مقارنة التسارعين في أساس فريني واستثمار العلاقة المستقلة عن الزمن</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      تنطلق بكرة مدرّجة ذات مجريين شعاعاهما $r_A = 0.15\\text{ m}$ و $r_B = 0.30\\text{ m}$ من السكون ($\\dot{\\theta}_0 = 0$) عند $t = 0$ بدوران متسارع بانتظام، فتبلغ سرعتها الزاوية $\\dot{\\theta}_1 = 12.0\\text{ rad}\\cdot\\text{s}^{-1}$ عند اللحظة $t_1 = 3.0\\text{ s}$.<br/>
                      <b>1.</b> احسب التسارع الزاوي $\\ddot{\\theta}$ للبكرة، ثم استنتج دون حساب الزمن قيمة $\\dot{\\theta}_2$ بعد أن تدور زاوية إضافية قدرها $\\Delta\\theta = 13.5\\text{ rad}$ انطلاقاً من $t_1$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> عند اللحظة $t = 1.0\\text{ s}$، احسب منظمي التسارع $\\|\\vec{a}_A\\|$ و $\\|\\vec{a}_B\\|$ لنقطتين $A$ (على المجرى الداخلي $r_A$) و $B$ (على المجرى الخارجي $r_B$) وتحقق هندسياً من النسبة $\\frac{\\|\\vec{a}_B\\|}{\\|\\vec{a}_A\\|}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. التسارع الزاوي والعلاقة المستقلة عن الزمن (1.00 ن):</b><br/>
                      • بما أن $\\dot{\\theta}_0 = 0$ والتسارع ثابت: <b>$\\ddot{\\theta} = \\frac{\\dot{\\theta}_1 - \\dot{\\theta}_0}{t_1} = \\frac{12.0 - 0}{3.0} = 4.00\\text{ rad}\\cdot\\text{s}^{-2}$</b>.<br/>
                      • بالعلاقة المستقلة عن الزمن بين الوضعين $(1)$ و $(2)$: $\\dot{\\theta}_2^2 - \\dot{\\theta}_1^2 = 2\\ddot{\\theta}\\,\\Delta\\theta \\implies \\dot{\\theta}_2^2 = 12.0^2 + 2(4.00)(13.5) = 144 + 108 = 252\\text{ rad}^2\\cdot\\text{s}^{-2}$.<br/>
                      إذن (الدوران في المنحى الموجب): <b>$\\dot{\\theta}_2 = \\sqrt{252} = 6\\sqrt{7} \\approx 15.87\\text{ rad}\\cdot\\text{s}^{-1}$</b>.</p>
                      <p><b>2. مقارنة $\\|\\vec{a}_A\\|$ و $\\|\\vec{a}_B\\|$ عند $t = 1.0\\text{ s}$ (1.25 ن):</b><br/>
                      عند $t = 1.0\\text{ s}$، تشترك جميع نقط البكرة في $\\ddot{\\theta} = 4.00\\text{ rad/s}^2$ و $\\dot{\\theta}(1.0) = 4.00 \\times 1.0 = 4.00\\text{ rad/s}$:<br/>
                      • بالنسبة للنقطة $A$ ($r_A = 0.15\\text{ m}$): $a_{T,A} = 0.15 \\times 4.00 = 0.60\\text{ m/s}^2$ و $a_{N,A} = 0.15 \\times 4.00^2 = 2.40\\text{ m/s}^2$.<br/>
                      $$\\|\\vec{a}_A\\| = \\sqrt{0.60^2 + 2.40^2} = \\sqrt{6.12} = 0.60\\sqrt{17} \\approx \\mathbf{2.47\\text{ m}\\cdot\\text{s}^{-2}}$$
                      • بالنسبة للنقطة $B$ ($r_B = 0.30\\text{ m} = 2r_A$): $a_{T,B} = 1.20\\text{ m/s}^2$ و $a_{N,B} = 4.80\\text{ m/s}^2$، ومنه <b>$\\|\\vec{a}_B\\| = 1.20\\sqrt{17} \\approx 4.95\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                      • النسبة: $\\frac{\\|\\vec{a}_B\\|}{\\|\\vec{a}_A\\|} = \\frac{r_B\\sqrt{\\ddot{\\theta}^2 + \\dot{\\theta}^4}}{r_A\\sqrt{\\ddot{\\theta}^2 + \\dot{\\theta}^4}} = \\frac{r_B}{r_A} =$ <b>$2$</b> (وهو برهان عام على أن كلتي المتجهتين تصنعان نفس الزاوية $\\varphi$ مع الشعاع).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">متى تصنع متجهة التسارع الكلي $\\vec{a}$ زاوية $45^\\circ$ مع الشعاع المنظمي؟</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    ينطلق دولاب شعاعه $r = 0.25\\text{ m}$ من السكون ($\\dot{\\theta}_0 = 0$, $\\theta_0 = 0$) بتسارع زاوي ثابت $\\ddot{\\theta} = 4.00\\text{ rad}\\cdot\\text{s}^{-2}$.<br/>
                    أوجد اللحظة $t^*$ والزاوية $\\theta^*$ التي يصبح عندهما منظم التسارع المماسي مساوياً لمنظم التسارع المنظمي ($|a_T| = a_N$، أي زاوية $\\varphi = 45^\\circ$ بين $\\vec{a}$ والاتجاه الشعاعي)، ثم بيّن أن $t^*$ و $\\theta^*$ لا يتعلقان بالشعاع $r$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• الشرط $|a_T| = a_N$ يكافئ $r|\\ddot{\\theta}| = r\\dot{\\theta}(t^*)^2$. باختزال $r \\gt 0$ (لذا فالنتيجة <b>مستقلة عن $r$</b>!) نحصل على:<br/>
                      $$\\dot{\\theta}(t^*)^2 = \\ddot{\\theta}$$
                      • وبما أن الانطلاق من السكون ($\\dot{\\theta}_0 = 0$) فـ $\\dot{\\theta}(t^*) = \\ddot{\\theta}\\,t^*$. بالتعويض:<br/>
                      $$(\\ddot{\\theta}\\,t^*)^2 = \\ddot{\\theta} \\implies (t^*)^2 = \\frac{1}{\\ddot{\\theta}} \\implies t^* = \\frac{1}{\\sqrt{\\ddot{\\theta}}} = \\frac{1}{\\sqrt{4.00}} = \\mathbf{0.50\\text{ s}}$$
                      • باستغلال المعادلة الزمنية $\\theta(t^*) = \\frac{1}{2}\\ddot{\\theta}\\,(t^*)^2 = \\frac{1}{2}\\ddot{\\theta}\\cdot\\frac{1}{\\ddot{\\theta}} =$ <b>$\\frac{1}{2}\\text{ rad} = 0.50\\text{ rad}$</b> (نتيجة كونية لكل جسم ينطلق من السكون بتسارع زاوي ثابت: $\\theta^* = 0.50\\text{ rad} \\approx 28.6^\\circ$ مهما كان $r$ ومهما كان $\\ddot{\\theta} \\gt 0$!).</p>
                    </div>
                  </details>
                </div>
              </div>

`);