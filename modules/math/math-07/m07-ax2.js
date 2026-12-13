window.EulerAcademy.registerAxis('math-07', 'm07-ax2', `

              <div class="space-y-6">
                <!-- 1. Standard Limits, Comparative Growth, Derivatives & Primitives of u'e^u, and Base-a Exp -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. النهايات الأساسية والتزايد المقارن، اشتقاق وأصلية $u' e^u$، والدالة الأسية للأساس $a$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🚀 أ) النهايات الاعتيادية الأساسية والتزايد المقارن:</b>
                      • النهايات الرسمية الخمس (مقبولة مباشرة في الوطني، مع $n \\in \\mathbb{N}^*$):<br/>
                      $$\\lim_{x\\to +\\infty} e^x = +\\infty, \\qquad \\lim_{x\\to -\\infty} e^x = 0^+$$
                      $$\\lim_{x\\to +\\infty} \\frac{e^x}{x^n} = +\\infty, \\qquad \\lim_{x\\to -\\infty} x^n\\,e^x = 0, \\qquad \\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1$$
                      • <b>قاعدة القوى الجذرية في الوطني ($r \\in \\mathbb{Q}_+^*$):</b><br/>
                      إذا صادفت قوى مثل $\\frac{e^x}{\\sqrt{x}}$ عند $+\\infty$، نبرّرها بتغيير المتغير ($t = \\sqrt{x}$) أو بالتفكيك $\\frac{e^x}{\\sqrt{x}} = \\frac{(e^{x/2})^2}{\\sqrt{x}}$ نحو $\\frac{e^t}{t^n}$.<br/>
                      • <b>المشتق العددي في $0$:</b> تعمّم $\\lim_{u\\to 0} \\frac{e^u - 1}{u} = 1$ لإزالة الشكل غير المحدد $0/0$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔧 ب) اشتقاق وأصلية $u'(x)e^{u(x)}$ والأسية للأساس $a$:</b>
                      • <b>اشتقاق وأصلية مركب الأسية:</b> إذا كانت $u$ قابلة للاشتقاق على $I$ فإن:<br/>
                      $$\\left(e^{u(x)}\\right)' = u'(x)\\,e^{u(x)}$$
                      وبالعكس، الدوال الأصلية لـ $x \\mapsto u'(x)e^{u(x)}$ على $I$ هي <b>$F(x) = e^{u(x)} + C$</b> ($C \\in \\mathbb{R}$). مثلاً: لأصلية $e^{ax+b}$ نجد $\\frac{1}{a}e^{ax+b} + C$.<br/>
                      • <b>الدالة الأسية للأساس $a$ ($a \\gt 0$):</b> لكل $x \\in \\mathbb{R}$:<br/>
                      $$\\exp_a(x) = a^x = e^{x\\ln a}, \\qquad (a^x)' = (\\ln a)\\,a^x$$
                      – إذا كان <b>$a \\gt 1$</b> ($\\ln a \\gt 0$): الدالة تزايدية قطعا على $\\mathbb{R}$ ($\\lim_{-\\infty} a^x = 0$, $\\lim_{+\\infty} a^x = +\\infty$).<br/>
                      – إذا كان <b>$0 \\lt a \\lt 1$</b> ($\\ln a \\lt 0$): الدالة تناقصية قطعا على $\\mathbb{R}$ ($\\lim_{-\\infty} a^x = +\\infty$, $\\lim_{+\\infty} a^x = 0$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Asymptotic Hierarchy e^x >> x^n >> ln x & Base-a Exponential Family a^x -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardExpGrowthAndBaseA">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 سلم التزايد المقارن عند $+\\infty$ ($e^x \\gg x^2 \\gg \\ln x$)، وعائلة الأسية للأساس $a$ ($a \\gt 1$ مقابل $0 \\lt a \\lt 1$)</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$(e^u)' = u'e^u \\;\\mid\\; a^x = e^(x \\ln a) \\;\\mid\\; (a^x)' = (\\ln a) a^x$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 235" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM7Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Growth Hierarchy e^x vs x^2 vs ln(x) -->
                        <rect x="12" y="12" width="322" height="210" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="63" y="18.1" width="220.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="\\text{Croissances comparees} (+\\infty )"></div></foreignObject>
                        <line x1="56" y1="198" x2="314" y2="198" stroke="#475569" stroke-width="1.5" marker-end="url(#arrM7Ax2)"/>
                        <line x1="66" y1="210" x2="66" y2="38" stroke="#475569" stroke-width="1.5" marker-end="url(#arrM7Ax2)"/>
                        <foreignObject x="264" y="201.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.64px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="8" y="32.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                        <!-- Curves -->
                        <path d="M 66.0,173.0 L 72.2,170.4 L 78.4,167.5 L 84.6,164.3 L 90.8,160.7 L 97.0,156.8 L 103.2,152.4 L 109.4,147.7 L 115.6,142.4 L 121.8,136.5 L 128.0,130.0 L 134.2,122.9 L 140.4,115.0 L 146.6,106.3 L 152.8,96.6 L 159.0,86.0 L 165.2,74.2 L 171.4,61.2 L 177.6,46.8 L 183.8,30.9" fill="none" stroke="#fbbf24" stroke-width="2.6"/>
                        <foreignObject x="190" y="41.8" width="136.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="e^x (\\text{plus rapide})"></div></foreignObject>

                        <path d="M 66.0,198.0 L 73.4,197.6 L 80.9,196.6 L 88.3,194.8 L 95.8,192.2 L 103.2,189.0 L 110.6,185.0 L 118.1,180.4 L 125.5,175.0 L 133.0,168.8 L 140.4,162.0 L 147.8,154.4 L 155.3,146.2 L 162.7,137.2 L 170.2,127.4 L 177.6,117.0 L 185.0,105.8 L 192.5,94.0 L 199.9,81.4 L 207.4,68.0 L 214.8,54.0 L 222.2,39.2" fill="none" stroke="#22d3ee" stroke-width="2.2"/>
                        <foreignObject x="228" y="75.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="x^n"></div></foreignObject>

                        <path d="M 90.8,198.0 L 100.1,198.0 L 109.4,198.0 L 118.7,198.0 L 128.0,198.0 L 137.3,194.5 L 146.6,191.4 L 155.9,188.7 L 165.2,186.2 L 174.5,184.0 L 183.8,182.0 L 193.1,180.1 L 202.4,178.3 L 211.7,176.6 L 221.0,175.1 L 230.3,173.6 L 239.6,172.3 L 248.9,171.0 L 258.2,169.7 L 267.5,168.5 L 276.8,167.4 L 286.1,166.3" fill="none" stroke="#34d399" stroke-width="2.2"/>
                        <foreignObject x="275" y="143.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="\\ln (x)"></div></foreignObject>

                        <!-- Right Panel: Family y = a^x -->
                        <rect x="350" y="12" width="318" height="210" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <foreignObject x="382" y="18.1" width="254.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="\\text{Exponentielle de base} a : y = a^x"></div></foreignObject>
                        <line x1="376" y1="198" x2="648" y2="198" stroke="#475569" stroke-width="1.5" marker-end="url(#arrM7Ax2)"/>
                        <line x1="509" y1="210" x2="509" y2="38" stroke="#475569" stroke-width="1.5" marker-end="url(#arrM7Ax2)"/>

                        <!-- Horizontal line y = 1 (a = 1) -->
                        <line x1="384" y1="166" x2="634" y2="166" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
                        <foreignObject x="586" y="151.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;" data-svg-math="a=1"></div></foreignObject>

                        <!-- a = 2 > 1 -->
                        <path d="M 384.2,191.9 L 390.4,191.4 L 396.7,190.8 L 402.9,190.2 L 409.2,189.5 L 415.4,188.8 L 421.6,188.0 L 427.9,187.1 L 434.1,186.2 L 440.4,185.2 L 446.6,184.1 L 452.8,182.9 L 459.1,181.6 L 465.3,180.1 L 471.6,178.6 L 477.8,176.9 L 484.0,175.1 L 490.3,173.1 L 496.5,170.9 L 502.8,168.6 L 509.0,166.0 L 515.2,163.2 L 521.5,160.2 L 527.7,156.9 L 534.0,153.4 L 540.2,149.5 L 546.4,145.3 L 552.7,140.7 L 558.9,135.8 L 565.2,130.4 L 571.4,124.5 L 577.6,118.1 L 583.9,111.2 L 590.1,103.6 L 596.4,95.5 L 602.6,86.6 L 608.8,76.9 L 615.1,66.4 L 621.3,55.0 L 627.6,42.6" fill="none" stroke="#22d3ee" stroke-width="2.5"/>
                        <foreignObject x="521" y="51.8" width="97.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="a \\gt 1 (2^x)"></div></foreignObject>

                        <!-- a = 1/2 in ]0, 1[ -->
                        <path d="M 390.4,42.6 L 396.7,55.0 L 402.9,66.4 L 409.2,76.9 L 415.4,86.6 L 421.6,95.5 L 427.9,103.6 L 434.1,111.2 L 440.4,118.1 L 446.6,124.5 L 452.8,130.4 L 459.1,135.8 L 465.3,140.7 L 471.6,145.3 L 477.8,149.5 L 484.0,153.4 L 490.3,156.9 L 496.5,160.2 L 502.8,163.2 L 509.0,166.0 L 515.2,168.6 L 521.5,170.9 L 527.7,173.1 L 534.0,175.1 L 540.2,176.9 L 546.4,178.6 L 552.7,180.1 L 558.9,181.6 L 565.2,182.9 L 571.4,184.1 L 577.6,185.2 L 583.9,186.2 L 590.1,187.1 L 596.4,188.0 L 602.6,188.8 L 608.8,189.5 L 615.1,190.2 L 621.3,190.8 L 627.6,191.4 L 633.8,191.9" fill="none" stroke="#f43f5e" stroke-width="2.4"/>
                        <foreignObject x="398" y="51.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="0 \\lt a \\lt 1"></div></foreignObject>

                        <!-- Anchor (0, 1) -->
                        <circle cx="509" cy="166" r="4" fill="#fbbf24"/>
                        <text x="515" y="182" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace">(0,1)</text>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ $\\lim_{-\\infty} x e^{-x}$، مشتقة $a^x$، وتعميم القوى الجذرية</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «تطبيق $\\lim_{-\\infty} x^n e^x = 0$ على $\\lim_{-\\infty} x^n e^{-x}$ دون فحص الإشارة!»</b>
                      عند $x \\to -\\infty$ يؤول $-x$ إلى $+\\infty$، فـ $e^{-x} \\to +\\infty$ وليست شكلاً غير محدد! إذن $\\lim_{x\\to-\\infty} x^n e^{-x} = (-\\infty)^n (+\\infty) = \\pm\\infty$ وليس $0$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «اشتقاق الدالة $a^x$ كـ $x\\,a^{x-1}$ أو نسيان $u'(x)$ في أصلية $e^{u(x)}$!»</b>
                      المتغير هنا في الأُس لا في الأساس: <b>$(a^x)' = (\\ln a)\\,a^x$</b>، وأما $(e^{u(x)})' = u'(x)e^{u(x)}$؛ لذا عند البحث عن أصلية $x e^{-x^2}$ يجب إظهار العامل $-\\frac{1}{2}$ لأن $(-x^2)' = -2x$.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «تطبيق التزايد المقارن على قوى جذرية مثل $\\frac{e^{\\sqrt{x}}}{x^2}$ دون تغيير المتغير!»</b>
                      الصيغ الجاهزة في المقرر الرسمي خاصة بـ $n \\in \\mathbb{N}^*$; يجب إظهار التعليل الجبري عبر وضع $t = \\sqrt{x} \\to +\\infty$ لتعود النهاية إلى الصيغة المرجعية $\\frac{e^t}{t^4} \\to +\\infty$.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «نهاية من نوع $\\lim_{x\\to 1} \\frac{e^{x-1} - 1}{x^2 - 1}$ أو $\\lim_{x\\to+\\infty}\\frac{\\ln(e^{2x}+1)}{x}$!»</b>
                      في الأولى نُظهر $\\frac{e^{x-1}-1}{x-1} \\cdot \\frac{1}{x+1} \\to \\frac{1}{2}$؛ وفي الثانية نعمل داخل اللوغاريتم بأكبر حد: $\\ln(e^{2x}(1+e^{-2x})) = 2x + \\ln(1+e^{-2x})$!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): أربع نهايات مركبة تجمع $\\exp$ و$\\ln$ وتغيير المتغير</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      احسب النهايات الأربع التالية مع إبراز التعليل الجبري الكامل لكل نهاية: <span class="text-emerald-400 font-mono">(4 × 0.50 ن)</span><br/>
                      <b>1)</b> $\\lim_{x\\to +\\infty} \\frac{e^{2x} - e^x + 1}{x^3 + 2}$؛ &nbsp;&nbsp;
                      <b>2)</b> $\\lim_{x\\to -\\infty} (x^2 + 3x) e^{2x}$؛ &nbsp;&nbsp;
                      <b>3)</b> $\\lim_{x\\to 0} \\frac{e^{3x} - 1}{\\ln(1 + 2x)}$؛ &nbsp;&nbsp;
                      <b>4)</b> $\\lim_{x\\to +\\infty} \\frac{\\ln(e^{2x} + 1)}{x}$.
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1)</b> نعمل بـ $e^{2x}$ و $x^3$: $\\frac{e^{2x}(1 - e^{-x} + e^{-2x})}{x^3(1 + 2/x^3)} = \\left(\\frac{e^{2x}}{x^3}\\right)\\frac{1 - e^{-x} + e^{-2x}}{1 + 2/x^3}$. وبما أن $\\frac{e^{2x}}{x^3} = \\frac{8 e^{2x}}{(2x)^3} \\to +\\infty$ فالنهاية هي <b>$+\\infty$</b>.<br/>
                      <b>2)</b> $(x^2 + 3x)e^{2x} = \\frac{1}{4}(2x)^2 e^{2x} + \\frac{3}{2}(2x)e^{2x}$. بوضع $t = 2x \\to -\\infty$: $\\lim t^2 e^t = 0$ و$\\lim t e^t = 0 \\implies$ النهاية <b>$0$</b>.<br/>
                      <b>3)</b> $\\frac{e^{3x} - 1}{\\ln(1 + 2x)} = \\frac{3}{2} \\cdot \\frac{e^{3x}-1}{3x} \\cdot \\frac{2x}{\\ln(1+2x)} \\xrightarrow[x\\to 0]{} \\frac{3}{2} \\cdot 1 \\cdot 1 = \\mathbf{\\frac{3}{2}}$.<br/>
                      <b>4)</b> لكل $x \\gt 0$: $\\ln(e^{2x}+1) = \\ln\\left(e^{2x}(1+e^{-2x})\\right) = 2x + \\ln(1+e^{-2x}) \\implies \\frac{\\ln(e^{2x}+1)}{x} = 2 + \\frac{\\ln(1+e^{-2x})}{x} \\xrightarrow[x\\to+\\infty]{} \\mathbf{2}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: الدالة الأصلية الوحيدة لمركب $\\frac{u'}{u} + u'e^u$، ومعادلة بالأساس $a = 2$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> أوجد الدالة الأصلية $F$ للدالة $f(x) = \\frac{2e^{2x}}{e^{2x} + 1} + x\\,e^{-x^2}$ على $\\mathbb{R}$ التي تحقق $F(0) = \\frac{1}{2}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> حل في $\\mathbb{R}$ المعادلة: $2^{2x} - 3 \\cdot 2^{x+1} + 8 = 0$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تحديد الدالة الأصلية $F$ (0.75 ن):</b><br/>
                      • الحد الأول $\\frac{(e^{2x}+1)'}{e^{2x}+1}$ أصليته $\\ln(e^{2x}+1)$ (لأن $e^{2x}+1 \\gt 0$)؛ والحد الثاني $-\\frac{1}{2}(-2x)e^{-x^2}$ أصليته $-\\frac{1}{2}e^{-x^2}$.<br/>
                      • إذن $F(x) = \\ln(e^{2x}+1) - \\frac{1}{2}e^{-x^2} + C$؛ من $F(0) = \\ln 2 - \\frac{1}{2} + C = \\frac{1}{2} \\implies C = 1 - \\ln 2$.<br/>
                      • ومنه: <b>$F(x) = \\ln\\left(\\frac{e^{2x}+1}{2}\\right) - \\frac{1}{2}e^{-x^2} + 1$</b>.</p>
                      <p><b>2. معادلة الأساس $a = 2$ (0.75 ن):</b><br/>
                      بكتابة $2^{2x} = (2^x)^2$ و $2^{x+1} = 2 \\cdot 2^x$، نضع $X = 2^x = e^{x\\ln 2} \\gt 0$: $X^2 - 6X + 8 = (X-2)(X-4) = 0 \\implies 2^x = 2$ أو $2^x = 4 \\implies$ <b>$S = \\{1,\\; 2\\}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">نهاية جذرية بتغيير المتغير وتقاطع دالتين أسيتين بأساسين مختلفين!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    <b>1)</b> احسب مع التعليل الدقيق: $\\lim_{x\\to +\\infty} \\frac{e^{\\sqrt{x}}}{x^2}$. &nbsp;
                    <b>2)</b> حدّد إحداثيات نقطة تقاطع المنحنيين $y = 4^x$ و $y = 2^{x+1} + 8$ في المعلم المتعامد.
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>1) نضع $t = \\sqrt{x}$ ($x \\gt 0$): لما يؤول $x \\to +\\infty$ يؤول $t \\to +\\infty$ ويكون $x^2 = t^4$، فتصبح النهاية: <b>$\\lim_{t\\to +\\infty} \\frac{e^t}{t^4} = +\\infty$</b> (تزايد مقارن أساسي $n=4 \\in \\mathbb{N}^*$).<br/>
                      2) التقاطع: $4^x = 2^{x+1} + 8 \\iff (2^x)^2 - 2\\cdot 2^x - 8 = 0$. بوضع $X = 2^x \\gt 0$: $(X-4)(X+2) = 0 \\implies X = 4$ (ورفض $-2$). ومنه $x = 2$ و$y = 4^2 = 16$: نقطة التقاطع هي <b>$I(2,\\; 16)$</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
