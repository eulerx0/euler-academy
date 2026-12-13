window.EulerAcademy.registerAxis('phys-08', 'p08-ax2', `

              <div class="space-y-6">
                <!-- 1. Ideal LC Circuit, Differential Equation, Solution & Energy Conservation -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الدارة المثالية $LC$ ($R_T = 0$): المعادلة التفاضلية، الدور الخاص $T_0 = 2\\pi\\sqrt{LC}$، وانحفاظ الطاقة</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتا 41 و43</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🌀 أ) المعادلة التفاضلية، الحل الجيبي، وبُعد $T_0$:</b>
                      في دارة مثالية $LC$ ($R_T = 0$) يعطي قانون إضافية التوترات: $u_L + u_C = 0 \\implies L C\\frac{d^2 u_C}{dt^2} + u_C = 0$:<br/>
                      $$\\frac{d^2 u_C}{dt^2} + \\frac{1}{LC}u_C = 0$$ <div class="text-center text-[11px] text-slate-400 -mt-1 mb-2">(أو بدلالة الشحنة الكهربائية: $\\frac{d^2 q}{dt^2} + \\frac{1}{LC}q = 0$)</div>
                      • <b>الحل الجيبي:</b> $u_C(t) = U_m\\cos\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right)$، وبالاشتقاق مرتين والتعويض نجد:<br/>
                      $$-\\left(\\frac{2\\pi}{T_0}\\right)^2 + \\frac{1}{LC} = 0 \\implies \\mathbf{T_0 = 2\\pi\\sqrt{LC}}$$
                      • <b>معادلة الأبعاد لـ $T_0$:</b> $[L]=\\frac{[U][T]}{[I]}$ و$[C]=\\frac{[I][T]}{[U]} \\implies [LC]=[T]^2 \\implies$ <b>$[T_0] = [T]$</b> (الثانية $\\text{s}$).<br/>
                      • <b>تعبير $q(t)$ و$i(t)$:</b><br/>
                      $$q(t) = C U_m\\cos\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right), \\quad i(t) = -C U_m\\frac{2\\pi}{T_0}\\sin\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right)$$
                      حيث الوسع الأقصى للتيار هو <b>$I_m = C U_m\\frac{2\\pi}{T_0} = U_m\\sqrt{\\frac{C}{L}}$</b>.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔋 ب) الشروط البدئية وانحفاظ الطاقة الكلية $E_T$ والدور $T_E = \\frac{T_0}{2}$:</b>
                      • <b>تحديد $(U_m, \\varphi_0)$:</b> إذا كان $u_C(0) = E$ و$i(0) = 0$ فـ$\\varphi_0 = 0$ و$U_m = E$. أما في الحالة العامة غير الصفرية، نستعمل إشارة $i(0) = -I_m\\sin\\varphi_0$ وعلاقة <b>انحفاظ الطاقة</b>: $U_m = \\sqrt{u_C(0)^2 + \\frac{L}{C}i(0)^2}$.<br/>
                      • <b>الطاقة الكلية للدارة $LC$:</b><br/>
                      $$E_T = E_e + E_m = \\frac{1}{2}C u_C^2 + \\frac{1}{2}L i^2$$
                      • <b>إثبات الانحفاظ بالاشتقاق:</b><br/>
                      $$\\frac{dE_T}{dt} = C u_C\\frac{du_C}{dt} + L i\\frac{di}{dt} = i\\left(u_C + L\\frac{di}{dt}\\right) = i(u_C + u_L) = 0$$
                      إذن <b>$E_T = \\frac{1}{2}C U_m^2 = \\frac{1}{2}L I_m^2 = \\text{cte}$</b> (تتحوّل $E_e$ كلياً إلى $E_m$ والعكس بتكامل تام دون ضياع).<br/>
                      • <b>الدور الطاقي:</b> لأن $\\cos^2(\\omega_0 t)$ له تردد مضاعف، تتغير $E_e$ و$E_m$ دورياً بدور <b>$T_E = \\frac{T_0}{2}$</b>!
                    </div>
                  </div>

                  <!-- SVG Diagram: Phase Quadrature (uC & i) + Energy Conservation (Ee, Em, ET) -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardIdealLCWavesAndEnergy">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>⚡ التربيع الطوري بين $u_C(t)$ و$i(t)$ (دور $T_0$) وتبادل الطاقتين $E_e$ و$E_m$ في $LC$ (دور $T_E = \\frac{T_0}{2}$)</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\text{ET} = 1/2 C.Um^{2} = 1/2 L.Im^{2} = cte \\;\\mid\\; TE = T_{0}/2$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP8Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Quadrature uC(t) and i(t) -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="76" y="16.8" width="192.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Quadrature}: u_C(t) \\text{et} i(t)"></div></foreignObject>

                        <line x1="38" y1="128" x2="320" y2="128" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP8Ax2)"/>
                        <line x1="44" y1="208" x2="44" y2="38" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP8Ax2)"/>
                        <foreignObject x="270" y="130.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.64px;font-weight:700;" data-svg-math="t"></div></foreignObject>
                        <text x="38" y="48" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">Um</text>

                        <!-- uC(t) cyan cos, i(t) rose -sin -->
                        <polyline points="44.0,60.0 54.0,63.3 64.0,73.0 74.0,88.0 84.0,107.0 94.0,128.0 104.0,149.0 114.0,168.0 124.0,183.0 134.0,192.7 144.0,196.0 154.0,192.7 164.0,183.0 174.0,168.0 184.0,149.0 194.0,128.0 204.0,107.0 214.0,88.0 224.0,73.0 234.0,63.3 244.0,60.0 254.0,63.3 264.0,73.0 274.0,88.0 284.0,107.0 294.0,128.0 304.0,149.0 314.0,168.0" fill="none" stroke="#22d3ee" stroke-width="2.5"/>
                        <polyline points="44.0,128.0 54.0,146.5 64.0,163.3 74.0,176.5 84.0,185.1 94.0,188.0 104.0,185.1 114.0,176.5 124.0,163.3 134.0,146.5 144.0,128.0 154.0,109.5 164.0,92.7 174.0,79.5 184.0,70.9 194.0,68.0 204.0,70.9 214.0,79.5 224.0,92.7 234.0,109.5 244.0,128.0 254.0,146.5 264.0,163.3 274.0,176.5 284.0,185.1 294.0,188.0 304.0,185.1 314.0,176.5" fill="none" stroke="#f43f5e" stroke-width="2" stroke-dasharray="4,2"/>

                        <line x1="244" y1="60" x2="244" y2="128" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <text x="244" y="142" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">T0</text>
                        <foreignObject x="44.5" y="205.1" width="99.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="i(t) \\text{en} -\\sin"></div></foreignObject>
                        <foreignObject x="184.5" y="205.1" width="99.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="u_C(t) \\text{en} \\cos"></div></foreignObject>

                        <!-- Right Panel: Energy Exchange Ee, Em and ET = cte -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="396" y="16.8" width="224.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Conservation de ET} (TE = T_{0}/2)"></div></foreignObject>

                        <line x1="378" y1="186" x2="656" y2="186" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP8Ax2)"/>
                        <line x1="384" y1="196" x2="384" y2="38" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP8Ax2)"/>
                        <foreignObject x="606" y="188.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.64px;font-weight:700;" data-svg-math="t"></div></foreignObject>
                        <foreignObject x="328" y="35.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="E"></div></foreignObject>

                        <!-- ET constant line y=66 -->
                        <line x1="384" y1="66" x2="644" y2="66" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5,3"/>
                        <foreignObject x="444" y="44.4" width="140.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="\\text{ET} = Ee + Em = cte"></div></foreignObject>

                        <!-- Ee (cyan) & Em (emerald) -->
                        <polyline points="384.0,66.0 394.4,77.5 404.8,107.5 415.2,144.5 425.6,174.5 436.0,186.0 446.4,174.5 456.8,144.5 467.2,107.5 477.6,77.5 488.0,66.0 498.4,77.5 508.8,107.5 519.2,144.5 529.6,174.5 540.0,186.0 550.4,174.5 560.8,144.5 571.2,107.5 581.6,77.5 592.0,66.0 602.4,77.5 612.8,107.5 623.2,144.5 633.6,174.5 644.0,186.0" fill="none" stroke="#22d3ee" stroke-width="2.4"/>
                        <polyline points="384.0,186.0 394.4,174.5 404.8,144.5 415.2,107.5 425.6,77.5 436.0,66.0 446.4,77.5 456.8,107.5 467.2,144.5 477.6,174.5 488.0,186.0 498.4,174.5 508.8,144.5 519.2,107.5 529.6,77.5 540.0,66.0 550.4,77.5 560.8,107.5 571.2,144.5 581.6,174.5 592.0,186.0 602.4,174.5 612.8,144.5 623.2,107.5 633.6,77.5 644.0,66.0" fill="none" stroke="#34d399" stroke-width="2.4"/>

                        <line x1="488" y1="66" x2="488" y2="186" stroke="#a855f7" stroke-width="1" stroke-dasharray="3,3"/>
                        <foreignObject x="447" y="189.1" width="82.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:8.16px;font-weight:700;" data-svg-math="TE = T_{0}/2"></div></foreignObject>
                        <text x="592" y="200" fill="#94a3b8" font-size="8.5" font-family="monospace" text-anchor="middle">T0</text>
                        <foreignObject x="380.5" y="205.1" width="111.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="Ee = 1/2 CuC^{2}"></div></foreignObject>
                        <foreignObject x="519.5" y="205.1" width="105.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="Em = 1/2 Li^{2}"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في الدارة $LC$ والطاقة والدور (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">احذر الطور $\\varphi_0$ والدور الطاقي!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. فخ الدور الطاقي $T_E = \\frac{T_0}{2}$ في قراءة منحنى الطاقة:</b>
                      إذا أعطي في الامتحان الوطني منحنى $E_e(t)$ أو $E_m(t)$، فالمسافة بين ذروتين متتاليتين تساوي <b>$T_E = \\frac{T_0}{2}$ وليس $T_0$</b>! إهمال الضرب في $2$ يُخرج $L$ أو $C$ خطأً بمعامل $4$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. إشارة $\\varphi_0$ عندما $u_C(0) \\neq U_m$ و$i(0) \\neq 0$:</b>
                      من $\\cos\\varphi_0 = \\frac{u_C(0)}{U_m}$ يظهر حلان $\\pm\\alpha$؛ الحسم الوحيد يأتي من <b>إشارة التيار البدئي $i(0) = -I_m\\sin\\varphi_0$</b>! إذا $i(0) \\gt 0$ فإن $\\sin\\varphi_0 \\lt 0 \\implies \\varphi_0 \\lt 0$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ العثور على $|i|$ بالانحفاظ دون حاجة للطور $\\varphi_0$:</b>
                      لإيجاد $|i(t_1)|$ بمعلومية $u_C(t_1)$: لا تضيع الوقت في حل المثلثات، استعمل مباشرة <b>انحفاظ الطاقة $\\frac{1}{2}Cu_C^2 + \\frac{1}{2}Li^2 = \\frac{1}{2}C U_m^2$</b>!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. نسيان علامة السالب في مشتقة $i = C\\frac{du_C}{dt}$ والتحويلات:</b>
                      عند التعويض: $(\\cos(\\omega_0 t + \\varphi_0))' = -\\omega_0\\sin(\\omega_0 t + \\varphi_0)$ حيث $\\omega_0 = \\frac{2\\pi}{T_0}$، وتذكر تحويل $C$ من $\\mu\\text{F}$ إلى $\\text{F}$ و$T_0$ من $\\text{ms}$ إلى $\\text{s}$.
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): المعادلة التفاضلية للدارة $LC$، تعبير $u_C(t)$ و$i(t)$، والحصيلة عند $t = \\frac{T_0}{6}$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نفرّغ مكثفاً سعته $C = 10.0\\;\\mu\\text{F}$ مشحوناً بدئياً تحت توتر $E = 12.0\\text{ V}$ في وشيعة مثالية ($r = 0$) معامل تحريضها $L = 0.10\\text{ H}$، عند $t = 0$ ($i(0) = 0$).<br/>
                      <b>1.</b> أثبت المعادلة التفاضلية لـ $u_C(t)$، تحقّق من حلها $u_C(t) = U_m\\cos\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right)$ وأثبت تعبير $T_0$ مع التحقق من بُعده، ثم احسب $T_0$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> أوجد تعبيري $u_C(t)$ و$i(t)$ بدلالة الزمن وحدّد قيمة التيار القصوى $I_m$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>3.</b> احسب $u_C$ و$i$ والطاقتين $E_e$ و$E_m$ عند اللحظة $t_1 = \\frac{T_0}{6}$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة التفاضلية، الدور الخاص $T_0$ ومعادلة الأبعاد (1.00 ن):</b><br/>
                      • $u_L + u_C = 0 \\implies L\\frac{di}{dt} + u_C = 0$، ومع $i = C\\frac{du_C}{dt}$: <b>$\\frac{d^2 u_C}{dt^2} + \\frac{1}{LC}u_C = 0$</b>.<br/>
                      • بتعويض $u_C(t)$ ومشتقتها الثانية $-\\left(\\frac{2\\pi}{T_0}\\right)^2 u_C(t)$: <b>$T_0 = 2\\pi\\sqrt{LC} = 2\\pi\\sqrt{0.10 \\times 10.0\\times 10^{-6}} = 2\\pi\\text{ ms} \\approx 6.28\\text{ ms}$</b>.<br/>
                      • البُعد: $[T_0] = ([L][C])^{1/2} = \\left(\\frac{[U][T]}{[I]}\\cdot\\frac{[I][T]}{[U]}\\right)^{1/2} = [T]$ (بالثانية $\\text{s}$).</p>
                      <p><b>2. التعابير العددية و$I_m$ (0.50 ن):</b><br/>
                      من $i(0) = 0$ و$u_C(0) = 12.0\\text{ V}$: $\\varphi_0 = 0$ و$U_m = 12.0\\text{ V}$؛ ومنه:<br/>
                      $u_C(t) = 12.0\\cos(10^3 t)$ (بـ $\\text{V}$)، و$I_m = U_m\\sqrt{\\frac{C}{L}} = 12.0\\sqrt{\\frac{10^{-5}}{0.10}} = 120\\text{ mA}$، أي $i(t) = -0.120\\sin(10^3 t)$ (بـ $\\text{A}$).</p>
                      <p><b>3. القيم عند $t_1 = \\frac{T_0}{6}$ (الزاوية $\\frac{\\pi}{3}$) (0.50 ن):</b><br/>
                      • $u_C(t_1) = 12.0\\cos\\frac{\\pi}{3} = 6.00\\text{ V}$؛ و$i(t_1) = -120\\sin\\frac{\\pi}{3} \\approx -103.9\\text{ mA}$.<br/>
                      • $E_T = \\frac{1}{2}C U_m^2 = 0.720\\text{ mJ}$؛ عند $t_1$: $E_e = 0.25\\,E_T = 0.180\\text{ mJ}$ و$E_m = 0.75\\,E_T = 0.540\\text{ mJ}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): تحديد $(U_m, \\varphi_0)$ مع شروط بدئية غير صفرية ($u_C(0) \\neq U_m,\\; i(0) \\gt 0$)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في دارة مثالية $LC$ ($L = 0.16\\text{ H},\\; C = 25.0\\;\\mu\\text{F}$)، نختار أصلاً للتواريخ $t=0$ لحظةً تكون فيها $u_C(0) = +6.0\\text{ V}$ وشدة التيار $i(0) = +100\\text{ mA}$.<br/>
                      <b>1.</b> أثبت انحفاظ الطاقة الكلية $E_T$ بالاشتقاق ثم استنتج الوسع الأقصى $U_m$، $I_m$، والطاقة الكلية $E_T$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> حدّد الطور عند أصل التواريخ $\\varphi_0 \\in ]-\\pi, \\pi]$ بدقة الإشارة. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. انحفاظ الطاقة وحساب $U_m, I_m, E_T$ (0.75 ن):</b><br/>
                      • $\\frac{dE_T}{dt} = i\\left(u_C + L\\frac{di}{dt}\\right) = 0 \\implies \\frac{1}{2}C U_m^2 = \\frac{1}{2}C u_C(0)^2 + \\frac{1}{2}L i(0)^2$.<br/>
                      • $U_m = \\sqrt{u_C(0)^2 + \\frac{L}{C}i(0)^2} = \\sqrt{6.0^2 + \\frac{0.16}{25\\times 10^{-6}}(0.100)^2} = \\sqrt{36 + 64} =$ <b>$10.0\\text{ V}$</b>.<br/>
                      • إذن $E_T = \\frac{1}{2}(25\\times 10^{-6})(10.0)^2 = 1.25\\text{ mJ}$، و$I_m = 10.0\\sqrt{\\frac{25\\times 10^{-6}}{0.16}} = 125\\text{ mA}$.</p>
                      <p><b>2. تحديد $\\varphi_0$ (فخ الإشارة!) (0.75 ن):</b><br/>
                      • $\\cos\\varphi_0 = \\frac{u_C(0)}{U_m} = \\frac{6.0}{10.0} = +0.60$.<br/>
                      • وبما أن $i(0) = -I_m\\sin\\varphi_0 = +100\\text{ mA} \\gt 0$، فإن $\\sin\\varphi_0 = -\\frac{100}{125} = -0.80 \\lt 0 \\implies$ <b>$\\varphi_0 \\approx -0.927\\text{ rad}$ ($-53.1^\\circ$)</b> (سالب حتمياً!).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حساب $|i(t_1)|$ و$U_m$ مباشرة بانحفاظ الطاقة دون زوايا!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    تحتفظ دارة مثالية $LC$ ($L = 0.20\\text{ H},\\; C = 5.0\\;\\mu\\text{F}$) بطاقة كلية ثابتة $E_T = 1.00\\text{ mJ}$. عند لحظة $t_1$ يكون التوتر بين مربطي المكثف $u_C(t_1) = 12.0\\text{ V}$. احسب التوتر الأقصى $U_m$، الشدة القصوى $I_m$، وشدة التيار $|i(t_1)|$ عند اللحظة $t_1$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• $U_m = \\sqrt{\\frac{2 E_T}{C}} = \\sqrt{\\frac{2\\times 10^{-3}}{5.0\\times 10^{-6}}} = \\sqrt{400} =$ <b>$20.0\\text{ V}$</b>؛ و$I_m = \\sqrt{\\frac{2 E_T}{L}} = \\sqrt{\\frac{2\\times 10^{-3}}{0.20}} =$ <b>$100.0\\text{ mA}$</b>.<br/>
                      • عند $t_1$: $E_e(t_1) = \\frac{1}{2}(5.0\\times 10^{-6})(12.0)^2 = 0.360\\text{ mJ}$.<br/>
                      • بانحفاظ الطاقة: $E_m(t_1) = E_T - E_e(t_1) = 1.00 - 0.360 = 0.640\\text{ mJ} = \\frac{1}{2}L i(t_1)^2 \\implies$ <b>$|i(t_1)| = \\sqrt{\\frac{2\\times 0.640\\times 10^{-3}}{0.20}} = 80.0\\text{ mA}$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
