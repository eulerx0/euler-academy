window.EulerAcademy.registerExam('math-09', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°9 Maths (20/20) -->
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
                امتحان توليفي شامل في المعادلات التفاضلية: الرتبة الأولى والثانية، الشروط البدئية المزدوجة، واختزال المعادلات بتغيير الدالة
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
            <b>توجيهات صارمة (2BAC PC — الرياضيات الصرفة):</b> جميع المعادلات مدروسة على $\\mathbb{R}$. يُشترط قبل تطبيق أية صيغة تصفية المعامل الرائد (توحيد المعادلة)، التمييز الدقيق بين إشارات المميز $\\Delta$، وتطبيق قاعدة الجداء عند اشتقاق العبارة $e^{px}(\\alpha\\cos qx + \\beta\\sin qx)$.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): المعادلة التفاضلية $2y' + 3y = 6$، الشرط المماسي، والانسحاب الخطي</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>نعتبر على $\\mathbb{R}$ المعادلة التفاضلية $(E_1):\\; 2y' + 3y = 6$.</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>ضع $(E_1)$ على الشكل القانوني $y' = ay + b$ ثم حدّد حلّها العام على $\\mathbb{R}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>حدّد الحل الخاص $f$ للمعادلة $(E_1)$ الذي يقبل منحناه $(\\mathcal{C}_f)$ مماساً معاملُ توجيهه يساوي $\\frac{3}{2}$ عند النقطة ذات الأفصول $x_0 = \\frac{2}{3}\\ln 2$، ثم تحقّق أن $f(0) = 0$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب $\\lim_{x \\to +\\infty} f(x)$ واستنتج مقارب $(\\mathcal{C}_f)$ والوضع النسبي معه، ثم اكتب معادلة المماس $(T_0)$ عند النقطة $O(0,0)$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>نضع $g(x) = f(x) + 1$. استخرج معادلة تفاضلية من الشكل $y' = ay + c$ تكون $g$ حلاً لها على $\\mathbb{R}$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: Order 1 curve f, asymptote y=2, and tangents at x=0 and x0=(2/3)ln 2 -->
                <div id="svgCardExamMath9Order1" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-cyan-300 mb-1.5 text-center">تبيان هندسي لـ $(\\mathcal{C}_f)$ والمماسين $(T_0)$ و $(T_{x_0})$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="First order ODE solution curve and asymptote">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <!-- Grid & Axes -->
                    <line x1="20" y1="152" x2="340" y2="152" stroke="#475569" stroke-width="1.2" />
                    <line x1="56" y1="16" x2="56" y2="178" stroke="#475569" stroke-width="1.2" />
                    <foreignObject x="344" y="143.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.6px;" data-svg-math="x"></div></foreignObject>
                    <foreignObject x="46" y="7.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.6px;" data-svg-math="y"></div></foreignObject>

                    <!-- Asymptote y = 2 -->
                    <line x1="24" y1="80" x2="332" y2="80" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="6,4" />
                    <foreignObject x="278" y="58.4" width="62.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fcd34d;font-size:10.08px;font-weight:700;" data-svg-math="y = 2"></div></foreignObject>

                    <!-- Other family member (lambda > 0) -->
                    <polyline fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"
                      points="63.8,32.1 72.7,38.2 81.5,43.4 90.3,48.1 99.1,52.1 107.9,55.6 116.8,58.7 125.6,61.4 134.4,63.7 143.2,65.8 152.0,67.6 160.9,69.2 169.7,70.5 178.5,71.7 187.3,72.8 196.1,73.7 205.0,74.5 213.8,75.2 222.6,75.8 231.4,76.3 240.2,76.8 249.1,77.2 257.9,77.5 266.7,77.9 275.5,78.1 284.3,78.4 293.2,78.6 302.0,78.7 310.8,78.9" />
                    <foreignObject x="108" y="29.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.12px;" data-svg-math="\\lambda \\gt 0"></div></foreignObject>

                    <!-- Particular curve f(x) = 2 - 2e^(-1.5x) -->
                    <polyline fill="none" stroke="#22d3ee" stroke-width="2.6"
                      points="36.4,177.2 45.2,164.9 54.0,154.2 62.9,144.8 71.7,136.6 80.5,129.5 89.3,123.2 98.1,117.8 107.0,113.0 115.8,108.8 124.6,105.2 133.4,102.0 142.2,99.2 151.1,96.8 159.9,94.7 168.7,92.8 177.5,91.2 186.3,89.8 195.2,88.6 204.0,87.5 212.8,86.5 221.6,85.7 230.4,85.0 239.3,84.4 248.1,83.8 256.9,83.3 265.7,82.9 274.5,82.5 283.4,82.2 292.2,81.9 301.0,81.7 309.8,81.5" />
                    <text x="228" y="102" fill="#67e8f9" font-size="10.5" font-family="monospace" font-weight="bold">(Cf)</text>

                    <!-- Tangents at (0,0) and (x0, 1) -->
                    <line x1="34.4" y1="175.8" x2="119.7" y2="81.8" stroke="#34d399" stroke-width="1.6" stroke-dasharray="4,3" />
                    <foreignObject x="58" y="84.8" width="78.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;" data-svg-math="T_{0} (m=3)"></div></foreignObject>

                    <line x1="47.4" y1="145.7" x2="174.8" y2="75.5" stroke="#c084fc" stroke-width="1.6" stroke-dasharray="4,3" />
                    <foreignObject x="178" y="59.8" width="104.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:9.12px;" data-svg-math="T(x_{0}): m=3/2"></div></foreignObject>

                    <circle cx="56" cy="152" r="4" fill="#f43f5e" stroke="#ffffff" stroke-width="1.2" />
                    <circle cx="101.3" cy="116" r="4" fill="#c084fc" stroke="#ffffff" stroke-width="1.2" />
                    <foreignObject x="63" y="153.8" width="65.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:9.12px;" data-svg-math="O(0,0)"></div></foreignObject>
                    <foreignObject x="110" y="119.8" width="71.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e9d5ff;font-size:9.12px;" data-svg-math="(x_{0}, 1)"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.00 نقط): معادلة من الرتبة الثانية، شرط حدّي في $\\frac{\\pi}{4}$، وحساب تكاملي مباشر</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نعتبر على $\\mathbb{R}$ المعادلة التفاضلية $(E_2):\\; 2y'' - 4y' + 10y = 0$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-2 leading-relaxed">
                <li>اكتب المعادلة المميزة المرفقة بـ $(E_2)$، واحسب مميزها ثم أعطِ الحل العام للمعادلة $(E_2)$ على $\\mathbb{R}$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                <li>حدّد الحل الخاص $u$ للمعادلة $(E_2)$ الذي يحقق الشرطين: $u(0) = 1$ و $u\\left(\\frac{\\pi}{4}\\right) = 2e^{\\frac{\\pi}{4}}$، ثم احسب $u'(x)$ وتحقق أن $u'(0) = 5$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>باستغلال أن $u$ حل للمعادلة $(E_2)$ (<b>دون استعمال المكاملة بالأجزاء</b>!)، عبّر عن $u(x)$ بدلالة $u'(x)$ و $u''(x)$، ثم استنتج دالة أصلية $U$ للدالة $u$ على $\\mathbb{R}$ واحسب التكامل $I = \\int_0^{\\frac{\\pi}{4}} u(x)\\,dx$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): مناقشة وسيطية للمميز $\\Delta(m)$ والانتقال من النظام اللادوري إلى المخمد</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>ليكن $m \\in \\mathbb{R}$. نعتبر على $\\mathbb{R}$ المعادلة التفاضلية الوسيطية $(F_m):\\; y'' + 4y' + m y = 0$.</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد المعادلة المميزة لـ $(F_m)$ وناقش حسب قيم الوسيط الحقيقي $m$ صيغة الحل العام على $\\mathbb{R}$ ($m \\lt 4$، $m = 4$، ثم $m \\gt 4$). <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>نأخذ $m = 4$: حدّد الحل الخاص $h_4$ الذي يحقق $h_4(0) = 1$ و $h_4'(0) = 0$، ثم ادرس تغيرات $h_4$ مبرزاً قيمتها القصوى ونقطة الانعطاف الوحيدة. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>نأخذ $m = 8$: حدّد الحل الخاص $h_8$ الذي يحقق $h_8(0) = 1$ و $h_8'(0) = 0$، بيّن باستعمال التأطير أن $\\lim_{x\\to+\\infty} h_8(x) = 0$، ثم حدّد أصغر قيمة موجبة تماماً لـ $x$ ينعدم عندها $h_8(x)$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: Comparison of m=3, m=4, m=8 with y(0)=1, y'(0)=0 -->
                <div id="svgCardExamMath9Regimes" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-emerald-300 mb-1.5 text-center">مقارنة الأنظمة الثلاثة لـ $(F_m)$ مع $y(0)=1,\\; y'(0)=0$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Comparison of Δ > 0, Δ = 0, and Δ < 0 ODE solutions">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="20" y1="148" x2="342" y2="148" stroke="#475569" stroke-width="1.2" />
                    <line x1="52" y1="18" x2="52" y2="176" stroke="#475569" stroke-width="1.2" />
                    <foreignObject x="344" y="139.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.6px;" data-svg-math="x"></div></foreignObject>
                    <foreignObject x="42" y="9.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.6px;" data-svg-math="y"></div></foreignObject>

                    <!-- m=3 (Delta = 4 > 0): h3 -->
                    <polyline fill="none" stroke="#22d3ee" stroke-width="2.3"
                      points="42.4,53.0 52.0,52.0 61.6,52.8 71.2,55.0 80.8,58.1 90.4,61.8 100.0,65.9 109.6,70.3 119.2,74.7 128.8,79.1 138.4,83.4 148.0,87.7 157.6,91.7 167.2,95.6 176.8,99.2 186.4,102.7 196.0,105.9 205.6,109.0 215.2,111.9 224.8,114.5 234.4,117.0 244.0,119.3 253.6,121.5 263.2,123.5 272.8,125.3 282.4,127.0 292.0,128.6 301.6,130.1 311.2,131.5 320.8,132.7" />
                    <foreignObject x="218" y="93.8" width="84.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="m=3 (\\Delta \\gt 0)"></div></foreignObject>

                    <!-- m=4 (Delta = 0): h4 -->
                    <polyline fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="6,3"
                      points="42.4,53.4 52.0,52.0 61.6,53.1 71.2,56.0 80.8,60.1 90.4,65.0 100.0,70.4 109.6,76.0 119.2,81.6 128.8,87.1 138.4,92.5 148.0,97.6 157.6,102.4 167.2,106.9 176.8,111.1 186.4,114.9 196.0,118.4 205.6,121.6 215.2,124.5 224.8,127.1 234.4,129.4 244.0,131.6 253.6,133.5 263.2,135.2 272.8,136.7 282.4,138.0 292.0,139.2 301.6,140.3 311.2,141.2 320.8,142.0" />
                    <foreignObject x="150" y="109.8" width="84.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fcd34d;font-size:9.12px;font-weight:700;" data-svg-math="m=4 (\\Delta =0)"></div></foreignObject>

                    <!-- m=8 (Delta = -16 < 0): h8 -->
                    <polyline fill="none" stroke="#c084fc" stroke-width="2.4"
                      points="42.4,54.7 52.0,52.0 61.6,54.2 71.2,59.9 80.8,67.9 90.4,77.2 100.0,87.0 109.6,96.8 119.2,106.2 128.8,114.8 138.4,122.5 148.0,129.2 157.6,134.9 167.2,139.6 176.8,143.4 186.4,146.3 196.0,148.5 205.6,150.1 215.2,151.2 224.8,151.8 234.4,152.1 244.0,152.1 253.6,152.0 263.2,151.7 272.8,151.3 282.4,150.9 292.0,150.5 301.6,150.1 311.2,149.7 320.8,149.3" />
                    <foreignObject x="234" y="155.8" width="84.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="m=8 (\\Delta \\lt 0)"></div></foreignObject>

                    <!-- Key points: (0,1), inflection (0.5, 2/e), and first positive root 3pi/8 -->
                    <line x1="28" y1="52" x2="88" y2="52" stroke="#34d399" stroke-width="1.3" stroke-dasharray="3,2" />
                    <circle cx="52" cy="52" r="4" fill="#f43f5e" stroke="#ffffff" stroke-width="1.2" />
                    <text x="64" y="45" fill="#fda4af" font-size="9.5" font-family="monospace">(0, 1)</text>
                    <circle cx="112" cy="77.4" r="3.2" fill="#f59e0b" stroke="#ffffff" stroke-width="1" />
                    <circle cx="193.4" cy="148" r="3.8" fill="#c084fc" stroke="#ffffff" stroke-width="1.1" />
                    <foreignObject x="176" y="151.8" width="84.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e9d5ff;font-size:9.12px;" data-svg-math="x_{1} = 3\\pi /8"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.50 pts - Synthese Reductible) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.50 نقط): اختزال المعادلات غير المتجانسة وتقنية تغيير الدالة المساعدة</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-3">
                <div>
                  <p class="font-bold text-cyan-300 mb-1">الجزء الأول (3.25 نقط): معادلة غير متجانسة بطرف تآلفي</p>
                  <p class="mb-1">نعتبر على $\\mathbb{R}$ المعادلة التفاضلية $(E):\\; y'' - 3y' + 2y = 2x - 1$.</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد الدالة التآلفية $\\varphi(x) = px + q$ بحيث تكون $\\varphi$ حلاً خاصاً للمعادلة $(E)$ على $\\mathbb{R}$. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                    <li>لتكن $y$ دالة قابلة للاشتقاق مرتين على $\\mathbb{R}$، ونضع $z = y - \\varphi$. بيّن بالتكافؤ المنطقي أن $y$ حل لـ $(E)$ إذا وفقط إذا كان $z$ حلاً للمعادلة المتجانسة $(E_0):\\; z'' - 3z' + 2z = 0$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>حل $(E_0)$ على $\\mathbb{R}$ واستنتج الحل العام لـ $(E)$، ثم حدّد الحل الخاص $f$ لـ $(E)$ الذي يحقق $f(0) = 1$ و $f'(0) = 0$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  </ol>
                </div>
                <div class="border-t border-slate-800/80 pt-3">
                  <p class="font-bold text-purple-300 mb-1">الجزء الثاني (2.25 نقط): اختزال الرتبة الثانية الخالية من $y$ عبر المشتقة</p>
                  <p class="mb-1">نعتبر على $\\mathbb{R}$ المعادلة التفاضلية $(K):\\; y'' + 2y' = 4$.</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>بوضع $u = y'$، استخرج المعادلة التفاضلية من الرتبة الأولى التي تحققها $u$ ثم حدّد تعبير $u(x)$ بدلالة ثابت حقيقي $\\lambda$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>استنتج الحل العام لـ $(K)$ على $\\mathbb{R}$، ثم حدّد الحل الخاص $g$ الذي يمر منحناه من الأصل $O(0,0)$ ويقبل فيه مماساً أفقياً. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('math9-master-solution', this);" aria-expanded="false" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="math9-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. توحيد المعادلة والحل العام لـ $(E_1)$ (1.25 ن):</b><br/>
                  $2y' + 3y = 6 \\iff y' = -\\frac{3}{2}y + 3$ (هنا $a = -\\frac{3}{2}$ و $b = 3$؛ وبالتالي $-\\frac{b}{a} = 2$).<br/>
                  الحل العام على $\\mathbb{R}$ هو عائلة الدوال: <b>$y(x) = \\lambda e^{-\\frac{3}{2}x} + 2$</b> حيث $\\lambda \\in \\mathbb{R}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. الحل الخاص $f$ عبر الشرط المماسي عند $x_0 = \\frac{2}{3}\\ln 2$ (1.25 ن):</b><br/>
                  بما أن $f(x) = \\lambda e^{-\\frac{3}{2}x} + 2$ فإن $f'(x) = -\\frac{3}{2}\\lambda e^{-\\frac{3}{2}x}$.<br/>
                  شرط ميل المماس: $f'\\left(\\frac{2}{3}\\ln 2\\right) = \\frac{3}{2} \\iff -\\frac{3}{2}\\lambda e^{-\\ln 2} = \\frac{3}{2} \\iff -\\frac{3}{4}\\lambda = \\frac{3}{2} \\iff$ <b>$\\lambda = -2$</b>.<br/>
                  ومنه <b>$f(x) = 2 - 2e^{-\\frac{3}{2}x}$</b>، ونتحقق مباشرة: $f(0) = 2 - 2e^0 = 0$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. النهاية والمقارب والمماس $(T_0)$ (1.00 ن):</b><br/>
                  بما أن $-\\frac{3}{2} \\lt 0$ فإن $\\lim_{x\\to+\\infty} e^{-\\frac{3}{2}x} = 0$؛ إذن <b>$\\lim_{x\\to+\\infty} f(x) = 2$</b>: يقبل $(\\mathcal{C}_f)$ مقارباً أفقياً معادلته $y = 2$ عند $+\\infty$، ويقع المنحنى تحته قطعا لأن $f(x) - 2 = -2e^{-\\frac{3}{2}x} \\lt 0$.<br/>
                  معادلة المماس عند $0$: $f'(0) = 3$ و $f(0) = 0 \\implies$ <b>$(T_0):\\; y = 3x$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>4. المعادلة التفاضلية للدالة $g(x) = f(x) + 1$ (1.00 ن):</b><br/>
                  لدينا $f = g - 1$ و $g' = f' = -\\frac{3}{2}f + 3 = -\\frac{3}{2}(g - 1) + 3 \\implies$ <b>$g' = -\\frac{3}{2}g + \\frac{9}{2}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الحل العام لـ $(E_2): 2y'' - 4y' + 10y = 0$ (2.00 ن):</b><br/>
                  نقسم على المعامل الرائد $2$: $(E_2) \\iff y'' - 2y' + 5y = 0$.<br/>
                  المعادلة المميزة: $r^2 - 2r + 5 = 0$، مميزها $\\Delta = (-2)^2 - 4(5) = -16 = (4i)^2 \\lt 0$.<br/>
                  الجذران المترافقان: $r = 1 \\pm 2i$ ($p = 1,\\; q = 2$).<br/>
                  الحل العام على $\\mathbb{R}$ هو: <b>$y(x) = e^x\\big(\\alpha\\cos(2x) + \\beta\\sin(2x)\\big)$</b> مع $(\\alpha, \\beta) \\in \\mathbb{R}^2$. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>2. تعيين الحل الخاص $u$ واشتقاقه (1.50 ن):</b><br/>
                  • $u(0) = 1 \\implies e^0(\\alpha\\cdot 1 + 0) = 1 \\implies$ <b>$\\alpha = 1$</b>.<br/>
                  • $u\\left(\\frac{\\pi}{4}\\right) = 2e^{\\frac{\\pi}{4}} \\implies e^{\\frac{\\pi}{4}}\\left(\\cos\\frac{\\pi}{2} + \\beta\\sin\\frac{\\pi}{2}\\right) = 2e^{\\frac{\\pi}{4}} \\implies$ <b>$\\beta = 2$</b>.<br/>
                  إذن <b>$u(x) = e^x\\big(\\cos(2x) + 2\\sin(2x)\\big)$</b>. وباشتقاق الجداء نجد:<br/>
                  $u'(x) = e^x(\\cos 2x + 2\\sin 2x) + e^x(-2\\sin 2x + 4\\cos 2x) =$ <b>$5e^x\\cos(2x)$</b>، ومنه $u'(0) = 5$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. الدالة الأصلية وحساب التكامل $I$ بدون مكاملة بالأجزاء (1.50 ن):</b><br/>
                  بما أن $u$ حل لـ $(E_2)$ فإن $2u'' - 4u' + 10u = 0 \\iff 5u = 2u' - u'' \\iff u = \\frac{2}{5}u' - \\frac{1}{5}u''$.<br/>
                  ومنه دالة أصلية مباشرة لـ $u$ هي: <b>$U(x) = \\frac{2}{5}u(x) - \\frac{1}{5}u'(x)$</b>.<br/>
                  نعوض على $[0, \\frac{\\pi}{4}]$:<br/>
                  $$I = U\\left(\\frac{\\pi}{4}\\right) - U(0) = \\left(\\frac{2}{5}\\cdot 2e^{\\frac{\\pi}{4}} - \\frac{1}{5}\\cdot 0\\right) - \\left(\\frac{2}{5}\\cdot 1 - \\frac{1}{5}\\cdot 5\\right) = \\mathbf{\\frac{4}{5}e^{\\frac{\\pi}{4}} + \\frac{3}{5}}$$ <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المناقشة الوسيطية للمعادلة المميزة $r^2 + 4r + m = 0$ (1.50 ن):</b><br/>
                  المميز $\\Delta(m) = 16 - 4m = 4(4 - m)$:<br/>
                  • إذا كان <b>$m \\lt 4$</b> ($\\Delta \\gt 0$): جذران حقيقيان $r_1 = -2 + \\sqrt{4-m}$ و $r_2 = -2 - \\sqrt{4-m}$، والحل العام $y(x) = \\alpha e^{r_1 x} + \\beta e^{r_2 x}$.<br/>
                  • إذا كان <b>$m = 4$</b> ($\\Delta = 0$): جذر مزدوج $r_0 = -2$، والحل العام $y(x) = (\\alpha x + \\beta)e^{-2x}$.<br/>
                  • إذا كان <b>$m \\gt 4$</b> ($\\Delta \\lt 0$): جذران عقديان $-2 \\pm i\\sqrt{m-4}$، والحل العام $y(x) = e^{-2x}\\big(\\alpha\\cos(x\\sqrt{m-4}) + \\beta\\sin(x\\sqrt{m-4})\\big)$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. دراسة $h_4$ عند $m = 4$ (1.50 ن):</b><br/>
                  لدينا $h_4(x) = (\\alpha x + \\beta)e^{-2x}$. $h_4(0) = \\beta = 1$.<br/>
                  $h_4'(x) = (\\alpha - 2\\alpha x - 2)e^{-2x} \\implies h_4'(0) = \\alpha - 2 = 0 \\implies \\alpha = 2$. إذن <b>$h_4(x) = (2x + 1)e^{-2x}$</b>.<br/>
                  نشتق: $h_4'(x) = -4x e^{-2x}$ (ينعدم عند $0$ ويتغير من $+$ إلى $-$: قيمة قصوى مطلقة $h_4(0) = 1$).<br/>
                  المشتقة الثانية: $h_4''(x) = (8x - 4)e^{-2x}$ تنعدم وتغيّر إشارتها عند $x = \\frac{1}{2} \\implies$ نقطة الانعطاف هي $I\\left(\\frac{1}{2},\\; \\frac{2}{e}\\right)$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. دراسة $h_8$ عند $m = 8$ (2.00 ن):</b><br/>
                  هنا $\\Delta = -16 \\implies r = -2 \\pm 2i$؛ إذن $h_8(x) = e^{-2x}(\\alpha\\cos 2x + \\beta\\sin 2x)$.<br/>
                  $h_8(0) = 1 \\implies \\alpha = 1$. وبما أن $h_8'(0) = -2\\alpha + 2\\beta = 0$ نجد $\\beta = 1$، ومنه <b>$h_8(x) = e^{-2x}(\\cos 2x + \\sin 2x)$</b>.<br/>
                  • النهاية: لكل $x \\in \\mathbb{R}$، $|\\cos 2x + \\sin 2x| \\le 2 \\implies |h_8(x)| \\le 2e^{-2x}$. وبما أن $\\lim_{x\\to+\\infty} 2e^{-2x} = 0$ فإن <b>$\\lim_{x\\to+\\infty} h_8(x) = 0$</b>.<br/>
                  • أول انعدام موجب: $h_8(x) = 0 \\iff \\cos 2x + \\sin 2x = 0 \\iff \\sqrt{2}\\cos\\left(2x - \\frac{\\pi}{4}\\right) = 0 \\iff 2x - \\frac{\\pi}{4} = \\frac{\\pi}{2} + k\\pi$. لأصغر $x \\gt 0$ ($k=0$): <b>$x_1 = \\frac{3\\pi}{8}$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>الجزء الأول (3.25 نقط):</b><br/>
                  <b>1. تعيين $\\varphi(x) = px + q$ (0.75 ن):</b> $\\varphi' = p,\\; \\varphi'' = 0$. التعويض في $(E)$ يعطي:<br/>
                  $0 - 3p + 2(px + q) = 2x - 1 \\iff 2px + (2q - 3p) = 2x - 1 \\implies 2p = 2$ و $2q - 3 = -1 \\implies p = 1,\\; q = 1$، أي <b>$\\varphi(x) = x + 1$</b>. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                  <b>2. التكافؤ المنطقي بـ $z = y - \\varphi$ (1.00 ن):</b> $y = z + \\varphi \\implies y' = z' + \\varphi'$ و $y'' = z'' + \\varphi''$. بالتعويض:<br/>
                  $y'' - 3y' + 2y = (z'' - 3z' + 2z) + (\\varphi'' - 3\\varphi' + 2\\varphi) = (z'' - 3z' + 2z) + (2x - 1)$.<br/>
                  إذن: $y \\text{ solution de } (E) \\iff z'' - 3z' + 2z = 0$ (أي $z$ حل لـ $(E_0)$). <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                  <b>3. حل $(E_0)$ و $(E)$ والحل الخاص $f$ (1.50 ن):</b> المعادلة المميزة $r^2 - 3r + 2 = 0$ حلّاها $r_1 = 1,\\; r_2 = 2$.<br/>
                  الحل العام لـ $(E)$: $y(x) = \\alpha e^x + \\beta e^{2x} + x + 1$.<br/>
                  الشروط البدئية: $f(0) = 1 \\implies \\alpha + \\beta + 1 = 1 \\implies \\alpha + \\beta = 0$؛ و $f'(0) = 0 \\implies \\alpha + 2\\beta + 1 = 0$.<br/>
                  بالطرح نجد <b>$\\beta = -1$</b> و <b>$\\alpha = 1$</b>؛ ومنه <b>$f(x) = e^x - e^{2x} + x + 1$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>الجزء الثاني (2.25 نقط):</b><br/>
                  <b>1. المعادلة المختزلة في $u = y'$ (1.00 ن):</b> $u' = y'' \\implies (K)$ تكافئ <b>$u' = -2u + 4$</b>، وحلها العام <b>$u(x) = \\lambda e^{-2x} + 2$</b> ($\\lambda \\in \\mathbb{R}$). <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                  <b>2. المكاملة والحل الخاص $g$ (1.25 ن):</b> بالمكاملة على $\\mathbb{R}$ نجد الحل العام لـ $(K)$: $y(x) = -\\frac{\\lambda}{2}e^{-2x} + 2x + C$ حيث $(\\lambda, C) \\in \\mathbb{R}^2$.<br/>
                  • مماس أفقي في $0$: $g'(0) = u(0) = \\lambda + 2 = 0 \\implies$ <b>$\\lambda = -2$</b>.<br/>
                  • يمر من $O(0,0)$: $g(0) = 1 + C = 0 \\implies$ <b>$C = -1$</b>. إذن <b>$g(x) = e^{-2x} + 2x - 1$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
