window.EulerAcademy.registerAxis('phys-08', 'p08-ax1', `

              <div class="space-y-6">
                <!-- 1. Free Oscillations, Three Regimes & Damped RLC Equation -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. التفريغ التذبذبي في دارة $RLC$ متوالية، الأنظمة الثلاثة، وأثر المقاومة $R_T$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 40 و42</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🔌 أ) أنظمة التذبذب الحر وأثر المقاومة الكلية $R_T = R + r$:</b>
                      نشحن مكثفاً سعته $C$ تحت توتر $E$ (الموضع $1$) ثم نفرّغه عند $t = 0$ عبر وشيعة $(L, r)$ وموصل أومي $R$ (الموضع $2$). نلاحظ حسب قيمة المقاومة الكلية $R_T = R + r$ ثلاث حالات:<br/>
                      • <b>النظام شبه الدوري (Pseudo-périodique — $R_T$ ضعيفة):</b> تتناقص قمم $u_C(t)$ تدريجياً نحو $0$ بسبب <b>الخمود بمفعول جول</b>. المدة الفاصلة بين ذروتين متتاليتين موجبتين هي <b>شبه الدور $T$</b>؛ وعندما يكون الخمود ضعيفاً: <b>$T \\approx T_0 = 2\\pi\\sqrt{LC}$</b>.<br/>
                      • <b>النظام اللادوري (Apériodique — $R_T \\gt R_c$):</b> تزول التذبذبات تماماً وينعدم التوتر برتابة؛ وكلما كبرت $R_T$ تباطأ الرجوع نحو الصفر.<br/>
                      • <b>النظام الحرج (Régime critique — $R_T = R_c = 2\\sqrt{\\frac{L}{C}}$):</b> الحد الفاصل حيث يعود $u_C(t)$ إلى الصفر في أقصر وقت دون أي تذبذب.<br/>
                      • <b>حالة مثالية ($R_T = 0$):</b> نظام دوري خالص وسعه ثابت لا ينضب!
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📝 ب) المعادلة التفاضلية للدارة الحقيقية وضبط راسم التذبذب:</b>
                      • حسب قانون إضافية التوترات في اصطلاح مستقبل في الدارة المغلقة $(R, L, r, C)$:<br/>
                      $$u_R + u_L + u_C = 0 \\implies (R + r)i + L\\frac{di}{dt} + u_C = 0$$
                      ومع $R_T = R + r$ و$i = C\\frac{du_C}{dt}$ نحصل على المعادلة التفاضلية المخمدة من الدرجة الثانية:<br/>
                      $$L C \\frac{d^2 u_C}{dt^2} + R_T C \\frac{du_C}{dt} + u_C = 0 \\qquad \\Longleftrightarrow \\qquad \\frac{d^2 u_C}{dt^2} + \\frac{R_T}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$$
                      حيث الحد $\\frac{R_T}{L}\\frac{du_C}{dt}$ يمثل <b>حد الخمود (Terme d'amortissement)</b>؛ وتكتب أيضاً بدلالة $q(t)$: $\\frac{d^2 q}{dt^2} + \\frac{R_T}{L}\\frac{dq}{dt} + \\frac{1}{LC}q = 0$.<br/>
                      • <b>راسم التذبذب:</b> لمعاينة $u_C(t)$ و$u_R(t)$ آنياً، يُوصل الهيكل المشترك $M$ بالقطب المشترك بين المكثف والمقاومة مع الانتباه لتفعيل زر <b><code>INV</code></b> إذا عُكس اتجاه $i$، ومع العلم أن <b>كلاً من $u_C(t)$ و$i(t)$ دالتان متصلتان</b> ($u_C(0^+)=E,\\; i(0^+)=0$).
                    </div>
                  </div>

                  <!-- SVG Diagram: 2-Position RLC Setup & Damped/Critical/Aperiodic Regimes -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardRLCRegimesAndSetup">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 التركيب التجريبي بموضعَي الشحن والتفريغ ومنحنيات الأنظمة الثلاثة ($u_C(t)$ وتأثير $R_T$)</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\text{Pseudo}-periodique (T ~ T_{0}) \\;\\mid\\; \\text{Critique} (Rc) \\;\\mid\\; \\text{Aperiodique}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP8Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                          <marker id="arrP8Ax1T" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: 2-Position RLC Switch Circuit -->
                        <rect x="12" y="12" width="250" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="44.5" y="17.8" width="185.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Circuit} RLC (pos 1 \\to 2)"></div></foreignObject>

                        <!-- Left generator loop + switch K -->
                        <polyline points="42,190 42,64 78,64" fill="none" stroke="#64748b" stroke-width="1.8"/>
                        <circle cx="42" cy="128" r="14" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>
                        <line x1="42" y1="114" x2="42" y2="142" stroke="#34d399" stroke-width="1.8"/>
                        <foreignObject x="20" y="119.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="E"></div></foreignObject>

                        <!-- Two-way switch & node -->
                        <circle cx="78" cy="64" r="2.8" fill="#34d399"/>
                        <text x="78" y="54" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">1</text>
                        <circle cx="106" cy="54" r="2.8" fill="#fbbf24"/>
                        <foreignObject x="66" y="33.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="K"></div></foreignObject>
                        <circle cx="136" cy="64" r="2.8" fill="#22d3ee"/>
                        <text x="136" y="54" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">2</text>
                        <line x1="106" y1="54" x2="132" y2="63" stroke="#fbbf24" stroke-width="2"/>

                        <!-- Middle Capacitor C -->
                        <polyline points="106,54 106,112" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="92" y1="112" x2="120" y2="112" stroke="#22d3ee" stroke-width="2.4"/>
                        <line x1="92" y1="122" x2="120" y2="122" stroke="#22d3ee" stroke-width="2.4"/>
                        <polyline points="106,122 106,190 42,190" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                        <foreignObject x="32" y="108.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="C"></div></foreignObject>

                        <!-- Right branch R + Coil (L, r) -->
                        <polyline points="136,64 218,64 218,86" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                        <rect x="208" y="86" width="20" height="36" rx="2" fill="#0f172a" stroke="#fbbf24" stroke-width="1.6"/>
                        <foreignObject x="148" y="96.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="R"></div></foreignObject>
                        <line x1="218" y1="122" x2="218" y2="132" stroke="#94a3b8" stroke-width="1.8"/>
                        <path d="M 218 132 A 8 8 0 0 1 218 148 A 8 8 0 0 1 218 164 A 8 8 0 0 1 218 180" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
                        <text x="200" y="160" fill="#7dd3fc" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">(L,r)</text>
                        <polyline points="218,180 218,190 106,190" fill="none" stroke="#94a3b8" stroke-width="1.8"/>

                        <!-- Masse M bottom center -->
                        <circle cx="152" cy="190" r="3" fill="#cbd5e1"/>
                        <line x1="152" y1="190" x2="152" y2="206" stroke="#94a3b8" stroke-width="1.5"/>
                        <line x1="142" y1="206" x2="162" y2="206" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="146" y1="211" x2="158" y2="211" stroke="#94a3b8" stroke-width="1.4"/>
                        <text x="170" y="212" fill="#e2e8f0" font-size="8.5" font-weight="bold" font-family="monospace">Masse M</text>

                        <!-- Right Panel: Three Damping Regimes -->
                        <rect x="276" y="12" width="392" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <line x1="296" y1="126" x2="652" y2="126" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP8Ax1)"/>
                        <line x1="304" y1="206" x2="304" y2="28" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP8Ax1)"/>
                        <foreignObject x="602" y="128.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.64px;font-weight:700;" data-svg-math="t"></div></foreignObject>
                        <text x="298" y="36" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">uC</text>
                        <foreignObject x="248" y="46.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="E"></div></foreignObject>

                        <!-- Pseudo-periodic (cyan) -->
                        <polyline points="304.0,54.0 315.2,66.8 326.4,91.7 337.6,121.5 348.8,148.7 360.0,167.4 371.2,174.1 382.4,168.9 393.6,154.3 404.8,135.0 416.0,116.0 427.2,101.6 438.4,94.6 449.6,95.8 460.8,103.8 472.0,116.0 483.2,129.0 494.4,139.7 505.6,146.0 516.8,146.8 528.0,142.7 539.2,135.2 550.4,126.5 561.6,118.8 572.8,113.7 584.0,112.0 595.2,113.8 606.4,118.2 617.6,123.9 628.8,129.4 640.0,133.4" fill="none" stroke="#22d3ee" stroke-width="2.4"/>

                        <!-- Critical (amber) -->
                        <polyline points="304.0,54.0 315.2,60.6 326.4,73.2 337.6,86.0 348.8,97.0 360.0,105.5 371.2,111.8 382.4,116.4 393.6,119.5 404.8,121.7 416.0,123.2 427.2,124.1 438.4,124.8 449.6,125.2 460.8,125.5 472.0,125.7 483.2,125.8 494.4,125.9 505.6,125.9 516.8,125.9 528.0,126.0 539.2,126.0 550.4,126.0 561.6,126.0 572.8,126.0 584.0,126.0 595.2,126.0 606.4,126.0 617.6,126.0 628.8,126.0 640.0,126.0" fill="none" stroke="#fbbf24" stroke-width="2"/>

                        <!-- Aperiodic (rose dashed) -->
                        <polyline points="304.0,54.0 315.2,64.2 326.4,72.9 337.6,80.4 348.8,86.8 360.0,92.3 371.2,97.1 382.4,101.2 393.6,104.7 404.8,107.7 416.0,110.3 427.2,112.5 438.4,114.4 449.6,116.0 460.8,117.4 472.0,118.6 483.2,119.7 494.4,120.6 505.6,121.3 516.8,122.0 528.0,122.6 539.2,123.0 550.4,123.5 561.6,123.8 572.8,124.1 584.0,124.4 595.2,124.6 606.4,124.8 617.6,125.0 628.8,125.1 640.0,125.2" fill="none" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="5,3"/>

                        <!-- Pseudo-period T arrow between t=0 (x=304) and Peak1 (x=445) -->
                        <line x1="445" y1="95" x2="445" y2="42" stroke="#22d3ee" stroke-width="1" stroke-dasharray="3,3"/>
                        <line x1="304" y1="44" x2="443" y2="44" stroke="#22d3ee" stroke-width="1.5" marker-end="url(#arrP8Ax1T)"/>
                        <text x="374" y="38" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">T ~ T0</text>

                        <!-- Legend box bottom right (completely clear space y=172..222) -->
                        <foreignObject x="530" y="171.1" width="148.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Pseudo}-periodique (Rt \\text{faible})"></div></foreignObject>
                        <foreignObject x="530" y="187.1" width="130.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Critique} (Rt = Rc)"></div></foreignObject>
                        <foreignObject x="530" y="203.1" width="147.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Aperiodique} (Rt \\gt Rc)"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في الدارة $RLC$ الحرة وأنظمتها (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">احذر إهمال $r$ وقياس شبه الدور!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. نسيان المقاومة الداخلية $r$ للوشيعة في $R_T = R + r$:</b>
                      حتى لو كانت الدارة تضم فقط مكثفاً ووشيعة (دون موصل أومي إضافي $R = 0$) وظهر خمود مبياني ($R_T \\neq 0$)، فالمسؤول هو <b>المقاومة الداخلية $r$</b> للوشيعة! لا تكتب أبداً $R$ وحدها بل <b>$R_T = R + r$</b>.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. قراءة نصف شبه الدور $\\frac{T}{2}$ على أنه شبه الدور $T$:</b>
                      شبه الدور $T$ هو المدة بين <b>قمتين موجبتين متتاليتين</b> (أو ثلاث مرّات متتالية بالصفر!) وليس المسافة بين قمة وقيع سالب (الذي يساوي $\\frac{T}{2}$)! لتدقيق القياس نقيس $k\\cdot T$ على عدة ذبذبات ثم نقسم على $k$.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ اتصال $u_C$ و$i$ معاً لحظة إغلاق دارة $RLC$:</b>
                      عند تحويل القاطع إلى الموضع $2$ في $t = 0$: يفرض المكثف اتصال $u_C$ ($u_C(0^+)=E$) <b>وتفرض الوشيعة في نفس الوقت اتصال $i$ ($i(0^+)=i(0^-)=0$)</b>! إذن يبدأ $u_C$ من القمة بمماس أفقي ($\\frac{du_C}{dt}|_0 = \\frac{i(0^+)}{C} = 0$).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. الخلط بين التردد الحرج والتعديل بـ $R, L, C$ أو خارج المقرر:</b>
                      رفع $R_T$ يسرّع التلاشي نحو اللادوري؛ أما رفع $L$ أو $C$ فيُطيل $T \\approx 2\\pi\\sqrt{LC}$. تذكّر أن دراسة <b>التذبذبات القسرية</b> خارج مقرر <code>2BAC PC</code>.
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): المعادلة التفاضلية لـ $RLC$، استنتاج $L$ من شبه الدور $T$، والانتقال للادوري</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ننجز دارة تفريغ تضم مكثفاً $C = 25.0\\;\\mu\\text{F}$ مشحوناً تحت $E = 10.0\\text{ V}$، وشيعة $(L, r = 10.0\\;\\Omega)$، وموصلاً أومياً مقاومته $R = 30.0\\;\\Omega$. يُظهر نظام المسك المعلوماتي تذبذبات يتناقص وسعها وشبه دورها $T = 2\\pi\\text{ ms} \\approx 6.28\\text{ ms}$.<br/>
                      <b>1.</b> أثبت المعادلة التفاضلية التي يحققها التوتر $u_C(t)$ وحدّد اسم النظام الملاحَظ. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> باعتبار الخمود ضعيفاً ($T \\approx T_0$)، احسب معامل التحريض الذاتي $L$ بالميلي هنري ($\\text{mH}$). <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> نعطي المقاومة الحرجة $R_c = 2\\sqrt{\\frac{L}{C}}$. نرفع مقاومة الموصل الأومي إلى $R' = 150\\;\\Omega$: كيف يصبح شكل المنحنى؟ علّل حسابياً! <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة التفاضلية والنظام (0.75 ن):</b><br/>
                      • إضافية التوترات (اصطلاح مستقبل): $u_R + u_L + u_C = 0 \\implies (R + r)i + L\\frac{di}{dt} + u_C = 0$.<br/>
                      • مع $R_T = R + r$ و$i = C\\frac{du_C}{dt}$: <b>$\\frac{d^2 u_C}{dt^2} + \\frac{R_T}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$</b>.<br/>
                      • بسبب تناقص الوسع دورياً فهذا <b>نظام شبه دوري</b>.</p>
                      <p><b>2. تحديد معامل التحريض $L$ (0.75 ن):</b><br/>
                      $T \\approx T_0 = 2\\pi\\sqrt{LC} \\implies L = \\frac{T^2}{4\\pi^2 C} = \\frac{(2\\pi\\times 10^{-3})^2}{4\\pi^2 \\times 25.0\\times 10^{-6}} = \\frac{10^{-6}}{25.0\\times 10^{-6}} = 0.040\\text{ H} =$ <b>$40.0\\text{ mH}$</b>.</p>
                      <p><b>3. مقارنة $R'_T$ مع المقاومة الحرجة $R_c$ (0.50 ن):</b><br/>
                      • $R_c = 2\\sqrt{\\frac{0.040}{25.0\\times 10^{-6}}} = 2\\sqrt{1600} = 80.0\\;\\Omega$.<br/>
                      • المقاومة الكلية الجديدة هي $R'_T = R' + r = 150 + 10.0 = 160\\;\\Omega \\gt R_c \\implies$ <b>يزول التذبذب ويصبح النظام لا دورياً</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): معاينة $u_C$ و$i(t)$ براسم التذبذب والمشتقات عند $t=0^+$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نضع المكثف $C$ بين $A$ والهيكل المشترك $M$، والمقاومة $R$ بين $M$ و$B$ (والوشيعة المثالية $L$ بين $B$ و$A$)، مع اختيار منحى التيار $i$ داخلاً إلى اللبوس $A$ ($M \\to R \\to B \\to L \\to A$). عند إغلاق الدارة في $t=0$ ($u_C(0)=u_{AM}(0)=E=12.0\\text{ V}$ و$i(0)=0$) نقيس في المدخل $Y_1$ ($A$) التوتر $u_{AM}$ وفي المدخل $Y_2$ ($B$) التوتر $u_{BM}$.<br/>
                      <b>1.</b> أي مدخل يعرض $u_C(t)$، وأيهما يحتاج لزر <b><code>INV</code></b> لعرض التوتر الموجب المتناسب مع التيار $R\\,i(t)$؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> أوجد قيم المشتقتين $\\left.\\frac{du_C}{dt}\\right|_{t=0^+}$ و$\\left.\\frac{di}{dt}\\right|_{t=0^+}$ (علماً أن $L = 0.20\\text{ H}$)! <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. التوصيل والزر <code>INV</code> (0.75 ن):</b><br/>
                      • يدخل التيار $i$ إلى اللبوس $A$ (اصطلاح مستقبل لـ $C$)، إذن $u_C = u_{AM} = u_{Y_1}$ (يعرض $Y_1$ التوتر $u_C(t)$ مباشرة دون <code>INV</code>).<br/>
                      • بالنسبة للموصل الأومي $R$، يدخل $i$ من الهيكل $M$ نحو $B$، لذا التوتر في اصطلاح مستقبل هو $u_R = u_{MB} = -u_{BM} = -u_{Y_2}$؛ ومنه <b>يجب تفعيل زر <code>INV</code> على المدخل $Y_2$</b> لمعاينة $+R\\,i(t)$.</p>
                      <p><b>2. قيمتا المشتقتين عند $t=0^+$ (0.75 ن):</b><br/>
                      • باتصال $i(t)$: $i(0^+) = 0$؛ وبما أن $i = +C\\frac{du_C}{dt}$ في اصطلاح مستقبل فإن <b>$\\left.\\frac{du_C}{dt}\\right|_{0^+} = \\frac{i(0^+)}{C} = 0$</b> (مماس أفقي لـ $u_C$).<br/>
                      • ومن قانون إضافية التوترات في اصطلاح مستقبل: $u_R(0^+) + u_L(0^+) + u_C(0^+) = 0$، مع $u_R(0^+)=R\\,i(0^+)=0$ و$u_C(0^+)=E$ نجد $u_L(0^+) = L\\left.\\frac{di}{dt}\\right|_{0^+} = -E \\implies$ <b>$\\left.\\frac{di}{dt}\\right|_{0^+} = -\\frac{12.0}{0.20} = -60.0\\text{ A}\\cdot\\text{s}^{-1}$</b> (يتناقص $i$ سالباً فور الإغلاق لأن المكثف يتفرغ).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">شرط $R$ للنظام شبه الدوري وأثر تجميع المكثفات!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    تتكون دارة $RLC$ متوالية من مكثف $C = 10.0\\;\\mu\\text{F}$ ووشيعة $(L = 0.25\\text{ H},\\; r = 12.0\\;\\Omega)$ وموصل أومي مقاومته $R$ قابلة للضبط. إذا علمت أن المقاومة الحرجة الكلية هي $R_c = 2\\sqrt{\\frac{L}{C}}$، فما قيمة $R$ الحدية القصوى للحفاظ على نظام شبه دوري؟ وكيف يتغير شبه الدور $T$ إذا ركّبنا مكثفاً ثانياً مماثلاً ($C' = C$) <b>على التوازي</b> مع المكثف الأول؟
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• المقاومة الكلية الحرجة: $R_c = 2\\sqrt{\\frac{0.25}{10.0\\times 10^{-6}}} = 2\\sqrt{25\\,000} \\approx 316.2\\;\\Omega$.<br/>
                      • شرط النظام شبه الدوري هو $R_T = R + r \\lt R_c \\implies R \\lt 316.2 - 12.0 =$ <b>$304.2\\;\\Omega$</b> (أي $0 \\le R \\lt 304.2\\;\\Omega$).<br/>
                      • عند ربط مكثف مماثل على <b>التوازي</b>: $C_{\\text{éq}} = C + C = 2C \\implies T' \\approx 2\\pi\\sqrt{L(2C)} = \\sqrt{2}\\,T$ (يزداد شبه الدور بمعامل $\\sqrt{2} \\approx 1.414$).</p>
                    </div>
                  </details>
                </div>
              </div>

`);
