window.EulerAcademy.registerAxis('math-12', 'm12-ax3', `

              <div class="space-y-6">
                <!-- 1. Discrete Random Variable X & Binomial Distribution B(n, p) -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-purple-500/15 text-purple-300 text-xs font-bold">1. المتغير العشوائي $X$، قانون الاحتمال، الأمل الرياضي $E(X)$، المغايرة $V(X)$، والانحراف الطرازي، والتوزيع الحداني $B(n,p)$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 134 إلى 136</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-purple-500/30">
                      <b class="text-purple-400 text-sm block mb-1.5">⚡ أ) المتغير العشوائي الحقيقي، الأمل الرياضي $E(X)$، والمغايرة $V(X)$:</b>
                      • <b>المتغير العشوائي $X$:</b> تطبيق يربط كل إمكانية من $\\Omega$ بعدد حقيقي، وتُسمى مجموعة القيم التي يأخذها $X(\\Omega) = \\{x_1, x_2, \\dots, x_m\\}$.<br/>
                      • <b>قانون احتمال $X$:</b> تحديد $p_i = P(X = x_i)$ لكل $x_i \\in X(\\Omega)$، مع تحقق القاعدة الإلزامية:<br/>
                      $$\\sum_{i=1}^{m} P(X = x_i) = 1$$
                      • <b>الأمل الرياضي (Espérance):</b><br/>
                      $$E(X) = \\sum_{i=1}^{m} x_i \\, P(X = x_i)$$
                      • <b>المغايرة (Variance) والانحراف الطرازي (Écart-type):</b><br/>
                      $$E(X^2) = \\sum_{i=1}^{m} x_i^2 \\, P(X = x_i) \\quad ; \\quad V(X) = E(X^2) - \\bigl(E(X)\\bigr)^2 \\ge 0$$
                      $$\\sigma(X) = \\sqrt{V(X)}$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">📐 ب) التوزيع الحداني (القانون ثنائي الحدين) $\\mathcal{B}(n, p)$:</b>
                      • عند تكرار نفس التجربة العشوائية <b>$n$ مرة في شروط مستقلة</b>، حيث يتكرر حدث «نجاح» $S$ باحتمال ثابت $p = P(S)$ (وفشل $\\bar{S}$ باحتمال $1 - p$)، فإن المتغير العشوائي $Y$ الذي يحصي <b>عدد النجاحات</b> خلال $n$ اختبارات يتبع <b>القانون الحداني ذا الوسيطين $(n, p)$</b> ونرمز له بـ $Y \\sim \\mathcal{B}(n, p)$.<br/>
                      • لكل $k \\in \\{0, 1, \\dots, n\\}$:<br/>
                      $$P(Y = k) = C_n^k \\, p^k \\, (1 - p)^{n - k}$$
                      • <b>المؤشرات الإحصائية الفورية للتوزيع الحداني $\\mathcal{B}(n, p)$:</b><br/>
                      $$E(Y) = n p \\qquad ; \\qquad V(Y) = n p (1 - p) \\qquad ; \\qquad \\sigma(Y) = \\sqrt{n p (1 - p)}$$
                      • <b>قاعدة الحدث المضاد الفورية:</b> $P(Y \\ge 1) = 1 - P(Y = 0) = 1 - (1 - p)^n$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Discrete Probability Distribution Bars + Binomial Summary Card -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardRandomVariableAndBinomial">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 تمثيل قانون احتمال $X$ (مؤشرات التمركز والتشتت) وصيغ القانون الحداني $\\mathcal{B}(n, p)$</span>
                      <span class="text-[11px] text-purple-400" dir="ltr">$E(X)=\\sum xi \\cdot \\pi \\;\\mid\\; V(X)=E(X^{2})-E(X)^{2} \\;\\mid\\; Y~B(n,p): E=np, V=np(1-p)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <!-- Left Panel: Probability Law Bar Chart (x: 12..344) -->
                        <rect x="12" y="12" width="332" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="178" y="30" fill="#e9d5ff" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Loi de probabilite de X &amp; Dispersion</text>

                        <!-- Axes for distribution bars -->
                        <line x1="48" y1="184" x2="322" y2="184" stroke="#64748b" stroke-width="1.4"/>
                        <line x1="56" y1="46" x2="56" y2="192" stroke="#64748b" stroke-width="1.4"/>
                        <foreignObject x="0" y="43.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.68px;" data-svg-math="P(X)"></div></foreignObject>
                        <text x="326" y="196" fill="#cbd5e1" font-size="8" font-family="monospace" text-anchor="end">xi</text>

                        <!-- Three bars representing P(0)=0.3, P(1)=0.6, P(2)=0.1 -->
                        <rect x="86" y="116" width="38" height="68" rx="4" fill="rgba(34,211,238,0.28)" stroke="#22d3ee" stroke-width="1.4"/>
                        <text x="105" y="109" fill="#67e8f9" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">0.30</text>
                        <foreignObject x="65" y="187.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="x_{1}=0"></div></foreignObject>

                        <rect x="164" y="64" width="38" height="120" rx="4" fill="rgba(192,132,252,0.32)" stroke="#c084fc" stroke-width="1.5"/>
                        <text x="183" y="57" fill="#e9d5ff" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">0.60</text>
                        <foreignObject x="143" y="187.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="x_{2}=1"></div></foreignObject>

                        <rect x="242" y="156" width="38" height="28" rx="4" fill="rgba(52,211,153,0.28)" stroke="#34d399" stroke-width="1.4"/>
                        <text x="261" y="149" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">0.10</text>
                        <foreignObject x="221" y="187.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="x_{3}=2"></div></foreignObject>

                        <!-- Mean marker E(X) = 0.80 at x = 167 -->
                        <line x1="156" y1="48" x2="156" y2="184" stroke="#fbbf24" stroke-width="1.5" stroke-dasharray="4,3"/>
                        <foreignObject x="79" y="43.1" width="71.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="E(X)=0.8"></div></foreignObject>

                        <foreignObject x="34" y="207.8" width="288.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:6.84px;font-weight:700;" data-svg-math="\\text{Verif}: \\sum (\\pi ) = 1 \\;\\mid\\; V(X) = E(X^{2}) - [E(X)]^{2} \\ge 0"></div></foreignObject>

                        <!-- Right Panel: Binomial Law Rules B(n, p) (x: 356..668) -->
                        <rect x="356" y="12" width="312" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="400" y="18.4" width="224.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.83px;font-weight:700;" data-svg-math="Loi \\text{Binomiale} B(n, p) - 2BAC PC"></div></foreignObject>

                        <rect x="370" y="42" width="284" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <text x="512" y="57" fill="#67e8f9" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">1. Cadre obligatoire:</text>
                        <foreignObject x="378.5" y="62.5" width="267.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.1px;" data-svg-math="n \\text{epreuves identiques} \\&amp; \\text{INDEPENDANTES} (\\text{proba} p)"></div></foreignObject>

                        <rect x="370" y="88" width="284" height="38" rx="7" fill="#0f172a" stroke="#c084fc" stroke-width="0.9"/>
                        <foreignObject x="385.5" y="92.1" width="253.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e9d5ff;font-size:7.87px;font-weight:700;" data-svg-math="2. \\text{Formule de probabilite} (0 \\le k \\le n):"></div></foreignObject>
                        <foreignObject x="388.5" y="108.5" width="247.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.3px;" data-svg-math="P(Y = k) = C(n, k) \\cdot p^k \\cdot (1 - p)^(n - k)"></div></foreignObject>

                        <rect x="370" y="134" width="284" height="40" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <text x="512" y="149" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">3. Esperance &amp; Variance:</text>
                        <foreignObject x="367" y="151.8" width="290.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:6.75px;" data-svg-math="E(Y) = n \\cdot p \\;\\mid\\; V(Y) = n \\cdot p \\cdot (1-p) \\;\\mid\\; \\sigma = \\sqrt{V}"></div></foreignObject>

                        <rect x="370" y="182" width="284" height="38" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <foreignObject x="404.5" y="186.8" width="215.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.68px;font-weight:700;" data-svg-math="4. &quot;Au \\text{moins} 1 \\text{succes}&quot; \\text{en} B(n, p):"></div></foreignObject>
                        <foreignObject x="393.5" y="202.5" width="237.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.3px;" data-svg-math="P(Y \\ge 1) = 1 - P(Y = 0) = 1 - (1 - p)^n"></div></foreignObject>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: إهمال التحقق من $\\sum P(X = x_i) = 1$</b>
                      قبل الانتقال لحساب $E(X)$، اجمع كل احتمالات جدول قانون الاحتمال وتأكد أن مجموعها يساوي $1$ بالضبط! إن لم يساوِ $1$، فقد سقطت حالة من $X(\\Omega)$ أو أُغفل معامل ترتيب في السحب بالتتابع.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: تربيع الاحتمالات $p_i^2$ أو نسيان تربيع $E(X)$ في المغايرة</b>
                      في صيغة كونيغ-هويغنس $V(X) = \\sum x_i^2 p_i - \\bigl(E(X)\\bigr)^2$، نربّع <b>قيم المتغير $x_i$ فقط</b> ولا نربع $p_i$ أبداً! وتأكد في كل مسألة من أن الناتج النهائي $V(X) \\ge 0$ قبل أخذ الجذر المربع $\\sigma(X) = \\sqrt{V(X)}$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: تطبيق التوزيع الحداني $B(n, p)$ في سحب بدون إحلال</b>
                      القانون الحداني لا يُطبّق إلا عندما تتكرر التجربة <b>في شروط مستقلة</b> (بإحلال، أو رمي نرد/قطعة مراراً، أو أخذ عينة مستقلة). في السحب في آن واحد أو بدون إحلال يتغير احتمال النجاح من سحبة لأخرى، فنحسب $P(X=k)$ بالتعداد ($C_n^p$ أو $A_n^p$)!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: إضاعة الوقت في جمع كل حدود $P(Y \\ge 1)$ أو $P(Y \\ge 2)$</b>
                      عند حساب $P(Y \\ge 1)$ في $\\mathcal{B}(n, p)$ استعمل فوراً $1 - P(Y = 0) = 1 - (1-p)^n$. وإذا طُلب $P(Y \\ge 2)$ وكان $n \\ge 4$، احسب $1 - [P(Y = 0) + P(Y = 1)]$ بدل جمع أربع حالات!
                    </div>
                  </div>
                </div>

                <!-- 3. Two Rigorous Worked Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6 space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="px-3 py-1 rounded-lg bg-purple-500/15 text-purple-300 text-xs font-bold">3. تطبيقان نموذجيان محلولان بسلم التنقيط الرسمي</span>
                    <span class="text-xs text-slate-400 font-mono">تحرير كامل — صفر ضياع للنقط</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-purple-400">تطبيق 1 (وطني نموذجي): المتغير العشوائي في سحب تزامني — جدول الاحتمال، $E(X)$، $V(X)$، و $\\sigma(X)$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يحتوي صندوق على $5$ كرات لا يُميّز بينها باللمس: <b>$3$ كرات بيضاء</b> و <b>$2$ كرتين حمراوين</b>. نسحب عشوائياً وفي آن واحد <b>$2$ كرتين</b> من الصندوق، وليكن $X$ المتغير العشوائي الذي يساوي <b>عدد الكرات الحمراء المسحوبة</b>.<br/>
                      <b>1.</b> حدّد مجموعة القيم $X(\\Omega)$ وقانون احتمال المتغير العشوائي $X$ في جدول منسّق، ثم تحقق من $\\sum P(X = x_i) = 1$. <span class="text-emerald-400 font-mono">(1.25 ن)</span><br/>
                      <b>2.</b> احسب الأمل الرياضي $E(X)$ والمغايرة $V(X)$ والانحراف الطرازي $\\sigma(X)$. <span class="text-emerald-400 font-mono">(1.25 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-purple-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-purple-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. قانون احتمال $X$ (1.25 ن):</b> السحب تزامني، إذن $\\text{Card}(\\Omega) = C_5^2 = 10$. عدد الكرات الحمراء في سحبة من كرتين يأخذ القيم <b>$X(\\Omega) = \\{0, 1, 2\\}$</b>:<br/>
                      • $P(X = 0) = \\frac{C_3^2}{10} = \\frac{3}{10}$ (كرتان بيضاوان).<br/>
                      • $P(X = 1) = \\frac{C_3^1 \\times C_2^1}{10} = \\frac{6}{10} = \\frac{3}{5}$ (واحدة بيضاء وواحدة حمراء).<br/>
                      • $P(X = 2) = \\frac{C_2^2}{10} = \\frac{1}{10}$ (كرتان حمراوان).<br/>
                      <i>تحقق:</i> $\\frac{3}{10} + \\frac{6}{10} + \\frac{1}{10} = \\frac{10}{10} = 1$.</p>
                      <p><b>2. المؤشرات الإحصائية (1.25 ن):</b><br/>
                      • <b>$E(X) = 0 \\cdot \\frac{3}{10} + 1 \\cdot \\frac{6}{10} + 2 \\cdot \\frac{1}{10} = \\frac{8}{10} = \\frac{4}{5} = 0.80$</b>.<br/>
                      • $E(X^2) = 0^2 \\cdot \\frac{3}{10} + 1^2 \\cdot \\frac{6}{10} + 2^2 \\cdot \\frac{1}{10} = \\frac{6 + 4}{10} = 1$.<br/>
                      • <b>$V(X) = E(X^2) - \\bigl(E(X)\\bigr)^2 = 1 - \\left(\\frac{4}{5}\\right)^2 = 1 - \\frac{16}{25} = \\frac{9}{25} = 0.36$</b>.<br/>
                      • <b>$\\sigma(X) = \\sqrt{V(X)} = \\sqrt{\\frac{9}{25}} = \\frac{3}{5} = 0.60$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): التوزيع الحداني $\\mathcal{B}(n, p)$ عبر تكرار تجربة مستقلة</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يحتوي صندوق على $3$ كرات زرقاء و$6$ كرات صفراء لا يُميّز بينها باللمس. نسحب كرة واحدة عشوائياً (احتمال الحصول على كرة زرقاء هو $p = \\frac{3}{9} = \\frac{1}{3}$)، ثم نعيدها إلى الصندوق. نكرر هذه التجربة <b>$4$ مرات متتالية بإرجاع الكرة</b>، وليكن $Y$ المتغير العشوائي الذي يساوي عدد المرات التي تظهر فيها كرة زرقاء.<br/>
                      <b>1.</b> برّر أن $Y$ يتبع توزيعاً حدانياً محدداً وسيطيه، ثم احسب $P(Y = 1)$ و $P(Y \\ge 1)$. <span class="text-emerald-400 font-mono">(1.25 ن)</span><br/>
                      <b>2.</b> احسب $P(Y = 2)$، ثم استنتج $E(Y)$ و $V(Y)$ و $\\sigma(Y)$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-purple-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-purple-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تبرير التوزيع الحداني وحساب $P(Y=1)$ و $P(Y \\ge 1)$ (1.25 ن):</b><br/>
                      بما أن التجربة تتكرر $n = 4$ مرات في <b>شروط مستقلة</b> (السحب بإرجاع الكرة في كل مرة)، واحتمال النجاح (سحب زرقاء) ثابت $p = \\frac{1}{3}$، فإن <b>$Y \\sim \\mathcal{B}\\!\\left(4,\\; \\frac{1}{3}\\right)$</b> و $Y(\\Omega) = \\{0, 1, 2, 3, 4\\}$.<br/>
                      • <b>$P(Y = 1) = C_4^1 \\left(\\frac{1}{3}\\right)^1 \\left(\\frac{2}{3}\\right)^3 = 4 \\times \\frac{1}{3} \\times \\frac{8}{27} = \\frac{32}{81}$</b>.<br/>
                      • بالحدث المضاد: $P(Y = 0) = C_4^0 \\left(\\frac{1}{3}\\right)^0 \\left(\\frac{2}{3}\\right)^4 = \\frac{16}{81} \\implies$ <b>$P(Y \\ge 1) = 1 - P(Y = 0) = 1 - \\frac{16}{81} = \\frac{65}{81}$</b>.</p>
                      <p><b>2. حساب $P(Y=2)$ والمؤشرات الفورية (1.00 ن):</b><br/>
                      • <b>$P(Y = 2) = C_4^2 \\left(\\frac{1}{3}\\right)^2 \\left(\\frac{2}{3}\\right)^2 = 6 \\times \\frac{1}{9} \\times \\frac{4}{9} = \\frac{24}{81} = \\frac{8}{27}$</b>.<br/>
                      • <b>$E(Y) = n p = 4 \\times \\frac{1}{3} = \\frac{4}{3}$</b>؛<br/>
                      • <b>$V(Y) = n p (1 - p) = 4 \\times \\frac{1}{3} \\times \\frac{2}{3} = \\frac{8}{9}$</b>؛ و <b>$\\sigma(Y) = \\sqrt{\\frac{8}{9}} = \\frac{2\\sqrt{2}}{3} \\approx 0.943$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">دمج التوزيع الحداني $\\mathcal{B}(3, \\frac{1}{3})$ مع متغير الربح الجبري $G$ في لعبة رهان!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نرمي $3$ مرات متتالية نرداً متوازناً أوجهه مرقمة من $1$ إلى $6$. نعتبر «النجاح» ظهور مضاعف للعدد $3$ ($\\{3, 6\\}$، احتماله $p = \\frac{1}{3}$).<br/>
                    يربح اللاعب $+6$ نقط عن كل ظهور لمضاعف $3$، ويخسر $-3$ نقط عن كل رمية أخرى (أي الربح الجبري هو $G = 6Y - 3(3 - Y) = 9Y - 9$ حيث $Y$ عدد النجاحات).<br/>
                    حدد قانون احتمال $G$ ثم احسب أمله الرياضي $E(G)$ وانحرافه الطرازي $\\sigma(G)$: هل اللعبة عادلة أم رابحة أم خاسرة؟
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• بما أن الرميات الثلاث مستقلة: $Y \\sim \\mathcal{B}\\!\\left(3,\\; \\frac{1}{3}\\right)$ ومنه $G(\\Omega) = \\{-9, 0, +9, +18\\}$:<br/>
                      1) $P(G = -9) = P(Y = 0) = \\left(\\frac{2}{3}\\right)^3 = \\frac{8}{27}$.<br/>
                      2) $P(G = 0) = P(Y = 1) = 3 \\cdot \\frac{1}{3} \\cdot \\left(\\frac{2}{3}\\right)^2 = \\frac{12}{27} = \\frac{4}{9}$.<br/>
                      3) $P(G = 9) = P(Y = 2) = 3 \\cdot \\left(\\frac{1}{3}\\right)^2 \\cdot \\frac{2}{3} = \\frac{6}{27} = \\frac{2}{9}$.<br/>
                      4) $P(G = 18) = P(Y = 3) = \\left(\\frac{1}{3}\\right)^3 = \\frac{1}{27}$.<br/>
                      • <b>الأمل الرياضي:</b> $E(G) = \\frac{-72 + 0 + 54 + 18}{27} = \\mathbf{0}$ (وبما أن $E(G) = 0$ فاللعبة <b>عادلة</b> تماماً!).<br/>
                      • <b>المغايرة والانحراف الطرازي:</b> $E(G^2) = \\frac{81(8) + 0 + 81(6) + 324(1)}{27} = \\frac{1458}{27} = 54 \\implies V(G) = 54 - 0^2 = 54$ و <b>$\\sigma(G) = \\sqrt{54} = 3\\sqrt{6} \\approx 7.35$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
