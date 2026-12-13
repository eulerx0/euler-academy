window.EulerAcademy.registerExam('math-11', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°11 Maths (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°11 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°11 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في الهندسة الفضائية: الجداء السلمي والمستوى، الفلكة والتمثيل البارامتري والمماس، الجداء المتجهي ومساحة المثلث، ومسافة نقطة عن مستقيم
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
            <b>توجيهات صارمة (2BAC PC — الإطار المرجعي للهندسة الفضائية):</b> يُنسَب الفضاء إلى معلم متعامد ممنظم مباشر $(O, \\vec{i}, \\vec{j}, \\vec{k})$. يُحظر حذف القيمة المطلقة من صيغة $d(\\Omega,(P))$، ويُقتصر في دراسة الأوضاع النسبية للفلكة والمستوى أو المستقيم على أمثلة عددية، مع التحقق السلمي دوماً بعد حساب الجداء المتجهي!
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): الجداء السلمي، التوازي والتعامد بين مستويات، والمسقط العمودي $H$</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نعتبر النقط $A(0, 1, 2)$ و $B(2, 0, 1)$ و $\\Omega(2, 3, -1)$ والمستويات $(P): x + 2y - 2z - 4 = 0$ و $(Q): 2x + 4y - 4z + 7 = 0$ و $(R): 2x + y + 2z - 1 = 0$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>حدّد المعادلة الديكارتية للمجموعة $(E_1)$ للنقط $M(x,y,z)$ التي تحقق $\\overrightarrow{AB}\\cdot\\overrightarrow{AM} = 3$ ثم استنتج طبيعتها. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>ادرس الوضع النسبي للمستوى $(P)$ مع كل من المستوى $(Q)$ والمستوى $(R)$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>احسب مسافة النقطة $\\Omega$ عن المستوى $(P)$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>أوجد تمثيلاً بارامترياً للمستقيم $(D)$ المار من $\\Omega$ والعمودي على $(P)$، ثم استنتج إحداثيات المسقط العمودي $H$ لـ $\\Omega$ على $(P)$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثاني (5.00 نقط): الفلكة $(S)$، تمثيلها البارامتري، تقاطعها مع مستوى $(d \\lt R)$، والمستوى المماس</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نعتبر الفلكة $(S)$ ذات المعادلة الديكارتية $x^2 + y^2 + z^2 - 6x + 4y + 2z - 11 = 0$ والمستوى $(P_1): 2x - 2y + z + 3 = 0$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد مركز الفلكة $\\Omega$ وشعاعها $R$، ثم اكتب تمثيلاً بارامترياً لـ $(S)$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>احسب $d(\\Omega, (P_1))$ واستنتج أن $(P_1)$ يقطع $(S)$ وفق دائرة $(\\mathcal{C})$ يُطلب تعيين شعاعها $r$ وإحداثيات مركزها $K$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                    <li>تحقق أن $E(3, 1, 3) \\in (S)$، ثم أوجد المعادلة الديكارتية للمستوى $(T)$ المماس للفلكة $(S)$ في $E$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: Sphere cutting plane circle + tangent plane -->
                <div id="svgCardExamMath11SphereCross" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-emerald-300 mb-1.5 text-center">مقطع الفلكة $(S)$ بالمستوى $(P_1)$ ($d=4, R=5 \\implies r=3$) والمماس $(T)$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Sphere intersected by plane giving circle radius 3 and tangent plane T at E">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <circle cx="176" cy="94" r="66" fill="rgba(16,185,129,0.10)" stroke="#38bdf8" stroke-width="1.8" />
                    <!-- Cutting plane P1 -->
                    <polygon points="72,64 114,44 278,44 236,64" fill="rgba(52,211,153,0.12)" stroke="#10b981" stroke-width="1.2" />
                    <text x="278" y="57" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace">(P1)</text>
                    <ellipse cx="176" cy="54" rx="44" ry="10" fill="rgba(34,211,238,0.20)" stroke="#34d399" stroke-width="2" />

                    <!-- Right triangle Omega - K - M -->
                    <circle cx="176" cy="94" r="3.4" fill="#f43f5e" stroke="#ffffff" stroke-width="1" />
                    <foreignObject x="148" y="88.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="\\Omega"></div></foreignObject>
                    <circle cx="176" cy="54" r="3" fill="#fbbf24" />
                    <foreignObject x="163" y="40.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="K"></div></foreignObject>
                    <line x1="176" y1="94" x2="176" y2="54" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="3,2" />
                    <line x1="176" y1="54" x2="220" y2="54" stroke="#34d399" stroke-width="1.8" />
                    <line x1="176" y1="94" x2="220" y2="54" stroke="#f43f5e" stroke-width="1.6" />
                    <polyline points="176,62 184,62 184,54" fill="none" stroke="#fde68a" stroke-width="1" />
                    <foreignObject x="167" y="66.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="d"></div></foreignObject>
                    <foreignObject x="197" y="39.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.68px;font-weight:700;" data-svg-math="r"></div></foreignObject>
                    <foreignObject x="205" y="71.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:7.68px;font-weight:700;" data-svg-math="R=5"></div></foreignObject>

                    <!-- Tangent plane at E -->
                    <circle cx="176" cy="160" r="3.4" fill="#c084fc" stroke="#ffffff" stroke-width="1" />
                    <line x1="176" y1="94" x2="176" y2="160" stroke="#c084fc" stroke-width="1.3" stroke-dasharray="3,2" />
                    <line x1="88" y1="160" x2="264" y2="160" stroke="#c084fc" stroke-width="2" />
                    <foreignObject x="268" y="152.1" width="72.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e9d5ff;font-size:8.16px;font-weight:700;" data-svg-math="(T) \\text{en} E"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 3 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثالث (5.50 نقط): الجداء المتجهي $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$، معادلة $(ABC)$، المساحة، والارتفاع في رباعي أوجه</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نعتبر النقط $A(1, 1, 0)$ و $B(3, 0, 2)$ و $C(2, 3, -1)$ و $S(0, 4, 2)$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>احسب إحداثيات $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ واستنتج أن $A$ و $B$ و $C$ غير مستقيمية. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>أثبت أن معادلة $(ABC)$ هي $3x - 4y - 5z + 1 = 0$ ثم احسب مساحة المثلث $ABC$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>احسب مسافة $S$ عن $(ABC)$ واستنتج حجم رباعي الأوجه $SABC$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب مسافة النقطة $C$ عن المستقيم $(AB)$ باستعمال الجداء المتجهي. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: Tetrahedron SABC with normal n = AB ^ AC & altitude h -->
                <div id="svgCardExamMath11Pyramid" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-amber-300 mb-1.5 text-center">رباعي الأوجه $SABC$، القاعدة $ABC$، والارتفاع $h=d(S,(ABC))$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Tetrahedron SABC with normal vector and altitude from apex S">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <!-- Triangle ABC base -->
                    <polygon points="84,154 276,154 234,116" fill="rgba(245,158,11,0.16)" stroke="#fbbf24" stroke-width="1.6" />
                    <!-- Hidden edge AC dashed -->
                    <line x1="84" y1="154" x2="234" y2="116" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4,3" />
                    <!-- Edges to apex S(188, 34) -->
                    <line x1="188" y1="34" x2="84" y2="154" stroke="#38bdf8" stroke-width="1.6" />
                    <line x1="188" y1="34" x2="276" y2="154" stroke="#38bdf8" stroke-width="1.6" />
                    <line x1="188" y1="34" x2="234" y2="116" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="3,2" />

                    <!-- Altitude S - H_S -->
                    <line x1="188" y1="34" x2="188" y2="140" stroke="#34d399" stroke-width="1.8" stroke-dasharray="4,3" />
                    <circle cx="188" cy="140" r="3" fill="#34d399" />
                    <polyline points="188,131 197,131 197,140" fill="none" stroke="#6ee7b7" stroke-width="1.1" />
                    <foreignObject x="194" y="81.1" width="95.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="h=d(S,(ABC))"></div></foreignObject>

                    <!-- Normal vector rising from A -->
                    <line x1="84" y1="154" x2="84" y2="72" stroke="#c084fc" stroke-width="1.8" />
                    <polygon points="84,65 80,74 88,74" fill="#c084fc" />
                    <foreignObject x="37" y="49.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e9d5ff;font-size:7.87px;font-weight:700;" data-svg-math="AB^AC"></div></foreignObject>

                    <!-- Vertices -->
                    <circle cx="188" cy="34" r="3.8" fill="#f43f5e" stroke="#ffffff" stroke-width="1" />
                    <foreignObject x="148" y="13.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="S(0,4,2)"></div></foreignObject>
                    <circle cx="84" cy="154" r="3.2" fill="#fbbf24" />
                    <foreignObject x="72" y="156.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                    <circle cx="276" cy="154" r="3.2" fill="#fbbf24" />
                    <foreignObject x="282" y="156.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="B"></div></foreignObject>
                    <circle cx="234" cy="116" r="3.2" fill="#fbbf24" />
                    <foreignObject x="242" y="103.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="C"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الرابع (5.00 نقط): المسألة التوليفية — الفلكة بالقطر $[EF]$ والمستقيم المماس $(\\Delta)$ في مثال عددي</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نعتبر الفلكة $(S')$ التي أحد أقطارها $[EF]$ حيث $E(3, 1, 2)$ و $F(-1, 3, -2)$، والمستوى $(P_2): x + 2y - 2z + 7 = 0$، والمستقيم $(\\Delta)$ المار من $K(4, 5, 0)$ والموجه بالمتجهة $\\vec{u}(2, 1, -2)$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>حدّد مركز $\\Omega'$ وشعاع $R'$ للفلكة $(S')$ ومعادلتها الديكارتية باستعمال $\\overrightarrow{ME}\\cdot\\overrightarrow{MF}=0$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>أثبت أن تقاطع $(S')$ والمستوى $(P_2)$ هو المجموعة الفارغة $\\emptyset$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>احسب $d(\\Omega', (\\Delta))$ باستعمال $\\overrightarrow{K\\Omega'}\\wedge\\vec{u}$ لاستنتاج أن $(\\Delta)$ <b>مماس</b> لـ $(S')$، ثم أوجد إحداثيات نقطة التماس $L$ بتعويض تمثيل $(\\Delta)$ في معادلة $(S')$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>أوجد معادلة المستوى المماس $(T_L)$ للفلكة $(S')$ في $L$، وتحقّق أن المستقيم $(\\Delta)$ محتوىً بالكامل في $(T_L)$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
              </ol>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('math11-master-solution', this);" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="math11-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المجموعة $(E_1)$ (1.00 ن):</b> $\\overrightarrow{AB}(2, -1, -1)$ و $\\overrightarrow{AM}(x, y-1, z-2)$. ومنه:<br/>
                  $2x - (y-1) - (z-2) = 3 \\iff$ <b>$(E_1): 2x - y - z = 0$</b>، وهي <b>مستوى</b> منظميته $\\overrightarrow{AB}$ ويمر من أصل المعلم $O$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. الوضع النسبي لـ $(P)$ مع $(Q)$ و $(R)$ (1.00 ن):</b><br/>
                  • $\\vec{n}_P(1, 2, -2)$ و $\\vec{n}_Q(2, 4, -4) = 2\\vec{n}_P$ (مستقيميتان) وبما أن المعادلتين غير متكافئتين ($-8 \\neq 7$) فإن <b>$(P)\\parallel(Q)$ قطعاً</b>.<br/>
                  • $\\vec{n}_R(2, 1, 2) \\implies \\vec{n}_P\\cdot\\vec{n}_R = 1(2)+2(1)+(-2)(2) = 0 \\implies$ <b>$(P)\\perp(R)$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>3. المسافة $d(\\Omega, (P))$ (1.00 ن):</b><br/>
                  $\\|\\vec{n}_P\\| = \\sqrt{1+4+4} = 3 \\implies d(\\Omega, (P)) = \\frac{|2 + 2(3) - 2(-1) - 4|}{3} = \\frac{6}{3} =$ <b>$2$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>4. المستقيم $(D)$ والمسقط العمودي $H$ (1.50 ن):</b><br/>
                  • $(D)$ يمر من $\\Omega(2, 3, -1)$ وموجه بـ $\\vec{n}_P(1, 2, -2)$: $\\begin{cases} x = 2+t \\\\ y = 3+2t \\\\ z = -1-2t \\end{cases}\\;(t\\in\\mathbb{R})$.<br/>
                  • بالتعويض في $(P)$: $(2+t)+2(3+2t)-2(-1-2t)-4 = 0 \\iff 9t + 6 = 0 \\iff t = -\\frac{2}{3}$.<br/>
                  • نعوض $t$ فنجد: <b>$H\\left(\\frac{4}{3}, \\frac{5}{3}, \\frac{1}{3}\\right)$</b>! <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. مركز الفلكة وشعاعها والتمثيل البارامتري (1.50 ن):</b><br/>
                  • بإتمام المربع: $(x-3)^2 + (y+2)^2 + (z+1)^2 = 9 + 4 + 1 + 11 = 25 = 5^2 \\implies$ <b>$\\Omega(3, -2, -1)$</b> و <b>$R = 5$</b>.<br/>
                  • تمثيل بارامتري لـ $(S)$: $\\begin{cases} x = 3 + 5\\sin\\varphi\\cos\\theta \\\\ y = -2 + 5\\sin\\varphi\\sin\\theta \\\\ z = -1 + 5\\cos\\varphi \\end{cases}\\;(\\varphi, \\theta \\in \\mathbb{R})$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. تقاطع $(P_1)$ و $(S)$ والشعاع $r$ والمركز $K$ (2.00 ن):</b><br/>
                  • $\\vec{n}_1(2, -2, 1) \\implies \\|\\vec{n}_1\\| = 3$؛ $d(\\Omega, (P_1)) = \\frac{|2(3)-2(-2)+(-1)+3|}{3} = \\frac{12}{3} = \\mathbf{4} \\lt R = 5$.<br/>
                  • إذن التقاطع <b>دائرة $(\\mathcal{C})$</b> شعاعها: <b>$r = \\sqrt{R^2 - d^2} = \\sqrt{5^2 - 4^2} = 3$</b>.<br/>
                  • مركزها $K$ تقاطع $(P_1)$ والمستقيم $(\\Omega, \\vec{n}_1)$: $x=3+2t, y=-2-2t, z=-1+t \\implies 9t+12=0 \\implies t=-\\frac{4}{3}$، ومنه: <b>$K\\left(\\frac{1}{3}, \\frac{2}{3}, -\\frac{7}{3}\\right)$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>3. المستوى المماس $(T)$ في $E(3, 1, 3)$ (1.50 ن):</b><br/>
                  • $(3-3)^2+(1+2)^2+(3+1)^2 = 0 + 9 + 16 = 25 \\implies E \\in (S)$.<br/>
                  • $\\overrightarrow{\\Omega E}(0, 3, 4)$ منظمية على $(T)$ في $E$: $0(x-3)+3(y-1)+4(z-3)=0 \\iff$ <b>$(T): 3y + 4z - 15 = 0$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثالث (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. حساب $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ (1.50 ن):</b><br/>
                  $\\overrightarrow{AB}(2, -1, 2)$ و $\\overrightarrow{AC}(1, 2, -1)$:<br/>
                  $\\overrightarrow{AB}\\wedge\\overrightarrow{AC} = \\begin{vmatrix} -1 & 2 \\\\ 2 & -1 \\end{vmatrix}\\vec{i} - \\begin{vmatrix} 2 & 1 \\\\ 2 & -1 \\end{vmatrix}\\vec{j} + \\begin{vmatrix} 2 & 1 \\\\ -1 & 2 \\end{vmatrix}\\vec{k} = (-3)\\vec{i} - (-4)\\vec{j} + (5)\\vec{k} =$ <b>$(-3, 4, 5) \\neq \\vec{0}$</b>، إذن $A, B, C$ <b>غير مستقيمية</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. معادلة $(ABC)$ والمساحة (1.50 ن):</b><br/>
                  • $\\vec{n} = -(\\overrightarrow{AB}\\wedge\\overrightarrow{AC}) = (3, -4, -5)$ منظمية على $(ABC)$ المار من $A(1, 1, 0)$:<br/>
                  $3(x-1) - 4(y-1) - 5z = 0 \\iff$ <b>$(ABC): 3x - 4y - 5z + 1 = 0$</b>.<br/>
                  • المساحة: <b>$\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\| = \\frac{1}{2}\\sqrt{9+16+25} = \\frac{\\sqrt{50}}{2} = \\frac{5\\sqrt{2}}{2}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. الارتفاع والحجم $V_{SABC}$ (1.25 ن):</b><br/>
                  $d(S, (ABC)) = \\frac{|3(0)-4(4)-5(2)+1|}{5\\sqrt{2}} = \\frac{25}{5\\sqrt{2}} = \\mathbf{\\frac{5\\sqrt{2}}{2}}$؛ ومنه الحجم $V_{SABC} = \\frac{1}{3}\\times\\frac{5\\sqrt{2}}{2}\\times\\frac{5}{\\sqrt{2}} =$ <b>$\\frac{25}{6}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. مسافة $C$ عن $(AB)$ (1.25 ن):</b><br/>
                  $\\|\\overrightarrow{AB}\\| = \\sqrt{4+1+4} = 3 \\implies d(C, (AB)) = \\frac{\\|\\overrightarrow{AC}\\wedge\\overrightarrow{AB}\\|}{\\|\\overrightarrow{AB}\\|} = \\mathbf{\\frac{5\\sqrt{2}}{3}}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الفلكة $(S')$ عبر القطر $[EF]$ (1.25 ن):</b><br/>
                  $\\overrightarrow{ME}(3-x, 1-y, 2-z)\\cdot\\overrightarrow{MF}(-1-x, 3-y, -2-z) = 0 \\iff x^2+y^2+z^2 - 2x - 4y - 4 = 0 \\iff$ <b>$(x-1)^2 + (y-2)^2 + z^2 = 9$</b>؛ مركزها <b>$\\Omega'(1, 2, 0)$</b> وشعاعها <b>$R' = 3$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. التقاطع $(S')\\cap(P_2)$ (1.00 ن):</b><br/>
                  $d(\\Omega', (P_2)) = \\frac{|1 + 2(2) - 2(0) + 7|}{\\sqrt{1+4+4}} = \\frac{12}{3} = 4 \\gt R' = 3 \\implies$ <b>$(S')\\cap(P_2) = \\emptyset$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>3. تماس $(\\Delta)$ مع $(S')$ وتعيين $L$ (1.75 ن):</b><br/>
                  • $\\overrightarrow{K\\Omega'}(-3, -3, 0)$ و $\\vec{u}(2, 1, -2)$ ($\\|\\vec{u}\\|=3$): $\\overrightarrow{K\\Omega'}\\wedge\\vec{u} = (6, -6, 3) \\implies \\|\\overrightarrow{K\\Omega'}\\wedge\\vec{u}\\| = \\sqrt{36+36+9} = 9$.<br/>
                  ومنه $d(\\Omega', (\\Delta)) = \\frac{9}{3} =$ <b>$3 = R'$</b> $\\implies$ المستقيم $(\\Delta)$ <b>مماس</b> لـ $(S')$.<br/>
                  • تمثيل $(\\Delta)$: $x=4+2t, y=5+t, z=-2t$ نعوضه في $(S')$: $(3+2t)^2+(3+t)^2+(-2t)^2 = 9 \\iff 9t^2+18t+9 = 0 \\iff 9(t+1)^2 = 0 \\implies t = -1$.<br/>
                  إذن نقطة التماس الوحيدة هي <b>$L(2, 4, 2)$</b>! <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>4. المستوى المماس $(T_L)$ واحتواء $(\\Delta)$ (1.00 ن):</b><br/>
                  • $\\overrightarrow{\\Omega' L}(1, 2, 2)$ منظمية على $(T_L)$: $1(x-2)+2(y-4)+2(z-2)=0 \\iff$ <b>$(T_L): x + 2y + 2z - 14 = 0$</b>.<br/>
                  • نتحقق أن $\\vec{u}\\cdot\\overrightarrow{\\Omega' L} = 2(1)+1(2)-2(2) = 0$ وأن $L \\in (T_L)\\cap(\\Delta)$ (وحتى $K(4,5,0): 4+10+0-14=0 \\in (T_L)$)، إذن <b>$(\\Delta) \\subset (T_L)$</b>! <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
