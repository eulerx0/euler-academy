window.EulerAcademy.registerAxis('phys-10', 'p10-ax2', `

              <div class="space-y-6">
                <!-- 1. Newton's 2nd Law & Motion on Horizontal/Inclined Planes -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">1. القانون الثاني لنيوتن وتطبيقه على المستوى الأفقي والمائل (مع أو بدون احتكاك)</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 51 إلى 53</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/30">
                      <b class="text-amber-400 text-sm block mb-1.5">⚖️ أ) المرجع الغاليلي، قوانين نيوتن، ومعادلات MRUA:</b>
                      • <b>المرجع الغاليلي:</b> كل معلم يتحقق فيه مبدأ القصور (القانون الأول: إذا كانت $\\sum\\vec{F}_{\\text{ext}} = \\vec{0}$ فإن $\\vec{v}_G = \\overrightarrow{\\text{Cte}}$). يُعتبر المعلم الأرضي غاليلياً في الدراسات القصيرة.<br/>
                      • <b>القانون الثاني لنيوتن (صلاحيته في المعالم الغاليلية):</b> في معلم غاليلي، يساوي مجموع متجهات القوى الخارجية المطبقة على صلب جداء كتلته $m$ في متجهة تسارع مركز قصوره:<br/>
                      $$\\sum \\vec{F}_{\\text{ext}} = m\\,\\vec{a}_G$$
                      <i>(القانون الثالث للتأثيرات البينية: $\\vec{F}_{A/B} = -\\vec{F}_{B/A}$؛ والبعد: $[F] = \\mathrm{M}\\cdot\\mathrm{L}\\cdot\\mathrm{T}^{-2}$).</i><br/>
                      • <b>المعادلات الزمنية لحركة متغيرة بانتظام ($a_x = \\text{Cte}$):</b><br/>
                      $$v_x(t) = a_x\\,t + v_{0x}, \\quad x(t) = \\frac{1}{2}a_x\\,t^2 + v_{0x}\\,t + x_0, \\quad v_B^2 - v_A^2 = 2a_x(x_B - x_A)$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⛰️ ب) رد الفعل $\\vec{R}$، الاحتكاك $f$، والإسقاط على المستوى المائل والأفقي:</b>
                      • عند التماس باحتكاك، يتفكك رد فعل السطح إلى مركبة منظمية $\\vec{R}_N$ عمودية على السطح وقوة احتكاك $\\vec{f}$ مماسية <b>تعاكس منحى الحركة دائماً</b>:<br/>
                      $$\\vec{R} = \\vec{R}_N + \\vec{f}, \\qquad R = \\sqrt{R_N^2 + f^2}, \\qquad \\tan\\varphi = \\frac{f}{R_N}$$
                      (حيث $\\varphi$ <b>زاوية الاحتكاك</b> و $\\mu = \\tan\\varphi$ معامل الاحتكاك).<br/>
                      • <b>الإسقاط على مستوى مائل بزاوية $\\alpha$ (بمحور $(Ox)$ في منحى الحركة):</b><br/>
                      — <b>نزول نحو الأسفل:</b> $m\\,a_x = m\\,g\\sin\\alpha - f \\implies a_x = g\\sin\\alpha - \\frac{f}{m}$، وعلى المنظمي $R_N = m\\,g\\cos\\alpha$.<br/>
                      — <b>صعود بدفع بدئي ($Ox$ نحو الأعلى):</b> الوزن والاحتكاك يقاومان الصعود معاً $\\implies m\\,a_x = -m\\,g\\sin\\alpha - f$.<br/>
                      • <b>مستوى أفقي بقوة جر مائلة $\\vec{F}$ (بزاوية $\\theta$ فوق الأفقي):</b> $m\\,a_x = F\\cos\\theta - f$ و $R_N = m\\,g - F\\sin\\theta$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Free Body Diagram on Inclined Plane vs v(t) Graph -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardInclinedPlaneForcesProjection">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📐 جرد وإسقاط القوى ($\\vec{P}, \\vec{R}_N, \\vec{f}, \\vec{R}$) على المستوى المائل بزاوية $\\alpha$ ومقارنة مخطط السرعة $v(t)$</span>
                      <span class="text-[11px] text-amber-400" dir="ltr">$m.ax = m.g.\\sin (\\alpha ) - f \\;\\mid\\; \\tan (\\phi ) = f / RN$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP10Ax2C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP10Ax2G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                          <marker id="arrP10Ax2A" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrP10Ax2R" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                          <marker id="arrP10Ax2P" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#c084fc"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Inclined Plane Free Body Diagram -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="37.5" y="16.8" width="269.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Bilan} des \\text{forces} \\&amp; \\text{Projection} (\\alpha )"></div></foreignObject>

                        <!-- Inclined Ramp Triangle (46,89) -> (304,204) -> (46,204) -->
                        <polygon points="46,89 304,204 46,204" fill="rgba(51,65,85,0.28)" stroke="#475569" stroke-width="1.5"/>
                        <foreignObject x="242" y="186.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="\\alpha"></div></foreignObject>
                        <foreignObject x="310" y="185.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="x"></div></foreignObject>

                        <!-- Block (S) -->
                        <polygon points="150.1,135.4 188.5,152.5 199.1,128.8 160.7,111.7" fill="rgba(34,211,238,0.18)" stroke="#22d3ee" stroke-width="1.6"/>
                        <circle cx="175.0" cy="131.2" r="2.8" fill="#ffffff"/>

                        <!-- Weight P vertically down & component Py dashed -->
                        <line x1="175.0" y1="131.2" x2="175.0" y2="188.2" stroke="#c084fc" stroke-width="2.2" marker-end="url(#arrP10Ax2P)"/>
                        <line x1="175.0" y1="131.2" x2="157.1" y2="171.4" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <line x1="157.1" y1="171.4" x2="175.0" y2="188.2" stroke="#64748b" stroke-width="1" stroke-dasharray="2,2"/>

                        <!-- Friction f up-slope, RN normal, Resultant R -->
                        <line x1="175.0" y1="131.2" x2="194.5" y2="87.3" stroke="#34d399" stroke-width="2.1" marker-end="url(#arrP10Ax2G)"/>
                        <line x1="175.0" y1="131.2" x2="142.1" y2="116.5" stroke="#fb7185" stroke-width="2.1" marker-end="url(#arrP10Ax2R)"/>
                        <line x1="175.0" y1="131.2" x2="161.7" y2="72.7" stroke="#fbbf24" stroke-width="2.2" marker-end="url(#arrP10Ax2A)"/>
                        <line x1="194.5" y1="87.3" x2="161.7" y2="72.7" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2"/>

                        <!-- Px arrow parallel down-slope -->
                        <line x1="175.0" y1="131.2" x2="215.0" y2="149.0" stroke="#22d3ee" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#arrP10Ax2C)"/>

                        <foreignObject x="183" y="177.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:8.26px;font-weight:700;" data-svg-math="P"></div></foreignObject>
                        <text x="150" y="167" fill="#cbd5e1" font-size="8" font-family="monospace" text-anchor="end">Py</text>
                        <text x="200" y="88" fill="#6ee7b7" font-size="8.6" font-weight="bold" font-family="monospace">RN</text>
                        <foreignObject x="86" y="103.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:8.26px;font-weight:700;" data-svg-math="f"></div></foreignObject>
                        <foreignObject x="120" y="54.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.26px;font-weight:700;" data-svg-math="R (\\phi )"></div></foreignObject>
                        <foreignObject x="220" y="137.8" width="75.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.68px;font-weight:700;" data-svg-math="Px=mg.\\sin"></div></foreignObject>
                        <foreignObject x="40.5" y="211.8" width="263.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.49px;" data-svg-math="f \\text{toujours opposee} a v \\;\\mid\\; RN = m.g.\\cos (\\alpha )"></div></foreignObject>

                        <!-- Right Panel: v(t) Graph With vs Without Friction -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="370.5" y="16.8" width="275.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Graphe} v(t) : \\text{Pente} a = dv/dt \\&amp; \\text{Aire} d"></div></foreignObject>

                        <line x1="378" y1="192" x2="646" y2="192" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP10Ax2C)"/>
                        <line x1="388" y1="204" x2="388" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP10Ax2C)"/>
                        <text x="646" y="206" fill="#94a3b8" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">t(s)</text>
                        <foreignObject x="332" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="v"></div></foreignObject>

                        <!-- Shaded distance area under friction line -->
                        <polygon points="388,192 598,96 598,192" fill="rgba(52,211,153,0.16)" stroke="none"/>
                        <!-- Line 1: Without friction (steeper) -->
                        <line x1="388" y1="192" x2="578" y2="54" stroke="#22d3ee" stroke-width="2.4"/>
                        <!-- Line 2: With friction (lower slope) -->
                        <line x1="388" y1="192" x2="618" y2="87" stroke="#34d399" stroke-width="2.4"/>
                        <line x1="598" y1="96" x2="598" y2="192" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>

                        <foreignObject x="506" y="64.1" width="145.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.97px;font-weight:700;" data-svg-math="\\text{Sans frottement} (f=0)"></div></foreignObject>
                        <text x="515" y="114" fill="#6ee7b7" font-size="8.3" font-weight="bold" font-family="monospace">Avec frottement f</text>
                        <foreignObject x="477.5" y="157.1" width="125.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a7f3d0;font-size:7.87px;font-weight:700;" data-svg-math="\\text{Aire} = \\text{Distance} d"></div></foreignObject>
                        <text x="598" y="206" fill="#cbd5e1" font-size="8.3" font-family="monospace" text-anchor="middle">t1</text>
                        <foreignObject x="376.5" y="211.8" width="263.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.49px;" data-svg-math="a = (v_{2} - v_{1})/(t_{2} - t_{1}) = g.\\sin (\\alpha ) - f/m"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في قانون نيوتن والمستوى المائل (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">تحقق من $\\sin\\alpha$ مقابل $\\cos\\alpha$ ومن منحى قوة الاحتكاك $\\vec{f}$!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. قلب $\\sin\\alpha$ و $\\cos\\alpha$ عند إسقاط الوزن $\\vec{P}$:</b>
                      تذكر أن المستقيم الشاقولي (اتجاه $\\vec{P}$) والمحور المنظمي $(Oy)$ يتكون بينهما بالضبط زاوية <b>$\\alpha$</b>! لذا الموازي للميل يأخذ <b>$mg\\sin\\alpha$</b> والمنظمي يأخذ <b>$mg\\cos\\alpha$</b> (للتأكد: عندما $\\alpha=0$ يجب أن يختفي الانزلاق $\\sin 0 = 0$).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. فخ إشارة الاحتكاك $\\vec{f}$ عند الصعود مقابل النزول:</b>
                      الاحتكاك يقاوم الحركة <b>دائماً</b>! إذا قُذف الجسم صاعداً (محور $Ox$ نحو الأعلى)، فإن $P_x = -mg\\sin\\alpha$ و <b>$f_x = -f$</b> كلاهما سالب؛ وعندما يتوقف وينزل ينقلب منحى $\\vec{f}$ نحو الأعلى!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. الخلط بين $R_N$ وشدة رد الفعل الكلي $R$:</b>
                      عند وجود احتكاك ($f \\neq 0$) لا يساوي $R$ المركبة $R_N$، بل يميل السطح بالزاوية $\\varphi$ بحيث $\\tan\\varphi = \\frac{f}{R_N}$ وشدته <b>$R = \\sqrt{R_N^2 + f^2}$</b>!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. نسيان شروط التحرير القانونية وإضافة قوى وهمية:</b>
                      تخصم نقطة المنهجية إذا لم تحدد صراحة: 1) المجموعة المدروسة، 2) جرد القوى الخارجية (الوزن، رد الفعل، الخيط... بدون قوة القصور!)، 3) تطبيق القانون الثاني في معلم أرضي نعتبره غاليلياً.
                    </div>
                  </div>
                </div>

                <!-- 3. Two Worked National-Grade Applications with Grading Rubrics -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">2. تطبيقان نموذجيان محرران بسلم التنقيط (معيار د. الرياح والوطني)</span>
                    <span class="text-xs text-slate-400 font-mono">المنهجية الكاملة 20/20</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800 mb-5">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (وطني كلاسيكي): نزول جسم على مستوى مائل باحتكاك (المقادير الحركية والتحريكية)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ينطلق جسم صلب $(S)$ كتلته $m = 0.50\\text{ kg}$ بدون سرعة بدئية من موضع $A$ على مستوى مائل بزاوية $\\alpha = 30^\\circ$، فتبلغ سرعته $v = 4.0\\text{ m/s}$ بعد $\\Delta t = 1.0\\text{ s}$ (نتيجة دالة تآلفية للسرعة $v(t)$). نأخذ $g = 10\\text{ m}\\cdot\\text{s}^{-2}$.<br/>
                      <b>1.</b> احسب تسارع الحركة $a_G$، ثم استنتج بتطبيق القانون الثاني لنيوتن تعبير $a_G$ بدلالة $g, \\alpha, m$ وشدة قوة الاحتكاك الثابتة $f$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> استنتج قيم كل من: $f$، المركبة المنظمية $R_N$، شدة رد الفعل الكلي $R$، وزاوية الاحتكاك $\\varphi$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> احسب المسافة المقطوعة $AB$ خلال $\\Delta t = 1.0\\text{ s}$، ثم استنتج التسارع $a_0$ عند غياب الاحتكاك. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. التسارع والقانون الثاني لنيوتن (1.00 ن):</b><br/>
                      • تسارع الحركة مبيانياً: <b>$a_G = \\frac{\\Delta v}{\\Delta t} = \\frac{4.0 - 0}{1.0} = 4.0\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                      • المجموعة: الجسم $(S)$. القوى: وزنه $\\vec{P}$ ورد فعل المستوى $\\vec{R} = \\vec{R}_N + \\vec{f}$. في المعلم الأرضي الغاليلي:<br/>
                      $\\vec{P} + \\vec{R} = m\\vec{a}_G$. بالإسقاط على المحور $(Ox)$ الموجه نحو أسفل الميل: $m g\\sin\\alpha - f = m a_G \\implies$ <b>$a_G = g\\sin\\alpha - \\frac{f}{m}$</b>.</p>
                      <p><b>2. المقادير التحريكية ($f, R_N, R, \\varphi$) (1.00 ن):</b><br/>
                      • قوة الاحتكاك: <b>$f = m(g\\sin\\alpha - a_G) = 0.50\\times(10\\times 0.50 - 4.0) = 0.50\\text{ N}$</b>.<br/>
                      • بالإسقاط على $(Oy)$ العمودي ($a_y = 0$): $R_N - mg\\cos\\alpha = 0 \\implies$ <b>$R_N = 0.50\\times 10\\times\\frac{\\sqrt{3}}{2} \\approx 4.33\\text{ N}$</b>.<br/>
                      • رد الفعل الكلي: <b>$R = \\sqrt{R_N^2 + f^2} = \\sqrt{18.75 + 0.25} = \\sqrt{19} \\approx 4.36\\text{ N}$</b>.<br/>
                      • زاوية الاحتكاك: $\\tan\\varphi = \\frac{f}{R_N} = \\frac{0.50}{4.33} \\approx 0.1155 \\implies$ <b>$\\varphi \\approx 6.6^\\circ$</b>.</p>
                      <p><b>3. المسافة والتسارع بدون احتكاك (0.50 ن):</b><br/>
                      • المسافة: $AB = \\frac{1}{2}a_G(\\Delta t)^2 = 0.5\\times 4.0\\times 1^2 =$ <b>$2.0\\text{ m}$</b>. بدون احتكاك ($f=0$): <b>$a_0 = g\\sin 30^\\circ = 5.0\\text{ m}\\cdot\\text{s}^{-2}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): مجموعة مرتبطة بخيط وبكرة ($S_1$ على مستوى أفقي باحتكاك + $S_2$ معلق)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ينزلق جسم $(S_1)$ كتلته $m_1 = 0.40\\text{ kg}$ على طاولة أفقية باحتكاك شدته $f = 1.00\\text{ N}$، مشدوداً بخيط غير مدود مهمل الكتلة يمر على بكرة مهملة الكتلة ويتصل بجسم $(S_2)$ كتلته $m_2 = 0.60\\text{ kg}$ يتحرك شاقولياً نحو الأسفل ($g = 10\\text{ m/s}^2$).<br/>
                      <b>1.</b> بتطبيق القانون الثاني لنيوتن على كل من $(S_1)$ و $(S_2)$ (نقبل أن للخيط نفس التوتر $T_1 = T_2 = T$ ونفس التسارع $a_1 = a_2 = a$), أثبت تعبير $a$ بدلالة $m_1, m_2, g, f$ واحسب قيمته. <span class="text-emerald-400 font-mono">(1.25 ن)</span><br/>
                      <b>2.</b> استنتج شدة توتر الخيط $T$، ثم احسب سرعة المجموعة بعد قطع مسافة $d = 1.60\\text{ m}$ انطلاقاً من السكون. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تعبير وحساب التسارع المشترك $a$ (1.25 ن):</b><br/>
                      • على $(S_1)$ وفق المحور الأفقي $(Ox)$ في منحى الحركة: $\\vec{P}_1 + \\vec{R}_1 + \\vec{T}_1 = m_1\\vec{a}_1 \\implies$ <b>$T - f = m_1\\,a$</b>.<br/>
                      • على $(S_2)$ وفق المحور الشاقولي $(Oy)$ الموجه للأسفل: $\\vec{P}_2 + \\vec{T}_2 = m_2\\vec{a}_2 \\implies$ <b>$m_2\\,g - T = m_2\\,a$</b>.<br/>
                      • بجمع المعادلتين لإقصاء $T$: $m_2\\,g - f = (m_1 + m_2)\\,a \\implies$ <b>$a = \\frac{m_2 g - f}{m_1 + m_2} = \\frac{0.60\\times 10 - 1.00}{0.40 + 0.60} = 5.00\\text{ m}\\cdot\\text{s}^{-2}$</b>.</p>
                      <p><b>2. توتر الخيط $T$ والسرعة بعد $d = 1.60\\text{ m}$ (0.75 ن):</b><br/>
                      • <b>$T = f + m_1\\,a = 1.00 + 0.40\\times 5.00 = 3.00\\text{ N}$</b> (نتحقق في $(S_2)$: $6.00 - 0.60\\times 5.00 = 3.00\\text{ N}$).<br/>
                      • بالعلاقة المستقلة عن الزمن ($v_0 = 0$): $v^2 - 0 = 2\\,a\\,d = 2\\times 5.00\\times 1.60 = 16 \\implies$ <b>$v = 4.00\\text{ m}\\cdot\\text{s}^{-1}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حالة الصعود نحو الأعلى بوجود احتكاك (لا تخطئ في إشارة $\\vec{f}$)!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نقذف جسماً $(S)$ كتلته $m = 0.50\\text{ kg}$ من أسفل مستوى مائل بزاوية $\\alpha = 30^\\circ$ نحو <b>الأعلى</b> بسرعة بدئية $v_0 = 6.0\\text{ m}\\cdot\\text{s}^{-1}$، فتعيقه قوة احتكاك ثابتة شدتها $f = 1.50\\text{ N}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$).<br/>
                    احسب التسارع الجبري للصعود $a_x$ (على محور موجه للأعلى)، ثم المسافة القصوى $d_{\\max}$ المقطوعة حتى التوقف اللحظي!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• بما أن الحركة موجهة نحو <b>الأعلى</b> (منحى المحور $(Ox)$)، فإن مركبة الوزن $P_x = -mg\\sin\\alpha$ وقوة الاحتكاك $f_x = -f$ كلاهما سالب (معاكسان للحركة).<br/>
                      • بالقانون الثاني لنيوتن: $m\\,a_x = -mg\\sin 30^\\circ - f \\implies a_x = -10\\times 0.50 - \\frac{1.50}{0.50} = -5.0 - 3.0 =$ <b>$-8.0\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                      • عند أعلى نقطة تنعدم السرعة ($v = 0$): $0^2 - v_0^2 = 2\\,a_x\\,d_{\\max} \\implies$ <b>$d_{\\max} = \\frac{-36}{2(-8.0)} = 2.25\\text{ m}$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
