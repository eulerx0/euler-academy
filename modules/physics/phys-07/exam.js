window.EulerAcademy.registerExam('phys-07', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°7 Physique (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°7 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°7 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في ثنائي القطب RL (تعيين $(L, r)$ بإشارة مثلثية، المعادلة التفاضلية لـ $u_R$، الاستخطاط $\\ln i$، والصمام الحر والطاقة المغنطيسية)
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
            <b>توجيهات منهجية (2BAC PC):</b> تُمثَّل التوترات دائماً في <b>اصطلاح مستقبل</b> للوشيعة والموصلات الأومية ما لم يُنص على خلاف ذلك، مع إجبارية التحويل إلى وحدات النظام العالمي ($\\text{H}, \\Omega, \\text{V}, \\text{A}, \\text{s}, \\text{J}$) قبل كل حساب عددي.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): تحديد مميزتي الوشيعة الحقيقية $(r, L)$ بالنظام المستمر والتيار المثلثي</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نركّب على التوالي وشيعة حقيقية $(L, r)$ وموصلاً أومياً مقاومته $R_0 = 50.0\\;\\Omega$.<br/>
                • <b>التجربة (أ — نظام مستمر):</b> نغذّي المجموعة بتوتر مستمر؛ فيقيس الفولطمتر توتراً $U_{R_0} = 7.50\\text{ V}$ بين مربطي $R_0$ وتوتراً $U_{L,\\text{perm}} = 1.80\\text{ V}$ بين مربطي الوشيعة.<br/>
                • <b>التجربة (ب — تيار مثلثي):</b> نطبّق بواسطة $GBF$ تياراً مثلثياً دورياً دوره $T = 12.0\\text{ ms}$، يتزايد خطياً من $i(0) = -60.0\\text{ mA}$ إلى $i(6.0\\text{ ms}) = +60.0\\text{ mA}$ ثم يتناقص خطياً نحو $-60.0\\text{ mA}$ عند $t = 12.0\\text{ ms}$. نقيس عند منتصف الشوط الصاعد ($t = 3.0\\text{ ms}$) التوتر $u_L = +6.00\\text{ V}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>مثّل الوشيعة في اصطلاح مستقبل واكتب تعبير $u_L(t)$، ثم احسب المقاومة الداخلية $r$ انطلاقاً من معطيات التجربة (أ). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>بيّن لماذا ينعدم التيار عند $t = 3.0\\text{ ms}$ في التجربة (ب)، ثم احسب $\\frac{di}{dt}$ على $[0, 6.0\\text{ ms}[$ واستنتج معامل التحريض الذاتي $L$ بالميلي هنري ($\\text{mH}$). <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>احسب $u_L(0^+)$، $u_L(6.0\\text{ ms}^-)$، و$u_L(6.0\\text{ ms}^+)$، ثم حدّد قفزة التوتر $\\Delta u_L$ عند $t = 6.0\\text{ ms}$ وعلّل سبب عدم قفز $i(t)$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.50 نقط): إقامة التيار بدلالة $u_R(t)$، معادلة الأبعاد، وضبط راسم التذبذب</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    يتألف التركيب الكهربائي الممثل جانبه على التوالي من مولد مؤمثل للتوتر المستمر $E = 15.0\\text{ V}$، قاطع تيار $K$، وشيعة حقيقية $(L, r)$ موصولة بين $A$ و$M$، وموصل أومي مقاومته $R = 48.0\\;\\Omega$ موصول بين $M$ و$B$.
                  </p>
                  <p>
                    نغلق القاطع $K$ عند $t = 0$ (علماً أن الدارة كانت مفتوحة قبله). في النظام الدائم يستقر التوتر بين مربطي الموصل الأومي عند $U_{R,\\infty} = 12.0\\text{ V}$، ويقطع المماس لمنحنى $u_R(t)$ عند $t = 0$ المقارب الأفقي عند اللحظة $t = 8.0\\text{ ms}$.
                  </p>
                </div>

                <!-- Inline SVG Card: Series RL circuit with Coil(L,r), R, Masse M & Y1/Y2 -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamPhys7Circuit" viewBox="0 0 420 205" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExP7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                      </marker>
                    </defs>
                    <rect width="420" height="205" rx="12" fill="#020617"/>

                    <!-- Main Loop -->
                    <polyline points="58,52 135,52" fill="none" stroke="#94a3b8" stroke-width="2"/>
                    <!-- Inductor Coils from x=135 to x=235 on top y=52 -->
                    <path d="M 135 52 A 12.5 14 0 0 1 160 52 A 12.5 14 0 0 1 185 52 A 12.5 14 0 0 1 210 52 A 12.5 14 0 0 1 235 52" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
                    <polyline points="235,52 360,52 360,76" fill="none" stroke="#94a3b8" stroke-width="2"/>
                    <rect x="348" y="76" width="24" height="52" rx="3" fill="#0f172a" stroke="#fbbf24" stroke-width="2"/>
                    <polyline points="360,128 360,156 58,156 58,120" fill="none" stroke="#94a3b8" stroke-width="2"/>
                    <line x1="58" y1="84" x2="58" y2="52" stroke="#94a3b8" stroke-width="2"/>

                    <!-- Generator E on left x=58 -->
                    <circle cx="58" cy="102" r="18" fill="#0f172a" stroke="#34d399" stroke-width="2"/>
                    <line x1="58" y1="84" x2="58" y2="120" stroke="#34d399" stroke-width="2"/>
                    <foreignObject x="2" y="91.7" width="48.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:10.56px;font-weight:700;" data-svg-math="E"></div></foreignObject>
                    <foreignObject x="45" y="65.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="+"></div></foreignObject>

                    <!-- Switch K on top left -->
                    <rect x="76" y="42" width="32" height="20" fill="#020617"/>
                    <circle cx="78" cy="52" r="2.5" fill="#cbd5e1"/>
                    <circle cx="106" cy="52" r="2.5" fill="#cbd5e1"/>
                    <line x1="78" y1="52" x2="104" y2="42" stroke="#fbbf24" stroke-width="2.2"/>
                    <foreignObject x="52" y="20.4" width="80.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:10.08px;font-weight:700;" data-svg-math="K"></div></foreignObject>

                    <!-- Current arrow i -->
                    <line x1="112" y1="52" x2="128" y2="52" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrExP7)"/>
                    <foreignObject x="80" y="57.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="i"></div></foreignObject>

                    <!-- Nodes A, M, B -->
                    <circle cx="132" cy="52" r="3" fill="#22d3ee"/>
                    <foreignObject x="92" y="25.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                    <text x="185" y="28" fill="#7dd3fc" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">(L, r)</text>

                    <circle cx="282" cy="52" r="3.5" fill="#cbd5e1"/>
                    <foreignObject x="242" y="25.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:9.6px;font-weight:700;" data-svg-math="M"></div></foreignObject>
                    <line x1="282" y1="52" x2="282" y2="82" stroke="#94a3b8" stroke-width="1.8"/>
                    <line x1="270" y1="82" x2="294" y2="82" stroke="#94a3b8" stroke-width="2"/>
                    <line x1="274" y1="87" x2="290" y2="87" stroke="#94a3b8" stroke-width="1.6"/>
                    <line x1="278" y1="92" x2="286" y2="92" stroke="#94a3b8" stroke-width="1.4"/>

                    <!-- Labels R, B & Oscilloscope probes -->
                    <foreignObject x="284" y="91.7" width="50.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:10.56px;font-weight:700;" data-svg-math="R"></div></foreignObject>
                    <circle cx="360" cy="156" r="3" fill="#a855f7"/>
                    <foreignObject x="380" y="147.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:9.6px;font-weight:700;" data-svg-math="B"></div></foreignObject>

                    <foreignObject x="92" y="5.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#22d3ee;font-size:9.12px;font-weight:700;" data-svg-math="Y1 (A)"></div></foreignObject>
                    <foreignObject x="320" y="169.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="Y2 (B)"></div></foreignObject>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>أثبت المعادلة التفاضلية التي يحققها التوتر <b>$u_R(t)$</b> ثم حدّد تعبير حله بدلالة $E, R, R_T = R+r$ و$\\tau = \\frac{L}{R+r}$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>انطلاقاً من معطيات النظام الدائم والمماس، احسب $I_0$، المقاومة الداخلية $r$، ومعامل التحريض $L$، مع التحقق من بُعد $\\tau$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>احسب قيمة توتر الوشيعة $u_L(t)$ عند اللحظات $t=0^+$، $t=\\tau$، وفي النظام الدائم $u_{L,\\infty}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>بيّن أي توتر يعرضه كل من المدخلين $Y_1$ و$Y_2$، واذكر الزر الواجب تفعيله في راسم التذبذب لمعاينة $u_R(t)$ بإشارة موجبة. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): انقطاع التيار عبر صمام حر، الاستخطاط $\\ln i(t)$، ومنحنى الطاقة $E_m(t)$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-6 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    انطلاقاً من النظام الدائم السابق ($I_0 = 0.250\\text{ A}$، الوشيعة $L = 0.48\\text{ H}, r = 12.0\\;\\Omega$) نفتح القاطع عند أصل جديد للتواريخ $t = 0$؛ فيمر التيار عبر <b>صمام ثنائي حر مثالي $D$</b> وموصل أومي مقاومته $R'$ بحيث تكون المقاومة الكلية للحلقة $R_T' = R' + r$.
                  </p>
                  <p>
                    يتيح تتبع الانقطاع الحصول على المستقيم $\\ln i(t) = -250\\,t - 1.3863$ ($i$ بالأمبير و$t$ بالثانية) ومنحنى الطاقة $E_m(t)$ الممثلين جانبه، حيث $E_{m,0} = 15.0\\text{ mJ}$ ويقطع مماس $t=0$ محور الزمن في $t_M = 2.00\\text{ ms}$.
                  </p>
                </div>

                <!-- Inline SVG Card: ln(i) linear decay & Em(t) with tangent at tau'/2 -->
                <div class="lg:col-span-6 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamPhys7Curves" viewBox="0 0 440 200" direction="ltr" style="direction: ltr;" class="w-full max-w-[420px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExP7C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                      </marker>
                    </defs>
                    <rect width="440" height="200" rx="12" fill="#020617"/>

                    <!-- Left subplot: ln(i) vs t(ms), negative vertical values downward from axis y=34 -->
                    <rect x="10" y="10" width="204" height="180" rx="8" fill="#0f172a" stroke="#1e293b"/>
                    <line x1="42" y1="36" x2="202" y2="36" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP7C)"/>
                    <line x1="50" y1="172" x2="50" y2="20" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP7C)"/>
                    <foreignObject x="143" y="17.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="t(ms)"></div></foreignObject>
                    <foreignObject x="-6" y="167.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="\\ln i"></div></foreignObject>

                    <line x1="50" y1="74" x2="184" y2="150" stroke="#34d399" stroke-width="2.4"/>
                    <circle cx="50" cy="74" r="3.5" fill="#34d399"/>
                    <text x="58" y="69" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace">-1.3863</text>
                    <circle cx="184" cy="150" r="3.5" fill="#fbbf24"/>
                    <line x1="184" y1="150" x2="184" y2="36" stroke="#fbbf24" stroke-dasharray="3,2"/>
                    <foreignObject x="79" y="131.8" width="97.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="(8.0 ; -3.39)"></div></foreignObject>

                    <!-- Right subplot: Em(t) vs t(ms) -->
                    <rect x="224" y="10" width="206" height="180" rx="8" fill="#0f172a" stroke="#1e293b"/>
                    <line x1="254" y1="166" x2="420" y2="166" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP7C)"/>
                    <line x1="264" y1="174" x2="264" y2="24" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP7C)"/>
                    <foreignObject x="363" y="171.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="t(ms)"></div></foreignObject>
                    <text x="256" y="30" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">Em</text>

                    <polyline points="264.0,44.0 270.0,66.1 276.0,84.2 282.0,99.0 288.0,111.2 294.0,121.1 300.0,129.3 306.0,135.9 312.0,141.4 318.0,145.8 324.0,149.5 330.0,152.5 336.0,154.9 342.0,156.9 348.0,158.6 354.0,159.9 360.0,161.0 366.0,161.9 372.0,162.7 378.0,163.3 384.0,163.8 390.0,164.2 396.0,164.5 402.0,164.8 408.0,165.0 414.0,165.2" fill="none" stroke="#22d3ee" stroke-width="2.4"/>
                    <line x1="264" y1="44" x2="294" y2="166" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4,2"/>
                    <text x="272" y="42" fill="#e2e8f0" font-size="8.5" font-weight="bold" font-family="monospace">15.0 mJ</text>
                    <foreignObject x="256" y="171.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="tM=2.00"></div></foreignObject>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>اذكر دور الصمام الثنائي الحر $D$، ثم أثبت المعادلة التفاضلية للانقطاع واستنتج تعبير $\\ln i(t) = \\ln I_0 - \\frac{1}{\\tau'}t$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>استنتج ثابتة الزمن $\\tau'$ والمقاومة $R'$ من المستقيم، ثم تحقّق من قيمة $\\tau'$ و$L$ انطلاقاً من منحنى الطاقة ($t_M = \\frac{\\tau'}{2}$ و$E_{m,0}$). <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>احسب قيمة التوتر $u_L(0^+)$ لحظة القطع، ثم حدّد اللحظة $t^*$ التي تصبح عندها شدة التيار $i(t^*) = 50.0\\text{ mA}$ ($20\\%$ من $I_0$). <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-purple-500/30 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.00 نقط): برهان $E_m$، فخ النسبة المربعة عند $\\tau$، وتبدد الطاقة داخل $r$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نركّب وشيعة حقيقية $(L = 0.60\\text{ H}, r = 15.0\\;\\Omega)$ مع موصل أومي $R = 65.0\\;\\Omega$ ومولد توتره المستمر $E = 24.0\\text{ V}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>انطلاقاً من القدرة الكهربائية المستقبلة من طرف الوشيعة $P = u_L \\cdot i$، بيّن أن $P = r\\,i^2 + \\frac{d}{dt}\\left(\\frac{1}{2}L i^2\\right)$ ثم استنتج تعبير الطاقة المغنطيسية $E_m$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>احسب $I_0$، $\\tau$، الطاقة المغنطيسية القصوى $E_{m,\\max}$، ثم حدّد $E_m(\\tau)$ ونسبتها المئوية من $E_{m,\\max}$ عند إقامة التيار. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>نقطع التيار عند النظام الدائم لتتفريغ الطاقة عبر حلقة مقاومتها الكلية $R_T' = 240\\;\\Omega$ (تضم $r$). احسب المدة $t_2$ اللازمة لتبدد $\\frac{8}{9}$ من الطاقة المغنطيسية البدئية، ثم احسب الطاقة الحرارية $E_{J,r}$ المبددة داخل مقاومة الوشيعة $r$ وحدها عند انتهاء التفريغ! <span class="font-mono text-cyan-400 text-[11px]">(2.25 ن)</span></li>
              </ol>
            </div>
          </div>

          <!-- Collapsible Master Solution & Marking Scheme -->
          <div class="border border-amber-500/30 rounded-2xl overflow-hidden bg-slate-950/90 mt-6">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('phys7-master-solution', this);" class="w-full text-right p-4 sm:p-5 bg-gradient-to-r from-amber-500/20 via-slate-900 to-cyan-500/20 hover:from-amber-500/30 text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-between transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys7-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. اصطلاح مستقبل والمقاومة الداخلية $r$ (1.25 ن):</b> سهما $u_L$ و$i$ في منحيين متعاكسين، ونكتب $u_L = r\\,i + L\\frac{di}{dt}$. في النظام المستمر $\\frac{di}{dt}=0$، ونجد:<br/>
                  $I_0 = \\frac{U_{R_0}}{R_0} = \\frac{7.50}{50.0} = 0.150\\text{ A} \\implies$ <b>$r = \\frac{U_{L,\\text{perm}}}{I_0} = \\frac{1.80}{0.150} = 12.0\\;\\Omega$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. معامل التحريض الذاتي $L$ (1.50 ن):</b> على $[0, 6.0\\text{ ms}[$ يتغير $i(t)$ تآلفياً وبانتظام من $-60.0\\text{ mA}$ إلى $+60.0\\text{ mA}$، فينعدم عند منتصف المجال $t = 3.0\\text{ ms}$.<br/>
                  • الميل: $\\frac{di}{dt} = \\frac{0.060 - (-0.060)}{6.0\\times 10^{-3}} = +20.0\\text{ A}\\cdot\\text{s}^{-1}$.<br/>
                  • عند $t=3.0\\text{ ms}$ حيث $i=0$: $u_L = L\\frac{di}{dt} \\implies$ <b>$L = \\frac{6.00}{20.0} = 0.30\\text{ H} = 300\\text{ mH}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. القيم الحدية وقفزة التوتر (1.75 ن):</b><br/>
                  • $u_L(0^+) = 12.0(-0.060) + 6.00 = +5.28\\text{ V}$؛ و$u_L(6.0\\text{ ms}^-) = 12.0(+0.060) + 6.00 = +6.72\\text{ V}$.<br/>
                  • على $]6.0, 12.0\\text{ ms}[$: $\\frac{di}{dt} = -20.0\\text{ A/s}$، وباتصال $i$ ($i(6.0^+)=+0.060\\text{ A}$): <b>$u_L(6.0^+) = 12.0(0.060) - 6.00 = -5.28\\text{ V}$</b>.<br/>
                  • قفزة التوتر: $\\Delta u_L = -5.28 - 6.72 = -12.0\\text{ V}$؛ ولا يقفز $i(t)$ لأن تغيراً فجائياً للتيار يعني $\\frac{di}{dt}\\to\\infty$ وتوتراً لا نهائياً مستحيلاً فيزيائياً. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلة التفاضلية بدلالة $u_R(t)$ والحل (1.50 ن):</b><br/>
                  • قانون إضافية التوترات: $u_L + u_R = E \\implies L\\frac{di}{dt} + (R+r)i = E$. وبما أن $i = \\frac{u_R}{R}$ فإن:<br/>
                  $$\\frac{L}{R}\\frac{du_R}{dt} + \\frac{R+r}{R}u_R = E \\implies \\frac{L}{R_T}\\frac{du_R}{dt} + u_R = \\frac{R}{R_T}E$$
                  • الحل: $u_R(t) = \\frac{R\\,E}{R_T}\\left(1 - e^{-t/\\tau}\\right)$ حيث $\\tau = \\frac{L}{R+r}$ (من $u_R(0)=R\\,i(0)=0$). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. تحديد $I_0, r, L$ ومعادلة الأبعاد (1.75 ن):</b><br/>
                  • $I_0 = \\frac{U_{R,\\infty}}{R} = \\frac{12.0}{48.0} = 0.250\\text{ A} = 250\\text{ mA}$؛ و$R_T = \\frac{E}{I_0} = \\frac{15.0}{0.250} = 60.0\\;\\Omega \\implies$ <b>$r = 60.0 - 48.0 = 12.0\\;\\Omega$</b>.<br/>
                  • تقاطع المماس يعطي $\\tau = 8.0\\text{ ms} = 8.0\\times 10^{-3}\\text{ s} \\implies$ <b>$L = R_T \\tau = 60.0 \\times 8.0\\times 10^{-3} = 0.48\\text{ H}$</b>.<br/>
                  • الأبعاد: $[\\tau] = \\frac{[L]}{[R_T]} = \\frac{[U][T]/[I]}{[U]/[I]} = [T]$ (متجانس مع الثانية $\\text{s}$). <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. توتر الوشيعة في ثلاث لحظات (1.25 ن):</b><br/>
                  $u_L(t) = E - u_R(t) = r I_0 + R I_0 e^{-t/\\tau}$: عند $t=0^+$ ($i=0$): <b>$u_L(0^+) = 15.0\\text{ V}$</b>؛ عند $t=\\tau$: <b>$u_L(\\tau) = 3.00 + 12.0\\,e^{-1} \\approx 7.41\\text{ V}$</b>؛ وعند الدائم: <b>$u_{L,\\infty} = r I_0 = 3.00\\text{ V}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. توصيل راسم التذبذب (1.00 ن):</b> يعرض $Y_1$ في $A$ التوتر $u_{AM} = +u_L(t)$، ويعرض $Y_2$ في $B$ التوتر $u_{BM} = -u_R(t)$؛ لذا يجب تفعيل زر <b><code>INV</code></b> على المدخل $Y_2$ لمعاينة $+u_R(t)$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. دور الصمام والمعادلة التفاضلية واللوغاريتم (1.50 ن):</b> يحمي $D$ القاطع من الشرارة والتوتر المفرط بتأمين استمرارية $i(t)$ في الحلقة. قانون إضافية التوترات ($u_D=0$): $\\frac{L}{R'_T}\\frac{di}{dt} + i = 0 \\implies i(t) = I_0 e^{-t/\\tau'}$, ومنه <b>$\\ln i(t) = \\ln I_0 - \\frac{1}{\\tau'}t$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. الاستنتاج من المستقيم والتحقق من $E_m(t)$ (1.75 ن):</b><br/>
                  • من المستقيم $\\ln i = -250\\,t - 1.3863$: $-\\frac{1}{\\tau'} = -250\\text{ s}^{-1} \\implies$ <b>$\\tau' = 4.00\\text{ ms}$</b>.<br/>
                  • إذن $R'_T = \\frac{L}{\\tau'} = \\frac{0.48}{4.00\\times 10^{-3}} = 120\\;\\Omega \\implies$ <b>$R' = R'_T - r = 120 - 12.0 = 108\\;\\Omega$</b>.<br/>
                  • التحقق من منحنى $E_m$: $t_M = \\frac{\\tau'}{2} = 2.00\\text{ ms} \\implies \\tau' = 4.00\\text{ ms}$، و$L = \\frac{2E_{m,0}}{I_0^2} = \\frac{2 \\times 15.0\\times 10^{-3}}{(0.250)^2} = 0.48\\text{ H}$. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. القفزة السالبة واللحظة $t^*$ (1.75 ن):</b><br/>
                  • باتصال التيار $i(0^+)=I_0=0.250\\text{ A}$: <b>$u_L(0^+) = -R' I_0 = -108 \\times 0.250 = -27.0\\text{ V}$</b>.<br/>
                  • $i(t^*) = 0.20\\,I_0 \\implies e^{-t^*/\\tau'} = \\frac{1}{5} \\implies$ <b>$t^* = \\tau'\\ln 5 = 4.00 \\times 1.6094 \\approx 6.44\\text{ ms}$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. برهان $E_m$ انطلاقاً من القدرة (1.25 ن):</b><br/>
                  $P = u_L\\,i = \\left(r\\,i + L\\frac{di}{dt}\\right)i = r\\,i^2 + \\frac{d}{dt}\\left(\\frac{1}{2}L i^2\\right)$. الحد $r i^2$ يمثل القدرة المبددة بمفعول جول في الوشيعة، والحد $\\frac{d}{dt}(\\frac{1}{2}Li^2)$ يمثل معدل تخزين الطاقة المغنطيسية؛ وبالتكامل مع $E_m(0)=0$ نحصل على <b>$E_m = \\frac{1}{2} L i^2$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. الحصيلة عند $t=\\tau$ إقامةً (1.50 ن):</b><br/>
                  • $R_T = 65.0 + 15.0 = 80.0\\;\\Omega \\implies I_0 = \\frac{24.0}{80.0} = 0.300\\text{ A}$ و$\\tau = \\frac{0.60}{80.0} = 7.50\\text{ ms}$.<br/>
                  • $E_{m,\\max} = \\frac{1}{2}(0.60)(0.300)^2 = 27.0\\text{ mJ}$.<br/>
                  • عند $t=\\tau$: $E_m(\\tau) = E_{m,\\max}(1-e^{-1})^2 \\approx 0.400 \\times 27.0 = 10.79\\text{ mJ}$ (أي $40.0\\%$ فقط!). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. زمن $t_2$ والحصة المبددة داخل $r$ (2.25 ن):</b><br/>
                  • تتبدد $\\frac{8}{9}$ من الطاقة يعني بقاء $\\frac{1}{9}E_{m,\\max}$: $e^{-2t_2/\\tau'} = \\frac{1}{9} \\implies e^{-t_2/\\tau'} = \\frac{1}{3} \\implies t_2 = \\tau'\\ln 3$. مع $\\tau' = \\frac{0.60}{240} = 2.50\\text{ ms}$ نجد <b>$t_2 = 2.50\\ln 3 \\approx 2.75\\text{ ms}$</b>.<br/>
                  • خلال التفريغ الكلي، يتبدد مجموع $E_{m,\\max} = 27.0\\text{ mJ}$ بمفعول جول في $R'_T = 240\\;\\Omega$؛ ولأن نفس التيار $i(t)$ يمر في $r$ و$R'$ على التوالي فإن نسبة ما يتبدد في $r$ هي:<br/>
                  $$E_{J,r} = \\frac{r}{R'_T} E_{m,\\max} = \\frac{15.0}{240} \\times 27.0\\text{ mJ} = 1.6875\\text{ mJ}$$ <span class="text-emerald-400 font-mono">(2.25 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
