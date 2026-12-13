window.EulerAcademy.registerExam('math-12', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°12 Maths (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°12 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°12 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في حساب الاحتمالات: التعداد ونماذج السحب الثلاثة، الاحتمال الشرطي وشجرة الاحتمالات، المتغير العشوائي $X$، والتوزيع الحداني $\\mathcal{B}(n, p)$
              </h3>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400 font-bold">
                المدة: ساعتان (2h00)
              </span>
              <span class="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">
                النقطة: 20.00 / 20
              </span>
            </div>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">
            <b>توجيهات صارمة (2BAC PC — الإطار المرجعي لحساب الاحتمالات):</b> ابدأ دوماً بتحديد كون الإمكانيات $\\text{Card}(\\Omega)$ مع التعليل الصريح لنوع السحب (تزامني أم بتتابع بإحلال أم بدون إحلال)، ولا تنسَ معامل الترتيب في السحب بالتتابع فقط، مع التحقق الإجباري من $\\sum P(X = x_i) = 1$!
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): السحب في آن واحد من صندوق مرقّم — الألوان، الحدث المضاد، والجداء</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                يحتوي صندوق على $10$ كرات لا يُميّز بينها باللمس: <b>$4$ كرات بيضاء</b> تحمل الأرقام $\\{0, 1, 1, 2\\}$، و <b>$4$ كرات سوداء</b> تحمل الأرقام $\\{0, 1, 2, 2\\}$، و <b>$2$ كرتين حمراوين</b> تحملان الأرقام $\\{1, 2\\}$. نسحب عشوائياً وفي آن واحد <b>$3$ كرات</b> من الصندوق.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>تحقق أن $\\text{Card}(\\Omega) = 120$، ثم احسب احتمال الحدث $A$: «الحصول على $3$ كرات من نفس اللون». <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>احسب احتمال الحدث $B$: «جداء أرقام الكرات الثلاث المسحوبة منعدم». <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>احسب احتمال الحدث $C$: «الكرات الثلاث مختلفة اللون مثنى مثنى وجداء أرقامها يساوي $2$». <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثاني (5.00 نقط): شجرة الاحتمالات المرجحة، الاحتمالات الكلية، والاحتمال الشرطي العكسي</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    يُنتج مصنع أجهزة إلكترونية عبر خطي إنتاج $M_1$ و $M_2$: يوفّر الخط $M_1$ نسبة $60\\%$ من الإنتاج وتكون $5\\%$ من أجهزته معيبة ($D$)، بينما يوفّر الخط $M_2$ باقي الإنتاج ($40\\%$) وتكون $10\\%$ من أجهزته معيبة ($D$). نختار جهازاً عشوائياً من الإنتاج الكلي.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>انقل شجرة الاحتمالات المرجحة جانبَه وأتمم حساب $P(M_1 \\cap D)$ و $P(M_2 \\cap D)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>بيّن أن احتمال الحصول على جهاز معيب هو $P(D) = 0.070$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>علماً أن الجهاز المختار سليم ($\\bar{D}$)، احسب $P_{\\bar{D}}(M_1)$ بالكسر المختزل. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>هل الحدثان $M_1$ و $D$ مستقلان؟ علّل جوابك، ثم احسب احتمال أن يكون <b>جهاز واحد بالضبط</b> معيباً عند فحص جهازين مختارين بشكل مستقل ($P(D)=0.07$). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: Weighted Probability Tree M1/M2 -> D/D' -->
                <div id="svgCardExamMath12Tree" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-emerald-300 mb-1.5 text-center">شجرة الاحتمالات المرجحة للإنتاج ($M_1, M_2$ والعيوب $D$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Weighted probability tree for production lines M1 (0.60) and M2 (0.40) and defect D">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />

                    <circle cx="28" cy="95" r="3.5" fill="#fbbf24" />
                    <line x1="31" y1="93" x2="112" y2="50" stroke="#22d3ee" stroke-width="1.8" />
                    <line x1="31" y1="97" x2="112" y2="140" stroke="#94a3b8" stroke-width="1.8" />
                    <text x="68" y="64" fill="#67e8f9" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="end">0.60</text>
                    <text x="68" y="132" fill="#cbd5e1" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="end">0.40</text>

                    <circle cx="116" cy="50" r="3.2" fill="#22d3ee" />
                    <text x="116" y="40" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">M1</text>
                    <circle cx="116" cy="140" r="3.2" fill="#94a3b8" />
                    <text x="116" y="156" fill="#cbd5e1" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">M2</text>

                    <line x1="120" y1="48" x2="218" y2="26" stroke="#fb7185" stroke-width="1.5" />
                    <line x1="120" y1="52" x2="218" y2="74" stroke="#34d399" stroke-width="1.5" />
                    <text x="170" y="30" fill="#fda4af" font-size="8" font-family="monospace" text-anchor="middle">0.05</text>
                    <text x="170" y="74" fill="#6ee7b7" font-size="8" font-family="monospace" text-anchor="middle">0.95</text>
                    <text x="226" y="30" fill="#fda4af" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="start">D (0.030)</text>
                    <text x="226" y="77" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="start">D' (0.570)</text>

                    <line x1="120" y1="138" x2="218" y2="116" stroke="#fb7185" stroke-width="1.5" />
                    <line x1="120" y1="142" x2="218" y2="164" stroke="#34d399" stroke-width="1.5" />
                    <text x="170" y="120" fill="#fda4af" font-size="8" font-family="monospace" text-anchor="middle">0.10</text>
                    <text x="170" y="164" fill="#6ee7b7" font-size="8" font-family="monospace" text-anchor="middle">0.90</text>
                    <text x="226" y="120" fill="#fda4af" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="start">D (0.040)</text>
                    <text x="226" y="167" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="start">D' (0.360)</text>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 3 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الثالث (5.50 نقط): السحب بالتتابع بدون إحلال، المتغير العشوائي $X$، الأمل والمغايرة $\\sigma(X)$</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    يحتوي كيس على $6$ كرات لا يُميّز بينها باللمس: <b>$4$ كرات خضراء</b> و <b>$2$ كرتين صفراوين</b>. نسحب عشوائياً <b>بالتتابع وبدون إحلال</b> $2$ كرتين من الكيس، وليكن $X$ المتغير العشوائي الذي يساوي <b>عدد الكرات الصفراء المسحوبة</b>.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>احسب احتمال الحدث $E$: «الكرتان من نفس اللون» والحدث $F$: «الحصول على كرة صفراء على الأقل». <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>حدّد قانون احتمال المتغير العشوائي $X$ مع إبراز معامل الترتيب، وتحقق من $\\sum P(X = x_i) = 1$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                    <li>احسب الأمل الرياضي $E(X)$ والمغايرة $V(X)$ والانحراف الطرازي $\\sigma(X)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>لو غيّرنا البروتوكول إلى السحب <b>بالتتابع وبإحلال</b> لـ $2$ كرات: هل يتغير الأمل الرياضي $E(X)$ أم المغايرة $V(X)$؟ احسب القيمتين الجديدتين. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: Discrete distribution bar chart of X -->
                <div id="svgCardExamMath12VarBar" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-purple-300 mb-1.5 text-center">مخطط قانون احتمال المتغير العشوائي $X$ وأمله $E(X)$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Bar chart of probability law of discrete variable X over {0, 1, 2} with E(X) = 2/3">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="44" y1="148" x2="334" y2="148" stroke="#64748b" stroke-width="1.3" />
                    <line x1="54" y1="26" x2="54" y2="154" stroke="#64748b" stroke-width="1.3" />

                    <rect x="82" y="76" width="44" height="72" rx="4" fill="rgba(52,211,153,0.28)" stroke="#34d399" stroke-width="1.4" />
                    <rect x="174" y="52" width="44" height="96" rx="4" fill="rgba(192,132,252,0.32)" stroke="#c084fc" stroke-width="1.5" />
                    <rect x="266" y="134" width="44" height="14" rx="3" fill="rgba(245,158,11,0.32)" stroke="#fbbf24" stroke-width="1.4" />

                    <!-- Dashed E(X) = 2/3 line at x = 165 -->
                    <line x1="165" y1="32" x2="165" y2="148" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4,3" />
                    <foreignObject x="87" y="17.1" width="71.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="E(X)=2/3"></div></foreignObject>

                    <foreignObject x="64" y="57.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.68px;font-weight:700;" data-svg-math="12/30"></div></foreignObject>
                    <foreignObject x="156" y="33.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e9d5ff;font-size:7.68px;font-weight:700;" data-svg-math="16/30"></div></foreignObject>
                    <foreignObject x="248" y="115.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="2/30"></div></foreignObject>

                    <foreignObject x="64" y="153.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.87px;" data-svg-math="X=0"></div></foreignObject>
                    <foreignObject x="156" y="153.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.87px;" data-svg-math="X=1"></div></foreignObject>
                    <foreignObject x="248" y="153.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.87px;" data-svg-math="X=2"></div></foreignObject>
                    <foreignObject x="101" y="169.8" width="190.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:6.84px;font-weight:700;" data-svg-math="V(X)=16/45 \\;\\mid\\; \\sigma =4 \\cdot \\sqrt{5}/15"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.00 pts - Synthese) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">المسألة التوليفية الرابعة (5.00 نقط): توليفة التعداد، الأحداث المنفصلة، والتوزيع الحداني $\\mathcal{B}(n, p)$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>يحتوي صندوق على $10$ كرات لا يُميّز بينها باللمس: <b>$6$ كرات زرقاء</b> و <b>$4$ كرات خضراء</b>.</p>
                <p class="font-bold text-cyan-300">الجزء الأول (2.25 نقط): السحب في آن واحد لـ $3$ كرات</p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>أثبت أن احتمال الحدث $A$: «سحب $3$ كرات من نفس اللون» هو $P(A) = \\frac{1}{5}$، واحتمال الحدث $B$: «سحب كرتين زرقاوين وكرة خضراء» هو $P(B) = \\frac{1}{2}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>احسب $P(A \\cup B)$ ثم استنتج احتمال الحدث $C$: «سحب كرة واحدة زرقاء على الأكثر». <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                </ol>
                <p class="font-bold text-purple-300 pt-1">الجزء الثاني (2.75 نقط): تكرار التجربة والتوزيع الحداني</p>
                <p>نعيد تجربة سحب $3$ كرات في آن واحد (مع إرجاع الكرات الثلاث بعد كل تجربة) <b>$3$ مرات متتالية في شروط مستقلة</b>. ليكن $Y$ المتغير العشوائي الذي يساوي عدد المرات التي يتحقق فيها الحدث $B$ ($P(B) = \\frac{1}{2}$).</p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>حدّد القانون الذي يتبعه $Y$، ثم احسب $P(Y = 2)$ و $P(Y \\ge 1)$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>احسب $E(Y)$ و $V(Y)$ و $\\sigma(Y)$، ثم أوجد أقل عدد من التكرارات $n$ لازم ليكون احتمال تحقق $B$ مرة واحدة على الأقل في $n$ تجارب أكبر قطعاً من $0.99$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                </ol>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('math12-master-solution', this);" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="math12-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. حساب $\\text{Card}(\\Omega)$ و $P(A)$ (1.25 ن):</b> السحب تزامني: $\\text{Card}(\\Omega) = C_{10}^3 = \\frac{10\\times 9\\times 8}{6} = 120$.<br/>
                  $3$ كرات من نفس اللون ($3$ بيضاء أو $3$ سوداء): $\\text{Card}(A) = C_4^3 + C_4^3 = 4 + 4 = 8 \\implies$ <b>$P(A) = \\frac{8}{120} = \\frac{1}{15}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. حساب $P(B)$ بالحدث المضاد (1.25 ن):</b> الجداء منعدم $\\iff$ تحتوي السحبة كرة واحدة على الأقل تحمل الرقم $0$. الحدث المضاد $\\bar{B}$ هو «الكرات الثلاث لا تحمل أياً منها الرقم $0$» (أي نسحب من بين $8$ كرات غير منعدمة الرقم):<br/>
                  $\\text{Card}(\\bar{B}) = C_8^3 = 56 \\implies$ <b>$P(B) = 1 - \\frac{56}{120} = \\frac{64}{120} = \\frac{8}{15}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. حساب $P(C)$ (2.00 ن):</b> $3$ ألوان مختلفة ($B, N, R$) وجداء أرقامها يساوي $2$ يفرض الأرقام $\\{1, 1, 2\\}$:<br/>
                  • $(B=2, N=1, R=1) \\implies 1 \\times 1 \\times 1 = 1$؛<br/>
                  • $(B=1, N=2, R=1) \\implies 2 \\times 2 \\times 1 = 4$؛<br/>
                  • $(B=1, N=1, R=2) \\implies 2 \\times 1 \\times 1 = 2$.<br/>
                  إذن $\\text{Card}(C) = 1 + 4 + 2 = 7 \\implies$ <b>$P(C) = \\frac{7}{120}$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. تقاطعات الشجرة (1.25 ن):</b> $P(M_1) = 0.60,\\; P_{M_1}(D) = 0.05,\\; P(M_2) = 0.40,\\; P_{M_2}(D) = 0.10$.<br/>
                  • <b>$P(M_1 \\cap D) = 0.60 \\times 0.05 = 0.030$</b>؛ و <b>$P(M_2 \\cap D) = 0.40 \\times 0.10 = 0.040$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. صيغة الاحتمالات الكلية (1.25 ن):</b> بما أن $\\{M_1, M_2\\}$ تجزيء للكون:<br/>
                  <b>$P(D) = P(M_1 \\cap D) + P(M_2 \\cap D) = 0.030 + 0.040 = 0.070$</b> ($\\frac{7}{100}$). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. الاحتمال الشرطي العكسي $P_{\\bar{D}}(M_1)$ (1.25 ن):</b><br/>
                  $P(\\bar{D}) = 1 - 0.070 = 0.930$، و $P(M_1 \\cap \\bar{D}) = 0.60 \\times 0.95 = 0.570$.<br/>
                  <b>$P_{\\bar{D}}(M_1) = \\frac{P(M_1 \\cap \\bar{D})}{P(\\bar{D})} = \\frac{0.570}{0.930} = \\frac{57}{93} = \\frac{19}{31} \\approx 0.613$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. الاستقلالية واختبار جهازين (1.25 ن):</b><br/>
                  • $P(M_1) \\times P(D) = 0.60 \\times 0.070 = 0.042 \\neq 0.030 = P(M_1 \\cap D)$، إذن الحدثان $M_1$ و $D$ <b>غير مستقلين</b>.<br/>
                  • عند فحص جهازين باستقلالية ($p = 0.07$): <b>$C_2^1 (0.07)^1 (0.93)^1 = 2 \\times 0.07 \\times 0.93 = 0.1302$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-purple-400">حل التمرين الثالث (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. حساب $P(E)$ و $P(F)$ (1.25 ن):</b> السحب بالتتابع بدون إحلال: $\\text{Card}(\\Omega) = A_6^2 = 30$.<br/>
                  • $\\text{Card}(E) = A_4^2 + A_2^2 = 12 + 2 = 14 \\implies$ <b>$P(E) = \\frac{14}{30} = \\frac{7}{15}$</b>.<br/>
                  • الحدث المضاد $\\bar{F}$ («لا كرة صفراء أي $2$ خضراء»): $\\text{Card}(\\bar{F}) = 12 \\implies$ <b>$P(F) = 1 - \\frac{12}{30} = \\frac{18}{30} = \\frac{3}{5}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. قانون احتمال $X$ (2.00 ن):</b> $X(\\Omega) = \\{0, 1, 2\\}$:<br/>
                  • $P(X = 0) = \\frac{A_4^2}{30} = \\frac{12}{30} = \\frac{2}{5}$؛<br/>
                  • $P(X = 1) = \\frac{2!}{1!1!} \\times \\frac{A_4^1 \\times A_2^1}{30} = \\frac{2 \\times 8}{30} = \\frac{16}{30} = \\frac{8}{15}$؛<br/>
                  • $P(X = 2) = \\frac{A_2^2}{30} = \\frac{2}{30} = \\frac{1}{15}$.<br/>
                  <i>التحقق:</i> $\\frac{12}{30} + \\frac{16}{30} + \\frac{2}{30} = \\frac{30}{30} = 1$. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>3. الأمل والمغايرة والانحراف (1.25 ن):</b><br/>
                  • <b>$E(X) = 0 \\cdot \\frac{12}{30} + 1 \\cdot \\frac{16}{30} + 2 \\cdot \\frac{2}{30} = \\frac{20}{30} = \\frac{2}{3}$</b>؛<br/>
                  • $E(X^2) = 1 \\cdot \\frac{16}{30} + 4 \\cdot \\frac{2}{30} = \\frac{24}{30} = \\frac{4}{5}$؛<br/>
                  • <b>$V(X) = \\frac{4}{5} - \\left(\\frac{2}{3}\\right)^2 = \\frac{36 - 20}{45} = \\frac{16}{45}$</b>؛ و <b>$\\sigma(X) = \\sqrt{\\frac{16}{45}} = \\frac{4\\sqrt{5}}{15} \\approx 0.596$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. مقارنة بالسحب بإحلال (1.00 ن):</b> عند السحب بإحلال $Y \\sim \\mathcal{B}(2, 1/3)$: <b>يبقى الأمل الرياضي ثابتاً $E(Y) = 2 \\cdot \\frac{1}{3} = \\frac{2}{3}$</b>، بينما <b>ترتفع المغايرة</b> إلى $V(Y) = 2 \\cdot \\frac{1}{3} \\cdot \\frac{2}{3} = \\frac{4}{9} = \\frac{20}{45} \\gt \\frac{16}{45}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-amber-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>الجزء الأول (2.25 ن):</b> $\\text{Card}(\\Omega) = C_{10}^3 = 120$.<br/>
                  <b>1.</b> $\\text{Card}(A) = C_6^3 + C_4^3 = 20 + 4 = 24 \\implies$ <b>$P(A) = \\frac{24}{120} = \\frac{1}{5}$</b>؛ و $\\text{Card}(B) = C_6^2 \\times C_4^1 = 15 \\times 4 = 60 \\implies$ <b>$P(B) = \\frac{60}{120} = \\frac{1}{2}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span><br/>
                  <b>2.</b> $A$ و $B$ غير منسجمين ($A \\cap B = \\emptyset$)، إذن <b>$P(A \\cup B) = \\frac{1}{5} + \\frac{1}{2} = \\frac{7}{10}$</b>.<br/>
                  الحدث $C$ («كرة زرقاء على الأكثر»: $0$ أو $1$) هو الحدث المضاد لـ «$2$ زرقاوين أو $3$ زرقاء»: <b>$P(C) = 1 - \\frac{60 + 20}{120} = \\frac{40}{120} = \\frac{1}{3}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>الجزء الثاني — التوزيع الحداني (2.75 ن):</b><br/>
                  <b>1.</b> التجارب مستقلة وبإرجاع مع $p = P(B) = \\frac{1}{2}$، إذن <b>$Y \\sim \\mathcal{B}(3, \\frac{1}{2})$</b>:<br/>
                  • <b>$P(Y = 2) = C_3^2 (\\frac{1}{2})^2 (\\frac{1}{2})^1 = \\frac{3}{8}$</b>؛ و <b>$P(Y \\ge 1) = 1 - P(Y = 0) = 1 - (\\frac{1}{2})^3 = \\frac{7}{8}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span><br/>
                  <b>2.</b> <b>$E(Y) = 3 \\cdot \\frac{1}{2} = 1.5$</b>؛ <b>$V(Y) = 3 \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{3}{4} = 0.75$</b>؛ و <b>$\\sigma(Y) = \\frac{\\sqrt{3}}{2} \\approx 0.866$</b>.<br/>
                  الشرط: $P(Y_n \\ge 1) \\gt 0.99 \\iff 1 - (0.5)^n \\gt 0.99 \\iff (0.5)^n \\lt 0.01 \\iff 2^n \\gt 100$. بما أن $2^6 = 64 \\lt 100$ و $2^7 = 128 \\gt 100$، فأقل عدد تكرارات لازم هو <b>$n = 7$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
