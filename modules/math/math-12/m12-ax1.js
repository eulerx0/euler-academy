window.EulerAcademy.registerAxis('math-12', 'm12-ax1', `

              <div class="space-y-6">
                <!-- 1. Combinatorics & Equiprobability Rules -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. المبدأ الأساسي للتعداد، نماذج السحب الثلاثة ($n^p, A_n^p, C_n^p$)، واحتمال حدث</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 126 إلى 130</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) المبدأ الأساسي للتعداد ونماذج السحب + معامل الترتيب:</b>
                      • <b>المبدأ الأساسي للتعداد (وشجرة الاختيارات):</b> إذا تكوّنت تجربة من $k$ مراحل بعدد إمكانيات $n_1, n_2, \\dots, n_k$، فعدد النتائج الكلي هو الجداء $n_1 \\times n_2 \\times \\dots \\times n_k$.<br/>
                      • <b>سحب $p$ عنصراً من بين $n$ عنصراً ($0 \\le p \\le n$):</b><br/>
                      1) <b>في آن واحد (تزامني — Simultané):</b> الترتيب غير مهم وبدون تكرار $\\implies$ <b>التوليفات</b>:<br/>
                      $$C_n^p = \\frac{n!}{p!\\,(n-p)!} \\qquad (C_n^0 = C_n^n = 1,\\; C_n^1 = n)$$
                      2) <b>بالتتابع وبدون إحلال (Sans remise):</b> الترتيب مهم وبدون تكرار $\\implies$ <b>الترتيبات</b>:<br/>
                      $$A_n^p = \\frac{n!}{(n-p)!} = n(n-1)\\cdots(n-p+1) \\qquad (A_n^n = n!)$$
                      3) <b>بالتتابع وبإحلال (Avec remise):</b> الترتيب مهم مع التكرار $\\implies$ <b>الترتيبات بتكرار</b> $n^p$.<br/>
                      • <b>معامل الترتيب (في السحب بالتتابع فقط لأصناف مختلطة):</b> إذا سحبنا بالتتابع $p$ كرة منها $p_1$ من صنف و$p_2$ من ثانٍ ($p_1 + p_2 = p$) نضرب في:
                      $$\\alpha = \\frac{p!}{p_1!\\,p_2!\\cdots}$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📐 ب) حساب احتمال حدث، فرضية تساوي الاحتمالات، وعمليات الأحداث:</b>
                      • لكل حدث $A$ من كون الإمكانيات $\\Omega$: $0 \\le P(A) \\le 1$، $P(\\emptyset) = 0$ (مستحيل)، و $P(\\Omega) = 1$ (أكيد).<br/>
                      • <b>فرضية تساوي الاحتمالات (Équiprobabilité):</b> عند سحب كرات لا يُميّز بينها باللمس أو نرد متوازن:<br/>
                      $$P(A) = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)}$$
                      • <b>الحدث المضاد $\\bar{A}$:</b> <b>$P(\\bar{A}) = 1 - P(A)$</b>.<br/>
                      (يُستعمل تلقائياً لترجمة عبارة <b>«على الأقل واحد»</b>: على الأقل كرة حمراء $\\iff$ مضاد «لا توجد أي كرة حمراء»).<br/>
                      • <b>اتحاد حدثين وتقاطعهما:</b><br/>
                      $$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$
                      • إذا كان الحدثان $A$ و $B$ <b>غير منسجمين (منفصلين)</b> أي $A \\cap B = \\emptyset$ فإن:<br/>
                      $$P(A \\cup B) = P(A) + P(B)$$
                    </div>
                  </div>

                  <!-- SVG Diagram: Combinatorics Decision Tree & Event Algebra -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardCombinatoricsThreeTirages">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 خطاطة الاختيار السريع لنموذج التعداد وقوانين الأحداث</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\text{Simultane}: C(n,p) \\;\\mid\\; \\text{Sans remise}: A(n,p) \\;\\mid\\; \\text{Avec remise}: n^p \\;\\mid\\; \\text{Ordre}: p!/(p1!p2!)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <!-- Left Panel: Combinatorics Flowchart (x: 12..364) -->
                        <rect x="12" y="12" width="352" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="57.5" y="18.4" width="261.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.83px;font-weight:700;" data-svg-math="\\text{Choix du modele} (n \\text{elements}, p \\text{tires})"></div></foreignObject>

                        <!-- Root decision -->
                        <rect x="108" y="40" width="160" height="24" rx="6" fill="#0f172a" stroke="#22d3ee" stroke-width="1.1"/>
                        <foreignObject x="114.5" y="45.1" width="147.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.87px;font-weight:700;" data-svg-math="L'ordre \\text{compte}-t-il ?"></div></foreignObject>

                        <!-- Left branch: YES ordered -->
                        <line x1="142" y1="64" x2="106" y2="88" stroke="#34d399" stroke-width="1.4"/>
                        <text x="106" y="79" fill="#6ee7b7" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="end">OUI</text>
                        <rect x="24" y="88" width="164" height="24" rx="6" fill="#0f172a" stroke="#34d399" stroke-width="1"/>
                        <foreignObject x="20.5" y="93.8" width="171.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a7f3d0;font-size:7.68px;font-weight:700;" data-svg-math="\\text{Avec remise} (\\text{repetition}) ?"></div></foreignObject>

                        <!-- Sub-left: AVEC remise -->
                        <line x1="68" y1="112" x2="62" y2="132" stroke="#fbbf24" stroke-width="1.3"/>
                        <rect x="22" y="132" width="78" height="58" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1"/>
                        <text x="61" y="147" fill="#fde68a" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">OUI</text>
                        <foreignObject x="21" y="149.7" width="80.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fbbf24;font-size:10.56px;font-weight:700;" data-svg-math="n^p"></div></foreignObject>
                        <text x="61" y="180" fill="#cbd5e1" font-size="7" font-family="monospace" text-anchor="middle">avec remise</text>

                        <!-- Sub-right: SANS remise -->
                        <line x1="144" y1="112" x2="150" y2="132" stroke="#22d3ee" stroke-width="1.3"/>
                        <rect x="108" y="132" width="84" height="58" rx="7" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" stroke-width="1"/>
                        <text x="150" y="147" fill="#67e8f9" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">NON</text>
                        <foreignObject x="109" y="149.7" width="82.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#22d3ee;font-size:10.56px;font-weight:700;" data-svg-math="A(n, p)"></div></foreignObject>
                        <text x="150" y="180" fill="#cbd5e1" font-size="7" font-family="monospace" text-anchor="middle">sans remise</text>

                        <!-- Right branch: NO simultaneous -->
                        <line x1="234" y1="64" x2="278" y2="88" stroke="#c084fc" stroke-width="1.4"/>
                        <text x="276" y="79" fill="#e9d5ff" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="start">NON</text>
                        <rect x="206" y="88" width="146" height="102" rx="8" fill="rgba(192,132,252,0.12)" stroke="#c084fc" stroke-width="1.1"/>
                        <text x="279" y="110" fill="#e9d5ff" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">Tirage Simultane</text>
                        <foreignObject x="235.5" y="120.4" width="87.0" height="23" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#c084fc;font-size:11.52px;font-weight:700;" data-svg-math="C(n, p)"></div></foreignObject>
                        <foreignObject x="227.5" y="146.5" width="103.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:6.91px;" data-svg-math="n! / (p!(n-p)!)"></div></foreignObject>
                        <text x="279" y="176" fill="#fde68a" font-size="7" font-weight="bold" font-family="monospace" text-anchor="middle">JAMAIS de coeff. d'ordre</text>

                        <foreignObject x="12" y="206.5" width="352.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.1px;font-weight:700;" data-svg-math="\\text{Successif multi}-couleurs \\implies \\text{Coeff} d'ordre = p! / (p1! \\cdot p2! ...)"></div></foreignObject>

                        <!-- Right Panel: Probability Algebra (x: 376..668) -->
                        <rect x="376" y="12" width="292" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="522" y="30" fill="#6ee7b7" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Equiprobabilite &amp; Operations</text>

                        <rect x="390" y="42" width="264" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <foreignObject x="395.5" y="46.1" width="253.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.87px;font-weight:700;" data-svg-math="1. Loi \\text{uniforme} (\\text{boules indiscernables}):"></div></foreignObject>
                        <foreignObject x="432.5" y="61.8" width="179.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.49px;" data-svg-math="P(A) = \\text{Card}(A) / \\text{Card}(\\Omega )"></div></foreignObject>

                        <rect x="390" y="88" width="264" height="38" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <text x="522" y="103" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">2. Contraire ("Au moins 1"):</text>
                        <foreignObject x="456.5" y="107.8" width="131.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.49px;" data-svg-math="P(non A) = 1 - P(A)"></div></foreignObject>

                        <rect x="390" y="134" width="264" height="40" rx="7" fill="#0f172a" stroke="#f59e0b" stroke-width="0.9"/>
                        <text x="522" y="149" fill="#fde68a" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">3. Reunion generale de A et B:</text>
                        <foreignObject x="421.5" y="154.5" width="201.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.3px;" data-svg-math="P(A \\cup B) = P(A) + P(B) - P(A \\cap B)"></div></foreignObject>

                        <rect x="390" y="182" width="264" height="38" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <foreignObject x="390" y="186.1" width="264.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.87px;font-weight:700;" data-svg-math="4. \\text{Si} A \\text{et} B \\text{incompatibles} (A \\cap B = \\text{vide}):"></div></foreignObject>
                        <foreignObject x="450" y="202.5" width="144.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.3px;" data-svg-math="P(A \\cup B) = P(A) + P(B)"></div></foreignObject>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: نسيان معامل الترتيب في التتابع (أو إقحامه في التزامني!)</b>
                      في السحب <b>التزامني</b> ($C_n^p$) لا وجود لمعامل الترتيب نهائياً! أما في السحب <b>بالتتابع</b> ($A_n^p$ أو $n^p$) لكرات بأصناف مختلفة (مثلاً: $2$ حمراء و $1$ بيضاء)، نسيان معامل الترتيب $\\frac{3!}{2!1!} = 3$ يُسقط النتيجة إلى الثلث فوراً!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: الخلط بين «الكل يحمل نفس اللون» و«كرة واحدة من كل لون»</b>
                      • «من نفس اللون»: حالات منفصلة تُجمع (مثلاً $3$ حمراء <b>أو</b> $3$ بيضاء $\\implies C_4^3 + C_3^3$).<br/>
                      • «كرة من كل لون»: حالات متزامنة تُضرب ($1$ حمراء <b>و</b> $1$ بيضاء <b>و</b> $1$ خضراء $\\implies C_4^1 \\times C_3^1 \\times C_2^1$).
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: اختزال مجموع الاحتمالات بدون التحقق من التقاطع $A \\cap B$</b>
                      لا تستعمل $P(A \\cup B) = P(A) + P(B)$ إلا بعد التأكد من أن $A \\cap B = \\emptyset$! مثلاً «سحب كرة حمراء أو تحمل الرقم 1» يتقاطعان في الكرات الحمراء الحاملة للرقم 1، فيجب طرح $P(A \\cap B)$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: تعقيد «جداء زوجي» أو «على الأقل واحد» بالحساب المباشر</b>
                      كلما وجدت «على الأقل واحدة...» أو «جداء الأرقام زوجي» (يكفي وجود رقم زوجي واحد على الأقل!)، انتقل فوراً للحدث المضاد: $1 - P(\\bar{E})$ حيث $\\bar{E}$: «جميع الأرقام فردية». أسرع بـ 3 مرات وأكثر أماناً من خطأ السهو!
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): السحب في آن واحد — الألوان، الحدث المضاد، وتوليفة اللون والمجموع</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يحتوي صندوق على $9$ كرات متماثلة لا يُميّز بينها باللمس: <b>$4$ حمراء</b> تحمل الأرقام $\\{1, 1, 2, 2\\}$، و <b>$3$ بيضاء</b> تحمل $\\{1, 2, 2\\}$، و <b>$2$ خضراء</b> تحمل $\\{1, 2\\}$. نسحب عشوائياً وفي آن واحد <b>$3$ كرات</b> من الصندوق.<br/>
                      <b>1.</b> احسب احتمال الحدث $A$: «الحصول على $3$ كرات من نفس اللون». <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب احتمال الحدث $B$: «الحصول على كرة واحدة على الأقل تحمل الرقم $1$». <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب احتمال الحدث $C$: «الحصول على $3$ كرات مختلفة اللون مثنى مثنى ومجموع أرقامها يساوي $4$». <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>تحديد الكون:</b> السحب تزامني ومتساوي الاحتمالات، إذن $\\text{Card}(\\Omega) = C_9^3 = \\frac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = \\mathbf{84}$.</p>
                      <p><b>1. حساب $P(A)$ (0.75 ن):</b> نحصل على $3$ كرات من نفس اللون بسحب $3$ حمراء أو $3$ بيضاء (لا يمكن سحب $3$ خضراء لوجود $2$ فقط):<br/>
                      $\\text{Card}(A) = C_4^3 + C_3^3 = 4 + 1 = 5 \\implies$ <b>$P(A) = \\frac{5}{84}$</b>.</p>
                      <p><b>2. حساب $P(B)$ بالحدث المضاد (0.75 ن):</b> توجد $4$ كرات بالرقم $1$ و $5$ كرات بالرقم $2$. الحدث المضاد $\\bar{B}$ هو «الكرات الثلاث كلها تحمل الرقم $2$»:<br/>
                      $\\text{Card}(\\bar{B}) = C_5^3 = 10 \\implies$ <b>$P(B) = 1 - \\frac{10}{84} = \\frac{74}{84} = \\frac{37}{42}$</b>.</p>
                      <p><b>3. حساب $P(C)$ (0.75 ن):</b> كرة من كل لون ومجموع أرقامها $4$ لا يتحقق إلا بالتشكيلة $\\{1, 1, 2\\}$ (مع اختيار اللون الذي يحمل $2$):<br/>
                      • $(R=2,\\, B=1,\\, V=1) \\implies C_2^1 \\times C_1^1 \\times C_1^1 = 2$؛<br/>
                      • $(R=1,\\, B=2,\\, V=1) \\implies C_2^1 \\times C_2^1 \\times C_1^1 = 4$؛<br/>
                      • $(R=1,\\, B=1,\\, V=2) \\implies C_2^1 \\times C_1^1 \\times C_1^1 = 2$.<br/>
                      إذن $\\text{Card}(C) = 2 + 4 + 2 = 8 \\implies$ <b>$P(C) = \\frac{8}{84} = \\frac{2}{21}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): السحب بالتتابع بدون إحلال ومعامل الترتيب مقابل السحب بإحلال</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يحتوي كيس على $5$ كرات زرقاء و$3$ كرات صفراء لا يُميّز بينها باللمس. نسحب عشوائياً <b>بالتتابع وبدون إحلال</b> $3$ كرات من الكيس.<br/>
                      <b>1.</b> احسب احتمال الحدث $D$: «سحب كرتين زرقاوين وكرة صفراء واحدة». <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> لو تغيّر البروتوكول إلى السحب <b>بالتتابع وبإحلال</b> لـ $3$ كرات، ما احتمال الحدث $E$: «سحب كرتين زرقاوين وصفراء»؟ <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. السحب بالتتابع وبدون إحلال (1.00 ن):</b> عدد السحبات الممكنة هو $\\text{Card}(\\Omega) = A_8^3 = 8 \\times 7 \\times 6 = 336$.<br/>
                      للحدث $D$ (كرتان زرقاوان وصفراء)، معامل الترتيب هو $\\frac{3!}{2!\\,1!} = 3$ (مواضع الكرة الصفراء: أولى أو ثانية أو ثالثة):<br/>
                      $$\\text{Card}(D) = 3 \\times A_5^2 \\times A_3^1 = 3 \\times 20 \\times 3 = 180 \\implies \\mathbf{P(D) = \\frac{180}{336} = \\frac{15}{28}}$$</p>
                      <p><b>2. السحب بالتتابع وبإحلال (1.00 ن):</b> يصبح عدد الإمكانيات $\\text{Card}(\\Omega') = 8^3 = 512$.<br/>
                      بنفس معامل الترتيب $3$: $\\text{Card}(E) = 3 \\times 5^2 \\times 3^1 = 3 \\times 25 \\times 3 = 225 \\implies$ <b>$P(E) = \\frac{225}{512}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">معامل الترتيب + تحديد تقاطع $U \\cap V$ لحساب $P(U \\cup V)$ دون أخطاء!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يحتوي صندوق على $6$ كرات: $3$ خضراء، $2$ بيضاء، و $1$ حمراء. نسحب <b>$3$ كرات بالتتابع وبدون إحلال</b>.<br/>
                    نضع $U$: «سحب كرتين خضراوين على الأقل» و $V$: «الحصول على ألوان مختلفة مثنى مثنى». احسب $P(U \\cup V)$ معللاً هل الحدثان $U$ و $V$ منسجمان أم لا!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• $\\text{Card}(\\Omega) = A_6^3 = 6 \\times 5 \\times 4 = 120$.<br/>
                      • للحدث $U$ ($2$ خضراء و$1$ غير خضراء، <b>أو</b> $3$ خضراء):<br/>
                      $\\text{Card}(U) = \\left(\\frac{3!}{2!1!} \\times A_3^2 \\times A_3^1\\right) + A_3^3 = (3 \\times 6 \\times 3) + 6 = 54 + 6 = 60 \\implies P(U) = \\frac{60}{120} = \\frac{1}{2}$.<br/>
                      • للحدث $V$ ($1$ خضراء و $1$ بيضاء و $1$ حمراء) بمعامل الترتيب $3! = 6$:<br/>
                      $\\text{Card}(V) = 3! \\times (3 \\times 2 \\times 1) = 36 \\implies P(V) = \\frac{36}{120} = \\frac{3}{10}$.<br/>
                      • بما أن الحدث $V$ يحتوي بالضبط على كرة خضراء <b>واحدة</b> بينما $U$ يشترط كرتين على الأقل، فإن <b>$U \\cap V = \\emptyset$</b> (غير منسجمين)، ومنه:<br/>
                      $$P(U \\cup V) = P(U) + P(V) = \\frac{60 + 36}{120} = \\frac{96}{120} = \\mathbf{\\frac{4}{5}}$$</p>
                    </div>
                  </details>
                </div>
              </div>

`);
