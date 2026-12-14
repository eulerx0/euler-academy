window.EulerAcademy.registerAxis('phys-05', 'p05-ax2', `

              <div class="space-y-6">
                <!-- 1. Energy Balance (3 Methods), Nuclear Fission & Fusion, Applications & Safety -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">1. الحصيلة الطاقية لتحول نووي $\\Delta E$ (بالطرق الثلاث)، الانشطار والاندماج النوويين</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) الانشطار والاندماج والتطبيقات والأخطار:</b>
                      • <b>الانشطار النووي (Fission):</b> انقسام نواة ثقيلة شطور ($ {}_{92}^{235}\\text{U}$) إثر قذفها بنوترون بطيء ($ {}_{0}^{1}n$) إلى نواتين أخف وأكثر استقراراً مع تحرير طاقة ونوترونات:<br/>
                      $$ {}_{92}^{235}\\text{U} + {}_{0}^{1}n \\longrightarrow {}_{38}^{94}\\text{Sr} + {}_{54}^{139}\\text{Xe} + 3\\,{}_{0}^{1}n$$
                      • <b>الاندماج النووي (Fusion):</b> اتحاد نواتين خفيفتين ($ {}_{1}^{2}\\text{H}$ و $ {}_{1}^{3}\\text{H}$) لتكوين نواة أثقل وأكثر استقراراً تحت حرارة وضغط هائلين:<br/>
                      $$ {}_{1}^{2}\\text{H} + {}_{1}^{3}\\text{H} \\longrightarrow {}_{2}^{4}\\text{He} + {}_{0}^{1}n$$
                      • <b>المفاعل النووي والمردود الطاقي ($\\eta$):</b> يُنتج المفاعل قدرة كهربائية $P_{\\text{élec}} = \\frac{E_{\\text{élec}}}{\\Delta t}$ بمردود $\\eta = \\frac{E_{\\text{élec}}}{E_{\\text{tot}}}$ (حيث $1\\text{ MW} = 10^6\\text{ J}\\cdot\\text{s}^{-1}$ و $1\\text{ kWh} = 3.6\\times 10^6\\text{ J}$ و $1\\text{ jour} = 86400\\text{ s}$).<br/>
                      • <b>التطبيقات والأخطار:</b> إنتاج الكهرباء، الطب النووي ($\\gamma$)، والتأريخ؛ وتستلزم أخطار الإشعاعات المؤيِّنة ($\\alpha, \\beta^-, \\beta^+$) والنفايات طويلة العمر وقاية صارمة (تدريع وحصر).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔋 ب) الطرق الثلاث لحساب الحصيلة الطاقية $\\Delta E$ والطاقة المحررة:</b>
                      لتحول نووي $\\text{Réactifs} \\longrightarrow \\text{Produits}$:<br/>
                      1) <b>انطلاقاً من الكتل (أو طاقات الكتلة):</b>
                      $$\\Delta E = \\left(\\sum m_{\\text{produits}} - \\sum m_{\\text{réactifs}}\\right) c^2 \\lt 0$$
                      2) <b>انطلاقاً من طاقات الربط $E_\\ell$ (انتبه للترتيب المعكوس!):</b>
                      $$\\Delta E = \\sum E_\\ell(\\text{réactifs}) - \\sum E_\\ell(\\text{produits}) \\lt 0$$
                      3) <b>انطلاقاً من مخطط الطاقة (Diagramme d'énergie):</b><br/>
                      $\\Delta E = \\Delta E_1 + \\Delta E_2 = +\\sum E_\\ell(\\text{réactifs}) - \\sum E_\\ell(\\text{produits}) \\lt 0$.<br/>
                      • <b>الطاقة المحررة ($E_{\\text{libérée}}$):</b> $E_{\\text{lib}} = |\\Delta E| = -\\Delta E \\gt 0$، ولعينة كتلتها $m$: <b>$E_{\\text{tot}} = N \\cdot E_{\\text{lib}} = \\frac{m}{M}\\,N_A\\,E_{\\text{lib}}$</b>.<br/>
                      • <b>لماذا تنعكس الإشارة في طريقة $E_\\ell$؟</b> لأن $m(X)c^2 = (Z m_p + N m_n)c^2 - E_\\ell(X)$، وبما أن قانوني صودي يحفظان $\\sum Z_i$ و $\\sum N_i$ تختزل كتل النويات وتبقى $\\sum E_\\ell(\\text{réactifs}) - \\sum E_\\ell(\\text{produits})$ (حيث $E_\\ell({}_{0}^{1}n) = 0$ و $E_\\ell({}_{1}^{1}p) = 0$ و $E_\\ell({}_{\\pm 1}^{0}e) = 0$).<br/>
                      • <b>الكتلة المستهلكة خلال مدة $\\Delta t$:</b> $E_{\\text{tot}} = \\frac{P_{\\text{élec}} \\cdot \\Delta t}{\\eta} = \\frac{m}{M}N_A\\,E_{\\text{lib}}$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Official Nuclear Energy Diagram + 3 Methods Box -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardNuclearEnergyDiagram">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 مخطط الطاقة لتفاعل الاندماج $ {}_{1}^{2}\\text{H} + {}_{1}^{3}\\text{H} \\longrightarrow {}_{2}^{4}\\text{He} + {}_{0}^{1}n$ وتلخيص الطرق الثلاث</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$\\Delta E = Sum El(\\text{react}) - Sum El(\\text{prod}) \\lt 0$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP5En" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                          <marker id="arrP5Up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrP5Dn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                          <marker id="arrP5Ros" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Energy Diagram -->
                        <rect x="12" y="12" width="406" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <line x1="48" y1="216" x2="48" y2="24" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP5En)"/>
                        <foreignObject x="-10" y="20.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:10.08px;font-weight:700;" data-svg-math="E"></div></foreignObject>

                        <!-- Top Level: Separated Nucleons 2p + 3n -->
                        <line x1="92" y1="54" x2="365" y2="54" stroke="#cbd5e1" stroke-width="2.2" stroke-dasharray="4,3"/>
                        <foreignObject x="118" y="29.1" width="220.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:9.6px;font-weight:700;" data-svg-math="\\text{Nucleons separes} : 2 p + 3 n"></div></foreignObject>

                        <!-- Middle Level: Reactants H-2 + H-3 -->
                        <line x1="92" y1="114" x2="210" y2="114" stroke="#22d3ee" stroke-width="2.6"/>
                        <foreignObject x="87.5" y="119.1" width="125.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="H-2 + H-3 (E1)"></div></foreignObject>

                        <!-- Bottom Level: Products He-4 + n -->
                        <line x1="230" y1="192" x2="365" y2="192" stroke="#34d399" stroke-width="2.6"/>
                        <foreignObject x="239" y="197.1" width="118.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="\\text{He}-4 + n\\;(E2)"></div></foreignObject>

                        <!-- Arrow 1: Upward absorption +Sum El(react) = +10.70 MeV -->
                        <line x1="150" y1="112" x2="150" y2="58" stroke="#fbbf24" stroke-width="2" marker-end="url(#arrP5Up)"/>
                        <foreignObject x="158" y="75.8" width="91.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="+10.70 MeV"></div></foreignObject>

                        <!-- Arrow 2: Downward binding -El(He-4) = -28.30 MeV -->
                        <line x1="258" y1="58" x2="258" y2="188" stroke="#34d399" stroke-width="2" marker-end="url(#arrP5Dn)"/>
                        <foreignObject x="266" y="115.8" width="91.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="-28.30 MeV"></div></foreignObject>

                        <!-- Net Drop Arrow: Delta E = -17.60 MeV -->
                        <line x1="150" y1="114" x2="345" y2="114" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
                        <line x1="345" y1="116" x2="345" y2="188" stroke="#f43f5e" stroke-width="2.4" marker-end="url(#arrP5Ros)"/>
                        <foreignObject x="352" y="143.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:9.6px;font-weight:700;" data-svg-math="\\text{DE}=-17.6"></div></foreignObject>

                        <!-- Right Panel: 3 Methods Card -->
                        <rect x="430" y="12" width="238" height="220" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <text x="549" y="36" fill="#fde68a" font-size="11" font-weight="bold" font-family="monospace" text-anchor="middle">3 Methodes Bilan d'Energie</text>
                        <line x1="444" y1="48" x2="654" y2="48" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="427.5" y="59.8" width="243.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="1. \\text{Masses} : (m_{prod} - m_{react})c^{2}"></div></foreignObject>
                        <foreignObject x="443.5" y="85.8" width="211.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="2. El : El(\\text{react}) - El(\\text{prod})"></div></foreignObject>
                        <foreignObject x="443.5" y="111.8" width="211.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="3. \\text{Diagramme} : E_{fin} - E_{ini}"></div></foreignObject>
                        <line x1="444" y1="140" x2="654" y2="140" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="435.5" y="151.1" width="227.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.6px;font-weight:700;" data-svg-math="\\text{Attention} : El(n, p, e) = 0 !"></div></foreignObject>
                        <foreignObject x="449" y="177.1" width="200.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="E_{liberee} = |\\Delta E| \\gt 0"></div></foreignObject>
                        <foreignObject x="466" y="201.8" width="166.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="E_{tot} = N \\cdot E_{liberee}"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ الإشارة والطاقة المحررة والكتل الماكروسكوبية</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ الفخ القاتل #1: «عكس المتفاعلات والنواتج في علاقة طاقات الربط $E_\\ell$!»</b>
                      في صيغة الكتل نكتب $\\text{Produits} - \\text{Réactifs}$، أما في صيغة <b>طاقات الربط</b> فنكتب <b>$\\Delta E = \\sum E_\\ell(\\text{Réactifs}) - \\sum E_\\ell(\\text{Produits})$</b>! قلب هذا الترتيب يُظهر $\\Delta E \\gt 0$ للتفاعل الناشر للطاقة ويفقدك النقطة كلياً!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «حساب طاقة ربط للنوترون $ {}_{0}^{1}n$ أو البروتون أو الإلكترون!»</b>
                      النويات الحرة ($n, p$) والإلكترونات/البوزيترونات ليست أنظمة مرتبطة؛ لذا <b>$E_\\ell({}_{0}^{1}n) = E_\\ell({}_{-1}^{0}e) = E_\\ell(\\gamma) = 0$</b> دائماً!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «عدم التمييز بين الحصيلة $\\Delta E \\lt 0$ والطاقة المحررة $E_{\\text{lib}} = |\\Delta E| \\gt 0$»</b>
                      تُعطى الحصيلة $\\Delta E$ مسبوقة بإشارة سالبة (فقدان المجموعة للطاقة)، بينما تُعبّر الطاقة المحررة $E_{\\text{libérée}}$ دوماً عن قيمة <b>موجبة</b>.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «وحدة الكتلة $M$ ($\\text{g/mol}$) مقابل $m$ بالـ $\\text{kg}$ عند حساب $N$!»</b>
                      في العلاقة $N = \\frac{m}{M} N_A$، إذا كانت $M$ بـ $\\text{g}\\cdot\\text{mol}^{-1}$ فيجب تحويل $m$ إلى <b>الغرام</b> ($1\\text{ kg} = 10^3\\text{ g}$) أو استعمال $N = \\frac{m}{m_{\\text{noyau}}}$ بتوحيد وحدة الكتلتين!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): انشطار الأورانيوم $ {}_{92}^{235}\\text{U}$، الحصيلة بالكتل، وطاقة $1.00\\text{ kg}$ منه</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في مفاعل نووي، تخضع نواة الأورانيوم $ {}_{92}^{235}\\text{U}$ للانشطار وفق المعادلة:
                      $$ {}_{92}^{235}\\text{U} + {}_{0}^{1}n \\longrightarrow {}_{38}^{94}\\text{Sr} + {}_{Z}^{139}\\text{Xe} + x\\,{}_{0}^{1}n$$
                      <b>معطيات:</b> $m({}^{235}\\text{U}) = 234.9934\\text{ u}$؛ $m({}^{94}\\text{Sr}) = 93.8945\\text{ u}$؛ $m({}^{139}\\text{Xe}) = 138.8892\\text{ u}$؛ $m_n = 1.00866\\text{ u}$؛ $1\\text{ u}\\cdot c^2 = 931.5\\text{ MeV}$؛ $1\\text{ MeV} = 1.6\\times 10^{-13}\\text{ J}$؛ $M(\\text{U}) = 235\\text{ g/mol}$؛ $N_A = 6.02\\times 10^{23}\\text{ mol}^{-1}$.<br/>
                      <b>1.</b> حدّد $Z$ و $x$ بتطبيق قانوني صودي. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> احسب بالطريقة الكتلية الحصيلة الطاقية $\\Delta E$ بالـ $\\text{MeV}$ ثم الطاقة المحررة لنواة واحدة بالجول ($\\text{J}$). <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب الطاقة الكلية المحررة $E_{\\text{tot}}$ عند انشطار كتلة $m = 1.00\\text{ kg}$ من الأورانيوم $235$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تحديد $Z$ و $x$ بصودي (0.50 ن):</b><br/>
                      • انحفاظ الشحنة: $92 + 0 = 38 + Z + 0 \\implies Z = 54$؛<br/>
                      • انحفاظ النويات: $235 + 1 = 94 + 139 + x \\implies 236 = 233 + x \\implies x = 3$ (ثلاثة نوترونات).</p>
                      <p><b>2. الحصيلة الطاقية والطاقة المحررة لنواة واحدة (0.75 ن):</b><br/>
                      • $\\Delta m_{\\text{réac}} = m(\\text{Sr}) + m(\\text{Xe}) + 3m_n - [m(\\text{U}) + m_n] = 93.8945 + 138.8892 + 2(1.00866) - 234.9934 = -0.1924\\text{ u}$.<br/>
                      • $\\Delta E = -0.1924 \\times 931.5 \\approx -179.2\\text{ MeV} \\implies E_{\\text{lib}} = 179.2\\text{ MeV} = 179.2 \\times 1.6\\times 10^{-13} \\approx 2.867 \\times 10^{-11}\\text{ J}$.</p>
                      <p><b>3. الطاقة الكلية لـ $m = 1.00\\text{ kg} = 1000\\text{ g}$ (0.75 ن):</b><br/>
                      • عدد النوى: $N = \\frac{m}{M}N_A = \\frac{1000}{235} \\times 6.02\\times 10^{23} \\approx 2.562 \\times 10^{24}$ نواة.<br/>
                      • $E_{\\text{tot}} = N \\cdot E_{\\text{lib}} = 2.562 \\times 10^{24} \\times 2.867 \\times 10^{-11} \\approx 7.35 \\times 10^{13}\\text{ J}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: الحصيلة بطاقات الربط $E_\\ell$ ومخطط الطاقة لتفاعل الاندماج $ {}_{1}^{2}\\text{H} + {}_{1}^{3}\\text{H}$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يحدث داخل النجوم تفاعل الاندماج: $ {}_{1}^{2}\\text{H} + {}_{1}^{3}\\text{H} \\longrightarrow {}_{2}^{4}\\text{He} + {}_{0}^{1}n$.<br/>
                      <b>معطيات:</b> $E_\\ell({}^{2}\\text{H}) = 2.22\\text{ MeV}$؛ $E_\\ell({}^{3}\\text{H}) = 8.48\\text{ MeV}$؛ $E_\\ell({}^{4}\\text{He}) = 28.30\\text{ MeV}$؛ الكتلة المولية لخليط مول واحد من $( {}_{1}^{2}\\text{H} + {}_{1}^{3}\\text{H})$ هي $5.0\\text{ g/mol}$.<br/>
                      <b>1.</b> احسب $\\Delta E$ لهذا التفاعل بطريقة طاقات الربط، واستنتج $E_{\\text{lib}}$ بالجول. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب الطاقة المحررة من اندماج $1.00\\text{ kg}$ من الخليط وقارنها بـ $1.00\\text{ kg}$ من انشطار الأورانيوم. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الحصيلة بطاقات الربط ($E_\\ell({}_{0}^{1}n) = 0$) (0.75 ن):</b><br/>
                      $$\\Delta E = \\left[E_\\ell({}^{2}\\text{H}) + E_\\ell({}^{3}\\text{H})\\right] - E_\\ell({}^{4}\\text{He}) = (2.22 + 8.48) - 28.30 = -17.60\\text{ MeV}$$
                      ومنه $E_{\\text{lib}} = 17.60\\text{ MeV} = 17.60 \\times 1.6\\times 10^{-13} \\approx 2.816 \\times 10^{-12}\\text{ J}$.</p>
                      <p><b>2. الطاقة لكل $1.00\\text{ kg}$ من الخليط (0.75 ن):</b><br/>
                      • عدد أزواج الاندماج: $N = \\frac{1000}{5.0} \\times 6.02\\times 10^{23} = 1.204 \\times 10^{26}$ تفاعل.<br/>
                      • $E_{\\text{tot,fus}} = 1.204 \\times 10^{26} \\times 2.816 \\times 10^{-12} \\approx 3.39 \\times 10^{14}\\text{ J}$ (أكبر بحوالي $4.6$ مرات من انشطار $1\\text{ kg}$ من الأورانيوم!).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">استنتاج طاقة ربط مجهولة انطلاقاً من الحصيلة $\\Delta E$</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يحرر التفتت $ {}_{92}^{238}\\text{U} \\longrightarrow {}_{90}^{234}\\text{Th} + {}_{2}^{4}\\text{He}$ طاقة قدرها $E_{\\text{lib}} = 4.27\\text{ MeV}$ ($\\Delta E = -4.27\\text{ MeV}$).<br/>
                    علماً أن $E_\\ell({}^{238}\\text{U}) = 1801.7\\text{ MeV}$ و $E_\\ell({}^{4}\\text{He}) = 28.30\\text{ MeV}$، احسب $E_\\ell({}^{234}\\text{Th})$ واستنتج $\\xi({}^{234}\\text{Th})$.
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>نطبق علاقة طاقات الربط: $\\Delta E = E_\\ell({}^{238}\\text{U}) - \\left[E_\\ell({}^{234}\\text{Th}) + E_\\ell({}^{4}\\text{He})\\right]$, ومنه:<br/>
                      $$E_\\ell({}^{234}\\text{Th}) = E_\\ell({}^{238}\\text{U}) - \\Delta E - E_\\ell({}^{4}\\text{He}) = 1801.7 - (-4.27) - 28.30 = 1777.67\\text{ MeV}$$
                      ومنه $\\xi({}^{234}\\text{Th}) = \\frac{1777.67}{234} \\approx 7.60\\text{ MeV/nucléon} \\gt \\xi({}^{238}\\text{U}) = 7.57$ (النواة المتولدة أكثر استقراراً).</p>
                    </div>
                  </details>
                </div>
              </div>

`);
