window.EulerAcademy.registerAxis('phys-08', 'p08-ax3', `

              <div class="space-y-6">
                <!-- 1. Energy Dissipation by Joule Effect & Oscillation Maintenance (uG = k.i) -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. تبدد الطاقة بمفعول جول في دارة $RLC$ وصيانة الذبذبات ($u_G = k \\cdot i$)</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتا 43 و44</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/30">
                      <b class="text-rose-300 text-sm block mb-1.5">🔥 أ) الحصيلة الطاقية لتبدد الطاقة بمفعول جول في $RLC$:</b>
                      الطاقة الكلية المخزونة في الدارة الحقيقية $(R, L, r, C)$ هي $E_T(t) = E_e + E_m = \\frac{1}{2}Cu_C^2 + \\frac{1}{2}Li^2$. بالاشتقاق بالنسبة للزمن:<br/>
                      $$\\frac{dE_T}{dt} = C u_C\\frac{du_C}{dt} + L i\\frac{di}{dt} = i\\left(u_C + L\\frac{di}{dt}\\right)$$
                      وباستعمال إضافية التوترات $u_C + L\\frac{di}{dt} + ri + Ri = 0$ نجد:<br/>
                      $$\\frac{dE_T}{dt} = -R_T\\,i^2 \\le 0 \\qquad (R_T = R + r)$$
                      • <b>المظهر السُّلّمي لمنحنى $E_T(t)$:</b> تتناقص $E_T(t)$ بسبب <b>مفعول جول</b>، لكن مشتقتها $\\frac{dE_T}{dt} = 0$ تنعدم عند كل ذروة أو قيع للتوتر (حيث $i = 0$) فتظهر مماسات أفقية كل $\\frac{T}{2}$!<br/>
                      • <b>الطاقة المبددة بمفعول جول</b> بين $t_1$ و$t_2$: <b>$E_J = |\\Delta E_T| = E_T(t_1) - E_T(t_2) \\gt 0$</b>.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔌 ب) صيانة التذبذبات بمولد $u_G(t) = k \\cdot i(t)$:</b>
                      للحصول على تذبذبات جيبية غير مخمدة (وسع ثابت)، نربط على التوالي <b>جهاز صيانة</b> يطبّق توتراً يتناسب اطراداً مع التيار <b>$u_G = k\\cdot i$</b> ($k \\gt 0$ بـ $\\Omega$). يعطي قانون إضافية التوترات:<br/>
                      $$u_C + u_L + u_R = u_G \\implies u_C + L\\frac{di}{dt} + R_T i = k\\,i$$
                      ومنه المعادلة التفاضلية للدارة المصانة:<br/>
                      $$\\frac{d^2 u_C}{dt^2} + \\frac{R_T - k}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$$
                      • <b>شرط الصيانة (تذبذبات جيبية دائمة):</b> ينعدم حد الخمود عندما <b>$k = R_T = R + r$</b> (فتعود المعادلة إلى $\\frac{d^2 u_C}{dt^2} + \\frac{1}{LC}u_C = 0$ بدور خاص مضبوط <b>$T_0 = 2\\pi\\sqrt{LC}$</b>).<br/>
                      • <b>التأويل الطاقي:</b> $\\frac{dE_T}{dt} = (k - R_T)i^2 = 0 \\implies$ <b>$\\mathcal{P}_G = k i^2 = R_T i^2 = \\mathcal{P}_J$</b> (يعوّض المولد آنياً كل الطاقة المبددة بمفعول جول!).
                    </div>
                  </div>

                  <!-- SVG Diagram: Stepped Joule Dissipation + Oscillation Maintenance Setup & Effect -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardRLCEnergyAndMaintenance">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>⚡ التناقص السُلّمي للطاقة الكلية $E_T(t)$ في $RLC$، وتركيبة الصيانة $u_G = k\\cdot i$ واستعادة الموجة الجيبية</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$dET/dt = -RT.i^{2} \\;\\mid\\; \\text{Entretien}: k = R + r \\implies dET/dt = 0$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP8Ax3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                          <marker id="arrP8Ax3Y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrP8Ax3G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Stepped Energy Dissipation -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="50.5" y="16.8" width="243.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Dissipation par effet Joule} (RLC)"></div></foreignObject>

                        <line x1="36" y1="186" x2="318" y2="186" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP8Ax3)"/>
                        <line x1="42" y1="196" x2="42" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#arrP8Ax3)"/>
                        <foreignObject x="-14" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="E"></div></foreignObject>
                        <text x="36" y="61" fill="#cbd5e1" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">ET0</text>
                        <foreignObject x="268" y="189.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="t"></div></foreignObject>

                        <!-- Ee (cyan), Em (emerald), ET (amber stepped curve) -->
                        <polyline points="42.0,56.0 47.9,62.7 53.8,81.4 59.7,108.0 65.6,136.9 71.6,162.5 77.5,179.9 83.4,186.0 89.3,180.4 95.2,164.8 101.1,143.2 107.0,120.3 112.9,101.3 118.8,89.9 124.8,88.5 130.7,97.1 136.6,113.8 142.5,135.0 148.4,156.5 154.3,173.9 160.2,184.1 166.1,185.4 172.0,178.2 178.0,164.4 183.9,147.3 189.8,130.6 195.7,118.0 201.6,112.1 207.5,113.8 213.4,122.8 219.3,137.0 225.2,153.5 231.2,169.0 237.1,180.4 243.0,185.7 248.9,184.3 254.8,176.8 260.7,165.1 266.6,152.0 272.5,140.2 278.4,132.4 284.4,129.9 290.3,133.4 296.2,141.8 302.1,153.5 308.0,165.9" fill="none" stroke="#22d3ee" stroke-width="1.8" opacity="0.9"/>
                        <polyline points="42.0,186.0 47.9,179.3 53.8,161.3 59.7,136.2 65.6,109.9 71.6,87.9 77.5,74.9 83.4,73.4 89.3,83.5 95.2,102.9 101.1,127.4 107.0,152.2 112.9,172.2 118.8,183.9 124.8,185.3 130.7,176.9 136.6,160.8 142.5,141.0 148.4,121.9 154.3,107.4 160.2,100.6 166.1,102.7 172.0,113.2 178.0,129.7 183.9,148.7 189.8,166.5 195.7,179.6 201.6,185.7 207.5,184.0 213.4,175.2 219.3,161.7 225.2,146.5 231.2,133.0 237.1,124.0 243.0,121.3 248.9,125.3 254.8,135.1 260.7,148.6 266.6,163.0 272.5,175.4 278.4,183.5 284.4,186.0 290.3,182.6 296.2,174.4 302.1,163.5 308.0,152.2" fill="none" stroke="#34d399" stroke-width="1.8" opacity="0.9"/>
                        <polyline points="42.0,56.0 47.9,56.1 53.8,56.7 59.7,58.2 65.6,60.8 71.6,64.4 77.5,68.8 83.4,73.4 89.3,77.9 95.2,81.7 101.1,84.6 107.0,86.5 112.9,87.5 118.8,87.8 124.8,87.8 130.7,87.9 136.6,88.6 142.5,90.1 148.4,92.3 154.3,95.3 160.2,98.7 166.1,102.2 172.0,105.4 178.0,108.1 183.9,110.0 189.8,111.2 195.7,111.7 201.6,111.8 207.5,111.8 213.4,112.0 219.3,112.8 225.2,114.1 231.2,116.0 237.1,118.4 243.0,121.0 248.9,123.6 254.8,125.9 260.7,127.7 266.6,129.0 272.5,129.6 278.4,129.9 284.4,129.9 290.3,130.0 296.2,130.3 302.1,131.0 308.0,132.1" fill="none" stroke="#fbbf24" stroke-width="2.5"/>

                        <!-- Horizontal tangent plateau at T/2 and T -->
                        <circle cx="122.6" cy="87.8" r="2.8" fill="#fbbf24"/>
                        <circle cx="203.2" cy="111.8" r="2.8" fill="#fbbf24"/>
                        <line x1="122.6" y1="88" x2="122.6" y2="186" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
                        <line x1="203.2" y1="112" x2="203.2" y2="186" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
                        <line x1="203.2" y1="111.8" x2="225" y2="83" stroke="#fbbf24" stroke-width="1" stroke-dasharray="2,2"/>
                        <foreignObject x="181" y="68.8" width="106.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="dET/dt=0 (i=0)"></div></foreignObject>

                        <!-- ET drop indicator & ticks -->
                        <foreignObject x="82.6" y="188.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.68px;" data-svg-math="T/2"></div></foreignObject>
                        <foreignObject x="163.2" y="188.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.68px;" data-svg-math="T"></div></foreignObject>
                        <foreignObject x="243.8" y="188.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.68px;" data-svg-math="3T/2"></div></foreignObject>

                        <!-- Legend bottom -->
                        <text x="74" y="219" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">Ee</text>
                        <text x="148" y="219" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">Em</text>
                        <foreignObject x="206" y="208.1" width="88.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="\\text{ET} = Ee+Em"></div></foreignObject>

                        <!-- Right Panel: Oscillation Maintenance G (uG = k.i) + Waveforms -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="367" y="16.8" width="282.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Entretien} (u_G = k.i) \\&amp; \\text{regime entretenu}"></div></foreignObject>

                        <!-- Circuit schematic sub-area (x=362..474, y=46..216) -->
                        <polyline points="384,184 384,64 416,64" fill="none" stroke="#94a3b8" stroke-width="1.7"/>
                        <circle cx="384" cy="124" r="13" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>
                        <foreignObject x="344" y="115.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="G"></div></foreignObject>
                        <foreignObject x="344" y="139.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.49px;font-weight:700;" data-svg-math="u_G=k.i"></div></foreignObject>

                        <!-- Current arrow i on bottom wire -->
                        <line x1="406" y1="184" x2="394" y2="184" stroke="#34d399" stroke-width="1.8" marker-end="url(#arrP8Ax3G)"/>
                        <foreignObject x="360" y="186.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="i"></div></foreignObject>

                        <!-- Top Resistor R -->
                        <rect x="416" y="56" width="32" height="16" rx="2" fill="#0f172a" stroke="#fbbf24" stroke-width="1.6"/>
                        <foreignObject x="392" y="38.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="R"></div></foreignObject>
                        <polyline points="448,64 474,64 474,80" fill="none" stroke="#94a3b8" stroke-width="1.7"/>

                        <!-- Right Coil (L, r) -->
                        <path d="M 474 80 A 7 7 0 0 1 474 94 A 7 7 0 0 1 474 108 A 7 7 0 0 1 474 122" fill="none" stroke="#38bdf8" stroke-width="2"/>
                        <text x="462" y="104" fill="#7dd3fc" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">(L,r)</text>
                        <polyline points="474,122 474,184 438,184" fill="none" stroke="#94a3b8" stroke-width="1.7"/>

                        <!-- Bottom Capacitor C -->
                        <line x1="428" y1="172" x2="428" y2="196" stroke="#22d3ee" stroke-width="2.2"/>
                        <line x1="438" y1="172" x2="438" y2="196" stroke="#22d3ee" stroke-width="2.2"/>
                        <polyline points="384,184 428,184" fill="none" stroke="#94a3b8" stroke-width="1.7"/>
                        <foreignObject x="393" y="199.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="C"></div></foreignObject>

                        <!-- Mini wave sub-area (x=498..652, y=56..182) -->
                        <line x1="494" y1="126" x2="656" y2="126" stroke="#475569" stroke-width="1.2" marker-end="url(#arrP8Ax3)"/>
                        <line x1="498" y1="180" x2="498" y2="54" stroke="#475569" stroke-width="1.2" marker-end="url(#arrP8Ax3)"/>
                        <text x="494" y="61" fill="#67e8f9" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">uC</text>
                        <foreignObject x="606" y="129.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:7.68px;font-weight:700;" data-svg-math="t"></div></foreignObject>

                        <!-- Damped (k < RT) vs Sustained (k = RT) -->
                        <polyline points="498.0,82.0 502.8,87.3 507.6,99.1 512.4,115.1 517.2,132.1 522.1,146.9 526.9,157.2 531.7,161.2 536.5,158.7 541.3,150.5 546.1,138.4 550.9,124.8 555.8,112.2 560.6,102.9 565.4,98.3 570.2,98.9 575.0,104.3 579.8,113.3 584.6,124.0 589.4,134.5 594.2,142.8 599.1,147.6 603.9,148.2 608.7,144.8 613.5,138.3 618.3,130.0 623.1,121.4 627.9,114.2 632.8,109.5 637.6,108.1 642.4,109.9 647.2,114.6 652.0,120.9" fill="none" stroke="#f43f5e" stroke-width="1.7" stroke-dasharray="4,2"/>
                        <polyline points="498.0,82.0 502.8,86.0 507.6,97.4 512.4,114.1 517.2,132.9 522.1,150.4 526.9,163.5 531.7,169.7 536.5,167.8 541.3,158.3 546.1,142.8 550.9,124.3 555.8,106.0 560.6,91.4 565.4,83.2 570.2,82.8 575.0,90.4 579.8,104.5 584.6,122.5 589.4,141.2 594.2,157.1 599.1,167.3 603.9,169.9 608.7,164.4 613.5,151.9 618.3,134.6 623.1,115.7 627.9,98.8 632.8,86.8 637.6,82.0 642.4,85.3 647.2,96.1 652.0,112.4" fill="none" stroke="#22d3ee" stroke-width="2.2"/>

                        <foreignObject x="502.5" y="188.8" width="155.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.68px;font-weight:700;" data-svg-math="k = RT : \\text{entretenu} (T_{0})"></div></foreignObject>
                        <foreignObject x="508" y="205.8" width="144.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.68px;font-weight:700;" data-svg-math="k \\lt RT : \\text{amorti} (RLC)"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في تبدد الطاقة وصيانة الذبذبات (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">احذر إشارة uG، نسيان r، والمظهر السلمي!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. الخطأ في إشارة $u_G = k\\cdot i$ عند كتابة المعادلة التفاضلية:</b>
                      المولد يعمل في <b>اصطلاح مولد</b> ($u_G$ في نفس منحى $i$)، لذا $u_C + u_L + u_R = u_G \\implies u_C + L\\frac{di}{dt} + (R_T - k)i = 0$! وضع $+u_G$ مع الطرف الأيسر يُعطي إشارة $+k$ الخاطئة ويجعل شرط الصيانة مستحيلاً ($k = -R_T$)!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. نسيان مقاومة الوشيعة $r$ عند استغلال شرط الصيانة $k = R_T$:</b>
                      عند ضبط جهاز الصيانة حتى تصبح التذبذبات جيبية وسعها ثابت (عند قيمة حدية $k_0$)، تذكّر أن $k_0 = R_T = R + r$ وليس $R$ وحدها! ومنه نستنتج مقاومة الوشيعة: <b>$r = k_0 - R$</b>.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ إشارة الطاقة المبددة $E_J$ وإغفال $E_m$ خارج القمم:</b>
                      التغيّر $\\Delta E_T = E_T(t_2) - E_T(t_1)$ <b>سالب دوماً</b>، بينما الطاقة المبددة بمفعول جول <b>موجبة</b>: $E_J = |\\Delta E_T| = E_T(t_1) - E_T(t_2)$. وإذا لم تكن اللحظة $t_2$ ذروة أو قيعاً لـ $u_C$، فلا تنسَ حساب <b>$E_m = \\frac{1}{2}L i(t_2)^2$</b>!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. الخلط بين التناقص الأسي في $RC$ والتناقص السُّلّمي لـ $E_T(t)$ في $RLC$:</b>
                      منحنى $E_T(t)$ في دارة $RLC$ متناقص على شكل دَرَج (سُلّمي)، لأن $\\frac{dE_T}{dt} = -R_T i^2$ ينعدم لحظياً عند كل انعدام للتيار ($i = 0$ أي عند كل ذروة أو قيع لـ $u_C$)، ويبلغ التبدد ذروته حين ينعدم التوتر $u_C = 0$ ($|i| = I_{\\max}$).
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): الحصيلة الطاقية لتبدد جول في $RLC$، المنحنى السُّلّمي، والنسبة المبددة</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نفرّغ مكثفاً سعته $C = 20.0\\;\\mu\\text{F}$ مشحوناً بدئياً تحت توتر $E = 12.0\\text{ V}$ عبر وشيعة $(L = 0.20\\text{ H},\\; r = 4.2\\;\\Omega)$ وموصل أومي مقاومته $R = 5.0\\;\\Omega$. يُظهر نظام المسك في نظام شبه دوري أن القمة الموجبة الأولى بعد أصل التواريخ تبلغ $u_C(t_1) = +9.00\\text{ V}$ عند $t_1 = T \\approx 12.57\\text{ ms}$.<br/>
                      <b>1.</b> أثبت التعبير $\\frac{dE_T}{dt} = -R_T\\,i^2$ وفسّر طاقياً ظهور مماسات أفقية في منحنى $E_T(t)$ كل نصف شبه دور $\\frac{T}{2}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب الطاقة الكلية البدئية $E_T(0)$ والطاقة $E_T(t_1)$ ثم استنتج الطاقة المبددة بمفعول جول $E_J$ خلال شبه الدور الأول $[0, T]$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> حدّد النسبة المئوية للطاقة المبددة $\\frac{E_J}{E_T(0)}$ خلال هذا الدور. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. برهان $\\frac{dE_T}{dt} = -R_T i^2$ وتفسير المظهر السُّلّمي (0.75 ن):</b><br/>
                      • $E_T = \\frac{1}{2}C u_C^2 + \\frac{1}{2}L i^2 \\implies \\frac{dE_T}{dt} = C u_C\\frac{du_C}{dt} + L i\\frac{di}{dt} = i\\left(u_C + L\\frac{di}{dt}\\right)$.<br/>
                      • من قانون إضافية التوترات: $u_C + L\\frac{di}{dt} + (R+r)i = 0 \\implies u_C + L\\frac{di}{dt} = -R_T i \\implies$ <b>$\\frac{dE_T}{dt} = -R_T i^2 \\le 0$</b>.<br/>
                      • عند كل قمة أو قيع للتوتر ($t = n\\frac{T}{2}$)، تكون $i = C\\frac{du_C}{dt} = 0$، فينعدم $\\frac{dE_T}{dt} = 0$ مؤدياً لمماسات أفقية متتالية.</p>
                      <p><b>2. حساب $E_T(0)$ و$E_T(t_1)$ و$E_J$ (0.75 ن):</b><br/>
                      • عند $t=0$ ($i(0)=0$): $E_T(0) = \\frac{1}{2}C E^2 = \\frac{1}{2}(20.0\\times 10^{-6})(12.0)^2 =$ <b>$1.440\\text{ mJ}$</b>.<br/>
                      • عند الذروة $t_1 = T$ يكون $\\frac{du_C}{dt} = 0 \\implies i(t_1) = 0$ (فـ$E_m(t_1)=0$):<br/>
                      $E_T(t_1) = \\frac{1}{2}(20.0\\times 10^{-6})(9.00)^2 =$ <b>$0.810\\text{ mJ}$</b>.<br/>
                      • الطاقة المبددة بمفعول جول: $E_J = E_T(0) - E_T(t_1) = 1.440 - 0.810 =$ <b>$0.630\\text{ mJ}$</b>.</p>
                      <p><b>3. نسبة التبدد الطاقي (0.50 ن):</b><br/>
                      $\\frac{E_J}{E_T(0)} = \\frac{0.630}{1.440} = 0.4375 =$ <b>$43.75\\%$</b> (أو $43.8\\%$).</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (معيار د. الرياح): صيانة التذبذبات بـ $u_G = k\\cdot i$، تعيين $(r, L)$، وحصيلة قدرة المولد</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نركب على التوالي مع المكثف $C = 10.0\\;\\mu\\text{F}$ والوشيعة $(L, r)$ والموصل الأومي $R = 40.0\\;\\Omega$ جهاز صيانة يزوّد الدارة بتوتر $u_G(t) = k\\cdot i(t)$. نضبط $k$ تدريجياً حتى نحصل على نظام دوري جيبي مصان وسعه الثابت $U_m = 6.0\\text{ V}$ ودوره $T_0 = 2\\pi\\text{ ms} \\approx 6.28\\text{ ms}$ عند القيمة <b>$k = 55.0\\;\\Omega$</b>.<br/>
                      <b>1.</b> بتطبيق قانون إضافية التوترات، أثبت المعادلة التفاضلية التي يحققها $u_C(t)$ ثم استنتج قيمة المقاومة الداخلية $r$ للوشيعة. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب معامل التحريض الذاتي $L$ والشدة القصوى للتيار $I_m$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> أحسب الطاقة الكلية المخزنة $E_T$ في الدارة والقدرة القصوى $\\mathcal{P}_{G,\\max}$ التي يمنحها جهاز الصيانة (والطاقة $E_G$ الممنوحة خلال دور واحد $T_0$). <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة التفاضلية وقيمة $r$ (0.75 ن):</b><br/>
                      • إضافية التوترات (اصطلاح مولد لـ $G$ ومستقبل لـ $R, L, C$): $u_C + u_L + u_R = u_G$.<br/>
                      • مع $i = C\\frac{du_C}{dt}$ و$R_T = R+r$: <b>$\\frac{d^2 u_C}{dt^2} + \\frac{R+r-k}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$</b>.<br/>
                      • لصيانة التذبذبات جيبياً ينعدم حد الخمود: $R + r - k = 0 \\implies r = k - R = 55.0 - 40.0 =$ <b>$15.0\\;\\Omega$</b>.</p>
                      <p><b>2. معامل التحريض $L$ والشدة القصوى $I_m$ (0.75 ن):</b><br/>
                      • $T_0 = 2\\pi\\sqrt{LC} \\implies L = \\frac{T_0^2}{4\\pi^2 C} = \\frac{(2\\pi\\times 10^{-3})^2}{4\\pi^2 \\times 10.0\\times 10^{-6}} =$ <b>$0.100\\text{ H}$</b> ($100\\text{ mH}$).<br/>
                      • $I_m = U_m\\sqrt{\\frac{C}{L}} = 6.0\\sqrt{\\frac{10.0\\times 10^{-6}}{0.100}} = 6.0\\times 10^{-2}\\text{ A} =$ <b>$60.0\\text{ mA}$</b>.</p>
                      <p><b>3. الطاقة الكلية $E_T$ وقدرة/طاقة الصيانة (0.50 ن):</b><br/>
                      • $E_T = \\frac{1}{2}C U_m^2 = \\frac{1}{2}(10.0\\times 10^{-6})(6.0)^2 =$ <b>$0.180\\text{ mJ}$</b> (ثابتة!).<br/>
                      • القدرة القصوى الممنوحة من $G$: $\\mathcal{P}_{G,\\max} = u_{G,\\max} I_m = k\\,I_m^2 = 55.0\\times (0.060)^2 = 0.198\\text{ W} =$ <b>$198\\text{ mW}$</b>.<br/>
                      • وبما أن القيمة المتوسطة لـ $\\sin^2(\\omega_0 t)$ على دور هي $\\frac{1}{2}$، فإن الطاقة الممنوحة خلال دور واحد $T_0$ (التي تعوّض جول كلياً) هي $E_G = \\frac{1}{2}k I_m^2 T_0 = 0.099\\times 2\\pi\\times 10^{-3} \\approx$ <b>$0.622\\text{ mJ}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حساب $E_J$ من ذروتين، وتعيين $r$ عبر الصيانة!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    تتكون دارة $RLC$ متوالية من مكثف $C = 5.0\\;\\mu\\text{F}$ مشحون بدئياً تحت توتر $E = 8.0\\text{ V}$، وموصل أومي $R = 12.0\\;\\Omega$، ووشيعة $(L, r)$. في غياب الصيانة، ينخفض وسع $u_C$ بعد شبه دور واحد $T$ إلى $U_1 = 6.0\\text{ V}$. وعند إضافة جهاز صيانة $u_G = k\\cdot i$، نحصل على تذبذبات جيبية وسعها ثابت عند $k = 20.0\\;\\Omega$. احسب الطاقة المبددة بمفعول جول $E_J$ خلال $[0, T]$ والمقاومة الداخلية $r$ للوشيعة!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• في بداية الدور ونهايته ($i = 0$ عند القمتين)، تكون الطاقة مغنطيسية منعدمة ($E_m = 0$):<br/>
                      $E_T(0) = \\frac{1}{2}(5.0\\times 10^{-6})(8.0)^2 = 0.160\\text{ mJ}$، و$E_T(T) = \\frac{1}{2}(5.0\\times 10^{-6})(6.0)^2 = 0.090\\text{ mJ}$.<br/>
                      • الطاقة المبددة بمفعول جول: $E_J = E_T(0) - E_T(T) = 0.160 - 0.090 =$ <b>$0.070\\text{ mJ}$</b> ($70.0\\;\\mu\\text{J}$).<br/>
                      • شرط الصيانة: $k = R_T = R + r \\implies r = k - R = 20.0 - 12.0 =$ <b>$8.0\\;\\Omega$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
