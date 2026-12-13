window.EulerAcademy.registerAxis('phys-14', 'p14-ax1', `

              <div class="space-y-6">
                <!-- 1. Elastic Pendulum in Horizontal, Inclined & Vertical Configurations + Composite -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. النواس المرن (الأفقي، المائل، والرأسي) والمجموعة المتذبذبة المركبة: المعادلة التفاضلية والدور الخاص $T_0$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 68</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🧲 أ) قوة الارتداد والمعادلة التفاضلية في الأوضاع الثلاثة:</b>
                      • يطبق نابض صلابته $K$ ($\\text{N}\\cdot\\text{m}^{-1}$) عند إطالته بـ $\\Delta\\ell = \\ell - \\ell_0$ قوة ارتداد $\\vec{T} = -K\\,\\Delta\\ell\\,\\vec{i}$ تعيد الجسم دائماً نحو موضع توازنه المستقر $O$:<br/>
                      1. <b>الوضع الأفقي ($\\Delta\\ell = x$):</b> $P + R_N = 0$ على المحور العمودي، وعلى $(Ox)$ نجد $T_x = -Kx = m\\ddot{x}$.<br/>
                      2. <b>الوضع المائل ($\\alpha$) والرأسي ($\\alpha = 90^\\circ$):</b> عند التوازن ($x = 0$) يكون النابض مستطيلاً بدئياً بـ <b>$\\Delta\\ell_0$</b> حيث:<br/>
                      <div class="my-1 text-center">$mg\\sin\\alpha = K\\,\\Delta\\ell_0$ &nbsp; <span class="text-slate-400">(ورأسياً:</span> $mg = K\\,\\Delta\\ell_0$<span class="text-slate-400">)</span></div>
                      أثناء الحركة عند الأفصول $x$ تصبح الإطالة الكلية $(\\Delta\\ell_0 + x)$، وبإسقاط القانون الثاني لنيوتن ($mg\\sin\\alpha - K(\\Delta\\ell_0 + x) = m\\ddot{x}$) يُختزل $mg\\sin\\alpha - K\\Delta\\ell_0 = 0$:<br/>
                      $$\\ddot{x} + \\frac{K}{m}x = 0$$
                      • <b>المجموعة المركبة (جسم $m$ + بكرة $(J_{\\Delta}, r)$ + نابض $K$):</b> تصبح المعادلة التفاضلية $\\ddot{x} + \\frac{K}{m + \\frac{J_{\\Delta}}{r^2}}x = 0$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📈 ب) الحل الجيبي، الدور الخاص $T_0$، وتحديد $(X_m, \\varphi_0)$:</b>
                      • في غياب الاحتكاكات، حل المعادلة التفاضلية جيبي تذبذبي (حركة توافقية غير مخمدة):<br/>
                      $$x(t) = X_m\\cos\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right)$$
                      • <b>السرعة والتسارع اللحظيان ($\\omega_0 = \\frac{2\\pi}{T_0} = \\sqrt{\\frac{K}{m}}$):</b><br/>
                      $$\\dot{x}(t) = -\\frac{2\\pi}{T_0}X_m\\sin\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right) \\quad ; \\quad \\ddot{x}(t) = -\\left(\\frac{2\\pi}{T_0}\\right)^2 x(t)$$
                      • <b>الدور الخاص $T_0$ والتردد الخاص $N_0$:</b><br/>
                      $$T_0 = 2\\pi\\sqrt{\\frac{m}{K}} \\qquad ; \\qquad N_0 = \\frac{1}{T_0} = \\frac{1}{2\\pi}\\sqrt{\\frac{K}{m}}$$
                      <span class="text-[11px] text-emerald-200">(وللمجموعة المركبة: $T_0 = 2\\pi\\sqrt{\\frac{m + J_{\\Delta}/r^2}{K}}$). لاحظ أن $T_0$ <b>مستقل عن الوسع $X_m$ وعن زاوية الميل $\\alpha$ وعن الثقالة $g$</b>!</span>
                    </div>
                  </div>

                  <!-- SVG Diagram: Horizontal + Vertical Static Elongation vs Dynamic Oscillation -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardP14Ax1ElasticPendulum">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 تمثيل النواس المرن في الوضعين الأفقي والرأسي: الفرق الحاسم بين $\\Delta\\ell_0$ (التوازن) والأفصول $x(t)$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\vec{T} = -K(\\Delta\\ell_0 + x)\\vec{i} \\;\\mid\\; mg = K\\Delta\\ell_0 \\implies \\ddot{x} + \\frac{K}{m}x = 0$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP14Ax1Cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP14Ax1Rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                          <marker id="arrP14Ax1Amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrP14Ax1Em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Horizontal (top) + Vertical Equilibrium vs Motion (bottom) (x: 12..374) -->
                        <rect x="12" y="12" width="362" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="193" y="27" fill="#67e8f9" font-size="8.8" font-weight="bold" font-family="monospace" text-anchor="middle">Pendule Elastique: Horizontal &amp; Vertical</text>

                        <!-- Top sub-panel: Horizontal spring-mass displaced x > 0 -->
                        <line x1="28" y1="42" x2="28" y2="96" stroke="#64748b" stroke-width="2.4"/>
                        <line x1="24" y1="96" x2="352" y2="96" stroke="#475569" stroke-width="1.3"/>
                        <!-- Spring coils horizontal from x=28 to x=196 centered at y=76 -->
                        <polyline points="28,76 48,76 58,66 72,86 86,66 100,86 114,66 128,86 142,66 156,86 166,76 196,76" fill="none" stroke="#94a3b8" stroke-width="1.7" stroke-linejoin="round"/>
                        <!-- Equilibrium dashed marker at O(160) -->
                        <line x1="160" y1="46" x2="160" y2="107" stroke="#475569" stroke-width="1" stroke-dasharray="3,2"/>
                        <foreignObject x="120" y="106" width="80" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.6px;font-weight:700;" data-svg-math="O\\;(x=0)"></div>
                        </foreignObject>

                        <!-- Mass block at x=196..236, center 216 (displaced right) -->
                        <rect x="196" y="58" width="40" height="36" rx="4" fill="#1e293b" stroke="#22d3ee" stroke-width="1.6"/>
                        <foreignObject x="196" y="68" width="40" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#f8fafc;font-size:8px;font-weight:700;" data-svg-math="G\\,(m)"></div>
                        </foreignObject>
                        <line x1="216" y1="96" x2="216" y2="107" stroke="#22d3ee" stroke-width="1" stroke-dasharray="2,2"/>
                        <foreignObject x="186" y="106" width="60" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.6px;font-weight:700;" data-svg-math="x \\gt 0"></div>
                        </foreignObject>

                        <!-- Restoring force T = -Kx pointing left toward O -->
                        <line x1="196" y1="49" x2="142" y2="49" stroke="#fbbf24" stroke-width="2" marker-end="url(#arrP14Ax1Amb)"/>
                        <foreignObject x="46" y="40" width="90" height="18" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.8px;font-weight:700;" data-svg-math="\\vec{T} = -Kx\\vec{i}"></div>
                        </foreignObject>
                        <!-- Horizontal axis Ox arrow -->
                        <line x1="286" y1="81" x2="346" y2="81" stroke="#94a3b8" stroke-width="1.3" marker-end="url(#arrP14Ax1Cyan)"/>
                        <foreignObject x="288" y="61" width="60" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.8px;font-weight:700;" data-svg-math="x\\,(+)"></div>
                        </foreignObject>

                        <!-- Divider horizontal -->
                        <line x1="24" y1="122" x2="362" y2="122" stroke="#1e293b" stroke-width="1"/>

                        <!-- Bottom sub-panel: Vertical 3 states (A: l0 unloaded, B: equilibre +Dl0, C: oscille +Dl0+x) -->
                        <line x1="36" y1="132" x2="352" y2="132" stroke="#64748b" stroke-width="1.8"/>

                        <!-- Col 1: Unloaded l0 at x=74 -->
                        <foreignObject x="24" y="133" width="100" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.1px;" data-svg-math="\\text{1. À vide }(\\ell_0)"></div>
                        </foreignObject>
                        <polyline points="74,148 74,154 67,158 81,163 67,168 81,173 74,177 74,182" fill="none" stroke="#64748b" stroke-width="1.4"/>
                        <line x1="56" y1="182" x2="346" y2="182" stroke="#334155" stroke-width="0.9" stroke-dasharray="2,2"/>

                        <!-- Col 2: Equilibrium l0 + Dl0 at x=188 -->
                        <foreignObject x="133" y="133" width="110" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.1px;font-weight:700;" data-svg-math="\\text{2. Équilibre }(x=0)"></div>
                        </foreignObject>
                        <polyline points="188,148 188,154 181,160 195,167 181,174 195,181 188,187 188,195" fill="none" stroke="#34d399" stroke-width="1.5"/>
                        <rect x="174" y="195" width="28" height="18" rx="3" fill="#1e293b" stroke="#34d399" stroke-width="1.4"/>
                        <foreignObject x="174" y="196" width="28" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.4px;font-weight:700;" data-svg-math="m"></div>
                        </foreignObject>
                        <foreignObject x="208" y="182" width="46" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.1px;" data-svg-math="\\Delta\\ell_0"></div>
                        </foreignObject>

                        <!-- Col 3: Oscillation l0 + Dl0 + x at x=304 -->
                        <foreignObject x="249" y="133" width="110" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.1px;font-weight:700;" data-svg-math="\\text{3. En mvt }(x \\gt 0)"></div>
                        </foreignObject>
                        <polyline points="304,148 304,155 297,163 311,171 297,179 311,188 304,197 304,207" fill="none" stroke="#fbbf24" stroke-width="1.5"/>
                        <rect x="290" y="207" width="28" height="18" rx="3" fill="#1e293b" stroke="#fbbf24" stroke-width="1.4"/>
                        <foreignObject x="290" y="208" width="28" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.4px;font-weight:700;" data-svg-math="m"></div>
                        </foreignObject>
                        <foreignObject x="226" y="196" width="54" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7px;font-weight:700;" data-svg-math="\\Delta\\ell_0 + x"></div>
                        </foreignObject>

                        <!-- Right Panel: Key Laws & Summary (x: 386..668) -->
                        <rect x="386" y="12" width="282" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="527" y="30" fill="#6ee7b7" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Equations Cles (2BAC PC)</text>

                        <rect x="398" y="42" width="258" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <text x="527" y="55" fill="#67e8f9" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">1. Equilibre (Incline / Vertical):</text>
                        <foreignObject x="400" y="59" width="254" height="18" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7px;" data-svg-math="mg\\sin\\alpha = K\\Delta\\ell_0 \\;\\mid\\; \\text{Vertical : } mg = K\\Delta\\ell_0"></div>
                        </foreignObject>

                        <rect x="398" y="88" width="258" height="38" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <text x="527" y="101" fill="#6ee7b7" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">2. Equation Diff. &amp; Solution:</text>
                        <foreignObject x="400" y="104" width="254" height="20" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:6.6px;" data-svg-math="\\ddot{x} + \\frac{K}{m}x = 0 \\implies x = X_m\\cos\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right)"></div>
                        </foreignObject>

                        <rect x="398" y="134" width="258" height="38" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="0.9"/>
                        <foreignObject x="400" y="136" width="254" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.6px;font-weight:700;" data-svg-math="\\text{3. Période Propre }T_0\\text{ (Isochronisme) :}"></div>
                        </foreignObject>
                        <foreignObject x="400" y="151" width="254" height="19" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:6.8px;" data-svg-math="T_0 = 2\\pi\\sqrt{\\frac{m}{K}} \\;(\\text{indép. de }X_m\\text{ et }g)"></div>
                        </foreignObject>

                        <rect x="398" y="180" width="258" height="40" rx="7" fill="rgba(167,139,250,0.12)" stroke="#a78bfa" stroke-width="0.9"/>
                        <text x="527" y="193" fill="#c4b5fd" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">4. Systeme Couple (Masse + Poulie + Ressort):</text>
                        <foreignObject x="400" y="196" width="254" height="22" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:6.6px;" data-svg-math="T_0 = 2\\pi\\sqrt{\\frac{m + J_{\\Delta}/r^2}{K}}"></div>
                        </foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Classic Dr. Riah Traps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">2. فخاخ قاتلة في التمارين — معيار د. الرياح</span>
                    <span class="text-xs text-slate-400 font-mono">4 أخطاء متكررة في النواس المرن</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: الخلط بين الإطالة البدئية $\\Delta\\ell_0$ والأفصول $x(t)$</b>
                      في الوضع المائل أو الرأسي، أصل المحور $x=0$ هو <b>موضع التوازن</b> وليس الطول الأصلي $\\ell_0$! شدة توتر النابض اللحظية تساوي $T = K|\\Delta\\ell_0 + x|$، وليس $K|x|$! وتنعدم الاستطالة الكلية فقط إذا صعد الجسم فوق $x = -\\Delta\\ell_0$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: تعيين إشارة الطور البدئي $\\varphi_0$ من $x(0)$ وحده</b>
                      معرفة $x(0) = X_m\\cos\\varphi_0$ تعطي حلين متقابلين ($\\pm\\varphi$). لحسم الإشارة الحتمية، يجب دائماً فحص إشارة <b>السرعة البدئية</b> $\\dot{x}(0) = -\\frac{2\\pi}{T_0}X_m\\sin\\varphi_0$: إذا كانت $\\dot{x}(0) \\lt 0$ فـ $\\sin\\varphi_0 \\gt 0$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: الاعتقاد بتغير الدور الخاص $T_0$ بتغير $X_m$ أو $g$ أو $\\alpha$</b>
                      قيمة $T_0 = 2\\pi\\sqrt{\\frac{m}{K}}$ ثابتة لا تتأثر بإمالة السكة ($\\alpha$) ولا بنقل النواس للقمر ($g$) ولا بزيادة الوسع ($X_m$)! ما يتغير عند إمالة السكة هو <b>فقط موضع التوازن واستطالته $\\Delta\\ell_0 = \\frac{mg\\sin\\alpha}{K}$</b>.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: إهمال تحويل وحدات $x(t)$ ($\\text{cm} \\to \\text{m}$) و $K$</b>
                      عند حساب السرعة القصوى $v_{\\max} = \\frac{2\\pi}{T_0}X_m$ أو قوة الارتداد $T = K(\\Delta\\ell_0 + x)$، حوّل دائماً $X_m$ و $\\Delta\\ell_0$ إلى <b>المتر ($\\text{m}$)</b> وإلا كانت النتيجة مغلوطة بمعامل $100$!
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): نواس مرن مائل ($\\alpha=30^\\circ$) — $\\Delta\\ell_0$، المعادلة التفاضلية، التحديد الصارم لـ $(X_m, \\varphi_0)$، وتوتر النابض الأقصى</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نربط جسماً $(S)$ كتلته $m = 0.25\\text{ kg}$ بطرف نابض صلابته $K = 25.0\\text{ N}\\cdot\\text{m}^{-1}$ فوق مستوى مائل أملس (بدون احتكاك) بزاوية $\\alpha = 30^\\circ$ عن الأفقي ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$). نُمعلم موضع $G$ عند الحركة بأفصوله $x$ انطلاقاً من موضع توازنه $O$ على محور موجه نحو الأسفل.<br/>
                      <b>1.</b> احسب استطالة النابض عند التوازن $\\Delta\\ell_0$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> بتطبيق القانون الثاني لنيوتن أثناء الحركة، أثبت المعادلة التفاضلية لحركة $(S)$ واستنتج الدور الخاص $T_0$ والنبض الخاص $\\omega_0$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> عند $t = 0$ نطلق الجسم من $x_0 = +2.50\\text{ cm}$ بسرعة بدئية صاعدة $v_{0x} = -0.25\\sqrt{3}\\text{ m}\\cdot\\text{s}^{-1}$. حدّد المعادلة الزمنية $x(t)$ (قيمتي $X_m$ و $\\varphi_0$). <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>4.</b> احسب الشدة القصوى $T_{\\max}$ لتوتر النابض أثناء التذبذب. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. استطالة التوازن $\\Delta\\ell_0$ (0.50 ن):</b> عند التوازن $x=0$: $mg\\sin\\alpha - K\\Delta\\ell_0 = 0 \\implies$ <b>$\\Delta\\ell_0 = \\frac{mg\\sin\\alpha}{K} = \\frac{0.25 \\times 10 \\times 0.50}{25.0} = 0.050\\text{ m} = 5.00\\text{ cm}$</b>.</p>
                      <p><b>2. المعادلة التفاضلية والدور الخاص (0.75 ن):</b> بالمعلم الغاليلي: $\\vec{P} + \\vec{R}_N + \\vec{T} = m\\vec{a}_G$. بالإسقاط على $(Ox)$ الموجه للأسفل:<br/>
                      $mg\\sin\\alpha - K(\\Delta\\ell_0 + x) = m\\ddot{x}$. وبما أن $mg\\sin\\alpha - K\\Delta\\ell_0 = 0$: <b>$\\ddot{x} + \\frac{K}{m}x = 0 \\iff \\ddot{x} + 100\\,x = 0$</b>.<br/>
                      النبض الخاص: <b>$\\omega_0 = \\sqrt{\\frac{K}{m}} = \\sqrt{\\frac{25.0}{0.25}} = 10.0\\text{ rad}\\cdot\\text{s}^{-1}$</b>، والدور الخاص: <b>$T_0 = \\frac{2\\pi}{10.0} = 0.20\\pi \\approx 0.628\\text{ s}$</b>.</p>
                      <p><b>3. المعادلة الزمنية $x(t) = X_m\\cos(10.0\\,t + \\varphi_0)$ (0.75 ن):</b><br/>
                      • $x_0 = X_m\\cos\\varphi_0 = 0.025\\text{ m}$ و $\\dot{x}(0) = -\\omega_0 X_m\\sin\\varphi_0 = -0.25\\sqrt{3}\\text{ m/s} \\implies X_m\\sin\\varphi_0 = +0.025\\sqrt{3}\\text{ m}$.<br/>
                      • بالتربيع والجمع: $X_m^2 = (0.025)^2 + (0.025\\sqrt{3})^2 = 4(0.025)^2 \\implies$ <b>$X_m = 0.050\\text{ m} = 5.00\\text{ cm}$</b>.<br/>
                      • $\\cos\\varphi_0 = \\frac{0.025}{0.050} = \\frac{1}{2}$ و $\\sin\\varphi_0 = +\\frac{\\sqrt{3}}{2} \\gt 0 \\implies$ <b>$\\varphi_0 = +\\frac{\\pi}{3}\\text{ rad}$</b>! ومنه: <b>$x(t) = 0.050\\cos\\left(10.0\\,t + \\frac{\\pi}{3}\\right)\\;(\\text{m})$</b>.</p>
                      <p><b>4. التوتر الأقصى $T_{\\max}$ (0.50 ن):</b> تبلغ استطالة النابض أقصاها عند الموضع الأسفل $x = +X_m = 0.050\\text{ m}$:<br/>
                      <b>$T_{\\max} = K(\\Delta\\ell_0 + X_m) = 25.0(0.050 + 0.050) = 2.50\\text{ N}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح — فقرة 68 مركبة): مجموعة متذبذبة مركبة (جسم $m$ + بكرة $(J_{\\Delta}, r)$ + نابض أفقي $K$)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعلق جسماً $(S)$ كتلته $m = 0.30\\text{ kg}$ بخيط غير مدود مهمل الكتلة يمر دون انزلاق فوق بكرة متجانسة $(C)$ شعاعها $r = 0.10\\text{ m}$ وعزم قصورها $J_{\\Delta} = 1.0 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$، ويرتبط طرف الخيط الآخر بنابض أفقي صلابته $K = 40.0\\text{ N}\\cdot\\text{m}^{-1}$ مثبت بجدار رأسي. (نهمل احتكاك المحور، $g = 10\\text{ m}\\cdot\\text{s}^{-2}$).<br/>
                      <b>1.</b> احسب استطالة النابض $\\Delta\\ell_0$ عند التوازن. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> عند إزاحة الجسم نحو الأسفل بمسافة $x$ عن التوازن وتحريره، أثبت باستغلال قوانين نيوتن و RFD ($T_1 \\neq T_2$!) المعادلة التفاضلية بدلالة $x$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> احسب الدور الخاص $T_0$ للمجموعة وقارنه مع حالة إهمال قصور البكرة ($J_{\\Delta} = 0$). <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. استطالة التوازن $\\Delta\\ell_0$ (0.50 ن):</b> عند السكون ($\\ddot{\\theta}=0$) يتساوى التوتران $T_{1,\\text{eq}} = T_{2,\\text{eq}}$، إذن $mg = K\\Delta\\ell_0 \\implies$ <b>$\\Delta\\ell_0 = \\frac{0.30 \\times 10}{40.0} = 0.075\\text{ m} = 7.50\\text{ cm}$</b>.</p>
                      <p><b>2. المعادلة التفاضلية للمجموعة المركبة (1.00 ن):</b> أثناء التذبذب ($a_x = \\ddot{x} = r\\ddot{\\theta}$):<br/>
                      • على $(S)$: $mg - T_1 = m\\ddot{x}$؛ • على النابض: $T_2 = K(\\Delta\\ell_0 + x)$؛ • RFD على البكرة: $(T_1 - T_2)r = J_{\\Delta}\\ddot{\\theta} \\implies T_1 - T_2 = \\frac{J_{\\Delta}}{r^2}\\ddot{x}$.<br/>
                      بتعويض $T_1 = mg - m\\ddot{x}$ و $T_2 = K\\Delta\\ell_0 + Kx$ واختزال $mg = K\\Delta\\ell_0$:<br/>
                      $$-K x - m\\ddot{x} = \\frac{J_{\\Delta}}{r^2}\\ddot{x} \\implies \\left(m + \\frac{J_{\\Delta}}{r^2}\\right)\\ddot{x} + K x = 0 \\iff \\mathbf{\\ddot{x} + \\frac{K}{m + \\frac{J_{\\Delta}}{r^2}}x = 0}$$
                      عديدياً: $\\frac{J_{\\Delta}}{r^2} = \\frac{1.0\\times 10^{-3}}{0.01} = 0.10\\text{ kg}$, أي <b>$\\ddot{x} + \\frac{40.0}{0.40}x = \\ddot{x} + 100\\,x = 0$</b>.</p>
                      <p><b>3. الدور الخاص والمقارنة (0.75 ن):</b> <b>$T_0 = 2\\pi\\sqrt{\\frac{0.40}{40.0}} = 0.20\\pi \\approx 0.628\\text{ s}$</b>.<br/>
                      أما إذا أُهمل قصور البكرة ($J_{\\Delta} = 0$) فيصبح $T'_0 = 2\\pi\\sqrt{\\frac{0.30}{40.0}} \\approx 0.544\\text{ s} \\lt T_0$ (قصور البكرة يزيد العطالة فيُبطئ التذبذب!).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">الدور الخاص بدلالة استطالة التوازن $\\Delta\\ell_0$ فقط!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    عند تعليق جسم كتلته $m = 0.20\\text{ kg}$ رأسياً بنابض، يستطيل النابض عند التوازن بالمقدار $\\Delta\\ell_0 = 4.00\\text{ cm}$ (نأخذ $g = \\pi^2 \\approx 10\\text{ m}\\cdot\\text{s}^{-2}$ لتبسيط الحساب الحرفي).<br/>
                    أثبت أن الدور الخاص $T_0$ يُكتب بدلالة $\\Delta\\ell_0$ و $g$ فقط على الشكل $T_0 = 2\\pi\\sqrt{\\frac{\\Delta\\ell_0}{g}}$، ثم احسب كلاً من صلابة النابض $K$ والدور الخاص $T_0$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• من شرط التوازن الرأسي $mg = K\\,\\Delta\\ell_0$ نستخرج النسبة $\\frac{m}{K} = \\frac{\\Delta\\ell_0}{g}$.<br/>
                      • بالتعويض في تعبير الدور الخاص $T_0 = 2\\pi\\sqrt{\\frac{m}{K}}$ نجد مباشرة: <b>$T_0 = 2\\pi\\sqrt{\\frac{\\Delta\\ell_0}{g}}$</b>!<br/>
                      • التطبيق العددي ($\\Delta\\ell_0 = 0.040\\text{ m}$, $g = \\pi^2\\text{ m/s}^2$):<br/>
                      $$K = \\frac{mg}{\\Delta\\ell_0} \\approx \\frac{0.20 \\times 10}{0.040} = \\mathbf{50.0\\text{ N}\\cdot\\text{m}^{-1}} \\qquad ; \\qquad T_0 = 2\\pi\\sqrt{\\frac{0.040}{\\pi^2}} = 2\\sqrt{0.040} = \\mathbf{0.40\\text{ s}}$$</p>
                    </div>
                  </details>
                </div>
              </div>

`);