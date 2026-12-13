window.EulerAcademy.registerAxis('phys-06', 'p06-ax2', `

              <div class="space-y-6">
                <!-- 1. RC Circuit Response to Ascending & Descending Voltage Steps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. استجابة ثنائي القطب $RC$ لرتبة توتر صاعدة (الشحن) ونازلة (التفريغ) وثابتة الزمن $\\tau$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">📈 أ) رتبة توتر صاعدة (شحن المكثف، $u_C(0) = 0$):</b>
                      • حسب قانون إضافية التوترات في اصطلاح مستقبل: $u_R + u_C = E$، ومع $u_R = R i = RC\\frac{du_C}{dt}$ نحصل على <b>المعادلة التفاضلية</b>:<br/>
                      $$u_C + RC\\frac{du_C}{dt} = E$$
                      وبدلالة الشحنة: $R\\frac{dq}{dt} + \\frac{q}{C} = E$.<br/>
                      • بتعويض الحل $u_C(t) = A e^{-mt} + B$ نجد $m = \\frac{1}{RC} = \\frac{1}{\\tau}$ و$B = E$، ومن الشرط البدئي $u_C(0)=0 \\implies A = -E$:<br/>
                      $$u_C(t) = E\\left(1 - e^{-t/\\tau}\\right), \\qquad q(t) = CE\\left(1 - e^{-t/\\tau}\\right)$$
                      $$i(t) = C\\frac{du_C}{dt} = \\frac{E}{R} e^{-t/\\tau} = I_0 e^{-t/\\tau}, \\qquad u_R(t) = E e^{-t/\\tau}$$
                      • <b>اتصال $u_C$ وعدم اتصال $i$:</b> $u_C(t)$ دالة متصلة ($u_C(0^+)=u_C(0^-)=0$)، بينما يقفز التيار فجأة عند $t=0$ من $0$ إلى $I_0 = \\frac{E}{R}$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📉 ب) رتبة توتر نازلة (تفريغ المكثف، $u_C(0) = E$) وثابتة الزمن $\\tau$:</b>
                      • بتحويل القاطع إلى الموضع $2$ (تفريغ عبر $R$): $u_R + u_C = 0 \\implies$ <b>$u_C + RC\\frac{du_C}{dt} = 0$</b>.<br/>
                      • الحلول الزمنية للتفريغ ($u_C(0) = E$):<br/>
                      $$u_C(t) = E\\,e^{-t/\\tau}, \\qquad i(t) = -\\frac{E}{R}\\,e^{-t/\\tau} \\lt 0, \\qquad u_R(t) = -E\\,e^{-t/\\tau}$$
                      • <b>معادلة الأبعاد لـ $\\tau = RC$:</b><br/>
                      $[R] = \\frac{[U]}{[I]}$ و$[C] = \\frac{[I][T]}{[U]} \\implies$ <b>$[\\tau] = [R][C] = [T]$</b> (وحدتها الثانية $\\text{s}$).<br/>
                      • <b>التحديد المبياني والنظامين:</b><br/>
                      – المماس عند $t=0$ يقطع المقارب الأفقي ($u_C=E$ شحناً، $u_C=0$ تفريغاً) في $t = \\tau$.<br/>
                      – قيمة الدالة عند $\\tau$: <b>$0.63 E$</b> عند الشحن و<b>$0.37 E$</b> عند التفريغ.<br/>
                      – <b>مدة الشحن والأنظمة:</b> انتقالي لـ $t \\lt 5\\tau$، ودائم لـ <b>$t \\ge 5\\tau$</b> ($\\Delta t_{\\text{charge}} \\approx 5\\tau$).
                    </div>
                  </div>

                  <!-- SVG Diagram: RC Charge/Discharge Curves, Tangents, 0.63E/0.37E, 5tau & Oscilloscope Setup -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardRCStepChargeDischarge">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 استجابة الشحن والتفريغ في دارة $RC$ (تحديد $\\tau$ و$5\\tau$) والتركيب التجريبي لراسم التذبذب</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\tau = RC \\;\\mid\\; 0.63E / 0.37E \\;\\mid\\; \\text{Regime permanent} t \\ge 5tau$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP6Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: uC(t) Charge & Discharge Curves -->
                        <rect x="12" y="12" width="328" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <line x1="48" y1="200" x2="324" y2="200" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP6Ax2)"/>
                        <line x1="56" y1="212" x2="56" y2="24" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP6Ax2)"/>
                        <foreignObject x="274" y="203.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:9.12px;font-weight:700;" data-svg-math="t"></div></foreignObject>
                        <text x="48" y="30" fill="#cbd5e1" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="end">uC</text>

                        <!-- Asymptote E, 0.63E, 0.37E -->
                        <line x1="56" y1="54" x2="310" y2="54" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
                        <foreignObject x="-2" y="45.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="E"></div></foreignObject>

                        <line x1="56" y1="108" x2="114" y2="108" stroke="#22d3ee" stroke-width="1" stroke-dasharray="3,3"/>
                        <text x="48" y="112" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">0.63E</text>

                        <line x1="56" y1="146" x2="114" y2="146" stroke="#f43f5e" stroke-width="1" stroke-dasharray="3,3"/>
                        <text x="48" y="150" fill="#fda4af" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">0.37E</text>

                        <!-- Tangents at t=0 and guides at tau & 5tau -->
                        <line x1="56" y1="200" x2="114" y2="54" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4,3"/>
                        <line x1="56" y1="54" x2="114" y2="200" stroke="#c084fc" stroke-width="1.4" stroke-dasharray="4,3"/>
                        <line x1="114" y1="54" x2="114" y2="200" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <line x1="292" y1="54" x2="292" y2="200" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <foreignObject x="74" y="203.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\tau"></div></foreignObject>
                        <foreignObject x="252" y="203.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="5.\\tau"></div></foreignObject>

                        <!-- Charge Curve -->
                        <path d="M 56 200 C 78 142, 96 122, 114 108 C 154 78, 210 58, 292 55 L 310 54" fill="none" stroke="#22d3ee" stroke-width="2.6"/>
                        <circle cx="114" cy="108" r="4" fill="#22d3ee"/>
                        <foreignObject x="166" y="31.8" width="162.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Charge}: E(1-e^-t/\\tau )"></div></foreignObject>

                        <!-- Discharge Curve -->
                        <path d="M 56 54 C 78 112, 96 132, 114 146 C 154 176, 210 196, 292 199 L 310 200" fill="none" stroke="#f43f5e" stroke-width="2.4"/>
                        <circle cx="114" cy="146" r="4" fill="#f43f5e"/>
                        <foreignObject x="166" y="163.8" width="155.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Decharge}: E.e^-t/\\tau"></div></foreignObject>

                        <!-- Right Panel: Circuit & Oscilloscope Setup -->
                        <rect x="354" y="12" width="314" height="220" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <text x="511" y="34" fill="#fde68a" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">Montage RC &amp; Oscilloscope</text>
                        <line x1="368" y1="46" x2="654" y2="46" stroke="#334155" stroke-width="1"/>

                        <!-- Circuit loop -->
                        <rect x="394" y="76" width="214" height="96" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                        <!-- Generator G(E) -->
                        <circle cx="394" cy="124" r="14" fill="#050811" stroke="#22d3ee" stroke-width="1.8"/>
                        <foreignObject x="354" y="115.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="E"></div></foreignObject>
                        <!-- Switch K -->
                        <rect x="424" y="68" width="26" height="16" fill="#050811"/>
                        <line x1="424" y1="76" x2="446" y2="66" stroke="#fbbf24" stroke-width="2"/>
                        <foreignObject x="396" y="50.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="K"></div></foreignObject>
                        <!-- Resistor R -->
                        <rect x="478" y="68" width="44" height="16" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>
                        <foreignObject x="460" y="49.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="R"></div></foreignObject>
                        <!-- Capacitor C -->
                        <rect x="600" y="116" width="16" height="16" fill="#050811"/>
                        <line x1="598" y1="116" x2="618" y2="116" stroke="#cbd5e1" stroke-width="2.4"/>
                        <line x1="598" y1="126" x2="618" y2="126" stroke="#cbd5e1" stroke-width="2.4"/>
                        <foreignObject x="628" y="113.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="C"></div></foreignObject>

                        <!-- Channel Y1 & Masse -->
                        <circle cx="570" cy="76" r="4" fill="#22d3ee"/>
                        <foreignObject x="530" y="50.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="Y1(u_C)"></div></foreignObject>
                        <circle cx="608" cy="172" r="4" fill="#f43f5e"/>
                        <foreignObject x="562.5" y="180.4" width="91.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="\\text{Masse} (0V)"></div></foreignObject>

                        <!-- Summary line -->
                        <line x1="368" y1="202" x2="654" y2="202" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="354" y="207.8" width="314.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="t \\lt 5tau: \\text{Transitoire} \\;\\mid\\; t \\ge 5tau: \\text{Permanent}"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ الشرط البدئي غير المنعدم وراسم التذبذب والموصلين</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «حفظ $u_C(t) = E(1 - e^{-t/\\tau})$ حين يكون المكثف مشحوناً بدئياً ($u_C(0) = U_0 \\neq 0$)!»</b>
                      إذا كانت $u_C(0) = U_0 \\neq 0$ (مثلاً $2.0\\text{ V}$)، فإن ثابتة الحل العام $u_C(t) = A e^{-t/\\tau} + E$ تصبح <b>$A = U_0 - E$</b> وليس $-E$، فالحل هو $u_C(t) = E + (U_0 - E)e^{-t/\\tau}$ و$u_C(\\tau) \\neq 0.63E$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «تجاهل إشارة المقاومة الكلية أو نسيان مقاومة إضافية $R_0$!»</b>
                      في معادلة التفريغ أو الشحن قد تتضمن الدارة موصلين أوميين على التوالي ($R$ و $R_0$) أو مقاومة داخلية $r$ للمولد؛ عندئذ تصبح ثابتة الزمن <b>$\\tau = (R + r)C$</b> وتيار البدء $I_0 = \\frac{E}{R + r}$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «قراءة $u_R(t)$ مباشرة عند وضع الهيكل بين $C$ و $R$ دون زر INV!»</b>
                      إذا رُبطت <b>Masse</b> بين $C$ و$R$، يعطي $Y_1$ التوتر $+u_C(t)$ بينما يعطي $Y_2$ التوتر <b>$-u_R(t)$</b>؛ لذلك يجب تفعيل الزر <code>INV</code> على المدخل $Y_2$ لمعاينة $+u_R(t)$ الموافق للتيار $i(t)$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «ربط التغير في وسع المولد $E$ بقيمة ثابتة الزمن $\\tau$!»</b>
                      ثابتة الزمن $\\tau = RC$ <b>لا تتعلق إطلاقاً بـ $E$</b>؛ تغيير $E$ يرفع السقف النهائي وشدة التيار البدئية $I_0 = E/R$، أما سرعة الوصول إلى النظام الدائم ($5\\tau$) فتتغير <b>فقط بتغيير $R$ أو $C$</b>!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): المعادلة التفاضلية للشحن، معادلة الأبعاد، وتحديد $(E, \\tau, C, i(\\tau))$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ننجز شحن مكثف غير مشحون سعته $C$ مركب على التوالي مع موصل أومي $R = 500\\;\\Omega$ ومولد مؤمثل للتوتر $E$. يقطع المماس لمنحنى $u_C(t)$ عند $t = 0$ المقارب الأفقي $u_C = 6.0\\text{ V}$ في النقطة ذات الأفصول $t = 25\\text{ ms}$.<br/>
                      <b>1.</b> أثبت المعادلة التفاضلية لـ $u_C(t)$ ثم أوجد الثوابت $A, B, m$ للحل $u_C(t) = A e^{-mt} + B$ مع التحقق من بُعد $\\tau = RC$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> استنتج قيم $E$ و$\\tau$ والسعة $C$ ومدة الشحن الكلي $5\\tau$، ثم احسب شدة التيار البدئي $I_0$ وشدته عند $t = \\tau$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة التفاضلية والثوابت ومعادلة الأبعاد (1.00 ن):</b><br/>
                      • قانون إضافية التوترات: $u_R + u_C = E \\implies$ <b>$RC\\frac{du_C}{dt} + u_C = E$</b>.<br/>
                      • بتعويض $u_C(t) = A e^{-mt} + B$ ومشتقته $-Am e^{-mt}$ نجد: $A(1 - mRC)e^{-mt} + B = E$.<br/>
                      لكي تتحقق المعادلة لكل $t$: $1 - mRC = 0 \\implies m = \\frac{1}{RC} = \\frac{1}{\\tau}$ و$B = E$؛ ولأن $u_C(0) = 0$ فإن $A + E = 0 \\implies A = -E$.<br/>
                      • البُعد الفيزيائي: $[\\tau] = [R][C] = \\frac{[U]}{[I]} \\cdot \\frac{[I][T]}{[U]} = [T]$ (متجانس مع الزمن بالثانية $\\text{s}$).</p>
                      <p><b>2. الاستنتاجات المبيانية والحسابات (1.00 ن):</b><br/>
                      • المقارب الأفقي يعطي <b>$E = 6.0\\text{ V}$</b>، وتقاطع مماس $t=0$ معه يعطي <b>$\\tau = 25\\text{ ms} = 2.5 \\times 10^{-2}\\text{ s}$</b>.<br/>
                      • السعة: $C = \\frac{\\tau}{R} = \\frac{2.5 \\times 10^{-2}}{500} = 5.0 \\times 10^{-5}\\text{ F} = 50\\;\\mu\\text{F}$؛ ومدة الشحن: $5\\tau = 125\\text{ ms}$.<br/>
                      • التيار البدئي: $I_0 = \\frac{E}{R} = \\frac{6.0}{500} = 12.0\\text{ mA}$؛ وعند $t = \\tau$: $i(\\tau) = I_0 e^{-1} \\approx 4.41\\text{ mA}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: تفريغ مكثف عبر التمثيل الخطي $\\ln u_C(t) = f(t)$ (تقاطع مع اللوغاريتم!)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نفرّغ مكثفاً مشحوناً بدئياً تحت $E = 10.0\\text{ V}$ عبر موصل أومي $R = 400\\;\\Omega$. يعطي تتبع القيمة اللوغاريتمية $\\ln u_C(t)$ مستقيماً معادلته: $\\ln u_C(t) = -125\\,t + 2.3026$ (حيث $t$ بالثانية).<br/>
                      <b>1.</b> أثبت انطلاقاً من حل معادلة التفريغ تعبير $\\ln u_C(t)$ بدلالة $t, E, \\tau$، ثم استنتج $\\tau$ وسعة المكثف $C$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> حدّد اللحظة $t_1$ التي ينخفض فيها التوتر إلى $u_C(t_1) = 1.0\\text{ V}$ ($10\\%$ من قيمته البدئية). <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. استغلال المستقيم الخطي لـ $\\ln u_C$ (0.75 ن):</b><br/>
                      • أثناء التفريغ: $u_C(t) = E e^{-t/\\tau} \\implies \\ln u_C(t) = \\ln E - \\frac{1}{\\tau} t$.<br/>
                      • بالمطابقة مع $\\ln u_C(t) = -125\\,t + 2.3026$: $-\\frac{1}{\\tau} = -125\\text{ s}^{-1} \\implies$ <b>$\\tau = \\frac{1}{125} = 8.00 \\times 10^{-3}\\text{ s} = 8.00\\text{ ms}$</b>.<br/>
                      • ومنه سعة المكثف: $C = \\frac{\\tau}{R} = \\frac{8.00 \\times 10^{-3}}{400} = 2.00 \\times 10^{-5}\\text{ F} = 20.0\\;\\mu\\text{F}$.</p>
                      <p><b>2. اللحظة $t_1$ لبلوغ $u_C = 1.0\\text{ V}$ (0.75 ن):</b><br/>
                      $e^{-t_1/\\tau} = \\frac{1.0}{10.0} = 0.1 \\implies -\\frac{t_1}{\\tau} = \\ln(0.1) = -\\ln 10 \\implies$ <b>$t_1 = \\tau \\ln 10 = 8.00 \\times 2.3026 \\approx 18.4\\text{ ms}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">فخ الشرط البدئي غير المنعدم: $u_C(0) = 2.0\\text{ V} \\neq 0$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    مكثف مشحون مسبقاً بتوتر بدئي $u_C(0) = 2.0\\text{ V}$ يوضع على التوالي عند $t=0$ مع مقاومة $R$ ومولد $E = 10.0\\text{ V}$ حيث $\\tau = RC = 4.0\\text{ ms}$. حدّد تعبير $u_C(t)$ ثم احسب قيمته عند اللحظة $t = 4.0\\text{ ms}$! (حذارِ من فخ $0.63E$!).
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• الحل العام للمعادلة $RC\\frac{du_C}{dt} + u_C = E$ هو $u_C(t) = A e^{-t/\\tau} + E$.<br/>
                      • باستعمال الشرط البدئي $u_C(0) = 2.0\\text{ V}$: $A + 10.0 = 2.0 \\implies A = -8.0\\text{ V}$.<br/>
                      • إذن التعبير الدقيق هو: <b>$u_C(t) = 10.0 - 8.0\\,e^{-t/\\tau}$</b>.<br/>
                      • عند $t = 4.0\\text{ ms} = \\tau$: $u_C(\\tau) = 10.0 - 8.0\\,e^{-1} \\approx 10.0 - 2.94 = 7.06\\text{ V}$ (وليس $6.32\\text{ V}$!).</p>
                    </div>
                  </details>
                </div>
              </div>

`);
