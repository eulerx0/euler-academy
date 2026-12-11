window.EulerAcademy.registerAxis('phys-13', 'p13-ax2', `

              <div class="space-y-6">
                <!-- 1. RFD in Rotation & Coupled Translation-Rotation System Method -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. العلاقة الأساسية للديناميك في حالة الدوران (RFD) ودراسة مجموعة ميكانيكية (بكرة + جسم)</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتا 66 و 67</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚙️ أ) عزم قوة والعلاقة الأساسية للديناميك في الدوران:</b>
                      • <b>عزم قوة $\\vec{F}$ (متعامدة مع محور الدوران $\\Delta$):</b> مقدار جبري يرتبط بمنحى الدوران الموجب المختار، ويُعطى بـ:<br/>
                      $$\\mathcal{M}_{\\Delta}(\\vec{F}) = \\pm F \\cdot d \\quad (\\text{N}\\cdot\\text{m})$$
                      حيث $d$ هو <b>المسافة العمودية (ذراع القوة)</b> بين المحور $(\\Delta)$ وخط تأثير $\\vec{F}$.<br/>
                      • كل قوة خط تأثيرها يقطع المحور $(\\Delta)$ أو يوازيه عزمها منعدم (مثل وزن البكرة $\\vec{P}_C$ ورد فعل المحور $\\vec{R}$ في غياب احتكاك المحور: $\\mathcal{M}_{\\Delta}(\\vec{P}_C) = 0$ و $\\mathcal{M}_{\\Delta}(\\vec{R}) = 0$).<br/>
                      • <b>العلاقة الأساسية للتحريك في الدوران (RFD)</b> في معلم غاليلي:<br/>
                      $$\\sum \\mathcal{M}_{\\Delta}(\\vec{F}_{\\text{ext}}) = J_{\\Delta} \\cdot \\ddot{\\theta}$$
                      حيث $J_{\\Delta}$ هو <b>عزم القصور</b> ($\\text{kg}\\cdot\\text{m}^2$، يُعطى تعبيره أو قيمته في المعطيات؛ مثلاً قرص متجانس $J_{\\Delta} = \\frac{1}{2}MR^2$، طوق $MR^2$).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔗 ب) منهجية دراسة مجموعة (جسم في إزاحة + بكرة في دوران):</b>
                      • <b>الخطوة 1 — عزل الجسم $(S)$ (إزاحة مستقيمية):</b> نطبق القانون الثاني لنيوتن بالمعلم الغاليلي ونسقط على محور الحركة $(Ox)$ في منحى التسارع:<br/>
                      $$\\sum F_{\\text{ext},x} = m\\,a_G$$
                      <span class="text-[11px] text-slate-300">(مثلاً لسقوط شاقولي: $mg - T = m\\,a$)</span><br/>
                      • <b>الخطوة 2 — عزل البكرة $(C)$ (دوران حول $\\Delta$):</b> نطبق RFD في نفس منحى الدوران الموجب الموافق لحركة $(S)$ (مع إدراج عزم الاحتكاك المقاوم $-|\\mathcal{M}_f|$ إن وُجد):<br/>
                      $$\\mathcal{M}_{\\Delta}(\\vec{T}') + \\mathcal{M}_f = J_{\\Delta}\\,\\ddot{\\theta} \\implies T'\\,r - |\\mathcal{M}_f| = J_{\\Delta}\\,\\ddot{\\theta}$$
                      • <b>الخطوة 3 — شروط الربط (خيط غير مدود، مهمل الكتلة، لا ينزلق على المجرى):</b><br/>
                      <div class="my-1 text-center">$a = r\\ddot{\\theta}$ &nbsp; و &nbsp; $T = T'$ <span class="text-[11px] text-slate-300">(على نفس مقطع الخيط المتصل!)</span></div>
                      • بالجمع بعد ضرب معادلة $(S)$ في $r$ لإقصاء التوتر $T$ نجد: <b>$\\ddot{\\theta} = \\frac{mgr - |\\mathcal{M}_f|}{J_{\\Delta} + m\\,r^2}$</b> (انتبه: في حالة كتلتين على جانبي بكرة ذات $J_{\\Delta} \\neq 0$ فإن <b>$T_1 \\neq T_2$</b>!).
                    </div>
                  </div>

                  <!-- SVG Diagram: Coupled Mass + Pulley System with Isolated FBDs -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardP13Ax2CoupledRFD">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 التحليل الميكانيكي لمجموعة (جسم $S$ + بكرة $C$): عزل المجموعتين وربط التوتر $T=T'$ بالتسارع $a = r\\ddot{\\theta}$</span>
                      <span class="text-[11px] font-mono text-cyan-400">Solide (S): Sum Fx = m*a | Poulie (C): Sum M_Delta = J_Delta*theta'' | a = r*theta''</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP13Ax2Cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP13Ax2Rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                          <marker id="arrP13Ax2Amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrP13Ax2Em" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                          <marker id="arrP13Ax2Slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Pulley (C) + Hanging Mass (S) FBDs (x: 12..374) -->
                        <rect x="12" y="12" width="362" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="193" y="30" fill="#67e8f9" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Systeme Couple: Poulie (C) + Solide (S)</text>

                        <!-- Fixed Ceiling Bracket for Pulley at (140, 82) -->
                        <line x1="112" y1="40" x2="168" y2="40" stroke="#64748b" stroke-width="2"/>
                        <line x1="140" y1="40" x2="140" y2="82" stroke="#64748b" stroke-width="1.6"/>

                        <!-- Pulley Disk centered at (140, 82), radius r=34 -->
                        <circle cx="140" cy="82" r="34" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" stroke-width="2"/>
                        <circle cx="140" cy="82" r="4" fill="#fbbf24"/>
                        <text x="98" y="85" fill="#fde68a" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">Delta</text>

                        <!-- Radius r line going left -->
                        <line x1="140" y1="82" x2="106" y2="82" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="2,2"/>
                        <text x="123" y="77" fill="#cbd5e1" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">r</text>

                        <!-- Forces on Pulley axis: R (upward) & Pc (downward) -->
                        <line x1="136" y1="78" x2="136" y2="46" stroke="#34d399" stroke-width="1.8" marker-end="url(#arrP13Ax2Em)"/>
                        <text x="129" y="64" fill="#6ee7b7" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">R</text>
                        <line x1="140" y1="86" x2="140" y2="112" stroke="#fb7185" stroke-width="1.6" marker-end="url(#arrP13Ax2Rose)"/>
                        <text x="148" y="109" fill="#fda4af" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="start">Pc</text>

                        <!-- Rotation sense arrow CW on pulley upper-right rim -->
                        <path d="M 156 48 A 38 38 0 0 1 178 70" fill="none" stroke="#a78bfa" stroke-width="1.6" marker-end="url(#arrP13Ax2Cyan)"/>
                        <text x="183" y="57" fill="#c4b5fd" font-size="8" font-weight="bold" font-family="monospace" text-anchor="start">(+theta)</text>

                        <!-- String from right edge of pulley (174, 82) straight down to mass top (174, 162) -->
                        <line x1="174" y1="82" x2="174" y2="162" stroke="#e2e8f0" stroke-width="1.6"/>

                        <!-- Force T' on Pulley rim pointing downward along string -->
                        <line x1="174" y1="82" x2="174" y2="116" stroke="#fbbf24" stroke-width="2.2" marker-end="url(#arrP13Ax2Amb)"/>
                        <text x="183" y="104" fill="#fde68a" font-size="8.3" font-weight="bold" font-family="monospace" text-anchor="start">T' (sur C)</text>

                        <!-- Force T on Mass (S) pointing upward along string -->
                        <line x1="174" y1="162" x2="174" y2="128" stroke="#22d3ee" stroke-width="2.2" marker-end="url(#arrP13Ax2Cyan)"/>
                        <text x="183" y="142" fill="#67e8f9" font-size="8.3" font-weight="bold" font-family="monospace" text-anchor="start">T (sur S)</text>

                        <!-- Hanging Mass (S) Box: x=156..192, y=162..190 -->
                        <rect x="156" y="162" width="36" height="28" rx="4" fill="#1e293b" stroke="#22d3ee" stroke-width="1.6"/>
                        <text x="174" y="180" fill="#f8fafc" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">S (m)</text>

                        <!-- Weight P = mg downward from center of S -->
                        <line x1="174" y1="190" x2="174" y2="218" stroke="#fb7185" stroke-width="2.2" marker-end="url(#arrP13Ax2Rose)"/>
                        <text x="183" y="213" fill="#fda4af" font-size="8.3" font-weight="bold" font-family="monospace" text-anchor="start">P = m.g</text>

                        <!-- Downward x-axis & Coupling Annotation Box inside Left Panel -->
                        <line x1="248" y1="78" x2="248" y2="204" stroke="#94a3b8" stroke-width="1.4" marker-end="url(#arrP13Ax2Slate)"/>
                        <text x="248" y="218" fill="#cbd5e1" font-size="8.3" font-weight="bold" font-family="monospace" text-anchor="middle">x (+)</text>

                        <rect x="266" y="72" width="98" height="92" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="1"/>
                        <text x="315" y="90" fill="#6ee7b7" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">Couplage Fil</text>
                        <text x="315" y="108" fill="#fde68a" font-size="7.6" font-weight="bold" font-family="monospace" text-anchor="middle">T = T'</text>
                        <text x="315" y="124" fill="#67e8f9" font-size="7.6" font-weight="bold" font-family="monospace" text-anchor="middle">a = r * theta''</text>
                        <text x="315" y="140" fill="#fda4af" font-size="7.4" font-weight="bold" font-family="monospace" text-anchor="middle">T &lt; mg (si a &gt; 0)</text>
                        <text x="315" y="156" fill="#cbd5e1" font-size="7" font-family="monospace" text-anchor="middle">M(Pc)=0, M(R)=0</text>

                        <!-- Right Panel: Method & Equations (x: 386..668) -->
                        <rect x="386" y="12" width="282" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="527" y="30" fill="#6ee7b7" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Methode RFD Officielle (2BAC PC)</text>

                        <rect x="398" y="42" width="258" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <text x="527" y="57" fill="#67e8f9" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">1. Solide (S) en translation (2e loi Newton):</text>
                        <text x="527" y="71" fill="#e2e8f0" font-size="7.3" font-family="monospace" text-anchor="middle">Chute: mg - T = m*a  | Plan: mg sin(a)-f-T = ma</text>

                        <rect x="398" y="88" width="258" height="38" rx="7" fill="#0f172a" stroke="#fbbf24" stroke-width="0.9"/>
                        <text x="527" y="103" fill="#fde68a" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">2. Poulie (C) en rotation (RFD):</text>
                        <text x="527" y="117" fill="#e2e8f0" font-size="7.3" font-family="monospace" text-anchor="middle">T'*r - |Mf| = J_Delta * theta''</text>

                        <rect x="398" y="134" width="258" height="38" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <text x="527" y="149" fill="#6ee7b7" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">3. Elimination de T (chute libre sur poulie):</text>
                        <text x="527" y="163" fill="#e2e8f0" font-size="7.2" font-family="monospace" text-anchor="middle">theta'' = (m*g*r - |Mf|) / (J_Delta + m*r^2)</text>

                        <rect x="398" y="180" width="258" height="40" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <text x="527" y="195" fill="#fda4af" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">4. Si 2 masses (m1, m2) &amp; J_Delta != 0:</text>
                        <text x="527" y="209" fill="#cbd5e1" font-size="7.1" font-family="monospace" text-anchor="middle">T1 != T2 ! Car (T1 - T2)*r = J_Delta * theta''</text>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Classic Dr. Riah Traps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">2. فخاخ قاتلة في التمارين — معيار د. الرياح</span>
                    <span class="text-xs text-slate-400 font-mono">4 أخطاء قاتلة في مجموعات الإزاحة + الدوران</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: كتابة $T = mg$ أو $T = mg\\sin\\alpha$ أثناء التسارع!</b>
                      إذا تحرك الجسم بتسارع $a \\neq 0$ نحو الأسفل، فإنه <b>ليس في حالة توازن</b>! تطبيق القانون الثاني لنيوتن يعطي $mg - T = ma \\implies$ <b>$T = m(g - a) \\lt mg$</b> دائماً (لو كان $T = mg$ لكان $a = 0$).
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: تعميم $T_1 = T_2$ على طرفي بكرة ذات عزم قصور $J_{\\Delta} \\neq 0$</b>
                      تساوي شدتي التوتر ($T = T'$) يتحقق <b>على نفس مقطع الخيط المهمل الكتلة</b> بين الجسم ونقطة التماس بالبكرة. أما إذا رُبط جسمان على جانبي بكرة كتلتها غير مهملة ($J_{\\Delta} \\neq 0$)، فحتمياً <b>$T_1 \\neq T_2$</b> لأن $(T_1 - T_2)r = J_{\\Delta}\\ddot{\\theta}$ هو ما يدير البكرة!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: نسيان تعليل انعدام $\\mathcal{M}_{\\Delta}(\\vec{P}_C)$ و $\\mathcal{M}_{\\Delta}(\\vec{R})$</b>
                      في التحرير الرسمي للوطني، لا يُقبل حذف وزني المحور ورد فعله دون التصريح الصريح: «لأن خطي تأثير القوتين $\\vec{P}_C$ و $\\vec{R}$ يقطعان محور الدوران $(\\Delta)$ في كل لحظة، فذراعهما منعدم ومنه $\\mathcal{M}_{\\Delta}(\\vec{P}_C) = \\mathcal{M}_{\\Delta}(\\vec{R}) = 0$».
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: إهمال المقام $(J_{\\Delta} + mr^2)$ أو وحدة الشعاع $r$ ($\\text{cm} \\to \\text{m}$)</b>
                      عند الجمع لإقصاء $T$، نضرب معادلة الإزاحة ($mg - T = m(r\\ddot{\\theta})$) في $r$ فنحصل على $mgr - Tr = m r^2 \\ddot{\\theta}$؛ بجمعها مع $Tr = J_{\\Delta}\\ddot{\\theta}$ نجد القصور المكافئ <b>$(J_{\\Delta} + m r^2)$</b>، مع الحرص على تحويل $r$ إلى المتر ($\\text{m}$).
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): مستوى مائل باحتكاك + بكرة باحتكاك المحور — تعيين $T$، $\\ddot{\\theta}$، $J_{\\Delta}$، وحركة التوقف بعد انقطاع الخيط</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ينزلق جسم صلب $(S)$ كتلته $m = 0.50\\text{ kg}$ نحو الأسفل فوق سكة مائلة بزاوية $\\alpha = 30^\\circ$ عن الأفقي بوجود قوة احتكاك ثابتة شدتها $f = 0.50\\text{ N}$. الجسم مربوط بخيط غير مدود مهمل الكتلة لا ينزلق على مجرى بكرة $(C)$ شعاعها $r = 10\\text{ cm}$ تخضع في محورها لمزدوجة احتكاك ثابتة عزمها $\\mathcal{M}_f = -0.02\\text{ N}\\cdot\\text{m}$.<br/>
                      تنطلق المجموعة من السكون عند $t = 0$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$)، وتمكّن المعالجة المعلوماتية من إيجاد معادلة سرعة $(S)$: $v(t) = 2.0\\,t\\;(\\text{m}\\cdot\\text{s}^{-1})$.<br/>
                      <b>1.</b> استنتج قيمة التسارع الخطي $a$ للجسم $(S)$ ثم التسارع الزاوي $\\ddot{\\theta}$ للبكرة $(C)$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> بتطبيق القانون الثاني لنيوتن على $(S)$، احسب شدة توتر الخيط $T$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> بتطبيق RFD على البكرة $(C)$، أوجد قيمة عزم قصورها $J_{\\Delta}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>4.</b> عند اللحظة $t_1 = 2.0\\text{ s}$ ينفصل الخيط عن البكرة. احسب عدد الدورات $n'$ التي تنجزها البكرة قبل توقفها تحت تأثير $\\mathcal{M}_f$ فقط. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. التسارعان الخطي والزاوي (0.50 ن):</b> $a = \\frac{dv}{dt} =$ <b>$2.00\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                      بما أن الخيط غير مدود ولا ينزلق على مجرى البكرة ($r = 0.10\\text{ m}$): <b>$\\ddot{\\theta} = \\frac{a}{r} = \\frac{2.00}{0.10} = 20.0\\text{ rad}\\cdot\\text{s}^{-2}$</b>.</p>
                      <p><b>2. شدة توتر الخيط $T$ (0.75 ن):</b> عزل الجسم $(S)$: يخضع لوزنه $\\vec{P}$ وتأثير السطح $\\vec{R} = \\vec{R}_N + \\vec{f}$ وتوتر الخيط $\\vec{T}$. بالإسقاط على محور $(Ox)$ الموجه مع الحركة نحو أسفل المستوى المائل:<br/>
                      $$mg\\sin\\alpha - f - T = m\\,a \\implies T = m(g\\sin\\alpha - a) - f$$
                      $$T = 0.50(10 \\times 0.50 - 2.00) - 0.50 = 0.50(3.00) - 0.50 = \\mathbf{1.00\\text{ N}}$$</p>
                      <p><b>3. عزم القصور $J_{\\Delta}$ للبكرة (0.75 ن):</b> عزل البكرة $(C)$: تخضع لوزنها $\\vec{P}_C$ ورد فعل المحور $\\vec{R}_0$ (عزماهما منعدمان لتقاطعهما مع $\\Delta$) ولتوتر الخيط $\\vec{T}'$ ($T' = T = 1.00\\text{ N}$، عزمه $+T'\\,r$) ومزدوجة الاحتكاك $\\mathcal{M}_f = -0.02\\text{ N}\\cdot\\text{m}$:<br/>
                      $$T'\\,r + \\mathcal{M}_f = J_{\\Delta}\\,\\ddot{\\theta} \\implies J_{\\Delta} = \\frac{1.00 \\times 0.10 - 0.02}{20.0} = \\frac{0.08}{20.0} = \\mathbf{4.0 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2}$$</p>
                      <p><b>4. حركة البكرة بعد انفصال الخيط (0.50 ن):</b> عند $t_1 = 2.0\\text{ s}$: $\\dot{\\theta}_1 = \\ddot{\\theta}\\,t_1 = 20.0 \\times 2.0 = 40.0\\text{ rad}\\cdot\\text{s}^{-1}$.<br/>
                      بعد انفصال الخيط ($T' = 0$): $\\mathcal{M}_f = J_{\\Delta}\\ddot{\\theta}' \\implies \\ddot{\\theta}' = \\frac{-0.02}{4.0 \\times 10^{-3}} = -5.00\\text{ rad}\\cdot\\text{s}^{-2}$.<br/>
                      باستثمار العلاقة المستقلة عن الزمن حتى التوقف ($\\dot{\\theta}_f = 0$): $0 - 40.0^2 = 2(-5.00)\\Delta\\theta' \\implies \\Delta\\theta' = 160\\text{ rad}$.<br/>
                      عدد الدورات قبل التوقف: <b>$n' = \\frac{\\Delta\\theta'}{2\\pi} = \\frac{160}{2\\pi} = \\frac{80}{\\pi} \\approx 25.46\\text{ tours}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): آلة آتوود ببكرة غير مهملة الكتلة ($J_{\\Delta} \\neq 0$) — إثبات $T_1 \\neq T_2$ وحساب التسارع</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يمر خيط غير مدود مهمل الكتلة دون انزلاق على مجرى بكرة متجانسة شعاعها $r = 0.10\\text{ m}$ وعزم قصورها حول محورها الأفقي الثابت $J_{\\Delta} = 1.0 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$ (الاحتكاك بالمحور مهمل). يُعلّق بطرفي الخيط جسمان $(S_1)$ كتلته $m_1 = 0.60\\text{ kg}$ و $(S_2)$ كتلته $m_2 = 0.30\\text{ kg}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$). تتحرر المجموعة من السكون.<br/>
                      <b>1.</b> اكتب معادلات الحركة لكل من $(S_1)$، $(S_2)$، والبكرة $(C)$ مبيّناً أن <b>$T_1 \\neq T_2$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> أوجد التعبير الحرفي للتسارع $a$ بدلالة $m_1, m_2, g, J_{\\Delta}, r$ ثم احسب قيمته، واستنتج $\\ddot{\\theta}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب شدتي التوتر $T_1$ و $T_2$ في مقطعي الخيط. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. معادلات الحركة الثلاث وإثبات $T_1 \\neq T_2$ (1.00 ن):</b> بما أن $m_1 \\gt m_2$، ينزل $(S_1)$ نحو الأسفل ويصعد $(S_2)$ نحو الأعلى بنفس التسارع الخطي $a = r\\ddot{\\theta}$:<br/>
                      • الجسم $(S_1)$ (محور نحو الأسفل): <b>$m_1 g - T_1 = m_1 a$</b>.<br/>
                      • الجسم $(S_2)$ (محور نحو الأعلى): <b>$T_2 - m_2 g = m_2 a$</b>.<br/>
                      • البكرة $(C)$ (الدوران نحو جهة نزول $S_1$): $\\vec{T}'_1$ يجذب في المنحى الموجب ($+T_1 r$) و $\\vec{T}'_2$ يقاوم في المنحى السالب ($-T_2 r$):<br/>
                      $$T_1 r - T_2 r = J_{\\Delta}\\ddot{\\theta} \\implies (T_1 - T_2)\\,r = J_{\\Delta}\\frac{a}{r}$$
                      بما أن $J_{\\Delta} \\neq 0$ و $a \\neq 0$ فإن $T_1 - T_2 = \\frac{J_{\\Delta} a}{r^2} \\gt 0 \\implies$ <b>$T_1 \\gt T_2$ (أي $T_1 \\neq T_2$)</b>!</p>
                      <p><b>2. التسارع الخطي $a$ والزاوي $\\ddot{\\theta}$ (0.75 ن):</b> من المعادلات الثلاث: $T_1 - T_2 = m_1 g - m_2 g - (m_1 + m_2)a = \\frac{J_{\\Delta}}{r^2}a$.<br/>
                      $$a = \\frac{(m_1 - m_2)\\,g}{m_1 + m_2 + \\frac{J_{\\Delta}}{r^2}} = \\frac{(0.60 - 0.30) \\times 10}{0.60 + 0.30 + \\frac{1.0 \\times 10^{-3}}{0.10^2}} = \\frac{3.00}{0.60 + 0.30 + 0.10} = \\mathbf{3.00\\text{ m}\\cdot\\text{s}^{-2}}$$
                      إذن التسارع الزاوي للبكرة: <b>$\\ddot{\\theta} = \\frac{a}{r} = \\frac{3.00}{0.10} = 30.0\\text{ rad}\\cdot\\text{s}^{-2}$</b>.</p>
                      <p><b>3. شدتا التوتر $T_1$ و $T_2$ (0.50 ن):</b><br/>
                      • <b>$T_1 = m_1(g - a) = 0.60(10 - 3.00) = 4.20\\text{ N}$</b>.<br/>
                      • <b>$T_2 = m_2(g + a) = 0.30(10 + 3.00) = 3.90\\text{ N}$</b>.<br/>
                      (نلاحظ تحقق $(T_1 - T_2)r = (4.20 - 3.90)(0.10) = 0.030\\text{ N}\\cdot\\text{m} = J_{\\Delta}\\ddot{\\theta}$ بدقة تامة!)</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تعيين عزم القصور $J_{\\Delta}$ انطلاقاً من سقوط جسم مربوط بدولاب!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نربط جسماً $(S)$ كتلته $m = 0.50\\text{ kg}$ بخيط غير مدود ملفوف حول دولاب $(C)$ شعاعه $r = 0.20\\text{ m}$ قابل للدوران بدون احتكاك حول محور أفقي ثابت $(\\Delta)$.<br/>
                    عند تحرير المجموعة من السكون ($t = 0$)، يقطع الجسم $(S)$ مسافة شاقولية $h = 1.60\\text{ m}$ نحو الأسفل خلال مدة زمنية $\\Delta t = 0.80\\text{ s}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$).<br/>
                    استنتج التسارع $a$، وتوتر الخيط $T$، ثم احسب عزم قصور الدولاب $J_{\\Delta}$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• بما أن القوى المؤثرة ثابتة فالانطلاق من السكون يتم بتسارع خطي ثابت: $h = \\frac{1}{2}a(\\Delta t)^2 \\implies 1.60 = \\frac{1}{2}a(0.64) = 0.32a \\implies$ <b>$a = 5.00\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                      • ومنه التسارع الزاوي للدولاب: $\\ddot{\\theta} = \\frac{a}{r} = \\frac{5.00}{0.20} =$ <b>$25.0\\text{ rad}\\cdot\\text{s}^{-2}$</b>.<br/>
                      • القانون الثاني لنيوتن على $(S)$: $mg - T = ma \\implies T = 0.50(10 - 5.00) =$ <b>$2.50\\text{ N}$</b> (انتبه: $T \\neq mg = 5.00\\text{ N}$!).<br/>
                      • RFD على الدولاب $(C)$ (بإهمال الاحتكاك): $T'\\,r = J_{\\Delta}\\,\\ddot{\\theta}$ مع $T' = T = 2.50\\text{ N}$:<br/>
                      $$J_{\\Delta} = \\frac{T\\,r}{\\ddot{\\theta}} = \\frac{2.50 \\times 0.20}{25.0} = \\frac{0.50}{25.0} = \\mathbf{2.0 \\times 10^{-2}\\text{ kg}\\cdot\\text{m}^2}$$</p>
                    </div>
                  </details>
                </div>
              </div>

`);