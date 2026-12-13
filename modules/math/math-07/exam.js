window.EulerAcademy.registerExam('math-07', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°7 Maths (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°7 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°7 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في الدوال الأسية (المتراجحات اللاجذرية، النهايات المركبة، الأصلية $u'e^u$، ومسألة دالة كاملة)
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
            <b>توجيهات صارمة (2BAC PC):</b> رفض أي حل $e^x \\le 0$ عند تغيير المتغير، ضبط شروط التربيع وحيز التعريف قبل حل المتراجحات، تعليل النهايات باستعمال $\\frac{e^x}{x^n}$ و $x^n e^x$ أو تغيير المتغير، وإبراز المشتقة الثانية ونقطة الانعطاف والفروع اللانهائية كاملة.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (5.00 نقط): معادلات ومتراجحات في $\\exp$ والأساس $3$ واللاجذرية الأسية</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                حل بدقة في المجموعة $\\mathbb{R}$ كلاً من المعادلات والمتراجحات الأربع التالية:
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>$e^{2x} - 4\\,e^x - 5 = 0$ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>$\\frac{e^{2x} - e^x - 2}{e^x - 1} \\ge 0$ <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>$3^{2x} - 4 \\cdot 3^{x+1} + 27 = 0$ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>$\\sqrt{e^{2x} - 5\\,e^x + 6} \\ge e^x - 3$ &nbsp;<i>(فخ فصل الحالتين بعد تحديد حيز التعريف!)</i> <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثاني (4.50 نقط): النهايات الأساسية والمركبة بين $\\exp$ و $\\ln$</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                احسب النهايات الأربع التالية مع إبراز كل تعميل أو تغيير متغير وتبرير كل خطوة:
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>$L_1 = \\lim_{x\\to +\\infty} \\frac{e^{3x} - x^4}{e^{2x} + x^2}$ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>$L_2 = \\lim_{x\\to -\\infty} \\left[(x^3 + 2x)\\,e^x + x\\,e^{-x}\\right]$ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>$L_3 = \\lim_{x\\to 0} \\frac{e^{2x} - e^{-x}}{\\ln(1 + 3x)}$ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>$L_4 = \\lim_{x\\to +\\infty} \\frac{\\ln(e^x + x)}{x}$ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (3.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الثالث (3.50 نقط): الدوال الأصلية لصيغ $u'(x)e^{u(x)}$ وتحديد الثوابت بالمشتقة</span>
                <span class="font-mono text-xs text-slate-400">3.50 نقط</span>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-2 leading-relaxed">
                <li>نعتبر على $\\mathbb{R}$ الدالة $f(x) = (2x + 1)\\,e^{x^2 + x} - 3\\,e^{-2x}$. حدّد الدالة الأصلية الوحيدة $F$ للدالة $f$ على $\\mathbb{R}$ التي تحقق الشرط البدئي $F(0) = \\frac{3}{2}$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>نعتبر الدالة $h(x) = (ax + b)\\,e^{-x}$ ($a, b \\in \\mathbb{R}$). احسب $h'(x)$ ثم حدّد $a$ و $b$ لكي تكون $h$ دالة أصلية للدالة $k(x) = (2x + 1)\\,e^{-x}$ على $\\mathbb{R}$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4 (7.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-amber-500/30 space-y-4">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">المسألة التوليفية الرابعة (7.00 نقط): الدالة المساعدة $g(x) = (x - 1)e^x + 1$ ودراسة شاملة لـ $f(x) = (x - 2)e^x + x + 2$</span>
                <span class="font-mono text-xs text-slate-400">7.00 نقط</span>
              </div>

              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-6 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    <b>الجزء الأول — الدالة المساعدة (2.00 نقط):</b><br/>
                    نعتبر الدالة $g$ المعرفة على $\\mathbb{R}$ بـ: $g(x) = (x - 1)e^x + 1$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>احسب $g'(x)$ وادرس تغيرات $g$ على $\\mathbb{R}$، ثم احسب $g(0)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>استنتج أن <b>$\\forall x \\in \\mathbb{R}:\\; g(x) \\ge 0$</b>. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: g(x) minimum >= 0 -->
                <div class="lg:col-span-6 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamMath7Aux" viewBox="0 0 420 185" direction="ltr" style="direction: ltr;" class="w-full max-w-[380px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExM7_1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                      </marker>
                    </defs>
                    <rect width="420" height="185" rx="12" fill="#020617"/>
                    <line x1="40" y1="120" x2="380" y2="120" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExM7_1)"/>
                    <line x1="210" y1="165" x2="210" y2="20" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExM7_1)"/>
                    <foreignObject x="394" y="111.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.6px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                    <foreignObject x="147" y="13.1" width="53.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:9.6px;font-weight:700;" data-svg-math="g(x)"></div></foreignObject>

                    <!-- Exact g(x) curve -->
                    <path d="M 93.0,103.9 L 97.5,104.3 L 102.0,104.8 L 106.5,105.3 L 111.0,105.8 L 115.5,106.4 L 120.0,106.9 L 124.5,107.5 L 129.0,108.2 L 133.5,108.9 L 138.0,109.5 L 142.5,110.3 L 147.0,111.0 L 151.5,111.8 L 156.0,112.6 L 160.5,113.4 L 165.0,114.2 L 169.5,115.0 L 174.0,115.8 L 178.5,116.6 L 183.0,117.3 L 187.5,118.0 L 192.0,118.6 L 196.5,119.2 L 201.0,119.6 L 205.5,119.9 L 210.0,120.0 L 214.5,119.9 L 219.0,119.5 L 223.5,118.8 L 228.0,117.7 L 232.5,116.1 L 237.0,114.0 L 241.5,111.3 L 246.0,107.8 L 250.5,103.4 L 255.0,98.0 L 259.5,91.4 L 264.0,83.4 L 268.5,73.8 L 273.0,62.3 L 277.5,48.7" fill="none" stroke="#22d3ee" stroke-width="2.5"/>
                    <line x1="66" y1="98" x2="180" y2="98" stroke="#64748b" stroke-dasharray="4,3" stroke-width="1.2"/>
                    <foreignObject x="58" y="79.8" width="104.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.12px;font-weight:700;" data-svg-math="y = 1 (-\\infty )"></div></foreignObject>
                    <circle cx="210" cy="120" r="4.5" fill="#fbbf24"/>
                    <foreignObject x="156" y="129.8" width="108.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="Min g(0) = 0"></div></foreignObject>
                    <foreignObject x="285" y="41.8" width="123.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="g(x) \\ge 0 \\text{sur} R"></div></foreignObject>
                  </svg>
                </div>
              </div>

              <p class="text-xs text-slate-300 leading-relaxed pt-2">
                <b>الجزء الثاني — دراسة وتمثيل $f$ والدالة العكسية $f^{-1}$ (5.00 نقط):</b><br/>
                نعتبر الدالة $f$ المعرفة على $\\mathbb{R}$ بـ: $f(x) = (x - 2)\\,e^x + x + 2$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>احسب $\\lim_{x\\to -\\infty} f(x)$، ثم بيّن أن المستقيم $(D): y = x + 2$ مقارب مائل لـ $(C_f)$ بجوار $-\\infty$ وادرس الوضع النسبي لـ $(C_f)$ و $(D)$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>احسب $\\lim_{x\\to +\\infty} f(x)$ ثم $\\lim_{x\\to +\\infty} \\frac{f(x)}{x}$ وأوّل النتيجة هندسياً. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>بيّن أن $\\forall x \\in \\mathbb{R}:\\; f'(x) = g(x)$ وضع جدول تغيرات $f$؛ ثم احسب $f''(x)$ وبيّن أن $O(0, 0)$ نقطة انعطاف بمماس أفقي. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>بيّن أن $f$ تقبل دالة عكسية $f^{-1}$ معرفة على $\\mathbb{R}$، واحسب $(f^{-1})'(4)$ انطلاقاً من $f(2) = 4$، ثم أنشئ $(D)$ و $(C_f)$ في معلم متعامد ممنظم. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
              </ol>

              <!-- Inline SVG Card 2: Curve Cf & Asymptote (D): y=x+2 -->
              <div class="my-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardExamMath7Curve">
                <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span>📉 إنشاء $(C_f)$ والمقارب المائل $(D): y = x + 2$ بجوار $-\\infty$ ونقطة الانعطاف $O(0,0)$</span>
                  <span class="text-[11px] text-emerald-400" dir="ltr">$\\text{Asymptote} D: y=x+2 \\;\\mid\\; \\text{Inflexion} (0,0) \\;\\mid\\; \\text{Intersection} (2,4)$</span>
                </div>
                <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 215" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExM7_2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                      </marker>
                    </defs>
                    <line x1="56" y1="132" x2="620" y2="132" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExM7_2)"/>
                    <line x1="280" y1="196" x2="280" y2="20" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExM7_2)"/>
                    <foreignObject x="596" y="122.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:10.08px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                    <foreignObject x="222" y="12.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:10.08px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                    <!-- Asymptote D: y = x + 2 -->
                    <line x1="63" y1="159" x2="441.2" y2="49.2" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="5,4"/>
                    <foreignObject x="454" y="35.1" width="121.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:9.6px;font-weight:700;" data-svg-math="(D): y = x + 2"></div></foreignObject>

                    <!-- Curve f(x) exact path -->
                    <path d="M 69.2,160.4 L 75.4,158.9 L 81.6,157.4 L 87.8,155.9 L 94.0,154.5 L 100.2,153.1 L 106.4,151.7 L 112.6,150.3 L 118.8,148.9 L 125.0,147.6 L 131.2,146.4 L 137.4,145.2 L 143.6,144.0 L 149.8,142.8 L 156.0,141.7 L 162.2,140.7 L 168.4,139.7 L 174.6,138.8 L 180.8,137.9 L 187.0,137.1 L 193.2,136.3 L 199.4,135.6 L 205.6,134.9 L 211.8,134.4 L 218.0,133.9 L 224.2,133.4 L 230.4,133.0 L 236.6,132.7 L 242.8,132.5 L 249.0,132.3 L 255.2,132.2 L 261.4,132.1 L 267.6,132.0 L 273.8,132.0 L 280.0,132.0 L 286.2,132.0 L 292.4,132.0 L 298.6,131.9 L 304.8,131.8 L 311.0,131.5 L 317.2,131.1 L 323.4,130.5 L 329.6,129.7 L 335.8,128.5 L 342.0,126.9 L 348.2,124.9 L 354.4,122.2 L 360.6,118.8 L 366.8,114.6 L 373.0,109.3 L 379.2,102.9 L 385.4,95.0 L 391.6,85.4 L 397.8,73.8 L 404.0,60.0 L 410.2,43.5" fill="none" stroke="#22d3ee" stroke-width="2.6"/>

                    <!-- Key Points: Inflection (0,0) and Intersection (2,4) -->
                    <circle cx="280" cy="132" r="4.5" fill="#fbbf24"/>
                    <foreignObject x="292" y="137.8" width="129.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="O(0,0) \\text{Inflexion}"></div></foreignObject>
                    <circle cx="404" cy="60" r="4.5" fill="#34d399"/>
                    <foreignObject x="414" y="55.8" width="65.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="A(2,4)"></div></foreignObject>
                    <foreignObject x="282" y="21.1" width="108.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="(\\mathcal{C}_f) BP (Oy)"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Collapsible Master Solution & Marking Scheme -->
          <div class="border border-amber-500/30 rounded-2xl overflow-hidden bg-slate-950/90 mt-6">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('math7-master-solution', this);" class="w-full text-right p-4 sm:p-5 bg-gradient-to-r from-amber-500/20 via-slate-900 to-cyan-500/20 hover:from-amber-500/30 text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-between transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="math7-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلة الأولى (1.00 ن):</b> بوضع $X = e^x \\gt 0$: $X^2 - 4X - 5 = (X-5)(X+1) = 0 \\implies X = 5$ (ورفض $-1 \\le 0$). إذن <b>$S_1 = \\{\\ln 5\\}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. المتراجحة الكسرية (1.50 ن):</b> حيز التعريف $D = \\mathbb{R}\\setminus\\{0\\}$. البسط $(e^x-2)(e^x+1)$ حيث $e^x+1 \\gt 0$ دائماً، فإشارة الكسر هي إشارة $\\frac{e^x-2}{e^x-1}$.<br/>
                  ينعدم $e^x-2$ في $\\ln 2$ وينعدم المقام في $0$: موجب على $]-\\infty, 0[$ وسالب على $]0, \\ln 2[$ وموجب على $[\\ln 2, +\\infty[$. إذن <b>$S_2 = ]-\\infty, 0[ \\cup [\\ln 2, +\\infty[$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. معادلة الأساس $3$ (1.25 ن):</b> نكتب $3^{2x} - 12\\cdot 3^x + 27 = 0$؛ بوضع $Y = 3^x \\gt 0$: $(Y-3)(Y-9) = 0 \\implies 3^x = 3$ أو $3^x = 3^2 \\implies$ <b>$S_3 = \\{1,\\; 2\\}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. المتراجحة اللاجذرية وفخ فصل الحالات (1.25 ن):</b><br/>
                  • حيز التعريف: $e^{2x} - 5e^x + 6 = (e^x - 2)(e^x - 3) \\ge 0 \\iff x \\in D_4 = ]-\\infty, \\ln 2] \\cup [\\ln 3, +\\infty[$.<br/>
                  • على $]-\\infty, \\ln 2]$ لدينا $e^x - 3 \\le -1 \\lt 0$ بينما الجذر المربع $\\ge 0$ دائماً: المتراجحة <b>محققة تلقائياً</b>.<br/>
                  • على $[\\ln 3, +\\infty[$ الطرفان موجبان، وبالتربيع: $e^{2x} - 5e^x + 6 \\ge e^{2x} - 6e^x + 9 \\iff e^x \\ge 3 \\iff x \\ge \\ln 3$ (محققة دائماً!).<br/>
                  • إذن: <b>$S_4 = ]-\\infty,\\; \\ln 2] \\cup [\\ln 3,\\; +\\infty[$</b> (تجاهل الحالة الأولى يضيع المجال $]-\\infty, \\ln 2]$ كله!). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثاني (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. $L_1$ (1.00 ن):</b> $L_1 = \\lim_{x\\to+\\infty} e^x \\cdot \\frac{1 - x^4 e^{-3x}}{1 + x^2 e^{-2x}} = (+\\infty)\\cdot \\frac{1 - 0}{1 + 0} = \\mathbf{+\\infty}$ (لأن $\\lim_{+\\infty} \\frac{e^{nx}}{x^p} = +\\infty$). <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. $L_2$ (1.25 ن):</b> عند $-\\infty$: $(x^3+2x)e^x \\to 0$ (تزايد مقارن)، بينما $e^{-x} \\to +\\infty$ و $x \\to -\\infty \\implies x\\,e^{-x} \\to -\\infty$ (ليس شكلاً غير محدد!)؛ إذن <b>$L_2 = -\\infty$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. $L_3$ (1.25 ن):</b> $\\frac{e^{2x} - e^{-x}}{\\ln(1 + 3x)} = e^{-x} \\cdot \\frac{e^{3x} - 1}{3x} \\cdot \\frac{3x}{\\ln(1 + 3x)} \\xrightarrow[x\\to 0]{} 1 \\cdot 1 \\cdot 1 = \\mathbf{1}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. $L_4$ (1.00 ن):</b> لكل $x \\gt 0$: $\\ln(e^x + x) = \\ln\\left(e^x\\left(1 + \\frac{x}{e^x}\\right)\\right) = x + \\ln\\left(1 + \\frac{x}{e^x}\\right)$. ومنه $\\frac{\\ln(e^x + x)}{x} = 1 + \\frac{\\ln(1 + x e^{-x})}{x} \\xrightarrow[x\\to+\\infty]{} 1 + 0 = \\mathbf{1}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-purple-400">حل التمرين الثالث (3.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الدالة الأصلية $F$ (1.75 ن):</b> $F(x) = e^{x^2+x} + \\frac{3}{2}e^{-2x} + C$.<br/>
                  من $F(0) = e^0 + \\frac{3}{2}e^0 + C = \\frac{5}{2} + C = \\frac{3}{2} \\implies C = -1$. إذن <b>$F(x) = e^{x^2+x} + \\frac{3}{2}e^{-2x} - 1$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>2. تحديد الثابتين بالمشتقة (1.75 ن):</b> $h'(x) = a e^{-x} - (ax + b)e^{-x} = (-a x + a - b)e^{-x}$.<br/>
                  بالمطابقة مع $(2x + 1)e^{-x}$: $-a = 2 \\implies a = -2$؛ و $a - b = 1 \\implies -2 - b = 1 \\implies b = -3$. إذن <b>$h(x) = (-2x - 3)e^{-x}$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-amber-400">حل المسألة التوليفية الرابعة (7.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>الجزء الأول (2.00 ن):</b> $g'(x) = 1\\cdot e^x + (x-1)e^x = x\\,e^x$ (إشارتها إشارة $x$ لأن $e^x \\gt 0$). $g$ تناقصية على $]-\\infty, 0]$ وتزايدية على $[0, +\\infty[$، وقيمتها الدنيا هي $g(0) = (-1)e^0 + 1 = 0 \\implies$ <b>$\\forall x \\in \\mathbb{R}:\\; g(x) \\ge 0$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>الجزء الثاني — 1. النهاية في $-\\infty$ والمقارب المائل (1.50 ن):</b> $\\lim_{-\\infty} (x-2)e^x = \\lim_{-\\infty} (xe^x - 2e^x) = 0 \\implies \\lim_{x\\to-\\infty} f(x) = -\\infty$ و $\\lim_{x\\to-\\infty}[f(x)-(x+2)] = 0$: المستقيم $(D): y = x+2$ <b>مقارب مائل</b> لـ $(C_f)$ بجوار $-\\infty$.<br/>
                  إشارة الفرق $f(x) - (x+2) = (x-2)e^x$: $(C_f)$ <b>تحت $(D)$</b> على $]-\\infty, 2[$، وتقطعه في $A(2,4)$، و<b>فوق $(D)$</b> على $]2, +\\infty[$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. النهاية في $+\\infty$ والفرع الشلجمي (1.00 ن):</b> $\\lim_{+\\infty} f(x) = +\\infty$ و $\\lim_{+\\infty}\\frac{f(x)}{x} = \\lim_{+\\infty}\\left[\\left(1-\\frac{2}{x}\\right)e^x + 1 + \\frac{2}{x}\\right] = +\\infty$: يقبل $(C_f)$ <b>فرعاً شلجمياً اتجاهه $(Oy)$</b> بجوار $+\\infty$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>3. الاشتقاق والانعطاف (1.25 ن):</b> $f'(x) = (x-1)e^x + 1 = g(x) \\ge 0$ (تنعدم فقط في $0$) $\\implies$ $f$ متصلة و<b>تزايدية قطعا على $\\mathbb{R}$</b>.<br/>
                  $f''(x) = g'(x) = x\\,e^x$ تنعدم في $0$ وتغير إشارتها $\\implies$ <b>$O(0, 0)$ نقطة انعطاف</b> بمماس أفقي $(T): y = 0$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. الدالة العكسية $f^{-1}$ (1.25 ن):</b> $f$ تقابل من $\\mathbb{R}$ نحو $\\mathbb{R}$، ولدينا $f(2) = 4$ و $f'(2) = e^2 + 1 \\neq 0 \\implies$ <b>$(f^{-1})'(4) = \\frac{1}{f'(2)} = \\frac{1}{e^2 + 1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
