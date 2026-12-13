window.EulerAcademy.registerAxis('phys-06', 'p06-ax1', `

              <div class="space-y-6">
                <!-- 1. Capacitor, Receptor Convention q = C*uC & Capacitor Associations -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. المكثف، اصطلاح المستقبل $q = C\\cdot u_C$، وتجميع المكثفات على التوالي والتوازي</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🔋 أ) المكثف، اصطلاح المستقبل، وتحديد السعة $C$:</b>
                      • يتكون المكثف من لبوسين موصلين متقابلين يفصل بينهما عازل استقطابي.<br/>
                      • <b>في اصطلاح مستقبل (Convention récepteur):</b> يكون منحى سهم التوتر $u_C$ <b>معاكساً</b> لمنحى شدة التيار $i$، واللبوس الذي يدخله التيار يحمل الشحنة $+q$ والآخر $-q$:<br/>
                      $$q = C \\cdot u_C, \\qquad i = \\frac{dq}{dt} = C\\frac{du_C}{dt}$$
                      • وحدة السعة في النظام العالمي هي <b>الفاراد ($\\text{F}$)</b>، وأجزاؤه المستعملة:<br/>
                      $1\\;\\text{mF} = 10^{-3}\\;\\text{F}$؛ $1\\;\\mu\\text{F} = 10^{-6}\\;\\text{F}$؛ $1\\;\\text{nF} = 10^{-9}\\;\\text{F}$؛ $1\\;\\text{pF} = 10^{-12}\\;\\text{F}$.<br/>
                      • <b>الشحن بتيار ثابت $I_0$ (مولد مؤمثل للتيار):</b> $q(t) = I_0 \\cdot t \\implies$ <b>$u_C(t) = \\frac{I_0}{C}\\,t$</b>؛ المنحنى $u_C(t)$ دالة خطية ميلها $k = \\frac{I_0}{C}$، ومنه <b>$C = \\frac{I_0}{k}$</b>.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔌 ب) تجميع المكثفات (السعة المكافئة $C_{\\text{éq}}$ والفائدة العملية):</b>
                      • <b>التجميع على التوازي (En parallèle / dérivation):</b> يخضع المكثفان <b>لنفس التوتر $u$</b> وتتجمع الشحنات $q_{\\text{éq}} = q_1 + q_2$:<br/>
                      $$C_{\\text{éq}} = C_1 + C_2$$
                      وبالعموم: $C_{\\text{éq}} = \\sum C_i$.<br/>
                      <i>الفائدة:</i> الحصول على سعة أكبر من أكبر سعة ($C_{\\text{éq}} \\gt C_i$) وتخزين شحنة وطاقة أكبر تحت نفس التوتر.<br/>
                      • <b>التجميع على التوالي (En série):</b> تتساوى الشحنة على اللبوسين ($q = q_1 = q_2$) وتتجمع التوترات $u = u_1 + u_2$:<br/>
                      $$\\frac{1}{C_{\\text{éq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} \\iff C_{\\text{éq}} = \\frac{C_1 C_2}{C_1 + C_2}$$
                      <i>الفائدة:</i> الحصول على سعة مكافئة أصغر من أصغر سعة، وتمكين المجموعة من <b>تحمّل توتر كلي أعلى</b> من التوتر الأقصى لكل مكثف.
                    </div>
                  </div>

                  <!-- SVG Diagram: Capacitor Convention, Ideal Current Slope & Parallel/Series Associations -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardCapacitorRulesAndAssoc">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>⚡ اصطلاح المستقبل للمكثف، منحنى المولد المؤمثل للتيار، وتجميعي التوازي والتوالي</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$q = C.u_C \\;\\mid\\; i = C.(duC/dt)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 235" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP6Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                          <marker id="arrP6Cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP6Amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Receptor Convention & Linear Charge Graph -->
                        <rect x="12" y="12" width="320" height="210" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="57" y="18.4" width="230.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:10.08px;font-weight:700;" data-svg-math="\\text{Convention Recepteur} \\&amp; u_C(t)"></div></foreignObject>
                        <line x1="26" y1="42" x2="318" y2="42" stroke="#334155" stroke-width="1"/>

                        <!-- Capacitor Symbol with current i and voltage uC -->
                        <line x1="56" y1="74" x2="158" y2="74" stroke="#94a3b8" stroke-width="2"/>
                        <line x1="88" y1="74" x2="108" y2="74" stroke="#22d3ee" stroke-width="2.2" marker-end="url(#arrP6Cyan)"/>
                        <foreignObject x="56" y="50.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="i"></div></foreignObject>
                        <line x1="158" y1="56" x2="158" y2="92" stroke="#cbd5e1" stroke-width="3"/>
                        <line x1="170" y1="56" x2="170" y2="92" stroke="#cbd5e1" stroke-width="3"/>
                        <line x1="170" y1="74" x2="272" y2="74" stroke="#94a3b8" stroke-width="2"/>
                        <foreignObject x="98" y="83.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="+q"></div></foreignObject>
                        <foreignObject x="180" y="83.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="-q"></div></foreignObject>

                        <!-- Voltage arrow opposite to current -->
                        <line x1="196" y1="112" x2="132" y2="112" stroke="#fbbf24" stroke-width="2" marker-end="url(#arrP6Amber)"/>
                        <foreignObject x="98" y="115.1" width="132.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="u_C (\\text{oppose} a i)"></div></foreignObject>

                        <!-- Bottom mini graph uC(t) = (I0/C)*t -->
                        <line x1="26" y1="138" x2="318" y2="138" stroke="#334155" stroke-width="1"/>
                        <line x1="66" y1="204" x2="296" y2="204" stroke="#475569" stroke-width="1.4" marker-end="url(#arrP6Ax1)"/>
                        <line x1="76" y1="212" x2="76" y2="146" stroke="#475569" stroke-width="1.4" marker-end="url(#arrP6Ax1)"/>
                        <line x1="76" y1="204" x2="246" y2="152" stroke="#22d3ee" stroke-width="2.4"/>
                        <text x="296" y="216" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">t (s)</text>
                        <text x="66" y="156" fill="#cbd5e1" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">uC</text>
                        <foreignObject x="252" y="147.8" width="91.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="u_C=(I_{0}/C)t"></div></foreignObject>

                        <!-- Right Panel: Parallel & Series Associations -->
                        <rect x="348" y="12" width="320" height="210" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <text x="508" y="32" fill="#fde68a" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">Associations de Condensateurs</text>
                        <line x1="362" y1="42" x2="654" y2="42" stroke="#334155" stroke-width="1"/>

                        <!-- Top Box: Parallel -->
                        <line x1="376" y1="86" x2="394" y2="86" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="394" y1="68" x2="394" y2="104" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="394" y1="68" x2="414" y2="68" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="414" y1="60" x2="414" y2="76" stroke="#34d399" stroke-width="2.4"/>
                        <line x1="422" y1="60" x2="422" y2="76" stroke="#34d399" stroke-width="2.4"/>
                        <line x1="422" y1="68" x2="442" y2="68" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="394" y1="104" x2="414" y2="104" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="414" y1="96" x2="414" y2="112" stroke="#34d399" stroke-width="2.4"/>
                        <line x1="422" y1="96" x2="422" y2="112" stroke="#34d399" stroke-width="2.4"/>
                        <line x1="422" y1="104" x2="442" y2="104" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="442" y1="68" x2="442" y2="104" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="442" y1="86" x2="460" y2="86" stroke="#94a3b8" stroke-width="1.8"/>

                        <foreignObject x="476" y="63.8" width="149.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Parallele} (u = Cte)"></div></foreignObject>
                        <foreignObject x="476" y="88.4" width="126.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:10.08px;font-weight:700;" data-svg-math="C_{eq} = C_{1} + C_{2}"></div></foreignObject>

                        <line x1="362" y1="130" x2="654" y2="130" stroke="#334155" stroke-width="1"/>

                        <!-- Bottom Box: Series -->
                        <line x1="372" y1="176" x2="398" y2="176" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="398" y1="166" x2="398" y2="186" stroke="#fbbf24" stroke-width="2.4"/>
                        <line x1="406" y1="166" x2="406" y2="186" stroke="#fbbf24" stroke-width="2.4"/>
                        <line x1="406" y1="176" x2="430" y2="176" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="430" y1="166" x2="430" y2="186" stroke="#fbbf24" stroke-width="2.4"/>
                        <line x1="438" y1="166" x2="438" y2="186" stroke="#fbbf24" stroke-width="2.4"/>
                        <line x1="438" y1="176" x2="462" y2="176" stroke="#94a3b8" stroke-width="1.8"/>

                        <foreignObject x="476" y="153.8" width="123.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Serie} (q = Cte)"></div></foreignObject>
                        <foreignObject x="476" y="179.1" width="162.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="1/C_{eq} = 1/C_{1} + 1/C_{2}"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ الإشارة ووحدات الميلي والميكرو والنانو والتوالي</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «توجيه $u_C$ في نفس منحى $i$ ثم كتابة $i = +C\\frac{du_C}{dt}$!»</b>
                      في <b>اصطلاح مستقبل</b> السهم $u_C$ يعاكس السهم $i$؛ إذا فُرض في تمرين ما تمثيل $u_C$ في <b>نفس</b> منحى التيار $i$ (اصطلاح مولد) فإن $q$ على اللبوس المخالف فتصبح العلاقة <b>$i = -C\\frac{du_C}{dt}$</b>! تحقق دائماً من أسهم المعطى.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «جمع المقاومات على التوالي $R_1 + R_2$ مثل السعات على التوالي!»</b>
                      تجمع المقاومات على التوالي ($R_{\\text{éq}} = R_1 + R_2$)، أما <b>المكثفات فبالعكس تماماً</b>:<br/>
                      على <b>التوازي</b> تُجمع السعات ($C_{\\text{éq}} = C_1 + C_2$)، وعلى <b>التوالي</b> تُجمع المقلوبات ($\\frac{1}{C_{\\text{éq}}} = \\frac{1}{C_1} + \\frac{1}{C_2}$)!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «أخطاء التحويل بين $\\text{mA}$ والميلي/الميكرو/البيكو فاراد!»</b>
                      تأكد من تحويل <b>جميع</b> المقادير إلى النظام العالمي ($\\text{A}, \\text{s}, \\text{V}, \\text{F}$) قبل الحساب: $I_0 = 0.25\\text{ mA} = 2.5\\times 10^{-4}\\text{ A}$، و$C = 200\\;\\mu\\text{F} = 2.0\\times 10^{-4}\\text{ F}$.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «الاعتقاد بأن الشحن بالتيار الثابت أسي مثل دارة $RC$!»</b>
                      عند الشحن بمولد مؤمثل للتيار ($I_0 = \\text{Cte}$)، يزداد التوتر $u_C(t) = \\frac{I_0}{C} t$ <b>خطياً</b> وليس أسياً، ويجب إيقافه قبل بلوغ توتر الانهيار الكهربائي للعازل ($U_{\\max}$)!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): الشحن بتيار ثابت $I_0$، تحديد $C_1$ مبيانياً، وتصميم تجميع مكافئ</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نشحن مكثفاً غير مشحون بدئياً سعته $C_1$ بواسطة مولد مؤمثل يعطي تياراً شدته ثابتة $I_0 = 0.25\\text{ mA}$. يمر المستقيم التجريبي $u_C(t)$ من أصل المعلم $(0, 0)$ ومن النقطة $(t = 8.0\\text{ s},\\; u_C = 10.0\\text{ V})$.<br/>
                      <b>1.</b> أثبت العلاقة $u_C(t) = \\frac{I_0}{C_1} t$ ثم استنتج السعة $C_1$ بالميكروفاراد ($\\mu\\text{F}$) والشحنة عند $t = 8.0\\text{ s}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> نريد تكوين مكثف مكافئ سعته $C_{\\text{éq}} = 120\\;\\mu\\text{F}$ بإضافة مكثف ثانٍ $C_2$ إلى $C_1$. هل يجب تركيبه على التوالي أم على التوازي؟ احسب $C_2$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تحديد السعة $C_1$ والشحنة (1.00 ن):</b><br/>
                      • في اصطلاح مستقبل، $i = I_0 = \\frac{dq}{dt}$ والتكامل مع $q(0) = 0$ يعطي $q(t) = I_0 \\, t$. ولأن $q = C_1 u_C$ فإن <b>$u_C(t) = \\frac{I_0}{C_1}\\,t$</b>.<br/>
                      • المعامل الموجه للمنحنى الخطي: $k = \\frac{\\Delta u_C}{\\Delta t} = \\frac{10.0}{8.0} = 1.25\\text{ V}\\cdot\\text{s}^{-1}$.<br/>
                      • إذن $C_1 = \\frac{I_0}{k} = \\frac{0.25 \\times 10^{-3}}{1.25} = 2.00 \\times 10^{-4}\\text{ F} = 200\\;\\mu\\text{F}$.<br/>
                      • الشحنة عند $t = 8.0\\text{ s}$: $q = I_0 \\cdot t = 0.25 \\times 10^{-3} \\times 8.0 = 2.00\\text{ mC}$.</p>
                      <p><b>2. نوع التركيب وحساب $C_2$ (1.00 ن):</b><br/>
                      • بما أن $C_{\\text{éq}} = 120\\;\\mu\\text{F} \\lt C_1 = 200\\;\\mu\\text{F}$، يجب تركيب $C_2$ <b>على التوالي</b> لأن التجميع على التوالي ينقص السعة المكافئة.<br/>
                      • $\\frac{1}{C_{\\text{éq}}} = \\frac{1}{C_1} + \\frac{1}{C_2} \\implies \\frac{1}{C_2} = \\frac{1}{120} - \\frac{1}{200} = \\frac{5 - 3}{600} = \\frac{1}{300} \\implies$ <b>$C_2 = 300\\;\\mu\\text{F}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: حماية المكثفات بالتركيب على التوالي تحت توتر يفوق توتر الانهيار الفردي</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نتوفر على مكثفين $C_1 = 4.0\\;\\mu\\text{F}$ و$C_2 = 6.0\\;\\mu\\text{F}$ لا يتحمل كل منهما توتراً يفوق $U_{\\max} = 10\\text{ V}$. نركبهما <b>على التوالي</b> بين مربطي مولد يعطي توتراً مستمراً $U = 15\\text{ V} \\gt U_{\\max}$.<br/>
                      <b>1.</b> احسب السعة المكافئة $C_{\\text{éq}}$ والشحنة $q$ المشتركة للمكثفين. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب التوترين $u_1$ و $u_2$ بين مربطي كل مكثف؛ هل يتلف أي منهما؟ علّل! <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. السعة المكافئة والشحنة المشتركة (0.75 ن):</b><br/>
                      • $C_{\\text{éq}} = \\frac{C_1 C_2}{C_1 + C_2} = \\frac{4.0 \\times 6.0}{4.0 + 6.0} = 2.4\\;\\mu\\text{F}$.<br/>
                      • $q = C_{\\text{éq}} \\cdot U = 2.4 \\times 10^{-6} \\times 15 = 36\\;\\mu\\text{C}$ (وهي شحنة كل من $C_1$ و$C_2$ على التوالي).</p>
                      <p><b>2. التحقق من السلامة الكهربائية (0.75 ن):</b><br/>
                      • $u_1 = \\frac{q}{C_1} = \\frac{36\\;\\mu\\text{C}}{4.0\\;\\mu\\text{F}} = 9.0\\text{ V} \\lt 10\\text{ V}$؛ و$u_2 = \\frac{q}{C_2} = \\frac{36\\;\\mu\\text{C}}{6.0\\;\\mu\\text{F}} = 6.0\\text{ V} \\lt 10\\text{ V}$ (مع $u_1 + u_2 = 15\\text{ V}$).<br/>
                      • <b>لا يتلف أي مكثف</b> لأن التجميع على التوالي وزّع التوتر $15\\text{ V}$ فبقي كل توتر دون $10\\text{ V}$!</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">استنتاج شدة التيار $i(t)$ من مشتقة منحنى التوتر $u_C(t)$</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    في اصطلاح مستقبل، يُطبَّق على مكثف سعته $C = 50\\;\\mu\\text{F}$ توتر $u_C(t)$ يتغير تآلفياً على المجالات التالية: يرتفع خطياً من $0\\text{ V}$ إلى $6.0\\text{ V}$ خلال $[0,\\; 2.0\\text{ ms}]$، ثم يظل ثابتاً عند $6.0\\text{ V}$ خلال $[2.0,\\; 3.0\\text{ ms}]$، ثم ينخفض خطياً إلى $0\\text{ V}$ خلال $[3.0,\\; 4.0\\text{ ms}]$. احسب شدة التيار $i(t)$ في كل مجال!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>نطبق العلاقة المشتقة $i(t) = C \\frac{du_C}{dt}$ على كل مجال:<br/>
                      1) على $t \\in [0,\\; 2.0\\text{ ms}]$: $\\frac{du_C}{dt} = \\frac{6.0 - 0}{2.0\\times 10^{-3}} = +3000\\text{ V/s} \\implies i = 50\\times 10^{-6} \\times 3000 = +0.15\\text{ A}$.<br/>
                      2) على $t \\in [2.0,\\; 3.0\\text{ ms}]$: التوتر ثابت ($\\frac{du_C}{dt} = 0$) $\\implies i = 0\\text{ A}$.<br/>
                      3) على $t \\in [3.0,\\; 4.0\\text{ ms}]$: $\\frac{du_C}{dt} = \\frac{0 - 6.0}{1.0\\times 10^{-3}} = -6000\\text{ V/s} \\implies$ <b>$i = -0.30\\text{ A}$</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
