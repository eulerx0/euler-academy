window.EulerAcademy.registerExam('math-08', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°8 Maths (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°8 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°8 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في الأعداد العقدية (الجزء الثاني): الترميز الأسي وأويلر، المعادلات بمعاملات حقيقية، والتحويلات الاعتيادية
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
            <b>توجيهات صارمة (2BAC PC):</b> المستوى العقدي منسوب إلى معلم متعامد ممنظم مباشر $(O;\\vec{u},\\vec{v})$. يجب التحقق من إيجابية المعيار القطعية في كل كتابة أسية، وحصر الحلول في نطاق المقرر الرسمي ($a,b,c\\in\\mathbb{R}$ والتحويلات الثلاثة: الإزاحة، التحاكي، الدوران).
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): الشكل الأسي وزاوية المنتصف في $]\\pi, 2\\pi[$، إخطاط $\\sin^4 x$، والمجاميع</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-2 leading-relaxed">
                <li>ليكن $\\theta \\in ]\\pi, 2\\pi[$. اكتب على <b>الشكل الأسي الصارم</b> (معيار موجب قطعاً!) كلاً من العددين: $u = 1 + e^{i\\theta}$ و $v = \\frac{1 + e^{i\\theta}}{1 - e^{i\\theta}}$. (انتبه لإشارتي $\\cos\\frac{\\theta}{2}$ و $\\cot\\frac{\\theta}{2}$!). <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>باستعمال صيغتي أويلر، أخطط التعبير $g(x) = \\sin^4(x)$ لكل $x \\in \\mathbb{R}$، ثم استنتج الدالة الأصلية $G$ التي تنعدم في $0$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>ليكن $\\alpha \\in ]0, 2\\pi[$ و $n \\in \\mathbb{N}^*$. أحسب المجموع الحقيقي $C_n = \\sum_{k=0}^{n} \\cos(k\\alpha)$ بتوظيف المتتالية الهندسية $e^{ik\\alpha}$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.50 نقط): معادلة الدرجة الثالثة $P(z)=0$، المربع $ABEC$، والدرجة الرابعة في $\\mathbb{C}$</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نعتبر في $\\mathbb{C}$ الحدودية $P(z) = z^3 - 7z^2 + 19z - 13$، والنقط $A(1)$، $B(3 + 2i)$، $C(3 - 2i)$، و $E(5)$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>تحقّق أن $P(1) = 0$ وحدّد $a,b,c \\in \\mathbb{R}$ بحيث $P(z) = (z-1)(az^2+bz+c)$، ثم حل في $\\mathbb{C}$ المعادلة $P(z)=0$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                    <li>أحسب $\\frac{z_B - z_A}{z_C - z_A}$ واستنتج طبيعة المثلث $ABC$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>بيّن أن النقطة $E(5)$ تحقق $E = T_{\\overrightarrow{AC}}(B)$، ثم استنتج أن الرباعي $ABEC$ <b>مربع (Carré)</b>! <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>حل في $\\mathbb{C}$ المعادلة مضاعفة التربيع: $z^4 + 4z^2 + 16 = 0$ (بالكتابة الجبرية والأسية). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card: Square ABEC in isotropic complex plane -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamMath8Square" viewBox="0 0 420 205" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExM8S" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                      </marker>
                    </defs>
                    <rect width="420" height="205" rx="12" fill="#020617"/>

                    <line x1="28" y1="102" x2="274" y2="102" stroke="#475569" stroke-width="1.3" marker-end="url(#arrExM8S)"/>
                    <line x1="72" y1="190" x2="72" y2="16" stroke="#475569" stroke-width="1.3" marker-end="url(#arrExM8S)"/>
                    <text x="274" y="116" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">Re</text>
                    <text x="64" y="24" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">Im</text>

                    <!-- Isotropic scale 34px/unit from O(72, 102): A=(106,102), B=(174,34), E=(242,102), C=(174,170) -->
                    <polygon points="106,102 174,34 242,102 174,170" fill="rgba(251,191,36,0.10)" stroke="#fbbf24" stroke-width="2"/>
                    <line x1="174" y1="34" x2="174" y2="170" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3,3"/>

                    <circle cx="106" cy="102" r="3.8" fill="#fbbf24"/>
                    <foreignObject x="46" y="79.8" width="52.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="A(1)"></div></foreignObject>
                    <circle cx="174" cy="34" r="3.8" fill="#22d3ee"/>
                    <foreignObject x="134" y="11.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="B(3+2i)"></div></foreignObject>
                    <circle cx="242" cy="102" r="3.8" fill="#34d399"/>
                    <foreignObject x="248" y="79.8" width="52.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="E(5)"></div></foreignObject>
                    <circle cx="174" cy="170" r="3.8" fill="#f43f5e"/>
                    <foreignObject x="134" y="173.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="C(3-2i)"></div></foreignObject>

                    <rect x="288" y="42" width="120" height="122" rx="8" fill="#0f172a" stroke="#1e293b"/>
                    <text x="348" y="68" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Carre ABEC</text>
                    <foreignObject x="289.5" y="85.1" width="117.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;" data-svg-math="(B-A)/(C-A) = i"></div></foreignObject>
                    <foreignObject x="295.5" y="111.1" width="105.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;" data-svg-math="AB = AC = 2V2"></div></foreignObject>
                    <foreignObject x="298.5" y="137.1" width="99.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;" data-svg-math="AE = AB + AC"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): المعادلة الوسيطية $(E_\\theta)$ بمعاملات حقيقية والشكل الأسي للحلين</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                ليكن $\\theta \\in ]0, \\pi[$. نعتبر في المجموعة $\\mathbb{C}$ المعادلة ذات المجهول $z$:
                $$(E_\\theta): \\qquad z^2 - 2(1 - \\cos\\theta)z + 2(1 - \\cos\\theta) = 0$$
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>أحسب المميز $\\Delta$ واكتبه بدلالة $\\sin^2\\theta$، ثم حدّد الحلين المترافقين $z_1$ و $z_2$ للمعادلة $(E_\\theta)$ بحيث $\\text{Im}(z_1) \\gt 0$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>أكتب الحل $z_1 = 1 - e^{-i\\theta}$ على الشكل الأسي الصارم بدلالة $\\theta$، ثم استنتج الشكل الأسي لـ $z_2$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>حدّد قيمة الزاوية $\\theta \\in ]0, \\pi[$ التي من أجلها يكون المثلث $O M_1 M_2$ (حيث $M_1(z_1)$ و $M_2(z_2)$) <b>متساوي الأضلاع</b>! <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-purple-500/30 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.00 نقط): التعرف على تحويل، الدوران، التحاكي، والبرهان على قائم الزاوية</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-6 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نعتبر التحويل النقطي $R$ المعرّف في المستوى العقدي بـ: $z' = \\left(\\frac{1 + i\\sqrt{3}}{2}\\right)z + 2$، والنقطة $A(3 + i\\sqrt{3})$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد طبيعة التحويل $R$ وعناصره المميزة (برهن على أن المركز هو $\\Omega(1 + i\\sqrt{3})$). <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>أحسب لحق $B = R(A)$ واستنتج طبيعة المثلث $\\Omega A B$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>لتكن $C$ صورة $A$ بالتحاكي $h(\\Omega, 2)$. حدّد $z_C$ ثم احسب $\\frac{z_C - z_B}{z_\\Omega - z_B}$ واستنتج طبيعة المثلث $\\Omega B C$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>عيّن مركز وشعاع الدائرة $(\\mathcal{C}')$ صورة الدائرة $(\\mathcal{C})(A, \\;3)$ بالتحويل $h$. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card: Equilateral OmAB and Right Triangle OmBC at B -->
                <div class="lg:col-span-6 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamMath8Geom" viewBox="0 0 420 205" direction="ltr" style="direction: ltr;" class="w-full max-w-[390px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExM8G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                      </marker>
                    </defs>
                    <rect width="420" height="205" rx="12" fill="#020617"/>
                    <line x1="28" y1="164" x2="368" y2="164" stroke="#475569" stroke-width="1.3" marker-end="url(#arrExM8G)"/>
                    <line x1="88" y1="190" x2="88" y2="18" stroke="#475569" stroke-width="1.3" marker-end="url(#arrExM8G)"/>
                    <text x="368" y="178" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">Re</text>
                    <text x="80" y="26" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">Im</text>

                    <!-- Scale 30px/unit from O(88, 164): Om=(118, 112), A=(178, 112), B=(148, 60.1), C=(238, 112) -->
                    <polygon points="118,112 148,60.1 238,112" fill="rgba(168,85,247,0.10)" stroke="#a855f7" stroke-width="2"/>
                    <line x1="178" y1="112" x2="148" y2="60.1" stroke="#34d399" stroke-width="1.8" stroke-dasharray="3,2"/>
                    <path d="M 178 112 A 60 60 0 0 0 148 60.1" fill="none" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="3,2"/>

                    <circle cx="118" cy="112" r="4" fill="#f43f5e"/>
                    <foreignObject x="55" y="118.4" width="57.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="\\Omega"></div></foreignObject>
                    <circle cx="178" cy="112" r="3.8" fill="#cbd5e1"/>
                    <foreignObject x="138" y="118.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                    <circle cx="148" cy="60.1" r="4" fill="#22d3ee"/>
                    <foreignObject x="108" y="35.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="B=R(A)"></div></foreignObject>
                    <circle cx="238" cy="112" r="4" fill="#fbbf24"/>
                    <foreignObject x="246" y="94.4" width="63.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="C=h(A)"></div></foreignObject>

                    <text x="334" y="48" fill="#d8b4fe" font-size="8.8" font-weight="bold" font-family="monospace" text-anchor="middle">OmBC rectangle en B !</text>
                    <text x="334" y="66" fill="#6ee7b7" font-size="8.5" font-family="monospace" text-anchor="middle">OmAB equilateral</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Collapsible Master Solution & Marking Scheme -->
          <div class="border border-amber-500/30 rounded-2xl overflow-hidden bg-slate-950/90 mt-6">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('math8-master-solution', this);" class="w-full text-right p-4 sm:p-5 bg-gradient-to-r from-amber-500/20 via-slate-900 to-cyan-500/20 hover:from-amber-500/30 text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-between transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="math8-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الشكل الأسي لـ $u$ و$v$ مع $\\theta \\in ]\\pi, 2\\pi[$ (1.50 ن):</b><br/>
                  • $u = 1 + e^{i\\theta} = 2\\cos\\left(\\frac{\\theta}{2}\\right) e^{i\\frac{\\theta}{2}}$. ولأن $\\frac{\\theta}{2} \\in ]\\frac{\\pi}{2}, \\pi[$ فإن <b>$\\cos\\left(\\frac{\\theta}{2}\\right) \\lt 0$</b>! لذا:<br/>
                  $$u = -2\\cos\\left(\\frac{\\theta}{2}\\right)\\,e^{i\\left(\\frac{\\theta}{2} + \\pi\\right)}$$
                  • وللعدد $v = \\frac{1 + e^{i\\theta}}{1 - e^{i\\theta}} = \\frac{2\\cos(\\frac{\\theta}{2})e^{i\\theta/2}}{-2i\\sin(\\frac{\\theta}{2})e^{i\\theta/2}} = i\\cot\\left(\\frac{\\theta}{2}\\right)$. ولأن $\\cot\\left(\\frac{\\theta}{2}\\right) \\lt 0$ على $]\\frac{\\pi}{2}, \\pi[$:<br/>
                  $$v = \\left(-\\cot\\frac{\\theta}{2}\\right)(-i) = \\left(-\\cot\\frac{\\theta}{2}\\right)e^{-i\\frac{\\pi}{2}}$$ <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. إخطاط $g(x) = \\sin^4(x)$ والدالة الأصلية (1.50 ن):</b><br/>
                  $g(x) = \\left(\\frac{e^{ix}-e^{-ix}}{2i}\\right)^4 = \\frac{e^{4ix}-4e^{2ix}+6-4e^{-2ix}+e^{-4ix}}{16} = \\frac{2\\cos(4x) - 8\\cos(2x) + 6}{16} = \\frac{1}{8}\\Big(3 - 4\\cos(2x) + \\cos(4x)\\Big)$.<br/>
                  • الأصلية المنعدمة في $0$: <b>$G(x) = \\frac{3}{8}x - \\frac{1}{4}\\sin(2x) + \\frac{1}{32}\\sin(4x)$</b> (نلاحظ $G(0) = 0$). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. المجموع $C_n$ (1.50 ن):</b> لأن $\\alpha \\in ]0, 2\\pi[$ فإن $e^{i\\alpha} \\neq 1$:<br/>
                  $\\sum_{k=0}^n e^{ik\\alpha} = \\frac{1 - e^{i(n+1)\\alpha}}{1 - e^{i\\alpha}} = \\frac{\\sin\\left(\\frac{(n+1)\\alpha}{2}\\right)}{\\sin\\left(\\frac{\\alpha}{2}\\right)}\\,e^{i\\frac{n\\alpha}{2}} \\implies$ <b>$C_n = \\frac{\\sin\\left(\\frac{(n+1)\\alpha}{2}\\right)}{\\sin\\left(\\frac{\\alpha}{2}\\right)}\\cos\\left(\\frac{n\\alpha}{2}\\right)$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. تعميل وحل $P(z)=0$ (1.75 ن):</b> $P(1) = 1 - 7 + 19 - 13 = 0$. بالمطابقة: $P(z) = (z - 1)(z^2 - 6z + 13)$.<br/>
                  • $\\Delta = 36 - 52 = -16 = (4i)^2 \\lt 0 \\implies z_{1,2} = 3 \\pm 2i$؛ إذن $S = \\{1,\\; 3+2i,\\; 3-2i\\}$. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>2. طبيعة المثلث $ABC$ (1.25 ن):</b><br/>
                  $\\frac{z_B - z_A}{z_C - z_A} = \\frac{2 + 2i}{2 - 2i} = \\frac{1 + i}{1 - i} = i = e^{i\\frac{\\pi}{2}} \\implies$ $AB = AC = 2\\sqrt{2}$ و$(AC)\\perp(AB)$: المثلث $ABC$ <b>قائم ومتساوي الساقين في $A$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. المربع $ABEC$ (1.25 ن):</b> $E = T_{\\overrightarrow{AC}}(B) \\iff z_E = z_B + z_C - z_A = (3+2i) + (3-2i) - 1 = 5$ (مطابق!). وبما أن $ABEC$ متوازي أضلاع فيه $AB = AC$ وزاوية قائمة في $A$، فهو <b>مربع</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. معادلة $z^4 + 4z^2 + 16 = 0$ (1.25 ن):</b> بوضع $Z = z^2$: $Z^2 + 4Z + 16 = 0 \\implies \\Delta = -48 \\implies Z_{1,2} = -2 \\pm 2i\\sqrt{3} = 4\\,e^{\\pm i\\frac{2\\pi}{3}}$.<br/>
                  بكتابة $z^2 = 4 e^{\\pm i\\frac{2\\pi}{3}}$ نحصل على الحلول الأربعة:<br/>
                  $$S = \\left\\{2\\,e^{i\\frac{\\pi}{3}},\\; 2\\,e^{-i\\frac{2\\pi}{3}},\\; 2\\,e^{-i\\frac{\\pi}{3}},\\; 2\\,e^{i\\frac{2\\pi}{3}}\\right\\} = \\left\\{1 \\pm i\\sqrt{3},\\; -1 \\pm i\\sqrt{3}\\right\\}$$ <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المميز وحلّا $(E_\\theta)$ (1.75 ن):</b><br/>
                  $\\Delta = 4(1 - \\cos\\theta)^2 - 8(1 - \\cos\\theta) = 4(1 - \\cos\\theta)(-1 - \\cos\\theta) = -4(1 - \\cos^2\\theta) = -4\\sin^2\\theta$.<br/>
                  بما أن $\\theta \\in ]0, \\pi[$ فإن $\\sin\\theta \\gt 0 \\implies z_1 = (1 - \\cos\\theta) + i\\sin\\theta = 1 - e^{-i\\theta}$ و $z_2 = 1 - e^{i\\theta}$. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>2. الشكل الأسي لـ $z_1$ و $z_2$ (1.75 ن):</b><br/>
                  $z_1 = e^{-i\\frac{\\theta}{2}}\\left(e^{i\\frac{\\theta}{2}} - e^{-i\\frac{\\theta}{2}}\\right) = 2i\\sin\\left(\\frac{\\theta}{2}\\right)e^{-i\\frac{\\theta}{2}} =$ <b>$2\\sin\\left(\\frac{\\theta}{2}\\right) e^{i\\left(\\frac{\\pi - \\theta}{2}\\right)}$</b> (حيث $\\sin\\frac{\\theta}{2} \\gt 0$ لأن $\\frac{\\theta}{2} \\in ]0, \\frac{\\pi}{2}[$)؛ ومنه <b>$z_2 = \\overline{z_1} = 2\\sin\\left(\\frac{\\theta}{2}\\right) e^{-i\\left(\\frac{\\pi - \\theta}{2}\\right)}$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. شرط المثلث المتساوي الأضلاع $O M_1 M_2$ (1.50 ن):</b> لدينا دائماً $OM_1 = OM_2 = |z_1|$. ليكون متساوي الأضلاع يكفي أن يكون $(\\widehat{\\overrightarrow{OM_2}, \\overrightarrow{OM_1}}) \\equiv \\frac{\\pi}{3}\\;[2\\pi]$ (بما أن العمدة موجب أصغر من $\\pi$):<br/>
                  $\\arg\\left(\\frac{z_1}{z_2}\\right) = \\pi - \\theta = \\frac{\\pi}{3} \\implies$ <b>$\\theta = \\frac{2\\pi}{3}$</b> (تحقق: $|z_1| = \\sqrt{3}$ و $z_1 = \\sqrt{3}e^{i\\frac{\\pi}{6}}$). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. التعرف على التحويل $R$ (1.50 ن):</b> لدينا $a = \\frac{1 + i\\sqrt{3}}{2} = e^{i\\frac{\\pi}{3}}$ حيث $|a| = 1$ و$a \\neq 1$؛ إذن $R$ <b>دوران</b> زاويته $\\frac{\\pi}{3}$.<br/>
                  • المركز $\\Omega(\\omega)$: $\\omega = \\frac{2}{1 - (\\frac{1}{2} + i\\frac{\\sqrt{3}}{2})} = \\frac{4}{1 - i\\sqrt{3}} = \\frac{4(1 + i\\sqrt{3})}{4} = 1 + i\\sqrt{3}$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. لحق $B$ وطبيعة $\\Omega A B$ (1.25 ن):</b> $z_B = e^{i\\frac{\\pi}{3}}(3 + i\\sqrt{3}) + 2 = \\frac{(1+i\\sqrt{3})(3+i\\sqrt{3})}{2} + 2 = \\frac{4i\\sqrt{3}}{2} + 2 =$ <b>$2 + 2i\\sqrt{3}$</b>.<br/>
                  لأن $B = R(\\Omega, \\frac{\\pi}{3})(A)$، فإن $\\Omega B = \\Omega A$ وقياس الزاوية $\\frac{\\pi}{3} \\implies$ $\\Omega A B$ <b>مثلث متساوي الأضلاع</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. $z_C$ وطبيعة المثلث $\\Omega B C$ (1.50 ن):</b><br/>
                  • $z_C - z_\\Omega = 2(z_A - z_\\Omega) = 2(2) = 4 \\implies$ <b>$z_C = 5 + i\\sqrt{3}$</b>.<br/>
                  • $\\frac{z_C - z_B}{z_\\Omega - z_B} = \\frac{3 - i\\sqrt{3}}{-1 - i\\sqrt{3}} = \\frac{(3 - i\\sqrt{3})(-1 + i\\sqrt{3})}{1 + 3} = \\frac{4i\\sqrt{3}}{4} =$ <b>$i\\sqrt{3} \\in i\\mathbb{R}^*$</b>!<br/>
                  إذن $(B\\Omega) \\perp (BC)$؛ فالمثلث <b>$\\Omega B C$ قائم الزاوية في $B$</b>! <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. صورة الدائرة $(\\mathcal{C})(A,\\; 3)$ بـ $h(\\Omega, 2)$ (0.75 ن):</b> مركز الدائرة $(\\mathcal{C}')$ هو $C = h(A)$ ذو اللحق <b>$5 + i\\sqrt{3}$</b>، وشعاعها <b>$R' = |2| \\times 3 = 6$</b>. <span class="text-emerald-400 font-mono">(0.75 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
