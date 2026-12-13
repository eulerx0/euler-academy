window.EulerAcademy.registerAxis('phys-09', 'p09-ax1', `

              <div class="space-y-6">
                <!-- 1. EM Waves, Principle of AM Modulation, Modulation Index m, Conditions & Spectrum -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. نقل المعلومات بالموجات الكهرمغنطيسية، تضمين الوسع $m$، شروطه الجيدة وطيف الترددات</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 45 و46 و47</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">📡 أ) الموجات الكهرمغنطيسية، الدارة الضاربة، وتعبير التوتر المضمَّن:</b>
                      تنتقل الموجات الكهرمغنطيسية (التي يشكل الضوء المرئي جزءاً منها) بسرعة الضوء $c \\approx 3 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$ حاملةً للطاقة دون انتقال للمادة. لإرسال إشارة ذات تردد منخفض BF ($s(t) = S_m\\cos(2\\pi f_s t)$) لمسافات بعيدة، نحمّلها على <b>موجة حاملة عالية التردد HF</b> ($p(t) = P_m\\cos(2\\pi F_p t)$):<br/>
                      • يربط الهوائي الباعث إشارةً كهربائية بموجة كهرمغنطيسية لها <b>نفس التردد</b>، ويولد الهوائي المستقبل إشارة كهربائية بنفس التردد (ويمكن لنفس الهوائي أن يبعث ويستقبل مثل الهاتف المحمول).<br/>
                      • باستعمال <b>الدارة المتكاملة الضاربة (AD633)</b>: نطبق في المدخل $E_1$ التوتر المزاح $u_1(t) = s(t) + U_0$ (حيث $U_0 \\gt 0$ <b>توتر الإزاحة المستمر</b>) وفي $E_2$ الحاملة $p(t)$، فنحصل في المخرج على:<br/>
                      $$u_s(t) = k\\,(s(t) + U_0)\\,p(t) = A\\,\\big[1 + m\\cos(2\\pi f_s t)\\big]\\cos(2\\pi F_p t)$$
                      حيث <b>$A = k\\,U_0\\,P_m$</b> (بـ $\\text{V}$، علماً أن ثابتة الضارب $k$ وحدتها $\\text{V}^{-1}$) و<b>نسبة التضمين</b>:<br/>
                      $$m = \\frac{S_m}{U_0}$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📊 ب) حساب $m$ مبيانياً، شروط التضمين الجيد، وطيف الترددات:</b>
                      • يأخذ وسع الغلاف الموجب $U_m(t) = A[1 + m\\cos(2\\pi f_s t)]$ (عند $m \\lt 1$) قيمتين حديتين $U_{\\max} = A(1 + m)$ و$U_{\\min} = A(1 - m)$، ومنه مبيانياً (أو عبر <b>طريقة شبه المنحرف $X-Y$</b> بقاعدتيه $B = 2U_{\\max}$ و$b = 2U_{\\min}$):<br/>
                      $$m = \\frac{U_{\\max} - U_{\\min}}{U_{\\max} + U_{\\min}} = \\frac{B - b}{B + b} \\qquad,\\qquad A = \\frac{U_{\\max} + U_{\\min}}{2}$$
                      • <b>شرطا التضمين الجيد (لتفادي فرط التضمين والتشويه):</b><br/>
                      <span class="text-emerald-300 font-bold">1) $m \\lt 1 \\iff U_0 \\gt S_m$</span> (إذا كان $m \\gt 1$ ينعكس الغلاف ويحدث فرط التضمين).<br/>
                      <span class="text-emerald-300 font-bold">2) $F_p \\gg f_s$</span> (عملياً $F_p \\ge 10\\,f_s$ حتى تضم كل فترة $T_s$ عدداً كافياً من ذبذبات الحاملة).<br/>
                      • <b>طيف الترددات (Spectre de fréquences):</b> بنشر الجداء $\\cos a\\cos b$ نحصل على 3 مركبات ترددية:<br/>
                      $$u_s(t) = A\\cos(2\\pi F_p t) + \\frac{mA}{2}\\cos\\big(2\\pi(F_p - f_s)t\\big) + \\frac{mA}{2}\\cos\\big(2\\pi(F_p + f_s)t\\big)$$
                      عرض الحزمة المارة المحتلة هو $\\Delta F = (F_p + f_s) - (F_p - f_s) = 2 f_s$.
                    </div>
                  </div>

                  <!-- SVG Diagram: AD633 Multiplier + Good AM Waveform + Frequency Spectrum / Trapezoid -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardAMModulationAndTrapezoid">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 الدارة الضاربة $AD633$، التوتر المضمَّن الجيد ($U_{\\max}, U_{\\min}$)، وطيف الترددات مع شبه المنحرف $(X-Y)$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$m = (\\text{Umax} - \\text{Umin})/(\\text{Umax} + \\text{Umin}) = (B - b)/(B + b)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 242" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP9Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                          <marker id="arrP9Ax1C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: AD633 Multiplier Box -->
                        <rect x="10" y="10" width="186" height="222" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="26.5" y="15.8" width="153.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Multiplieur} (AD633)"></div></foreignObject>

                        <!-- Inputs E1, E2 and Output S -->
                        <line x1="22" y1="84" x2="72" y2="84" stroke="#34d399" stroke-width="1.8" marker-end="url(#arrP9Ax1)"/>
                        <foreignObject x="20" y="61.1" width="84.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="u_{1}=s(t)+U0"></div></foreignObject>
                        <line x1="22" y1="146" x2="72" y2="146" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arrP9Ax1)"/>
                        <foreignObject x="20" y="125.1" width="95.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="u_{2}=p(t) (HF)"></div></foreignObject>

                        <rect x="74" y="66" width="58" height="98" rx="8" fill="#0f172a" stroke="#22d3ee" stroke-width="2"/>
                        <foreignObject x="63" y="92.4" width="80.0" height="42" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:21.12px;font-weight:700;" data-svg-math="X"></div></foreignObject>
                        <text x="103" y="156" fill="#94a3b8" font-size="8" font-family="monospace" text-anchor="middle">E1    E2</text>

                        <line x1="132" y1="115" x2="180" y2="115" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP9Ax1C)"/>
                        <foreignObject x="117" y="92.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="us(t)"></div></foreignObject>
                        <foreignObject x="44.5" y="185.1" width="117.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;" data-svg-math="us = k.(s+U0).p"></div></foreignObject>
                        <foreignObject x="50.5" y="203.1" width="105.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a78bfa;font-size:8.16px;" data-svg-math="m = Sm/U0 \\lt 1"></div></foreignObject>

                        <!-- Middle Panel: Good AM Waveform (x: 204..456) -->
                        <rect x="204" y="10" width="254" height="222" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="238.5" y="15.8" width="185.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Onde modulee} (m=0.5 \\lt 1)"></div></foreignObject>
                        <line x1="214" y1="122" x2="448" y2="122" stroke="#475569" stroke-width="1.2" marker-end="url(#arrP9Ax1)"/>
                        <line x1="220" y1="196" x2="220" y2="42" stroke="#475569" stroke-width="1.2" marker-end="url(#arrP9Ax1)"/>

                        <!-- Carrier + Envelopes -->
                        <polyline points="220.0,62.0 222.0,75.6 224.0,110.1 226.1,149.8 228.1,176.6 230.1,178.5 232.1,154.9 234.1,117.1 236.1,82.2 238.2,66.1 240.2,75.3 242.2,105.1 244.2,141.4 246.2,167.8 248.3,172.7 250.3,155.0 252.3,123.4 254.3,92.8 256.3,76.6 258.3,81.3 260.4,103.7 262.4,132.8 264.4,155.4 266.4,161.8 268.4,150.4 270.5,127.3 272.5,103.5 274.5,89.5 276.5,90.8 278.5,105.5 280.5,126.4 282.6,143.7 284.6,150.3 286.6,144.0 288.6,128.7 290.6,111.5 292.7,100.1 294.7,99.1 296.7,108.1 298.7,122.6 300.7,136.1 302.7,142.8 304.8,140.0 306.8,129.4 308.8,115.8 310.8,105.1 312.8,102.1 314.9,108.0 316.9,120.3 318.9,133.6 320.9,142.0 322.9,141.6 324.9,132.2 327.0,117.6 329.0,104.2 331.0,98.2 333.0,102.9 335.0,116.9 337.1,134.4 339.1,147.4 341.1,149.5 343.1,138.9 345.1,119.3 347.1,99.5 349.2,88.6 351.2,92.6 353.2,110.8 355.2,135.6 357.2,155.9 359.3,161.8 361.3,149.3 363.3,123.2 365.3,94.9 367.3,77.4 369.3,79.8 371.4,101.9 373.4,134.6 375.4,163.0 377.4,173.8 379.4,161.0 381.5,129.7 383.5,93.7 385.5,69.5 387.5,68.7 389.5,92.4 391.5,130.2 393.6,165.1 395.6,180.9 397.6,170.0 399.6,137.2 401.6,97.1 403.7,68.2 405.7,63.6 407.7,85.4 409.7,123.7 411.7,161.0 413.7,180.3 415.8,173.1 417.8,143.1 419.8,104.2 421.8,74.2 423.8,66.3 425.9,83.5 427.9,117.4 429.9,152.1 431.9,172.1 433.9,169.1 435.9,145.3 438.0,112.3 440.0,85.3 442.0,75.8" fill="none" stroke="#22d3ee" stroke-width="1.35"/>
                        <polyline points="220.0,62.0 224.0,62.2 228.1,62.7 232.1,63.7 236.1,64.9 240.2,66.5 244.2,68.4 248.3,70.5 252.3,72.9 256.3,75.4 260.4,78.0 264.4,80.7 268.4,83.5 272.5,86.2 276.5,88.8 280.5,91.3 284.6,93.7 288.6,95.8 292.7,97.6 296.7,99.2 300.7,100.4 304.8,101.3 308.8,101.8 312.8,102.0 316.9,101.8 320.9,101.2 324.9,100.2 329.0,98.9 333.0,97.3 337.1,95.4 341.1,93.3 345.1,90.9 349.2,88.4 353.2,85.7 357.2,83.0 361.3,80.3 365.3,77.6 369.3,75.0 373.4,72.5 377.4,70.2 381.5,68.1 385.5,66.2 389.5,64.7 393.6,63.5 397.6,62.6 401.6,62.1 405.7,62.0 409.7,62.3 413.7,62.9 417.8,63.9 421.8,65.2 425.9,66.8 429.9,68.7 433.9,70.9 438.0,73.3 442.0,75.8" fill="none" stroke="#fbbf24" stroke-width="1.9" stroke-dasharray="5,3"/>
                        <polyline points="220.0,182.0 224.0,181.8 228.1,181.3 232.1,180.3 236.1,179.1 240.2,177.5 244.2,175.6 248.3,173.5 252.3,171.1 256.3,168.6 260.4,166.0 264.4,163.3 268.4,160.5 272.5,157.8 276.5,155.2 280.5,152.7 284.6,150.3 288.6,148.2 292.7,146.4 296.7,144.8 300.7,143.6 304.8,142.7 308.8,142.2 312.8,142.0 316.9,142.2 320.9,142.8 324.9,143.8 329.0,145.1 333.0,146.7 337.1,148.6 341.1,150.7 345.1,153.1 349.2,155.6 353.2,158.3 357.2,161.0 361.3,163.7 365.3,166.4 369.3,169.0 373.4,171.5 377.4,173.8 381.5,175.9 385.5,177.8 389.5,179.3 393.6,180.5 397.6,181.4 401.6,181.9 405.7,182.0 409.7,181.7 413.7,181.1 417.8,180.1 421.8,178.8 425.9,177.2 429.9,175.3 433.9,173.1 438.0,170.7 442.0,168.2" fill="none" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4,3"/>

                        <!-- Markers Umax, Umin and Ts -->
                        <line x1="220" y1="62" x2="405" y2="62" stroke="#f43f5e" stroke-width="1" stroke-dasharray="2,3"/>
                        <text x="394" y="54" fill="#fda4af" font-size="8.5" font-weight="bold" font-family="monospace">Umax</text>
                        <line x1="220" y1="102" x2="313" y2="102" stroke="#c084fc" stroke-width="1" stroke-dasharray="2,3"/>
                        <text x="303" y="114" fill="#d8b4fe" font-size="8.5" font-weight="bold" font-family="monospace">Umin</text>
                        <foreignObject x="202.5" y="205.1" width="221.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="Ts (1 \\text{periode} s(t)) \\;\\mid\\; Fp \\ge 10 fs"></div></foreignObject>

                        <!-- Right Panel: Top = Spectrum, Bottom = Trapezoid (X-Y) -->
                        <rect x="466" y="10" width="204" height="106" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="568" y="26" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Spectre des frequences</text>
                        <line x1="484" y1="92" x2="652" y2="92" stroke="#475569" stroke-width="1.2" marker-end="url(#arrP9Ax1)"/>
                        <line x1="568" y1="92" x2="568" y2="38" stroke="#22d3ee" stroke-width="3.2"/>
                        <line x1="528" y1="92" x2="528" y2="74" stroke="#34d399" stroke-width="2.6"/>
                        <line x1="608" y1="92" x2="608" y2="74" stroke="#34d399" stroke-width="2.6"/>
                        <text x="568" y="106" fill="#67e8f9" font-size="8" font-family="monospace" text-anchor="middle">Fp</text>
                        <foreignObject x="484" y="95.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.68px;" data-svg-math="Fp-fs"></div></foreignObject>
                        <foreignObject x="572" y="95.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.68px;" data-svg-math="Fp+fs"></div></foreignObject>
                        <foreignObject x="576" y="34.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.68px;" data-svg-math="A"></div></foreignObject>
                        <foreignObject x="615" y="65.5" width="50.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.2px;" data-svg-math="mA/2"></div></foreignObject>

                        <rect x="466" y="124" width="204" height="108" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="498" y="128.4" width="140.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:8.64px;font-weight:700;" data-svg-math="\\text{Trapeze} (\\text{Mode} X-Y)"></div></foreignObject>
                        <polygon points="520,168 622,150 622,216 520,198" fill="rgba(192,132,252,0.18)" stroke="#c084fc" stroke-width="2"/>
                        <foreignObject x="458" y="174.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="b"></div></foreignObject>
                        <foreignObject x="633" y="174.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="B"></div></foreignObject>
                        <foreignObject x="500" y="215.8" width="144.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="B = 2Umax \\;\\mid\\; b = 2Umin"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Lethal Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في تضمين الوسع AM وطيف الترددات (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">احذر الخلط بين السعة والتوتر من قاع لقمة!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. قراءة $2U_{\\max}$ (قاع إلى قمة) مكان $U_{\\max}$ عند حساب $A$ أو $k$:</b>
                      رغم أن $m = \\frac{2U_{\\max}-2U_{\\min}}{2U_{\\max}+2U_{\\min}} = \\frac{U_{\\max}-U_{\\min}}{U_{\\max}+U_{\\min}}$ لا يتأثر بعامل $2$، فإن استنتاج <b>$A = \\frac{U_{\\max}+U_{\\min}}{2}$</b> أو $k = \\frac{A}{U_0 P_m}$ يتطلب أخذ <b>نصف المسافة</b> بين القاع والقمة! (كذلك $B = 2U_{\\max}$ و$b = 2U_{\\min}$ في شبه المنحرف).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. الخلط بين الأشكال في الوضع $X-Y$ وحالتي $m = 1$ و $m \\gt 1$:</b>
                      يكون الشكل <b>شبه منحرف مفتوحاً ($b \\gt 0$)</b> فقط عندما <b>$m \\lt 1$</b>؛ إذا تلامست الضلعان في نقطة واحدة ($b = 0$) فذلك التضمين الحرج $m = 1$ (مثلث واحد)؛ وإذا تقاطعا على شكل <b>فراشة (مثلثين متقابلين بالرأس)</b> فهناك فرط تضمين $m \\gt 1$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. خطأ عرض الحزمة في الطيف أو وسع الحزات الجانبية:</b>
                      في طيف الترددات، الحزة الوسطى ارتفاعها <b>$A$</b> وترددها $F_p$، بينما الحزتان الجانبيتان ترددهما $F_p \\pm f_s$ وارتفاع كل منهما <b>$\\frac{mA}{2}$</b> (نصف $mA$ وليس $mA$!). وعرض الحزمة المارة المحتلة هو $\\Delta F = 2f_s$، أي المسافة بين القمتين الجانبيتين.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. نسيان وحدة ثابتة الضارب $k$ وحدود مقرر <code>2BAC PC</code>:</b>
                      بما أن $u_s = k\\,u_1\\,u_2$ (بـ $\\text{V}$)، فوحدة $k$ هي <b>$\\text{V}^{-1}$</b> (وليس بدون وحدة!). وتذكّر أن <b>التضمين بالتردد (FM)</b> وبناء الدارة الضاربة بالترانزستورات <b>خارج مقرر <code>2BAC PC</code></b>.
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): استغلال التوتر المضمَّن $u_s(t)$، نسبة التضمين $m$، وتعيين $U_0$ و $k$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نطبّق على مدخلَي دارة متكاملة ضاربة AD633 التوترين $u_1(t) = S_m\\cos(2\\pi f_s t) + U_0$ (حيث $S_m = 1.5\\text{ V}$) والحاملة $p(t) = P_m\\cos(2\\pi F_p t)$ (بـ $P_m = 4.0\\text{ V}$). يعطي راسم التذبذب منحنى $u_s(t)$ بدور غلاف $T_s = 500\\;\\mu\\text{s}$، ويحتوي كل دور غلاف على <b>50 ذبذبة</b> للحاملة، كما نقيس على شاشة راسم التذبذب القيمتين الحديتين للغلاف العلوي: $U_{\\max} = 3.6\\text{ V}$ و $U_{\\min} = 1.2\\text{ V}$.<br/>
                      <b>1.</b> احسب الترددين $f_s$ و$F_p$ وتحقّق من شرط الترددات. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب نسبة التضمين $m$ واستنتج جودة التضمين. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>3.</b> حدّد توتر الإزاحة $U_0$، والوسع $A$، ثم ثابتة الدارة الضاربة $k$ (بوحدتها!). <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الترددان وشرط الحاملة (0.75 ن):</b><br/>
                      • $f_s = \\frac{1}{T_s} = \\frac{1}{500 \\times 10^{-6}} =$ <b>$2.0\\text{ kHz}$</b>.<br/>
                      • كل دور $T_s$ يضم $50$ دوراً $T_p \\implies T_p = \\frac{T_s}{50} = 10\\;\\mu\\text{s} \\implies F_p = 50 f_s =$ <b>$100\\text{ kHz}$</b>.<br/>
                      • نلاحظ $F_p = 50\\,f_s \\gg f_s$ (يحقق بقوة $F_p \\ge 10 f_s$).</p>
                      <p><b>2. نسبة التضمين وجودة التضمين (0.50 ن):</b><br/>
                      $m = \\frac{U_{\\max} - U_{\\min}}{U_{\\max} + U_{\\min}} = \\frac{3.6 - 1.2}{3.6 + 1.2} = \\frac{2.4}{4.8} =$ <b>$0.50$</b>.<br/>
                      بما أن <b>$m = 0.50 \\lt 1$</b> و<b>$F_p \\gg f_s$</b>، فإن <b>التضمين ذو جودة عالية (تضمين جيد دون فرط تضمين)</b>.</p>
                      <p><b>3. توتر الإزاحة $U_0$ والثابتة $k$ (0.75 ن):</b><br/>
                      • $m = \\frac{S_m}{U_0} \\implies U_0 = \\frac{S_m}{m} = \\frac{1.5}{0.50} =$ <b>$3.0\\text{ V}$</b> (ونتحقق أن $U_0 \\gt S_m$).<br/>
                      • $A = \\frac{U_{\\max} + U_{\\min}}{2} = \\frac{3.6 + 1.2}{2} = 2.4\\text{ V}$، وبما أن $A = k\\,U_0\\,P_m$:<br/>
                      $$k = \\frac{A}{U_0\\,P_m} = \\frac{2.4}{3.0 \\times 4.0} = \\mathbf{0.20\\text{ V}^{-1}}$$</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): التطابق بين طيف الترددات وطريقة شبه المنحرف $X-Y$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في تجربة أولى، نحصل بالتحليل الطيفي لتوتر مضمّن على ثلاث حزات عند الترددات $38\\text{ kHz}$ و $40\\text{ kHz}$ و $42\\text{ kHz}$ بأوساع $0.80\\text{ V}$ و $4.0\\text{ V}$ و $0.80\\text{ V}$ على التوالي.<br/>
                      وفي تجربة ثانية على الوضع $X-Y$ (ربط $u_1$ بالمدخل $X$ و$u_s$ بالمدخل $Y$ بحساسية رأسية $S_Y = 1.0\\text{ V/div}$)، نحصل على شبه منحرف ارتفاعا قاعدتيه العموديتين على الشاشة هما $5.6\\text{ div}$ و $2.4\\text{ div}$.<br/>
                      <b>1.</b> استخرج من الطيف قيمتَي $F_p$ و $f_s$، ثم احسب $m$ باستعمال وسعي الحزة المركزية والجانبية. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> استنتج نسبة التضمين $m$ من معطيات شبه المنحرف وتحقق من تطابقها، ثم حدّد $U_{\\max}$ و $U_{\\min}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. استثمار طيف الترددات (0.75 ن):</b><br/>
                      • الحزة المركزية توافق الحاملة: <b>$F_p = 40\\text{ kHz}$</b>.<br/>
                      • الحزتان الجانبيتان هما $F_p - f_s = 38\\text{ kHz}$ و $F_p + f_s = 42\\text{ kHz} \\implies$ <b>$f_s = 40 - 38 = 2.0\\text{ kHz}$</b>.<br/>
                      • وسع المركزية $A = 4.0\\text{ V}$ ووسع كل جانبية $A_{\\text{lat}} = \\frac{mA}{2} = 0.80\\text{ V} \\implies m = \\frac{2 \\times 0.80}{4.0} =$ <b>$0.40$</b>.</p>
                      <p><b>2. استثمار شبه المنحرف (0.75 ن):</b><br/>
                      • القاعدة الكبرى $B = 5.6\\text{ div} \\times 1.0 = 5.6\\text{ V}$ والقاعدة الصغرى $b = 2.4\\text{ div} \\times 1.0 = 2.4\\text{ V}$.<br/>
                      • <b>$m = \\frac{B - b}{B + b} = \\frac{5.6 - 2.4}{5.6 + 2.4} = \\frac{3.2}{8.0} = 0.40$</b> (نفس النتيجة بالضبط!).<br/>
                      • بما أن $B = 2U_{\\max}$ و $b = 2U_{\\min}$: <b>$U_{\\max} = 2.8\\text{ V}$</b> و<b>$U_{\\min} = 1.2\\text{ V}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">نسبة الحزات الطيفية ومضاعفة وسع الإشارة المضمِّنة!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    في طيف الترددات لتوتر مضمَّن وسعاً $u_s(t)$، يكون ارتفاع الحزة الجانبية الواحدة يساوي <b>ثُلُث ($\\frac{1}{3}$)</b> ارتفاع حزة التردد الحامل $F_p$. أوجد قيمة نسبة التضمين $m$، ثم حدّد ماذا يحدث للتضمين إذا ضاعفنا وسع الإشارة المضمِّنة $S_m$ مرتين ($S'_m = 2S_m$) مع إبقاء نفس توتر الإزاحة $U_0$؟
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• ارتفاع الحزة الجانبية هو $\\frac{mA}{2}$ وارتفاع المركزية هو $A$؛ إذن $\\frac{mA/2}{A} = \\frac{m}{2} = \\frac{1}{3} \\implies$ <b>$m = \\frac{2}{3} \\approx 0.67 \\lt 1$</b> (تضمين جيد حالياً).<br/>
                      • إذا ضاعفنا $S_m$ مع ثبات $U_0$، تصبح النسبة الجديدة $m' = \\frac{2S_m}{U_0} = 2m = \\frac{4}{3} \\approx 1.33 \\gt 1$: <b>ينخرق شرط $m \\lt 1$ فيحدث فرط التضمين (Surmodulation) وتشوه الإشارة عند الاستقبال</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
