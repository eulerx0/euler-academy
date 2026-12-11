window.EulerAcademy.registerAxis('phys-12', 'p12-ax2', `

              <div class="space-y-6">
                <!-- 1. Kepler's Laws, Circular Satellite Mechanics & Geostationary Conditions -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-purple-500/15 text-purple-300 text-xs font-bold">1. قوانين كيبلر الثلاثة، تطبيق القانون الثاني لنيوتن على حركة قمر اصطناعي أو كوكب، والمدار الجيوساكن</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 62، 63 و 64</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-purple-500/30">
                      <b class="text-purple-400 text-sm block mb-1.5">🪐 أ) المراجع الغاليلية، التجاذب الكوني، وقوانين كيبلر الثلاثة:</b>
                      • <b>المرجعان الغاليليان المركزيان:</b> <b>المركزي الشمسي (Héliocentrique)</b> لدراسة الكواكب حول الشمس، و<b>المركزي الأرضي (Géocentrique)</b> لدراسة الأقمار الاصطناعية حول الأرض.<br/>
                      • <b>قانون التجاذب الكوني لنيوتن:</b> يخضع قمر كتلته $m_S$ على مسافة $r = R_T + h$ من مركز الأرض لقوة جاذبة مركزية (Centripète):<br/>
                      $$\\vec{F}_{T/S} = -G\\frac{M_T\\,m_S}{r^2}\\,\\vec{u}_{TS} = +G\\frac{M_T\\,m_S}{r^2}\\,\\vec{n}$$
                      • <b>قوانين كيبلر الثلاثة:</b><br/>
                      1) <b>قانون المدارات:</b> ترسم الكواكب مسارات إهليلجية تحتل الشمس إحدى بؤرتيها.<br/>
                      2) <b>قانون المساحات:</b> تكسح القطعة $[S_0 P]$ مساحات متساوية في مدد متساوية (حركة غير منتظمة في الإهليلج، منتظمة في الدائرة).<br/>
                      3) <b>قانون الأدوار:</b> يتناسب مربع الدور طرداً مع مكعب نصف المحور الكبير $a$ (أي $r$ في المدار الدائري): <b>$\\frac{T^2}{r^3} = \\text{Cte}$</b>.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🛰️ ب) الحركة الدائرية المنتظمة، $(v, T)$، والقمر الجيوساكن:</b>
                      • <b>الإسقاط في أساس فريني $(\\vec{u}, \\vec{n})$:</b> بما أن $m_S \\vec{a}_G = G\\frac{M_T m_S}{r^2}\\vec{n}$:<br/>
                      1) $a_T = \\frac{dv}{dt} = 0 \\implies v = \\text{Cte}$ (حركة <b>دائرية منتظمة</b>).<br/>
                      2) $a_N = \\frac{v^2}{r} = \\frac{G M_T}{r^2} \\implies$ <b>السرعة المدارية:</b><br/>
                      $$v = \\sqrt{\\frac{G\\,M_T}{r}} = \\sqrt{\\frac{G\\,M_T}{R_T + h}}$$
                      • <b>الدور المداري وإثبات كيبلر 3:</b> $T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{r^3}{G\\,M_T}} \\implies \\mathbf{\\frac{T^2}{r^3} = \\frac{4\\pi^2}{G\\,M_T}}$.<br/>
                      • <b>علاقة شدة الثقالة بالارتفاع:</b> عند السطح $g_0 = \\frac{G M_T}{R_T^2} \\implies G M_T = g_0 R_T^2$، وعند الارتفاع $h$: $g(h) = g_0\\left(\\frac{R_T}{R_T + h}\\right)^2$.<br/>
                      • <b>شروط القمر الساكن بالنسبة للأرض (Géostationnaire):</b> يدور في <b>مستوى خط الاستواء</b>، في <b>نفس منحى دوران الأرض</b>، وبدور <b>$T = T_T \\approx 24\\text{ h}$</b> ($h \\approx 36000\\text{ km}$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Circular Orbit in Frenet Frame & Orbital Equations Card -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardKeplerAndCircularSatellite">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 تمثيل مدار دائري حول الأرض $(R_T, h)$ في أساس فريني $(\\vec{u}, \\vec{n})$ وعلاقات كيبلر</span>
                      <span class="text-[11px] font-mono text-purple-400">r = RT + h | v = sqrt(G*MT/r) | T^2 / r^3 = 4pi^2 / (G*MT)</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP12Ax2F" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                          <marker id="arrP12Ax2V" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Circular Orbit around Planet T (x: 12..344) -->
                        <rect x="12" y="12" width="332" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="178" y="30" fill="#e9d5ff" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Orbite Circulaire &amp; Base de Frenet (u, n)</text>

                        <!-- Orbit circle (center 178, 134, r=76) -->
                        <circle cx="178" cy="134" r="76" fill="none" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="5,3"/>
                        <!-- Planet Earth T (r=28) -->
                        <circle cx="178" cy="134" r="28" fill="rgba(34,211,238,0.22)" stroke="#38bdf8" stroke-width="1.6"/>
                        <circle cx="178" cy="134" r="2.8" fill="#fde68a"/>
                        <text x="178" y="149" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">Terre (MT)</text>

                        <!-- Radius RT label + altitude h segment to bottom-right or left -->
                        <line x1="178" y1="134" x2="178" y2="162" stroke="#38bdf8" stroke-width="1.4"/>
                        <line x1="178" y1="134" x2="102" y2="134" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
                        <text x="126" y="128" fill="#cbd5e1" font-size="7.8" font-family="monospace" text-anchor="middle">r = RT + h</text>

                        <!-- Satellite S at top (178, 58) -->
                        <circle cx="178" cy="58" r="5" fill="#fbbf24" stroke="#ffffff" stroke-width="1.2"/>
                        <text x="164" y="54" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">S(mS)</text>

                        <!-- Tangent velocity vector v along u (right) -->
                        <line x1="178" y1="58" x2="246" y2="58" stroke="#22d3ee" stroke-width="2.2" marker-end="url(#arrP12Ax2V)"/>
                        <text x="252" y="61" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="start">v // u</text>

                        <!-- Centripetal gravitational force vector F along n (downward toward center) -->
                        <line x1="178" y1="58" x2="178" y2="98" stroke="#fb7185" stroke-width="2.2" marker-end="url(#arrP12Ax2F)"/>
                        <polyline points="178,66 186,66 186,58" fill="none" stroke="#94a3b8" stroke-width="1"/>
                        <text x="188" y="88" fill="#fda4af" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="start">FT/S // n</text>

                        <text x="178" y="222" fill="#a7f3d0" font-size="7.6" font-weight="bold" font-family="monospace" text-anchor="middle">Force centripete perp. a v =&gt; aT=0 =&gt; v=Cte</text>

                        <!-- Right Panel: Satellite & Kepler Formulas (x: 356..668) -->
                        <rect x="356" y="12" width="312" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="512" y="30" fill="#67e8f9" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Mecanique Orbitale (2BAC PC)</text>

                        <rect x="370" y="42" width="284" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <text x="512" y="57" fill="#67e8f9" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">1. Vitesse orbitale (indep. de mS):</text>
                        <text x="512" y="71" fill="#e2e8f0" font-size="7.4" font-family="monospace" text-anchor="middle">v = sqrt(G*MT / (RT+h)) = RT*sqrt(g0/(RT+h))</text>

                        <rect x="370" y="88" width="284" height="38" rx="7" fill="#0f172a" stroke="#c084fc" stroke-width="0.9"/>
                        <text x="512" y="103" fill="#e9d5ff" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">2. 3e Loi de Kepler:</text>
                        <text x="512" y="117" fill="#e2e8f0" font-size="7.5" font-family="monospace" text-anchor="middle">T^2 / r^3 = 4 * pi^2 / (G * MT) = Cte</text>

                        <rect x="370" y="134" width="284" height="40" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <text x="512" y="149" fill="#6ee7b7" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">3. Satellite geostationnaire:</text>
                        <text x="512" y="163" fill="#e2e8f0" font-size="7.3" font-family="monospace" text-anchor="middle">Plan equatorial + Meme sens + T = 24h</text>

                        <rect x="370" y="182" width="284" height="38" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <text x="512" y="197" fill="#fda4af" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">4. Attention altitude h vs rayon r:</text>
                        <text x="512" y="211" fill="#cbd5e1" font-size="7.4" font-family="monospace" text-anchor="middle">r = RT + h (tout en METRES et SECONDES)</text>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: الخلط بين شعاع المدار $r = R_T + h$ والارتفاع $h$</b>
                      في قانون التجاذب الكوني وأساس فريني، المسافة دائماً هي البعد عن <b>مركز الكوكب $r = R_T + h$</b>! عند استنتاج الارتفاع من الدور المداري، لا تنسَ طرح $R_T$ في آخر سطر: $h = r - R_T$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: الخلط بين كتلة الجاذب $M_T$ وكتلة القمر $m_S$</b>
                      تُختزل كتلة القمر $m_S$ من طرفي القانون الثاني لنيوتن! فالسرعة المدارية $v$ والدور $T$ والقانون الثالث لكيبلر $\\frac{4\\pi^2}{GM}$ تتعلق حصرياً بكتلة <b>الكوكب الجاذب $M_T$</b> وليس بكتلة القمر!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: غياب $G$ و $M_T$ في معطيات التمرين</b>
                      غالباً في البكالوريا يُعطى فقط $R_T$ وشدة الثقالة السطحية $g_0$! استبدل مباشرة <b>$G\\,M_T = g_0\\,R_T^2$</b> لإيجاد $v = R_T\\sqrt{\\frac{g_0}{R_T + h}}$ و $T = 2\\pi\\sqrt{\\frac{(R_T+h)^3}{g_0 R_T^2}}$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: إهمال تحويل الكيلومترات والساعات إلى نظام $\\mathrm{SI}$</b>
                      عند حساب $M_T = \\frac{4\\pi^2 r^3}{G T^2}$ أو مقارنة $\\frac{T^2}{r^3}$، حوّل حتماً $R_T, h$ من $\\text{km}$ إلى $\\text{m}$ (بالضرب في $10^3$)، والدور $T$ إلى <b>الثانية $\\text{s}$</b> قبل الرفع للقوى!
                    </div>
                  </div>
                </div>

                <!-- 3. Two Rigorous Worked Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6 space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="px-3 py-1 rounded-lg bg-purple-500/15 text-purple-300 text-xs font-bold">3. تطبيقان نموذجيان محلولان بسلم التنقيط الرسمي</span>
                    <span class="text-xs text-slate-400 font-mono">تحرير كامل — صفر ضياع للنقط</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-purple-400">تطبيق 1 (وطني نموذجي): إثبات الدائرية المنتظمة، $(v, T)$ بدلالة $g_0$، وفحص شرط الجيوساكن</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يدور قمر اصطناعي للاتصالات $(S)$ حول الأرض في مستوى خط الاستواء وفي نفس منحى دورانها على ارتفاع $h = 3.58 \\times 10^4\\text{ km}$ عن سطحها. نعطي: $R_T = 6.40 \\times 10^3\\text{ km}$ و $g_0 = 9.80\\text{ m}\\cdot\\text{s}^{-2}$.<br/>
                      <b>1.</b> بتطبيق القانون الثاني لنيوتن في المرجع المركزي الأرضي وفي أساس فريني، أثبت أن حركة $(S)$ دائرية منتظمة. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> عبّر عن السرعة $v$ والدور $T$ بدلالة $R_T$ و $h$ و $g_0$، ثم احسب قيمتيهما العدديتين. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> تحقق هل القمر $(S)$ جيوساكن (علماً أن دور الأرض $T_T \\approx 24\\text{ h}$). <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-purple-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-purple-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الدائرية المنتظمة (0.75 ن):</b> القوة الوحيدة هي $\\vec{F}_{T/S} = \\frac{G M_T m_S}{r^2}\\vec{n}$. إذن $\\vec{a}_G = \\frac{G M_T}{r^2}\\vec{n}$. بالإسقاط في أساس فريني: $a_T = \\frac{dv}{dt} = 0 \\implies v = \\text{Cte}$، و $a_N = \\frac{v^2}{r} = \\frac{GM_T}{r^2} \\implies r = \\frac{GM_T}{v^2} = \\text{Cte}$؛ فالحركة <b>دائرية منتظمة</b>.</p>
                      <p><b>2. التعبير والحساب بدلالة $g_0$ (1.00 ن):</b> $g_0 = \\frac{G M_T}{R_T^2} \\implies G M_T = g_0 R_T^2$. نضع $r = R_T + h = 6.40\\times 10^6 + 3.58\\times 10^7 = 4.22 \\times 10^7\\text{ m}$:<br/>
                      • <b>$v = R_T\\sqrt{\\frac{g_0}{R_T + h}} = 6.40\\times 10^6 \\sqrt{\\frac{9.80}{4.22\\times 10^7}} \\approx 3.08 \\times 10^3\\text{ m}\\cdot\\text{s}^{-1}$</b> ($3.08\\text{ km/s}$).<br/>
                      • <b>$T = \\frac{2\\pi(R_T+h)}{v} = \\frac{2\\pi \\times 4.22\\times 10^7}{3084} \\approx 8.60 \\times 10^4\\text{ s} \\approx 23.9\\text{ h} \\approx 24\\text{ h}$</b>.</p>
                      <p><b>3. القمر جيوساكن (0.50 ن):</b> يدور في مستوى الاستواء، في نفس منحى الأرض، ودوره $T \\approx 24\\text{ h} = T_T$، إذن القمر $(S)$ <b>ساكن بالنسبة للأرض (Géostationnaire)</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): إثبات القانون الثالث لكيبلر لتحديد كتلة كوكب المشتري $M_J$ ودور قمر ثانٍ</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يدور القمر الطبيعي «إيو» (Io) حول كوكب المشتري وفق مدار دائري شعاعه $r_1 = 4.22 \\times 10^8\\text{ m}$ بدور مداري $T_1 = 1.77\\text{ jours}$. نعطي $G = 6.67 \\times 10^{-11}\\text{ m}^3\\cdot\\text{kg}^{-1}\\cdot\\text{s}^{-2}$.<br/>
                      <b>1.</b> أثبت تعبير القانون الثالث لكيبلر $\\frac{T_1^2}{r_1^3} = \\frac{4\\pi^2}{G\\,M_J}$، ثم استنتج كتلة كوكب المشتري $M_J$. <span class="text-emerald-400 font-mono">(1.25 ن)</span><br/>
                      <b>2.</b> يدور قمر ثانٍ «أوروبا» (Europa) حول المشتري بشعاع مدار $r_2 = 6.71 \\times 10^8\\text{ m}$. احسب دوره المداري $T_2$ بالأيام. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-purple-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-purple-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. كيبلر 3 وحساب $M_J$ (1.25 ن):</b> من $v = \\frac{2\\pi r_1}{T_1} = \\sqrt{\\frac{G M_J}{r_1}}$، نربّع الطرفين: $\\frac{4\\pi^2 r_1^2}{T_1^2} = \\frac{G M_J}{r_1} \\implies$ <b>$\\frac{T_1^2}{r_1^3} = \\frac{4\\pi^2}{G\\,M_J}$</b>.<br/>
                      نحول $T_1 = 1.77 \\times 86400 = 1.529 \\times 10^5\\text{ s}$:<br/>
                      $$M_J = \\frac{4\\pi^2\\,r_1^3}{G\\,T_1^2} = \\frac{4\\pi^2 \\times (4.22\\times 10^8)^3}{6.67\\times 10^{-11} \\times (1.529\\times 10^5)^2} \\approx \\mathbf{1.90 \\times 10^{27}\\text{ kg}}$$</p>
                      <p><b>2. دور القمر الثاني $T_2$ (0.75 ن):</b> بتطبيق القانون الثالث لكيبلر على القمرين حول نفس الجاذب $M_J$:<br/>
                      $$\\frac{T_2^2}{r_2^3} = \\frac{T_1^2}{r_1^3} \\implies T_2 = T_1\\left(\\frac{r_2}{r_1}\\right)^{3/2} = 1.77 \\left(\\frac{6.71}{4.22}\\right)^{3/2} \\approx \\mathbf{3.55\\text{ jours}}$$</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">مضاعفة شعاع المدار الدائري 4 مرات ($r_2 = 4\\,r_1$) — السرعة والدور دون آلة حاسبة!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يدور قمر اصطناعي $(S_1)$ في مدار دائري شعاعه $r_1$ بسرعة $v_1$ ودور $T_1 = 90\\text{ min}$. إذا انتقل قمر $(S_2)$ إلى مدار دائري آخر شعاعه $r_2 = 4\\,r_1$:<br/>
                    أوجد بدقة النسبة $\\frac{v_2}{v_1}$ وقيمة الدور الجديد $T_2$ بالساعات!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• بما أن $v = \\sqrt{\\frac{G M_T}{r}}$: $\\frac{v_2}{v_1} = \\sqrt{\\frac{r_1}{r_2}} = \\sqrt{\\frac{1}{4}} =$ <b>$\\frac{1}{2}$</b> (تتقلص السرعة المدارية إلى النصف عند مضاعفة الشعاع $4$ مرات!).<br/>
                      • بالقانون الثالث لكيبلر: $\\frac{T_2^2}{r_2^3} = \\frac{T_1^2}{r_1^3} \\implies T_2 = T_1\\left(\\frac{r_2}{r_1}\\right)^{3/2} = 90\\text{ min} \\times (4)^{3/2} = 90 \\times 8 = 720\\text{ min} =$ <b>$12.0\\text{ h}$</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
