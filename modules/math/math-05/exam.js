window.EulerAcademy.registerExam('math-05', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°5 (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°5 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°5 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في الدوال اللوغاريتمية ($\\ln$، المتراجحات، النهايات، الأصلية $u'/u$، ومسألة دالة كاملة)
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
            امتحان مهيكل بدقة الإطار المرجعي الرسمي لـ <b>2BAC PC</b>: تعيين حيز التعريف قبل كل عملية جبرية، تبرير قوى التزايد المقارن الجذرية بتغيير المتغير، الاحتفاظ بالقيمة المطلقة في دوال $\\ln|u|$ الأصلية، والتعامل المنهجي مع الدالة المساعدة والمقارب المائل ونقطة الانعطاف.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (5.00 نقط): معادلات ومتراجحات في $\\ln$ و $\\log_{1/2}$ و $10^x$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                حل في المجموعة $\\mathbb{R}$ كلاً من المعادلات والمتراجحات الأربع التالية:
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>$\\ln(x + 2) + \\ln(x - 1) = \\ln(2x + 4)$ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>$2(\\ln x)^2 - 5\\ln x + 2 \\le 0$ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>$\\log_{1/2}(3x - 2) \\gt \\log_{1/2}(x + 4)$ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>$10^{2x} - 3 \\cdot 10^x + 2 = 0$ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثاني (4.50 نقط): حساب النهايات اللوغاريتمية والتزايد المقارن المعمم</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                احسب بدقة النهايات التالية مبرزاً كل تعميل أو تغيير متغير مستعمل:
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>$L_1 = \\lim_{x \\to +\\infty} \\frac{\\ln(x^3 + x)}{x - 2}$ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>$L_2 = \\lim_{x \\to 0^+} \\sqrt{x}\\left(1 - 2\\ln x\\right)$ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>$L_3 = \\lim_{x \\to 1} \\frac{x\\ln x}{x^2 - 1}$ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>$L_4 = \\lim_{x \\to +\\infty} \\left(x - 2\\sqrt{x}\\,\\ln x\\right)$ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (4.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الثالث (4.00 نقط): المشتقة اللوغاريتمية والدوال الأصلية لـ $\\frac{u'}{u}$</span>
                <span class="font-mono text-xs text-slate-400">4.00 نقط</span>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-2 leading-relaxed">
                <li>نعتبر الدالة $f(x) = \\frac{2x + 3}{x^2 + 3x - 4}$ المعرفة على المجال $I = ]-4, 1[$. عيّن جميع الدوال الأصلية لـ $f$ على $I$ (انتبه لإشارة المقام!)، ثم استنتج الدالة الأصلية الوحيدة $F$ بحيث $F(0) = \\ln 4$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                <li>نعتبر الدالة $g(x) = \\frac{3x - 1}{x(x - 1)} + \\frac{1}{x\\ln x}$ على المجال $J = ]1, +\\infty[$. حدّد العددين الحقيقيين $a$ و $b$ بحيث $\\frac{3x - 1}{x(x - 1)} = \\frac{a}{x} + \\frac{b}{x - 1}$، ثم استنتج الدوال الأصلية $G$ للدالة $g$ على $J$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4: Synthesis Problem (6.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-amber-500/30 space-y-4">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">المسألة التوليفية الرابعة (6.50 نقط): الدالة المساعدة $g(x) = x^2 + 1 - \\ln x$ ودراسة شاملة لـ $f(x) = x - 1 + \\frac{\\ln x}{x}$</span>
                <span class="font-mono text-xs text-slate-400">6.50 نقط</span>
              </div>

              <p class="text-xs text-slate-300 leading-relaxed">
                <b>الجزء الأول — الدالة المساعدة (2.00 نقط):</b> نعتبر الدالة $g$ المعرفة على $]0, +\\infty[$ بـ: $g(x) = x^2 + 1 - \\ln x$.
              </p>

              <!-- SVG Card 1: g(x) minimum above 0 -->
              <div class="my-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardExamMath5Sign">
                <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span>📈 تغيرات الدالة المساعدة $g(x) = x^2 + 1 - \\ln x$ والقيمة الدنيا المطلقة الموجبة قطعا</span>
                  <span class="text-[11px] text-cyan-400" dir="ltr">$\\min = g(1/\\sqrt{2}) = (3 + \\ln 2)/2 \\gt 0$</span>
                </div>
                <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 185" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExM5_1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                      </marker>
                    </defs>
                    <line x1="60" y1="148" x2="600" y2="148" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExM5_1)"/>
                    <line x1="86" y1="164" x2="86" y2="20" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExM5_1)"/>
                    <foreignObject x="610" y="137.7" width="50.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:10.56px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                    <foreignObject x="20" y="11.7" width="56.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:10.56px;font-weight:700;" data-svg-math="g(x)"></div></foreignObject>

                    <!-- Curve g(x): drops from +inf at 0+ to minimum (x=185, y=82), then rises cleanly -->
                    <path d="M 102 28 C 122 66, 148 82, 185 82 C 250 82, 340 50, 480 24" fill="none" stroke="#22d3ee" stroke-width="2.8"/>
                    <circle cx="185" cy="82" r="4.5" fill="#fbbf24"/>
                    <line x1="185" y1="82" x2="185" y2="148" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3,3"/>
                    <foreignObject x="138" y="148" width="94.0" height="25" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.45px;font-weight:700;" data-svg-math="1/\\sqrt{2}"></div></foreignObject>
                    <foreignObject x="200" y="82.4" width="140.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:10.08px;font-weight:700;" data-svg-math="Min g ~ 1.85 \\gt 0"></div></foreignObject>
                    <foreignObject x="488" y="27.7" width="146.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:10.56px;font-weight:700;" data-svg-math="\\mathcal{C}_g \\text{toujours} \\gt 0"></div></foreignObject>
                  </svg>
                </div>
              </div>

              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>احسب $g'(x)$ لكل $x \\in ]0, +\\infty[$ وادرس رتابة $g$ (ضع جدول التغيرات دون حساب النهايات). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>احسب $g\\left(\\frac{1}{\\sqrt{2}}\\right)$ ثم استنتج أن $\\forall x \\in ]0, +\\infty[,\\; g(x) \\gt 0$. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
              </ol>

              <p class="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800/70">
                <b>الجزء الثاني — دراسة وتمثيل $f$ ودالتها العكسية (4.50 نقط):</b> نعتبر الدالة $f$ المعرفة على $]0, +\\infty[$ بـ:
                $$f(x) = x - 1 + \\frac{\\ln x}{x}$$
              </p>

              <!-- SVG Card 2: Curve Cf, Oblique Asymptote y = x - 1, Tangent (T) y = 2x - 2 at (1,0) -->
              <div class="my-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardExamMath5Curve">
                <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span>📉 التمثيل المبياني لمنحنى $(C_f)$ مع المقارب العمودي $x=0$ والمقارب المائل $(\\Delta): y=x-1$</span>
                  <span class="text-[11px] text-emerald-400" dir="ltr">$(T): y = 2x - 2 \\text{en} A(1, 0)$</span>
                </div>
                <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 210" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExM5_2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                      </marker>
                    </defs>
                    <!-- Axes: x=0 at 105, y=0 at 142 -->
                    <line x1="60" y1="142" x2="600" y2="142" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExM5_2)"/>
                    <line x1="105" y1="196" x2="105" y2="18" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExM5_2)"/>
                    <foreignObject x="610" y="131.7" width="50.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:10.56px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                    <foreignObject x="44" y="7.7" width="50.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:10.56px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                    <!-- Vertical Asymptote x=0 -->
                    <line x1="109" y1="142" x2="109" y2="196" stroke="#f43f5e" stroke-width="1.8" stroke-dasharray="4,3"/>

                    <!-- Oblique Asymptote (Delta): y = x - 1 passing through A(1,0)->(175, 142) -->
                    <line x1="105" y1="168" x2="545" y2="28" stroke="#34d399" stroke-width="1.8" stroke-dasharray="5,4"/>
                    <foreignObject x="480" y="20.4" width="155.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:10.08px;font-weight:700;" data-svg-math="(\\Delta ): y = x - 1"></div></foreignObject>

                    <!-- Tangent (T) at A(1,0): y = 2x - 2 -->
                    <line x1="145" y1="166" x2="225" y2="98" stroke="#c084fc" stroke-width="1.8"/>
                    <foreignObject x="232" y="83.1" width="128.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:9.6px;font-weight:700;" data-svg-math="(T): y = 2x - 2"></div></foreignObject>

                    <!-- Curve (C_f): below Delta on ]0,1[, crosses at A(175,142), slightly above Delta on ]1,+inf[ -->
                    <path d="M 118 194 C 138 164, 156 152, 175 142 C 250 102, 360 72, 540 24" fill="none" stroke="#22d3ee" stroke-width="2.8"/>
                    <circle cx="175" cy="142" r="4.5" fill="#fbbf24"/>
                    <foreignObject x="135" y="146.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="A(1,0)"></div></foreignObject>
                    <foreignObject x="385" y="79.7" width="63.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:10.56px;font-weight:700;" data-svg-math="(\\mathcal{C}_f)"></div></foreignObject>
                  </svg>
                </div>
              </div>

              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed" start="3">
                <li>احسب $\\lim_{x \\to 0^+} f(x)$ وأوّل النتيجة هندسياً، ثم بيّن أن المستقيم $(\\Delta): y = x - 1$ مقارب مائل لـ $(C_f)$ بجوار $+\\infty$ وحدّد الوضع النسبي بين $(C_f)$ و $(\\Delta)$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>بيّن أن $\\forall x \\in ]0, +\\infty[,\\; f'(x) = \\frac{g(x)}{x^2}$، واستنتج جدول تغيرات $f$ ثم اكتب معادلة المماس $(T)$ في النقطة $A(1, 0)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>احسب $f''(x)$ وبيّن أن $(C_f)$ يقبل نقطة انعطاف وحيدة $I$ أفصولها $e^{3/2}$. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                <li>برهن أن $f$ تقابل من $]0, +\\infty[$ نحو $\\mathbb{R}$، ثم احسب $(f^{-1})'(0)$ دون تحديد صيغة $f^{-1}$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
              </ol>
            </div>
          </div>

          <!-- Collapsible Master Solution & Marking Scheme -->
          <div class="border border-amber-500/30 rounded-2xl overflow-hidden bg-slate-950/90 mt-6">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('math5-master-solution', this);" class="w-full text-right p-4 sm:p-5 bg-gradient-to-r from-amber-500/20 via-slate-900 to-cyan-500/20 hover:from-amber-500/30 text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-between transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="math5-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلة $\\ln(x+2) + \\ln(x-1) = \\ln(2x+4)$ (1.25 ن):</b><br/>
                  • حيز التعريف: $x + 2 \\gt 0$ و $x - 1 \\gt 0$ و $2x + 4 \\gt 0 \\implies D = ]1, +\\infty[$.<br/>
                  • على $D$: $(x + 2)(x - 1) = 2x + 4 \\iff x^2 - x - 6 = 0 \\iff (x - 3)(x + 2) = 0$.<br/>
                  • نرفض $x = -2 \\notin D$ ونحتفظ بـ $x = 3 \\in D$: <b>$S_1 = \\{3\\}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. المتراجحة $2(\\ln x)^2 - 5\\ln x + 2 \\le 0$ (1.25 ن):</b><br/>
                  • $D = ]0, +\\infty[$. بوضع $X = \\ln x$: $2X^2 - 5X + 2 = 0$ جذراها $\\frac{1}{2}$ و $2$، فتتحقق المتراجحة لـ $\\frac{1}{2} \\le \\ln x \\le 2 \\iff \\sqrt{e} \\le x \\le e^2$.<br/>
                  إذن: <b>$S_2 = [\\sqrt{e},\\; e^2]$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. المتراجحة $\\log_{1/2}(3x - 2) \\gt \\log_{1/2}(x + 4)$ (1.25 ن):</b><br/>
                  • حيز التعريف: $3x - 2 \\gt 0$ و $x + 4 \\gt 0 \\implies D = ]\\frac{2}{3}, +\\infty[$.<br/>
                  • لأن الأساس $\\frac{1}{2} \\in ]0, 1[$، فالدالة $\\log_{1/2}$ <b>تناقصية قطعا</b>، فنقلب المتفاوتة: $3x - 2 \\lt x + 4 \\iff 2x \\lt 6 \\iff x \\lt 3$.<br/>
                  بالتقاطع مع $D$: <b>$S_3 = \\left]\\frac{2}{3},\\; 3\\right[$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. المعادلة $10^{2x} - 3 \\cdot 10^x + 2 = 0$ (1.25 ن):</b><br/>
                  بوضع $X = 10^x \\gt 0$: $X^2 - 3X + 2 = 0 \\iff (X - 1)(X - 2) = 0 \\implies 10^x = 1$ أو $10^x = 2 \\implies x = 0$ أو $x = \\log 2$. إذن <b>$S_4 = \\{0,\\; \\log 2\\}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثاني (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. $L_1$ (1.00 ن):</b> لكل $x \\gt 2$: $\\frac{\\ln(x^3 + x)}{x - 2} = \\frac{3\\ln x + \\ln(1 + 1/x^2)}{x(1 - 2/x)} = \\frac{1}{1 - 2/x}\\left(3\\frac{\\ln x}{x} + \\frac{\\ln(1 + 1/x^2)}{x}\\right) \\xrightarrow[x\\to+\\infty]{} 1\\cdot(0 + 0) = 0$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. $L_2$ (1.00 ن):</b> نضع $t = \\sqrt{x} \\to 0^+$ ($\\ln x = 2\\ln t$): $\\sqrt{x}(1 - 2\\ln x) = t - 4(t\\ln t) \\xrightarrow[t\\to 0^+]{} 0 - 4(0) = 0$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>3. $L_3$ (1.25 ن):</b> نكتب $\\frac{x\\ln x}{x^2 - 1} = \\frac{x}{x + 1} \\cdot \\frac{\\ln x}{x - 1} \\xrightarrow[x\\to 1]{} \\frac{1}{2} \\times 1 = \\frac{1}{2}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. $L_4$ (1.25 ن):</b> نعمل بـ $x$: $x - 2\\sqrt{x}\\ln x = x\\left(1 - 2\\frac{\\ln x}{\\sqrt{x}}\\right)$. وبوضع $t = \\sqrt{x} \\to +\\infty$ نجد $\\frac{\\ln x}{\\sqrt{x}} = \\frac{2\\ln t}{t} \\to 0$، إذن $L_4 = (+\\infty)\\times 1 = +\\infty$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-purple-400">حل التمرين الثالث (4.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الدوال الأصلية لـ $f$ على $I = ]-4, 1[$ (2.00 ن):</b><br/>
                  نضع $u(x) = x^2 + 3x - 4 = (x + 4)(x - 1)$: على $]-4, 1[$ لدينا $u(x) \\lt 0$ (فلا ينعدم!) و $u'(x) = 2x + 3$. إذن الدوال الأصلية على $I$ هي:<br/>
                  $F_k(x) = \\ln|x^2 + 3x - 4| + k = \\ln(4 - 3x - x^2) + k$.<br/>
                  ومن الشرط $F(0) = \\ln 4 \\implies \\ln 4 + k = \\ln 4 \\implies k = 0$: إذن <b>$F(x) = \\ln(4 - 3x - x^2)$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>2. تفكيك الكسر وأصلية $g$ على $J = ]1, +\\infty[$ (2.00 ن):</b><br/>
                  • بالتوحيد $\\frac{a}{x} + \\frac{b}{x - 1} = \\frac{(a+b)x - a}{x(x-1)} \\equiv \\frac{3x - 1}{x(x - 1)} \\implies a = 1$ و $b = 2$.<br/>
                  • وعلى $J = ]1, +\\infty[$ لدينا $x \\gt 0$ و $x - 1 \\gt 0$ و $\\ln x \\gt 0$، ومنه $g(x) = \\frac{1}{x} + \\frac{2}{x - 1} + \\frac{1/x}{\\ln x}$ ودوالها الأصلية ($k \\in \\mathbb{R}$):<br/>
                  $$G(x) = \\ln x + 2\\ln(x - 1) + \\ln(\\ln x) + k$$
                  <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-amber-400">حل المسألة التوليفية الرابعة (6.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>الجزء الأول — 1 و 2. دراسة $g(x) = x^2 + 1 - \\ln x$ وإشارتها (2.00 ن):</b><br/>
                  • $g$ قابلة للاشتقاق على $]0,+\\infty[$ ومشتقتها: $g'(x) = 2x - \\frac{1}{x} = \\frac{2x^2 - 1}{x}$.<br/>
                  تنعدم $g'$ في $x_0 = \\frac{1}{\\sqrt{2}}$: تكون سالبة على $]0, \\frac{1}{\\sqrt{2}}]$ ($g$ تناقصية) وموجبة على $[\\frac{1}{\\sqrt{2}}, +\\infty[$ ($g$ تزايدية).<br/>
                  • القيمة الدنيا المطلقة هي $g\\left(\\frac{1}{\\sqrt{2}}\\right) = \\frac{1}{2} + 1 - \\ln(2^{-1/2}) = \\frac{3 + \\ln 2}{2} \\gt 0$. ومنه <b>$\\forall x \\in ]0, +\\infty[,\\; g(x) \\gt 0$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>الجزء الثاني — 3. النهايات، المقارب المائل والوضع النسبي (1.50 ن):</b><br/>
                  • $\\lim_{x\\to 0^+} f(x) = -1 + \\lim_{x\\to 0^+} \\frac{1}{x}\\ln x = -\\infty \\implies$ المستقيم $x = 0$ مقارب عمودي.<br/>
                  • $\\lim_{x\\to+\\infty}[f(x) - (x - 1)] = \\lim_{x\\to+\\infty}\\frac{\\ln x}{x} = 0 \\implies$ المستقيم $(\\Delta): y = x - 1$ مقارب مائل بجوار $+\\infty$ (و $\\lim_{x\\to+\\infty}f(x) = +\\infty$).<br/>
                  • الوضع النسبي: إشارة $f(x) - (x - 1) = \\frac{\\ln x}{x}$ هي إشارة $\\ln x$: $(C_f)$ تحت $(\\Delta)$ على $]0,1[$، يتقاطعان في $A(1,0)$، و$(C_f)$ فوق $(\\Delta)$ على $]1, +\\infty[$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. المشتقة، جدول التغيرات، والمماس $(T)$ (1.25 ن):</b><br/>
                  • $f'(x) = 1 + \\frac{1 - \\ln x}{x^2} = \\frac{x^2 + 1 - \\ln x}{x^2} = \\frac{g(x)}{x^2} \\gt 0$، إذن $f$ <b>تزايدية قطعا</b> على $]0, +\\infty[$ من $-\\infty$ نحو $+\\infty$.<br/>
                  • $f(1) = 0$ و $f'(1) = g(1) = 2 \\implies (T): y = 2(x - 1) = 2x - 2$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>5. الاشتقاق الثاني ونقطة الانعطاف (0.75 ن):</b><br/>
                  $$f''(x) = \\left(1 + (1 - \\ln x)x^{-2}\\right)' = \\frac{-x - 2x(1 - \\ln x)}{x^4} = \\frac{2\\ln x - 3}{x^3}$$
                  تنعدم $f''$ وتغيّر إشارتها من السالب إلى الموجب في $2\\ln x = 3 \\iff x = e^{3/2}$, إذن $I\\!\\left(e^{3/2}, f(e^{3/2})\\right)$ نقطة انعطاف وحيدة. <span class="text-emerald-400 font-mono">(0.75 ن)</span></p>
                  <p><b>6. الدالة العكسية ومشتقتها في $0$ (1.00 ن):</b><br/>
                  بما أن $f$ متصلة وتزايدية قطعا على $]0, +\\infty[$، فهي تقابل نحو $f(]0, +\\infty[) = ]-\\infty, +\\infty[ = \\mathbb{R}$.<br/>
                  وبما أن $f(1) = 0$ و $f$ قابلة للاشتقاق في $1$ مع $f'(1) = 2 \\neq 0$، فإن $f^{-1}$ قابلة للاشتقاق في $0$ و:
                  $$(f^{-1})'(0) = \\frac{1}{f'(1)} = \\frac{1}{2}$$
                  <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
