window.EulerAcademy.registerExam('math-10', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°10 Maths (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°10 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°10 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في الحساب التكاملي: الدوال الأصلية وشال، المكاملة بالأجزاء، المتتاليات التكاملية، والمساحات والحجوم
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
            <b>توجيهات صارمة (2BAC PC — الإطار المرجعي للحساب التكاملي):</b> يُشترط قبل كل تكامل التحقق من اتصال الدالة على قطعة المكاملة، التذكير بشرط $a \\le b$ عند تطبيق الترتيب، إظهار اختيار $u$ و$v'$ في المكاملة بالأجزاء، وضبط وحدتي القياس $\\text{u.a}$ و$\\text{u.v}$ في التمرين الهندسي.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): الدوال الأصلية، التفكيك الكسري، القيمة المطلقة، وزوجي الخطانية $(A, B)$</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>احسب باستعمال الدوال الأصلية والتفكيك: $I_1 = \\int_1^e \\frac{(\\ln x)^2}{x}\\,dx$ و $I_2 = \\int_0^1 \\frac{2e^x + 1}{e^x + 1}\\,dx$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                  <li>باستعمال علاقة شال وإشارة $(x^2 - 1)$، احسب التكامل $I_3 = \\int_{-2}^2 |x^2 - 1|\\,dx$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>نعتبر التكاملين: $A = \\int_0^{\\frac{\\pi}{2}} x\\cos^2 x\\,dx$ و $B = \\int_0^{\\frac{\\pi}{2}} x\\sin^2 x\\,dx$.<br/>
                  أ) احسب $A + B$ مباشرة بالخطانية. <span class="font-mono text-cyan-400 text-[11px]">(0.50 ن)</span><br/>
                  ب) احسب $A - B$ باستعمال المكاملة بالأجزاء، ثم استنتج القيمتين المضبوطتين لـ $A$ و$B$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                </ol>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.00 نقط): تقنية المكاملة بالأجزاء (حيلة $\\ln(x+1)$، الدرجة الثانية، والحلقة الدورية)</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>باستعمال تقنية المكاملة بالأجزاء، أجب على الأسئلة التالية بدقة تامة:</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>احسب التكامل $K_1 = \\int_0^1 (2x + 1)\\ln(x + 1)\\,dx$ <i>(تلميح: لاحظ أن أصلية $v'(x) = 2x + 1$ هي $x(x+1)$!)</i>. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>احسب بالمكاملة بالأجزاء مرتين متتاليتين التكامل: $K_2 = \\int_0^1 (x^2 + 1)e^x\\,dx$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                    <li>نعتبر الدالة $u(x) = e^{-x}\\cos(2x)$ الممثلة جانبه على $\\left[0, \\frac{\\pi}{2}\\right]$. باستعمال المكاملة بالأجزاء مرتين بنفس الترتيب، احسب $K_3 = \\int_0^{\\frac{\\pi}{2}} e^{-x}\\cos(2x)\\,dx$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: K3 = Int(0->pi/2) e^-x cos(2x) dx with positive & negative lobes -->
                <div id="svgCardExamMath10IPP" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-amber-300 mb-1.5 text-center">منحنى $u(x) = e^{-x}\\cos(2x)$ على $\\left[0, \\frac{\\pi}{2}\\right]$ ($K_3 = \\frac{1+e^{-\\pi/2}}{5}$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Damped cosine integrand e^(-x) cos(2x) on [0, pi/2]">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="38" y1="112" x2="346" y2="112" stroke="#475569" stroke-width="1.3" />
                    <line x1="48" y1="18" x2="48" y2="162" stroke="#475569" stroke-width="1.3" />
                    <foreignObject x="300" y="93.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:9.12px;" data-svg-math="x"></div></foreignObject>
                    <foreignObject x="54" y="12.8" width="52.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;" data-svg-math="u(x)"></div></foreignObject>

                    <!-- Shaded lobes -->
                    <polygon points="48.0,112.0 48.0,54.0 54.8,56.4 61.6,59.0 68.4,61.9 75.2,64.9 82.0,68.0 88.8,71.2 95.6,74.4 102.4,77.7 109.2,81.0 116.0,84.3 122.8,87.5 129.6,90.7 136.4,93.8 143.2,96.8 150.0,99.7 156.8,102.4 163.6,105.1 170.4,107.5 177.2,109.8 184.0,112.0" fill="rgba(34,211,238,0.22)" />
                    <polygon points="184.0,112.0 190.8,114.0 197.6,115.8 204.4,117.5 211.2,119.0 218.0,120.3 224.8,121.5 231.6,122.5 238.4,123.4 245.2,124.1 252.0,124.6 258.8,125.1 265.6,125.4 272.4,125.5 279.2,125.6 286.0,125.6 292.8,125.4 299.6,125.2 306.4,124.9 313.2,124.5 320.0,124.1 320.0,112.0" fill="rgba(244,63,94,0.25)" />

                    <line x1="320" y1="112" x2="320" y2="124.1" stroke="#fb7185" stroke-width="1.2" stroke-dasharray="3,2"/>
                    <polyline fill="none" stroke="#fbbf24" stroke-width="2.4"
                      points="48.0,54.0 54.8,56.4 61.6,59.0 68.4,61.9 75.2,64.9 82.0,68.0 88.8,71.2 95.6,74.4 102.4,77.7 109.2,81.0 116.0,84.3 122.8,87.5 129.6,90.7 136.4,93.8 143.2,96.8 150.0,99.7 156.8,102.4 163.6,105.1 170.4,107.5 177.2,109.8 184.0,112.0 190.8,114.0 197.6,115.8 204.4,117.5 211.2,119.0 218.0,120.3 224.8,121.5 231.6,122.5 238.4,123.4 245.2,124.1 252.0,124.6 258.8,125.1 265.6,125.4 272.4,125.5 279.2,125.6 286.0,125.6 292.8,125.4 299.6,125.2 306.4,124.9 313.2,124.5 320.0,124.1" />
                    <circle cx="48" cy="54" r="3" fill="#22d3ee" />
                    <circle cx="184" cy="112" r="3" fill="#fbbf24" />
                    <text x="38" y="57" fill="#67e8f9" font-size="8.5" font-family="monospace" text-anchor="end">1</text>
                    <foreignObject x="144" y="117.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;" data-svg-math="\\pi /4"></div></foreignObject>
                    <foreignObject x="282" y="129.1" width="76.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;" data-svg-math="\\pi /2"></div></foreignObject>
                    <foreignObject x="98" y="89.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#a5f3fc;font-size:8.16px;font-weight:700;" data-svg-math="+A1"></div></foreignObject>
                    <foreignObject x="216" y="131.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="-A2"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): المتتالية التكاملية $(I_n)$، الترتيب، القيمة المتوسطة، ونهاية $n I_n$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>نعتبر المتتالية العددية $(I_n)_{n \\in \\mathbb{N}}$ المعرفة لكل $n \\in \\mathbb{N}$ بـ: $I_n = \\int_0^1 \\frac{x^n}{x + 2}\\,dx$.</p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>احسب $I_0$، ثم بيّن أن لكل $n \\in \\mathbb{N}$: $I_{n+1} + 2I_n = \\frac{1}{n + 1}$، واستنتج قيمة $I_1$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>باستعمال خاصيات التكامل والترتيب، بيّن أن المتتالية $(I_n)$ تناقصية وموجبة ثم استنتج أنها متقاربة. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>باستعمال علاقة السؤال (1) ورتابة $(I_n)$، بيّن أن لكل $n \\in \\mathbb{N}^*$: $\\frac{1}{3(n + 1)} \\le I_n \\le \\frac{1}{3n}$، ثم استنتج $\\lim_{n\\to+\\infty} I_n$ و$\\lim_{n\\to+\\infty} n\\,I_n$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>حدّد القيمة المتوسطة $\\mu$ للدالة $g(x) = \\frac{x}{x + 2}$ على القطعة $[0, 1]$. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                </ol>
              </div>
            </div>

            <!-- Exercice 4 (5.50 pts - Synthese) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.50 نقط): تقاطع $(C_f)$ مع $(D)$ والمساحة بـ $\\text{u.a}=4\\text{ cm}^2$، وحجم مجسم الدوران</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2.5">
                  <div>
                    <p class="font-bold text-cyan-300 mb-1">الجزء الأول (3.50 نقط): مساحة الحيز بين $(C_f)$ والمستقيم $(D): y = x$</p>
                    <p class="mb-1">في معلم متعامد ممنظم $(O, \\vec{i}, \\vec{j})$ وحدته $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$، نعتبر الدالة $f(x) = (x^2 - 1)e^{-x} + x$ على $[0, 2]$.</p>
                    <ol class="list-decimal list-inside space-y-1">
                      <li>ادرس الوضع النسبي للمنحنى $(C_f)$ والمستقيم $(D): y = x$ على $[0, 2]$ وحدّد نقط تقاطعهما. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                      <li>تحقّق بالاشتقاق (أو بالمكاملة بالأجزاء مرتين) أن $H(x) = -(x + 1)^2 e^{-x}$ دالة أصلية للدالة $x \\mapsto (x^2 - 1)e^{-x}$ على $\\mathbb{R}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                      <li>احسب بـ $\\text{cm}^2$ مساحة الحيز المحصور بين $(C_f)$ و$(D)$ والمستقيمين $x=0$ و$x=2$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    </ol>
                  </div>
                  <div class="border-t border-slate-800/80 pt-2.5">
                    <p class="font-bold text-purple-300 mb-1">الجزء الثاني (2.00 نقط): حجم مجسم الدوران حول $(Ox)$</p>
                    <p class="mb-1">في الفضاء بوحدة $\\|\\vec{i}\\| = \\|\\vec{j}\\| = \\|\\vec{k}\\| = 2\\text{ cm}$، احسب بـ $\\text{cm}^3$ حجم المجسم $V$ المولّد بدوران منحنى الدالة $h(x) = e^x - 1$ حول محور الأفاصيل $(Ox)$ على $[0, \\ln 2]$.</p>
                  </div>
                </div>

                <!-- Inline SVG Card 2: Area between Cf: (x^2-1)e^-x + x and line (D): y=x on [0, 2] -->
                <div id="svgCardExamMath10AreaVol" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-purple-300 mb-1.5 text-center">التقاطع عند $x=1$ بين $(C_f)$ و$(D): y = x$ على $[0, 2]$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Area bounded by Cf and line D: y=x on [0, 2]">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="38" y1="136" x2="346" y2="136" stroke="#475569" stroke-width="1.3" />
                    <line x1="48" y1="18" x2="48" y2="180" stroke="#475569" stroke-width="1.3" />
                    <foreignObject x="300" y="117.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:9.12px;" data-svg-math="x"></div></foreignObject>
                    <foreignObject x="54" y="12.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;" data-svg-math="y"></div></foreignObject>

                    <!-- Shaded regions -->
                    <polygon points="48.0,136.0 54.8,134.0 61.6,132.0 68.4,130.0 75.2,128.0 82.0,126.0 88.8,124.0 95.6,122.0 102.4,120.0 109.2,118.0 116.0,116.0 122.8,114.0 129.6,112.0 136.4,110.0 143.2,108.0 150.0,106.0 156.8,104.0 163.6,102.0 170.4,100.0 177.2,98.0 184.0,96.0 184.0,96.0 177.2,99.5 170.4,103.1 163.6,106.7 156.8,110.5 150.0,114.3 143.2,118.1 136.4,122.1 129.6,126.0 122.8,130.1 116.0,134.2 109.2,138.3 102.4,142.5 95.6,146.7 88.8,151.0 82.0,155.2 75.2,159.4 68.4,163.7 61.6,167.8 54.8,172.0 48.0,176.0" fill="rgba(244,63,94,0.22)" />
                    <polygon points="184.0,96.0 190.8,92.6 197.6,89.2 204.4,85.9 211.2,82.7 218.0,79.6 224.8,76.5 231.6,73.5 238.4,70.5 245.2,67.7 252.0,64.8 258.8,62.1 265.6,59.4 272.4,56.8 279.2,54.2 286.0,51.7 292.8,49.2 299.6,46.8 306.4,44.4 313.2,42.1 320.0,39.8 320.0,56.0 313.2,58.0 306.4,60.0 299.6,62.0 292.8,64.0 286.0,66.0 279.2,68.0 272.4,70.0 265.6,72.0 258.8,74.0 252.0,76.0 245.2,78.0 238.4,80.0 231.6,82.0 224.8,84.0 218.0,86.0 211.2,88.0 204.4,90.0 197.6,92.0 190.8,94.0 184.0,96.0" fill="rgba(34,211,238,0.22)" />

                    <line x1="184" y1="96" x2="184" y2="136" stroke="#fbbf24" stroke-width="1.1" stroke-dasharray="3,2"/>
                    <line x1="320" y1="39.8" x2="320" y2="136" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
                    <line x1="48" y1="136" x2="320" y2="56" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5,3"/>
                    <polyline fill="none" stroke="#22d3ee" stroke-width="2.4"
                      points="48.0,176.0 54.8,172.0 61.6,167.8 68.4,163.7 75.2,159.4 82.0,155.2 88.8,151.0 95.6,146.7 102.4,142.5 109.2,138.3 116.0,134.2 122.8,130.1 129.6,126.0 136.4,122.1 143.2,118.1 150.0,114.3 156.8,110.5 163.6,106.7 170.4,103.1 177.2,99.5 184.0,96.0 190.8,92.6 197.6,89.2 204.4,85.9 211.2,82.7 218.0,79.6 224.8,76.5 231.6,73.5 238.4,70.5 245.2,67.7 252.0,64.8 258.8,62.1 265.6,59.4 272.4,56.8 279.2,54.2 286.0,51.7 292.8,49.2 299.6,46.8 306.4,44.4 313.2,42.1 320.0,39.8" />
                    <circle cx="184" cy="96" r="3.4" fill="#ffffff" stroke="#fbbf24" stroke-width="1.5" />

                    <text x="276" y="34" fill="#67e8f9" font-size="8.6" font-weight="bold" font-family="monospace">Cf</text>
                    <foreignObject x="275" y="77.1" width="72.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.06px;font-weight:700;" data-svg-math="(D): y=x"></div></foreignObject>
                    <text x="39" y="150" fill="#cbd5e1" font-size="8.5" font-family="monospace" text-anchor="end">0</text>
                    <text x="184" y="150" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">1</text>
                    <text x="320" y="150" fill="#cbd5e1" font-size="8.5" font-family="monospace" text-anchor="middle">2</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('math10-master-solution', this);" aria-expanded="false" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="math10-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. حساب $I_1$ و $I_2$ (1.75 ن):</b><br/>
                  • $I_1 = \\int_1^e \\frac{1}{x}(\\ln x)^2\\,dx = \\left[\\frac{1}{3}(\\ln x)^3\\right]_1^e = \\frac{1}{3}(1^3 - 0) =$ <b>$\\frac{1}{3}$</b> (صيغة $u' u^2$). <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                  • بالتفكيك: $\\frac{2e^x + 1}{e^x + 1} = \\frac{(e^x + 1) + e^x}{e^x + 1} = 1 + \\frac{e^x}{e^x + 1}$.<br/>
                  ومنه $I_2 = \\big[x + \\ln(e^x + 1)\\big]_0^1 = \\big(1 + \\ln(e + 1)\\big) - \\ln 2 =$ <b>$1 + \\ln\\left(\\frac{e + 1}{2}\\right)$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. حساب $I_3 = \\int_{-2}^2 |x^2 - 1|\\,dx$ بعلاقة شال (1.25 ن):</b><br/>
                  ينعدم $x^2 - 1$ في $-1$ و$1$: فهو موجب على $[-2,-1]$ و$[1,2]$ وسالب على $[-1,1]$:<br/>
                  $$I_3 = \\int_{-2}^{-1}(x^2 - 1)\\,dx + \\int_{-1}^1 (1 - x^2)\\,dx + \\int_1^2 (x^2 - 1)\\,dx$$
                  بما أن $\\left[\\frac{x^3}{3} - x\\right]_{-2}^{-1} = \\frac{2}{3} - (-\\frac{2}{3}) = \\frac{4}{3}$، و$\\left[x - \\frac{x^3}{3}\\right]_{-1}^1 = \\frac{4}{3}$، و$\\left[\\frac{x^3}{3} - x\\right]_1^2 = \\frac{4}{3}$، فإن <b>$I_3 = 3\\times\\frac{4}{3} = 4$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. زوجي التكاملين $A$ و$B$ (1.50 ن):</b><br/>
                  • بالخطانية: $A + B = \\int_0^{\\frac{\\pi}{2}} x(\\cos^2 x + \\sin^2 x)\\,dx = \\int_0^{\\frac{\\pi}{2}} x\\,dx = \\left[\\frac{x^2}{2}\\right]_0^{\\frac{\\pi}{2}} =$ <b>$\\frac{\\pi^2}{8}$</b>. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                  • وبالمطابقة المثلثية: $A - B = \\int_0^{\\frac{\\pi}{2}} x\\cos(2x)\\,dx$. نضع $u(x) = x$ ($u'(x)=1$) و$v'(x) = \\cos(2x)$ ($v(x) = \\frac{1}{2}\\sin(2x)$):<br/>
                  $A - B = \\left[\\frac{x}{2}\\sin(2x)\\right]_0^{\\frac{\\pi}{2}} - \\frac{1}{2}\\int_0^{\\frac{\\pi}{2}}\\sin(2x)\\,dx = 0 + \\frac{1}{4}\\big[\\cos(2x)\\big]_0^{\\frac{\\pi}{2}} = \\frac{1}{4}(-1 - 1) =$ <b>$-\\frac{1}{2}$</b>.<br/>
                  • بالجمع والطرح نجد: <b>$A = \\frac{\\pi^2}{16} - \\frac{1}{4}$</b> و <b>$B = \\frac{\\pi^2}{16} + \\frac{1}{4}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. حساب $K_1$ باختيار أصلية ذكية (1.50 ن):</b><br/>
                  نضع: $\\begin{cases} u(x) = \\ln(x+1) & \\implies u'(x) = \\frac{1}{x+1} \\\\ v'(x) = 2x + 1 & \\implies v(x) = x^2 + x = x(x+1) \\end{cases}$<br/>
                  $$K_1 = \\big[x(x+1)\\ln(x+1)\\big]_0^1 - \\int_0^1 \\frac{x(x+1)}{x+1}\\,dx = 2\\ln 2 - \\left[\\frac{x^2}{2}\\right]_0^1 = \\mathbf{2\\ln 2 - \\frac{1}{2}}$$ <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. حساب $K_2$ بمكاملتين بالأجزاء (1.75 ن):</b><br/>
                  • الأولى: $u = x^2 + 1 \\implies u' = 2x$ و $v' = e^x \\implies v = e^x$:<br/>
                  $K_2 = \\big[(x^2+1)e^x\\big]_0^1 - 2\\int_0^1 x e^x\\,dx = (2e - 1) - 2J_1$.<br/>
                  • الثانية على $J_1 = \\int_0^1 x e^x\\,dx$: $u=x, v'=e^x \\implies J_1 = \\big[x e^x\\big]_0^1 - \\int_0^1 e^x\\,dx = e - (e - 1) = 1$.<br/>
                  إذن: $K_2 = (2e - 1) - 2(1) =$ <b>$2e - 3$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. التكامل الدوري $K_3 = \\int_0^{\\frac{\\pi}{2}} e^{-x}\\cos(2x)\\,dx$ (1.75 ن):</b><br/>
                  • أولاً: نضع $u = \\cos(2x)$ ($u' = -2\\sin(2x)$) و $v' = e^{-x}$ ($v = -e^{-x}$):<br/>
                  $K_3 = \\big[-e^{-x}\\cos(2x)\\big]_0^{\\frac{\\pi}{2}} - 2\\int_0^{\\frac{\\pi}{2}} e^{-x}\\sin(2x)\\,dx = (e^{-\\frac{\\pi}{2}} + 1) - 2J$ حيث $J = \\int_0^{\\frac{\\pi}{2}} e^{-x}\\sin(2x)\\,dx$.<br/>
                  • ثانياً على $J$: نحتفظ بالترتيب المثلثي $u = \\sin(2x)$ ($u' = 2\\cos(2x)$) و $v = -e^{-x}$:<br/>
                  $J = \\big[-e^{-x}\\sin(2x)\\big]_0^{\\frac{\\pi}{2}} + 2\\int_0^{\\frac{\\pi}{2}} e^{-x}\\cos(2x)\\,dx = 0 + 2K_3 = 2K_3$.<br/>
                  • نعوض $J$ في معادلة $K_3$: $K_3 = e^{-\\frac{\\pi}{2}} + 1 - 4K_3 \\implies 5K_3 = 1 + e^{-\\frac{\\pi}{2}} \\implies$ <b>$K_3 = \\frac{1 + e^{-\\frac{\\pi}{2}}}{5}$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. $I_0$، العلاقة الترجعية، و $I_1$ (1.50 ن):</b><br/>
                  • $I_0 = \\int_0^1 \\frac{1}{x+2}\\,dx = \\big[\\ln(x+2)\\big]_0^1 =$ <b>$\\ln\\left(\\frac{3}{2}\\right)$</b>.<br/>
                  • بالخطانية: $I_{n+1} + 2I_n = \\int_0^1 \\frac{x^{n+1} + 2x^n}{x + 2}\\,dx = \\int_0^1 \\frac{x^n(x+2)}{x+2}\\,dx = \\int_0^1 x^n\\,dx = \\left[\\frac{x^{n+1}}{n+1}\\right]_0^1 =$ <b>$\\frac{1}{n + 1}$</b>.<br/>
                  • لـ $n = 0$: $I_1 = 1 - 2I_0 =$ <b>$1 - 2\\ln\\left(\\frac{3}{2}\\right)$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. الرتابة والإيجابية والتقارب (1.25 ن):</b><br/>
                  • لكل $x \\in [0, 1]$ ($0 \\le 1$): $\\frac{x^n}{x+2} \\ge 0 \\implies I_n \\ge 0$ (مصغورة بـ $0$).<br/>
                  • $I_{n+1} - I_n = \\int_0^1 \\frac{x^n(x - 1)}{x + 2}\\,dx \\le 0$ لأن $x - 1 \\le 0$ على $[0, 1]$ و$0 \\le 1$. إذن $(I_n)$ <b>تناقصية</b> ومصغورة بـ $0$، فهي <b>متقاربة</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. الحصر الحاد والنهايتان (1.50 ن):</b><br/>
                  • بما أن $I_{n+1} \\le I_n$ فإن $I_{n+1} + 2I_n \\le 3I_n \\implies \\frac{1}{n+1} \\le 3I_n \\implies \\frac{1}{3(n+1)} \\le I_n$.<br/>
                  • وبالمثل لـ $n \\ge 1$: $I_n \\le I_{n-1} \\implies 3I_n \\le I_n + 2I_{n-1} = \\frac{1}{n} \\implies I_n \\le \\frac{1}{3n}$.<br/>
                  • ومنه لكل $n \\in \\mathbb{N}^*$: $\\frac{1}{3(n+1)} \\le I_n \\le \\frac{1}{3n}$ $\\implies$ <b>$\\lim_{n\\to+\\infty} I_n = 0$</b>.<br/>
                  • بالضرب في $n \\gt 0$: $\\frac{n}{3(n+1)} \\le n\\,I_n \\le \\frac{1}{3}$؛ وبما أن $\\lim\\frac{n}{3(n+1)} = \\frac{1}{3}$، فبمصداق الدركيين: <b>$\\lim_{n\\to+\\infty} n\\,I_n = \\frac{1}{3}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. القيمة المتوسطة لـ $g(x) = \\frac{x}{x+2}$ على $[0, 1]$ (0.75 ن):</b><br/>
                  <b>$\\mu = \\frac{1}{1 - 0}\\int_0^1 \\frac{x}{x+2}\\,dx = I_1 = 1 - 2\\ln\\left(\\frac{3}{2}\\right)$</b>. <span class="text-emerald-400 font-mono">(0.75 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>الجزء الأول (3.50 نقط):</b><br/>
                  <b>1. الوضع النسبي والتقاطع (0.75 ن):</b> $f(x) - x = (x^2 - 1)e^{-x}$. بما أن $e^{-x} \\gt 0$، تنعدم فقط عند $x = 1$ على $[0, 2]$ (نقطة التقاطع $A(1, 1)$):<br/>
                  على $[0, 1]$: $(C_f)$ <b>تحت</b> $(D)$ لأن $x^2 - 1 \\le 0$؛ وعلى $[1, 2]$: $(C_f)$ <b>فوق</b> $(D)$ لأن $x^2 - 1 \\ge 0$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                  <b>2. الدالة الأصلية $H(x) = -(x+1)^2 e^{-x}$ (1.25 ن):</b> $H$ قابلة للاشتقاق على $\\mathbb{R}$:<br/>
                  $$H'(x) = -2(x+1)e^{-x} + (x+1)^2 e^{-x} = (x+1)(x + 1 - 2)e^{-x} = (x^2 - 1)e^{-x}$$
                  إذن $H$ أصلية لـ $x \\mapsto (x^2 - 1)e^{-x}$ على $\\mathbb{R}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span><br/>
                  <b>3. المساحة المحصورة بين $(C_f)$ و $(D)$ (1.50 ن):</b><br/>
                  وحدة المساحة: $\\text{u.a} = 2\\text{ cm} \\times 2\\text{ cm} = 4\\text{ cm}^2$. بعلاقة شال عند $1$:<br/>
                  $\\int_0^2 |f(x)-x|\\,dx = \\int_0^1 (1-x^2)e^{-x}\\,dx + \\int_1^2 (x^2-1)e^{-x}\\,dx = \\big[-H(x)\\big]_0^1 + \\big[H(x)\\big]_1^2 = (4e^{-1} - 1) + (-9e^{-2} + 4e^{-1}) = 8e^{-1} - 9e^{-2} - 1$.<br/>
                  ومنه المساحة هي: <b>$\\mathcal{A} = 4\\left(8e^{-1} - 9e^{-2} - 1\\right)\\text{ cm}^2$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>الجزء الثاني (2.00 نقط): حجم مجسم الدوران حول $(Ox)$:</b><br/>
                  وحدة الحجم: $\\text{u.v} = 2^3 = 8\\text{ cm}^3$. وبما أن $\\big(h(x)\\big)^2 = (e^x - 1)^2 = e^{2x} - 2e^x + 1$:<br/>
                  $$\\int_0^{\\ln 2} (e^{2x} - 2e^x + 1)\\,dx = \\left[\\frac{1}{2}e^{2x} - 2e^x + x\\right]_0^{\\ln 2} = (2 - 4 + \\ln 2) - \\left(\\frac{1}{2} - 2 + 0\\right) = \\ln 2 - \\frac{1}{2}$$
                  إذن حجم مجسم الدوران هو: <b>$V = \\pi\\left(\\ln 2 - \\frac{1}{2}\\right)\\times 8 = 8\\pi\\left(\\ln 2 - \\frac{1}{2}\\right)\\text{ cm}^3$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
