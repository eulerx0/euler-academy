window.EulerAcademy.registerAxis('phys-09', 'p09-ax2', `

              <div class="space-y-6">
                <!-- 1. Three Stages of AM Demodulation, LC Selection & Good Envelope Detection -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. مراحل إزالة التضمين، أدوار المرشحات الثلاثة، وشرط كشف الغلاف الجيد</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 48</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">1️⃣ الطابق الأول: دارة الانتقاء ($LC$ توازي — مرشح ممرر للمنطقة):</b>
                      تلتقط الدارة الهوائية (الدارة السدادة — <code>Circuit bouchon</code> مكوّنة من وشيعة $L$ ومكثف $C_1$ متغيّر السعة <b>على التوازي</b>) جميع الموجات، لكنها ترنّ فقط مع المحطة التي يطابق ترددها الحامل $F_p$ ترددها الخاص:<br/>
                      $$f_0 = \\frac{1}{2\\pi\\sqrt{L C_1}} = F_p$$
                      • النوع: <b>مرشح ممرر للمنطقة (<code>Passe-bande</code>)</b>.<br/>
                      • الدور: <b>انتقاء المحطة المرغوب فيها</b> ذات التردد الحامل $F_p$ وإقصاء باقي المحطات.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/30">
                      <b class="text-amber-400 text-sm block mb-1.5">2️⃣ الطابق الثاني: كاشف الغلاف (صمام ثنائي + $R_2 // C_2$):</b>
                      • يمرر الصمام الثنائي النوبات الموجبة فقط (<b>تقويم أحادي النوبة</b>).<br/>
                      • يُشحن المكثف $C_2$ عند تصاعد الحاملة ثم يفرغ ببطء عبر $R_2$ بثابتة الزمن $\\tau = R_2 C_2$ (بُعدها $\\mathrm{T}$): <b>مرشح ممرر للترددات المنخفضة (<code>Passe-bas</code>)</b>.<br/>
                      • <b>شرط كشف غلاف ذي جودة عالية:</b><br/>
                      $$T_p \\ll \\tau = R_2 C_2 \\lt T_s \\quad \\Longleftrightarrow \\quad \\frac{1}{F_p} \\ll R_2 C_2 \\lt \\frac{1}{f_s}$$
                      <span class="text-amber-300">إما $\\tau \\le T_p$: يتبع تموجات الحاملة؛ أو $\\tau \\ge T_s$: لا يواكب الهبوط السريع للغلاف!</span>
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-purple-500/30">
                      <b class="text-purple-400 text-sm block mb-1.5">3️⃣ الطابق الثالث: إزالة المركبة المستمرة ($C_3 - R_3$ على التوالي):</b>
                      يخرج من كاشف الغلاف توتر غلاف مزاح نحو الأعلى بالمركبة المستمرة $U'_0$:<br/>
                      $$u_{\\text{env}}(t) \\approx k'\\big[s(t) + U_0\\big]$$
                      • يمر هذا التوتر عبر ثنائي القطب $R_3 C_3$ على التوالي (تُؤخذ الإشارة بين مربطَي المقاومة $R_3$): <b>مرشح ممرر للترددات العالية (<code>Passe-haut</code>)</b>.<br/>
                      • الدور: <b>حذف المركبة المستمرة</b> $U'_0$ لأن المكثف يمنع مرور التيار المستمر ($f=0$)، فتخرج إشارة صافية متناسبة مع $s(t)$!
                    </div>
                  </div>

                  <!-- SVG Diagram: Complete 3-Stage AM Radio Receiver + 3 Signal Waveforms -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardAMDemodulationChain">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📻 التبيانة الكاملة لمستقبِل إذاعي AM (الطوابق الثلاثة) ومنحنيات الإشارة في كل مرحلة ومقارنة $\\tau = RC$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\text{Passe}-bande (LC) \\to \\text{Passe}-bas (\\text{Diode}+RC) \\to \\text{Passe}-haut (C'R')$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 258" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP9Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                        </defs>

                        <!-- Top Panel: Full 3-Stage Circuit Schematic (y: 8..122) -->
                        <rect x="10" y="8" width="660" height="112" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <!-- Stage dividers -->
                        <line x1="205" y1="16" x2="205" y2="112" stroke="#334155" stroke-width="1" stroke-dasharray="4,3"/>
                        <line x1="478" y1="16" x2="478" y2="112" stroke="#334155" stroke-width="1" stroke-dasharray="4,3"/>

                        <text x="108" y="24" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">1. Circuit Bouchon LC</text>
                        <foreignObject x="243" y="13.1" width="198.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="2. \\text{Detecteur} d'enveloppe (RC)"></div></foreignObject>
                        <foreignObject x="472.5" y="13.1" width="203.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:8.16px;font-weight:700;" data-svg-math="3. \\text{Suppression} U0 (\\text{Passe}-haut)"></div></foreignObject>

                        <!-- Antenna & Stage 1 (LC parallel) -->
                        <polyline points="30,30 38,44 46,30" fill="none" stroke="#34d399" stroke-width="1.8"/>
                        <line x1="38" y1="30" x2="38" y2="48" stroke="#34d399" stroke-width="1.8"/>
                        <line x1="38" y1="48" x2="232" y2="48" stroke="#94a3b8" stroke-width="1.8"/>
                        <!-- Bottom ground rail -->
                        <line x1="38" y1="98" x2="644" y2="98" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="38" y1="98" x2="38" y2="108" stroke="#94a3b8" stroke-width="1.6"/>
                        <line x1="30" y1="108" x2="46" y2="108" stroke="#94a3b8" stroke-width="1.6"/>

                        <!-- Coil L -->
                        <line x1="92" y1="48" x2="92" y2="56" stroke="#94a3b8" stroke-width="1.6"/>
                        <path d="M 92 56 A 5 5 0 0 1 92 66 A 5 5 0 0 1 92 76 A 5 5 0 0 1 92 86" fill="none" stroke="#38bdf8" stroke-width="2"/>
                        <line x1="92" y1="86" x2="92" y2="98" stroke="#94a3b8" stroke-width="1.6"/>
                        <foreignObject x="26" y="64.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#7dd3fc;font-size:8.64px;font-weight:700;" data-svg-math="L"></div></foreignObject>

                        <!-- Variable Capacitor C1 -->
                        <line x1="154" y1="48" x2="154" y2="69" stroke="#94a3b8" stroke-width="1.6"/>
                        <line x1="142" y1="69" x2="166" y2="69" stroke="#22d3ee" stroke-width="2.2"/>
                        <line x1="142" y1="77" x2="166" y2="77" stroke="#22d3ee" stroke-width="2.2"/>
                        <line x1="143" y1="83" x2="165" y2="63" stroke="#fbbf24" stroke-width="1.4" marker-end="url(#arrP9Ax2)"/>
                        <line x1="154" y1="77" x2="154" y2="98" stroke="#94a3b8" stroke-width="1.6"/>
                        <text x="172" y="76" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace">C1</text>

                        <!-- Stage 2: Diode + R2 // C2 -->
                        <polygon points="234,39 234,57 254,48" fill="#fbbf24" stroke="#fde68a" stroke-width="1.4"/>
                        <line x1="254" y1="39" x2="254" y2="57" stroke="#fde68a" stroke-width="2.2"/>
                        <line x1="254" y1="48" x2="520" y2="48" stroke="#94a3b8" stroke-width="1.8"/>
                        <foreignObject x="204" y="23.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="D"></div></foreignObject>

                        <!-- Resistor R2 -->
                        <line x1="316" y1="48" x2="316" y2="58" stroke="#94a3b8" stroke-width="1.6"/>
                        <rect x="307" y="58" width="18" height="30" rx="2" fill="#0f172a" stroke="#f59e0b" stroke-width="1.6"/>
                        <line x1="316" y1="88" x2="316" y2="98" stroke="#94a3b8" stroke-width="1.6"/>
                        <text x="299" y="76" fill="#fcd34d" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">R2</text>

                        <!-- Capacitor C2 -->
                        <line x1="406" y1="48" x2="406" y2="69" stroke="#94a3b8" stroke-width="1.6"/>
                        <line x1="394" y1="69" x2="418" y2="69" stroke="#34d399" stroke-width="2.2"/>
                        <line x1="394" y1="77" x2="418" y2="77" stroke="#34d399" stroke-width="2.2"/>
                        <line x1="406" y1="77" x2="406" y2="98" stroke="#94a3b8" stroke-width="1.6"/>
                        <text x="424" y="76" fill="#6ee7b7" font-size="9" font-weight="bold" font-family="monospace">C2</text>

                        <!-- Stage 3: Coupling Capacitor C3 + Output Resistor R3 -->
                        <line x1="520" y1="38" x2="520" y2="58" stroke="#c084fc" stroke-width="2.4"/>
                        <line x1="529" y1="38" x2="529" y2="58" stroke="#c084fc" stroke-width="2.4"/>
                        <line x1="529" y1="48" x2="644" y2="48" stroke="#94a3b8" stroke-width="1.8"/>
                        <text x="524" y="34" fill="#d8b4fe" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">C3</text>

                        <line x1="590" y1="48" x2="590" y2="58" stroke="#94a3b8" stroke-width="1.6"/>
                        <rect x="581" y="58" width="18" height="30" rx="2" fill="#0f172a" stroke="#c084fc" stroke-width="1.6"/>
                        <line x1="590" y1="88" x2="590" y2="98" stroke="#94a3b8" stroke-width="1.6"/>
                        <text x="574" y="76" fill="#e9d5ff" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">R3</text>

                        <circle cx="644" cy="48" r="3" fill="#c084fc"/>
                        <circle cx="644" cy="98" r="3" fill="#94a3b8"/>
                        <foreignObject x="610" y="65.1" width="68.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e9d5ff;font-size:8.16px;font-weight:700;" data-svg-math="s(t)"></div></foreignObject>

                        <!-- Bottom Panel: Three Waveform Diagnostics (y: 128..248) -->
                        <!-- Subpanel A: Rectified + Good Envelope -->
                        <rect x="10" y="128" width="274" height="122" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="45.5" y="134.1" width="203.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Kachef Jayyid}: Tp \\ll R2C2 \\lt Ts"></div></foreignObject>
                        <line x1="26" y1="220" x2="274" y2="220" stroke="#475569" stroke-width="1.2"/>
                        <polyline points="38.0,164.0 43.1,220.0 48.2,220.0 53.3,166.7 58.4,220.0 63.6,220.0 68.7,173.9 73.8,220.0 78.9,220.0 84.0,183.9 89.1,220.0 94.2,220.0 99.3,193.8 104.4,220.0 109.6,220.0 114.7,201.1 119.8,220.0 124.9,220.0 130.0,203.7 135.1,220.0 140.2,220.0 145.3,201.1 150.4,220.0 155.6,220.0 160.7,193.8 165.8,220.0 170.9,220.0 176.0,183.9 181.1,220.0 186.2,220.0 191.3,173.9 196.4,220.0 201.6,220.0 206.7,166.7 211.8,220.0 216.9,220.0 222.0,164.0 227.1,220.0 232.2,220.0 237.3,166.7 242.4,220.0 247.6,220.0 252.7,173.9 257.8,220.0 262.9,220.0 268.0,183.9" fill="none" stroke="rgba(148,163,184,0.45)" stroke-width="1"/>
                        <polyline points="38.0,164.0 40.6,168.2 43.1,172.0 45.7,175.6 48.2,178.9 50.8,181.9 53.3,166.7 55.9,170.6 58.4,174.3 61.0,177.7 63.6,180.8 66.1,183.7 68.7,173.9 71.2,177.4 73.8,180.5 76.3,183.5 78.9,186.2 81.4,188.7 84.0,183.9 86.6,186.6 89.1,189.0 91.7,191.3 94.2,193.5 96.8,195.4 99.3,193.8 101.9,195.8 104.4,197.6 107.0,199.2 109.6,200.8 112.1,202.2 114.7,201.1 117.2,202.5 119.8,203.8 122.3,205.0 124.9,206.1 127.4,207.1 130.0,203.7 132.6,204.9 135.1,206.1 137.7,207.1 140.2,208.1 142.8,208.9 145.3,201.1 147.9,202.5 150.4,203.8 153.0,205.0 155.6,206.1 158.1,207.1 160.7,193.8 163.2,195.8 165.8,197.6 168.3,199.2 170.9,200.8 173.4,202.2 176.0,183.9 178.6,186.6 181.1,189.0 183.7,191.3 186.2,193.5 188.8,195.4 191.3,173.9 193.9,177.4 196.4,180.5 199.0,183.5 201.6,186.2 204.1,188.7 206.7,166.7 209.2,170.6 211.8,174.3 214.3,177.7 216.9,180.8 219.4,183.7 222.0,164.0 224.6,168.2 227.1,172.0 229.7,175.6 232.2,178.9 234.8,181.9 237.3,166.7 239.9,170.6 242.4,174.3 245.0,177.7 247.6,180.8 250.1,183.7 252.7,173.9 255.2,177.4 257.8,180.5 260.3,183.5 262.9,186.2 265.4,188.7 268.0,183.9" fill="none" stroke="#34d399" stroke-width="2.1"/>
                        <foreignObject x="23" y="227.8" width="248.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="\\text{Diode} + RC (\\text{suivi precis} + \\text{decalage} U0')"></div></foreignObject>

                        <!-- Subpanel B: Bad Envelope (tau >= Ts) -->
                        <rect x="292" y="128" width="194" height="122" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="287.5" y="134.1" width="203.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Mauvais}: \\tau \\ge Ts (\\text{trop lent})"></div></foreignObject>
                        <line x1="306" y1="220" x2="478" y2="220" stroke="#475569" stroke-width="1.2"/>
                        <polyline points="316.0,164.0 318.7,164.6 321.3,165.3 324.0,165.9 326.7,166.5 329.3,167.1 332.0,167.8 334.7,168.4 337.3,169.0 340.0,169.5 342.7,170.1 345.3,170.7 348.0,171.3 350.7,171.8 353.3,172.4 356.0,172.9 358.7,173.5 361.3,174.0 364.0,174.5 366.7,175.1 369.3,175.6 372.0,176.1 374.7,176.6 377.3,177.1 380.0,177.6 382.7,178.1 385.3,178.6 388.0,179.0 390.7,179.5 393.3,180.0 396.0,180.4 398.7,180.9 401.3,181.3 404.0,181.8 406.7,182.2 409.3,182.7 412.0,183.1 414.7,183.5 417.3,183.9 420.0,179.6 422.7,180.0 425.3,180.5 428.0,180.9 430.7,170.3 433.3,170.9 436.0,171.4 438.7,172.0 441.3,172.6 444.0,164.0 446.7,164.6 449.3,165.3 452.0,165.9 454.7,166.5 457.3,167.1 460.0,167.8 462.7,168.4 465.3,169.0 468.0,169.5 470.7,170.1 473.3,170.7 476.0,171.3" fill="none" stroke="#f43f5e" stroke-width="2.2"/>
                        <foreignObject x="287" y="227.8" width="204.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="\\text{Decharge trop lente} (\\text{distorsion})"></div></foreignObject>

                        <!-- Subpanel C: Centered Audio Signal s(t) after Stage 3 -->
                        <rect x="494" y="128" width="176" height="122" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="486" y="134.1" width="192.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Sortie Passe}-haut: U0 \\text{supprime}"></div></foreignObject>
                        <line x1="502" y1="192" x2="660" y2="192" stroke="#475569" stroke-width="1.2"/>
                        <polyline points="504.0,170.0 507.8,170.4 511.6,171.7 515.4,173.7 519.2,176.4 523.0,179.8 526.8,183.6 530.6,187.7 534.4,192.0 538.2,196.3 542.0,200.4 545.8,204.2 549.6,207.6 553.4,210.3 557.2,212.3 561.0,213.6 564.8,214.0 568.6,213.6 572.4,212.3 576.2,210.3 580.0,207.6 583.8,204.2 587.6,200.4 591.4,196.3 595.2,192.0 599.0,187.7 602.8,183.6 606.6,179.8 610.4,176.4 614.2,173.7 618.0,171.7 621.8,170.4 625.6,170.0 629.4,170.4 633.2,171.7 637.0,173.7 640.8,176.4 644.6,179.8 648.4,183.6 652.2,187.7 656.0,192.0" fill="none" stroke="#c084fc" stroke-width="2.2"/>
                        <text x="582" y="238" fill="#cbd5e1" font-size="8" font-family="monospace" text-anchor="middle">Signal centre autour de 0 V</text>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Lethal Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في إزالة التضمين واختيار مرشح $RC$ (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">انتبه لترتيب الطوابق وقلب متراجحات التردد!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. قلب المتراجحة عند المرور من الأدوار $T_p, T_s$ إلى الترددات $F_p, f_s$:</b>
                      بما أن $T_p = \\frac{1}{F_p}$ و $T_s = \\frac{1}{f_s}$ مع $F_p \\gg f_s$ فإن $T_p \\ll T_s$. لذا يصبح شرط كشف الغلاف الجيد:
                      <b>$\\frac{1}{F_p} \\ll R_2 C_2 \\lt \\frac{1}{f_s}$</b> (لا تكتب أبداً $f_s \\ll RC \\lt F_p$ — البُعد الفيزيائي $[RC] = \\mathrm{T}$ يكشف فوراً أي خطأ!).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. الخلط بين المكثفات الثلاثة وأدوار المرشحات الثلاثة:</b>
                      • الطابق 1 ($LC$ توازي): <b><code>Passe-bande</code></b> (انتقاء $F_p = f_0 = \\frac{1}{2\\pi\\sqrt{L C_1}}$).<br/>
                      • الطابق 2 ($R_2 C_2$ توازي بعد الصمام): <b><code>Passe-bas</code></b> (حذف الحاملة HF وتتبع الغلاف BF).<br/>
                      • الطابق 3 ($C_3 R_3$ توالي): <b><code>Passe-haut</code></b> (عزل التوتر المستمر $U'_0$ لاسترجاع $s(t)$).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. سوء تفسير التشويه عند فشل $\\tau = R_2 C_2$:</b>
                      • إذا كان $\\tau \\le T_p$ (صغيرة جداً): يتبع المكثف نبضات الحاملة السريعة ويُفرغ تقريباً إلى الصفر في كل دور $T_p$.<br/>
                      • إذا كان $\\tau \\ge T_s$ (كبيرة جداً): لا يفرغ المكثف بالسرعة الكافية لمواكبة الهبوط السريع للغلاف فيحدث تشويه للقيعان.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. الخلط بين شروط التضمين الجيد وشروط إزالة التضمين:</b>
                      في الفروض، إذا طُلب <b>شرطا جودة التضمين</b> فأجب بـ $m \\lt 1$ و $F_p \\gg f_s$؛ وإذا طُلب <b>شرط جودة كشف الغلاف (إزالة التضمين)</b> فأجب بـ $T_p \\ll R_2 C_2 \\lt T_s$!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): ضبط دارة الانتقاء $LC$ واختيار مقاومة كاشف الغلاف $R_2$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ننجز مستقبِل AM لاستقبال محطة تبث بإشارة صوتية ترددها $f_s = 1.0\\text{ kHz}$ وموجة حاملة ترددها $F_p = 125\\text{ kHz}$. يتألف الطابق الأول من وشيعة معامل تحريضها $L = 1.60\\text{ mH}$ ومكثف $C_1$؛ ويتألف الطابق الثاني من صمام ثنائي ومكثف $C_2 = 10.0\\text{ nF}$ وموصل أومي $R_2$؛ يليه طابق ثالث مكوّن من مكثف $C_3$ ومقاومة $R_3$.<br/>
                      <b>1.</b> سمِّ الطوابق الثلاثة ونوع المرشح الذي يمثله كل طابق. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب قيمة السعة $C_1$ (بالنانوفاراد $\\text{nF}$) اللازمة لانتقاء هذه المحطة. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>3.</b> تُتاح ثلاث مقاومات في المختبر: $100\\;\\Omega$ و $10.0\\text{ k}\\Omega$ و $200\\text{ k}\\Omega$. أيّها أنسب لتركيبها مكان $R_2$ للحصول على كشف غلاف جيد؟ علّل حسابياً! <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الطوابق الثلاثة وأصناف المرشحات (0.75 ن):</b><br/>
                      • الطابق 1: دارة انتقاء المحطة ($LC$ توازي) — <b>مرشح ممرر للمنطقة (<code>Passe-bande</code>)</b>.<br/>
                      • الطابق 2: كاشف الغلاف ($D + R_2//C_2$) — <b>مرشح ممرر للترددات المنخفضة (<code>Passe-bas</code>)</b>.<br/>
                      • الطابق 3: حذف المركبة المستمرة ($C_3 - R_3$) — <b>مرشح ممرر للترددات العالية (<code>Passe-haut</code>)</b>.</p>
                      <p><b>2. سعة الانتقاء $C_1$ (0.50 ن):</b><br/>
                      عند الانتقاء $f_0 = F_p = \\frac{1}{2\\pi\\sqrt{L C_1}} \\implies C_1 = \\frac{1}{4\\pi^2 L F_p^2} = \\frac{1}{4\\pi^2 \\times (1.60\\times 10^{-3}) \\times (125\\times 10^3)^2} \\approx$ <b>$1.01\\text{ nF}$</b>.</p>
                      <p><b>3. اختيار المقاومة الأنسب $R_2$ (0.75 ن):</b><br/>
                      • نحسب الدورين: $T_p = \\frac{1}{125\\times 10^3} = 8.0\\;\\mu\\text{s}$ و $T_s = \\frac{1}{1.0\\times 10^3} = 1000\\;\\mu\\text{s}$.<br/>
                      • نحسب $\\tau = R_2 C_2$ لكل قيمة مع $C_2 = 10.0\\times 10^{-9}\\text{ F}$:<br/>
                      – من أجل $100\\;\\Omega$: $\\tau = 1.0\\;\\mu\\text{s} \\lt T_p$ (تفريغ سريع جداً $\\leftarrow$ غير مناسب).<br/>
                      – من أجل <b>$10.0\\text{ k}\\Omega$</b>: $\\tau = 100\\;\\mu\\text{s}$، ونلاحظ $T_p = 8.0\\;\\mu\\text{s} \\ll 100\\;\\mu\\text{s} \\lt 1000\\;\\mu\\text{s} = T_s$ (يحقق $\\tau \\gt 10 T_p$ و$\\tau \\lt T_s$ $\\leftarrow$ <b>أنسب مقاومة</b>!).<br/>
                      – من أجل $200\\text{ k}\\Omega$: $\\tau = 2000\\;\\mu\\text{s} \\gt T_s$ (تفريغ بطيء يشوّه الغلاف $\\leftarrow$ غير مناسب).</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): التحليل البُعدي لـ $RC$ وأثر إغفال الطابق الثالث</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> باستعمال معادلة الأبعاد، أثبت أن للمقدار $\\tau = RC$ بُعداً زمنياً ($[RC] = \\mathrm{T}$). <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> عند معاينة التوتر في مخرج الطابق الثاني (قبل $C_3$) ثم في مخرج الطابق الثالث (بعد $C_3 - R_3$)، ماذا يطرأ على القيمة المتوسطة والوسع المتناوب لإشارة الخروج؟ ولماذا يُمنع غالباً إدخال التوتر المستمر مباشرة إلى مضخم الصوت؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. التحليل البُعدي (0.75 ن):</b><br/>
                      من قانون أوم $u = R\\,i \\implies [R] = \\frac{[U]}{[I]}$، ومن العلاقة $i = C\\frac{du}{dt} \\implies [C] = \\frac{[I]\\cdot\\mathrm{T}}{[U]}$.<br/>
                      إذن $[\\tau] = [R]\\cdot[C] = \\frac{[U]}{[I]}\\cdot\\frac{[I]\\cdot\\mathrm{T}}{[U]} =$ <b>$\\mathrm{T}$</b> (الزمن، وحدته الثانية $\\text{s}$).</p>
                      <p><b>2. دور الطابق الثالث على المركبة المستمرة (0.75 ن):</b><br/>
                      يُبقي الطابق الثالث على الجزء المتناوب المتناسب مع $s(t)$ ويحذف فقط <b>المركبة المستمرة $U'_0$</b> فتصبح القيمة المتوسطة معدومة ($0\\text{ V}$)، لأن بقاء مركبة مستمرة عالية يُشبع مضخم الصوت أو يتلفه.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تغيّر تردد الإشارة الصوتية $f_s$ وثبات دارة كشف الغلاف!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يعمل مستقبِل AM على حاملة $F_p = 200\\text{ kHz}$ وبث أولي بتردد $f_s = 2.0\\text{ kHz}$ مع مكثف كشف الغلاف $C_2 = 4.7\\text{ nF}$ ومقاومة مضبوطة على $R_2 = 30.0\\text{ k}\\Omega$.<br/>
                    1) تحقّق من صلاحية هذا الضبط عند $f_s = 2.0\\text{ kHz}$.<br/>
                    2) إذا تغيّر تردد الإشارة المضمِّنة فجأة إلى نغمة حادة ترددها $f'_s = 8.0\\text{ kHz}$ (دون تغيير $R_2$ و$C_2$)، هل يظل كشف الغلاف جيداً؟ علّل حسابياً!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• ثابتة الزمن: $\\tau = R_2 C_2 = (30.0\\times 10^3)(4.7\\times 10^{-9}) = 141\\;\\mu\\text{s}$.<br/>
                      • عند $f_s = 2.0\\text{ kHz}$: $T_p = 5.0\\;\\mu\\text{s}$ و $T_s = 500\\;\\mu\\text{s}$؛ نتحقق أن $5.0\\;\\mu\\text{s} \\ll 141\\;\\mu\\text{s} \\lt 500\\;\\mu\\text{s}$ ($\\tau \\approx 28\\,T_p$)، إذن <b>الكشف جيد جداً</b>.<br/>
                      • عند $f'_s = 8.0\\text{ kHz}$: يصبح الدور الجديد $T'_s = \\frac{1}{8.0\\times 10^3} = 125\\;\\mu\\text{s}$؛ وبما أن <b>$\\tau = 141\\;\\mu\\text{s} \\gt T'_s = 125\\;\\mu\\text{s}$</b>، ينخرق شرط $\\tau \\lt T'_s$ ولا يفرغ المكثف بالسرعة الكافية فيحدث <b>تشويه للغلاف</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
