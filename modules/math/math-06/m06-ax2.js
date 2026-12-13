window.EulerAcademy.registerAxis('math-06', 'm06-ax2', `

              <div class="space-y-6">
                <!-- 1. Geometric Representation, Affixes, Distance, Alignement & Cocyclicité -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. التمثيل الهندسي، اللحق، المسافة $AB = |z_B - z_A|$، الاستقامية والتداور (Cocyclicité)</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">📍 أ) اللحق العقدي للنقطة والمتجهة والمسافة:</b>
                      في المستوى العقدي المنسوب إلى معلم متعامد ممنظم مباشر $(O; \\vec{u}, \\vec{v})$:<br/>
                      • لكل نقطة $M(a,b)$ لحق وحيد $z_M = a + ib$ (ونسمي $M(z)$ صورة $z$).<br/>
                      • <b>لحق المتجهة $\\overrightarrow{AB}$:</b> <b>$z_{\\overrightarrow{AB}} = z_B - z_A$</b>، وخطانية اللحق تعطي $z_{\\alpha\\vec{w}_1 + \\beta\\vec{w}_2} = \\alpha z_{\\vec{w}_1} + \\beta z_{\\vec{w}_2}$ ($\\alpha,\\beta \\in \\mathbb{R}$).<br/>
                      • <b>متوازي الأضلاع ومركز الثقل والمنتصف:</b><br/>
                      – $ABCD$ متوازي أضلاع $\\iff \\overrightarrow{AB} = \\overrightarrow{DC} \\iff z_B - z_A = z_C - z_D$.<br/>
                      – منتصف القطعة $[AB]$: $z_I = \\frac{z_A + z_B}{2}$؛ ومركز ثقل المثلث $ABC$: $z_G = \\frac{z_A + z_B + z_C}{3}$.<br/>
                      • <b>المسافة والمجموعات الهندسية الأساسية:</b><br/>
                      – <b>$AB = \\|\\overrightarrow{AB}\\| = |z_B - z_A|$</b>.<br/>
                      – $|z - z_\\Omega| = R$ ($R \\gt 0$) $\\iff$ الدائرة $(C(\\Omega, R))$.<br/>
                      – $|z - z_A| = |z - z_B|$ $\\iff$ <b>واسط القطعة $[AB]$</b> (مجموعة النقط $MA = MB$).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📏 ب) الاستقامية، التعامد، وتداور أربع نقط ($\\text{Cocyclicité}$):</b>
                      لتكن $A(z_A), B(z_B), C(z_C), D(z_D)$ نقطاً متمايزة مثنى مثنى:<br/>
                      • <b>استقامية ثلاث نقط ($A, B, C$):</b> تكون $A, B, C$ مستقيمية إذا وفقط إذا ارتبطت المتجهتان $\\overrightarrow{AC} = k\\overrightarrow{AB}$ ($k \\in \\mathbb{R}$)، أي:<br/>
                      $$\\frac{z_C - z_A}{z_B - z_A} \\in \\mathbb{R}$$
                      • <b>التعامد ($AB \\perp AC$):</b><br/>
                      $$\\frac{z_C - z_A}{z_B - z_A} \\in i\\mathbb{R}^* \\implies (AB) \\perp (AC)$$
                      (وإذا كان $|\\frac{z_C-z_A}{z_B-z_A}| = 1$ أيضاً، أي خارجها يساوي $\\pm i$، فالمثلث $ABC$ قائم ومتساوي الساقين في $A$).<br/>
                      • <b>تداور أربع نقط غير مستقيمية ($A, B, C, D$):</b> تنتمي إلى نفس الدائرة إذا وفقط إذا تحقق:<br/>
                      $$\\frac{z_D - z_A}{z_D - z_B} \\times \\frac{z_C - z_B}{z_C - z_A} \\in \\mathbb{R}^*$$
                      (ملاحظة: يجمع هذا الشرط حالتي النقط <b>المتداورة</b> والنقط <b>المستقيمية</b> معاً).
                    </div>
                  </div>

                  <!-- SVG Diagram: Complex Plane Distance/Circle & Collinearity/Cocyclicité -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardComplexPlaneGeometryLoci">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🧭 التأويل الهندسي في المستوى العقدي: المسافة، الدائرة، الاستقامية، وتداور 4 نقط</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$AB = |zB - zA| \\;\\mid\\; \\text{Ratio} \\in \\mathbb{R}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM6Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                          <marker id="vecABM6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Vector AB, Midpoint & Circle -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="172" y="34" fill="#67e8f9" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">Distance AB &amp; Cercle</text>
                        <line x1="26" y1="46" x2="318" y2="46" stroke="#334155" stroke-width="1"/>

                        <!-- Vector AB and Midpoint I -->
                        <line x1="48" y1="168" x2="146" y2="82" stroke="#22d3ee" stroke-width="2.4" marker-end="url(#vecABM6)"/>
                        <circle cx="48" cy="168" r="4.5" fill="#cbd5e1"/>
                        <circle cx="146" cy="82" r="4.5" fill="#cbd5e1"/>
                        <circle cx="97" cy="125" r="4" fill="#fbbf24"/>
                        <foreignObject x="44" y="173.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="A(zA)"></div></foreignObject>
                        <foreignObject x="106" y="57.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="B(zB)"></div></foreignObject>
                        <foreignObject x="108" y="125.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="I(zI)"></div></foreignObject>
                        <foreignObject x="38" y="203.8" width="120.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="AB = |zB - zA|"></div></foreignObject>

                        <!-- Circle (Omega, R) -->
                        <circle cx="246" cy="126" r="44" fill="rgba(52,211,153,0.08)" stroke="#34d399" stroke-width="2" stroke-dasharray="5,3"/>
                        <circle cx="246" cy="126" r="4" fill="#34d399"/>
                        <line x1="246" y1="126" x2="278" y2="96" stroke="#6ee7b7" stroke-width="1.6"/>
                        <circle cx="278" cy="96" r="4" fill="#22d3ee"/>
                        <foreignObject x="202" y="131.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="W"></div></foreignObject>
                        <foreignObject x="238" y="61.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="R"></div></foreignObject>
                        <foreignObject x="192" y="203.8" width="108.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="|z - zW| = R"></div></foreignObject>

                        <!-- Right Panel: Alignement & Cocyclicite -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <text x="508" y="34" fill="#fde68a" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">Alignement &amp; Cocyclicite</text>
                        <line x1="362" y1="46" x2="654" y2="46" stroke="#334155" stroke-width="1"/>

                        <!-- Top: 3 Aligned Points A, B, C -->
                        <line x1="376" y1="90" x2="578" y2="62" stroke="#fbbf24" stroke-width="2"/>
                        <circle cx="394" cy="87.5" r="4.5" fill="#22d3ee"/>
                        <circle cx="472" cy="76.7" r="4.5" fill="#22d3ee"/>
                        <circle cx="556" cy="65" r="4.5" fill="#22d3ee"/>
                        <foreignObject x="354" y="93.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                        <foreignObject x="432" y="83.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="B"></div></foreignObject>
                        <foreignObject x="516" y="71.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="C"></div></foreignObject>
                        <foreignObject x="389.5" y="111.8" width="237.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Alignes} \\iff (zC-zA)/(zB-zA) \\in \\mathbb{R}"></div></foreignObject>

                        <line x1="362" y1="136" x2="654" y2="136" stroke="#334155" stroke-width="1"/>

                        <!-- Bottom: 4 Cocyclic Points A, B, C, D on Circle -->
                        <circle cx="424" cy="184" r="32" fill="rgba(168,85,247,0.08)" stroke="#c084fc" stroke-width="1.8"/>
                        <circle cx="396" cy="168" r="4" fill="#34d399"/>
                        <circle cx="430" cy="152" r="4" fill="#34d399"/>
                        <circle cx="454" cy="180" r="4" fill="#34d399"/>
                        <circle cx="418" cy="215" r="4" fill="#34d399"/>
                        <foreignObject x="382" y="157.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                        <foreignObject x="432" y="134.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="B"></div></foreignObject>
                        <foreignObject x="462" y="171.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="C"></div></foreignObject>
                        <foreignObject x="424" y="214.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="D"></div></foreignObject>

                        <foreignObject x="468" y="159.8" width="192.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Cocycliques} (non \\text{alignes})"></div></foreignObject>
                        <foreignObject x="450" y="184.4" width="228.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="((zD-zA)/(zD-zB)).((zC-zB)/(zC-zA))"></div></foreignObject>
                        <foreignObject x="524" y="203.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\in \\mathbb{R} \\cdot"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ ترتيب الرؤوس والواسط والتداور</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «عكس ترتيب الرؤوس في متوازي الأضلاع $ABCD$!»</b>
                      في $ABCD$ متوازي الأضلاع يكون $\\overrightarrow{AB} = \\overrightarrow{DC}$ أي $z_B - z_A = z_C - z_D$، بينما $z_B - z_A = z_D - z_C$ يعطي متوازي الأضلاع $ABDC$! تَحَقَّق دائماً من تساوي لحقي منتصفي القطرين $[AC]$ و$[BD]$.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «تجاهل $\\bar{z}$ داخل معادلة الواسط $|\\bar{z} - w| = |z - a|$!»</b>
                      تذكّر دائماً أن $|\\bar{Z}| = |Z|$! لذلك فالنقط التي تحقق $|\\bar{z} + 1 - 3i| = |z - 2 + i|$ نكتبها أولاً $|\\overline{z + 1 + 3i}| = |z + 1 + 3i| = |z - (-1 - 3i)|$ لتستخرج المركز الصحيح $B(-1 - 3i)$ بدل الخطأ القاتل $(-1 + 3i)$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «الخلط بين المتساويتين $AB = |z_B - z_A|$ و $z_{\\overrightarrow{AB}} = z_B - z_A$!»</b>
                      لحق المتجهة $\\overrightarrow{AB}$ هو <b>العدد العقدي $z_B - z_A$</b> (له إشارة وجزء تخيلي)، أما المسافة $AB$ فهي <b>المعيار $|z_B - z_A| \\in \\mathbb{R}_+$</b>! وكلاهما يبدأ بالثاني ناقص الأول ($z_B - z_A$).
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «إعلان التداور من كون خارج أربع نقط في $\\mathbb{R}^*$ دون نفي الاستقامية!»</b>
                      شرط $\\frac{z_D - z_A}{z_D - z_B} \\times \\frac{z_C - z_B}{z_C - z_A} \\in \\mathbb{R}^*$ يجمع <b>الحالتين معاً</b>: إما $A,B,C,D$ <b>متداورة</b> أو <b>مستقيمية</b>؛ لذلك لا بد من إضافة «وبما أن $A, B, C$ غير مستقيمية (بالتحقق أن $\\frac{z_C-z_A}{z_B-z_A} \\notin \\mathbb{R}$) فإن النقط الأربع متداورة»!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): متوازي الأضلاع، طبيعة المثلث $ABC$، والمنتصف</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في المستوى العقدي نعتبر النقط $A(a = 1 + i)$ و$B(b = 3 + 2i)$ و$C(c = 2 + 4i)$.<br/>
                      <b>1.</b> احسب اللحق $d$ للنقطة $D$ بحيث يكون الرباعي $ABCD$ متوازي أضلاع، ثم حدّد لحق مركزه $I$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب $\\frac{c - b}{a - b}$، ثم استنتج بدقة طبيعة المثلث $ABC$ وأطوال أضلاعه. <span class="text-emerald-400 font-mono">(1.25 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. لحق النقطة $D$ والمركز $I$ (0.75 ن):</b><br/>
                      $ABCD$ متوازي أضلاع $\\iff \\overrightarrow{AB} = \\overrightarrow{DC} \\iff b - a = c - d \\iff d = a + c - b$.<br/>
                      $$d = (1 + i) + (2 + 4i) - (3 + 2i) = 3i$$
                      المركز $I$ هو منتصف القطر $[AC]$: $z_I = \\frac{a + c}{2} = \\frac{3 + 5i}{2} = \\frac{3}{2} + \\frac{5}{2}i$ (ونفسه منتصف $[BD]$: $\\frac{(3+2i)+3i}{2}$).</p>
                      <p><b>2. دراسة الخارج $\\frac{c - b}{a - b}$ وطبيعة المثلث $ABC$ (1.25 ن):</b><br/>
                      $$\\frac{c - b}{a - b} = \\frac{(2 + 4i) - (3 + 2i)}{(1 + i) - (3 + 2i)} = \\frac{-1 + 2i}{-2 - i} = \\frac{(-1 + 2i)(-2 + i)}{(-2)^2 + 1^2} = \\frac{2 - i - 4i + 2i^2}{5} = \\frac{-5i}{5} = -i$$
                      • بما أن $\\frac{c - b}{a - b} = -i \\in i\\mathbb{R}^*$ فإن المستقيمين $(BA)$ و$(BC)$ <b>متعامدان في $B$</b>.<br/>
                      • وبما أن $\\left|\\frac{c - b}{a - b}\\right| = |-i| = 1$ فإن $BC = BA = |2 + i| = \\sqrt{5}$ (و$AC = \\sqrt{10}$).<br/>
                      • <b>الاستنتاج:</b> المثلث $ABC$ <b>قائم الزاوية ومتساوي الساقين في $B$</b> (ومنه المربع $ABCD$!).
                      </p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: إثبات استقامية نقطتين وتداور أربع نقط على نفس الدائرة وتحديد مركزها</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر النقط $A(a = 3 + 2i)$ و$B(b = 3i)$ و$C(c = -1)$ و$D(d = 2 - i)$ و$E(e = -3 + 4i)$.<br/>
                      <b>1.</b> بيّن أن النقط $A$ و$B$ و$E$ مستقيمية، وأن النقط $A$ و$B$ و$C$ غير مستقيمية. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> احسب $K = \\frac{d - a}{d - b} \\times \\frac{c - b}{c - a}$، واستنتج تداور $A, B, C, D$ ثم تحقّق أن مركز هذه الدائرة هو $\\Omega(\\omega = 1 + i)$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الاستقامية وعدم الاستقامية (0.50 ن):</b><br/>
                      • $\\frac{e - a}{b - a} = \\frac{-6 + 2i}{-3 + i} = 2 \\in \\mathbb{R} \\implies$ النقط <b>$A, B, E$ مستقيمية</b>.<br/>
                      • $\\frac{c - a}{b - a} = \\frac{-4 - 2i}{-3 + i} = \\frac{(-4-2i)(-3-i)}{10} = \\frac{10 + 10i}{10} = 1 + i \\notin \\mathbb{R} \\implies$ <b>$A, B, C$ غير مستقيمية</b>.</p>
                      <p><b>2. التداور والمركز $\\Omega$ (1.00 ن):</b><br/>
                      • $\\frac{d - a}{d - b} = \\frac{-1 - 3i}{2 - 4i} = \\frac{(-1-3i)(2+4i)}{20} = \\frac{10 - 10i}{20} = \\frac{1 - i}{2}$.<br/>
                      • $\\frac{c - b}{c - a} = \\frac{-1 - 3i}{-4 - 2i} = \\frac{(1+3i)(4-2i)}{20} = \\frac{10 + 10i}{20} = \\frac{1 + i}{2}$.<br/>
                      • الجداء: $K = \\frac{1 - i}{2} \\times \\frac{1 + i}{2} = \\frac{1^2 + 1^2}{4} = \\frac{1}{2} \\in \\mathbb{R}^*$.<br/>
                      وبما أن $A, B, C$ غير مستقيمية فإن <b>$A, B, C, D$ متداورة</b>!<br/>
                      • التحقق من المركز $\\Omega(1+i)$: $\\Omega A = |2+i| = \\sqrt{5}$، $\\Omega B = |-1+2i| = \\sqrt{5}$، $\\Omega C = |-2-i| = \\sqrt{5}$، $\\Omega D = |1-2i| = \\sqrt{5}$ $\\implies$ تقع جميعها على الدائرة $(C(\\Omega, \\sqrt{5}))$.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">مجموعة النقط $|z - 2 + i| = |\\bar{z} + 1 - 3i|$ (فخ المرافق!)</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    حدّد بدقة مجموعة النقط $M(z)$ من المستوى العقدي التي تحقق:
                    $$|z - 2 + i| = |\\bar{z} + 1 - 3i|$$
                    (حدد نقطتي المرجع بوضوح، سواء باستغلال خواص المعيار/المرافق أو معادلتها الديكارتية).
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• نطبق خاصية $|\\bar{W}| = |W|$ على الطرف الأيمن (مع تفادي الفخ!):<br/>
                      $$|\\bar{z} + 1 - 3i| = |\\overline{\\bar{z} + 1 - 3i}| = |z + 1 + 3i| = |z - (-1 - 3i)|$$
                      • بتعويض $A(2 - i)$ و$B(-1 - 3i)$ تصبح العلاقة:
                      $$|z - z_A| = |z - z_B| \\iff MA = MB$$
                      • إذن مجموعة النقط $M$ هي <b>واسط القطعة $[AB]$</b> حيث $A(2, -1)$ و$B(-1, -3)$ (ومعادلته الديكارتية $6x + 4y + 5 = 0$).</p>
                    </div>
                  </details>
                </div>
              </div>

`);
