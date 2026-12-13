window.EulerAcademy.registerAxis('math-07', 'm07-ax1', `

              <div class="space-y-6">
                <!-- 1. Definition of exp, Inverse Bijection of ln, Algebraic Properties & Equations -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">1. تعريف الدالة الأسية النيبيرية $\\exp$ كدالة عكسية لـ $\\ln$، خصائصها الجبرية، وحل المعادلات والمتراجحات</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/30">
                      <b class="text-amber-400 text-sm block mb-1.5">📘 أ) التعريف بالتقابل العكسي لـ $\\ln$، الإشارة، والرتابة:</b>
                      • بما أن $\\ln$ تقابل متصل وتزايدي قطعا من $]0, +\\infty[$ نحو $\\mathbb{R}$، فإن دالته العكسية تسمى <b>الدالة الأسية النيبيرية $\\exp$</b> ($x \\mapsto e^x$):<br/>
                      $$D_{\\exp} = \\mathbb{R}, \\qquad \\forall x \\in \\mathbb{R}:\\; e^x \\gt 0, \\qquad \\exp(\\mathbb{R}) = ]0, +\\infty[$$
                      (تزايدية قطعا ومتصلة وموجبة قطعا على $\\mathbb{R}$).<br/>
                      • <b>المقابلات الجوهرية والعدد $e$:</b><br/>
                      $$y = e^x \\iff x = \\ln y \\quad (x \\in \\mathbb{R},\\; y \\gt 0)$$
                      $$\\forall x \\in \\mathbb{R}:\\; \\ln(e^x) = x, \\qquad \\forall y \\in ]0, +\\infty[:\\; e^{\\ln y} = y$$
                      $e^0 = 1$ و $e^1 = e \\approx 2.718$؛ $(C_{\\exp})$ و $(C_{\\ln})$ متماثلان بالنسبة للمنصف الأول $(D): y = x$.<br/>
                      • <b>التقعر والمماس في $0$:</b> $(e^x)' = e^x \\gt 0$، معادلة المماس في $(0,1)$ هي $y = x + 1$، ولكل $x \\in \\mathbb{R}$: <b>$e^x \\ge x + 1$</b>.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ ب) الخصائص الجبرية وقواعد حل المعادلات والمتراجحات:</b>
                      لكل $a, b \\in \\mathbb{R}$ ولكل $r \\in \\mathbb{Q}$:<br/>
                      $$e^{a+b} = e^a \\cdot e^b, \\qquad e^{a-b} = \\frac{e^a}{e^b}, \\qquad e^{-a} = \\frac{1}{e^a}, \\qquad (e^a)^r = e^{r\\,a}$$
                      • <b>التموضع بالنسبة لـ $1$ (مهم في جداول الإشارة):</b><br/>
                      $e^x \\gt 1 \\iff x \\gt 0$؛ $e^x = 1 \\iff x = 0$؛ و$e^x \\lt 1 \\iff x \\lt 0$.<br/>
                      • <b>التكافؤات الأساسية في حيز التعريف:</b><br/>
                      $$e^a = e^b \\iff a = b, \\qquad e^a \\lt e^b \\iff a \\lt b$$
                      • لحل $e^x = k$: إذا كان $k \\gt 0$ فالوحيد هو $x = \\ln k$؛ وإذا كان <b>$k \\le 0$ فالمعادلة مستحيلة</b> ($S = \\emptyset$).<br/>
                      • في المعادلات من الدرجة 2: نضع <b>$X = e^x \\gt 0$</b> ونُقصي أي حل $X \\le 0$!
                    </div>
                  </div>

                  <!-- SVG Diagram: Inverse Symmetry (C_exp) & (C_ln) wrt y=x, Tangent y=x+1 & Key Equivalents -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardExpSymmetryAndProps">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 التماثل الهندسي لـ $(C_{\\exp})$ و$(C_{\\ln})$ بالنسبة لـ $(D): y = x$ والمماس $y = x + 1$</span>
                      <span class="text-[11px] text-amber-400" dir="ltr">$\\exp : R \\to ]0,+\\infty [ \\;\\mid\\; e^x \\gt 0 \\;\\mid\\; e^x \\ge x+1$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 235" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM7Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Curves C_exp, C_ln, y=x, Tangent y=x+1 -->
                        <rect x="12" y="12" width="388" height="210" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <line x1="40" y1="145" x2="380" y2="145" stroke="#475569" stroke-width="1.5" marker-end="url(#arrM7Ax1)"/>
                        <line x1="150" y1="214" x2="150" y2="24" stroke="#475569" stroke-width="1.5" marker-end="url(#arrM7Ax1)"/>
                        <foreignObject x="384" y="136.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.6px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="92" y="15.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:9.6px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                        <!-- Symmetry line y = x -->
                        <line x1="88.8" y1="199.4" x2="276" y2="33" stroke="#c084fc" stroke-width="1.4" stroke-dasharray="5,4"/>
                        <foreignObject x="282" y="25.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="y = x"></div></foreignObject>

                        <!-- Tangent at (0,1): y = x + 1 -->
                        <line x1="96" y1="161" x2="236.4" y2="36.2" stroke="#34d399" stroke-width="1.3" stroke-dasharray="3,3"/>
                        <foreignObject x="88" y="164.4" width="75.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="T: y=x+1"></div></foreignObject>

                        <!-- Curve exp(x) -->
                        <path d="M 63.6,142.1 L 67.4,141.8 L 71.2,141.4 L 74.9,141.0 L 78.7,140.6 L 82.5,140.1 L 86.3,139.5 L 90.1,138.9 L 93.8,138.3 L 97.6,137.5 L 101.4,136.7 L 105.2,135.8 L 109.0,134.8 L 112.7,133.6 L 116.5,132.4 L 120.3,131.0 L 124.1,129.4 L 127.9,127.7 L 131.6,125.8 L 135.4,123.7 L 139.2,121.3 L 143.0,118.7 L 146.8,115.8 L 150.5,112.5 L 154.3,108.9 L 158.1,104.9 L 161.9,100.5 L 165.7,95.6 L 169.4,90.1 L 173.2,84.0 L 177.0,77.3 L 180.8,69.8 L 184.6,61.4 L 188.3,52.2 L 192.1,41.9 L 195.9,30.5" fill="none" stroke="#fbbf24" stroke-width="2.6"/>
                        <circle cx="150" cy="113" r="3.8" fill="#fbbf24"/>
                        <foreignObject x="198" y="15.8" width="71.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="y = e^x"></div></foreignObject>
                        <text x="142" y="108" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">(0,1)</text>

                        <!-- Curve ln(x) -->
                        <path d="M 155.8,203.6 L 159.2,188.7 L 162.6,178.6 L 166.0,170.9 L 169.4,164.7 L 172.9,159.5 L 176.3,155.1 L 179.7,151.2 L 183.1,147.7 L 186.5,144.5 L 190.0,141.7 L 193.4,139.0 L 196.8,136.6 L 200.2,134.3 L 203.6,132.2 L 207.1,130.3 L 210.5,128.4 L 213.9,126.6 L 217.3,125.0 L 220.7,123.4 L 224.2,121.9 L 227.6,120.4 L 231.0,119.1 L 234.4,117.7 L 237.8,116.5 L 241.3,115.2 L 244.7,114.1 L 248.1,112.9 L 251.5,111.8 L 254.9,110.8 L 258.4,109.7 L 261.8,108.7 L 265.2,107.8 L 268.6,106.8 L 272.0,105.9 L 275.5,105.0 L 278.9,104.2 L 282.3,103.4 L 285.7,102.5 L 289.1,101.7 L 292.6,101.0 L 296.0,100.2" fill="none" stroke="#22d3ee" stroke-width="2.4"/>
                        <circle cx="186" cy="145" r="3.8" fill="#22d3ee"/>
                        <foreignObject x="302" y="91.8" width="84.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="y = \\ln (x)"></div></foreignObject>
                        <text x="192" y="160" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace">(1,0)</text>

                        <!-- Right Panel: Key algebraic equivalences & traps -->
                        <rect x="414" y="12" width="254" height="210" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <text x="541" y="34" fill="#fde68a" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">Reflexes Equations &amp; Signes</text>
                        <line x1="428" y1="45" x2="654" y2="45" stroke="#334155" stroke-width="1"/>

                        <foreignObject x="430" y="55.8" width="194.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="e^x \\gt 0 \\text{pour tout} x \\text{dans} R"></div></foreignObject>
                        <foreignObject x="430" y="79.8" width="207.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:9.12px;" data-svg-math="e^x = k (k \\le 0) \\implies S = \\text{Vide}"></div></foreignObject>
                        <foreignObject x="430" y="103.8" width="162.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;" data-svg-math="e^a \\lt e^b \\iff a \\lt b"></div></foreignObject>
                        <foreignObject x="430" y="127.8" width="213.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:9.12px;" data-svg-math="X = e^x \\gt 0 (\\text{rejeter} X \\le 0!)"></div></foreignObject>

                        <line x1="428" y1="158" x2="654" y2="158" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="464.5" y="169.8" width="153.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Signe de} (e^x - 1):"></div></foreignObject>
                        <foreignObject x="416" y="191.8" width="250.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:9.12px;" data-svg-math="x \\lt 0: neg \\;\\mid\\; x = 0: 0 \\;\\mid\\; x \\gt 0: pos"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ الجذر السالب لـ $X=e^x$ والمقام والتربيع الموجه</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «حساب $\\ln(k)$ أو الاحتفاظ بحل سالب بعد وضع $X = e^x$!»</b>
                      عند تحويل المعادلة إلى $aX^2 + bX + c = 0$ (حيث $X = e^x$)، يجب إقصاء كل جذر يحقق <b>$X \\le 0$</b> فوراً لأن $e^x \\gt 0$ دائماً في $\\mathbb{R}$؛ فمثلاً $e^x = -\\frac{1}{2}$ مرفوضة ولا وجود لـ $\\ln(-\\frac{1}{2})$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «خلط $(e^a)^b = e^{ab}$ مع $e^a \\cdot e^b = e^{a+b}$ أو $e^{a+b} = e^a + e^b$!»</b>
                      لا تُوزع الدالة الأسية على الجمع أبداً ($e^{a+b} \\neq e^a + e^b$)، بل تحول <b>الجمع في الأس إلى جداء</b>؛ واحذر من $(e^x)^2 = e^{2x}$ وليس $e^{x^2}$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «الضرب المتسرع في $(e^x - 1)$ داخل متراجحة دون فحص إشارته!»</b>
                      تتغير إشارة $e^x - 1$ عند $x = 0$! لذا لا يجوز ضرب طرفي متراجحة في $(e^x - 1)$ دون فصل الحالتين $x \\gt 0$ و$x \\lt 0$؛ بل يجب نقل كل الحدود لطرف واحد وتوحيد المقام ودراسة الإشارة في جدول.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «تربيع متراجحة لاجذرية أسية مثل $\\sqrt{u(x)} \\lt e^x - 1$ دون شرط الإيجابية!»</b>
                      لكي يصح التربيع في $\\sqrt{A} \\lt B$ يجب تحقق شرطين معاً قبل التربيع: <b>$A \\ge 0$</b> (حيز التعريف) <b>و $B \\gt 0$</b> (لأن $\\sqrt{A} \\ge 0$)؛ وإلا ستُدرَج حلول خاطئة مثل $x \\le 0$!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): معادلات أسية بتغيير المتغير ومتراجحة كسرية مع إشارة المقام</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> حل في $\\mathbb{R}$ المعادلتين: &nbsp; أ) $e^{2x} - 5 e^x + 4 = 0$؛ &nbsp; ب) $2 e^x - 3 - 2 e^{-x} = 0$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> حدّد حيز تعريف المتراجحة $\\frac{e^{2x} - 3 e^x + 2}{e^x - 1} \\le 0$ ثم حلها بدقة في $\\mathbb{R}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حل المعادلتين في $\\mathbb{R}$ (1.00 ن):</b><br/>
                      • أ) بوضع $X = e^x \\gt 0$: $X^2 - 5X + 4 = 0 \\iff (X-1)(X-4) = 0 \\iff X=1$ أو $X=4$ (مقبولان).<br/>
                      $e^x = 1 \\iff x = 0$؛ و$e^x = 4 \\iff x = \\ln 4 = 2\\ln 2$. إذن <b>$S_1 = \\{0,\\; 2\\ln 2\\}$</b>.<br/>
                      • ب) بالضرب في $e^x \\gt 0$: $2e^{2x} - 3e^x - 2 = 0$. بوضع $X = e^x \\gt 0$: $2X^2 - 3X - 2 = 0$، جذراه $\\Delta = 25$ هما $X_1 = 2$ و$X_2 = -\\frac{1}{2} \\lt 0$ (<b>مرفوض</b> لأن $e^x \\gt 0$). ومنه $e^x = 2 \\implies$ <b>$S_2 = \\{\\ln 2\\}$</b>.</p>
                      <p><b>2. حل المتراجحة الكسرية (1.00 ن):</b><br/>
                      • حيز التعريف: $e^x - 1 \\neq 0 \\iff e^x \\neq 1 \\iff x \\neq 0$، أي $D = \\mathbb{R}\\setminus\\{0\\}$.<br/>
                      • لكل $x \\in D$: بتعميل البسط نجد $(e^x - 1)(e^x - 2)$، فبالاختزال على $(e^x - 1) \\neq 0$ تصبح المتراجحة مكافئة على $D$ لـ: $e^x - 2 \\le 0 \\iff e^x \\le 2 \\iff x \\le \\ln 2$.<br/>
                      • باستبعاد $0 \\notin D$ تكون مجموعة الحلول هي: <b>$S = ]-\\infty,\\; 0[ \\cup ]0,\\; \\ln 2]$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: نظمة أسية في $\\mathbb{R}^2$، وبرهان متفاوتة التحدب $e^x \\ge x + 1$ وتطبيقها العددي</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> حل في $\\mathbb{R}^2$ النظمة: $\\begin{cases} 2 e^x - 3 e^y = 1 \\\\ e^x + 2 e^y = 11 \\end{cases}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> أدرس تغيرات الدالة $\\varphi(x) = e^x - x - 1$ على $\\mathbb{R}$ لإثبات أن $e^x \\ge x + 1$ لكل $x \\in \\mathbb{R}$، ثم استنتج لكل $n \\in \\mathbb{N}^*$: $\\left(1 + \\frac{1}{n}\\right)^n \\le e$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حل النظمة في $\\mathbb{R}^2$ (0.75 ن):</b><br/>
                      نضع $X = e^x \\gt 0$ و$Y = e^y \\gt 0$. من المعادلة الثانية $X = 11 - 2Y$، وبالتعويض في الأولى: $2(11-2Y) - 3Y = 1 \\implies 7Y = 21 \\implies Y = 3 \\gt 0$ و$X = 5 \\gt 0$. إذن $x = \\ln 5$ و$y = \\ln 3$: <b>$S = \\{(\\ln 5,\\; \\ln 3)\\}$</b>.</p>
                      <p><b>2. برهان $e^x \\ge x + 1$ واستنتاج التأطير (0.75 ن):</b><br/>
                      • $\\varphi'(x) = e^x - 1$: سالبة على $]-\\infty, 0[$ وموجبة على $]0, +\\infty[$ وتنعدم في $0$، فتقبل $\\varphi$ قيمة دنيا مطلقة عند $0$ هي $\\varphi(0) = e^0 - 0 - 1 = 0 \\implies$ <b>$\\forall x \\in \\mathbb{R}:\\; e^x \\ge x + 1$</b>.<br/>
                      • لكل $n \\in \\mathbb{N}^*$: بوضع $x = \\frac{1}{n}$ لدينا $1 + \\frac{1}{n} \\le e^{1/n}$؛ وبرفع الطرفين الموجبين للأس الصحيح $n$ نحصل على <b>$\\left(1 + \\frac{1}{n}\\right)^n \\le \\left(e^{1/n}\\right)^n = e$</b>!</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تحدي التربيع الحذر في المتراجحة اللاجذرية الأسية!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    حل في $\\mathbb{R}$ المعادلة: $e^{2x} - (e + 1)e^x + e = 0$، ثم حدّد بدقة حيز التعريف ومجموعة حلول المتراجحة اللاجذرية: $\\sqrt{e^{2x} - 3 e^x + 2} \\lt e^x - 1$.
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>1) المعادلة بوضع $X = e^x \\gt 0$: $X^2 - (e+1)X + e = (X-1)(X-e) = 0 \\implies X = 1$ أو $X = e \\implies$ <b>$S_1 = \\{0,\\; 1\\}$</b>.<br/>
                      2) المتراجحة: يجب أولاً تحقق شرط الجذر $(e^x - 1)(e^x - 2) \\ge 0$ (أي $x \\le 0$ أو $x \\ge \\ln 2$)، <b>كما يجب أن يكون الطرف الأيمن موجباً قطعا</b> لأن $\\sqrt{\\dots} \\ge 0$: $e^x - 1 \\gt 0 \\iff x \\gt 0$.<br/>
                      • تقاطع الشرطين يعطي مجال الحل المحتمل $x \\in [\\ln 2,\\; +\\infty[$.<br/>
                      • على $[\\ln 2,\\; +\\infty[$ نربع الطرفين الموجبين: $e^{2x} - 3e^x + 2 \\lt e^{2x} - 2e^x + 1 \\iff e^x \\gt 1 \\iff x \\gt 0$ (محققة دائماً على $[\\ln 2,\\; +\\infty[$). إذن <b>$S_2 = [\\ln 2,\\; +\\infty[$</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
