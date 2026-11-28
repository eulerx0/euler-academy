window.EulerAcademy.registerAxis('phys-05', 'p05-ax1', `

              <div class="space-y-6">
                <!-- 1. Mass Defect, Binding Energy, Stability per Nucleon & Aston Curve -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">1. النقص الكتلي $\\Delta m$، طاقة الربط $E_\\ell$، طاقة الربط للنويدة $\\xi$ ومنحنى أستون</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚛️ أ) تكافؤ الكتلة-الطاقة والنقص الكتلي $\\Delta m$:</b>
                      • تملك كل مجموعة في حالة سكون كتلتها $m$ طاقة كتلة وفق علاقة أينشتاين: $E = m\\,c^2$ (حيث $c \\approx 3 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$).<br/>
                      • كتلة النواة دائماً <b>أصغر</b> من مجموع كتل نوياتها الحرة؛ ويُعرّف <b>النقص الكتلي $\\Delta m$</b> للنواة $ {}_{Z}^{A}\\text{X}$ بـ:
                      $$\\Delta m = \\left[Z\\,m_p + (A - Z)\\,m_n\\right] - m({}_{Z}^{A}\\text{X}) \\gt 0$$
                      • <b>طاقة الربط للنواة $E_\\ell$:</b> هي الطاقة اللازمة لتفكيك النواة في حالة سكون إلى نوياتها المعزولة والساكنة:
                      $$E_\\ell = \\Delta m \\cdot c^2 \\gt 0$$
                      • <b>وحدات التحويل الحاسمة:</b> $1\\text{ u} = 1.66054 \\times 10^{-27}\\text{ kg} = 931.5\\text{ MeV}/c^2$، و $1\\text{ eV} = 1.6 \\times 10^{-19}\\text{ J} \\implies 1\\text{ MeV} = 1.6 \\times 10^{-13}\\text{ J}$، ومنه $1\\text{ u}\\cdot c^2 = 931.5\\text{ MeV}$ ($E_\\ell(\\text{MeV}) = \\Delta m(\\text{u}) \\times 931.5$).<br/>
                      • <b>ترجمة الكتلة بدلالة $E_\\ell$:</b> $m({}_{Z}^{A}\\text{X})\\,c^2 = \\left[Z\\,m_p + (A - Z)\\,m_n\\right] c^2 - E_\\ell({}_{Z}^{A}\\text{X})$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📉 ب) طاقة الربط بالنسبة لنويدة $\\xi$ ومنحنى أستون (Courbe d’Aston):</b>
                      • لمقارنة استقرار نواتين مختلفتين نستعمل <b>طاقة الربط بالنسبة لنويدة $\\xi$</b> (بوحدة $\\text{MeV/nucléon}$):
                      $$\\xi = \\frac{E_\\ell}{A}$$
                      كلما كانت <b>$\\xi$ أكبر</b> كانت النواة <b>أكثر استقراراً</b>.<br/>
                      • <b>منحنى أستون يمثل $-\\frac{E_\\ell}{A} = f(A)$:</b><br/>
                      1) <b>أخفض منطقة ($40 \\lesssim A \\lesssim 190$):</b> تضم النوى الأكثر استقراراً، وتبلغ ذروة الاستقرار قرب الحديد $ {}_{26}^{56}\\text{Fe}$ ($\\xi \\approx 8.8\\text{ MeV/nucl}$).<br/>
                      2) <b>النوى الخفيفة ($A \\lt 40$):</b> تتطور نحو الاستقرار عبر <b>الاندماج النووي (Fusion)</b>.<br/>
                      3) <b>النوى الثقيلة ($A \\gt 190$):</b> تتطور نحو الاستقرار عبر <b>الانشطار النووي (Fission)</b>.
                    </div>
                  </div>

                  <!-- SVG Diagram: Aston Curve (-El/A vs A) showing Fusion (A<40), Valley of Stability (Fe-56, 40<=A<=190), Fission (A>190) -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardAstonCurveAndStability">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🗺️ منحنى أستون ($-\\frac{E_\\ell}{A} = f(A)$): منطقة الاستقرار ($40 \\lesssim A \\lesssim 190$)، الاندماج، والانشطار</span>
                      <span class="text-[11px] font-mono text-amber-400">Courbe d'Aston : Min en -8.8 MeV/nucl =&gt; Stabilite max</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP5Ast" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                          <marker id="arrP5Cya" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP5Amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Aston Curve -->
                        <rect x="12" y="12" width="406" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>

                        <!-- Top X-axis (y=40, negative downward) & Y-axis (x=72) -->
                        <line x1="62" y1="40" x2="396" y2="40" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP5Ast)"/>
                        <line x1="72" y1="24" x2="72" y2="216" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP5Ast)"/>
                        <text x="404" y="44" fill="#94a3b8" font-size="10.5" font-weight="bold" font-family="monospace">A</text>
                        <text x="64" y="218" fill="#cbd5e1" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="end">-El/A</text>
                        <text x="64" y="44" fill="#94a3b8" font-size="9.5" font-family="monospace" text-anchor="end">0</text>
                        <text x="64" y="182" fill="#6ee7b7" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="end">-8.8</text>

                        <!-- Stability Valley Highlight (40 <= A <= 190: approx x=122 to x=310) -->
                        <rect x="122" y="138" width="188" height="62" rx="6" fill="rgba(52,211,153,0.09)" stroke="#34d399" stroke-width="1" stroke-dasharray="3,3"/>
                        <text x="216" y="194" fill="#6ee7b7" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Zone stable (40 &lt;= A &lt;= 190)</text>

                        <!-- Aston Curve Path -->
                        <path d="M 78 58 Q 86 116, 102 156 Q 112 178, 138 176 C 175 174, 240 162, 310 144 Q 354 134, 386 122" fill="none" stroke="#cbd5e1" stroke-width="2.6"/>

                        <!-- Key Nucleus Dots: H-2 (x=79,y=62), He-4 (x=84,y=142 spike), Fe-56 (x=140,y=176 min), U-235 (x=378,y=124) -->
                        <circle cx="80" cy="64" r="4" fill="#22d3ee"/>
                        <text x="89" y="64" fill="#67e8f9" font-size="9.5" font-weight="bold" font-family="monospace">H-2, H-3</text>

                        <circle cx="140" cy="176" r="4.5" fill="#34d399"/>
                        <text x="148" y="164" fill="#6ee7b7" font-size="9.5" font-weight="bold" font-family="monospace">Fe-56 (Max stab.)</text>

                        <circle cx="378" cy="124" r="4.5" fill="#fbbf24"/>
                        <text x="372" y="114" fill="#fde68a" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="end">U-235</text>

                        <!-- Fusion Arrow (A < 40 -> right-down toward valley) -->
                        <line x1="90" y1="84" x2="128" y2="132" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP5Cya)"/>
                        <text x="116" y="96" fill="#67e8f9" font-size="9.5" font-weight="bold" font-family="monospace">FUSION</text>

                        <!-- Fission Arrow (A > 190 -> left-down toward valley) -->
                        <line x1="364" y1="126" x2="294" y2="148" stroke="#fbbf24" stroke-width="2" marker-end="url(#arrP5Amb)"/>
                        <text x="334" y="158" fill="#fde68a" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">FISSION</text>

                        <!-- Right Panel: Core Equations Summary -->
                        <rect x="430" y="12" width="238" height="220" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <text x="549" y="36" fill="#fde68a" font-size="11" font-weight="bold" font-family="monospace" text-anchor="middle">Cles Masse - Energie</text>
                        <line x1="444" y1="48" x2="654" y2="48" stroke="#334155" stroke-width="1"/>
                        <text x="549" y="72" fill="#67e8f9" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">Dm = Z mp + (A-Z) mn - m(X)</text>
                        <text x="549" y="96" fill="#6ee7b7" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">El = Dm * c^2 &gt; 0 (MeV)</text>
                        <text x="549" y="120" fill="#d8b4fe" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">xi = El / A (MeV/nucleon)</text>
                        <line x1="444" y1="138" x2="654" y2="138" stroke="#334155" stroke-width="1"/>
                        <text x="549" y="162" fill="#fde68a" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">1 u.c^2 = 931.5 MeV</text>
                        <text x="549" y="186" fill="#cbd5e1" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">1 MeV = 1.6 x 10^-13 J</text>
                        <text x="549" y="214" fill="#fda4af" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Plus bas = Plus stable !</text>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ الإشارة ومنحنى أستون ومقارنة الاستقرار</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «مقارنة استقرار نواتين بـ $E_\\ell$ الكلية بدل $\\xi = E_\\ell / A$!»</b>
                      تملك نواة $ {}_{92}^{235}\\text{U}$ طاقة ربط إجمالية $E_\\ell \\approx 1784\\text{ MeV}$ وهي أضخم بـ $3.6$ مرات من $E_\\ell({}_{26}^{56}\\text{Fe}) \\approx 492\\text{ MeV}$، ومع ذلك فالحديد <b>أكثر استقراراً بكثير</b> لأن <b>$\\xi(\\text{Fe}) \\approx 8.79 \\gt \\xi(\\text{U}) \\approx 7.59\\text{ MeV/nucl}$</b>!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «قراءة منحنى أستون بالعكس بسبب الإشارة السالبة $-E_\\ell/A$!»</b>
                      في منحنى أستون محور الأراتيب يحمل علامة <b>ناقص</b> ($-E_\\ell/A$)؛ لذا فالنقطة <b>الأدنى (القعر)</b> توافق أكبر قيمة مطلقة لـ $\\xi$ أي <b>أقصى استقرار</b>، وليس القمة!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «الخلط بين إشارة النقص الكتلي للنواة $\\Delta m \\gt 0$ وتغير الكتلة لتفاعل نووي $\\Delta m_{\\text{réac}} \\lt 0$!»</b>
                      النقص الكتلي لنواة منفردة يُحسب بـ $\\sum m_{\\text{nucléons}} - m({}_{Z}^{A}\\text{X})$ فيكون دائماً <b>موجباً قطعا</b>، وبالتالي طاقة الربط $E_\\ell \\gt 0$ دائماً!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «عدم التحقق من وحدة الكتلة ($\\text{u}$ مقابل $\\text{MeV}/c^2$ مقابل $\\text{kg}$)!»</b>
                      إذا أُعطيت الكتل بـ $\\text{u}$ نحسب مباشرة $E_\\ell(\\text{MeV}) = \\Delta m(\\text{u}) \\times 931.5$، ثم نضرب في $1.6 \\times 10^{-13}$ فقط عند طلب القيمة بالجول ($\\text{J}$).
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): حساب $\\Delta m$، $E_\\ell$ بـ $\\text{MeV}$ و $\\text{J}$، ومقارنة استقرار $ {}_{2}^{4}\\text{He}$ و $ {}_{92}^{235}\\text{U}$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>معطيات:</b> $m_p = 1.00728\\text{ u}$؛ $m_n = 1.00866\\text{ u}$؛ $m({}_{2}^{4}\\text{He}) = 4.00150\\text{ u}$؛ $m({}_{92}^{235}\\text{U}) = 234.9934\\text{ u}$؛ $1\\text{ u}\\cdot c^2 = 931.5\\text{ MeV}$؛ $1\\text{ MeV} = 1.6 \\times 10^{-13}\\text{ J}$.<br/>
                      <b>1.</b> احسب النقص الكتلي $\\Delta m$ ثم طاقة الربط $E_\\ell$ للنواة $ {}_{2}^{4}\\text{He}$ بوحدة $\\text{MeV}$ ثم بالجول ($\\text{J}$). <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> احسب طاقة الربط بالنسبة لنويدة $\\xi$ لكل من $ {}_{2}^{4}\\text{He}$ و $ {}_{92}^{235}\\text{U}$، ثم استنتج أيهما أكثر استقراراً. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب $\\Delta m$ و $E_\\ell$ لنواة الهيليوم $ {}_{2}^{4}\\text{He}$ (1.00 ن):</b><br/>
                      • عدد البروتونات $Z = 2$ وعدد النوترونات $N = 4 - 2 = 2$:
                      $$\\Delta m(\\text{He}) = 2\\,m_p + 2\\,m_n - m({}_{2}^{4}\\text{He}) = 2(1.00728) + 2(1.00866) - 4.00150 = 0.03038\\text{ u}$$
                      • طاقة الربط: $E_\\ell(\\text{He}) = 0.03038 \\times 931.5 \\approx 28.30\\text{ MeV}$؛<br/>
                      وبالجول: $E_\\ell(\\text{He}) = 28.30 \\times 1.6 \\times 10^{-13} \\approx 4.53 \\times 10^{-12}\\text{ J}$.</p>
                      <p><b>2. طاقتا الربط للنويدة $\\xi$ ومقارنة الاستقرار (1.00 ن):</b><br/>
                      • للهيليوم: $\\xi({}_{2}^{4}\\text{He}) = \\frac{28.30}{4} \\approx 7.07\\text{ MeV/nucléon}$.<br/>
                      • للأورانيوم ($Z = 92,\\; N = 235 - 92 = 143$):<br/>
                      $\\Delta m(\\text{U}) = 92(1.00728) + 143(1.00866) - 234.9934 = 1.9147\\text{ u}$؛<br/>
                      $E_\\ell(\\text{U}) = 1.9147 \\times 931.5 \\approx 1783.6\\text{ MeV} \\implies \\xi({}_{92}^{235}\\text{U}) = \\frac{1783.6}{235} \\approx 7.59\\text{ MeV/nucléon}$.<br/>
                      • <b>الاستنتاج:</b> بما أن $\\xi({}_{92}^{235}\\text{U}) \\gt \\xi({}_{2}^{4}\\text{He})$ فإن نواة الأورانيوم $235$ أكثر استقراراً من نواة الهيليوم $4$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: تحديد موقع $ {}_{84}^{210}\\text{Po}$ على منحنى أستون مقارنة بالحديد $ {}_{26}^{56}\\text{Fe}$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>معطيات:</b> $m({}_{84}^{210}\\text{Po}) = 209.9368\\text{ u}$، وطاقة الربط للنويدة للحديد هي $\\xi({}_{26}^{56}\\text{Fe}) = 8.79\\text{ MeV/nucléon}$.<br/>
                      <b>1.</b> احسب طاقة الربط للنويدة $\\xi({}_{84}^{210}\\text{Po})$ وحدّد أي النواتين تقع في أخفض موضع على منحنى أستون. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> في أي منطقة من منحنى أستون يقع البولونيوم $210$؟ وما التحول الكفيل بزيادة استقراره طاقياً؟ <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب $\\xi({}_{84}^{210}\\text{Po})$ (1.00 ن):</b> ($Z = 84,\\; N = 126$)<br/>
                      • $\\Delta m = 84(1.00728) + 126(1.00866) - 209.9368 = 1.7659\\text{ u}$.<br/>
                      • $E_\\ell = 1.7659 \\times 931.5 \\approx 1644.9\\text{ MeV} \\implies \\xi({}_{84}^{210}\\text{Po}) = \\frac{1644.9}{210} \\approx 7.83\\text{ MeV/nucléon}$.<br/>
                      بما أن $-\\xi(\\text{Fe}) = -8.79 \\lt -7.83 = -\\xi(\\text{Po})$، فإن الحديد $ {}_{26}^{56}\\text{Fe}$ يقع في <b>الموضع الأخفض</b> وهو الأكثر استقراراً.</p>
                      <p><b>2. موضع البولونيوم (0.50 ن):</b><br/>
                      لأن $A = 210 \\gt 190$، يقع البولونيوم في منطقة النوى الثقيلة غير المستقرة (يمين المنحنى)، ويتحول نحو الاستقرار بالانشطار أو بالتفتت النووي ($\\alpha$) لينتقل نحو نوى ذات $A$ أصغر وأكثر ترابطاً.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">استنتاج الكتلة الفعلية لنواة انطلاقاً من $\\xi$</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    تبلغ طاقة الربط بالنسبة لنويدة لنواة الأوكسجين $ {}_{8}^{16}\\text{O}$ القيمة $\\xi = 7.98\\text{ MeV/nucléon}$.<br/>
                    باستعمال $m_p = 1.00728\\text{ u}$ و $m_n = 1.00866\\text{ u}$ و $1\\text{ u}\\cdot c^2 = 931.5\\text{ MeV}$، استنتج الكتلة الحقيقية $m({}_{8}^{16}\\text{O})$ بوحدة $\\text{u}$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• طاقة الربط الكلية: $E_\\ell = A \\cdot \\xi = 16 \\times 7.98 = 127.68\\text{ MeV}$.<br/>
                      • النقص الكتلي: $\\Delta m = \\frac{E_\\ell}{931.5} = \\frac{127.68}{931.5} \\approx 0.13707\\text{ u}$.<br/>
                      • من العلاقة $m({}_{8}^{16}\\text{O}) = 8\\,m_p + 8\\,m_n - \\Delta m$:<br/>
                      $$m({}_{8}^{16}\\text{O}) = 8(1.00728) + 8(1.00866) - 0.13707 = 16.12752 - 0.13707 = 15.99045\\text{ u}$$
                      </p>
                    </div>
                  </details>
                </div>
              </div>

`);
