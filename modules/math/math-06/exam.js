window.EulerAcademy.registerExam('math-06', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°6 (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°6 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°6 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي في الأعداد العقدية (الجزء 1): الجبر، الشكل المثلثي، مجموعات النقط، التداور، والزوايا الموجهة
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
            امتحان متدرج ومشحون بفخاخ الوطني لـ <b>2BAC PC</b>: التوظيف الذكي للمرافق والمعيار دون نشر ثقيل، استثناء نقط انعدام المقام في مجموعات النقط، دقة الإشارات في الشكل المثلثي، وإثبات طبيعة المثلثات وتداور أربع نقط عبر الألحاق والعمدة.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (5.00 نقط): المعادلات في $z$ و$\\bar{z}$، القوى، ومجموعة النقط $Z \\in i\\mathbb{R}$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-2 leading-relaxed">
                <li>حل في المجموعة $\\mathbb{C}$ المعادلة: $(E):\\quad 3z - 2i\\bar{z} = 5 - 10i$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>أوجد الشكل الجبري للعدد العقدي: $v = \\frac{(\\sqrt{3} - i)^4}{(1 + i)^6}$، باستعمال الشكل المثلثي أولاً! <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>لكل عدد عقدي $z = x + iy \\neq 2i$ ($(x,y)\\in\\mathbb{R}^2$)، نضع $Z = \\frac{z + 1 - i}{z - 2i}$.<br/>
                عيّن بدقة مجموعة النقط $M(z)$ بحيث يكون $Z$ تخيلياً صرفاً ($Z \\in i\\mathbb{R}$)، مبرزاً كل نقطة مستثناة. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
              </ol>

              <!-- SVG Card 1: Circle of diameter [AB] excluding B(2i) -->
              <div class="my-3 bg-slate-900/90 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardExamMath6Locus">
                <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span>⭕ الشكل الإرشادي للتمرين 1 (س 3): الدائرة المحيطة بالقطر $[AB]$ واستثناء $B(2i)$</span>
                  <span class="text-[11px] text-rose-400" dir="ltr">$Z \\in i\\mathbb{R} \\iff \\mathrm{Re}(Z)=0,\\; z \\neq 2i$</span>
                </div>
                <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 215" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExM6_1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                      </marker>
                    </defs>

                    <!-- Left Plane -->
                    <rect x="12" y="12" width="380" height="190" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                    <line x1="60" y1="155" x2="374" y2="155" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExM6_1)"/>
                    <line x1="290" y1="192" x2="290" y2="20" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExM6_1)"/>
                    <text x="372" y="170" fill="#94a3b8" font-size="10" font-weight="bold" font-family="monospace" text-anchor="end">Re</text>
                    <text x="304" y="28" fill="#cbd5e1" font-size="10" font-weight="bold" font-family="monospace">Im</text>
                    <foreignObject x="302" y="155.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.12px;font-weight:700;" data-svg-math="O"></div></foreignObject>

                    <!-- Circle centered W(264, 77), r = 36.8 -->
                    <circle cx="264" cy="77" r="36.8" fill="rgba(34,211,238,0.10)" stroke="#22d3ee" stroke-width="2.2"/>
                    <line x1="238" y1="103" x2="290" y2="51" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,3"/>
                    <circle cx="264" cy="77" r="3.5" fill="#fbbf24"/>
                    <foreignObject x="205" y="60.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="W"></div></foreignObject>

                    <!-- Included A(-1+i) at (238, 103) -->
                    <circle cx="238" cy="103" r="4.5" fill="#34d399"/>
                    <foreignObject x="151" y="101.8" width="71.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="A(-1+i)"></div></foreignObject>

                    <!-- Excluded hollow point B(2i) at (290, 51) -->
                    <circle cx="290" cy="51" r="5" fill="#050811" stroke="#f43f5e" stroke-width="2.2"/>
                    <foreignObject x="304" y="37.8" width="97.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="B(2i)\\;\\text{exclu}"></div></foreignObject>

                    <!-- Right Info Box -->
                    <rect x="408" y="12" width="260" height="190" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                    <text x="538" y="38" fill="#67e8f9" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">Equation du Cercle</text>
                    <line x1="422" y1="50" x2="654" y2="50" stroke="#334155" stroke-width="1"/>
                    <foreignObject x="436" y="69.8" width="204.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:9.12px;font-weight:700;" data-svg-math="(x+1/2)^{2} + (y-3/2)^{2} = 1/2"></div></foreignObject>
                    <foreignObject x="415" y="98.4" width="246.0" height="23" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.55px;font-weight:700;" data-svg-math="\\text{Centre } W(-1/2; 3/2),\\; R=\\sqrt{2}/2"></div></foreignObject>
                    <foreignObject x="424" y="135.8" width="228.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="A(-1+i)\\;\\text{inclus } (Z = 0 \\in i\\mathbb{R})"></div></foreignObject>
                    <foreignObject x="434" y="163.8" width="208.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="B(2i)\\;\\text{EXCLU } (\\text{D\\'{e}nom.} = 0\\,! )"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 2 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثاني (4.50 نقط): الشكل المثلثي، النسب المثلثية لـ $\\frac{5\\pi}{12}$، وقوى $P^6$</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نعتبر العددين العقديين $z_1 = \\sqrt{3} + i$ و $z_2 = 1 + i$، ونضع $P = z_1 \\cdot z_2$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>اكتب $z_1$ و $z_2$ على الشكل المثلثي، ثم استنتج الشكل المثلثي للجداء $P$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>اكتب $P$ على الشكل الجبري، ثم استنتج القيمتين المضبوطتين لكل من $\\cos\\left(\\frac{5\\pi}{12}\\right)$ و $\\sin\\left(\\frac{5\\pi}{12}\\right)$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>بيّن أن $P^6 \\in i\\mathbb{R}_+^*$ محدّداً قيمته بالضبط؛ ثم عيّن أصغر عدد صحيح طبيعي غير منعدم $n$ بحيث $P^n \\in \\mathbb{R}_-^*$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الثالث (5.00 نقط): طبيعة المثلث $ABC$، الاستقامية، تداور 4 نقط، والواسط بمغالطة المرافق</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                في المستوى العقدي المنسوب لمعلم متعامد ممنظم مباشر $(O; \\vec{u}, \\vec{v})$، نعتبر النقط $A(a = 5 + 2i)$ و $B(b = 1 + 4i)$ و $C(c = -1)$ و $D(d = 3 - 2i)$ و $F(f = -4 - i)$.
              </p>

              <!-- SVG Card 2: Circle diameter [AC] & Cocyclic Points A, B, C, D -->
              <div class="my-3 bg-slate-900/90 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardExamMath6Geo">
                <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span>🧭 الهندسة العقدية للتمرين 3: تداور $A, B, C, D$ حول $\\Omega(2+i)$ والمثلث القائم في $B$</span>
                  <span class="text-[11px] text-purple-300" dir="ltr">$\\Omega = \\text{Milieu}[AC] = 2+i \\;\\mid\\; R = \\sqrt{10}$</span>
                </div>
                <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 220" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                    <rect x="12" y="12" width="380" height="196" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>

                    <!-- Circle centered (226, 111) radius 72.7 -->
                    <circle cx="226" cy="111" r="72.7" fill="rgba(168,85,247,0.08)" stroke="#c084fc" stroke-width="2"/>
                    <line x1="295" y1="88" x2="157" y2="134" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/>
                    <polyline points="295,88 203,42 157,134" fill="none" stroke="#22d3ee" stroke-width="2.2"/>

                    <!-- Center Omega & Points A, B, C, D -->
                    <circle cx="226" cy="111" r="4" fill="#fbbf24"/>
                    <foreignObject x="234" y="107.8" width="65.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="W(2+i)"></div></foreignObject>

                    <circle cx="295" cy="88" r="4.5" fill="#34d399"/>
                    <foreignObject x="306" y="75.8" width="71.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="A(5+2i)"></div></foreignObject>

                    <circle cx="203" cy="42" r="4.5" fill="#22d3ee"/>
                    <foreignObject x="163" y="17.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="B(1+4i)"></div></foreignObject>

                    <circle cx="157" cy="134" r="4.5" fill="#34d399"/>
                    <foreignObject x="88" y="127.8" width="58.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="C(-1)"></div></foreignObject>

                    <circle cx="249" cy="180" r="4.5" fill="#c084fc"/>
                    <foreignObject x="262" y="173.8" width="71.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="D(3-2i)"></div></foreignObject>

                    <!-- Right Legend Box -->
                    <rect x="408" y="12" width="260" height="196" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                    <text x="538" y="38" fill="#d8b4fe" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">Synthese Geometrique</text>
                    <line x1="422" y1="50" x2="654" y2="50" stroke="#334155" stroke-width="1"/>
                    <foreignObject x="458.5" y="69.8" width="159.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="(c - b)/(a - b) = -i"></div></foreignObject>
                    <text x="538" y="114" fill="#6ee7b7" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">ABC Rec. Isocele en B</text>
                    <foreignObject x="448.5" y="135.8" width="179.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Cross}-ratio = 1/2 \\in \\mathbb{R} \\cdot"></div></foreignObject>
                    <foreignObject x="432.5" y="162.4" width="211.0" height="23" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.55px;font-weight:700;" data-svg-math="W = \\text{Milieu}[AC], R = \\sqrt{10}"></div></foreignObject>
                  </svg>
                </div>
              </div>

              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>احسب الخارج $\\frac{c - b}{a - b}$، ثم استنتج طبيعة المثلث $ABC$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>بيّن أن النقط $A$ و $C$ و $F$ مستقيمية، ثم برهن أن النقط الأربع $A, B, C, D$ <b>متداورة</b> محدّداً مركز وشعاع الدائرة المحيطة بها. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                <li>حدّد مجموعة النقط $M(z)$ التي تحقق المعادلة العقدية: $|\\bar{z} - 1 + 4i| = |z - 5 - 2i|$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4: Synthesis Problem (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-amber-500/30 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الرابع التوليفي (5.50 نقط): مثلث متساوي الأضلاع، المعين $ABCE$، والزوايا الموجهة</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                في المستوى العقدي نعتبر النقط الثلاث $A(a = 2)$ و $B(b = -1 + i\\sqrt{3})$ و $C(c = -1 - i\\sqrt{3})$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>اكتب $b$ و $c$ على الشكل المثلثي، ثم احسب $W = \\frac{c - a}{b - a}$ على الشكل المثلثي واستنتج طبيعة المثلث $ABC$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>ليكن $E(e)$ لحق النقطة التي تجعل الرباعي $ABCE$ متوازي أضلاع. حدّد $e$، ثم أثبت أن $ABCE$ <b>معيّن (Losange)</b> واحسب قياس الزاوية الموجهة $(\\widehat{\\overrightarrow{BA}, \\overrightarrow{BE}})$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                <li>عيّن مجموعة النقط $M(z)$ المحققة للعلاقتين: (أ) $\\arg\\left(\\frac{z + 1 - i\\sqrt{3}}{z - 2}\\right) \\equiv \\frac{\\pi}{2} \\; [\\pi]$، و (ب) $|z - 2| = 2\\sqrt{3}$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
              </ol>
            </div>
          </div>

          <!-- Interactive Master Correction Button -->
          <div class="pt-4">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('math6-master-solution', this)" aria-expanded="false"
                    class="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500/20 via-cyan-500/15 to-emerald-500/20 hover:from-amber-500/30 hover:to-emerald-500/30 border border-amber-500/40 text-amber-300 font-extrabold text-sm flex items-center justify-center gap-3 transition shadow-lg">
              <span>🔓 إظهار / إخفاء التصحيح النموذجي الكامل للفرض N°6 مع سلم التنقيط (20/20)</span>
              <span class="sol-chevron text-xs transition-transform">▼</span>
            </button>

            <div id="math6-master-solution" class="hidden mt-6 space-y-6 text-xs text-slate-200 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="bg-slate-950/90 p-5 rounded-2xl border border-cyan-500/30 space-y-2.5">
                <h4 class="font-extrabold text-cyan-400 text-sm border-b border-slate-800 pb-2">التمرين الأول (5.00 نقط):</h4>
                <p><b>1. حل المعادلة $3z - 2i\\bar{z} = 5 - 10i$ (1.50 ن):</b><br/>
                نضع $z = x + iy$ مع $(x,y)\\in\\mathbb{R}^2$:
                $$3(x + iy) - 2i(x - iy) = (3x - 2y) + i(3y - 2x) = 5 - 10i$$
                بالمطابقة: $\\begin{cases} 3x - 2y = 5 \\\\ -2x + 3y = -10 \\end{cases}$. بضرب الأولى في $3$ والثانية في $2$ والجمع: $5x = -5 \\implies x = -1$، ومنه $2y = -8 \\implies y = -4$. إذن <b>$S = \\{-1 - 4i\\}$</b>.</p>
                <p><b>2. حساب $v = \\frac{(\\sqrt{3} - i)^4}{(1 + i)^6}$ (1.50 ن):</b><br/>
                • $\\sqrt{3} - i = \\left[2,\\; -\\frac{\\pi}{6}\\right] \\implies (\\sqrt{3} - i)^4 = \\left[16,\\; -\\frac{2\\pi}{3}\\right]$.<br/>
                • $1 + i = \\left[\\sqrt{2},\\; \\frac{\\pi}{4}\\right] \\implies (1 + i)^6 = \\left[8,\\; \\frac{3\\pi}{2}\\right] = \\left[8,\\; -\\frac{\\pi}{2}\\right]$.<br/>
                • $v = \\left[\\frac{16}{8},\\; -\\frac{2\\pi}{3} + \\frac{\\pi}{2}\\right] = \\left[2,\\; -\\frac{\\pi}{6}\\right] = 2\\left(\\frac{\\sqrt{3}}{2} - \\frac{i}{2}\\right) = \\sqrt{3} - i$.</p>
                <p><b>3. مجموعة النقط بحيث $Z = \\frac{z + 1 - i}{z - 2i} \\in i\\mathbb{R}$ (2.00 ن):</b><br/>
                مع $(x,y) \\neq (0, 2)$: $Z = \\frac{[(x + 1) + i(y - 1)][x - i(y - 2)]}{x^2 + (y - 2)^2}$.<br/>
                $Z \\in i\\mathbb{R} \\iff \\text{Re}(Z) = 0$ و $z \\neq 2i \\iff x(x + 1) + (y - 1)(y - 2) = 0$ (مع $(x,y)\\neq(0,2)$):<br/>
                $$x^2 + x + y^2 - 3y + 2 = 0 \\iff \\left(x + \\frac{1}{2}\\right)^2 + \\left(y - \\frac{3}{2}\\right)^2 = \\frac{1}{4} + \\frac{9}{4} - 2 = \\frac{1}{2}$$
                إذن المجموعة هي <b>الدائرة التي مركزها $\\Omega\\left(-\\frac{1}{2},\\; \\frac{3}{2}\\right)$ وشعاعها $R = \\frac{\\sqrt{2}}{2}$ (أي قطرها $[AB]$ حيث $A(-1+i)$) محرومةً من النقطة $B(2i)$</b> (لأنها تعدم المقام!). بينما $A(-1+i)$ تنتمي لأن $Z = 0 \\in i\\mathbb{R}$.</p>
              </div>

              <!-- Solution Ex 2 -->
              <div class="bg-slate-950/90 p-5 rounded-2xl border border-emerald-500/30 space-y-2.5">
                <h4 class="font-extrabold text-emerald-400 text-sm border-b border-slate-800 pb-2">التمرين الثاني (4.50 نقط):</h4>
                <p><b>1. الأشكال المثلثية لـ $z_1, z_2, P$ (1.50 ن):</b><br/>
                $z_1 = \\left[2,\\; \\frac{\\pi}{6}\\right]$ و $z_2 = \\left[\\sqrt{2},\\; \\frac{\\pi}{4}\\right] \\implies P = z_1 z_2 = \\left[2\\sqrt{2},\\; \\frac{\\pi}{6} + \\frac{\\pi}{4}\\right] = \\left[2\\sqrt{2},\\; \\frac{5\\pi}{12}\\right]$.</p>
                <p><b>2. الشكل الجبري واستنتاج $\\cos\\frac{5\\pi}{12}$ و$\\sin\\frac{5\\pi}{12}$ (1.50 ن):</b><br/>
                $P = (\\sqrt{3} + i)(1 + i) = (\\sqrt{3} - 1) + i(\\sqrt{3} + 1)$. بالمطابقة مع $P = 2\\sqrt{2}(\\cos\\frac{5\\pi}{12} + i\\sin\\frac{5\\pi}{12})$:<br/>
                $$\\cos\\left(\\frac{5\\pi}{12}\\right) = \\frac{\\sqrt{3} - 1}{2\\sqrt{2}} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}, \\qquad \\sin\\left(\\frac{5\\pi}{12}\\right) = \\frac{\\sqrt{3} + 1}{2\\sqrt{2}} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$$
                </p>
                <p><b>3. حساب $P^6$ وشرط $P^n \\in \\mathbb{R}_-^*$ (1.50 ن):</b><br/>
                • $P^6 = \\left[(2\\sqrt{2})^6,\\; 6 \\cdot \\frac{5\\pi}{12}\\right] = \\left[512,\\; \\frac{5\\pi}{2}\\right] = \\left[512,\\; \\frac{\\pi}{2}\\right] = 512i \\in i\\mathbb{R}_+^*$.<br/>
                • $P^n \\in \\mathbb{R}_-^* \\iff \\frac{5n\\pi}{12} \\equiv \\pi \\; [2\\pi] \\iff 5n = 12(2k + 1)$. أصغر حل صحيح موجب لـ $5n = 12(2k+1)$ عند $2k+1 = 5 \\implies$ <b>$n = 12$</b>!</p>
              </div>

              <!-- Solution Ex 3 -->
              <div class="bg-slate-950/90 p-5 rounded-2xl border border-purple-500/30 space-y-2.5">
                <h4 class="font-extrabold text-purple-400 text-sm border-b border-slate-800 pb-2">التمرين الثالث (5.00 نقط):</h4>
                <p><b>1. طبيعة المثلث $ABC$ (1.50 ن):</b><br/>
                $\\frac{c - b}{a - b} = \\frac{-2 - 4i}{4 - 2i} = \\frac{-2(1 + 2i)}{2(2 - i)} = \\frac{-(1 + 2i)(2 + i)}{5} = \\frac{-(2 + i + 4i - 2)}{5} = -i = \\left[1,\\; -\\frac{\\pi}{2}\\right]$.<br/>
                إذن $BC = BA = \\sqrt{20} = 2\\sqrt{5}$ و$(BA)\\perp(BC)$؛ المثلث $ABC$ <b>قائم الزاوية ومتساوي الساقين في $B$</b>.</p>
                <p><b>2. الاستقامية والتداور والمركز $\\Omega$ (2.00 ن):</b><br/>
                • $\\frac{f - c}{a - c} = \\frac{-3 - i}{6 + 2i} = -\\frac{1}{2} \\in \\mathbb{R} \\implies A, C, F$ مستقيمية.<br/>
                • لدينا $A, B, C$ غير مستقيمية ($\\frac{c-b}{a-b} = -i \\notin \\mathbb{R}$). نحسب:<br/>
                $$\\frac{d - a}{d - b} \\times \\frac{c - b}{c - a} = \\frac{-2 - 4i}{2 - 6i} \\times \\frac{-2 - 4i}{-6 - 2i} = \\frac{-1 - 2i}{1 - 3i} \\times \\frac{1 + 2i}{3 + i} = \\frac{(-1-2i)(1+3i)}{10} \\times \\frac{(1+2i)(3-i)}{10} = \\frac{5 - 5i}{10} \\times \\frac{5 + 5i}{10} = \\frac{1}{2} \\in \\mathbb{R}^*$$
                إذن النقط الأربع <b>$A, B, C, D$ متداورة</b>. مركز الدائرة هو منتصف القطر $[AC]$: $z_\\Omega = \\frac{a + c}{2} = \\frac{5 + 2i - 1}{2} = 2 + i$، وشعاعها $R = \\Omega A = |(5+2i)-(2+i)| = |3 + i| = \\sqrt{10}$ (وتحقق أن $\\Omega D = |1 - 3i| = \\sqrt{10}$).</p>
                <p><b>3. مجموعة النقط $|\\bar{z} - 1 + 4i| = |z - 5 - 2i|$ (1.50 ن):</b><br/>
                نستعمل $|\\bar{W}| = |W|$ في الطرف الأيسر:<br/>
                $|\\bar{z} - 1 + 4i| = |\\overline{\\bar{z} - 1 + 4i}| = |z - 1 - 4i| = |z - (1 + 4i)| = |z - b| = MB$.<br/>
                ومنه المعادلة تكافئ $MB = MA$: المجموعة هي <b>واسط القطعة $[AB]$</b>.</p>
              </div>

              <!-- Solution Ex 4 -->
              <div class="bg-slate-950/90 p-5 rounded-2xl border border-amber-500/30 space-y-2.5">
                <h4 class="font-extrabold text-amber-400 text-sm border-b border-slate-800 pb-2">التمرين الرابع (5.50 نقط):</h4>
                <p><b>1. الشكل المثلثي لـ $b, c$ وطبيعة المثلث $ABC$ (1.75 ن):</b><br/>
                • $|b| = \\sqrt{1 + 3} = 2 \\implies b = \\left[2,\\; \\frac{2\\pi}{3}\\right]$، و $c = \\bar{b} = \\left[2,\\; -\\frac{2\\pi}{3}\\right]$.<br/>
                • $W = \\frac{c - a}{b - a} = \\frac{-3 - i\\sqrt{3}}{-3 + i\\sqrt{3}} = \\frac{(-3 - i\\sqrt{3})^2}{9 + 3} = \\frac{6 + 6i\\sqrt{3}}{12} = \\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = \\left[1,\\; \\frac{\\pi}{3}\\right]$.<br/>
                بما أن $|W| = 1$ و $\\arg(W) \\equiv \\frac{\\pi}{3} \\; [2\\pi]$ فإن $ABC$ <b>مثلث متساوي الأضلاع</b>.</p>
                <p><b>2. المعين $ABCE$ وقياس الزاوية $(\\widehat{\\overrightarrow{BA}, \\overrightarrow{BE}})$ (2.00 ن):</b><br/>
                • $\\overrightarrow{AB} = \\overrightarrow{EC} \\iff b - a = c - e \\iff e = a + c - b = 2 + (-1 - i\\sqrt{3}) - (-1 + i\\sqrt{3}) = 2 - 2i\\sqrt{3}$.<br/>
                • وبما أن $ABCE$ متوازي أضلاع فيه ضلعان متتابعان متقايسان ($AB = BC = 2\\sqrt{3}$)، فإن <b>$ABCE$ معيّن (Losange)</b>!<br/>
                • نحسب $\\frac{e - b}{a - b} = \\frac{3 - 3i\\sqrt{3}}{3 - i\\sqrt{3}} = \\frac{3(1 - i\\sqrt{3})(3 + i\\sqrt{3})}{12} = \\frac{6 - 2i\\sqrt{3}}{4} = \\frac{\\sqrt{3}}{2}(\\sqrt{3} - i)$: إذن عمدته هو عمدة $\\sqrt{3} - i$ أي <b>$(\\widehat{\\overrightarrow{BA}, \\overrightarrow{BE}}) \\equiv -\\frac{\\pi}{6} \\; [2\\pi]$</b> (منصف زاوية المعين $\\frac{\\pi}{3}$!).</p>
                <p><b>3. مجموعتا النقط (1.75 ن):</b><br/>
                • أ) $\\arg\\left(\\frac{z - b}{z - a}\\right) \\equiv \\frac{\\pi}{2} \\; [\\pi] \\iff (\\widehat{\\overrightarrow{AM}, \\overrightarrow{BM}}) \\equiv \\frac{\\pi}{2} \\; [\\pi]$؛ إذن المجموعة هي <b>الدائرة التي قطرها $[AB]$ محرومةً من النقطتين $A$ و $B$</b>.<br/>
                • ب) $|z - 2| = 2\\sqrt{3} \\iff AM = 2\\sqrt{3}$: هي <b>الدائرة التي مركزها $A(2)$ وشعاعها $2\\sqrt{3}$</b> (وهي الدائرة المارة من $B$ و $C$!).</p>
              </div>
            </div>
          </div>
        </div>

`);
