window.EulerAcademy.registerAxis('phys-14', 'p14-ax2', `

              <div class="space-y-6">
                <!-- 1. Torsion Pendulum, Compound Pendulum & Synchronous Simple Pendulum -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. نواس اللي، النواس الوازن (الذبذبات الصغيرة)، والنواس البسيط المواقت له</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتا 69 و 70</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🌀 أ) نواس اللي (Pendule de torsion):</b>
                      • يطبق سلك اللي عند فتله بزاوية $\\theta$ (بالراديان) <b>مزدوجة لي</b> عزمها $\\mathcal{M}_C = -C\\theta$ حيث $C$ ثابتة اللي للسلك ($\\text{N}\\cdot\\text{m}\\cdot\\text{rad}^{-1}$).<br/>
                      • بتطبيق RFD حول محور السلك (علماً أن خطي تأثير $\\vec{P}$ و $\\vec{T}$ منطبقان مع $(\\Delta) \\implies \\mathcal{M}_{\\Delta}=0$):<br/>
                      $$\\ddot{\\theta} + \\frac{C}{J_{\\Delta}}\\theta = 0$$
                      • في غياب الخمود، المعادلة التفاضلية خطية من الدرجة 2 عند <b>أي وسع مرن</b>، وحلها:<br/>
                      $$\\theta(t) = \\theta_m\\cos\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right) \\qquad ; \\qquad T_0 = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{C}}$$
                      <span class="text-[11px] text-cyan-200">دور نواس اللي $T_0$ مستقل عن الثقالة $g$ وعن الوسع $\\theta_m$ (تطبيق مهم لتحديد عزم القصور $J_{\\Delta}$).</span>
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🕰️ ب) النواس الوازن والنواس البسيط المواقت له:</b>
                      • <b>النواس الوازن (Pendule pesant):</b> جسم صلب ($m, J_{\\Delta}$) يتذبذب في مستوى رأسي حول محور أفقي $(\\Delta)$ يبعد عن مركز قصوره $G$ بمسافة $d = OG \\gt 0$. بتطبيق RFD ($\\mathcal{M}_{\\Delta}(\\vec{R}) = 0$ وعزم الوزن $-mgd\\sin\\theta$):<br/>
                      $$J_{\\Delta}\\ddot{\\theta} = -m g d\\sin\\theta$$
                      • <b>في حالة الذبذبات الصغيرة ($\\theta \\le 15^\\circ$ أي $\\sin\\theta \\approx \\theta$ بالراديان):</b><br/>
                      $$\\ddot{\\theta} + \\frac{mgd}{J_{\\Delta}}\\theta = 0 \\qquad \\implies \\qquad T_0 = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{m\\,g\\,d}}$$
                      • <b>النواس البسيط (طول الخيط $\\ell$, $J_{\\Delta} = m\\ell^2$, $d = \\ell$):</b> $T_0 = 2\\pi\\sqrt{\\frac{\\ell}{g}}$ (مستقل عن الكتلة $m$!).<br/>
                      • <b>النواس البسيط المواقت (Synchrone):</b> نواس بسيط له نفس الدور الخاص للنواس الوازن، وطوله المواقت يساوي: <b>$\\ell = \\frac{J_{\\Delta}}{m\\,d}$</b>!
                    </div>
                  </div>

                  <!-- SVG Diagram: Torsion Pendulum vs Compound Pendulum with Lever Arm -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardP14Ax2TorsionAndPesant">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 المقارنة الهندسية بين نواس اللي ($\\mathcal{M}_C = -C\\theta$) والنواس الوازن ($\\mathcal{M}_P = -mgd\\sin\\theta$)</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$T_0 = 2\\pi\\sqrt{\\frac{J_\\Delta}{C}} \\;\\mid\\; T_0 = 2\\pi\\sqrt{\\frac{J_\\Delta}{mgd}},\\; \\ell_{\\text{sync}} = \\frac{J_\\Delta}{md}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP14Ax2Cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP14Ax2Rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                          <marker id="arrP14Ax2Amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrP14Ax2Em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Torsion + Compound Pendulum Schematics (x: 12..362) -->
                        <rect x="12" y="12" width="350" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="100" y="30" fill="#67e8f9" font-size="8.6" font-weight="bold" font-family="monospace" text-anchor="middle">Pendule de Torsion</text>
                        <foreignObject x="200" y="18" width="150" height="18" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.2px;font-weight:700;" data-svg-math="\\text{Pendule Pesant }(O, G)"></div>
                        </foreignObject>
                        <line x1="187" y1="20" x2="187" y2="225" stroke="#1e293b" stroke-width="1.2"/>

                        <!-- Subpanel 1: Torsion Pendulum centered around (100, 140) -->
                        <line x1="68" y1="42" x2="132" y2="42" stroke="#64748b" stroke-width="2.2"/>
                        <!-- Torsion wire vertically to center (100, 140) -->
                        <line x1="100" y1="42" x2="100" y2="140" stroke="#94a3b8" stroke-width="1.8"/>
                        <foreignObject x="106" y="74" width="54" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.6px;" data-svg-math="\\text{Fil }(C)"></div>
                        </foreignObject>
                        <!-- Equilibrium horizontal dashed rod -->
                        <line x1="36" y1="140" x2="164" y2="140" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <!-- Rotated bar at slight 3D tilted ellipse angle (48, 162) to (152, 118) -->
                        <line x1="48" y1="162" x2="152" y2="118" stroke="#22d3ee" stroke-width="4.2" stroke-linecap="round"/>
                        <circle cx="100" cy="140" r="3.6" fill="#fbbf24"/>
                        <!-- Angle theta arc -->
                        <path d="M 140 140 A 40 40 0 0 0 137 124" fill="none" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arrP14Ax2Amb)"/>
                        <foreignObject x="146" y="125" width="30" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.2px;font-weight:700;" data-svg-math="\\theta"></div>
                        </foreignObject>
                        <!-- Restoring couple Mc arrow curving back toward equilibrium -->
                        <path d="M 74 176 A 32 16 0 0 0 124 172" fill="none" stroke="#34d399" stroke-width="1.8" marker-end="url(#arrP14Ax2Em)"/>
                        <foreignObject x="40" y="187" width="120" height="18" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.8px;font-weight:700;" data-svg-math="\\mathcal{M}_C = -C\\theta"></div>
                        </foreignObject>
                        <text x="100" y="218" fill="#94a3b8" font-size="7.2" font-family="monospace" text-anchor="middle">Tout angle elastique</text>

                        <!-- Subpanel 2: Compound Pendulum pivoted at O(252, 54) -->
                        <circle cx="252" cy="54" r="4.2" fill="#fbbf24" stroke="#ffffff" stroke-width="1"/>
                        <foreignObject x="220" y="43" width="24" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:8.2px;font-weight:700;" data-svg-math="O"></div>
                        </foreignObject>
                        <!-- Vertical equilibrium line -->
                        <line x1="252" y1="54" x2="252" y2="196" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <!-- Reaction R upward at O -->
                        <line x1="252" y1="54" x2="252" y2="34" stroke="#34d399" stroke-width="1.8" marker-end="url(#arrP14Ax2Em)"/>
                        <foreignObject x="259" y="33" width="24" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8px;font-weight:700;" data-svg-math="\\vec{R}"></div>
                        </foreignObject>
                        <!-- Tilted Pendulum Body rotated +24 deg: G at (252 + 88*sin24, 54 + 88*cos24) = (288, 134) -->
                        <line x1="252" y1="54" x2="304" y2="170" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
                        <ellipse cx="288" cy="134" rx="18" ry="28" transform="rotate(-24 288 134)" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" stroke-width="1.4"/>
                        <circle cx="288" cy="134" r="3.4" fill="#ffffff"/>
                        <foreignObject x="299" y="122" width="24" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#ffffff;font-size:8px;font-weight:700;" data-svg-math="G"></div>
                        </foreignObject>
                        <foreignObject x="274" y="86" width="24" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8px;font-weight:700;" data-svg-math="d"></div>
                        </foreignObject>
                        <!-- Weight P = mg downward from G(288, 134) -> (288, 192) -->
                        <line x1="288" y1="134" x2="288" y2="192" stroke="#fb7185" stroke-width="2.1" marker-end="url(#arrP14Ax2Rose)"/>
                        <foreignObject x="295" y="180" width="60" height="18" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8px;font-weight:700;" data-svg-math="\\vec{P} = m\\vec{g}"></div>
                        </foreignObject>
                        <!-- Angle theta arc between vertical and OG -->
                        <path d="M 252 94 A 40 40 0 0 0 268 90" fill="none" stroke="#fbbf24" stroke-width="1.4" marker-end="url(#arrP14Ax2Amb)"/>
                        <foreignObject x="249" y="99" width="24" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8px;font-weight:700;" data-svg-math="\\theta"></div>
                        </foreignObject>
                        <foreignObject x="200" y="207" width="150" height="18" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.2px;" data-svg-math="\\text{Bras de levier} = d\\sin\\theta"></div>
                        </foreignObject>

                        <!-- Right Panel: Formula Cards (x: 374..668) -->
                        <rect x="374" y="12" width="294" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="521" y="30" fill="#6ee7b7" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Lois des Oscillateurs Angulaires</text>

                        <rect x="386" y="42" width="270" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <text x="521" y="55" fill="#67e8f9" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">1. Pendule de Torsion (exact):</text>
                        <foreignObject x="388" y="58" width="266" height="20" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:6.8px;" data-svg-math="\\ddot{\\theta} + \\frac{C}{J_\\Delta}\\theta = 0 \\implies T_0 = 2\\pi\\sqrt{\\frac{J_\\Delta}{C}}"></div>
                        </foreignObject>

                        <rect x="386" y="88" width="270" height="38" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="0.9"/>
                        <foreignObject x="388" y="90" width="266" height="15" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.4px;font-weight:700;" data-svg-math="\\text{2. Pendule Pesant }(\\sin\\theta \\approx \\theta\\text{ rad}) :"></div>
                        </foreignObject>
                        <foreignObject x="388" y="104" width="266" height="20" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:6.7px;" data-svg-math="\\ddot{\\theta} + \\frac{mgd}{J_\\Delta}\\theta = 0 \\implies T_0 = 2\\pi\\sqrt{\\frac{J_\\Delta}{mgd}}"></div>
                        </foreignObject>

                        <rect x="386" y="134" width="270" height="38" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <foreignObject x="388" y="136" width="266" height="15" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.4px;font-weight:700;" data-svg-math="\\text{3. Pendule Simple (masse }m\\text{, fil }\\ell\\text{) :}"></div>
                        </foreignObject>
                        <foreignObject x="388" y="150" width="266" height="20" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:6.8px;" data-svg-math="T_0 = 2\\pi\\sqrt{\\frac{\\ell}{g}} \\;(\\text{indép. de }m)"></div>
                        </foreignObject>

                        <rect x="386" y="180" width="270" height="40" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <text x="521" y="193" fill="#fda4af" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">4. Pendule Simple Synchrone (المواقت):</text>
                        <foreignObject x="388" y="196" width="266" height="22" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:6.8px;" data-svg-math="T_{\\text{simple}} = T_{\\text{pesant}} \\iff \\ell_{\\text{sync}} = \\frac{J_\\Delta}{md}"></div>
                        </foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Classic Dr. Riah Traps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">2. فخاخ قاتلة في التمارين — معيار د. الرياح</span>
                    <span class="text-xs text-slate-400 font-mono">4 أخطاء شائعة في النواس اللي والوازن والبسيط</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: تطبيق $\\sin\\theta \\approx \\theta$ بزاوية بالدرجات بدل الراديان!</b>
                      التقريب الخطي $\\sin\\theta \\approx \\theta$ (وكذلك $\\mathcal{M}_C = -C\\theta$ و $\\theta_m$ في المعادلات الزمنية) لا يصح أبداً إلا إذا كانت $\\theta$ معبراً عنها بـ <b>الراديان ($\\text{rad}$)</b>! حوّل الدرجات فوراً عبر $\\theta_{\\text{rad}} = \\frac{\\pi}{180}\\theta_{\\text{deg}}$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: الخلط بين المسافة $d = OG$ وطول العارضة $L$</b>
                      في عارضة متجانسة طولها $L$ تتأرجح من طرفها $O$، يقع مركز القصور $G$ في المنتصف أي <b>$d = OG = \\frac{L}{2}$</b> وليس $L$! وبما أن $J_{\\Delta} = \\frac{1}{3}mL^2$، فإن طول النواس البسيط المواقت هو <b>$\\ell = \\frac{\\frac{1}{3}mL^2}{m(L/2)} = \\frac{2}{3}L \\neq L$</b>!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: الخلط بين شرط الذبذبات الصغيرة في الوازن ومرونة اللي</b>
                      النواس الوازن والبسيط لا يكون دورانهما جيبباً ذا دور ثابت $T_0 = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{mgd}}$ إلا عند <b>الذبذبات الصغيرة</b> ($\\theta_m \\le 15^\\circ$)؛ بينما نواس اللي تذبذبه جيبي تام لجميع الزوايا المرنة دون تقريب!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: الاعتقاد بتأثر دور النواس البسيط بكتلته $m$ أو استقلاله عن $g$</b>
                      في النواس البسيط $T_0 = 2\\pi\\sqrt{\\frac{\\ell}{g}}$ تختزل الكتلة $m$ تماماً (لا يتغير $T_0$ بمضاعفة الكتلة)، لكنه <b>يتأثر بشدة الثقالة $g$</b> (يزداد على القمر)، على عكس نواس اللي المستقل تماماً عن $g$!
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): نواس اللي — تعيين $T_0$، قياس عزم قصور كتلتين، المعادلة الزمنية، والسرعة الزاوية القصوى</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يتكون نواس لي من سلك ثابتة ليه $C = 0.10\\text{ N}\\cdot\\text{m}\\cdot\\text{rad}^{-1}$ وساق أفقية عزم قصورها حول المحور العمودي $(\\Delta)$ هو $J_0 = 1.0 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$.<br/>
                      <b>1.</b> بتطبيق RFD على الساق لوحدها (في غياب الاحتكاك)، أثبت المعادلة التفاضلية ثم احسب الدور الخاص $T_1$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> نثبت فوق الساق جسمين نقطيين متماثلين كتلة كل منهما $m = 0.15\\text{ kg}$ على بعد $r = 10\\text{ cm}$ من محور الدوران فيصبح عزم القصور الكلي $J_{\\Delta} = J_0 + 2mr^2$. احسب $J_{\\Delta}$ والدور الجديد $T_2$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> ندير المجموعة الحاملة للجسمين انطلاقاً من التوازن بالزاوية $\\theta_0 = +0.20\\text{ rad}$ ونحررها بدون سرعة بدئية عند $t = 0$. اكتب المعادلة الزمنية $\\theta(t)$ ثم احسب التسارع الزاوي الأقصى $|\\ddot{\\theta}|_{\\max}$ وعزم مزدوجة اللي الأقصى $|\\mathcal{M}_C|_{\\max}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة التفاضلية والدور $T_1$ (0.75 ن):</b> عزل الساق: الوزن $\\vec{P}$ وتوتر السلك $\\vec{T}$ يقطعان $(\\Delta)$ فـ $\\mathcal{M}_{\\Delta}(\\vec{P}) = \\mathcal{M}_{\\Delta}(\\vec{T}) = 0$؛ إذن $\\mathcal{M}_C = -C\\theta = J_0\\ddot{\\theta} \\implies$ <b>$\\ddot{\\theta} + \\frac{C}{J_0}\\theta = 0$</b>.<br/>
                      $$T_1 = 2\\pi\\sqrt{\\frac{J_0}{C}} = 2\\pi\\sqrt{\\frac{1.0\\times 10^{-3}}{0.10}} = 2\\pi(0.10) = \\mathbf{0.20\\pi\\text{ s}} \\approx 0.628\\text{ s}$$</p>
                      <p><b>2. عزم القصور الكلي والدور $T_2$ (0.75 ن):</b> ($r = 0.10\\text{ m}$): <b>$J_{\\Delta} = 1.0\\times 10^{-3} + 2(0.15)(0.10)^2 = 4.0\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$</b>.<br/>
                      $$T_2 = 2\\pi\\sqrt{\\frac{4.0\\times 10^{-3}}{0.10}} = 2\\pi(0.20) = \\mathbf{0.40\\pi\\text{ s}} = 2\\,T_1 \\approx 1.257\\text{ s}$$</p>
                      <p><b>3. المعادلة الزمنية والمقادير القصوى (1.00 ن):</b> النبض الخاص $\\omega_0 = \\frac{2\\pi}{T_2} = \\frac{2\\pi}{0.40\\pi} = 5.00\\text{ rad}\\cdot\\text{s}^{-1}$.<br/>
                      من الشروط البدئية $\\theta(0) = +0.20\\text{ rad}$ و $\\dot{\\theta}(0) = 0$: $\\theta_m = 0.20\\text{ rad}$ و $\\varphi_0 = 0 \\implies$ <b>$\\theta(t) = 0.20\\cos(5.00\\,t)\\;(\\text{rad})$</b>.<br/>
                      • <b>$|\\ddot{\\theta}|_{\\max} = \\omega_0^2\\,\\theta_m = 5.00^2 \\times 0.20 = 5.00\\text{ rad}\\cdot\\text{s}^{-2}$</b>.<br/>
                      • <b>$|\\mathcal{M}_C|_{\\max} = C\\,\\theta_m = 0.10 \\times 0.20 = 2.0\\times 10^{-2}\\text{ N}\\cdot\\text{m}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): عارضة متجانسة كنواس وازن في الذبذبات الصغيرة وطول النواس البسيط المواقت لها</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      تشكل ساق متجانسة $OA$ كتلتها $m = 0.60\\text{ kg}$ وطولها $L = 0.60\\text{ m}$ نواساً وازناً قابلاً للتذبذب بدون احتكاك في مستوى شاقولي حول محور أفقي $(\\Delta)$ يمر من طرفها العلوي $O$. عزم قصور الساق حول $(\\Delta)$ هو $J_{\\Delta} = \\frac{1}{3}mL^2$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$). تزيح الساق بزاوية صغيرة $\\theta_m = 8^\\circ$ وتُحرر بدون سرعة بدئية.<br/>
                      <b>1.</b> أثبت المعادلة التفاضلية للحركة في حالة الذبذبات الصغيرة ($\\sin\\theta \\approx \\theta$ بالراديان)، محدداً المسافة $d = OG$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> عرّف النواس البسيط المواقت للنواس الوازن، وأثبت أن طوله هو $\\ell = \\frac{2}{3}L$ ثم احسب قيمته. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب الدور الخاص $T_0$ للساق ثم احسب السرعة الزاوية القصوى $\\dot{\\theta}_{\\max}$ عند المرور بموضع التوازن ($\\theta = 0$). <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة التفاضلية و $d = OG$ (0.75 ن):</b> لأن الساق متجانسة فـ $G$ منتصفها: <b>$d = OG = \\frac{L}{2} = 0.30\\text{ m}$</b>.<br/>
                      RFD ($\\mathcal{M}_{\\Delta}(\\vec{R}) = 0$ وعزم الوزن معيد $-mgd\\sin\\theta$): $J_{\\Delta}\\ddot{\\theta} = -mgd\\sin\\theta$. وللذبذبات الصغيرة ($\\theta \\le 15^\\circ$, $\\sin\\theta \\approx \\theta$): <b>$\\ddot{\\theta} + \\frac{mgd}{J_{\\Delta}}\\theta = 0$</b>.</p>
                      <p><b>2. النواس البسيط المواقت وطوله $\\ell$ (0.75 ن):</b> هو نواس بسيط له نفس الدور الخاص للنواس الوازن عند الذبذبات الصغيرة:<br/>
                      $$2\\pi\\sqrt{\\frac{\\ell}{g}} = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{mgd}} \\implies \\ell = \\frac{J_{\\Delta}}{md} = \\frac{\\frac{1}{3}mL^2}{m(L/2)} = \\mathbf{\\frac{2}{3}L = \\frac{2}{3}(0.60) = 0.40\\text{ m}}$$</p>
                      <p><b>3. الدور الخاص والسرعة الزاوية القصوى (0.75 ن):</b><br/>
                      • <b>$T_0 = 2\\pi\\sqrt{\\frac{\\ell}{g}} = 2\\pi\\sqrt{\\frac{0.40}{10}} = 2\\pi(0.20) = 0.40\\pi \\approx 1.257\\text{ s}$</b>.<br/>
                      • نحول الزاوية للراديان أولاً! $\\theta_m = 8^\\circ \\times \\frac{\\pi}{180} = \\frac{2\\pi}{45} \\approx 0.1396\\text{ rad}$، والنبض $\\omega_0 = \\frac{2\\pi}{0.40\\pi} = 5.00\\text{ rad/s}$:<br/>
                      <b>$\\dot{\\theta}_{\\max} = \\omega_0\\,\\theta_m = 5.00 \\times 0.1396 \\approx 0.698\\text{ rad}\\cdot\\text{s}^{-1}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">مقارنة ساعة النواس البسيط وساعة نواس اللي فوق سطح القمر ($g_L = g_T / 6$)!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يشتغل كل من نواس بسيط ونواس لي على سطح الأرض ($g_T = 9.80\\text{ m}\\cdot\\text{s}^{-2}$) بنفس الدور الخاص تماماً: $T_T = 2.00\\text{ s}$.<br/>
                    ننقل النواسين معاً إلى سطح القمر حيث شدة الثقالة أضعف بـ 6 مرات ($g_L = \\frac{g_T}{6}$). احسب الدور الجديد لكل منهما فوق القمر ($T_{\\text{simple},L}$ و $T_{\\text{torsion},L}$)!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• <b>بالنسبة للنواس البسيط:</b> يعتمد دوره على الثقالة $T_0 = 2\\pi\\sqrt{\\frac{\\ell}{g}}$، فتكون النسبة:<br/>
                      $$\\frac{T_{\\text{simple},L}}{T_T} = \\sqrt{\\frac{g_T}{g_L}} = \\sqrt{6} \\implies T_{\\text{simple},L} = 2.00\\sqrt{6} \\approx \\mathbf{4.90\\text{ s}}$$
                      (يتباطأ النواس البسيط فوق القمر لأن قوة إرجاع الوزن أضعف 6 مرات!).<br/>
                      • <b>بالنسبة لنواس اللي:</b> تعبير دوره $T_0 = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{C}}$ ناتج عن مرونة فتل السلك ولا تدخل فيه شدة الثقالة $g$ بتاتاً؛ إذن يظل دوره ثابتاً لا يتغير: <b>$T_{\\text{torsion},L} = 2.00\\text{ s}$</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);