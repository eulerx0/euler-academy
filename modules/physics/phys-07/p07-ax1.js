window.EulerAcademy.registerAxis('phys-07', 'p07-ax1', `

              <div class="space-y-6">
                <!-- 1. The Coil (Inductor), Receptor Convention & Terminal Voltage -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الوشيعة، اصطلاح مستقبل، وتعبير التوتر $u_L = r \\cdot i + L \\frac{di}{dt}$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 36</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🔌 أ) تعريف الوشيعة وتعبير $u_L(t)$ ومعادلة الأبعاد:</b>
                      • تتكون الوشيعة من لفات سلك موصل معزول، وتتميز بمقدارين موجبين: <b>معامل التحريض الذاتي $L$</b> (وحدته الهنري $\\text{H}$، حيث $1\\text{ mH} = 10^{-3}\\text{ H}$) و<b>المقاومة الداخلية $r$</b> (وحدتها الأوم $\\Omega$).<br/>
                      • في <b>اصطلاح مستقبل</b> (سهما $u_L = u_{AB}$ و$i$ من $A$ إلى $B$ متعاكسان)، يُكتب التوتر بين مربطي الوشيعة:<br/>
                      $$u_L(t) = r \\cdot i(t) + L \\frac{di}{dt}$$
                      حيث $-L \\frac{di}{dt} = e$ تمثل القوة الكهرمحركة للتحريض الذاتي، والحد $r \\cdot i$ يمثل التوتر الأومي لسلك الوشيعة.<br/>
                      • <b>وشيعة مثالية ($r = 0$):</b> مقاومتها الداخلية مهملة، فيصبح تعبير التوتر ببساطة:<br/>
                      $$u_L(t) = L \\frac{di}{dt}$$
                      • <b>معادلة الأبعاد لـ $L$:</b> من $u_L = L \\frac{di}{dt}$ نجد $[L] = \\frac{[U][T]}{[I]} = [R][T]$؛ إذن $1\\text{ H} = 1\\;\\Omega\\cdot\\text{s}$ (تكافئ الجول على أمبير مربع: $\\text{J}\\cdot\\text{A}^{-2}$).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🧲 ب) تأثير الوشيعة في دارة، اتصال $i(t)$، والقياس التجريبي لـ $(r, L)$:</b>
                      • <b>تأثير الوشيعة (القصور المغنطيسي للتيار):</b> تُؤخر الوشيعة إقامة التيار الكهربائي وانقطاعه؛ فهي تعاكس تغير شدة التيار (سواء تزايداً أو تناقصاً).<br/>
                      • <b>اتصال $i(t)$ وعدم اتصال $u_L(t)$:</b> شدة التيار $i(t)$ المارة في الوشيعة <b>دالة متصلة دوماً</b> ($i(t_0^-) = i(t_0^+)$)، لأن قفزة مفاجئة لـ $i$ تفرض $\\frac{di}{dt} \\to \\infty$ وتوتراً لا نهائياً مستحيلاً فيزيائياً! بينما التوتر $u_L(t)$ <b>دالة غير متصلة</b> كلما تغير معامل توجيه $i(t)$.<br/>
                      • <b>النظام الدائم للتيار المستمر ($i = I_0 = \\text{cte}$):</b> $\\frac{di}{dt} = 0 \\implies$ <b>$u_{L,\\text{perm}} = r \\cdot I_0$</b>.<br/>
                      • <b>التحديد التجريبي لـ $r$ و$L$:</b><br/>
                      – نحدد $r$ بالتيار المستمر عبر قياس $U_{L,\\text{perm}}$ و$I_0$: $r = \\frac{U_{L,\\text{perm}}}{I_0}$ (أو من ميل عتبة مائلة).<br/>
                      – نحدد $L$ باستغلال تيار مثلثي $i(t)$ على $[0, T/2]$ حيث $\\frac{di}{dt} = a = \\text{cte}$: إذا كان $r \\approx 0$ فالتوتر $u_L$ مربّع $\\pm L|a|$؛ وإن كان $r \\neq 0$ نقيس $u_L$ عند لحظة انعدام التيار $i = 0$ فنجد $u_L = L\\frac{di}{dt} \\implies L = \\frac{u_L(i=0)}{di/dt}$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Inductor Receptor Convention & Triangular Current / Square-Tilted Voltage -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardInductorAndSquareWave">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>⚡ اصطلاح مستقبل للوشيعة واستجابة $u_L(t)$ لتيار مثلثي $i(t)$ (حالة مثالية $r=0$ وحالة حقيقية $r \\gt 0$)</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$u_L = r.i + L.(di/dt) \\;\\mid\\; i(t) \\text{continue}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 242" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP7Ax1Curr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP7Ax1Volt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrP7Ax1Axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Inductor Receptor Convention -->
                        <rect x="12" y="12" width="246" height="218" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="135" y="32" fill="#cbd5e1" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">Convention recepteur</text>

                        <!-- Terminals A & B -->
                        <circle cx="38" cy="96" r="3.5" fill="#cbd5e1"/>
                        <foreignObject x="2" y="70.4" width="72.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:10.08px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                        <circle cx="232" cy="96" r="3.5" fill="#cbd5e1"/>
                        <foreignObject x="192" y="70.4" width="80.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:10.08px;font-weight:700;" data-svg-math="B"></div></foreignObject>

                        <!-- Leads & Inductor Coils (4 loops from x=88 to x=184) -->
                        <line x1="38" y1="96" x2="88" y2="96" stroke="#94a3b8" stroke-width="2.2"/>
                        <path d="M 88 96 A 12 16 0 0 1 112 96 A 12 16 0 0 1 136 96 A 12 16 0 0 1 160 96 A 12 16 0 0 1 184 96" fill="none" stroke="#38bdf8" stroke-width="2.6"/>
                        <line x1="184" y1="96" x2="232" y2="96" stroke="#94a3b8" stroke-width="2.2"/>
                        <text x="136" y="64" fill="#7dd3fc" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">(L, r)</text>

                        <!-- Current i arrow (left to right) -->
                        <line x1="48" y1="96" x2="74" y2="96" stroke="#22d3ee" stroke-width="2.2" marker-end="url(#arrP7Ax1Curr)"/>
                        <foreignObject x="21" y="100.4" width="80.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:10.08px;font-weight:700;" data-svg-math="i(t)"></div></foreignObject>

                        <!-- Tension uL = uAB arrow pointing B -> A -->
                        <line x1="204" y1="136" x2="66" y2="136" stroke="#fbbf24" stroke-width="2.2" marker-end="url(#arrP7Ax1Volt)"/>
                        <foreignObject x="48.5" y="142.4" width="173.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:10.08px;font-weight:700;" data-svg-math="u_L = r.i + L.(di/dt)"></div></foreignObject>

                        <!-- Summary callout -->
                        <rect x="26" y="174" width="218" height="42" rx="7" fill="rgba(2,6,23,0.85)" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="16.5" y="178.8" width="237.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#34d399;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Regime perm} (di/dt=0): u_L = r.I_{0}"></div></foreignObject>
                        <foreignObject x="23" y="194.8" width="224.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="i(t) \\text{continue} \\;\\mid\\; u_L \\text{discontinue}"></div></foreignObject>

                        <!-- Right Panel: Synchronized Triangular i(t) & Square/Tilted uL(t) -->
                        <rect x="270" y="12" width="398" height="218" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>

                        <!-- Top Plot: i(t) triangular -->
                        <line x1="316" y1="68" x2="646" y2="68" stroke="#475569" stroke-width="1.2" marker-end="url(#arrP7Ax1Axis)"/>
                        <line x1="324" y1="106" x2="324" y2="24" stroke="#475569" stroke-width="1.2" marker-end="url(#arrP7Ax1Axis)"/>
                        <foreignObject x="266" y="21.8" width="52.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="i(t)"></div></foreignObject>
                        <foreignObject x="268" y="36.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;" data-svg-math="+Im"></div></foreignObject>
                        <foreignObject x="268" y="85.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;" data-svg-math="-Im"></div></foreignObject>

                        <!-- Vertical period markers -->
                        <line x1="398" y1="42" x2="398" y2="208" stroke="#334155" stroke-width="1" stroke-dasharray="3,3"/>
                        <line x1="472" y1="36" x2="472" y2="208" stroke="#475569" stroke-width="1" stroke-dasharray="4,3"/>
                        <line x1="546" y1="42" x2="546" y2="208" stroke="#334155" stroke-width="1" stroke-dasharray="3,3"/>
                        <line x1="620" y1="42" x2="620" y2="208" stroke="#334155" stroke-width="1" stroke-dasharray="3,3"/>

                        <!-- Triangular i(t): 0 at x=324, peak +Im at T/2 (472,42), zero at 3T/4 (546,68), -Im at T (620,94) wait shift! -->
                        <!-- Let i(0)=-Im (324,94), i(T/4)=0 (398,68), i(T/2)=+Im (472,42), i(3T/4)=0 (546,68), i(T)=-Im (620,94) -->
                        <polyline points="324,94 472,42 620,94" fill="none" stroke="#22d3ee" stroke-width="2.5"/>
                        <circle cx="398" cy="68" r="3" fill="#22d3ee"/>
                        <circle cx="546" cy="68" r="3" fill="#22d3ee"/>
                        <foreignObject x="339" y="39.1" width="82.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="di/dt \\gt 0"></div></foreignObject>
                        <foreignObject x="523" y="39.1" width="82.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="di/dt \\lt 0"></div></foreignObject>

                        <!-- Bottom Plot: uL(t) zero axis at y=166 -->
                        <line x1="316" y1="166" x2="646" y2="166" stroke="#475569" stroke-width="1.2" marker-end="url(#arrP7Ax1Axis)"/>
                        <line x1="324" y1="214" x2="324" y2="122" stroke="#475569" stroke-width="1.2" marker-end="url(#arrP7Ax1Axis)"/>
                        <foreignObject x="260" y="119.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="u_L(t)"></div></foreignObject>
                        <foreignObject x="268" y="136.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;" data-svg-math="+La"></div></foreignObject>
                        <foreignObject x="268" y="185.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;" data-svg-math="-La"></div></foreignObject>
                        <foreignObject x="596" y="167.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.64px;font-weight:700;" data-svg-math="t"></div></foreignObject>

                        <!-- Time tick labels under bottom axis -->
                        <foreignObject x="358" y="209.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:8.16px;" data-svg-math="T/4"></div></foreignObject>
                        <foreignObject x="432" y="209.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="T/2"></div></foreignObject>
                        <foreignObject x="506" y="209.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:8.16px;" data-svg-math="3T/4"></div></foreignObject>
                        <foreignObject x="580" y="209.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="T"></div></foreignObject>

                        <!-- Ideal square wave (r=0) dashed emerald -->
                        <polyline points="324,142 472,142 472,190 620,190" fill="none" stroke="#34d399" stroke-width="1.4" stroke-dasharray="4,3"/>
                        <!-- Real tilted wave (r>0) solid amber: passes through (398,142) and (546,190) -->
                        <polyline points="324,150 472,134 472,182 620,198" fill="none" stroke="#fbbf24" stroke-width="2.4"/>
                        <circle cx="398" cy="142" r="3" fill="#fbbf24"/>
                        <circle cx="546" cy="190" r="3" fill="#fbbf24"/>
                        <foreignObject x="556" y="129.1" width="101.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;" data-svg-math="r=0 (\\text{creneau})"></div></foreignObject>
                        <foreignObject x="556" y="142.1" width="101.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="r \\gt 0 (\\text{incline})"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة حول الوشيعة وتوترها $u_L$ (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">احذر ضياع النقط السهلة!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. إهمال المقاومة الداخلية $r$ تلقائياً دون معطى:</b>
                      لا تكتب أبداً $u_L = L\\frac{di}{dt}$ إلا إذا نصّ التمرين صراحة على أن <b>«مقاومتها الداخلية مهملة»</b>؛ فإذا كانت عتبات $u_L(t)$ مائلة أو كان $U_{L,\\text{perm}} \\neq 0$ في النظام الدائم، فإن $r \\neq 0$ حتماً!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. فخ إشارة راسم التذبذب والهيكل المشترك ($M$):</b>
                      لتتبع $i(t)$ عبر $u_R = R_0 i$ و$u_L$ آنياً، يُوصل الهيكل $M$ بالقطب المشترك بين الموصل والوشيعة. إذا أشار سهم $i$ من $A \\to M$ و$u_{RM}$ نحو الأعلى فقد يعرض المدخل $u_{MR} = -R_0 i$ مما يستوجب ضغط زر <b>عكس الإشارة (INV)</b>!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ تحديد $L$ عند $r \\neq 0$ (نقطة العتبة المائلة!):</b>
                      عند وجود مقاومة $r \\gt 0$، لا تُقرأ $L\\frac{di}{dt}$ من طرف العتبة المائلة، بل <b>عند منتصف المجال حيث ينعدم التيار $i = 0$</b>! وعندها فقط يكون $u_L = r(0) + L\\frac{di}{dt} = L\\frac{di}{dt}$.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. الخلط بين اتصال $i(t)$ وقفزات $u_L(t)$ والتحويلات:</b>
                      تنسى نسبة كبيرة من المترشحين تحويل $i$ من $\\text{mA}$ إلى $\\text{A}$ والزمن من $\\text{ms}$ إلى $\\text{s}$ قبل حساب الميل $\\frac{di}{dt}$: مثلاً تغير $80\\text{ mA}$ في $4\\text{ ms}$ يساوي $\\frac{80\\times 10^{-3}}{4\\times 10^{-3}} = 20\\text{ A/s}$ وليس $20\\times 10^{-3}$!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (وطني تجريبي): تحديد المقاومة $r$ ومعامل التحريض $L$ بجمع النظام المستمر والإشارة المثلثية</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نركب وشيعة حقيقية $(L, r)$ على التوالي مع موصل أومي $R_0 = 100\\;\\Omega$.<br/>
                      • <b>التجربة 1 (نظام مستمر):</b> عند مرور تيار مستمر شدته الثابتة $I_0 = 0.20\\text{ A}$، يشير الفولطمتر بين مربطي الوشيعة إلى $U_{L,\\text{perm}} = 2.4\\text{ V}$.<br/>
                      • <b>التجربة 2 (تيار مثلثي):</b> نطبق تياراً مثلثياً يتغير خطياً من $-40\\text{ mA}$ عند $t = 0$ إلى $+40\\text{ mA}$ عند $t = T/2 = 4.0\\text{ ms}$. عند اللحظة $t = 2.0\\text{ ms}$ نقيس $u_L = +5.0\\text{ V}$.<br/>
                      <b>1.</b> احسب المقاومة الداخلية $r$ للوشيعة مع التعليل. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> بيّن أن شدة التيار تنعدم عند $t = 2.0\\text{ ms}$، ثم احسب المشتقة $\\frac{di}{dt}$ على $[0, 4.0\\text{ ms}]$ واستنتج قيمة $L$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> اكتب التعبير العددي لـ $u_L(t)$ على $[0, 4.0\\text{ ms}]$ وتحقق من قيمتيه عند $t = 0^+$ و$t = 4.0\\text{ ms}^-$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تحديد $r$ في النظام الدائم المستمر (0.50 ن):</b><br/>
                      في النظام المستمر $i = I_0 = \\text{cte} \\implies \\frac{di}{dt} = 0$، ومنه $U_{L,\\text{perm}} = r I_0 + 0$:<br/>
                      $$r = \\frac{U_{L,\\text{perm}}}{I_0} = \\frac{2.4}{0.20} = 12.0\\;\\Omega$$</p>
                      <p><b>2. معامل التوجيه $\\frac{di}{dt}$ واستنتاج $L$ (1.00 ن):</b><br/>
                      • على $[0, 4.0\\text{ ms}]$ الدالة $i(t)$ تآلفية متماثلة من $-40\\text{ mA}$ إلى $+40\\text{ mA}$؛ إذن عند المنتصف $t = 2.0\\text{ ms}$ يكون $i(2.0\\text{ ms}) = 0$.<br/>
                      • الميل على $[0, 4.0\\text{ ms}]$ ثابت:<br/>
                      $$\\frac{di}{dt} = \\frac{+40\\times 10^{-3} - (-40\\times 10^{-3})}{4.0\\times 10^{-3} - 0} = \\frac{0.080}{0.0040} = +20.0\\text{ A}\\cdot\\text{s}^{-1}$$
                      • عند $t = 2.0\\text{ ms}$ لدينا $i = 0 \\implies u_L = r(0) + L\\frac{di}{dt}$:<br/>
                      $$L = \\frac{u_L(2.0\\text{ ms})}{di/dt} = \\frac{5.0}{20.0} = 0.25\\text{ H} = 250\\text{ mH}$$</p>
                      <p><b>3. التعبير العددي لـ $u_L(t)$ على $[0, 4.0\\text{ ms}]$ (0.50 ن):</b><br/>
                      لدينا $i(t) = 20.0\\,t - 0.040$ (بـ $\\text{A}$ و$t$ بـ $\\text{s}$)، إذن $u_L(t) = 12.0(20.0\\,t - 0.040) + 0.25(20.0) = 240\\,t + 4.52$ (بـ $\\text{V}$).<br/>
                      عند $t=0^+$: $u_L(0^+) = 4.52\\text{ V}$؛ وعند $t=4.0\\text{ ms}^-$: $u_L = 5.48\\text{ V}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): تحليل العتبة المائلة وقفزة التوتر عند $t = T/2$ لوشيعة حقيقية</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يمر في وشيعة معامل تحريضها $L = 0.40\\text{ H}$ ومقاومتها $r = 10\\;\\Omega$ تيار مثلثي دوري دوره $T = 10.0\\text{ ms}$، يتزايد خطياً من $i(0) = -100\\text{ mA}$ إلى $i(5.0\\text{ ms}) = +100\\text{ mA}$، ثم يتناقص خطياً نحو $-100\\text{ mA}$ عند $t = 10.0\\text{ ms}$.<br/>
                      <b>1.</b> احسب القيم الحدية للتوتر $u_L$ على $[0, 5.0\\text{ ms}[$: $u_L(0^+)$، $u_L(2.5\\text{ ms})$، و$u_L(5.0\\text{ ms}^-)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب $u_L(5.0\\text{ ms}^+)$ بعد تغير الميل، ثم استنتج قيمة قفزة التوتر $\\Delta u_L = u_L(5.0\\text{ ms}^+) - u_L(5.0\\text{ ms}^-)$ ولماذا لم تتغير $i$ فجأة. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب قيم $u_L$ على نصف الدور الأول (0.75 ن):</b><br/>
                      على $[0, 5.0\\text{ ms}[$: $\\frac{di}{dt} = \\frac{0.100 - (-0.100)}{5.0\\times 10^{-3}} = +40.0\\text{ A/s} \\implies L\\frac{di}{dt} = 0.40 \\times 40.0 = 16.0\\text{ V}$.<br/>
                      • عند $t = 0^+$ ($i = -0.10\\text{ A}$): $u_L(0^+) = 10(-0.10) + 16.0 = 15.0\\text{ V}$.<br/>
                      • عند $t = 2.5\\text{ ms}$ ($i = 0$): $u_L(2.5\\text{ ms}) = 10(0) + 16.0 = 16.0\\text{ V}$.<br/>
                      • عند $t = 5.0\\text{ ms}^-$ ($i = +0.10\\text{ A}$): $u_L(5.0\\text{ ms}^-) = 10(+0.10) + 16.0 = 17.0\\text{ V}$ (عتبة مائلة صاعدة).</p>
                      <p><b>2. عدم اتصال $u_L$ عند $t = 5.0\\text{ ms}$ واتصال $i$ (0.75 ن):</b><br/>
                      • على $]5.0, 10.0\\text{ ms}[$: ينعكس الميل $\\frac{di}{dt} = -40.0\\text{ A/s} \\implies L\\frac{di}{dt} = -16.0\\text{ V}$.<br/>
                      • وبما أن <b>شدة التيار متصلة</b> فإن $i(5.0\\text{ ms}^+) = i(5.0\\text{ ms}^-) = +0.10\\text{ A}$، ومنه:<br/>
                      $$u_L(5.0\\text{ ms}^+) = 10(+0.10) - 16.0 = -15.0\\text{ V}$$
                      • مقدار القفزة: $\\Delta u_L = -15.0 - 17.0 = -32.0\\text{ V} = -2L\\left|\\frac{di}{dt}\\right|$؛ فهي قفزة خالصة في $u_L$ ناتجة عن تغير إشارة المشتقة $\\frac{di}{dt}$ بينما ظل $i(t)$ متصلاً عند $+100\\text{ mA}$.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تيار شبه منحرف عبر وشيعة حقيقية!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نجتاز وشيعة حقيقية ($L = 0.20\\text{ H}, r = 20\\;\\Omega$) بتيار كهربائي $i(t)$ على شكل شبه منحرف: يصعد خطياً من $0$ إلى $0.30\\text{ A}$ خلال $[0, 3.0\\text{ ms}]$، ثم يبقى ثابتاً على $[3.0, 6.0\\text{ ms}]$، وأخيراً ينخفض خطياً من $0.30\\text{ A}$ إلى $0$ خلال $[6.0, 7.5\\text{ ms}]$. احسب بدقة قيم $u_L(t)$ عند بدايات ونهايات المجالات الثلاثة وحدد قفزات التوتر عند $3.0\\text{ ms}$ و$6.0\\text{ ms}$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• <b>المجال الأول $[0, 3.0\\text{ ms}[$:</b> $\\frac{di}{dt} = \\frac{0.30}{3.0\\times 10^{-3}} = +100\\text{ A/s} \\implies L\\frac{di}{dt} = 20.0\\text{ V}$.<br/>
                      إذن $u_L(0^+) = 20(0) + 20.0 = 20.0\\text{ V}$، ويتزايد خطياً إلى $u_L(3.0^-) = 20(0.30) + 20.0 = 26.0\\text{ V}$.</p>
                      <p>• <b>المجال الثاني $]3.0, 6.0\\text{ ms}[$:</b> $i = 0.30\\text{ A} = \\text{cte} \\implies \\frac{di}{dt} = 0 \\implies$ <b>$u_L = 20 \\times 0.30 = 6.0\\text{ V}$</b> (عتبة أفقية!). تقفز $u_L$ عند $3.0\\text{ ms}$ بـ $-20.0\\text{ V}$.</p>
                      <p>• <b>المجال الثالث $]6.0, 7.5\\text{ ms}[$:</b> $\\frac{di}{dt} = \\frac{0 - 0.30}{1.5\\times 10^{-3}} = -200\\text{ A/s} \\implies L\\frac{di}{dt} = -40.0\\text{ V}$.<br/>
                      بما أن $i$ متصل عند $6.0\\text{ ms}$: <b>$u_L(6.0^+) = 20(0.30) - 40.0 = -34.0\\text{ V}$</b> (قفزة بـ $-40.0\\text{ V}$)، ثم ينخفض خطياً إلى <b>$u_L(7.5^-) = 0 - 40.0 = -40.0\\text{ V}$</b>، قبل أن ينعدم عند $7.5\\text{ ms}^+$!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
