window.EulerAcademy.registerAxis('chem-07', 'c07-ax2', `

              <div class="space-y-6">
                <!-- 1. Quantitative Study, Faraday's Relation & Maximum Capacity -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. الدراسة الكمية لاشتغال العمود: $Q = I \\cdot \\Delta t = n(e^-) \\cdot F$ والحصيلة المادية</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 94</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) كمية الكهرباء وثابتة فاراداي $F$ والربط بالتقدم $x$:</b>
                      • عندما يزوّد العمود دارة خارجية بتيار كهربائي مستمر شدته ثابتة $I$ (بالأمبير $\\text{A}$) خلال مدة اشتغال $\\Delta t$ (بالثانية $\\text{s}$)، تكون <b>كمية الكهرباء الممنوحة $Q$</b>:<br/>
                      $$Q = I \\cdot \\Delta t = n(e^-) \\cdot F$$
                      حيث <b>$F = N_A \\cdot e \\approx 9.65 \\times 10^4\\text{ C}\\cdot\\text{mol}^{-1}$</b> هي ثابتة فاراداي (القيمة المطلقة لشحنة مول واحد من الإلكترونات).<br/>
                      • <b>الربط الدقيق مع تقدم التفاعل $x$:</b> إذا كان التفاعل الحصيلي (بمعاملات صحيحة أصغرية) يبادل $z$ مولاً من الإلكترونات لكل وحدة تقدم ($x = 1\\text{ mol}$):<br/>
                      $$n(e^-) = z \\cdot x \\implies x = \\frac{n(e^-)}{z} = \\frac{I \\cdot \\Delta t}{z \\cdot F}$$
                      <i>أمثلة:</i> لـ $\\text{Zn} + \\text{Cu}^{2+} \\to \\text{Zn}^{2+} + \\text{Cu}$ لدينا $z = 2$؛ لـ $\\text{Cu} + 2\\text{Ag}^+ \\to \\text{Cu}^{2+} + 2\\text{Ag}$ لدينا $z = 2$؛ أما لـ $2\\text{Al} + 3\\text{Ni}^{2+} \\to 2\\text{Al}^{3+} + 3\\text{Ni}$ فلدينا <b>$z = 6$</b> ($n(e^-) = 6x$)!
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">⚖️ ب) حصيلة الكتلة والتراكيز والقدرة القصوى للعمود $Q_{\\max}$:</b>
                      • بتوظيف جدول التقدم للمعادلة $\\alpha\\,M_1(s) + \\beta\\,M_2^{m+}(aq) \\longrightarrow \\alpha\\,M_1^{n+}(aq) + \\beta\\,M_2(s)$:<br/>
                      – تغير كتلة الأنود (تآكل سالب): $\\Delta m(M_1) = -\\alpha\\,x \\cdot M(M_1) \\lt 0$.<br/>
                      – تغير كتلة الكاثود (توضع موجب): $\\Delta m(M_2) = +\\beta\\,x \\cdot M(M_2) \\gt 0$.<br/>
                      – تراكيز الكاتيونات في الحجمين المعزولين $V_1$ و$V_2$:<br/>
                      $$[M_1^{n+}]_t = [M_1^{n+}]_i + \\frac{\\alpha\\,x}{V_1}, \\qquad [M_2^{m+}]_t = [M_2^{m+}]_i - \\frac{\\beta\\,x}{V_2}$$
                      • <b>نضوب العمود وسعته القصوى (Capacité $Q_{\\max}$):</b> يتوقف العمود عن الاشتغال عند بلوغ حالة التوازن $Q_r = K$، وفي التحولات التامة ($K \\gg 1$) عند <b>الاستهلاك الكلي للمتفاعل المحد</b> ($x_{\\max}$):<br/>
                      $$x_{\\max} = \\min\\left(\\frac{n_i(M_1)}{\\alpha},\\; \\frac{n_i(M_2^{m+})}{\\beta}\\right), \\qquad Q_{\\max} = I \\cdot \\Delta t_{\\max} = z\\,x_{\\max}\\,F$$
                    </div>
                  </div>

                  <!-- SVG Diagram: Faraday Bridge & Linear Consumption vs t up to dt_max -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardPileQuantitativeTimeline">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 السلسلة الحسابية لفاراداي والتطور الخطي لكميات المادة حتى نفاذ المتفاعل المحد عند $\\Delta t_{\\max}$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$I.dt = Q = n(e^-).F = z.x.F \\implies dm, C(t), dt_{max}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 232" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC7QAxis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                          <marker id="arrC7QStep" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Linear evolution n(t) with constant I -->
                        <rect x="12" y="12" width="320" height="208" rx="10" fill="rgba(15,23,42,0.75)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="53.5" y="16.8" width="237.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Bilan lineaire} a \\text{courant} I = cte"></div></foreignObject>

                        <line x1="46" y1="184" x2="314" y2="184" stroke="#475569" stroke-width="1.5" marker-end="url(#arrC7QAxis)"/>
                        <line x1="52" y1="194" x2="52" y2="40" stroke="#475569" stroke-width="1.5" marker-end="url(#arrC7QAxis)"/>
                        <foreignObject x="266" y="186.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.64px;font-weight:700;" data-svg-math="t"></div></foreignObject>
                        <foreignObject x="-2" y="36.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="n"></div></foreignObject>

                        <!-- Excess anode M1 (drops slowly, ends > 0) -->
                        <line x1="52" y1="62" x2="264" y2="112" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3"/>
                        <foreignObject x="74" y="53.1" width="88.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;" data-svg-math="M1 (\\text{exces})"></div></foreignObject>

                        <!-- Limiting cathode ion M2^m+ dropping to 0 at dt_max (x=264) -->
                        <line x1="52" y1="92" x2="264" y2="184" stroke="#f43f5e" stroke-width="2.5"/>
                        <foreignObject x="112.5" y="165.1" width="151.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Reactif limitant} \\to 0"></div></foreignObject>

                        <!-- Progress z*x rising -->
                        <line x1="52" y1="184" x2="264" y2="92" stroke="#34d399" stroke-width="2.5"/>
                        <foreignObject x="168.5" y="85.1" width="99.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="n(M2 \\text{depose})"></div></foreignObject>

                        <!-- dt_max marker -->
                        <line x1="264" y1="60" x2="264" y2="184" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3,3"/>
                        <circle cx="264" cy="184" r="3.5" fill="#fbbf24"/>
                        <foreignObject x="224" y="187.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="dt_{max}"></div></foreignObject>

                        <!-- Right Panel: Quantitative Chain Bridge -->
                        <rect x="348" y="12" width="320" height="208" rx="10" fill="rgba(15,23,42,0.75)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="508" y="30" fill="#fde68a" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Chaine quantitative de Faraday</text>

                        <!-- Chain boxes -->
                        <rect x="366" y="46" width="84" height="36" rx="6" fill="#020617" stroke="#22d3ee" stroke-width="1.3"/>
                        <text x="408" y="62" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">I (A), dt (s)</text>
                        <foreignObject x="360.5" y="64.8" width="95.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.68px;" data-svg-math="1 h = 3600 s"></div></foreignObject>

                        <line x1="450" y1="64" x2="472" y2="64" stroke="#22d3ee" stroke-width="1.6" marker-end="url(#arrC7QStep)"/>

                        <rect x="474" y="46" width="82" height="36" rx="6" fill="#020617" stroke="#fbbf24" stroke-width="1.3"/>
                        <foreignObject x="469.5" y="50.4" width="91.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="Q = I . dt"></div></foreignObject>
                        <foreignObject x="462" y="64.8" width="106.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.68px;" data-svg-math="\\text{en Coulomb} (C)"></div></foreignObject>

                        <line x1="556" y1="64" x2="576" y2="64" stroke="#22d3ee" stroke-width="1.6" marker-end="url(#arrC7QStep)"/>

                        <rect x="578" y="46" width="76" height="36" rx="6" fill="#020617" stroke="#34d399" stroke-width="1.3"/>
                        <foreignObject x="567.5" y="50.4" width="97.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="n(e^-) = Q/F"></div></foreignObject>
                        <foreignObject x="571" y="64.8" width="90.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.68px;" data-svg-math="F = 96500 C"></div></foreignObject>

                        <line x1="508" y1="88" x2="508" y2="110" stroke="#22d3ee" stroke-width="1.6" marker-end="url(#arrC7QStep)"/>

                        <rect x="374" y="114" width="268" height="36" rx="7" fill="rgba(168,85,247,0.12)" stroke="#a855f7" stroke-width="1.3"/>
                        <foreignObject x="364" y="118.8" width="288.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Avancement}: x = n(e^-) / z = I.dt / (z.F)"></div></foreignObject>
                        <foreignObject x="376" y="133.8" width="264.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="\\text{Attention au coefficient} z (2, 3 \\text{ou} 6 e^-) !"></div></foreignObject>

                        <rect x="374" y="162" width="268" height="44" rx="7" fill="#020617" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="363" y="169.1" width="290.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Anode}: dm1 = -a.x.M1 \\;\\mid\\; \\text{Cathode}: dm2 = +b.x.M2"></div></foreignObject>
                        <foreignObject x="377.5" y="185.1" width="261.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Capacite} \\max : \\text{Qmax} = z.xmax.F = I.dt_{max}"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في الحساب الكمي للأعمدة وسعة العمود (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخ المعامل $z$ والتفاعل 2:3!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. فخ المعامل $z$ في تفاعل غير متكافئ الإلكترونات (مثل $2\\text{Al} + 3\\text{Cu}^{2+}$):</b>
                      يتداول التلاميذ تلقائياً $n(e^-) = 2x$ لأنهم اعتادوا عمود دانيال! في عمود $2\\text{Al} + 3\\text{Cu}^{2+} \\to 2\\text{Al}^{3+} + 3\\text{Cu}$، عدد الإلكترونات المتبادلة لتقدم $x$ هو المضاعف المشترك <b>$n(e^-) = 6x$</b>، وكمية الفضة أو النحاس المترسب هو <b>$3x$</b> وليس $x$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. نسيان تحويل المدة $\\Delta t$ إلى الثانية والتيار إلى الأمبير:</b>
                      العلاقة $Q = I \\cdot \\Delta t$ تفترض $\\Delta t$ بالثانية ($1\\text{ h} = 3600\\text{ s}$، $1\\text{ min} = 60\\text{ s}$) و$I$ بالأمبير ($\\text{mA} \\to 10^{-3}\\text{ A}$).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. الخلط بين «كتلة الإلكترود المصنوع» و«كمية الأيونات» في تحديد المتفاعل المحد:</b>
                      الفلز المغمور $\\text{M}_1$ يكون جزءاً منه فقط مغموراً أحياناً، لكن وفق معطيات التمرين نستعمل الكتلة المغمورة أو المعطاة كاملة $n_i(M_1) = \\frac{m_0}{M}$ ونقارن $\\frac{n_i(M_1)}{\\alpha}$ مع $\\frac{n_i(M_2^{m+})}{\\beta}$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. إغفال التحقق من بقاء الأيونات المتفرجة وصلاحية القنطرة أو انعكاس الكتل:</b>
                      عند حساب <b>التركيز الجديد</b> للأيونات في الكأس الكاثودية أو الأنودية بعد مدة $\\Delta t$: نقسم التغير $\\pm\\alpha x$ على حجم الكأس المعنية $V_1$ أو $V_2$ فقط (وليس $V_1+V_2$)، ولا تنس إشارة الناقص لتآكل الأنود والزائد لتوضع الكاثود!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): عمود نحاس/فضة — سعة العمود $Q_{\\max}$، $\\Delta t_{\\max}$، وتغير الكتلة والتراكيز</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ننجز عمود نحاس/فضة $\\ominus\\;\\text{Cu}(s) \\mid \\text{Cu}^{2+}(aq) \\parallel \\text{Ag}^+(aq) \\mid \\text{Ag}(s)\\;\\oplus$. يحتوي نصف عمود النحاس على $V_1 = 100\\text{ mL}$ بتركيز $C_1 = 0.10\\text{ mol}\\cdot\\text{L}^{-1}$ وصفيحة نحاس كتلتها $m_0(\\text{Cu}) = 12.7\\text{ g}$؛ ويحتوي نصف عمود الفضة على $V_2 = 100\\text{ mL}$ بتركيز $C_2 = 0.20\\text{ mol}\\cdot\\text{L}^{-1}$ وصفيحة فضة وافرة. يزوّد العمود الدارة بتيار مستمر ثابت $I = 200\\text{ mA}$.<br/>
                      معطيات: $M(\\text{Cu}) = 63.5\\text{ g}\\cdot\\text{mol}^{-1}$، $M(\\text{Ag}) = 108\\text{ g}\\cdot\\text{mol}^{-1}$، $F = 9.65\\times 10^4\\text{ C}\\cdot\\text{mol}^{-1}$ (التفاعل كلي).<br/>
                      <b>1.</b> أنشئ جدول التقدم للتفاعل الحصيلي: $\\text{Cu}(s) + 2\\text{Ag}^+(aq) \\longrightarrow \\text{Cu}^{2+}(aq) + 2\\text{Ag}(s)$، وحدّد المتفاعل المحد والتقدم الأقصى $x_{\\max}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب كمية الكهرباء القصوى $Q_{\\max}$ والمدة الزمنية القصوى $\\Delta t_{\\max}$ لاشتغال العمود. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> بعد مدة اشتغال $\\Delta t = 4825\\text{ s}$، احسب تغيّري الكتلة $\\Delta m(\\text{Cu})$ و$\\Delta m(\\text{Ag})$ والتركيز الجديد $[\\text{Cu}^{2+}]$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تحديد المتفاعل المحد و$x_{\\max}$ (0.75 ن):</b><br/>
                      • كميات المادة البدئية للمتفاعلات: $n_i(\\text{Cu}) = \\frac{12.7}{63.5} = 0.200\\text{ mol}$، و$n_i(\\text{Ag}^+) = C_2 V_2 = 0.20 \\times 0.100 = 0.020\\text{ mol}$.<br/>
                      • مقارنة النسبتين: $\\frac{n_i(\\text{Cu})}{1} = 0.200\\text{ mol}$ و$\\frac{n_i(\\text{Ag}^+)}{2} = 0.010\\text{ mol} \\implies$ <b>أيونات الفضة $\\text{Ag}^+$ هي المتفاعل المحد</b> و<b>$x_{\\max} = 0.010\\text{ mol}$</b>.</p>
                      <p><b>2. السعة القصوى $Q_{\\max}$ والمدة $\\Delta t_{\\max}$ (0.75 ن):</b><br/>
                      من معادلة الكاثود $2\\text{Ag}^+ + 2e^- \\rightleftharpoons 2\\text{Ag}$ لدينا $z = 2 \\implies n_{\\max}(e^-) = 2 x_{\\max} = 0.020\\text{ mol}$:<br/>
                      • $Q_{\\max} = n_{\\max}(e^-) \\cdot F = 0.020 \\times 9.65\\times 10^4 = 1930\\text{ C}$.<br/>
                      • $\\Delta t_{\\max} = \\frac{Q_{\\max}}{I} = \\frac{1930}{0.200} = 9650\\text{ s} \\approx 2\\text{ h}\\; 40\\text{ min}\\; 50\\text{ s}$ ($2.68\\text{ h}$).</p>
                      <p><b>3. الحصيلة بعد $\\Delta t = 4825\\text{ s}$ (0.50 ن):</b><br/>
                      • $Q = 0.200 \\times 4825 = 965\\text{ C} \\implies n(e^-) = \\frac{965}{96500} = 0.010\\text{ mol} \\implies x = \\frac{n(e^-)}{2} = 0.0050\\text{ mol}$.<br/>
                      • تغيّر الكتلتين: <b>$\\Delta m(\\text{Cu}) = -x \\cdot M(\\text{Cu}) = -0.0050 \\times 63.5 = -0.3175\\text{ g} = -317.5\\text{ mg}$</b>، و<b>$\\Delta m(\\text{Ag}) = +2x \\cdot M(\\text{Ag}) = +0.010 \\times 108 = +1.08\\text{ g}$</b>.<br/>
                      • تركيز $\\text{Cu}^{2+}$ في $V_1 = 0.100\\text{ L}$: $[\\text{Cu}^{2+}] = \\frac{0.010 + 0.0050}{0.100} = 0.150\\text{ mol}\\cdot\\text{L}^{-1}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): تعيين شدة التيار $I$ وكتلة التوضع انطلاقاً من تغيّر كتلة الأنود $\\Delta m(\\text{Zn})$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يشتغل عمود زنك/نيكل ($\ominus\\;\\text{Zn} \\mid \\text{Zn}^{2+} \\parallel \\text{Ni}^{2+} \\mid \\text{Ni}\\;\\oplus$) بتيار مستمر شدته ثابتة $I$ لمدة $\\Delta t = 3860\\text{ s}$ ($1\\text{ h}\\; 04\\text{ min}\\; 20\\text{ s}$). نلاحظ أن كتلة إلكترود الزنك تنقص بمقدار $\\Delta m(\\text{Zn}) = -0.327\\text{ g}$.<br/>
                      معطيات: $M(\\text{Zn}) = 65.4\\text{ g}\\cdot\\text{mol}^{-1}$، $M(\\text{Ni}) = 58.7\\text{ g}\\cdot\\text{mol}^{-1}$، $F = 9.65\\times 10^4\\text{ C}\\cdot\\text{mol}^{-1}$.<br/>
                      <b>1.</b> احسب التقدم $x$ وكمية مادة الإلكترونات المتبادلة $n(e^-)$، ثم استنتج شدة التيار $I$ بالميلي أمبير. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> استنتج تغير كتلة صفيحة النيكل $\\Delta m(\\text{Ni})$ خلال نفس المدة. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. التقدم $x$ وشدة التيار $I$ (1.00 ن):</b><br/>
                      المعادلة الحصيلة: $\\text{Zn}(s) + \\text{Ni}^{2+}(aq) \\longrightarrow \\text{Zn}^{2+}(aq) + \\text{Ni}(s)$، إذن $\\alpha = 1$ و$z = 2$.<br/>
                      • $x = \\frac{|\\Delta m(\\text{Zn})|}{M(\\text{Zn})} = \\frac{0.327}{65.4} = 5.00\\times 10^{-3}\\text{ mol}$؛ ومنه $n(e^-) = 2x = 0.0100\\text{ mol}$.<br/>
                      • كمية الكهرباء: $Q = n(e^-) \\cdot F = 0.0100 \\times 96500 = 965\\text{ C}$.<br/>
                      • شدة التيار: $I = \\frac{Q}{\\Delta t} = \\frac{965}{3860} = 0.250\\text{ A} = 250\\text{ mA}$.</p>
                      <p><b>2. تغير كتلة الكاثود $\\text{Ni}$ (0.50 ن):</b><br/>
                      يتوضع $x$ مول من النيكل على الكاثود: $\\Delta m(\\text{Ni}) = +x \\cdot M(\\text{Ni}) = +5.00\\times 10^{-3} \\times 58.7 = +0.2935\\text{ g} = +293.5\\text{ mg}$.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">فخ التوازن المعاملي 2:3 ($n(e^-) = 6x$)!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    عمود ألومنيوم/نحاس معادلته الحصيلة: $2\\text{Al}(s) + 3\\text{Cu}^{2+}(aq) \\longrightarrow 2\\text{Al}^{3+}(aq) + 3\\text{Cu}(s)$ (تحول كلي). كتلة إلكترود $\\text{Al}$ الابتدائية هي $m_0 = 2.70\\text{ g}$، وحجم محلول $\\text{Cu}^{2+}$ هو $V = 250\\text{ mL}$ بتركيز $C = 0.36\\text{ mol}\\cdot\\text{L}^{-1}$. يزوّد العمود تياراً ثابتاً $I = 0.500\\text{ A}$. احسب $x_{\\max}$، $Q_{\\max}$، المدة القصوى $\\Delta t_{\\max}$، وكتلة النحاس المترسب عند النفاذ! ($M(\\text{Al})=27.0,\\; M(\\text{Cu})=63.5\\text{ g/mol}$, $F=96500\\text{ C/mol}$).
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• <b>الكميات البدئية والمتفاعل المحد:</b> $n_i(\\text{Al}) = \\frac{2.70}{27.0} = 0.100\\text{ mol} \\implies \\frac{n_i(\\text{Al})}{2} = 0.050\\text{ mol}$؛ و$n_i(\\text{Cu}^{2+}) = 0.36 \\times 0.250 = 0.090\\text{ mol} \\implies \\frac{n_i(\\text{Cu}^{2+})}{3} = 0.030\\text{ mol}$.<br/>
                      إذن <b>$\\text{Cu}^{2+}$ هو المتفاعل المحد</b> و<b>$x_{\\max} = 0.030\\text{ mol}$</b>.<br/>
                      • <b>المعامل القاتل $z = 6$:</b> من $2\\text{Al} \\rightleftharpoons 2\\text{Al}^{3+} + 6e^-$ يكون <b>$n_{\\max}(e^-) = 6x_{\\max} = 0.180\\text{ mol}$</b>.<br/>
                      • <b>النتائج:</b> $Q_{\\max} = 0.180 \\times 96500 = 17\\,370\\text{ C}$؛ والمدة القصوى $\\Delta t_{\\max} = \\frac{17370}{0.500} = 34\\,740\\text{ s} = 9\\text{ h}\\; 39\\text{ min}$.<br/>
                      • النحاس المترسب: $\\Delta m(\\text{Cu}) = +3 x_{\\max} M(\\text{Cu}) = 3(0.030)(63.5) = +5.715\\text{ g}$ (وتُستهلك $1.62\\text{ g}$ من الألومنيوم).</p>
                    </div>
                  </details>
                </div>
              </div>

`);
