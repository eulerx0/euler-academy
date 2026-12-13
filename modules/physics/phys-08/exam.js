window.EulerAcademy.registerExam('phys-08', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°8 Physique (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°8 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°8 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في الذبذبات الحرة في دارة RLC متوالية (الأنظمة الثلاثة وراسم التذبذب، الدارة المثالية LC وشروطها البدئية، المنحنيات الطاقية، وصيانة الذبذبات $u_G = k\\cdot i$)
              </h3>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400 font-bold">
                المدة: ساعتان (2h00)
              </span>
              <span class="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">
                النقطة: 20.00 / 20
              </span>
            </div>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">
            <b>توجيهات منهجية (2BAC PC):</b> تُمثَّل التوترات في <b>اصطلاح مستقبل</b> لكل من $R$ و$C$ و$(L, r)$، و<b>اصطلاح مولد</b> لجهاز الصيانة $G$، مع إجبارية التحويل إلى وحدات النظام العالمي ($\\text{H}, \\text{F}, \\Omega, \\text{V}, \\text{A}, \\text{s}, \\text{J}$) وحسم إشارة الطور $\\varphi_0 \\in ]-\\pi, \\pi]$ بشدة التيار البدئي $i(0)$.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): أنظمة التذبذب في $RLC$، توصيل راسم التذبذب، والمشتقة عند $t=0^+$</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    ننجز التركيب التجريبي الممثل جانبه والمكوّن من مولد للتوتر المستمر $E = 10.0\\text{ V}$، قاطع تيار ذي موضعين $K$، مكثف سعته $C$، وشيعة معامل تحريضها $L = 0.25\\text{ H}$ ومقاومتها الداخلية $r = 10.0\\;\\Omega$، وموصل أومي مقاومته $R$ قابلة للضبط.
                  </p>
                  <p>
                    بعد شحن المكثف كلياً في الموضع (1)، نؤرجح القاطع إلى الموضع (2) عند $t = 0$ حيث نختار منحى التيار $i$ داخلاً إلى اللبوس $A$. عند ضبط $R = 40.0\\;\\Omega$ نحصل على نظام شبه دوري يتناقص وسعه وشبه دوره $T = \\pi\\text{ ms} \\approx 3.14\\text{ ms}$.
                  </p>
                </div>

                <!-- Inline SVG Card: 2-position RLC switch circuit with probes Y1(A), Y2(B), Masse M -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamPhys8Circuit" viewBox="0 0 420 205" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExP8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                      </marker>
                    </defs>
                    <rect width="420" height="205" rx="12" fill="#020617"/>

                    <!-- Left generator E loop -->
                    <polyline points="56,172 56,56 86,56" fill="none" stroke="#94a3b8" stroke-width="1.9"/>
                    <circle cx="56" cy="116" r="16" fill="#0f172a" stroke="#34d399" stroke-width="1.9"/>
                    <line x1="56" y1="100" x2="56" y2="132" stroke="#34d399" stroke-width="1.9"/>
                    <foreignObject x="2" y="105.7" width="44.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:10.56px;font-weight:700;" data-svg-math="E"></div></foreignObject>
                    <foreignObject x="42" y="79.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="+"></div></foreignObject>

                    <!-- Switch K & pos 1/2 -->
                    <circle cx="86" cy="56" r="2.8" fill="#34d399"/>
                    <text x="86" y="44" fill="#6ee7b7" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">1</text>
                    <circle cx="126" cy="48" r="2.8" fill="#fbbf24"/>
                    <foreignObject x="65" y="21.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="K"></div></foreignObject>
                    <circle cx="166" cy="56" r="2.8" fill="#22d3ee"/>
                    <text x="166" y="44" fill="#67e8f9" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">2</text>
                    <line x1="126" y1="48" x2="162" y2="55" stroke="#fbbf24" stroke-width="2.1"/>

                    <!-- Node A & Vertical Capacitor C at x=126 -->
                    <circle cx="126" cy="70" r="3" fill="#22d3ee"/>
                    <foreignObject x="142" y="62.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                    <foreignObject x="136" y="8.8" width="65.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#22d3ee;font-size:9.12px;font-weight:700;" data-svg-math="Y1 (A)"></div></foreignObject>
                    <polyline points="126,48 126,102" fill="none" stroke="#94a3b8" stroke-width="1.9"/>
                    <line x1="110" y1="102" x2="142" y2="102" stroke="#22d3ee" stroke-width="2.4"/>
                    <line x1="110" y1="112" x2="142" y2="112" stroke="#22d3ee" stroke-width="2.4"/>
                    <foreignObject x="52" y="97.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:10.08px;font-weight:700;" data-svg-math="C"></div></foreignObject>
                    <polyline points="126,112 126,172 56,172" fill="none" stroke="#94a3b8" stroke-width="1.9"/>

                    <!-- Top Current arrow i pointing left (entering A via pos 2) + Coil (L,r) -->
                    <line x1="220" y1="56" x2="192" y2="56" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrExP8)"/>
                    <foreignObject x="166" y="29.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="i"></div></foreignObject>
                    <polyline points="166,56 235,56" fill="none" stroke="#94a3b8" stroke-width="1.9"/>
                    <path d="M 235 56 A 11 13 0 0 1 257 56 A 11 13 0 0 1 279 56 A 11 13 0 0 1 301 56 A 11 13 0 0 1 323 56" fill="none" stroke="#38bdf8" stroke-width="2.3"/>
                    <text x="279" y="32" fill="#7dd3fc" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">(L, r)</text>

                    <!-- Right node B, Y2(B) and vertical Resistor R -->
                    <polyline points="323,56 360,56 360,86" fill="none" stroke="#94a3b8" stroke-width="1.9"/>
                    <circle cx="360" cy="70" r="3" fill="#a855f7"/>
                    <foreignObject x="378" y="62.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:9.6px;font-weight:700;" data-svg-math="B"></div></foreignObject>
                    <foreignObject x="346" y="33.8" width="72.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="Y2 (B)"></div></foreignObject>
                    <rect x="348" y="86" width="24" height="50" rx="3" fill="#0f172a" stroke="#fbbf24" stroke-width="1.9"/>
                    <foreignObject x="286" y="101.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:10.08px;font-weight:700;" data-svg-math="R"></div></foreignObject>
                    <polyline points="360,136 360,172 126,172" fill="none" stroke="#94a3b8" stroke-width="1.9"/>

                    <!-- Bottom Ground Masse M -->
                    <circle cx="242" cy="172" r="3.2" fill="#cbd5e1"/>
                    <line x1="242" y1="172" x2="242" y2="188" stroke="#94a3b8" stroke-width="1.7"/>
                    <line x1="230" y1="188" x2="254" y2="188" stroke="#94a3b8" stroke-width="2"/>
                    <line x1="235" y1="193" x2="249" y2="193" stroke="#94a3b8" stroke-width="1.6"/>
                    <foreignObject x="266" y="178.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e2e8f0;font-size:9.6px;font-weight:700;" data-svg-math="M"></div></foreignObject>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>أي مدخل في راسم التذبذب يعرض $u_C(t)$، وأيهما يتطلب تفعيل زر <b><code>INV</code></b> لمعاينة $+R\\,i(t)$؟ ثم أثبت المعادلة التفاضلية التي يحققها $u_C(t)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>فسّر لماذا يبدأ منحنى $u_C(t)$ بمماس أفقي عند $t = 0^+$، ثم احسب قيمة المشتقة $\\left.\\frac{di}{dt}\\right|_{0^+}$ بالـ $\\text{A}\\cdot\\text{s}^{-1}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>باعتبار الخمود ضعيفاً ($T \\approx T_0 = 2\\pi\\sqrt{LC}$)، بيّن أن $[T_0] = [T]$ بمعادلة الأبعاد ثم احسب سعة المكثف $C$ بالميكروفاراد ($\\mu\\text{F}$). <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>نعطي المقاومة الحرجة $R_c = 2\\sqrt{\\frac{L}{C}}$. نضبط الموصل الأومي الآن عند القيمة $R' = 1050\\;\\Omega$: ما اسم النظام المحصل عليه؟ علّل حسابياً! <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.50 نقط): الدارة المثالية $LC$ بشروط بدئية غير صفرية وحسم إشارة الطور $\\varphi_0$</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نهمل مقاومة الوشيعة ($r = 0$) في دارة مثالية $LC$ حيث $L = 0.20\\text{ H}$ و$C = 5.00\\;\\mu\\text{F}$. نختار أصلاً للتواريخ ($t = 0$) لحظةً يكون فيها التوتر بين مربطي المكثف <b>$u_C(0) = -6.00\\text{ V}$</b> وشدة التيار المار في الدارة <b>$i(0) = -40.0\\text{ mA}$</b>.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>أثبت المعادلة التفاضلية التي يحققها $u_C(t)$ وتحقّق أن الدالة $u_C(t) = U_m\\cos(\\omega_0 t + \\varphi_0)$ حلٌّ لها إذا كان $\\omega_0 = \\frac{1}{\\sqrt{LC}}$، ثم احسب $\\omega_0$ والدور الخاص $T_0$. <span class="font-mono text-amber-400 text-[11px]">(1.00 ن)</span></li>
                <li>أثبت انحفاظ الطاقة الكلية $E_T = \\frac{1}{2}Cu_C^2 + \\frac{1}{2}Li^2$ بالاشتقاق بالنسبة للزمن، ثم احسب $E_T$ والوسع الأقصى للتوتر $U_m$ والشدة القصوى $I_m$. <span class="font-mono text-amber-400 text-[11px]">(1.50 ن)</span></li>
                <li>حدّد بدقة الطور عند أصل التواريخ $\\varphi_0 \\in ]-\\pi, \\pi]$ مستعيناً بإشارة $u_C(0)$ وإشارة $i(0)$. <span class="font-mono text-amber-400 text-[11px]">(1.50 ن)</span></li>
                <li>اكتب التعبيرين العدديين لـ $u_C(t)$ و$i(t)$، ثم استنتج دون استعمال الدوال المثلثية القيمتين الممكنتين لـ $u_C(t_1)$ عندما تبلغ شدة التيار $|i(t_1)| = 30.0\\text{ mA}$. <span class="font-mono text-amber-400 text-[11px]">(1.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): استثمار المنحنيات الطاقية ($E_e$ و$E_T$) في دارة $RLC$ متوالية</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نفرّغ مكثفاً سعته $C = 25.0\\;\\mu\\text{F}$ مشحوناً تحت توتر بدئي $E$ في وشيعة $(L, r)$ وموصل أومي $R$. يمثل الشكل جانبه المنحنيين التجريبيين (1) و(2) لتطور الطاقة الكهربائية $E_e(t)$ والطاقة الكلية $E_T(t)$ للدارة.
                  </p>
                  <p>
                    نقرأ مبيانياً: عند $t=0$ تبلغ الطاقة $1.250\\text{ mJ}$، وعند اللحظة $t_1$ التي تنعدم فيها الطاقة الكهربائية لأول مرة تبلغ الطاقة الكلية $0.800\\text{ mJ}$، ثم تبلغ القمة التالية للطاقة الكهربائية عند $t_2 \\approx \\pi\\text{ ms} \\approx 3.14\\text{ ms}$ القيمة $0.550\\text{ mJ}$ (بينما يوافق $t = 2\\pi\\text{ ms} \\approx 6.28\\text{ ms}$ نهاية شبه الدور الأول).
                  </p>
                </div>

                <!-- Inline SVG Card: Curves (1) Ee(t) and (2) stepped ET(t) -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamPhys8Curves" viewBox="0 0 420 215" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExP8C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                      </marker>
                    </defs>
                    <rect width="420" height="215" rx="12" fill="#020617"/>
                    <line x1="40" y1="180" x2="398" y2="180" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP8C)"/>
                    <line x1="46" y1="188" x2="46" y2="26" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP8C)"/>

                    <foreignObject x="-10" y="16.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="E(mJ)"></div></foreignObject>
                    <text x="40" y="57" fill="#cbd5e1" font-size="8.5" font-family="monospace" text-anchor="end">1.25</text>
                    <text x="40" y="102" fill="#fde68a" font-size="8.5" font-family="monospace" text-anchor="end">0.80</text>
                    <text x="40" y="128" fill="#67e8f9" font-size="8.5" font-family="monospace" text-anchor="end">0.55</text>
                    <foreignObject x="345" y="184.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="t(ms)"></div></foreignObject>

                    <!-- Curves (1) Ee cyan and (2) ET amber -->
                    <polyline points="46.0,54.1 52.3,57.1 58.5,65.6 64.8,78.6 71.0,94.9 77.3,112.8 83.5,130.7 89.8,147.3 96.0,161.2 102.3,171.6 108.5,177.9 114.8,180.0 121.1,178.3 127.3,173.2 133.6,165.8 139.8,156.9 146.1,147.7 152.3,139.2 158.6,132.2 164.8,127.3 171.1,124.9 177.3,125.3 183.6,128.1 189.9,133.2 196.1,139.9 202.4,147.5 208.6,155.5 214.9,163.1 221.1,169.6 227.4,174.8 233.6,178.3 239.9,179.9 246.1,179.7 252.4,178.0 258.7,175.1 264.9,171.4 271.2,167.3 277.4,163.4 283.7,160.1 289.9,157.5 296.2,156.1 302.4,155.8 308.7,156.7 314.9,158.5 321.2,161.2 327.5,164.5 333.7,168.0 340.0,171.4 346.2,174.5 352.5,177.0 358.7,178.8 365.0,179.8 371.2,180.0 377.5,179.5 383.7,178.4 390.0,176.8" fill="none" stroke="#22d3ee" stroke-width="2.2"/>
                    <polyline points="46.0,54.1 52.3,54.2 58.5,54.7 64.8,56.0 71.0,58.4 77.3,61.9 83.5,66.6 89.8,72.2 96.0,78.6 102.3,85.5 108.5,92.4 114.8,99.2 121.1,105.4 127.3,110.9 133.6,115.5 139.8,119.0 146.1,121.6 152.3,123.3 158.6,124.2 164.8,124.7 171.1,124.7 177.3,124.8 183.6,124.9 189.9,125.3 196.1,126.2 202.4,127.6 208.6,129.4 214.9,131.8 221.1,134.5 227.4,137.4 233.6,140.5 239.9,143.5 246.1,146.3 252.4,148.8 258.7,151.0 264.9,152.7 271.2,154.0 277.4,154.9 283.7,155.4 289.9,155.7 296.2,155.8 302.4,155.8 308.7,155.8 314.9,155.9 321.2,156.2 327.5,156.7 333.7,157.5 340.0,158.4 346.2,159.6 352.5,160.8 358.7,162.2 365.0,163.5 371.2,164.8 377.5,165.9 383.7,166.9 390.0,167.8" fill="none" stroke="#fbbf24" stroke-width="2.4"/>

                    <!-- Dashed projection lines for t1=1.72ms & t2=3.14ms -->
                    <line x1="115" y1="99.4" x2="115" y2="180" stroke="#fde68a" stroke-width="1" stroke-dasharray="3,3"/>
                    <line x1="46" y1="99.4" x2="115" y2="99.4" stroke="#fde68a" stroke-width="1" stroke-dasharray="3,3"/>
                    <circle cx="115" cy="99.4" r="2.8" fill="#fbbf24"/>

                    <line x1="173.4" y1="124.8" x2="173.4" y2="180" stroke="#22d3ee" stroke-width="1" stroke-dasharray="3,3"/>
                    <line x1="46" y1="124.8" x2="173.4" y2="124.8" stroke="#22d3ee" stroke-width="1" stroke-dasharray="3,3"/>
                    <circle cx="173.4" cy="124.8" r="2.8" fill="#22d3ee"/>

                    <line x1="300.8" y1="155.8" x2="300.8" y2="180" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>

                    <text x="115" y="195" fill="#fde68a" font-size="8.5" font-family="monospace" text-anchor="middle">t1</text>
                    <text x="173.4" y="195" fill="#67e8f9" font-size="8.5" font-family="monospace" text-anchor="middle">3.14ms</text>
                    <text x="300.8" y="195" fill="#94a3b8" font-size="8.5" font-family="monospace" text-anchor="middle">6.28ms</text>

                    <!-- Clean sky legend top right -->
                    <foreignObject x="289.5" y="26.4" width="85.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="(2) \\text{ET}(t)"></div></foreignObject>
                    <foreignObject x="289.5" y="42.4" width="85.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="(1) Ee(t)"></div></foreignObject>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>انسب كل منحنى للطاقة الموافقة له مع التعليل، ثم حدّد قيمة التوتر البدئي $E$ وقيمة شبه الدور $T$ (انتبه لفخ نصف الدور في منحنيات الطاقة!). <span class="font-mono text-emerald-400 text-[11px]">(1.25 ن)</span></li>
                <li>باعتبار $T \\approx T_0$، احسب معامل التحريض الذاتي $L$ للوشيعة بالميلي هنري ($\\text{mH}$). <span class="font-mono text-emerald-400 text-[11px]">(1.25 ن)</span></li>
                <li>احسب الطاقة المبددة بمفعول جول $E_J$ على $[0, t_2]$، واستنتج شدة التيار $|i(t_1)|$ بالميلي أمبير ($\\text{mA}$). <span class="font-mono text-emerald-400 text-[11px]">(1.25 ن)</span></li>
                <li>أثبت التعبير $\\frac{dE_T}{dt} = -R_T\\,i^2$ وفسّر ظهور المماسات الأفقية في المنحنى (2) عند $t=0$ و$t_2 = 3.14\\text{ ms}$ و$t = 6.28\\text{ ms}$. <span class="font-mono text-emerald-400 text-[11px]">(1.25 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.00 نقط): صيانة الذبذبات بـ $u_G = k\\cdot i$، تعيين $(r, L)$، وحصيلة قدرة الصيانة</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نشحن مكثفاً سعته $C = 25.0\\;\\mu\\text{F}$ تحت توتر $E = 8.00\\text{ V}$ ثم نفرّغه عبر وشيعة $(L, r)$ وموصل أومي $R = 30.0\\;\\Omega$.<br/>
                • <b>المرحلة 1 (دون صيانة):</b> ينخفض التوتر بين مربطي المكثف من $E = 8.00\\text{ V}$ عند $t = 0$ إلى $U_1 = 6.00\\text{ V}$ عند نهاية شبه الدور الأول ($t = T$).<br/>
                • <b>المرحلة 2 (مع جهاز الصيانة):</b> ندرج على التوالي مع الدارة نفسها جهاز صيانة يزوّد الدارة بتوتر $u_G(t) = k\\cdot i(t)$. نحصل على تذبذبات جيبية وسعها ثابت $U_m = 8.00\\text{ V}$ ودورها المضبوط $T_0 = 4\\pi\\text{ ms} \\approx 12.57\\text{ ms}$ عند القيمة <b>$k = k_0 = 42.0\\;\\Omega$</b>.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>في المرحلة 1، احسب الطاقة الكلية البدئية $E_T(0)$ والطاقة عند نهاية شبه الدور الأول $E_T(T)$، ثم استنتج الطاقة المبددة بمفعول جول $E_J$. <span class="font-mono text-purple-400 text-[11px]">(1.25 ن)</span></li>
                <li>في المرحلة 2، أثبت المعادلة التفاضلية بدلالة $u_C(t)$ ثم استنتج المقاومة الداخلية $r$ للوشيعة ومعامل تحريضها الذاتي $L$. <span class="font-mono text-purple-400 text-[11px]">(1.50 ن)</span></li>
                <li>احسب الشدة القصوى للتيار $I_m$ في الدارة المصانة وتحقّق من أن $\\frac{1}{2}L I_m^2 = \\frac{1}{2}C U_m^2$. <span class="font-mono text-purple-400 text-[11px]">(1.25 ن)</span></li>
                <li>أثبت أن $\\frac{dE_T}{dt} = (k_0 - R_T)i^2 = 0$ (تعويض آني)، ثم احسب القدرة المتوسطة الممنوحة من جهاز الصيانة $\\mathcal{P}_{G,\\text{moy}} = \\frac{1}{2}k_0 I_m^2$ والطاقة $E_G$ التي يوفرها المولد خلال دور واحد $T_0$ (مستعيناً بمتوسط $\\sin^2(\\omega_0 t) = \\frac{1}{2}$). <span class="font-mono text-purple-400 text-[11px]">(1.00 ن)</span></li>
              </ol>
            </div>
          </div>

          <!-- Collapsible Master Solution & Marking Scheme -->
          <div class="border border-amber-500/30 rounded-2xl overflow-hidden bg-slate-950/90 mt-6">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('phys8-master-solution', this);" class="w-full text-right p-4 sm:p-5 bg-gradient-to-r from-amber-500/20 via-slate-900 to-cyan-500/20 hover:from-amber-500/30 text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-between transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys8-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. توصيل راسم التذبذب والمعادلة التفاضلية (1.25 ن):</b><br/>
                  • يدخل $i$ إلى اللبوس $A$ فيكون $u_C = u_{AM} = u_{Y_1}$ (مدخل $Y_1$ مباشرة). أما عبر $R$ فيسري $i$ من الهيكل $M$ نحو $B$، لذا $u_R = u_{MB} = -u_{BM} = -u_{Y_2}$؛ ومنه <b>يجب تفعيل زر <code>INV</code> على المدخل $Y_2$</b> لمعاينة $+R\\,i(t)$.<br/>
                  • قانون إضافية التوترات في الحلقة المغلقة: $u_C + u_L + u_R = 0 \\implies u_C + L\\frac{di}{dt} + (R+r)i = 0$؛ ومع $i = C\\frac{du_C}{dt}$ و$R_T = R+r$ نجد:<br/>
                  $$\\frac{d^2 u_C}{dt^2} + \\frac{R_T}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$$ <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. المماس الأفقي والمشتقة $\\left.\\frac{di}{dt}\\right|_{0^+}$ (1.25 ن):</b><br/>
                  • عند $t=0^+$ تفرض الوشيعة اتصال التيار: $i(0^+) = i(0^-) = 0$؛ وبما أن $i = C\\frac{du_C}{dt}$ فإن <b>$\\left.\\frac{du_C}{dt}\\right|_{0^+} = \\frac{i(0^+)}{C} = 0$</b> (مماس أفقي).<br/>
                  • وعند $t=0^+$: $u_C(0^+) = E = 10.0\\text{ V}$ و$u_R(0^+) + r i(0^+) = 0$؛ لذا من إضافية التوترات: $L\\left.\\frac{di}{dt}\\right|_{0^+} = -E \\implies$ <b>$\\left.\\frac{di}{dt}\\right|_{0^+} = -\\frac{10.0}{0.25} = -40.0\\text{ A}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. معادلة الأبعاد وحساب $C$ (1.00 ن):</b><br/>
                  • $[L] = \\frac{[U][T]}{[I]}$ و$[C] = \\frac{[I][T]}{[U]} \\implies [T_0] = ([L][C])^{1/2} = ([T]^2)^{1/2} = [T]$ (الثانية $\\text{s}$).<br/>
                  • $C = \\frac{T_0^2}{4\\pi^2 L} = \\frac{(\\pi\\times 10^{-3})^2}{4\\pi^2 \\times 0.25} = 1.00\\times 10^{-6}\\text{ F} =$ <b>$1.00\\;\\mu\\text{F}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>4. مقارنة $R'_T$ مع $R_c$ (1.00 ن):</b><br/>
                  • $R_c = 2\\sqrt{\\frac{0.25}{1.00\\times 10^{-6}}} = 2\\times 500 = 1000\\;\\Omega$.<br/>
                  • المقاومة الكلية الجديدة $R'_T = R' + r = 1050 + 10.0 = 1060\\;\\Omega \\gt R_c \\implies$ <b>يزول التذبذب ويصبح النظام لا دورياً</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلة التفاضلية، النبض $\\omega_0$ والدور الخاص $T_0$ (1.00 ن):</b><br/>
                  $u_L + u_C = 0 \\implies \\frac{d^2 u_C}{dt^2} + \\frac{1}{LC}u_C = 0$. بتعويض $u_C(t)$ ومشتقتها الثانية $-\\omega_0^2 u_C(t)$: <b>$\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.20\\times 5.00\\times 10^{-6}}} = 1000\\text{ rad}\\cdot\\text{s}^{-1}$</b>، ومنه <b>$T_0 = \\frac{2\\pi}{\\omega_0} = 2\\pi\\text{ ms} \\approx 6.28\\text{ ms}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. انحفاظ $E_T$ وحساب $E_T, U_m, I_m$ (1.50 ن):</b><br/>
                  • $\\frac{dE_T}{dt} = C u_C\\frac{du_C}{dt} + L i\\frac{di}{dt} = i\\left(u_C + L\\frac{di}{dt}\\right) = 0 \\implies E_T = \\text{cte}$.<br/>
                  • عند $t=0$: $E_T = \\frac{1}{2}(5.00\\times 10^{-6})(-6.00)^2 + \\frac{1}{2}(0.20)(-0.040)^2 = 0.090 + 0.160 =$ <b>$0.250\\text{ mJ}$</b>.<br/>
                  • $U_m = \\sqrt{\\frac{2E_T}{C}} = \\sqrt{\\frac{0.500\\times 10^{-3}}{5.00\\times 10^{-6}}} =$ <b>$10.0\\text{ V}$</b>؛ و$I_m = \\sqrt{\\frac{2E_T}{L}} = \\sqrt{\\frac{0.500\\times 10^{-3}}{0.20}} =$ <b>$50.0\\text{ mA}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. حسم الطور البدئي $\\varphi_0$ (1.50 ن):</b><br/>
                  • $u_C(0) = U_m\\cos\\varphi_0 \\implies \\cos\\varphi_0 = \\frac{-6.00}{10.0} = -0.60 \\lt 0$.<br/>
                  • من $i(t) = -C\\omega_0 U_m\\sin(\\omega_0 t + \\varphi_0) = -I_m\\sin(\\omega_0 t + \\varphi_0)$: عند $t=0$: $i(0) = -I_m\\sin\\varphi_0 = -40.0\\text{ mA} \\implies \\sin\\varphi_0 = +\\frac{40.0}{50.0} = +0.80 \\gt 0$.<br/>
                  • في الربع الثاني ($\\cos\\varphi_0 \\lt 0$ و$\\sin\\varphi_0 \\gt 0$): <b>$\\varphi_0 = \\pi - \\arccos(0.60) \\approx +2.214\\text{ rad}$</b> ($+126.9^\\circ$). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. التعابير العددية و$u_C(t_1)$ بانحفاظ الطاقة (1.50 ن):</b><br/>
                  • $u_C(t) = 10.0\\cos(10^3 t + 2.214)$ (بـ $\\text{V}$)، و$i(t) = -0.050\\sin(10^3 t + 2.214)$ (بـ $\\text{A}$).<br/>
                  • عند $|i(t_1)| = 30.0\\text{ mA}$: $E_m(t_1) = \\frac{1}{2}(0.20)(0.030)^2 = 0.090\\text{ mJ} \\implies E_e(t_1) = 0.250 - 0.090 = 0.160\\text{ mJ}$؛ ومنه <b>$u_C(t_1) = \\pm\\sqrt{\\frac{2\\times 0.160\\times 10^{-3}}{5.00\\times 10^{-6}}} = \\pm 8.00\\text{ V}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. التعرف على المنحنيين، $E$، و$T$ (1.25 ن):</b><br/>
                  • المنحنى <b>(2) هو $E_T(t)$</b> لأنه يتناقص رتيباً سُلّمياً ودائماً $\\ge$ المنحنى (1)؛ والمنحنى <b>(1) هو $E_e(t)$</b> لأنه يتذبذب وينعدم دورياً كل نصف شبه دور.<br/>
                  • $E_T(0) = \\frac{1}{2}C E^2 = 1.250\\text{ mJ} \\implies E = \\sqrt{\\frac{2\\times 1.250\\times 10^{-3}}{25.0\\times 10^{-6}}} =$ <b>$10.0\\text{ V}$</b>.<br/>
                  • المسافة بين ذروتين متتاليتين لـ $E_e$ تساوي <b>$\\frac{T}{2}$ وليس $T$</b>؛ إذن $T = 2\\times 3.14 = 6.28\\text{ ms} = 2\\pi\\text{ ms}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. معامل التحريض $L$ (1.25 ن):</b><br/>
                  $T \\approx T_0 = 2\\pi\\sqrt{LC} \\implies L = \\frac{T_0^2}{4\\pi^2 C} = \\frac{(2\\pi\\times 10^{-3})^2}{4\\pi^2\\times 25.0\\times 10^{-6}} = 0.040\\text{ H} =$ <b>$40.0\\text{ mH}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. الطاقة المبددة $E_J$ وشدة التيار $|i(t_1)|$ (1.25 ن):</b><br/>
                  • على $[0, t_2]$: $E_J = E_T(0) - E_T(t_2) = 1.250 - 0.550 =$ <b>$0.700\\text{ mJ}$</b>.<br/>
                  • عند $t_1$ حيث $E_e(t_1) = 0$: تتحول كل الطاقة الكلية إلى مغنطيسية $E_m(t_1) = E_T(t_1) = 0.800\\text{ mJ} = \\frac{1}{2}L i(t_1)^2 \\implies$ <b>$|i(t_1)| = \\sqrt{\\frac{2\\times 0.800\\times 10^{-3}}{0.040}} = 0.200\\text{ A} = 200\\text{ mA}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. تعبير $\\frac{dE_T}{dt}$ وتفسير المماسات الأفقية (1.25 ن):</b><br/>
                  $\\frac{dE_T}{dt} = i(u_C + L\\frac{di}{dt}) = -R_T i^2 \\le 0$. عند $t=0$ و$t_2$ و$T$ يبلغ $u_C$ قيمة قصوى فتنعدم مشتقته ($\\frac{du_C}{dt}=0 \\implies i=0$) وبالتالي تنعدم $\\frac{dE_T}{dt} = 0$ مبرزة مماسات أفقية سُلّمية. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الطاقة المبددة بجول في المرحلة 1 (1.25 ن):</b><br/>
                  عند $t=0$ و$t=T$ يكون $i=0$: $E_T(0) = \\frac{1}{2}(25.0\\times 10^{-6})(8.00)^2 =$ <b>$0.800\\text{ mJ}$</b>، و$E_T(T) = \\frac{1}{2}(25.0\\times 10^{-6})(6.00)^2 =$ <b>$0.450\\text{ mJ}$</b>؛ ومنه <b>$E_J = 0.800 - 0.450 = 0.350\\text{ mJ}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. معادلة الصيانة، $r$، و$L$ (1.50 ن):</b><br/>
                  • $u_C + u_L + u_R = u_G \\implies \\frac{d^2 u_C}{dt^2} + \\frac{R+r-k}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$.<br/>
                  • عند تحقق الصيانة ($k_0 = 42.0\\;\\Omega$): $R + r - k_0 = 0 \\implies r = 42.0 - 30.0 =$ <b>$12.0\\;\\Omega$</b>.<br/>
                  • $L = \\frac{T_0^2}{4\\pi^2 C} = \\frac{(4\\pi\\times 10^{-3})^2}{4\\pi^2\\times 25.0\\times 10^{-6}} = 0.160\\text{ H} =$ <b>$160\\text{ mH}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. الشدة القصوى $I_m$ وانحفاظ $E_T$ (1.25 ن):</b><br/>
                  $I_m = U_m\\sqrt{\\frac{C}{L}} = 8.00\\sqrt{\\frac{25.0\\times 10^{-6}}{0.160}} = 8.00\\times\\frac{5\\times 10^{-3}}{0.40} =$ <b>$0.100\\text{ A} = 100\\text{ mA}$</b>؛ ونتحقق: $\\frac{1}{2}(0.160)(0.100)^2 = 0.800\\text{ mJ} = \\frac{1}{2}C U_m^2$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. القدرة المتوسطة وطاقة الصيانة خلال دور $T_0$ (1.00 ن):</b><br/>
                  • باشتقاق $E_T$ مع $u_C + L\\frac{di}{dt} = (k_0 - R_T)i$: <b>$\\frac{dE_T}{dt} = (k_0 - R_T)i^2 = 0$</b> (بما أن $k_0 = R_T$).<br/>
                  • $\\mathcal{P}_{G,\\text{moy}} = \\frac{1}{2}k_0 I_m^2 = \\frac{1}{2}(42.0)(0.100)^2 = 0.210\\text{ W}$؛ والطاقة الممنوحة خلال دور $T_0$: <b>$E_G = \\mathcal{P}_{G,\\text{moy}} \\cdot T_0 = 0.210\\times 4\\pi\\times 10^{-3} = 0.84\\pi\\text{ mJ} \\approx 2.64\\text{ mJ}$</b> (تساوي بالضبط الطاقة المبددة بمفعول جول خلال دور واحد!). <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
