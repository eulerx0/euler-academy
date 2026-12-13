window.EulerAcademy.registerAxis('phys-11', 'p11-ax2', `

              <div class="space-y-6">
                <!-- 1. Vertical Free Fall Equations, Initial Velocity & Apex -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">1. السقوط الرأسي الحر والمعادلات الزمنية للحركة $v_z(t)$ و $z(t)$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 57</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🪶 أ) تعريف السقوط الحر والمعادلات الزمنية حسب توجيه $(Oz)$:</b>
                      • <b>تعريف السقوط الحر:</b> يكون الجسم الصلب في سقوط حر إذا خضع <b>لوزنه $\\vec{P} = m\\vec{g}$ فقط</b> (تُهمل دافعة أرخميدس والاحتكاكات).<br/>
                      • بتطبيق القانون الثاني لنيوتن في مرجع أرضي غاليلي: $m\\vec{a}_G = m\\vec{g} \\implies$ <b>$\\vec{a}_G = \\vec{g}$</b> (تسارع ثابت مستقل عن الكتلة $m$!).<br/>
                      • <b>الحالة 1: المحور $(Oz)$ موجّه نحو الأسفل ($\\downarrow$):</b> $a_z = +g$:<br/>
                      $$v_z(t) = g\\,t + v_{0z} \\qquad ; \\qquad z(t) = \\frac{1}{2}g\\,t^2 + v_{0z}\\,t + z_0$$
                      • <b>الحالة 2: المحور $(Oz)$ موجّه نحو الأعلى ($\\uparrow$ — قذف شاقولي صاعد):</b> $a_z = -g$:<br/>
                      $$v_z(t) = -g\\,t + v_{0z} \\qquad ; \\qquad z(t) = -\\frac{1}{2}g\\,t^2 + v_{0z}\\,t + z_0$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🎯 ب) القذف الصاعد، الذروة $S$، والعلاقة المستقلة عن الزمن:</b>
                      • <b>سقوط بدون سرعة بدئية ($v_{0z}=0, z_0=0$) نحو الأسفل:</b> $v(t) = g t$ و $z(t) = \\frac{1}{2}g t^2$؛ إذا قطع مسافة $h$ فإن $t = \\sqrt{\\frac{2h}{g}}$ و $v = \\sqrt{2gh}$.<br/>
                      • <b>عند القذف الشاقولي الصاعد ($Oz\\uparrow$, $v_0 \\gt 0$):</b><br/>
                      — طور الصعود: $a_z\\cdot v_z \\lt 0$ (حركة مستقيمية <b>متباطئة بانتظام</b>).<br/>
                      — عند <b>الذروة $S$ (أقصى ارتفاع)</b> تنعدم السرعة اللحظية: $v_z(t_S) = 0 \\implies \\mathbf{t_S = \\frac{v_0}{g}}$ و $\\mathbf{z_S = z_0 + \\frac{v_0^2}{2g}}$ (مع بقاء التسارع <b>$a_S = -g \\neq 0$</b>!).<br/>
                      — طور الهبوط: تصبح $v_z(t) \\lt 0$ فيتحول إلى حركة مستقيمية متسارعة بانتظام.<br/>
                      • <b>العلاقة المستقلة عن الزمن</b> (بين موضعين $A$ و $B$):<br/>
                      $$v_B^2 - v_A^2 = 2\\,a_z\\,(z_B - z_A)$$
                    </div>
                  </div>

                  <!-- SVG Diagram: Downward Free Fall v(t)=gt vs Vertical Throw Upward (Oz up) -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardVerticalFreeFallUpVsDown">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 مقارنة السقوط الحر نحو الأسفل ($a_z=+g$) والقذف الشاقولي نحو الأعلى ($a_z=-g$، الذروة $S$)</span>
                      <span class="text-[11px] text-amber-400" dir="ltr">$\\text{Chute libre} : P \\text{seul} \\implies a = g (\\text{independant de} m)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP11Ax2S" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                          <marker id="arrP11Ax2C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Downward Free Fall v_0=0 (Oz down) (x: 12..326) -->
                        <rect x="12" y="12" width="314" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="31.5" y="17.8" width="275.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Chute libre sans} v_{0} (Oz bas : az = +g)"></div></foreignObject>

                        <!-- Axes v(t) -->
                        <line x1="48" y1="186" x2="306" y2="186" stroke="#475569" stroke-width="1.4" marker-end="url(#arrP11Ax2S)"/>
                        <line x1="56" y1="196" x2="56" y2="48" stroke="#475569" stroke-width="1.4" marker-end="url(#arrP11Ax2S)"/>
                        <foreignObject x="256" y="188.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;" data-svg-math="t"></div></foreignObject>
                        <foreignObject x="-2" y="43.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="v(t)"></div></foreignObject>

                        <!-- Triangle area h = 1/2 g t^2 -->
                        <polygon points="56,186 246,72 246,186" fill="rgba(34,211,238,0.16)" stroke="none"/>
                        <line x1="56" y1="186" x2="274" y2="55.2" stroke="#22d3ee" stroke-width="2.5"/>
                        <line x1="246" y1="72" x2="246" y2="186" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <circle cx="246" cy="72" r="3.5" fill="#fbbf24"/>

                        <foreignObject x="150" y="85.1" width="152.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.06px;font-weight:700;" data-svg-math="v(t) = g \\cdot t (\\text{pente} = g)"></div></foreignObject>
                        <foreignObject x="111" y="145.1" width="142.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#bae6fd;font-size:7.87px;font-weight:700;" data-svg-math="\\text{Aire} = h = 1/2 g t^{2}"></div></foreignObject>
                        <foreignObject x="206" y="188.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="t_{sol}"></div></foreignObject>

                        <foreignObject x="26.5" y="207.8" width="285.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:6.75px;" data-svg-math="\\text{Independant de} m (\\text{tube} a \\text{vide}) \\;\\mid\\; v_{sol} = \\sqrt{2gh}"></div></foreignObject>

                        <!-- Right Panel: Vertical Upward Throw (Oz up) (x: 340..668) -->
                        <rect x="340" y="12" width="328" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="334" y="17.8" width="340.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Lancer vertical vers le HAUT} (Oz \\text{haut} : az = -g)"></div></foreignObject>

                        <!-- Axes vz(t) centered at t-axis y=124 -->
                        <line x1="376" y1="124" x2="646" y2="124" stroke="#475569" stroke-width="1.4" marker-end="url(#arrP11Ax2S)"/>
                        <line x1="384" y1="196" x2="384" y2="46" stroke="#475569" stroke-width="1.4" marker-end="url(#arrP11Ax2S)"/>
                        <foreignObject x="596" y="106.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;" data-svg-math="t"></div></foreignObject>
                        <text x="378" y="52" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">vz</text>

                        <!-- Shaded climb (vz > 0) vs fall (vz < 0) -->
                        <polygon points="384,124 384,62 504,124" fill="rgba(245,158,11,0.16)"/>
                        <polygon points="504,124 624,186 624,124" fill="rgba(16,185,129,0.16)"/>

                        <!-- Line vz(t) = -gt + v0 -->
                        <line x1="384" y1="62" x2="624" y2="186" stroke="#fbbf24" stroke-width="2.5"/>
                        <circle cx="384" cy="62" r="3.4" fill="#fbbf24"/>
                        <foreignObject x="328" y="54.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="+v_{0}"></div></foreignObject>

                        <circle cx="504" cy="124" r="4.2" fill="#f43f5e" stroke="#ffffff" stroke-width="1"/>
                        <foreignObject x="447" y="98.1" width="114.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.87px;font-weight:700;" data-svg-math="\\text{Sommet} S (vz=0)"></div></foreignObject>
                        <foreignObject x="436" y="128.8" width="136.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.49px;" data-svg-math="tS = v_{0}/g (a = -g !)"></div></foreignObject>

                        <foreignObject x="376.5" y="94.5" width="95.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.1px;" data-svg-math="\\text{Montee} (\\text{MRUD})"></div></foreignObject>
                        <foreignObject x="529.5" y="138.5" width="105.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.1px;" data-svg-math="\\text{Descente} (\\text{MRUA})"></div></foreignObject>
                        <foreignObject x="396" y="210.5" width="216.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.1px;" data-svg-math="\\text{pente} = -g \\;\\mid\\; z_{max} = z_{0} + v_{0}^{2} / (2g)"></div></foreignObject>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: خطأ الإشارة في إسقاط $\\vec{g}$ على المحور $(Oz)$</b>
                      لا تحفظ $a_z = +g$ حفظاً أعمى! انظر لسهم المحور: إن كان $(Oz)$ <b>نازلاً</b> فـ $a_z = +g$؛ وإن كان <b>صاعداً</b> فـ $a_z = -g$ لأن $\\vec{g}$ دوماً نحو الأسفل!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: الاعتقاد بأن التسارع ينعدم عند الذروة $S$!</b>
                      عند أعلى نقطة $S$ في القذف الصاعد، <b>تنعدم السرعة $v_S = 0$ فقط</b>، بينما تظل الأرض تجذب الكرية بوزنها فيبقى تسارعها <b>$a_S = -g \\neq 0$</b>!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: إسقاط جسم من جسم متحرك أو قذفه بسرعة $v_0 \\neq 0$</b>
                      إذا سقط جسم من مروحية تصعد بسرعة $v_0$، فإن سرعته البدئية لحظة تحريره هي نفسها $v_0$ نحو الأعلى (وليس صفراً)، مما يجعله يرتفع قليلاً قبل السقوط!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: رفض الحل الزمني السالب وإشارات $v_B^2-v_A^2=2a_z(z_B-z_A)$</b>
                      عند حل معادلة الدرجة الثانية $z(t) = 0$ عند الاصطدام بالأرض، <b>نرفض أي حل زمني $t \\lt 0$</b> لأن الحركة المدروسة تنطلق من $t = 0$.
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (وطني نموذجي): القذف الشاقولي الصاعد من ارتفاع $z_0 = 3.0\\text{ m}$ والذروة والاصطدام</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      من شرفة تقع على ارتفاع $z_0 = 3.0\\text{ m}$ عن سطح الأرض (أصل المحور $(Oz)$ الموجّه شاقولياً <b>نحو الأعلى</b>)، نقذف كرية عند $t=0$ نحو الأعلى بسرعة بدئية $v_0 = 14.0\\text{ m}\\cdot\\text{s}^{-1}$ في سقوط حر ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$).<br/>
                      <b>1.</b> أوجد المعادلتين الزمنيتين للسرعة $v_z(t)$ والأنسوب $z(t)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> حدّد لحظة بلوغ الذروة $t_S$ وأقصى ارتفاع $z_S$ بالنسبة لسطح الأرض. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>3.</b> أوجد لحظة ارتطام الكرية بسطح الأرض ($z = 0$) وسرعتها عندئذ بطريقتين. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلتان الزمنيتان (0.75 ن):</b><br/>
                      في سقوط حر وعلى $(Oz)$ الصاعد: $\\vec{a}_G = \\vec{g} \\implies a_z = -g = -10\\text{ m}\\cdot\\text{s}^{-2}$.<br/>
                      بالتكامل مع $v_{0z} = +14.0\\text{ m/s}$ و $z_0 = +3.0\\text{ m}$:<br/>
                      $$v_z(t) = -10\\,t + 14 \\qquad ; \\qquad z(t) = -5\\,t^2 + 14\\,t + 3$$</p>
                      <p><b>2. الذروة $S$ (0.50 ن):</b><br/>
                      عند الذروة تنعدم السرعة: $v_z(t_S) = 0 \\iff -10\\,t_S + 14 = 0 \\implies \\mathbf{t_S = 1.40\\text{ s}}$.<br/>
                      ومنه الارتفاع الأقصى: $z_S = -5(1.40)^2 + 14(1.40) + 3 = -9.8 + 19.6 + 3 = \\mathbf{12.8\\text{ m}}$.</p>
                      <p><b>3. الارتطام بالأرض وسرعته (0.75 ن):</b><br/>
                      • عند $z = 0$: $-5t^2 + 14t + 3 = 0 \\implies \\Delta = 14^2 - 4(-5)(3) = 256 = 16^2 \\implies t = \\frac{-14 - 16}{-10} = \\mathbf{3.00\\text{ s}}$ (لأن $t \\gt 0$).<br/>
                      • السرعة: $v_z(3) = -10(3) + 14 = -16.0\\text{ m/s} \\implies v_{\\text{sol}} = \\mathbf{16.0\\text{ m}\\cdot\\text{s}^{-1}}$؛ وبالعلاقة المستقلة عن الزمن بين $S$ والأرض: $v_{\\text{sol}}^2 - 0 = 2(-10)(0 - 12.8) = 256 \\implies v_{\\text{sol}} = 16.0\\text{ m}\\cdot\\text{s}^{-1}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 2 (د. الرياح): التزامن في السقوط الحر لكرتين بكتلتين مختلفتين $(m_1 \\neq m_2)$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      على محور $(Oz)$ موجّه نحو الأسفل ($z_0 = 0$) وباعتبار $g = 10\\text{ m}\\cdot\\text{s}^{-2}$:<br/>
                      <b>1.</b> تُحرَّر كرة $(C_1)$ كتلتها $m_1 = 50\\text{ g}$ من ارتفاع $h = 20.0\\text{ m}$ بدون سرعة بدئية عند $t=0$. احسب مدة سقوطها $t_1$ وسرعتها $v_1$ لحظة وصولها للأرض. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> بعد ثانية واحدة من تحرير $(C_1)$ (أي عند $t = 1.00\\text{ s}$)، نقذف شاقولياً نحو الأسفل من نفس نقطة الانطلاق كرة $(C_2)$ كتلتها $m_2 = 500\\text{ g}$ بسرعة بدئية $v_{02}$ بحيث تصل إلى الأرض <b>في نفس اللحظة</b> مع $(C_1)$. اكتب $z_2(t)$ لـ $t \\ge 1\\text{ s}$ وحدّد $v_{02}$ ثم سرعة وصول $(C_2)$ للأرض! <span class="text-emerald-400 font-mono">(1.25 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. سقوط $(C_1)$ (0.75 ن):</b><br/>
                      $z_1(t) = \\frac{1}{2}g t^2 = 5 t^2$. عند $z_1(t_1) = 20.0\\text{ m}$: $5 t_1^2 = 20 \\implies t_1^2 = 4 \\implies$ <b>$t_1 = 2.00\\text{ s}$</b>.<br/>
                      وسرعة وصولها: $v_1 = g\\,t_1 = 10 \\times 2.00 = \\mathbf{20.0\\text{ m}\\cdot\\text{s}^{-1}}$.</p>
                      <p><b>2. شرط التزامن وإيجاد $v_{02}$ (1.25 ن):</b><br/>
                      • مع أن $m_2 = 10\\,m_1$، التسارع واحد $a_z = +g$! مدة سقوط $(C_2)$ هي $t - 1.00$:<br/>
                      $$z_2(t) = \\frac{1}{2}g(t - 1)^2 + v_{02}(t - 1) = 5(t - 1)^2 + v_{02}(t - 1)$$
                      • لتصل عند $t = t_1 = 2.00\\text{ s}$ إلى $z_2(2) = 20.0\\text{ m}$:<br/>
                      $5(2 - 1)^2 + v_{02}(2 - 1) = 20 \\iff 5 + v_{02} = 20 \\implies$ <b>$v_{02} = 15.0\\text{ m}\\cdot\\text{s}^{-1}$</b>!<br/>
                      • سرعة وصول $(C_2)$ للأرض: $v_2 = g(2 - 1) + 15.0 = 10 + 15.0 = \\mathbf{25.0\\text{ m}\\cdot\\text{s}^{-1}}$.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تعيين ارتفاع برج انطلاقاً من المسافة المقطوعة في الثانية الأخيرة من السقوط الحر!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يُحرَّر جسم صلب في سقوط حر بدون سرعة بدئية من قمة برج ارتفاعه $H$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$). إذا علمت أنه قطع خلال <b>الثانية الأخيرة</b> من سقوطه مسافة $\\Delta z = 35\\text{ m}$، أوجد المدة الكلية للسقوط $T$ ثم ارتفاع البرج $H$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• نختار $(Oz)$ نحو الأسفل أصله نقطة الانطلاق: $z(t) = \\frac{1}{2}g t^2 = 5 t^2$.<br/>
                      • المسافة المقطوعة خلال الثانية الأخيرة $[T-1, T]$ هي:<br/>
                      $$\\Delta z = z(T) - z(T - 1) = 5\\big[T^2 - (T - 1)^2\\big] = 5(2T - 1) = 35$$
                      • ومنه $2T - 1 = 7 \\implies$ <b>$T = 4.0\\text{ s}$</b>.<br/>
                      • نستنتج ارتفاع البرج: <b>$H = 5 T^2 = 5 \\times 16 = 80\\text{ m}$</b> <i>(تحقق: $z(3)=45\\text{ m}$، والفرق $80 - 45 = 35\\text{ m}$)</i>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
