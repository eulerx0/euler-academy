window.EulerAcademy.registerAxis('chem-09', 'c09-ax2', `

              <div class="space-y-6">
                <!-- 1. Esterification & Hydrolysis Equations, Characteristics, K, Kinetics & Yield Control -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. معادلتا الأسترة والحلمأة، التوازن الكيميائي $K$، السرعة الحجمية، والتحكم في المردود</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتان 98 و99</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚗️ أ) التفاعلان المتعاكسان، مميزاتهما، وثابتة التوازن $K$:</b>
                      $$\\text{R}-\\text{COOH} + \\text{R}'-\\text{OH} \\;\\underset{\\text{Hydrolyse}}{\\overset{\\text{Estérification}}{\\rightleftharpoons}}\\; \\text{R}-\\text{COO}-\\text{R}' + \\text{H}_2\\text{O}$$
                      • <b>المميزات التجريبية الثلاثة:</b> كل من الأسترة والحلمأة تحول <b>بطيء</b>، <b>محدود (غير كلي)</b>، و<b>لا حراري (Athermique)</b> ($\\Delta H \\approx 0$).<br/>
                      • <b>ثابتة التوازن $K$:</b> انتبه! <b>الماء $\\text{H}_2\\text{O}$ هنا ليس مذيباً بوفرة بل ناتج أو متفاعل، لذا يظهر إجبارياً في $Q_r$ و$K$:</b><br/>
                      $$K = Q_{r,\\text{éq}} = \\frac{[\\text{Ester}]_{\\text{éq}}[\\text{H}_2\\text{O}]_{\\text{éq}}}{[\\text{Acide}]_{\\text{éq}}[\\text{Alcool}]_{\\text{éq}}} = \\frac{n_{\\text{ester, éq}}\\cdot n_{\\text{H}_2\\text{O, éq}}}{n_{\\text{acide, éq}}\\cdot n_{\\text{alcool, éq}}}$$
                      (لاحظ اختزال الحجم الكلي $V$). في خليط بدئي متساوي المولات ($n_0, n_0$) للأسترة:<br/>
                      – كحول أولي ($1^\\circ$): <b>$K \\approx 4 \\implies r \\approx 67\\%$</b> (وحلمأته $K' = \\frac{1}{4} \\implies r' \\approx 33\\%$).<br/>
                      – كحول ثانوي ($2^\\circ$): $r \\approx 60\\%$؛ كحول ثالثي ($3^\\circ$): $r \\approx 5\\text{–}10\\%$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">⚡ ب) التتبع بالسرعة الحجمية والتحكم في السرعة وفي المردود $r$:</b>
                      • يُتتبّع التفاعل بتوزيع الخليط على أنابيب متماثلة (حمام مائي + السقي بالماء المثلج) ثم معايرة الحمض المتبقي لقياس $x(t)$ والسرعة الحجمية $v(t) = \\frac{1}{V}\\frac{dx}{dt}$ (تنعدم عند التوازن).<br/>
                      • <b>العاملان المؤثران على السرعة فقط (لا يغيّران $K$ ولا المردود $r$):</b><br/>
                      1) <b>رفع درجة الحرارة</b> (بما أن التحول لا حراري، لا تتغير $K$).<br/>
                      2) <b>إضافة حفاز</b> (أيونات $\\text{H}_3\\text{O}^+$ مثل $\\text{H}_2\\text{SO}_4$ المركز بكمية قليلة): يسرّع بلوغ نفس حالة التوازن.<br/>
                      • <b>العاملان اللذان يرفعان المردود $r = \\frac{x_{\\text{éq}}}{x_{\\max}}$ (بإزاحة التوازن $Q_r \\lt K$):</b><br/>
                      1) <b>إدخال أحد المتفاعلين بوفرة</b> (مثلاً $n_{\\text{alcool}} \\gg n_{\\text{acide}}$ لحمض متفاعل محدّ).<br/>
                      2) <b>إزالة أحد النواتج</b> تدريجياً (التقطير المستمر للإستر المتطاير أو حجز الماء).
                    </div>
                  </div>

                  <!-- SVG Diagram: Kinetic curves n_ester(t) for Normal vs Catalyst vs Excess vs Hydrolysis -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardEsterificationKineticsAndEquilibrium">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 منحنيات الأسترة والحلمأة $n_{\\text{ester}}(t)$: أثر الحفاز/الحرارة، الوفرة ($r \\gt 67\\%$)، وصنف الكحول</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$K = 4 (\\text{Alcool} 1er, r=67\\%) \\;\\mid\\; \\text{Catalyseur} = \\text{plus vite} \\;\\mid\\; \\text{Exces} = \\text{meilleur} r$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC9Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Kinetics n_ester(t) (x: 12..405) -->
                        <rect x="12" y="12" width="394" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="55" y="16.8" width="308.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Evolution} n_{ester}(t) / n_{0} (\\text{Alcool} 1er, K=4)"></div></foreignObject>

                        <!-- Axes -->
                        <line x1="44" y1="195" x2="380" y2="195" stroke="#475569" stroke-width="1.4" marker-end="url(#arrC9Ax2)"/>
                        <line x1="50" y1="205" x2="50" y2="42" stroke="#475569" stroke-width="1.4" marker-end="url(#arrC9Ax2)"/>
                        <foreignObject x="382" y="188.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:8.64px;" data-svg-math="t"></div></foreignObject>
                        <foreignObject x="-12" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="n/n_{0}"></div></foreignObject>

                        <!-- Asymptote 0.67 (y=108.3), 0.95 (y=72.2), 1.00 (y=65) -->
                        <line x1="50" y1="108.3" x2="372" y2="108.3" stroke="#fbbf24" stroke-width="1" stroke-dasharray="4,3"/>
                        <text x="42" y="111" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">0.67</text>
                        <line x1="50" y1="72.2" x2="372" y2="72.2" stroke="#34d399" stroke-width="1" stroke-dasharray="4,3"/>
                        <text x="42" y="67" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">1.0</text>

                        <!-- Excess reactant (green, reaches 0.945) -->
                        <polyline points="50.0,195.0 60.4,176.1 70.8,160.2 81.2,146.7 91.6,135.2 102.0,125.5 112.4,117.3 122.8,110.4 133.2,104.5 143.6,99.6 154.0,95.4 164.4,91.8 174.8,88.8 185.2,86.2 195.6,84.1 206.0,82.2 216.4,80.7 226.8,79.4 237.2,78.3 247.6,77.3 258.0,76.5 268.4,75.9 278.8,75.3 289.2,74.8 299.6,74.4 310.0,74.1 320.4,73.8 330.8,73.5 341.2,73.3 351.6,73.1 362.0,73.0" fill="none" stroke="#34d399" stroke-width="2.2"/>
                        <text x="275" y="64" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace">Exces reactif (r~95%)</text>

                        <!-- Catalyst/Heat (amber dashed, fast to 0.67) -->
                        <polyline points="50.0,195.0 60.4,168.4 70.8,149.9 81.2,137.2 91.6,128.3 102.0,122.2 112.4,117.9 122.8,114.9 133.2,112.9 143.6,111.5 154.0,110.5 164.4,109.8 174.8,109.4 185.2,109.0 195.6,108.8 206.0,108.6 216.4,108.5 226.8,108.5 237.2,108.4 247.6,108.4 258.0,108.3 268.4,108.3 278.8,108.3 289.2,108.3 299.6,108.3 310.0,108.3 320.4,108.3 330.8,108.3 341.2,108.3 351.6,108.3 362.0,108.3" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5,3"/>
                        <foreignObject x="116" y="127.1" width="104.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="\\text{Catalyseur} / T"></div></foreignObject>

                        <!-- Normal Esterification (cyan, slow to 0.67) -->
                        <polyline points="50.0,195.0 60.4,184.7 70.8,175.6 81.2,167.6 91.6,160.5 102.0,154.3 112.4,148.8 122.8,144.0 133.2,139.8 143.6,136.0 154.0,132.7 164.4,129.8 174.8,127.3 185.2,125.0 195.6,123.0 206.0,121.3 216.4,119.7 226.8,118.4 237.2,117.2 247.6,116.1 258.0,115.2 268.4,114.4 278.8,113.6 289.2,113.0 299.6,112.4 310.0,111.9 320.4,111.5 330.8,111.1 341.2,110.8 351.6,110.5 362.0,110.2" fill="none" stroke="#22d3ee" stroke-width="2.2"/>
                        <text x="275" y="128" fill="#67e8f9" font-size="8.2" font-weight="bold" font-family="monospace">Sans catalyseur (67%)</text>

                        <!-- Hydrolysis starting at (1, 1) -> goes down to 0.67 -->
                        <polyline points="50.0,65.0 60.4,70.2 70.8,74.7 81.2,78.7 91.6,82.2 102.0,85.3 112.4,88.0 122.8,90.5 133.2,92.6 143.6,94.4 154.0,96.1 164.4,97.5 174.8,98.8 185.2,99.9 195.6,100.9 206.0,101.8 216.4,102.6 226.8,103.3 237.2,103.9 247.6,104.4 258.0,104.9 268.4,105.3 278.8,105.6 289.2,105.9 299.6,106.2 310.0,106.5 320.4,106.7 330.8,106.9 341.2,107.0 351.6,107.2 362.0,107.3" fill="none" stroke="#c084fc" stroke-width="2"/>
                        <foreignObject x="152" y="77.8" width="167.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:7.68px;font-weight:700;" data-svg-math="\\text{Hydrolyse} (\\text{de} 1.0 \\to 0.67)"></div></foreignObject>

                        <!-- Right Panel: Alcohol Classes Bar Chart & K formula -->
                        <rect x="418" y="12" width="250" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="431" y="17.8" width="224.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Rendement equimolaire} (n_{0}, n_{0})"></div></foreignObject>
                        <line x1="430" y1="40" x2="656" y2="40" stroke="#334155" stroke-width="1"/>

                        <!-- 3 horizontal progress bars -->
                        <text x="436" y="68" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace">Alcool 1°</text>
                        <rect x="506" y="56" width="142" height="16" rx="4" fill="#0f172a" stroke="#334155"/>
                        <rect x="506" y="56" width="95" height="16" rx="4" fill="#22d3ee" fill-opacity="0.7"/>
                        <text x="615" y="68" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace">~67%</text>

                        <text x="436" y="106" fill="#6ee7b7" font-size="9" font-weight="bold" font-family="monospace">Alcool 2°</text>
                        <rect x="506" y="94" width="142" height="16" rx="4" fill="#0f172a" stroke="#334155"/>
                        <rect x="506" y="94" width="85" height="16" rx="4" fill="#34d399" fill-opacity="0.7"/>
                        <text x="615" y="106" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace">~60%</text>

                        <text x="436" y="144" fill="#fda4af" font-size="9" font-weight="bold" font-family="monospace">Alcool 3°</text>
                        <rect x="506" y="132" width="142" height="16" rx="4" fill="#0f172a" stroke="#334155"/>
                        <rect x="506" y="132" width="12" height="16" rx="4" fill="#f43f5e" fill-opacity="0.75"/>
                        <foreignObject x="530" y="133.1" width="61.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="~5-10\\%"></div></foreignObject>

                        <line x1="432" y1="166" x2="654" y2="166" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="444" y="175.1" width="198.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:8.16px;font-weight:700;" data-svg-math="K(1^\\circ) = 4 \\;\\mid\\; K'(\\text{Hydr}.) = 1/4"></div></foreignObject>
                        <foreignObject x="449" y="194.8" width="188.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.68px;" data-svg-math="\\mathrm{H_2O} \\text{obligatoire dans} K \\text{et} Q_r!"></div></foreignObject>
                        <foreignObject x="485.5" y="210.8" width="115.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.49px;" data-svg-math="r = x_{\\text{éq}} / x_{\\max}"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Lethal Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في الأسترة والحلمأة وتعيين المردود (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">لا تحذف الماء $\\text{H}_2\\text{O}$ ولا تنسَ معامل العينات!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. تعويض $[\\text{H}_2\\text{O}]$ بالواحد $1$ في تعبير $Q_r$ أو $K$:</b>
                      في تفاعلات حمض-قاعدة المائية كان الماء مذيباً فيُعوَّض بـ $1$. أما هنا فالخليط العضوي يخلو من مذيب مائي كبير: <b>الماء ناتج أو متفاعل ستوكيومتري يدخل بقيمته في $K = \\frac{n_{\\text{ester}}\\cdot n_{\\text{H}_2\\text{O}}}{n_{\\text{acide}}\\cdot n_{\\text{alcool}}}$</b>!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. إغفال معامل التوزيع $N$ عند معايرة أنابيب التقسيط:</b>
                      إذا وُزّع الخليط البدئي على $10$ أنابيب متماثلة، فعند معايرة أنبوب واحد حجمه المتبقّي يعطي $n_{\\text{acide, tube}}(t) = c_b V_{BE}$. لإيجاد الكمية الكلية أو التقدم الكلي يجب الضرب في $10$ (وإلا استنتج نسبة $n_{\\text{tube}}$ مباشرة من بداية الأنبوب الواحد!).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. حساب المردود $r$ بدلالة المتفاعل ذي الوفرة:</b>
                      دائماً <b>$x_{\\max} = \\min(n_{\\text{acide},0},\\; n_{\\text{alcool},0})$</b> (كمية مادة <b>المتفاعل المحد</b>)! فعند خلط $0.20\\text{ mol}$ حمض و $1.00\\text{ mol}$ كحول، $x_{\\max} = 0.20\\text{ mol}$ وليس $1.00\\text{ mol}$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. الخلط بين ما يغيّر السرعة وما يغيّر المردود $r$:</b>
                      <b>الحفاز $\\text{H}_3\\text{O}^+$ ودرجة الحرارة</b> يسرّعان الوصول للتوازن فقط دون زيادة $r$ (لأن التفاعل لا حراري $\\Delta H\\approx 0$). لرفع $r$ يجب <b>وفرة متفاعل</b> أو <b>إزالة ناتج</b>!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): التتبع بالمعايرة في أنابيب مجمعة وحساب $x(t)$ و$K$ والمردود $r$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نحضّر خليطاً بدئياً يضم $n_1 = 0.30\\text{ mol}$ من حمض الإيثانويك و$n_2 = 0.30\\text{ mol}$ من الميثانول، ونوزعه بالتساوي على <b>10 أنابيب</b> اختبار مسدودة توضع في حمام مائي عند $80^\\circ\\text{C}$. عند اللحظة $t = 20\\text{ min}$ نسقي أنبوباً واحداً بالماء المثلج ونعاير الحمض المتبقي بمحلول هيدروكسيد الصوديوم تركيزه $c_b = 0.50\\text{ mol/L}$ فنصل للتكافؤ عند $V_{BE} = 36.0\\text{ mL}$، وعند التوازن يصبح حجم التكافؤ لأنبوب واحد $V_{BE,\\text{éq}} = 20.0\\text{ mL}$.<br/>
                      <b>1.</b> لماذا نوزع الخليط على أنابيب مسدودة وما دور السقي بالماء المثلج؟ <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> أوجد التقدم الكلي $x$ للتفاعل عند $t = 20\\text{ min}$ ثم عند التوازن. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب ثابتة التوازن $K$ ومردود التفاعل $r$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الأحتياطات التجريبية (0.50 ن):</b><br/>
                      • تسد الأنابيب لمنع تبخر المتفاعلات والنواتج؛ والسقي بالماء المثلج يُوقف التفاعل لحظياً (تثبيت التركيب الكيميائي قبل المعايرة).</p>
                      <p><b>2. التقدم الكلي $x(20\\text{ min})$ و$x_{\\text{éq}}$ (0.75 ن):</b><br/>
                      • في كل أنبوب واحد البداية هي $n_0' = \\frac{0.30}{10} = 0.030\\text{ mol}$ من كل متفاعل.<br/>
                      • معادلة المعايرة: $\\text{CH}_3\\text{COOH} + \\text{HO}^- \\to \\text{CH}_3\\text{COO}^- + \\text{H}_2\\text{O}$.<br/>
                      • عند $t = 20\\text{ min}$: كمية الحمض المتبقية في الأنبوب $n_{\\text{tube}} = c_b V_{BE} = 0.50\\times 0.036 = 0.018\\text{ mol} \\implies x_{\\text{tube}} = 0.030 - 0.018 = 0.012\\text{ mol}$. إذن التقدم الكلي للخليط هو $x = 10\\,x_{\\text{tube}} =$ <b>$0.120\\text{ mol}$</b>.<br/>
                      • عند التوازن: $n_{\\text{tube, éq}} = 0.50\\times 0.020 = 0.010\\text{ mol} \\implies x_{\\text{tube, éq}} = 0.020\\text{ mol} \\implies$ <b>$x_{\\text{éq}} = 0.200\\text{ mol}$</b>.</p>
                      <p><b>3. ثابتة التوازن $K$ والمردود $r$ (0.75 ن):</b><br/>
                      • عند التوازن للخليط الكلي: $n_{\\text{ester,éq}} = n_{\\text{H}_2\\text{O,éq}} = 0.200\\text{ mol}$ و $n_{\\text{acide,éq}} = n_{\\text{alcool,éq}} = 0.100\\text{ mol}$.<br/>
                      • $K = \\frac{0.200\\times 0.200}{0.100\\times 0.100} =$ <b>$4.00$</b> (يؤكد أن الميثانول كحول أولي $1^\\circ$).<br/>
                      • المردود: $x_{\\max} = 0.30\\text{ mol} \\implies r = \\frac{x_{\\text{éq}}}{x_{\\max}} = \\frac{0.200}{0.300} \\approx$ <b>$66.7\\%$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): إزاحة التوازن برفع كمية الكحول الأولي مع ثبات $K = 4.0$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نخلط الآن $n_1 = 0.20\\text{ mol}$ من حمض الإيثانويك مع وفرة $n_2 = 1.00\\text{ mol}$ من الإيثانول (بإضافة قطرات من $\\text{H}_2\\text{SO}_4$ المركز).<br/>
                      <b>1.</b> ما دور $\\text{H}_2\\text{SO}_4$ في هذه التجربة، وهل يُغيّر قيمة $K = 4.0$؟ <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> أوجد التقدم النهائي $x_{\\text{éq}}$ والمردود الجديد $r'$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. دور الحفاز (0.50 ن):</b> أيونات $\\text{H}_3\\text{O}^+$ الناتجة عن حمض الكبريتيك تلعب دور <b>حفاز (Catalyseur)</b>: تسرّع بلوغ حالة التوازن فقط دون تغيير $K = 4.0$.</p>
                      <p><b>2. التقدم النهائي والمردود المرتفع (1.00 ن):</b><br/>
                      • المتفاعل المحد هو الحمض ($x_{\\max} = 0.20\\text{ mol}$). عند التوازن: $K = \\frac{x_{\\text{éq}}^2}{(0.20 - x_{\\text{éq}})(1.00 - x_{\\text{éq}})} = 4.0$.<br/>
                      • بالنشر: $x_{\\text{éq}}^2 = 4(0.20 - 1.20 x_{\\text{éq}} + x_{\\text{éq}}^2) \\implies 3 x_{\\text{éq}}^2 - 4.80 x_{\\text{éq}} + 0.80 = 0$.<br/>
                      • المميز: $\\Delta = (-4.80)^2 - 12(0.80) = 13.44$؛ نقبل الجذر الفيزيائي الأصغر من $0.20$:<br/>
                      $x_{\\text{éq}} = \\frac{4.80 - \\sqrt{13.44}}{6} \\approx$ <b>$0.189\\text{ mol}$</b>.<br/>
                      • المردود الجديد: <b>$r' = \\frac{0.189}{0.200} = 94.5\\%$</b> (ارتفع المردود بفضل وفرة الكحول!).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">معيار التطور التلقائي $Q_{r,i}$ لخليط بدئي يضم الأنواع الأربعة!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نمزج في حوجلة في نفس اللحظة: $0.30\\text{ mol}$ من حمض كربوكسيلي، و$0.30\\text{ mol}$ من كحول أولي، و$0.30\\text{ mol}$ من الإستر الموافق، و$0.30\\text{ mol}$ من الماء (ثابتة التوازن للأسترة $K = 4.0$).<br/>
                    1) في أي منحىً تتطور المجموعة تلقائياً؟<br/>
                    2) احسب كمية مادة الإستر المتكونة في نهاية التطور عند التوازن!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• خارج التفاعل البدئي في منحى الأسترة: $Q_{r,i} = \\frac{0.30\\times 0.30}{0.30\\times 0.30} = 1.0 \\lt K = 4.0$.<br/>
                      • وبما أن $Q_{r,i} \\lt K$، تتطور المجموعة تلقائياً في <b>المنحى المباشر (منحى الأسترة)</b>.<br/>
                      • عند التوازن ($x_{\\text{éq}}$ تقدم إضافي نحو الأسترة): $\\frac{(0.30 + x_{\\text{éq}})^2}{(0.30 - x_{\\text{éq}})^2} = 4.0 \\implies \\frac{0.30 + x_{\\text{éq}}}{0.30 - x_{\\text{éq}}} = 2.0 \\implies x_{\\text{éq}} = 0.10\\text{ mol}$.<br/>
                      • ومنه الكمية النهائية للإستر عند التوازن هي $0.30 + 0.10 =$ <b>$0.40\\text{ mol}$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
