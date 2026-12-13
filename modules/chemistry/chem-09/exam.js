window.EulerAcademy.registerExam('chem-09', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°9 Chimie (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°9 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°9 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في الكيمياء العضوية (الأسترة والحلمأة): المجموعات والتسمية، التتبع بالمعايرة في أنابيب التقسيط، إزاحة التوازن، والخليط الرباعي $Q_{r,i}$
              </h3>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 font-bold">
                المدة: ساعة ونصف (1h30)
              </span>
              <span class="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">
                النقطة: 20.00 / 20
              </span>
            </div>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">
            <b>توجيهات صارمة (2BAC PC):</b> نعطي الكتل المولية الذرية: $M(\\text{C})=12,\\; M(\\text{H})=1,\\; M(\\text{O})=16\\text{ g}\\cdot\\text{mol}^{-1}$. تُكتب معادلتا الأسترة والحلمأة بسهمين ($\\rightleftharpoons$)، ويُدرَج الماء $\\text{H}_2\\text{O}$ إجبارياً في تعبير $Q_r$ و$K$. التسميات محصورة في نطاق 5 ذرات كربون على الأكثر.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): المجموعات المميزة، تفكيك الإسترات المقلوبة، وكتلة مولية $M = 102\\text{ g/mol}$</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-2 leading-relaxed">
                <li>تعرّف على المجموعة المميزة والفصيلة الكيميائية لكل نوع من الأنواع الأربعة: $(A):\\; \\text{CH}_3-\\text{CH}(\\text{OH})-\\text{CH}_3$، و$(B):\\; \\text{H}-\\text{COOH}$، و$(C):\\; \\text{CH}_3-\\text{CH}_2-\\text{O}-\\text{CO}-\\text{CH}_3$، و$(D):\\; \\text{CH}_3-\\text{CO}-\\text{O}-\\text{CO}-\\text{CH}_3$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>أعطِ الاسم النظامي (IUPAC) لكل من $(A)$ و$(B)$ و$(C)$، ثم حدّد صنف الكحول $(A)$ مع التعليل. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>اكتب الصيغة نصف المنشورة والاسم النظامي للإستر $(E_1)$ الناتج عن تفاعل $(A)$ مع $(B)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>إستر مشبع $(E_2)$ كتلته المولية $M = 102\\text{ g/mol}$ يعطي عند حلمأته كحولاً أولياً غير متفرع به ذرتا كربون: أوجد صيغته الإجمالية واسمه النظامي. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.00 نقط): التتبع بالمعايرة في أنابيب التقسيط، السرعة الحجمية $v(t)$، وثابتة التوازن $K$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نمزج عند درجة حرارة ثابتة $n_1 = 0.36\\text{ mol}$ من حمض البروبانويك مع $n_2 = 0.36\\text{ mol}$ من الإيثانول (الحجم الكلي للخليط $V = 40.0\\text{ mL}$)، ثم نوزّع الخليط بالتساوي على <b>6 أنابيب</b> اختبار مسدودة توضع في حمام مائي. عند كل لحظة، نسقي أنبوباً واحداً بالماء المثلج ونعاير الحمض المتبقي بمحلول الصودا $(\\text{Na}^+ + \\text{HO}^-)$ تركيزه $c_b = 1.00\\text{ mol/L}$.<br/>
                    يمثل المنحنى جانبه تطور التقدم الكلي $x(t)$ للخليط، ونقيس حجم التكافؤ لأنبوب واحد عند $t_1 = 6.9\\text{ min}$: $V_{BE}(t_1) = 40.0\\text{ mL}$، وعند التوازن: $V_{BE,\\text{éq}} = 20.0\\text{ mL}$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>اكتب معادلة تفاعل الأسترة المدروس (بالصيغ نصف المنشورة)، واذكر مميزاته التجريبية الثلاثة. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                    <li>احسب التقدم الكلي $x(t_1)$ ثم استنتج زمن نصف التفاعل $t_{1/2}$، وحجم التكافؤ البدئي $V_{BE0}$ عند $t=0$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>حدّد التقدم النهائي $x_{\\text{éq}}$ عند التوازن انطلاقاً من $V_{BE,\\text{éq}} = 20.0\\text{ mL}$، ثم احسب ثابتة التوازن $K$ ومردود التفاعل $r$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>انطلاقاً من المماس عند $t = 0$ (المار بـ $x_{\\text{éq}}$ عند $\\tau = 10.0\\text{ min}$)، احسب السرعة الحجمية البدئية $v_0$ بـ $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: x(t) curve with initial tangent tau=10 min & x_eq=0.240 mol -->
                <div id="svgCardExamChem9Flasks" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-amber-300 mb-1.5 text-center">منحنى التقدم الكلي $x(t)$ ($x_{\\text{éq}}=0.240\\text{ mol}$) والمماس عند $t=0$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Esterification advancement curve x(t) and initial tangent">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="38" y1="156" x2="346" y2="156" stroke="#475569" stroke-width="1.3" />
                    <line x1="46" y1="22" x2="46" y2="168" stroke="#475569" stroke-width="1.3" />
                    <text x="350" y="149" fill="#94a3b8" font-size="9.5" font-family="monospace" text-anchor="end">t(min)</text>
                    <foreignObject x="52" y="14.8" width="65.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;" data-svg-math="x(mol)"></div></foreignObject>

                    <!-- Horizontal asymptote x_eq = 0.240 (y = 64.8) -->
                    <line x1="46" y1="64.8" x2="322" y2="64.8" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="5,3" />
                    <text x="36" y="68" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">0.24</text>
                    <text x="36" y="114" fill="#94a3b8" font-size="8" font-family="monospace" text-anchor="end">0.12</text>

                    <!-- Initial Tangent (46,156) -> (100,64.8) -->
                    <line x1="46" y1="156" x2="100" y2="64.8" stroke="#34d399" stroke-width="1.8" stroke-dasharray="4,3" />
                    <line x1="100" y1="64.8" x2="100" y2="156" stroke="#34d399" stroke-width="1" stroke-dasharray="3,3" />
                    <circle cx="100" cy="64.8" r="3.5" fill="#34d399" />
                    <foreignObject x="60" y="159.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="\\tau =10"></div></foreignObject>
                    <text x="292" y="170" fill="#94a3b8" font-size="8.5" font-family="monospace">50</text>

                    <!-- Curve x(t) -->
                    <polyline fill="none" stroke="#22d3ee" stroke-width="2.5"
                      points="46.0,156.0 56.8,139.5 67.6,125.9 78.4,114.9 89.2,105.8 100.0,98.4 110.8,92.3 121.6,87.3 132.4,83.2 143.2,79.9 154.0,77.1 164.8,74.9 175.6,73.1 186.4,71.6 197.2,70.3 208.0,69.3 218.8,68.5 229.6,67.8 240.4,67.3 251.2,66.8 262.0,66.5 272.8,66.2 283.6,65.9 294.4,65.7 305.2,65.6 316.0,65.4" />
                    <foreignObject x="235" y="43.4" width="123.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="x(t) \\to 0.240 mol"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): التوازن العكسي (الحلمأة) وإزاحة التوازن بوفرة الإيثانول ($r = 80\\%$)</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نأخذ الإستر إيثانوات الإيثيل ($K_{\\text{est}} = 4.00$). في <b>التجربة (1)</b> نمزج $0.60\\text{ mol}$ من الإستر مع $0.60\\text{ mol}$ من الماء ($\\text{H}_2\\text{O}$) عند $60^\\circ\\text{C}$. وفي <b>التجربة (2)</b> نمزج $n_1 = 0.50\\text{ mol}$ من حمض الإيثانويك مع $n_2 = 0.80\\text{ mol}$ من الإيثانول وبضع قطرات من $\\text{H}_2\\text{SO}_4$ المركز.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li><b>التجربة (1):</b> اكتب معادلة الحلمأة وحدّد قيمة ثابتتها $K'$، ثم احسب كمية الإستر المتبقية عند التوازن ومردود الحلمأة $r'$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li><b>التجربة (2):</b> بيّن أن المتفاعل المحد هو الحمض، ثم أوجد التقدم النهائي $x_{\\text{éq}}$ والمردود الجديد $r_2$ بتوظيف $K = 4.00$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                    <li>اربط كل منحنى في الرسم جانبه بالتجربة المناسبة (الحلمأة (1)، الأسترة بالوفرة (2)، أم المرجع المتساوي المولات $0.50 + 0.50$)، مع توضيح دور $\\text{H}_2\\text{SO}_4$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: Hydrolysis (0.60->0.40), Excess Ester (0->0.40), Equimolar (0->0.33) -->
                <div id="svgCardExamChem9Curve" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-emerald-300 mb-1.5 text-center">مقارنة تطور $n_{\\text{ester}}(t)$ في التجارب الثلاث ($\\text{mol}$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Comparison of hydrolysis and excess esterification curves">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="38" y1="156" x2="346" y2="156" stroke="#475569" stroke-width="1.3" />
                    <line x1="46" y1="20" x2="46" y2="168" stroke="#475569" stroke-width="1.3" />
                    <foreignObject x="300" y="136.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:9.12px;" data-svg-math="t"></div></foreignObject>
                    <foreignObject x="52" y="12.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;" data-svg-math="n_{est}"></div></foreignObject>
                    <text x="36" y="39" fill="#d8b4fe" font-size="8.5" font-family="monospace" text-anchor="end">0.60</text>
                    <text x="36" y="79" fill="#6ee7b7" font-size="8.5" font-family="monospace" text-anchor="end">0.40</text>
                    <text x="36" y="95" fill="#fde68a" font-size="8.5" font-family="monospace" text-anchor="end">0.33</text>

                    <line x1="46" y1="76" x2="322" y2="76" stroke="#34d399" stroke-width="1" stroke-dasharray="4,3" />
                    <polyline fill="none" stroke="#c084fc" stroke-width="2.2"
                      points="46.0,36.0 56.8,42.1 67.6,47.3 78.4,51.7 89.2,55.5 100.0,58.6 110.8,61.3 121.6,63.5 132.4,65.5 143.2,67.1 154.0,68.4 164.8,69.6 175.6,70.6 186.4,71.4 197.2,72.1 208.0,72.7 218.8,73.2 229.6,73.6 240.4,74.0 251.2,74.3 262.0,74.6 272.8,74.8 283.6,75.0 294.4,75.1 305.2,75.3 316.0,75.4" />
                    <foreignObject x="155" y="43.1" width="130.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:8.16px;font-weight:700;" data-svg-math="(C_{1}): 0.60 \\to 0.40"></div></foreignObject>

                    <polyline fill="none" stroke="#34d399" stroke-width="2.4"
                      points="46.0,156.0 56.8,141.5 67.6,129.6 78.4,119.9 89.2,111.9 100.0,105.4 110.8,100.1 121.6,95.7 132.4,92.2 143.2,89.2 154.0,86.8 164.8,84.9 175.6,83.3 186.4,81.9 197.2,80.9 208.0,80.0 218.8,79.3 229.6,78.7 240.4,78.2 251.2,77.8 262.0,77.5 272.8,77.2 283.6,77.0 294.4,76.8 305.2,76.7 316.0,76.5" />
                    <foreignObject x="205" y="59.1" width="113.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="(C_{2}): 0 \\to 0.40"></div></foreignObject>

                    <polyline fill="none" stroke="#fbbf24" stroke-width="1.9" stroke-dasharray="5,3"
                      points="46.0,156.0 56.8,145.8 67.6,137.1 78.4,129.8 89.2,123.6 100.0,118.3 110.8,113.9 121.6,110.1 132.4,107.0 143.2,104.3 154.0,102.0 164.8,100.0 175.6,98.4 186.4,97.0 197.2,95.9 208.0,94.9 218.8,94.0 229.6,93.3 240.4,92.7 251.2,92.2 262.0,91.8 272.8,91.4 283.6,91.1 294.4,90.8 305.2,90.6 316.0,90.4" />
                    <foreignObject x="205" y="97.1" width="113.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="(C_{3}): 0 \\to 0.33"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.50 pts - Synthese) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.50 نقط): معيار التطور التلقائي للخليط الرباعي وتحويل التوازن بالحجز</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-3">
                <div>
                  <p class="font-bold text-cyan-300 mb-1">الجزء الأول (2.50 نقط): خليط يضم المتفاعلات والنواتج الأربعة معاً</p>
                  <p class="mb-1">نمزج عند $t = 0$: $0.10\\text{ mol}$ حمض الإيثانويك، $0.10\\text{ mol}$ ميثانول، $0.50\\text{ mol}$ إيثانوات الميثيل، و$0.50\\text{ mol}$ ماء (ثابتة توازن الأسترة $K = 4.00$).</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>احسب خارج التفاعل البدئي $Q_{r,i}$ في منحى الأسترة، وحدّد المنحى التلقائي لتطور المجموعة مع التعليل. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>احسب التقدم عند التوازن ثم استنتج التركيب النهائي الكامل للمجموعة (بالمول). <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  </ol>
                </div>
                <div class="border-t border-slate-800/80 pt-3">
                  <p class="font-bold text-purple-300 mb-1">الجزء الثاني (3.00 نقط): التحكّم في المردود بدون وفرة كحول وخصائص التفاعل اللاحراري</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>إذا سخّنا خليطاً متساوي المولات من حمض كربوكسيلي وكحول ثالثي ($r \\approx 8\\%$) من $25^\\circ\\text{C}$ إلى $90^\\circ\\text{C}$، فهل يرتفع مردوده إلى $67\\%$؟ علّل! <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>اذكر طريقتين فعليتين لإزاحة توازن الأسترة ورفع مردوده نحو $100\\%$ انطلاقاً من خليط يضم الحمض والكحول، وفسّر أثر كل منهما عبر مقارنة $Q_r$ و$K$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('chem9-master-solution', this);" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="chem9-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المجموعات المميزة والفصائل (1.00 ن):</b><br/>
                  • $(A)$: مجموعة الهيدروكسيل ($-\\text{OH}$) $\\leftarrow$ <b>كحول</b>. • $(B)$: مجموعة الكربوكسيل ($-\\text{COOH}$) $\\leftarrow$ <b>حمض كربوكسيلي</b>.<br/>
                  • $(C)$: مجموعة الإستر ($-\\text{COO}-$ كُتبت مقلوبة) $\\leftarrow$ <b>إستر</b>. • $(D)$: المجموعة ($-\\text{CO}-\\text{O}-\\text{CO}-$) $\\leftarrow$ <b>أنهيدريد حمض</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. التسمية النظامية وصنف $(A)$ (1.25 ن):</b><br/>
                  • $(A)$: <b>بروبان-2-ول (<code>Propan-2-ol</code>)</b> — كحول <b>ثانوي ($2^\\circ$)</b> لأن الكربون الوظيفي المرتبط بـ $-\\text{OH}$ يرتبط بذرتي كربون.<br/>
                  • $(B)$: <b>حمض الميثانويك (<code>Acide méthanoïque</code>)</b>.<br/>
                  • $(C)$: إستر شقّه الحمضي $-\\text{CO}-\\text{CH}_3$ (إيثانوات) وشقّه الكحولي $-\\text{CH}_2-\\text{CH}_3$ (إيثيل) $\\leftarrow$ <b>إيثانوات الإيثيل (<code>Éthanoate d'éthyle</code>)</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. الإستر $(E_1)$ الناتج عن $(A) + (B)$ (1.25 ن):</b><br/>
                  • الصيغة نصف المنشورة: <b>$\\text{H}-\\text{COO}-\\text{CH}(\\text{CH}_3)_2$</b> (المجموع 4 ذرات كربون).<br/>
                  • الاسم النظامي: <b>ميثانوات 1-ميثيل إيثيل (<code>Méthanoate de 1-méthyléthyle</code>)</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. تحديد $(E_2)$ من $M = 102\\text{ g/mol}$ (1.00 ن):</b><br/>
                  $M(\\text{C}_n\\text{H}_{2n}\\text{O}_2) = 14n + 32 = 102 \\implies 14n = 70 \\implies$ <b>$n = 5$</b> ($\\text{C}_5\\text{H}_{10}\\text{O}_2$). بما أن الكحول به $2$ كربون (الإيثانول)، يبقى للحمض $5 - 2 = 3$ ذرات كربون (حمض البروبانويك)؛ إذن $(E_2)$ هو <b>بروبانوات الإيثيل (<code>Propanoate d'éthyle</code>)</b>: $\\text{CH}_3-\\text{CH}_2-\\text{COO}-\\text{CH}_2-\\text{CH}_3$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. معادلة التفاعل والمميزات الثلاثة (0.75 ن):</b><br/>
                  $$\\text{CH}_3-\\text{CH}_2-\\text{COOH} + \\text{CH}_3-\\text{CH}_2-\\text{OH} \\rightleftharpoons \\text{CH}_3-\\text{CH}_2-\\text{COO}-\\text{CH}_2-\\text{CH}_3 + \\text{H}_2\\text{O}$$
                  مميزاته: <b>بطيء، محدود (غير كلي)، ولا حراري</b>. <span class="text-emerald-400 font-mono">(0.75 ن)</span></p>
                  <p><b>2. التقدم $x(t_1)$، $t_{1/2}$، و $V_{BE0}$ (1.50 ن):</b><br/>
                  • نصيب كل أنبوب في البداية $n'_0 = \\frac{0.36}{6} = 0.060\\text{ mol} \\implies V_{BE0} = \\frac{0.060}{1.00} =$ <b>$60.0\\text{ mL}$</b>.<br/>
                  • عند $t_1 = 6.9\\text{ min}$: كمية الحمض المتبقية بالأنبوب $c_b V_{BE}(t_1) = 1.00\\times 0.040 = 0.040\\text{ mol} \\implies x_{\\text{tube}}(t_1) = 0.060 - 0.040 = 0.020\\text{ mol}$.<br/>
                  • التقدم الكلي (6 أنابيب): <b>$x(t_1) = 6\\times 0.020 = 0.120\\text{ mol}$</b>. وبما أن $x(6.9) = \\frac{x_{\\text{éq}}}{2} = \\frac{0.240}{2}$، فإن <b>$t_{1/2} = 6.9\\text{ min}$</b>! <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. التقدم النهائي $x_{\\text{éq}}$ و $K$ والمردود $r$ (1.50 ن):</b><br/>
                  • عند التوازن بالأنبوب: $n_{\\text{acide, tube}} = 1.00\\times 0.020 = 0.020\\text{ mol} \\implies x_{\\text{tube, éq}} = 0.040\\text{ mol} \\implies$ <b>$x_{\\text{éq}} = 6\\times 0.040 = 0.240\\text{ mol}$</b>.<br/>
                  • $K = \\frac{n_{\\text{ester}}\\cdot n_{\\text{H}_2\\text{O}}}{n_{\\text{acide}}\\cdot n_{\\text{alcool}}} = \\frac{(0.240)^2}{(0.120)^2} =$ <b>$4.00$</b>. والمردود: <b>$r = \\frac{0.240}{0.360} = 66.7\\%$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. السرعة الحجمية البدئية $v_0$ (1.25 ن):</b><br/>
                  $$v_0 = \\frac{1}{V}\\left(\\frac{dx}{dt}\\right)_0 = \\frac{1}{0.040\\text{ L}} \\times \\frac{0.240 - 0}{10.0 - 0} = \\mathbf{0.60\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}}$$ <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الحلمأة (التجربة 1) (1.50 ن):</b><br/>
                  • المعادلة: $\\text{CH}_3-\\text{COO}-\\text{C}_2\\text{H}_5 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{CH}_3-\\text{COOH} + \\text{C}_2\\text{H}_5-\\text{OH}$؛ وثابتتها <b>$K' = \\frac{1}{K} = 0.25$</b>.<br/>
                  • $\\frac{y_{\\text{éq}}^2}{(0.60 - y_{\\text{éq}})^2} = 0.25 \\implies \\frac{y_{\\text{éq}}}{0.60 - y_{\\text{éq}}} = 0.50 \\implies y_{\\text{éq}} = 0.200\\text{ mol}$.<br/>
                  • كمية الإستر المتبقية: $0.60 - 0.20 =$ <b>$0.40\\text{ mol}$</b>، ومردود الحلمأة <b>$r' = \\frac{0.20}{0.60} = 33.3\\%$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. الأسترة بالوفرة (التجربة 2) (2.00 ن):</b><br/>
                  • المتفاعل المحد هو الحمض ($n_1 = 0.50 \\lt n_2 = 0.80 \\implies x_{\\max} = 0.50\\text{ mol}$).<br/>
                  • $\\frac{x_{\\text{éq}}^2}{(0.50 - x_{\\text{éq}})(0.80 - x_{\\text{éq}})} = 4.00 \\implies 3 x_{\\text{éq}}^2 - 5.20 x_{\\text{éq}} + 1.60 = 0$.<br/>
                  • المميز $\\Delta = (-5.20)^2 - 19.20 = 7.84 = (2.80)^2 \\implies x_{\\text{éq}} = \\frac{5.20 - 2.80}{6} =$ <b>$0.400\\text{ mol}$</b> (تحقق: $\\frac{0.40^2}{0.10\\times 0.40} = 4.00$).<br/>
                  • المردود الجديد: <b>$r_2 = \\frac{0.400}{0.500} = 80.0\\%$</b>! <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>3. المطابقة مع المنحنيات ودور $\\text{H}_2\\text{SO}_4$ (1.50 ن):</b><br/>
                  • المنحنى $(C_1)$ (يبدأ من $0.60$ وينزل نحو $0.40$): <b>التجربة (1) الحلمأة</b>.<br/>
                  • المنحنى $(C_2)$ (يبدأ من $0$ ويبلغ $0.40$): <b>التجربة (2) الأسترة بالوفرة</b>.<br/>
                  • المنحنى $(C_3)$ (يبدأ من $0$ ويبلغ $0.333$): <b>المرجع المتساوي المولات ($0.50 + 0.50$)</b>.<br/>
                  • يلعب $\\text{H}_2\\text{SO}_4$ ($\\text{H}_3\\text{O}^+$) دور <b>الحفاز</b> لتسريع بلوغ التوازن دون تغيير قيم المردود. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>الجزء الأول (2.50 نقط):</b><br/>
                  <b>1. $Q_{r,i}$ ومنحى التطور (1.00 ن):</b> $Q_{r,i} = \\frac{0.50\\times 0.50}{0.10\\times 0.10} =$ <b>$25.0 \\gt K = 4.00$</b>؛ بما أن $Q_{r,i} \\gt K$ تتطور المجموعة تلقائياً في <b>المنحى العكسي (منحى الحلمأة)</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                  <b>2. التركيب النهائي عند التوازن (1.50 ن):</b> بفرض $y$ التقدم في منحى الحلمأة: $\\frac{(0.50 - y)^2}{(0.10 + y)^2} = 4.00 \\implies \\frac{0.50 - y}{0.10 + y} = 2.00 \\implies y = \\mathbf{0.100\\text{ mol}}$.<br/>
                  ومنه عند التوازن: <b>$n(\\text{Acide}) = n(\\text{Alcool}) = 0.200\\text{ mol}$</b> و <b>$n(\\text{Ester}) = n(\\text{H}_2\\text{O}) = 0.400\\text{ mol}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>الجزء الثاني (3.00 نقط):</b><br/>
                  <b>1. تأثير التسخين على الكحول الثالثي (1.50 ن):</b> <b>لا!</b> يبقى المردود محدوداً عند نحو $8\\%$ رغم التسخين، لأن الأسترة <b>تفاعل لا حراري</b> ($\\Delta H \\approx 0$): رفع الحرارة يُقلّص زمن بلوغ التوازن فقط ولا يُغيّر $K$ ولا $r$. <span class="text-emerald-400 font-mono">(1.50 ن)</span><br/>
                  <b>2. طريقتا رفع المردود بإزاحة التوازن (1.50 ن):</b><br/>
                  • <b>إدخال أحد المتفاعلين بوفرة</b> (رفع المقام $\\implies Q_r \\lt K \\implies$ إزاحة نحو الأسترة).<br/>
                  • <b>إزالة أحد النواتج</b> تدريجياً بالتقطير أو تجفيف الماء (خفض البسط $\\implies Q_r \\lt K \\implies$ استمرار تكوّن الإستر). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
