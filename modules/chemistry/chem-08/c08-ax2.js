window.EulerAcademy.registerAxis('chem-08', 'c08-ax2', `

              <div class="space-y-6">
                <!-- 1. Quantitative Stoichiometry & Industrial Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. الدراسة الكمية للتحليل الكهربائي ($n(e^-) = \\frac{I\\cdot\\Delta t}{F}$) وتطبيقاته الصناعية</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 96</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚖️ أ) الحصيلة المادية وربط التقدم $x$ بكمية الكهرباء $Q$:</b>
                      عند مرور تيار كهربائي شدته ثابتة $I$ خلال مدة $\\Delta t$، تكون كمية الكهرباء المارة وكمية مادة الإلكترونات المتبادلة:<br/>
                      $$Q = I \\cdot \\Delta t = n(e^-) \\cdot F \\qquad \\Longrightarrow \\qquad n(e^-) = \\frac{I \\cdot \\Delta t}{F}$$
                      حيث ثابتة فاراداي $F = N_A \\cdot e \\approx 9.65\\times 10^4\\text{ C}\\cdot\\text{mol}^{-1}$.<br/>
                      • من نصف معادلة <b>إلكترود واحد فقط</b> ($M^{z+} + z\\,e^- \\rightleftharpoons M$ مثلاً)، نستخرج العلاقة الستوكيومترية <b>$n(e^-) = z \\cdot x$</b> ومنها نحسب:<br/>
                      — <b>الكتلة المتوضعة أو المتآكلة:</b> $\\Delta m = \\pm n(M)\\cdot M = \\pm \\frac{I\\cdot\\Delta t}{z\\,F} M$.<br/>
                      — <b>سُمك الطبقة الفلزية المترسبة على مساحة $S$:</b> $V = S\\cdot e = \\frac{\\Delta m}{\\rho} \\implies e = \\frac{I\\cdot\\Delta t\\cdot M}{z\\cdot F\\cdot\\rho\\cdot S}$.<br/>
                      — <b>حجم الغاز المتصاعد:</b> $V(\\text{gaz}) = n(\\text{gaz})\\cdot V_m = \\frac{I\\cdot\\Delta t}{z_{\\text{gaz}}\\,F} V_m$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🏭 ب) التطبيقات الصناعية الثلاثة في المقرر (2BAC PC):</b>
                      1) <b>طلاء الفلزات وحمايتها (Galvanoplastie):</b> نربط القطعة المراد طلاؤها دوماً بالـ <b>كاثود ($\\ominus$)</b> ليترسب الفلز فوقها ($M^{n+} + n e^- \\rightleftharpoons M(s)$)، وغالباً نضع أنوداً قابلاً للتآكل من نفس الفلز لتعويض الأيونات.<br/>
                      2) <b>تنقية الفلزات (Affinage électrolytique):</b> يشكّل الفلز غير النقي (كالنحاس) <b>الأنود ($\\oplus$)</b> حيث يتأكسد ويدخل المحلول، ثم يترسب نقياً على <b>الكاثود ($\\ominus$)</b> بينما تترسب الشوائب النبيلة (الذهب والفضة) كأسفلت أنودي.<br/>
                      3) <b>شحن المركمات (Recharge d'un accumulateur):</b> مثل مركم الرصاص ($\\text{Pb}/\\text{PbO}_2$)؛ أثناء <b>التفريغ</b> يعمل كعمود تلقائي، وأثناء <b>الشحن</b> نوصله بمولد يفرض تياراً في قطبه الموجب لتنقلب التفاعلات القسرية وتُستعاد $\\text{Pb}$ و$\\text{PbO}_2$ وحمضيته!
                    </div>
                  </div>

                  <!-- SVG Diagram: Electroplating + Gas Volume 2:1 / Accumulator Cycle -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardElectrolysisQuantitativeApps">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🏭 التطبيقات الكمية للتحليل الكهربائي: الطلاء الكهربائي ($e = \\frac{m}{\\rho S}$)، نسبة غازي الماء ($2:1$)، وشحن المركم</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$n(e^-) = I.dt / F \\;\\mid\\; \\text{Galvanoplastie}: \\text{Objet} = \\text{Cathode} (-)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC8Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrC8Ax2G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                          <marker id="arrC8Ax2R" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Galvanoplastie Plating -->
                        <rect x="12" y="12" width="322" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="41.5" y="16.8" width="263.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Galvanoplastie} (\\text{Depot sur Cathode} -)"></div></foreignObject>

                        <!-- Top Generator G (+ on LEFT, - on RIGHT) -->
                        <circle cx="173" cy="54" r="13" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>
                        <foreignObject x="133" y="45.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="G"></div></foreignObject>
                        <foreignObject x="111" y="38.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.6px;font-weight:700;" data-svg-math="+"></div></foreignObject>
                        <foreignObject x="155" y="38.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="-"></div></foreignObject>
                        <polyline points="160,54 96,54 96,112" fill="none" stroke="#94a3b8" stroke-width="1.7"/>
                        <polyline points="186,54 250,54 250,112" fill="none" stroke="#94a3b8" stroke-width="1.7"/>

                        <!-- Beaker -->
                        <rect x="40" y="122" width="266" height="68" rx="6" fill="rgba(34,211,238,0.08)" stroke="#475569" stroke-width="1.3"/>
                        <!-- Soluble anode M -->
                        <rect x="89" y="112" width="14" height="68" rx="2" fill="#fb7185" fill-opacity="0.3" stroke="#fda4af" stroke-width="1.5" stroke-dasharray="3,2"/>
                        <foreignObject x="15" y="95.1" width="86.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.87px;font-weight:700;" data-svg-math="\\text{Anode} M(+)"></div></foreignObject>

                        <!-- Target object coated at Cathode (-) -->
                        <rect x="242" y="112" width="16" height="68" rx="2" fill="#22d3ee" fill-opacity="0.45" stroke="#67e8f9" stroke-width="2"/>
                        <foreignObject x="252" y="95.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.87px;font-weight:700;" data-svg-math="\\text{Objet} (-)"></div></foreignObject>

                        <!-- Cations flowing right -->
                        <foreignObject x="122" y="137.1" width="102.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="M^n+ \\to \\text{depot}"></div></foreignObject>
                        <line x1="126" y1="158" x2="220" y2="158" stroke="#22d3ee" stroke-width="1.6" marker-end="url(#arrC8Ax2)"/>

                        <!-- Formula block cleanly below beaker -->
                        <foreignObject x="94" y="195.1" width="158.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.87px;font-weight:700;" data-svg-math="dm = (I.dt / (z.F)) . M"></div></foreignObject>
                        <foreignObject x="77" y="211.1" width="192.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.87px;font-weight:700;" data-svg-math="\\text{Epaisseur}: e = dm / (\\rho . S)"></div></foreignObject>

                        <!-- Right Panel: Gas Volume Ratio 2:1 & Accumulator Recharge -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="402.5" y="16.8" width="211.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="Gaz (H2/O2 = 2:1) \\&amp; \\text{Recharge}"></div></foreignObject>

                        <!-- Upper bar comparison V(H2) vs V(O2) -->
                        <rect x="364" y="42" width="288" height="84" rx="8" fill="rgba(2,6,23,0.7)" stroke="#334155" stroke-width="1"/>
                        <rect x="386" y="54" width="26" height="54" rx="3" fill="rgba(34,211,238,0.28)" stroke="#22d3ee" stroke-width="1.6"/>
                        <foreignObject x="359" y="109.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.68px;font-weight:700;" data-svg-math="\\mathrm{H_2} (z=2)"></div></foreignObject>
                        <rect x="444" y="81" width="26" height="27" rx="3" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" stroke-width="1.6"/>
                        <foreignObject x="417" y="109.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="\\mathrm{O_2} (z=4)"></div></foreignObject>

                        <foreignObject x="500" y="57.1" width="128.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="V(\\mathrm{H_2}) = 2 . V(\\mathrm{O_2})"></div></foreignObject>
                        <foreignObject x="503" y="76.8" width="122.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="n(\\mathrm{H_2}) = n(e^-) / 2"></div></foreignObject>
                        <foreignObject x="503" y="92.8" width="122.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="n(\\mathrm{O_2}) = n(e^-) / 4"></div></foreignObject>

                        <!-- Lower Accumulator Cycle -->
                        <rect x="364" y="138" width="288" height="82" rx="8" fill="rgba(2,6,23,0.7)" stroke="#334155" stroke-width="1"/>
                        <rect x="376" y="160" width="90" height="36" rx="6" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.4"/>
                        <text x="421" y="176" fill="#6ee7b7" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">Decharge</text>
                        <text x="421" y="189" fill="#a7f3d0" font-size="7.5" font-family="monospace" text-anchor="middle">(Pile)</text>

                        <rect x="548" y="160" width="92" height="36" rx="6" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="1.4"/>
                        <text x="594" y="176" fill="#fda4af" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">Recharge</text>
                        <text x="594" y="189" fill="#fecdd3" font-size="7.5" font-family="monospace" text-anchor="middle">(Electrolyse)</text>

                        <line x1="472" y1="166" x2="540" y2="166" stroke="#34d399" stroke-width="1.6" marker-end="url(#arrC8Ax2G)"/>
                        <text x="506" y="157" fill="#6ee7b7" font-size="7.5" font-family="monospace" text-anchor="middle">Spontane</text>
                        <line x1="540" y1="192" x2="472" y2="192" stroke="#f43f5e" stroke-width="1.6" marker-end="url(#arrC8Ax2R)"/>
                        <foreignObject x="466" y="200.5" width="80.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.2px;" data-svg-math="\\text{Force} (+)"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في الحساب الكمي للتحليل الكهربائي (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">احذر المعامل z والتحويلات الهندسية!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. ربط القطعة المراد طلاؤها بالأنود ($\\oplus$) خطأً:</b>
                      الفلز يترسب نتيجة اختزال كاتيوناته ($M^{n+} + n e^- \\rightleftharpoons M(s)$)؛ لذا توضع القطعة <b>دائماً في الكاثود ($\\ominus$)</b>! وضعها في الأنود سيؤدي إلى تأكسدها وتآكلها لا طلاؤها!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. فخ تساوي حجوم غازي الماء ($\\text{H}_2$ و$\\text{O}_2$):</b>
                      لإنتاج مول واحد من $\\text{H}_2$ نحتاج $2\\text{ mol}$ إلكترون ($z=2$)، بينما لإنتاج مول واحد من $\\text{O}_2$ نحتاج $4\\text{ mol}$ إلكترون ($z=4$)! إذن عند نفس كمية الكهرباء: <b>$V(\\text{H}_2) = 2\\,V(\\text{O}_2)$</b> دوماً!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ مضاعفة $n(e^-)$ عند قراءة معادلة إلكترود مضاعفة:</b>
                      مقدار $n(e^-) = \\frac{I\\cdot\\Delta t}{F}$ يُستغل انطلاقاً من معادلة <b>إلكترود واحد فقط</b>: احسب $x = \\frac{n(e^-)}{z_{\\text{éq}}}$ أو اربط مباشرة المعاملين (مثلاً في تفاعل $4e^-$, مول واحد من $\\text{O}_2$ يقابله $4$ مول إلكترون).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. أخطاء تحويل وحدات السُّمك $e$ والمدة الزمنية $\\Delta t$:</b>
                      حوّل الدقائق والساعات إلى ثوانٍ ($1\\text{ min}=60\\text{ s},\\; 1\\text{ h}=3600\\text{ s}$). ولحساب $e = \\frac{m}{\\rho \\cdot S}$: إذا كانت $S$ بالـ $\\text{cm}^2$ و$\\rho$ بالـ $\\text{g}\\cdot\\text{cm}^{-3}$ و$m$ بالـ $\\text{g}$ فإن $e$ يخرج بالـ $\\text{cm}$ ($1\\text{ cm} = 10^4\\;\\mu\\text{m}$).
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): الطلاء الكهربائي لميدالية بالفضة ($\\text{Argenture}$) وحساب السُّمك $e$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نريد طلاء ميدالية معدنية مساحتها الكلية $S = 40.0\\text{ cm}^2$ بطبقة متجانسة من الفضة ($\\text{Ag}$) في محلول نترات الفضة ($\\text{Ag}^+ + \\text{NO}_3^-$)، باستعمال صفيحة من الفضة النقية كإلكترود ثانٍ وتيار مستمر شدته $I = 0.965\\text{ A}$ خلال $\\Delta t = 50.0\\text{ min}$. نعطي: $M(\\text{Ag}) = 108\\text{ g}\\cdot\\text{mol}^{-1}$، الكتلة الحجمية $\\rho = 10.5\\text{ g}\\cdot\\text{cm}^{-3}$، و$F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$.<br/>
                      <b>1.</b> بأي قطب للمولد يجب ربط الميدالية، وما دور صفيحة الفضة في القطب الآخر؟ <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> احسب كتلة الفضة $m(\\text{Ag})$ المتوضعة على الميدالية. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> استنتج سُمك طبقة الفضة $e$ بالميكرومتر ($\\mu\\text{m}$)، وهل يتغير التركيز $[\\text{Ag}^+]$؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الربط وتفاعلا الإلكترودين (0.50 ن):</b><br/>
                      • يجب ربط الميدالية بالقطب <b>السالب ($\\ominus$ — الكاثود)</b> لتستقبل اختزال الكاتيونات: $\\text{Ag}^+(aq) + e^- \\rightleftharpoons \\text{Ag}(s)$.<br/>
                      • صفيحة الفضة تُربط بالقطب الموجب ($\\oplus$ — أنود قابل للتآكل): $\\text{Ag}(s) \\rightleftharpoons \\text{Ag}^+(aq) + e^-$ لتعويض $[\\text{Ag}^+]$ باستمرار.</p>
                      <p><b>2. كتلة الفضة المتوضعة (0.75 ن):</b><br/>
                      • $n(e^-) = \\frac{I\\cdot\\Delta t}{F} = \\frac{0.965 \\times (50.0 \\times 60)}{96\\,500} = \\frac{2895}{96\\,500} = 0.0300\\text{ mol}$.<br/>
                      • من $\\text{Ag}^+ + e^- \\rightleftharpoons \\text{Ag}$ ($z = 1$): $n(\\text{Ag}) = n(e^-) = 0.0300\\text{ mol} \\implies$ <b>$m(\\text{Ag}) = 0.0300 \\times 108 = 3.24\\text{ g}$</b>.</p>
                      <p><b>3. السُّمك $e$ وتطور $[\\text{Ag}^+]$ (0.75 ن):</b><br/>
                      • $V = \\frac{m}{\\rho} = \\frac{3.24}{10.5} \\approx 0.3086\\text{ cm}^3 \\implies e = \\frac{V}{S} = \\frac{0.3086}{40.0} = 7.714\\times 10^{-3}\\text{ cm} =$ <b>$77.1\\;\\mu\\text{m}$</b>.<br/>
                      • لا يتغير التركيز $[\\text{Ag}^+]$ لأن كمية الأيونات المستهلكة كاثودياً تعوَّض كلياً بتآكل الأنود الفضي.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (معيار د. الرياح): شحن مركم الرصاص ($\\text{Pb}/\\text{PbO}_2$) واسترجاع الحمضية</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      أثناء شحن مركم الرصاص المغمور في حجم $V = 1.00\\text{ L}$ من حمض الكبريتيك، نفرض تياراً ثابتاً $I = 3.86\\text{ A}$ خلال $\\Delta t = 25.0\\text{ min}$ فتتحوّل كبريتات الرصاص الصلبة $\\text{PbSO}_4(s)$ حسب:<br/>
                      • بجوار القطب السالب: $\\text{PbSO}_4(s) + 2e^- \\rightleftharpoons \\text{Pb}(s) + \\text{SO}_4^{2-}(aq)$<br/>
                      • بجوار القطب الموجب: $\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(\\ell) \\rightleftharpoons \\text{PbO}_2(s) + \\text{SO}_4^{2-}(aq) + 4\\text{H}^+(aq) + 2e^-$<br/>
                      نعطي: $M(\\text{PbO}_2) = 239\\text{ g}\\cdot\\text{mol}^{-1}$ و$F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$.<br/>
                      <b>1.</b> اكتب المعادلة الحصيلة لتفاعل الشحن وبين لماذا يرتفع تركيز الحمض أثناء الشحن. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> حدّد الأنود والكاثود أثناء الشحن، ثم احسب كتلة $\\text{PbO}_2$ المتكونة والزيادة في التركيز $\\Delta[\\text{H}^+]$. <span class="text-emerald-400 font-mono">(1.25 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة الحصيلة وتفسير الحمضية (0.75 ن):</b><br/>
                      $2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(\\ell) \\longrightarrow \\text{Pb}(s) + \\text{PbO}_2(s) + 4\\text{H}^+(aq) + 2\\text{SO}_4^{2-}(aq)$ (بسهم واحد!).<br/>
                      يرتفع $[\\text{H}^+]$ (فينخفض $pH$) لأن تفاعل الشحن القسري يُحرّر أيونات الأوكسونيوم/البروتونات $4\\text{H}^+$ في المحلول.</p>
                      <p><b>2. الإلكترودان والحصيلة الكمية (1.25 ن):</b><br/>
                      • يحدث اختزال بجوار السالب فهو <b>الكاثود ($\\ominus$)</b>، وتحدث أكسدة بجوار الموجب فهو <b>الأنود ($\\oplus$)</b>.<br/>
                      • $n(e^-) = \\frac{I\\cdot\\Delta t}{F} = \\frac{3.86 \\times (25.0\\times 60)}{96\\,500} = \\frac{5790}{96\\,500} = 0.0600\\text{ mol}$.<br/>
                      • في كل نصف معادلة $n(e^-) = 2 x \\implies x = 0.0300\\text{ mol}$.<br/>
                      • كتلة $\\text{PbO}_2$: $m = x \\cdot M = 0.0300 \\times 239 =$ <b>$7.17\\text{ g}$</b>؛ وتزداد $[\\text{H}^+]$ بمقدار $\\frac{4x}{V} = \\frac{0.120}{1.00} =$ <b>$+0.120\\text{ mol}\\cdot\\text{L}^{-1}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حساب حجمي غازي الماء $\\text{H}_2$ و$\\text{O}_2$ وتجنب فخ التساوي!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نجري تحليلاً كهربائياً للماء المحمّض بحمض الكبريتيك ($V_m = 24.0\\text{ L}\\cdot\\text{mol}^{-1},\\; F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$) بتيار شدته الثابتة $I = 1.93\\text{ A}$ خلال $\\Delta t = 2500\\text{ s}$. احسب حجم ثنائي الهيدروجين $V(\\text{H}_2)$ وحجم ثنائي الأوكسجين $V(\\text{O}_2)$ بالميلي لتر ($\\text{mL}$) ثم الحجم الغازي الكلي المنطلق، محدداً الإلكترود الخاص بكل غاز!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• كمية الإلكترونات المتبادلة: $n(e^-) = \\frac{I\\cdot\\Delta t}{F} = \\frac{1.93 \\times 2500}{96\\,500} = \\frac{4825}{96\\,500} = 0.0500\\text{ mol}$.<br/>
                      • عند <b>الكاثود ($\\ominus$)</b> ($2\\text{H}^+ + 2e^- \\rightleftharpoons \\text{H}_2$، $z=2$): $n(\\text{H}_2) = \\frac{0.0500}{2} = 0.0250\\text{ mol} \\implies$ <b>$V(\\text{H}_2) = 0.0250 \\times 24.0 = 0.600\\text{ L} = 600\\text{ mL}$</b>.<br/>
                      • عند <b>الأنود ($\\oplus$)</b> ($2\\text{H}_2\\text{O} \\rightleftharpoons \\text{O}_2 + 4\\text{H}^+ + 4e^-$، $z=4$): $n(\\text{O}_2) = \\frac{0.0500}{4} = 0.0125\\text{ mol} \\implies$ <b>$V(\\text{O}_2) = 0.0125 \\times 24.0 = 0.300\\text{ L} = 300\\text{ mL}$</b>.<br/>
                      • الحجم الغازي الكلي: $V_{\\text{tot}} = 600 + 300 =$ <b>$900\\text{ mL}$</b> (تتحقق دائماً $V(\\text{H}_2) = 2 V(\\text{O}_2)$!).</p>
                    </div>
                  </details>
                </div>
              </div>

`);
