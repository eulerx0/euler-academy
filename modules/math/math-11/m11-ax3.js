window.EulerAcademy.registerAxis('math-11', 'm11-ax3', `

              <div class="space-y-6">
                <!-- 1. Cross Product Definition, Coordinates & Geometric Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الجداء المتجهي $\\vec{u}\\wedge\\vec{v}$، استقامية متجهتين، مساحة مثلث، ومسافة نقطة عن مستقيم</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 121 إلى 125</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) توجيه الفضاء، تعريف $\\vec{u}\\wedge\\vec{v}$، وإحداثياته التحليلية:</b>
                      • في أساس متعامد ممنظم مباشر $(\\vec{i}, \\vec{j}, \\vec{k})$ (قاعدة اليد اليمنى: $\\vec{i}\\wedge\\vec{j}=\\vec{k}$, $\\vec{j}\\wedge\\vec{k}=\\vec{i}$, $\\vec{k}\\wedge\\vec{i}=\\vec{j}$):<br/>
                      • <b>الخواص الهندسية للجداء المتجهي $\\vec{w} = \\vec{u}\\wedge\\vec{v}$:</b> إذا كانتا غير مستقيميتين، فإن $\\vec{w}$ عمودية على $\\vec{u}$ و $\\vec{v}$ معاً، وثلاثي الأوجه $(\\vec{u}, \\vec{v}, \\vec{w})$ مباشر، ومنظمه:<br/>
                      $$\\|\\vec{u}\\wedge\\vec{v}\\| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\,|\\sin(\\vec{u}, \\vec{v})|$$
                      • <b>التخالفية والخطانية:</b> <b>$\\vec{v}\\wedge\\vec{u} = -(\\vec{u}\\wedge\\vec{v})$</b> و $\\vec{u}\\wedge\\vec{u} = \\vec{0}$.<br/>
                      • <b>التعبير التحليلي بالمحددات الصغرى ($\\vec{u}(x,y,z)$ و $\\vec{v}(x',y',z')$):</b>
                      $$\\vec{u}\\wedge\\vec{v} = \\begin{vmatrix} y & y' \\\\ z & z' \\end{vmatrix}\\vec{i} - \\begin{vmatrix} x & x' \\\\ z & z' \\end{vmatrix}\\vec{j} + \\begin{vmatrix} x & x' \\\\ y & y' \\end{vmatrix}\\vec{k}$$
                      <i>انتبه للإشارة السالبة ($-$) أمام المحدّد الثاني لـ $\\vec{j}$!</i>
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📐 ب) التطبيقات الهندسية الأربعة للجداء المتجهي (2BAC PC):</b>
                      1) <b>الاستقامية والمستوى $(ABC)$:</b> $\\vec{u}$ و $\\vec{v}$ مستقيميتان $\\iff \\vec{u}\\wedge\\vec{v} = \\vec{0}$. وإذا كان $\\overrightarrow{AB}\\wedge\\overrightarrow{AC} \\neq \\vec{0}$ فالنقط غير مستقيمية و<b>$\\vec{n} = \\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ منظمية على $(ABC)$</b>.<br/>
                      2) <b>مساحة مثلث ومتوازي أضلاع:</b><br/>
                      $$\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\| \\quad ; \\quad \\mathcal{A}_{ABCD} = \\|\\overrightarrow{AB}\\wedge\\overrightarrow{AD}\\|$$
                      3) <b>مسافة نقطة $\\Omega$ عن مستقيم $D(A, \\vec{u})$:</b>
                      $$d(\\Omega, (D)) = \\frac{\\|\\overrightarrow{A\\Omega}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$$
                      4) <b>الوضع النسبي لمستقيم $(D)$ وفلكة $(S(\\Omega, R))$ (في أمثلة عددية فقط):</b> نحسب $d = d(\\Omega, (D))$؛ إذا كان $d \\gt R \\implies \\emptyset$، $d = R \\implies$ تماس في نقطة، $d \\lt R \\implies$ تقاطع في نقطتين (يُعيَّن إحداثياهما بتعويض تمثيل $(D)$ في $(S)$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Cross Product Right-Hand Rule / Triangle Area & Point-to-Line Distance -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardCrossProductAreaAndPointLineDist">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 التأويل الهندسي للجداء المتجهي: المنظمية على $(ABC)$ ومساحة المثلث مقابل مسافة نقطة عن مستقيم $d(\\Omega,(D))$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$n = AB ^ AC \\;\\mid\\; A_{ABC} = 1/2 ||AB ^ AC|| \\;\\mid\\; d(\\Omega ,D) = ||AOmega ^ u|| / \\|\\vec{u}\\|$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM11Ax3C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrM11Ax3G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                          <marker id="arrM11Ax3P" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#c084fc"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Plane (ABC), Normal AB ^ AC & Triangle Area (x: 12..340) -->
                        <rect x="12" y="12" width="328" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="41.5" y="17.8" width="269.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Normal} AB ^ AC \\&amp; \\text{Aire du Triangle} ABC"></div></foreignObject>

                        <!-- Base Plane (ABC) -->
                        <polygon points="34,200 108,136 318,136 244,200" fill="rgba(34,211,238,0.08)" stroke="#334155" stroke-width="1.2"/>
                        <!-- Triangle ABC shaded inside plane -->
                        <polygon points="104,178 242,178 212,146" fill="rgba(16,185,129,0.24)" stroke="#34d399" stroke-width="1.6"/>
                        <circle cx="104" cy="178" r="3.5" fill="#fbbf24"/>
                        <foreignObject x="93" y="173.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                        <circle cx="242" cy="178" r="3.5" fill="#34d399"/>
                        <foreignObject x="249" y="173.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="B"></div></foreignObject>
                        <circle cx="212" cy="146" r="3.5" fill="#22d3ee"/>
                        <foreignObject x="219" y="136.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="C"></div></foreignObject>

                        <!-- Normal Vector w = AB ^ AC rising perpendicularly from A -->
                        <line x1="104" y1="178" x2="104" y2="66" stroke="#c084fc" stroke-width="2.4" marker-end="url(#arrM11Ax3P)"/>
                        <foreignObject x="112" y="60.4" width="93.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e9d5ff;font-size:8.64px;font-weight:700;" data-svg-math="n = AB ^ AC"></div></foreignObject>
                        <foreignObject x="112" y="75.5" width="109.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#c084fc;font-size:7.3px;" data-svg-math="(\\text{Normal} a (ABC))"></div></foreignObject>
                        <polyline points="104,167 115,167 115,178" fill="none" stroke="#94a3b8" stroke-width="1.2"/>

                        <foreignObject x="80" y="207.1" width="192.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.87px;font-weight:700;" data-svg-math="\\text{Aire}(ABC) = 1/2 \\cdot ||AB ^ AC||"></div></foreignObject>

                        <!-- Right Panel: Point-to-Line Distance & Minor Determinant Signs (x: 354..668) -->
                        <rect x="354" y="12" width="314" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="370" y="17.8" width="282.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Distance} d(\\Omega , (D)) \\&amp; \\text{Signes} (+ - +)"></div></foreignObject>

                        <!-- Line (D) slanted -->
                        <line x1="376" y1="138" x2="646" y2="106" stroke="#38bdf8" stroke-width="1.8"/>
                        <text x="646" y="99" fill="#38bdf8" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">(D)</text>

                        <!-- Point A on (D) and Vector u -->
                        <circle cx="412" cy="133.8" r="3.4" fill="#fbbf24"/>
                        <foreignObject x="403" y="135.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                        <line x1="412" y1="133.8" x2="490" y2="124.5" stroke="#34d399" stroke-width="2.2" marker-end="url(#arrM11Ax3G)"/>
                        <foreignObject x="454" y="131.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="u"></div></foreignObject>

                        <!-- Point Omega and Orthogonal Drop H on (D) -->
                        <circle cx="546" cy="54" r="4" fill="#f43f5e" stroke="#ffffff" stroke-width="1.1"/>
                        <foreignObject x="554" y="43.4" width="57.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="\\Omega"></div></foreignObject>
                        <line x1="554" y1="117" x2="546" y2="54" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4,3"/>
                        <circle cx="554" cy="117" r="3.3" fill="#fbbf24"/>
                        <foreignObject x="562" y="118.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="H"></div></foreignObject>
                        <foreignObject x="480" y="81.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="d"></div></foreignObject>

                        <!-- Determinant Sign Reminder Box -->
                        <rect x="372" y="158" width="278" height="62" rx="7" fill="#0f172a" stroke="#f59e0b" stroke-width="0.9"/>
                        <foreignObject x="391.5" y="163.1" width="239.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.97px;font-weight:700;" data-svg-math="d(\\Omega ,(D)) = ||AOmega ^ u|| / \\|\\vec{u}\\|"></div></foreignObject>
                        <foreignObject x="365.5" y="180.8" width="291.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.68px;" data-svg-math="u ^ v : + det_x (i) - det_y (j) + det_z (k)"></div></foreignObject>
                        <foreignObject x="371" y="197.5" width="280.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.2px;font-weight:700;" data-svg-math="\\text{Piege} : Ne \\text{jamais oublier le signe} (-) \\text{devant} j !"></div></foreignObject>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: إشارة الناقص ($-$) أمام محدّد $\\vec{j}$ عند حساب $\\vec{u}\\wedge\\vec{v}$</b>
                      نسيان إشارة الناقص أمام المحدّد الثاني ($-\\left|\\begin{smallmatrix}x & x'\\\\ z & z'\\end{smallmatrix}\\right|\\vec{j}$) يُنتج متجهة غير عمودية! تحقّق دوماً في $5$ ثوانٍ بحساب الجداء السلمي $(\\vec{u}\\wedge\\vec{v})\\cdot\\vec{u} = 0$ و $(\\vec{u}\\wedge\\vec{v})\\cdot\\vec{v} = 0$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: التخالفية $\\vec{v}\\wedge\\vec{u} = -\\vec{u}\\wedge\\vec{v}$ لا التبادلية</b>
                      الجداء المتجهي <b>غير تبادلي</b>! قلب الترتيب يعكس الإشارة، كما أن $\\vec{u}\\wedge\\vec{u} = \\vec{0}$ (وليس $\\|\\vec{u}\\|^2$). وتذكّر أن القسمة على أي عدد غير منعدم في متجهة منظمية $\\vec{n}$ ($\\frac{1}{3}(-3,-3,3)=(-1,-1,1)$) مسموحة لتبسيط معادلة المستوى فقط، لكنها <b>ممنوعة قبل حساب المساحة</b>!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: نسيان $\\frac{1}{2}$ في مساحة المثلث (أو وضعها في متوازي الأضلاع!)</b>
                      مساحة المثلث هي <b>$\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|$</b>، بينما مساحة متوازي الأضلاع $ABCD$ هي <b>$\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AD}\\|$</b> (بدون نصف!)، ولا تنسَ أننا نحسب $A_{ABC}$ بمنظم المتجهة الأصلية $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ لا المبسطة!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: نسيان المقام $\\|\\vec{u}\\|$ في مسافة نقطة عن مستقيم</b>
                      صيغة مسافة $\\Omega$ عن $D(A, \\vec{u})$ هي $\\frac{\\|\\overrightarrow{A\\Omega}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|}$؛ وإهمال القسمة على $\\|\\vec{u}\\|$ خطأ شائع جداً يجعل المسافة تابعة لطول $\\vec{u}$!
                    </div>
                  </div>
                </div>

                <!-- 3. Two Rigorous Worked Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6 space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">3. تطبيقان نموذجيان محلولان بسلم التنقيط الرسمي</span>
                    <span class="text-xs text-slate-400 font-mono">تحرير كامل — صفر ضياع للنقط</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): إحداثيات $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$، معادلة المستوى $(ABC)$، ومساحة المثلث</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في الفضاء المنسوب إلى معلم متعامد ممنظم مباشر $(O, \\vec{i}, \\vec{j}, \\vec{k})$، نعتبر النقط $A(1, 0, -1)$ و $B(2, 1, 1)$ و $C(0, 2, 0)$ و $D(4, 2, 1)$.<br/>
                      <b>1.</b> احسب إحداثيات المتجهة $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ واستنتج أن النقط $A$ و $B$ و $C$ غير مستقيمية. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> استنتج معادلة ديكارتية للمستوى $(ABC)$ واحسب مساحة المثلث $ABC$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب مسافة النقطة $D$ عن المستوى $(ABC)$ واستنتج حجم رباعي الأوجه $ABCD$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ وعدم الاستقامية (1.00 ن):</b><br/>
                      لدينا $\\overrightarrow{AB}(1, 1, 2)$ و $\\overrightarrow{AC}(-1, 2, 1)$.<br/>
                      $$\\overrightarrow{AB}\\wedge\\overrightarrow{AC} = \\begin{vmatrix} 1 & 2 \\\\ 2 & 1 \\end{vmatrix}\\vec{i} - \\begin{vmatrix} 1 & -1 \\\\ 2 & 1 \\end{vmatrix}\\vec{j} + \\begin{vmatrix} 1 & -1 \\\\ 1 & 2 \\end{vmatrix}\\vec{k} = (-3)\\vec{i} - (3)\\vec{j} + (3)\\vec{k} = \\mathbf{(-3, -3, 3)}$$
                      <i>تحقق فوري:</i> $(-3)(1)+(-3)(1)+3(2) = 0$. وبما أن $\\overrightarrow{AB}\\wedge\\overrightarrow{AC} \\neq \\vec{0}$ فإن النقط <b>$A, B, C$ غير مستقيمية</b> وتُحدّد مستوى.</p>
                      <p><b>2. معادلة $(ABC)$ ومساحة المثلث $ABC$ (0.75 ن):</b><br/>
                      • المتجهة $\\vec{n} = -\\frac{1}{3}(\\overrightarrow{AB}\\wedge\\overrightarrow{AC}) = (1, 1, -1)$ منظمية على $(ABC)$ المار من $A(1, 0, -1)$:<br/>
                      $1(x-1) + 1(y-0) - 1(z+1) = 0 \\iff$ <b>$(ABC): x + y - z - 2 = 0$</b> <i>(يتحقق أن $B, C \\in (ABC)$)</i>.<br/>
                      • المساحة (باستعمال المنظم الكامل قبل التبسيط!):
                      $$\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\| = \\frac{1}{2}\\sqrt{(-3)^2 + (-3)^2 + 3^2} = \\mathbf{\\frac{3\\sqrt{3}}{2}}$$</p>
                      <p><b>3. مسافة $D$ وحجم رباعي الأوجه $ABCD$ (0.50 ن):</b><br/>
                      $d(D, (ABC)) = \\frac{|4 + 2 - 1 - 2|}{\\sqrt{1^2+1^2+(-1)^2}} = \\frac{3}{\\sqrt{3}} = \\mathbf{\\sqrt{3}}$.<br/>
                      الحجم (باعتبار الارتفاع $h = d(D,(ABC))$): $V_{ABCD} = \\frac{1}{3}\\mathcal{A}_{ABC}\\cdot h = \\frac{1}{3}\\times\\frac{3\\sqrt{3}}{2}\\times\\sqrt{3} = \\mathbf{\\frac{3}{2}}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): مسافة مركز الفلكة $\\Omega$ عن مستقيم $D(A, \\vec{u})$ بالجداء المتجهي وتقاطعهما</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر الفلكة $(S)$ التي مركزها $\\Omega(1, -1, 2)$ وشعاعها $R = 3$، والمستقيم $(D)$ المار من $A(1, -4, 2)$ والموجه بالمتجهة $\\vec{u}(1, 2, -2)$.<br/>
                      <b>1.</b> احسب $\\overrightarrow{A\\Omega}\\wedge\\vec{u}$ ثم استنتج مسافة النقطة $\\Omega$ عن المستقيم $(D)$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> استنتج أن المستقيم $(D)$ يقطع الفلكة $(S)$ في نقطتين مختلفتين، ثم حدّد إحداثياتهما بالتعويض البارامتري. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب $\\overrightarrow{A\\Omega}\\wedge\\vec{u}$ والمسافة $d(\\Omega, (D))$ (1.00 ن):</b><br/>
                      • $\\overrightarrow{A\\Omega}(1-1, -1+4, 2-2) = (0, 3, 0)$، و $\\vec{u}(1, 2, -2)$ حيث $\\|\\vec{u}\\| = \\sqrt{1+4+4} = 3$.<br/>
                      • $\\overrightarrow{A\\Omega}\\wedge\\vec{u} = \\begin{vmatrix} 3 & 2 \\\\ 0 & -2 \\end{vmatrix}\\vec{i} - \\begin{vmatrix} 0 & 1 \\\\ 0 & -2 \\end{vmatrix}\\vec{j} + \\begin{vmatrix} 0 & 1 \\\\ 3 & 2 \\end{vmatrix}\\vec{k} = (-6, 0, -3)$.<br/>
                      • ومنه المسافة:<br/>
                      $$d(\\Omega, (D)) = \\frac{\\|\\overrightarrow{A\\Omega}\\wedge\\vec{u}\\|}{\\|\\vec{u}\\|} = \\frac{\\sqrt{(-6)^2 + 0 + (-3)^2}}{3} = \\frac{\\sqrt{45}}{3} = \\frac{3\\sqrt{5}}{3} = \\mathbf{\\sqrt{5}}$$</p>
                      <p><b>2. الوضع النسبي وإحداثيات نقطتَي التقاطع (1.00 ن):</b><br/>
                      • بما أن $d(\\Omega, (D)) = \\sqrt{5} \\lt R = 3$ (لأن $5 \\lt 9$)، فإن المستقيم $(D)$ <b>يقطع الفلكة $(S)$ في نقطتين</b>.<br/>
                      • تمثيل $(D)$: $x = 1+t,\\; y = -4+2t,\\; z = 2-2t$؛ نعوّضه في $(S): (x-1)^2+(y+1)^2+(z-2)^2 = 9$:<br/>
                      $t^2 + (2t-3)^2 + (-2t)^2 = 9 \\iff 9t^2 - 12t = 0 \\iff t(3t - 4) = 0 \\implies t_1 = 0$ أو $t_2 = \\frac{4}{3}$.<br/>
                      إذن نقطتا التقاطع هما: <b>$M_1(1, -4, 2)$</b> (وهي $A$) و <b>$M_2\\left(\\frac{7}{3}, -\\frac{4}{3}, -\\frac{2}{3}\\right)$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حساب $\\vec{u}\\wedge\\vec{v}$ دون الوقوع في فخ $\\vec{j}$ وحساب مساحة متوازي الأضلاع!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نعتبر المتجهتين $\\vec{u}(2, -1, 1)$ و $\\vec{v}(1, 3, -2)$ في أساس متعامد ممنظم مباشر.<br/>
                    1) احسب إحداثيات $\\vec{u}\\wedge\\vec{v}$ وتحقق من تعامده مع كل من $\\vec{u}$ و $\\vec{v}$.<br/>
                    2) احسب مساحة متوازي الأضلاع المنشأ على المتجهتين $\\vec{u}$ و $\\vec{v}$ مبسّطاً الجذر!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• حساب الإحداثيات (مع إشارة الناقص أمام $\\vec{j}$):<br/>
                      $\\vec{u}\\wedge\\vec{v} = \\big((-1)(-2)-(1)(3),\\; -[(2)(-2)-(1)(1)],\\; (2)(3)-(-1)(1)\\big) = (2-3,\\; -(-5),\\; 6+1) = \\mathbf{(-1, 5, 7)}$.<br/>
                      • التحقق: $(-1)(2)+5(-1)+7(1) = -2-5+7=0$ و $(-1)(1)+5(3)+7(-2) = -1+15-14=0$.<br/>
                      • مساحة متوازي الأضلاع (<b>بدون $\\frac{1}{2}$</b>):<br/>
                      $$\\mathcal{A} = \\|\\vec{u}\\wedge\\vec{v}\\| = \\sqrt{(-1)^2 + 5^2 + 7^2} = \\sqrt{1 + 25 + 49} = \\sqrt{75} = \\mathbf{5\\sqrt{3}}$$</p>
                    </div>
                  </details>
                </div>
              </div>

`);
