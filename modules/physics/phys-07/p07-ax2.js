window.EulerAcademy.registerAxis('phys-07', 'p07-ax2', `

              <div class="space-y-6">
                <!-- 1. Differential Equations & Solutions for RL Growth and Decay -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. استجابة ثنائي القطب $RL$ لرتبة توتر صاعدة (إقامة التيار) ونازلة (انقطاع التيار)</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 37-39</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">📈 أ) رتبة توتر صاعدة (إقامة التيار، $i(0) = 0$):</b>
                      • نغلق القاطع $K$ عند $t=0$ على التوالي مع مولد مؤمثل $E$ وموصل أومي $R$ ووشيعة $(L, r)$. بوضع المقاومة الكلية $R_T = R + r$، يعطي قانون إضافية التوترات:<br/>
                      $$u_R + u_L = E \\implies R\\,i + r\\,i + L\\frac{di}{dt} = E \\implies \\frac{L}{R_T}\\frac{di}{dt} + i = \\frac{E}{R_T}$$
                      • بتعويض الحل $i(t) = A e^{-mt} + B$ نجد $m = \\frac{R_T}{L} = \\frac{1}{\\tau}$ و$B = \\frac{E}{R_T} = I_0$، وبما أن <b>$i(t)$ متصلة عند $t=0$</b> ($i(0^+)=i(0^-)=0$) فإن $A = -I_0$:<br/>
                      $$i(t) = I_0\\left(1 - e^{-t/\\tau}\\right), \\qquad I_0 = \\frac{E}{R + r}, \\quad \\tau = \\frac{L}{R + r}$$
                      • <b>تعبير التوترين $u_R(t)$ و$u_L(t)$:</b><br/>
                      $$u_R(t) = R\\,I_0\\left(1 - e^{-t/\\tau}\\right), \\qquad u_L(t) = E - u_R(t) = r\\,I_0 + R\\,I_0\\,e^{-t/\\tau}$$
                      • عند $t=0^+$: $u_R(0^+)=0$ و$u_L(0^+)=E$؛ وفي النظام الدائم ($t \\ge 5\\tau$): $u_{L,\\infty} = r\\,I_0$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📉 ب) رتبة توتر نازلة (انقطاع التيار عبر صمام ثنائي حر، $i(0) = I_0$):</b>
                      • عند فتح القاطع، يضمن <b>الصمام الثنائي الحر (Diode de roue libre $D$)</b> المركب في المنحى المعاكس للمولد استمرار مرور التيار في الحلقة $(R, L, r, D)$ لتفادي الشرارة والتوتر المفرط.<br/>
                      • مع صمام مثالي ($u_D = 0$): $u_R + u_L = 0 \\implies$ <b>$\\frac{L}{R_T}\\frac{di}{dt} + i = 0$</b>.<br/>
                      • بالشرط البدئي $i(0^+) = i(0^-) = I_0$ نحصل على حلول الانقطاع:<br/>
                      $$i(t) = I_0\\,e^{-t/\\tau}, \\qquad u_R(t) = R\\,I_0\\,e^{-t/\\tau}, \\qquad u_L(t) = -R\\,I_0\\,e^{-t/\\tau} \\lt 0$$
                      • <b>معادلة الأبعاد لـ $\\tau = \\frac{L}{R_T}$:</b><br/>
                      $[L] = \\frac{[U][T]}{[I]}$ و$[R_T] = \\frac{[U]}{[I]} \\implies$ <b>$[\\tau] = \\frac{[L]}{[R_T]} = [T]$</b> (وحدتها الثانية $\\text{s}$).<br/>
                      • <b>تأثير البارامترات:</b> $\\tau$ لا تتعلق بـ $E$؛ زيادة $L$ تكبّر $\\tau$ دون تغيير $I_0$، بينما زيادة $(R+r)$ تُصغّر معاً $\\tau$ و$I_0$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Growth & Decay i(t) Curves + Tau + Em & Freewheel Diode -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardRLGrowthDecayAndDiode">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 منحنيي إقامة وانقطاع التيار $i(t)$ في ثنائي القطب $RL$ (تحديد $\\tau$ و$5\\tau$) ودور الصمام الحر</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\tau = L/(R+r) \\;\\mid\\; Em = 1/2.L.i^{2} \\;\\mid\\; \\text{Regime perm} t \\ge 5tau$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP7Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Current Growth i(t) = I0(1 - e^-t/tau) -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="34.5" y="15.8" width="275.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Etablissement}: i(t) = I_{0}(1 - e^-t/\\tau )"></div></foreignObject>

                        <line x1="46" y1="185" x2="314" y2="185" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP7Ax2)"/>
                        <line x1="52" y1="196" x2="52" y2="34" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP7Ax2)"/>
                        <foreignObject x="266" y="186.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.64px;font-weight:700;" data-svg-math="t"></div></foreignObject>
                        <foreignObject x="-2" y="30.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="i"></div></foreignObject>

                        <!-- Asymptote I0, 0.63I0, tangent, tau & 5tau -->
                        <line x1="52" y1="55" x2="294" y2="55" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
                        <text x="47" y="59" fill="#e2e8f0" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">I0</text>

                        <line x1="52" y1="102.8" x2="97" y2="102.8" stroke="#22d3ee" stroke-width="1" stroke-dasharray="3,3"/>
                        <text x="47" y="106" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">0.63I0</text>

                        <line x1="52" y1="185" x2="97" y2="55" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4,3"/>
                        <line x1="97" y1="55" x2="97" y2="185" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <line x1="277" y1="55" x2="277" y2="185" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <foreignObject x="57" y="187.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="\\tau"></div></foreignObject>
                        <text x="277" y="199" fill="#6ee7b7" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">5tau</text>

                        <polyline points="52.0,185.0 56.5,172.6 61.0,161.4 65.5,151.3 70.0,142.1 74.5,133.8 79.0,126.3 83.5,119.6 88.0,113.4 92.5,107.9 97.0,102.8 101.5,98.3 106.0,94.2 110.5,90.4 115.0,87.1 119.5,84.0 124.0,81.2 128.5,78.7 133.0,76.5 137.5,74.4 142.0,72.6 146.5,70.9 151.0,69.4 155.5,68.0 160.0,66.8 164.5,65.7 169.0,64.7 173.5,63.7 178.0,62.9 182.5,62.2 187.0,61.5 191.5,60.9 196.0,60.3 200.5,59.8 205.0,59.3 209.5,58.9 214.0,58.6 218.5,58.2 223.0,57.9 227.5,57.6 232.0,57.4 236.5,57.2 241.0,56.9 245.5,56.8 250.0,56.6 254.5,56.4 259.0,56.3 263.5,56.2 268.0,56.1 272.5,56.0 277.0,55.9 281.5,55.8 286.0,55.7" fill="none" stroke="#22d3ee" stroke-width="2.6"/>
                        <circle cx="97.0" cy="102.8" r="3.8" fill="#22d3ee"/>

                        <!-- Zone labels inside bottom empty space -->
                        <foreignObject x="69" y="127.1" width="198.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:8.16px;" data-svg-math="\\text{Regime transitoire} (t \\lt 5tau)"></div></foreignObject>
                        <foreignObject x="151.5" y="207.1" width="157.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Perm}: i = I_{0} = E/(R+r)"></div></foreignObject>

                        <!-- Right Panel: Current Decay i(t) = I0.e^-t/tau + Freewheel Diode Note -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="373.5" y="15.8" width="269.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Rupture} (\\text{Diode} D): i(t) = I_{0}.e^-t/\\tau"></div></foreignObject>

                        <line x1="386" y1="185" x2="654" y2="185" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP7Ax2)"/>
                        <line x1="392" y1="196" x2="392" y2="34" stroke="#475569" stroke-width="1.5" marker-end="url(#arrP7Ax2)"/>
                        <foreignObject x="606" y="186.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.64px;font-weight:700;" data-svg-math="t"></div></foreignObject>
                        <foreignObject x="338" y="30.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="i"></div></foreignObject>

                        <text x="387" y="59" fill="#e2e8f0" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">I0</text>
                        <line x1="392" y1="137.2" x2="437" y2="137.2" stroke="#f43f5e" stroke-width="1" stroke-dasharray="3,3"/>
                        <text x="387" y="140" fill="#fda4af" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">0.37I0</text>

                        <line x1="392" y1="55" x2="437" y2="185" stroke="#c084fc" stroke-width="1.4" stroke-dasharray="4,3"/>
                        <line x1="437" y1="137.2" x2="437" y2="185" stroke="#c084fc" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <line x1="617" y1="176" x2="617" y2="185" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <foreignObject x="397" y="187.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:8.64px;font-weight:700;" data-svg-math="\\tau"></div></foreignObject>
                        <text x="617" y="199" fill="#6ee7b7" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">5tau</text>

                        <polyline points="392.0,55.0 396.5,67.4 401.0,78.6 405.5,88.7 410.0,97.9 414.5,106.2 419.0,113.7 423.5,120.4 428.0,126.6 432.5,132.1 437.0,137.2 441.5,141.7 446.0,145.8 450.5,149.6 455.0,152.9 459.5,156.0 464.0,158.8 468.5,161.3 473.0,163.5 477.5,165.6 482.0,167.4 486.5,169.1 491.0,170.6 495.5,172.0 500.0,173.2 504.5,174.3 509.0,175.3 513.5,176.3 518.0,177.1 522.5,177.8 527.0,178.5 531.5,179.1 536.0,179.7 540.5,180.2 545.0,180.7 549.5,181.1 554.0,181.4 558.5,181.8 563.0,182.1 567.5,182.4 572.0,182.6 576.5,182.8 581.0,183.1 585.5,183.2 590.0,183.4 594.5,183.6 599.0,183.7 603.5,183.8 608.0,183.9 612.5,184.0 617.0,184.1 621.5,184.2 626.0,184.3" fill="none" stroke="#f43f5e" stroke-width="2.6"/>
                        <circle cx="437.0" cy="137.2" r="3.8" fill="#f43f5e"/>

                        <!-- Energy & Diode info card in clean upper-right quadrant -->
                        <rect x="468" y="54" width="184" height="68" rx="8" fill="rgba(2,6,23,0.9)" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="468.5" y="60.4" width="183.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="Em = 1/2 L.i^{2} (\\text{continue})"></div></foreignObject>
                        <text x="560" y="90" fill="#cbd5e1" font-size="8.5" font-family="monospace" text-anchor="middle">Diode evite la surtension</text>
                        <foreignObject x="493" y="95.1" width="134.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="u_L(0+) = -R.I_{0} \\lt 0"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في ثنائي القطب $RL$ والطاقة المغنطيسية (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">صفر تسامح مع نسيان $r$ والتربيع!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. نسيان المقاومة الداخلية $r$ في $\\tau$ و$I_0$ و$u_{L,\\infty}$:</b>
                      تُكتب $I_0 = \\frac{E}{R+r}$ و$\\tau = \\frac{L}{R+r}$ وليس $R$ وحدها! وفوق الوشيعة الحقيقية في النظام الدائم: $u_{L,\\infty} = r I_0 \\neq 0$، بينما $u_{R,\\infty} = R I_0 \\lt E$.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. فخ الطاقة المغنطيسية $E_m = \\frac{1}{2} L i^2$ (التربيع عند $t=\\tau$!):</b>
                      لأن $E_m \\propto i^2$، فإن الطاقة عند $\\tau$ ليست $0.63 E_{m,\\max}$ بل <b>$(1-e^{-1})^2 E_{m,\\max} \\approx 0.400\\,E_{m,\\max}$</b> إقامةً، و**$e^{-2} E_{m,\\max} \\approx 0.135\\,E_{m,\\max}$** انقطاعاً! ونقصان $E_m$ إلى $\\frac{1}{4}E_{m,\\max}$ يقع عند $t = \\tau \\ln 2$.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. تغيّر $R_T$ بين الإقامة والانقطاع:</b>
                      إذا أضيف موصل $R'$ أثناء الانقطاع (أو فُصل $R$ ودخلت مقاومة جديدة في حلقة الصمام الحر)، تتغير ثابتة الزمن إلى $\\tau' = \\frac{L}{R' + r} \\neq \\tau$! لا تستعمل نفس $\\tau$ دون فحص الدارة المغلقة للانقطاع.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. قفزة $u_L$ إلى السالب لحظة الانقطاع:</b>
                      رغم بقاء $i(0^+) = +I_0 \\gt 0$، فإن انعدام المولد يفرض $u_R + u_L = 0 \\implies u_L(0^+) = -u_R(0^+) = -R' I_0 \\lt 0$. وباستعمال <b>مدخلين في راسم التذبذب</b>، يجب الانتباه لتوصيل الهيكل المشترك $M$ وعدم نسيان زر <b>INV</b> عند قياس توتر معكوس الإشارة.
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): إقامة التيار في $RL$، معادلة الأبعاد، وتحديد $(I_0, r, L, E_m)$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نركب على التوالي مولداً مؤمثلاً للتوتر $E = 12.0\\text{ V}$، قاطع تيار $K$، موصلاً أومياً $R = 90\\;\\Omega$، ووشيعة $(L, r)$. نغلق $K$ عند $t = 0$. في النظام الدائم يستقر التوتر بين مربطي $R$ عند $U_{R,\\infty} = 10.8\\text{ V}$، ويقطع المماس لمنحنى $i(t)$ عند $t=0$ المقارب الأفقي عند $t = 4.0\\text{ ms}$.<br/>
                      <b>1.</b> أثبت المعادلة التفاضلية لـ $i(t)$ واستنتج الحل $i(t) = I_0(1 - e^{-t/\\tau})$، مع التحقق من بُعد $\\tau = \\frac{L}{R+r}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> استنتج $I_0$، المقاومة الداخلية $r$، ومعامل التحريض $L$، ثم حدّد $u_L(0^+)$ و$u_{L,\\infty}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب الطاقة المغنطيسية القصوى $E_{m,\\max}$ في النظام الدائم، ثم الطاقة $E_m(\\tau)$ عند $t = \\tau$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة التفاضلية، الحل، ومعادلة الأبعاد (0.75 ن):</b><br/>
                      • قانون إضافية التوترات: $u_R + u_L = E \\implies (R+r)i + L\\frac{di}{dt} = E$، أي <b>$\\frac{L}{R_T}\\frac{di}{dt} + i = \\frac{E}{R_T}$</b> مع $R_T = R+r$.<br/>
                      • بتعويض $i(t) = A e^{-mt} + B$ وبالشرط البدئي $i(0)=0$ (اتصال $i$): $m = \\frac{1}{\\tau} = \\frac{R_T}{L}$، $B = -A = \\frac{E}{R_T} = I_0 \\implies i(t) = I_0(1 - e^{-t/\\tau})$.<br/>
                      • البُعد: $[\\tau] = \\frac{[L]}{[R_T]} = \\frac{[U][T]/[I]}{[U]/[I]} = [T]$ (بالثانية $\\text{s}$).</p>
                      <p><b>2. تحديد $I_0, r, L$ والتوترات الحدية (0.75 ن):</b><br/>
                      • $I_0 = \\frac{U_{R,\\infty}}{R} = \\frac{10.8}{90} = 0.120\\text{ A} = 120\\text{ mA}$.<br/>
                      • $R_T = \\frac{E}{I_0} = \\frac{12.0}{0.120} = 100.0\\;\\Omega \\implies$ <b>$r = R_T - R = 100.0 - 90 = 10.0\\;\\Omega$</b>.<br/>
                      • تقاطع مماس $t=0$ مع المقارب يعطي $\\tau = 4.0\\text{ ms} = 4.0\\times 10^{-3}\\text{ s} \\implies$ <b>$L = R_T \\tau = 100.0 \\times 4.0\\times 10^{-3} = 0.40\\text{ H}$</b>.<br/>
                      • عند $t=0^+$: $i(0^+)=0 \\implies u_L(0^+)=E = 12.0\\text{ V}$؛ وفي النظام الدائم: $u_{L,\\infty} = r I_0 = 10.0 \\times 0.120 = 1.20\\text{ V}$.</p>
                      <p><b>3. الطاقة المغنطيسية $E_{m,\\max}$ و$E_m(\\tau)$ (0.50 ن):</b><br/>
                      • $E_{m,\\max} = \\frac{1}{2} L I_0^2 = \\frac{1}{2}(0.40)(0.120)^2 = 2.88\\times 10^{-3}\\text{ J} = 2.88\\text{ mJ}$.<br/>
                      • عند $t=\\tau$: $i(\\tau) = I_0(1 - e^{-1}) \\implies E_m(\\tau) = E_{m,\\max}(1 - e^{-1})^2 = 2.88(0.6321)^2 \\approx 1.151\\text{ mJ}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): انقطاع التيار عبر صمام ثنائي حر ومقاومة جديدة $R'$ وزمن فقدان $75\\%$ من الطاقة</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      انطلاقاً من النظام الدائم السابق ($I_0 = 120\\text{ mA}$، الوشيعة $L = 0.40\\text{ H}, r = 10.0\\;\\Omega$) نفتح القاطع فيستمر التيار في حلقة مغلقة تضم الوشيعة وموصلاً أومياً $R' = 190\\;\\Omega$ وصماماً ثنائياً حراً مثالياً $D$. نختار لحظة الانقطاع أصلاً جديداً للتواريخ ($t=0$).<br/>
                      <b>1.</b> اذكر دور الصمام الثنائي الحر، أثبت المعادلة التفاضلية لـ $i(t)$ ثم احسب ثابتة الزمن الجديدة $\\tau'$ وعين $u_L(0^+)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> أوجد اللحظة $t_1$ التي تفقد عندها الوشيعة <b>$75\\%$</b> من طاقتها المغنطيسية البدئية $E_{m,\\max}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. دور الصمام الثنائي، المعادلة التفاضلية، $\\tau'$ و$u_L(0^+)$ (0.75 ن):</b><br/>
                      • <b>الدور:</b> تفادي التوتر المفرط وظهور شرارة القطع عند فتح القاطع، عبر السماح باستمرار مرور التيار في حلقة مغلقة.<br/>
                      • قانون إضافية التوترات في الحلقة (مع $u_D=0$): $u_{R'} + u_L = 0 \\implies \\frac{L}{R'+r}\\frac{di}{dt} + i = 0$.<br/>
                      • $R_T' = R' + r = 190 + 10 = 200\\;\\Omega \\implies$ <b>$\\tau' = \\frac{0.40}{200} = 2.00\\times 10^{-3}\\text{ s} = 2.00\\text{ ms}$</b>.<br/>
                      • عند $t=0^+$: $i(0^+) = I_0 = 0.120\\text{ A} \\implies u_L(0^+) = -R' I_0 = -190 \\times 0.120 = -22.8\\text{ V}$!</p>
                      <p><b>2. اللحظة $t_1$ لفقدان $75\\%$ من الطاقة (تبقى $25\\%$) (0.75 ن):</b><br/>
                      • فقدان $75\\%$ يعني بقاء $E_m(t_1) = 0.25\\,E_{m,\\max} = \\frac{1}{4}E_{m,\\max}$.<br/>
                      • وبما أن $i(t) = I_0 e^{-t/\\tau'}$ فإن $E_m(t) = \\frac{1}{2}L I_0^2 e^{-2t/\\tau'} = E_{m,\\max} e^{-2t/\\tau'}$:<br/>
                      $$e^{-2t_1/\\tau'} = \\frac{1}{4} \\implies e^{-t_1/\\tau'} = \\frac{1}{2} \\implies \\frac{t_1}{\\tau'} = \\ln 2 \\implies t_1 = 2.00 \\ln 2 \\approx 1.386\\text{ ms}$$</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حساب $u_L(\\tau)$ و$E_m(\\tau)$ دون الوقوع في فخ $r = 0$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نطبق رتبة توتر صاعدة $E = 15.0\\text{ V}$ عند $t=0$ على ثنائي القطب $RL$ المكون من موصل أومي $R = 40\\;\\Omega$ ووشيعة حقيقية $(L = 0.50\\text{ H}, r = 10\\;\\Omega)$. احسب الشدة القصوى $I_0$ وثابتة الزمن $\\tau$، ثم أوجد قيمتي <b>التوتر بين مربطي الوشيعة $u_L(\\tau)$</b> و<b>الطاقة المغنطيسية $E_m(\\tau)$</b> عند اللحظة $t = \\tau$.
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• <b>البارامترات:</b> $R_T = R + r = 40 + 10 = 50\\;\\Omega$؛ ومنه $I_0 = \\frac{15.0}{50} = 0.30\\text{ A}$ و$\\tau = \\frac{0.50}{50} = 10.0\\text{ ms}$.<br/>
                      • <b>الشدة عند $\\tau$:</b> $i(\\tau) = I_0(1 - e^{-1}) = 0.30 \\times 0.6321 \\approx 0.1896\\text{ A} = 189.6\\text{ mA}$.<br/>
                      • <b>التوتر $u_L(\\tau)$ (انتبه لحدّ $r I_0$!):</b><br/>
                      $u_L(\\tau) = r I_0 + R I_0 e^{-1} = 10(0.30) + 40(0.30)(0.3679) = 3.00 + 4.41 = 7.41\\text{ V}$ (أو $E - R\\,i(\\tau) = 15.0 - 40\\times 0.1896 = 7.41\\text{ V}$).<br/>
                      • <b>الطاقة $E_m(\\tau)$:</b> $E_m(\\tau) = \\frac{1}{2}(0.50)(0.1896)^2 \\approx 8.99\\times 10^{-3}\\text{ J} = 8.99\\text{ mJ}$.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
