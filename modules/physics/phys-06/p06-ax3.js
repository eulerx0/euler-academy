window.EulerAcademy.registerAxis('phys-06', 'p06-ax3', `

              <div class="space-y-6">
                <!-- 1. Electrical Energy Stored in a Capacitor & Energy Balance in RC Circuit -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الطاقة الكهربائية المخزونة في المكثف $E_e$ والحصيلة الطاقية في ثنائي القطب $RC$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) برهان تعبير الطاقة المخزونة $E_e$ انطلاقاً من القدرة:</b>
                      • في اصطلاح مستقبل، القدرة الكهربائية اللحظية المستقبلة من طرف المكثف هي:<br/>
                      $$P(t) = \\frac{dE_e}{dt} = u_C(t) \\cdot i(t)$$
                      • وبما أن $i(t) = C\\frac{du_C}{dt}$ فإن:<br/>
                      $$\\frac{dE_e}{dt} = C\\,u_C\\frac{du_C}{dt} = \\frac{d}{dt}\\left(\\frac{1}{2}C\\,u_C^2\\right)$$
                      • وبالمكاملة مع الشرط البدئي $u_C = 0 \\implies E_e = 0$ (مكثف فارغ)، وباستعمال $q = C\\,u_C$ نحصل على الصيغ الثلاث المتكافئة:<br/>
                      $$E_e = \\frac{1}{2}\\,C\\,u_C^2 = \\frac{1}{2}\\,\\frac{q^2}{C} = \\frac{1}{2}\\,q\\,u_C$$
                      • <b>الوحدة العالمية:</b> الجول ($\\text{J}$)، مع $C$ بالفاراد ($\\text{F}$)، و$u_C$ بالفولط ($\\text{V}$)، و$q$ بالكولوم ($\\text{C}$). كما تمثل $E_e$ مبيانياً المساحة أسفل منحنى $u_C = f(q) = \\frac{q}{C}$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔥 ب) التطور الزمني $E_e(t)$ والحصيلة الطاقية ومردود الشحن:</b>
                      • <b>أثناء الشحن تحت توتر ثابت $E$ ($u_C(0)=0$):</b><br/>
                      $$E_e(t) = E_{\\max}\\left(1 - e^{-t/\\tau}\\right)^2, \\qquad E_{\\max} = \\frac{1}{2}C E^2$$
                      عند $t = \\tau$: $E_e(\\tau) \\approx (0.632)^2 E_{\\max} \\approx 0.40\\,E_{\\max}$ (دالة غير أُسية ومماسها أفقي عند $t=0$!).<br/>
                      • <b>أثناء التفريغ عبر $R$ ($u_C(0)=E$):</b><br/>
                      $$E_e(t) = E_{\\max}\\,e^{-2t/\\tau} = E_{\\max}\\,e^{-t/\\tau_E}, \\qquad \\tau_E = \\frac{\\tau}{2} = \\frac{RC}{2}$$
                      المماس عند $t=0$ يقطع محور الزمن في <b>$\\frac{\\tau}{2}$</b>، وعند $t=\\tau$: $E_e(\\tau) = e^{-2}E_{\\max} \\approx 0.135\\,E_{\\max}$.<br/>
                      • <b>الحصيلة الطاقية للشحن الكلي تحت توتر ثابت $E$:</b><br/>
                      – الطاقة الممنوحة من المولد: $E_{\\text{gén}} = \\int_0^{+\\infty} E\\,i(t)\\,dt = E\\cdot Q_{\\max} = C E^2$.<br/>
                      – الطاقة المبددة بمفعول جول في $R$: $E_J = E_{\\text{gén}} - E_{\\max} = \\frac{1}{2}C E^2$.<br/>
                      – <b>مردود الشحن:</b> $\\rho = \\frac{E_{\\max}}{E_{\\text{gén}}} = 50\\%$ (مستقل تماماً عن قيمة $R$!).<br/>
                      • <b>الطاقة المبددة أثناء التفريغ بين $t_1$ و$t_2$:</b> <b>$E_J = -\\Delta E_e = E_e(t_1) - E_e(t_2)$</b>.
                    </div>
                  </div>

                  <!-- SVG Diagram: Energy Evolution E_e(t) & Charging Energy Balance -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardCapacitorEnergyAndBalance">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 منحنى الطاقة الكهربائية المخزونة $E_e(t)$ في الشحن والتفريغ، والحصيلة الطاقية للمولد والمقاومة</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$tau_E = \\tau /2 \\;\\mid\\; E_e(\\tau )=0.40Emax \\;\\mid\\; \\text{Rendement} = 50\\%$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP6Ax3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Normalized Energy Curves Ee(t)/Emax vs t/tau -->
                        <rect x="12" y="12" width="328" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <line x1="48" y1="198" x2="330" y2="198" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP6Ax3)"/>
                        <line x1="58" y1="210" x2="58" y2="24" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP6Ax3)"/>
                        <foreignObject x="283" y="177.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:9.12px;font-weight:700;" data-svg-math="t"></div></foreignObject>
                        <text x="48" y="30" fill="#cbd5e1" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="end">Ee</text>

                        <!-- Horizontal guides: Emax, 0.40 Emax, 0.135 Emax -->
                        <line x1="58" y1="52" x2="310" y2="52" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
                        <text x="52" y="56" fill="#cbd5e1" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">Emax</text>

                        <line x1="58" y1="139.7" x2="108" y2="139.7" stroke="#22d3ee" stroke-width="1" stroke-dasharray="3,3"/>
                        <text x="52" y="143" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">0.40</text>

                        <line x1="58" y1="178.2" x2="108" y2="178.2" stroke="#f43f5e" stroke-width="1" stroke-dasharray="3,3"/>
                        <text x="52" y="181" fill="#fda4af" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">0.135</text>

                        <!-- Tangent at t=0 for Discharge hitting tau/2 -->
                        <line x1="58" y1="52" x2="83" y2="198" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4,3"/>
                        <line x1="108" y1="52" x2="108" y2="198" stroke="#475569" stroke-width="1" stroke-dasharray="3,3"/>
                        <line x1="308" y1="52" x2="308" y2="198" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <foreignObject x="43" y="202.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="\\tau /2"></div></foreignObject>
                        <foreignObject x="68" y="201.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="\\tau"></div></foreignObject>
                        <foreignObject x="268" y="201.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="5.\\tau"></div></foreignObject>

                        <!-- Exact scaled Charge curve: Emax*(1-e^-u)^2 -->
                        <path d="M 58.0,198.0 L 63.0,196.7 L 68.0,193.2 L 73.0,188.2 L 78.0,182.1 L 83.0,175.4 L 88.0,168.3 L 93.0,161.0 L 98.0,153.7 L 103.0,146.6 L 108.0,139.7 L 113.0,133.0 L 118.0,126.7 L 123.0,120.7 L 128.0,115.1 L 133.0,109.9 L 138.0,105.0 L 143.0,100.5 L 148.0,96.3 L 153.0,92.4 L 158.0,88.8 L 163.0,85.6 L 168.0,82.6 L 173.0,79.8 L 178.0,77.3 L 183.0,75.0 L 188.0,72.9 L 193.0,71.0 L 198.0,69.2 L 203.0,67.6 L 208.0,66.2 L 213.0,64.9 L 218.0,63.7 L 223.0,62.6 L 228.0,61.6 L 233.0,60.7 L 238.0,59.9 L 243.0,59.1 L 248.0,58.5 L 253.0,57.9 L 258.0,57.3 L 263.0,56.8 L 268.0,56.3 L 273.0,55.9 L 278.0,55.6 L 283.0,55.2 L 288.0,54.9 L 293.0,54.6 L 298.0,54.4 L 303.0,54.2 L 308.0,54.0" fill="none" stroke="#22d3ee" stroke-width="2.5"/>
                        <circle cx="108" cy="139.7" r="3.8" fill="#22d3ee"/>
                        <foreignObject x="155" y="30.4" width="185.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="\\text{Charge}: \\text{Emax}(1-e^-t/\\tau )^{2}"></div></foreignObject>

                        <!-- Exact scaled Discharge curve: Emax*e^(-2u) -->
                        <path d="M 58.0,52.0 L 63.0,78.5 L 68.0,100.1 L 73.0,117.9 L 78.0,132.4 L 83.0,144.3 L 88.0,154.0 L 93.0,162.0 L 98.0,168.5 L 103.0,173.9 L 108.0,178.2 L 113.0,181.8 L 118.0,184.8 L 123.0,187.2 L 128.0,189.1 L 133.0,190.7 L 138.0,192.0 L 143.0,193.1 L 148.0,194.0 L 153.0,194.7 L 158.0,195.3 L 163.0,195.8 L 168.0,196.2 L 173.0,196.5 L 178.0,196.8 L 183.0,197.0 L 188.0,197.2 L 193.0,197.3 L 198.0,197.5 L 203.0,197.6 L 208.0,197.6 L 213.0,197.7 L 218.0,197.8 L 223.0,197.8 L 228.0,197.8 L 233.0,197.9 L 238.0,197.9 L 243.0,197.9 L 248.0,197.9 L 253.0,197.9 L 258.0,198.0 L 263.0,198.0 L 268.0,198.0 L 273.0,198.0 L 278.0,198.0 L 283.0,198.0 L 288.0,198.0 L 293.0,198.0 L 298.0,198.0 L 303.0,198.0 L 308.0,198.0" fill="none" stroke="#f43f5e" stroke-width="2.3"/>
                        <circle cx="108" cy="178.2" r="3.8" fill="#f43f5e"/>
                        <foreignObject x="155" y="164.4" width="173.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="\\text{Decharge}: \\text{Emax}.e^{-2t}/\\tau"></div></foreignObject>

                        <!-- Right Panel: Energy Balance & Efficiency Breakdown -->
                        <rect x="354" y="12" width="314" height="220" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <foreignObject x="396" y="20.4" width="230.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:10.08px;font-weight:700;" data-svg-math="\\text{Bilan} d'energie (\\text{Echelons} E)"></div></foreignObject>
                        <line x1="368" y1="46" x2="654" y2="46" stroke="#334155" stroke-width="1"/>

                        <!-- Generator Supply Bar (100% = CE^2) -->
                        <foreignObject x="372" y="53.8" width="233.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Generateur}: E_{gen} = C.E^{2} (100\\%)"></div></foreignObject>
                        <rect x="372" y="74" width="276" height="22" rx="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.3"/>
                        <rect x="372" y="74" width="276" height="22" rx="5" fill="rgba(148,163,184,0.18)"/>
                        <foreignObject x="424" y="76.8" width="172.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#f1f5f9;font-size:9.12px;font-weight:700;" data-svg-math="E_{gen} = E.Qmax = C.E^{2}"></div></foreignObject>

                        <!-- Split Arrows -->
                        <line x1="440" y1="98" x2="440" y2="116" stroke="#22d3ee" stroke-width="1.5" marker-end="url(#arrP6Ax3)"/>
                        <line x1="580" y1="98" x2="580" y2="116" stroke="#f43f5e" stroke-width="1.5" marker-end="url(#arrP6Ax3)"/>

                        <!-- Capacitor 50% vs Joule 50% -->
                        <rect x="372" y="122" width="134" height="44" rx="7" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" stroke-width="1.4"/>
                        <foreignObject x="372.5" y="127.8" width="133.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Stockee} (C): 50\\%"></div></foreignObject>
                        <foreignObject x="375" y="144.4" width="128.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:8.64px;" data-svg-math="\\text{Emax} = 1/2 C.E^{2}"></div></foreignObject>

                        <rect x="514" y="122" width="134" height="44" rx="7" fill="rgba(244,63,94,0.12)" stroke="#f43f5e" stroke-width="1.4"/>
                        <foreignObject x="501.5" y="127.8" width="159.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Effet Joule} (R): 50\\%"></div></foreignObject>
                        <foreignObject x="520" y="144.4" width="122.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:8.64px;" data-svg-math="E_J = 1/2 C.E^{2}"></div></foreignObject>

                        <!-- Summary line -->
                        <line x1="368" y1="184" x2="654" y2="184" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="392" y="190.4" width="238.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="\\text{Rendement} \\rho = \\text{Emax} / E_{gen} = 50\\%"></div></foreignObject>
                        <foreignObject x="349.5" y="206.4" width="323.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.45px;" data-svg-math="\\text{Decharge}: 100\\% \\to \\text{Joule} \\;\\mid\\; E_J = E_e(t_{1}) - E_e(t_{2})"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ $\\tau/2$ و$0.40E_{\\max}$ واستقلالية $E_J$ عن $R$</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «تحديد ثابتة الزمن $\\tau$ بمماس $t=0$ على منحنى الطاقة $E_e(t)$ أثناء التفريغ!»</b>
                      تقاطع المماس عند $t=0$ لمنحنى $E_e(t) = E_{\\max}e^{-2t/\\tau}$ مع محور الزمن يعطي <b>$\\tau_E = \\frac{\\tau}{2}$</b> وليس $\\tau$! يجب ضرب القيمة المقروءة في $2$ للحصول على $\\tau = RC$، كما أن $E_e(\\tau) \\approx 0.135\\,E_{\\max}$ وليس $0.37\\,E_{\\max}$.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «إسقاط $0.63 E_{\\max}$ على الطاقة أثناء الشحن أو إهمال التربيع $E_e \\propto u_C^2$!»</b>
                      بما أن $E_e = \\frac{1}{2}Cu_C^2$، فإن $E_e(\\tau) = (0.632)^2 E_{\\max} \\approx 0.40\\,E_{\\max}$؛ وإذا تبقى $25\\%$ فقط من الطاقة فإن التوتر يكون <b>$\\sqrt{0.25}\\,E = 0.50\\,E$</b> وليس $0.25\\,E$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «تقليص المقاومة $R$ يقلل الطاقة المبددة بمفعول جول $E_J$ عند الشحن بـ $E$!»</b>
                      أثناء الشحن الكلي تحت توتر ثابت $E$: <b>$E_J = \\frac{1}{2}CE^2$</b> مستقلة كلياً عن $R$! خفض $R$ يسرع الشحن فقط ($\\tau$ أصغر) ويرفع القدرة اللحظية $R i^2$ بنفس نسبة نقصان المدة، فيبقى المردود $50\\%$ دائماً.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «جمع الطاقات عند ربط مكثف مشحون بمكثف آخر فارغ على التوازي!»</b>
                      عند فصل المكثف المشحون عن المولد وربطه بمكثف فارغ، تنحفظ <b>الشحنة الكلية</b> ($q_1' + q_2' = q_0$) <b>ولا تنحفظ الطاقة الكهربائية</b>! ينخفض مجموع الطاقة بسبب الضياع بمفعول جول في أسلاك الربط.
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): برهان $E_e$، استثمار مماس $E_e(t)$ للتفريغ، والحصيلة الطاقية</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يُشحن مكثف سعته $C$ كلياً تحت توتر مستمر $E = 12.0\\text{ V}$ عبر موصل أومي $R = 250\\;\\Omega$، فتبلغ طاقته المخزونة $E_{e,0} = 2.88\\text{ mJ}$، ثم نفرّغه كلياً عبر موصل أومي $R' = 1.00\\text{ k}\\Omega$. يقطع المماس لمنحنى الطاقة $E_e(t)$ أثناء التفريغ عند $t = 0$ محور الزمن في $t = 20.0\\text{ ms}$.<br/>
                      <b>1.</b> أثبت انطلاقاً من القدرة الكهربائية $P = u_C\\,i$ تعبير $E_e = \\frac{1}{2}Cu_C^2$، ثم احسب السعة $C$ وتأكد من تطابقها مع المبيان عبر حساب $\\tau'$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب الطاقة $E_{\\text{gén}}$ الممنوحة من المولد، والطاقة المبددة $E_J$ في $R$ أثناء الشحن، ثم استنتج مردود الشحن $\\rho$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب الطاقة الحرارية المبددة في $R'$ خلال تفريغ المكثف من $t = 0$ إلى $t = \\tau'$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. برهان $E_e$ وحساب $C$ والتحقق من $\\tau'$ (0.75 ن):</b><br/>
                      • $P = \\frac{dE_e}{dt} = u_C i = u_C \\left(C\\frac{du_C}{dt}\\right) = \\frac{d}{dt}\\left(\\frac{1}{2}Cu_C^2\\right) \\implies$ مع $E_e(u_C=0)=0$: <b>$E_e = \\frac{1}{2}C u_C^2$</b>.<br/>
                      • من $E_{e,0} = \\frac{1}{2}C E^2$: <b>$C = \\frac{2E_{e,0}}{E^2} = \\frac{2 \\times 2.88 \\times 10^{-3}}{12.0^2} = 4.00 \\times 10^{-5}\\text{ F} = 40.0\\;\\mu\\text{F}$</b>.<br/>
                      • المماس عند $t=0$ للتفريغ يقطع محور الزمن في $\\frac{\\tau'}{2} = 20.0\\text{ ms} \\implies \\tau' = 40.0\\text{ ms}$، ومنه $C = \\frac{\\tau'}{R'} = \\frac{40.0 \\times 10^{-3}}{1000} = 40.0\\;\\mu\\text{F}$ (تطابق تام).</p>
                      <p><b>2. الحصيلة الطاقية ومردود الشحن (0.75 ن):</b><br/>
                      • الطاقة الممنوحة من المولد: $E_{\\text{gén}} = C E^2 = 40.0 \\times 10^{-6} \\times 12.0^2 = 5.76\\text{ mJ}$.<br/>
                      • الطاقة المبددة بمفعول جول أثناء الشحن: $E_J = E_{\\text{gén}} - E_{e,0} = 5.76 - 2.88 = 2.88\\text{ mJ}$.<br/>
                      • مردود الشحن: <b>$\\rho = \\frac{E_{e,0}}{E_{\\text{gén}}} = \\frac{2.88}{5.76} = 0.50 = 50\\%$</b>.</p>
                      <p><b>3. الطاقة المبددة في $R'$ من $0$ إلى $\\tau'$ (0.50 ن):</b><br/>
                      $E_e(\\tau') = E_{e,0}\\,e^{-2} = 2.88 \\times 0.1353 \\approx 0.390\\text{ mJ} \\implies$ <b>$E_J(0 \\to \\tau') = E_{e,0} - E_e(\\tau') = 2.88 - 0.390 = 2.49\\text{ mJ}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: ربط مكثف مشحون بمكثف فارغ على التوازي (تقاسم الشحنة وفقدان الطاقة)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نشحن مكثفاً سعته $C_1 = 30.0\\;\\mu\\text{F}$ تحت توتر $U_0 = 20.0\\text{ V}$ ثم نفصله عن المولد ونربط مربطيه على التوازي بمكثف ثانٍ غير مشحون سعته $C_2 = 20.0\\;\\mu\\text{F}$ عبر أسلاك توصيل.<br/>
                      <b>1.</b> احسب الشحنة البدئية $q_0$ والطاقة الكهربائية البدئية $E_{e,i}$ للمكثف $C_1$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> بتطبيق مبدأ انحفاظ الشحنة عند التوازن، حدّد التوتر النهائي المشترك $U_f$ والشحنتين $q_1'$ و$q_2'$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>3.</b> احسب الطاقة الكهربائية النهائية للمجموعة $E_{e,f}$ ثم استنتج الطاقة المبددة بمفعول جول $E_J$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الشحنة والطاقة البدئيتان (0.50 ن):</b><br/>
                      • $q_0 = C_1 U_0 = 30.0 \\times 10^{-6} \\times 20.0 = 600\\;\\mu\\text{C}$.<br/>
                      • $E_{e,i} = \\frac{1}{2} C_1 U_0^2 = \\frac{1}{2} (30.0 \\times 10^{-6})(20.0)^2 = 6.00 \\times 10^{-3}\\text{ J} = 6.00\\text{ mJ}$.</p>
                      <p><b>2. التوازن الكهربائي وتقاسم الشحنة (0.50 ن):</b><br/>
                      • بانحفاظ الشحنة الكلية على اللبوسين المتصلين: $q_1' + q_2' = q_0 \\implies (C_1 + C_2)U_f = q_0$.<br/>
                      • إذن: <b>$U_f = \\frac{600 \\times 10^{-6}}{(30.0 + 20.0) \\times 10^{-6}} = 12.0\\text{ V}$</b>، ومنه $q_1' = C_1 U_f = 360\\;\\mu\\text{C}$ و$q_2' = C_2 U_f = 240\\;\\mu\\text{C}$.</p>
                      <p><b>3. الطاقة النهائية والضياع بمفعول جول (0.50 ن):</b><br/>
                      • $E_{e,f} = \\frac{1}{2}(C_1 + C_2)U_f^2 = \\frac{1}{2}(50.0 \\times 10^{-6})(12.0)^2 = 3.60\\text{ mJ}$.<br/>
                      • الطاقة المبددة بمفعول جول: <b>$E_J = E_{e,i} - E_{e,f} = 6.00 - 3.60 = 2.40\\text{ mJ}$</b> (تبدّد $40\\%$ من الطاقة البدئية).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تحدي الربط بين $E_e(t)$ و$u_C(t)$ و$i(t)$ دون الوقوع في فخ الخطية!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يُفرّغ مكثف سعته $C = 100\\;\\mu\\text{F}$ مشحون بدئياً تحت توتر $E = 10.0\\text{ V}$ عبر موصل أومي $R = 500\\;\\Omega$. حدّد اللحظة $t_1$ التي يتبدد عندها $75\\%$ من الطاقة المخزونة بدئياً، ثم احسب قيمة التوتر $u_C(t_1)$ وشدة التيار $i(t_1)$ عند تلك اللحظة!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• ثابتة الزمن: $\\tau = RC = 500 \\times 100 \\times 10^{-6} = 5.00 \\times 10^{-2}\\text{ s} = 50.0\\text{ ms}$.<br/>
                      • تبدّد $75\\%$ من الطاقة يعني أنه بقي في المكثف $25\\%$ فقط من $E_{e,0}$:<br/>
                      $$\\frac{E_e(t_1)}{E_{e,0}} = e^{-2t_1/\\tau} = 0.25 = \\left(\\frac{1}{2}\\right)^2 \\implies e^{-t_1/\\tau} = \\frac{1}{2}$$
                      • ومنه <b>$t_1 = \\tau\\ln 2 = 50.0 \\times 0.6931 \\approx 34.7\\text{ ms}$</b>.<br/>
                      • التوتر عند $t_1$: <b>$u_C(t_1) = E\\,e^{-t_1/\\tau} = 10.0 \\times 0.5 = 5.00\\text{ V}$</b> (وليس $2.50\\text{ V}$!).<br/>
                      • شدة التيار عند $t_1$ (تفريغ): <b>$i(t_1) = -\\frac{E}{R}\\,e^{-t_1/\\tau} = -\\frac{10.0}{500} \\times 0.5 = -10.0\\text{ mA}$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
