window.EulerAcademy.registerExam('phys-12', `

        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/30 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold mb-2">
                <span>🏆</span>
                <span>الفرض المحروس الشامل N°12 — معيار د. الرياح والوطني (20 / 20 نقطة)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">تطبيقات: الحركات المستوية (القذيفة، الأقمار الاصطناعية وكيبلر، وحركة دقيقة في $\\vec{B}$)</h3>
              <p class="text-xs text-slate-400 mt-1">المدة المقترحة: ساعتان — يُمنع استعمال أي صيغة جاهزة قبل إثباتها في التحرير، مع التحقق التام من الوحدات في النظام العالمي $\\mathrm{SI}$.</p>
            </div>
            <div class="px-4 py-2.5 rounded-2xl bg-slate-950/90 border border-slate-800 text-center">
              <div class="text-[11px] text-slate-400">سلم التنقيط الرسمي</div>
              <div class="text-xl font-extrabold font-mono text-amber-400">20.00 نقطة</div>
            </div>
          </div>

          <div class="space-y-6">
            <!-- Exercice 1 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (5.00 نقط): حركة قذيفة في مجال الثقالة المنتظم واجتياز حاجز شاقولي</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    عند $t = 0$، نطلق كرة من أصل المعلم الأرضي المتعامد الممنظم $(O, \\vec{i}, \\vec{j})$ ($Oy$ موجه نحو الأعلى والأرض عند $y = 0$) بسرعة بدئية $v_0 = 25.0\\text{ m}\\cdot\\text{s}^{-1}$ تصنع زاوية $\\alpha$ مع المحور الأفقي بحيث $\\cos\\alpha = 0.80$ و $\\sin\\alpha = 0.60$. نهمل مقاومة الهواء ودافعة أرخميدس ونأخذ $g = 10\\text{ m}\\cdot\\text{s}^{-2}$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>بتطبيق القانون الثاني لنيوتن، أوجد المعادلتين الزمنيتين $x(t)$ و $y(t)$ ثم استنتج معادلة المسار $y(x)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>حدّد إحداثيتي قمة المسار $S$ وسرعة الكرة $v_S$ عند الذروة، ثم احسب المدى الأفقي $x_P$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>ينتصب حاجز شاقولي ارتفاعه $h = 5.50\\text{ m}$ عند الأفصول $x_C = 50.0\\text{ m}$. تحقق حسابياً هل تجتاز الكرة الحاجز؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب لحظة مرور الكرة في المستوي الشاقولي للحاجز $t_C$ ومنظم متجهة سرعتها $\\|\\vec{v}_C\\|$ عندئذ. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: Parabola from O through S(30, 11.25) over barrier xC=50, h=5.50 to P=60 -->
                <div id="svgCardExamPhys12Proj" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-cyan-300 mb-1.5 text-center">المسار الشلجمي $y(x)$ فوق الحاجز ($x_C = 50\\text{ m}$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Projectile trajectory parabola reaching apex S(30, 11.25) passing barrier at x=50 m height 5.5 m and landing at x=60 m">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="34" y1="158" x2="340" y2="158" stroke="#64748b" stroke-width="1.3" />
                    <line x1="48" y1="22" x2="48" y2="168" stroke="#64748b" stroke-width="1.3" />

                    <path d="M 48 158 Q 178 -54 308 158" fill="none" stroke="#34d399" stroke-width="2.4" stroke-linecap="round" />
                    <line x1="178" y1="52" x2="178" y2="158" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />
                    <line x1="48" y1="52" x2="178" y2="52" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />

                    <!-- Barrier at xC=265 height top y=106 -->
                    <line x1="265" y1="106" x2="265" y2="158" stroke="#fb7185" stroke-width="3" />
                    <circle cx="265" cy="99" r="3.2" fill="#22d3ee" />
                    <circle cx="178" cy="52" r="3.4" fill="#fbbf24" />
                    <circle cx="308" cy="158" r="3" fill="#34d399" />

                    <!-- Launch v0 vector -->
                    <line x1="48" y1="158" x2="84" y2="100" stroke="#22d3ee" stroke-width="2" />
                    <text x="86" y="96" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="start">v0</text>
                    <foreignObject x="138" y="31.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="S"></div></foreignObject>
                    <text x="43" y="55" fill="#fde68a" font-size="8" font-family="monospace" text-anchor="end">yS</text>
                    <text x="43" y="162" fill="#cbd5e1" font-size="8" font-family="monospace" text-anchor="end">0</text>
                    <text x="178" y="174" fill="#fde68a" font-size="8" font-family="monospace" text-anchor="middle">30m</text>
                    <text x="265" y="174" fill="#fda4af" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">50m</text>
                    <text x="308" y="174" fill="#6ee7b7" font-size="8" font-family="monospace" text-anchor="middle">60m</text>
                    <foreignObject x="199" y="125.8" width="58.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:7.49px;" data-svg-math="h=5.5m"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الثاني (5.00 نقط): الأقمار الاصطناعية، القانون الثالث لكيبلر، وشرط القمر الجيوساكن</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>
                  ندرس في المرجع المركزي الأرضي حركة قمر اصطناعي للرصد الجوي $(S_1)$ كتلته $m_1 = 1200\\text{ kg}$، يدور وفق مدار دائري على ارتفاع $h_1 = 3.58 \\times 10^4\\text{ km}$ عن سطح الأرض. نعطي: شعاع الأرض $R_T = 6.40 \\times 10^3\\text{ km}$، شدة الثقالة على السطح $g_0 = 9.80\\text{ m}\\cdot\\text{s}^{-2}$، وثابتة التجاذب الكوني $G = 6.67 \\times 10^{-11}\\text{ SI}$.
                </p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>بتطبيق القانون الثاني لنيوتن في أساس فريني، أثبت أن حركة $(S_1)$ دائرية منتظمة ثم أثبت تعبير سرعته المدارية بدلالة $R_T, h_1, g_0$: $v_1 = R_T\\sqrt{\\frac{g_0}{R_T + h_1}}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>استنتج كتلة الأرض $M_T$ من $g_0, R_T, G$، ثم أثبت القانون الثالث لكيبلر $\\frac{T^2}{r^3} = \\frac{4\\pi^2}{g_0\\,R_T^2}$ (حيث $r = R_T + h$). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>احسب قيمتي السرعة $v_1$ والدور المداري $T_1$ للقمر $(S_1)$، وما الشروط الثلاثة ليكون ساكناً بالنسبة للأرض (Géostationnaire)؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>يدور قمر ثانٍ $(S_2)$ في مدار دائري على ارتفاع $h_2 = 850\\text{ km}$. احسب دوره المداري $T_2$ بالدقائق باستعمال قانون كيبلر الثالث. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                </ol>
              </div>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثالث (5.00 نقط): فرز نظيري الليثيوم $^6\\text{Li}^+$ و $^7\\text{Li}^+$ في مجال مغناطيسي منتظم $\\vec{B}$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    يدخل أيونا الليثيوم $^6\\text{Li}^+$ (كتلته $m_1 = 6.00\\,u$) و $^7\\text{Li}^+$ (كتلته $m_2 = 7.00\\,u$)، اللذان لهما نفس الشحنة $q = +e = 1.60 \\times 10^{-19}\\text{ C}$، من فتحة $O$ بنفس السرعة الأفقية نحو اليمين $v_0 = 2.50 \\times 10^5\\text{ m}\\cdot\\text{s}^{-1}$ داخل غرفة يسودها مجال مغناطيسي منتظم $\\vec{B}$ شدته $B = 0.200\\text{ T}$ ومتجه <b>نحو الداخل</b> ($\\otimes$). نعطي $1\\,u = 1.66 \\times 10^{-27}\\text{ kg}$ ونهمل وزن الأيونين.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد منحى قوة لورنتز $\\vec{F}$ عند نقطة الدخول $O$ باستعمال قاعدة اليد اليمنى (هل ينحرف الأيونان للأعلى أم للأسفل؟). <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>أثبت في أساس فريني أن حركة $^6\\text{Li}^+$ مستوية دائرية منتظمة ثم استنتج تعبير شعاع مسارها $R_1$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب الشعاعين $R_1$ و $R_2$ بالسنتيمتر، ثم استنتج المسافة $\\Delta d = M_1 M_2$ بين نقطتي ارتطام الأيونين باللوح الكاشف بعد نصف دورة. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>احسب المدة الزمنية $\\Delta t_1$ التي يستغرقها الأيون $^6\\text{Li}^+$ داخل الغرفة، وهل تتعلق بسرعة الدخول $v_0$؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: Mass spectrometer semicircular paths for 6Li+ and 7Li+ bending upward -->
                <div id="svgCardExamPhys12Lorentz" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-amber-300 mb-1.5 text-center">مطياف الكتلة ($\\vec{B}\\otimes = 0.200\\text{ T}$): فصلا $^6\\text{Li}^+$ و $^7\\text{Li}^+$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Mass spectrometer semicircular trajectories of 6Li+ and 7Li+ ions curving upward to M1 and M2 detector spots">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="72" y1="20" x2="72" y2="174" stroke="#94a3b8" stroke-width="2.2" />
                    <circle cx="72" cy="152" r="3" fill="#22d3ee" />
                    <line x1="22" y1="152" x2="68" y2="152" stroke="#22d3ee" stroke-width="2" />

                    <!-- Semicircle 1: R1=40 from (72,152) up to (72,72) -->
                    <path d="M 72 152 A 40 40 0 0 0 72 72" fill="none" stroke="#34d399" stroke-width="2.2" />
                    <circle cx="72" cy="72" r="3.4" fill="#34d399" />

                    <!-- Semicircle 2: R2=56 from (72,152) up to (72,40) -->
                    <path d="M 72 152 A 56 56 0 0 0 72 40" fill="none" stroke="#fbbf24" stroke-width="2.2" />
                    <circle cx="72" cy="40" r="3.4" fill="#fbbf24" />

                    <!-- Delta d bracket -->
                    <line x1="72" y1="40" x2="172" y2="40" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />
                    <line x1="72" y1="72" x2="172" y2="72" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />
                    <line x1="166" y1="40" x2="166" y2="72" stroke="#fda4af" stroke-width="1.4" />

                    <text x="44" y="143" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">v0</text>
                    <foreignObject x="14" y="154.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.87px;" data-svg-math="O"></div></foreignObject>
                    <text x="63" y="75" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">M1</text>
                    <text x="63" y="43" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">M2</text>
                    <foreignObject x="174" y="48.1" width="66.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="\\Delta d"></div></foreignObject>

                    <foreignObject x="200" y="78.4" width="124.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#f59e0b;font-size:8.83px;font-weight:700;" data-svg-math="(x) B = 0.200 T"></div></foreignObject>
                    <foreignObject x="179" y="103.8" width="166.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="F = q(v ^ B) \\text{vers le haut}"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.00 pts - Synthese) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">المسألة التوليفية الرابعة (5.00 نقط): الانحراف المغناطيسي لحزمة إلكترونات ومقارنته بتأثير الثقالة</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>يدخل إلكترون ($m_e = 9.11 \\times 10^{-31}\\text{ kg}$, $|q| = e = 1.60 \\times 10^{-19}\\text{ C}$) أفقياً بسرعة $v_0 = 2.00 \\times 10^7\\text{ m}\\cdot\\text{s}^{-1}$ إلى حيز عرضه $\\ell = 2.0\\text{ cm}$ يسوده مجال مغناطيسي منتظم $\\vec{B}$ عمودي على $\\vec{v}_0$ شدته $B = 1.00\\text{ mT}$، ثم يصل إلى شاشة تبعد بمسافة $L = 30.0\\text{ cm}$ عن منتصف الحيز المغناطيسي (أي مسافة إجمالية $D_{\\text{tot}} = 31.0\\text{ cm}$ من نقطة الدخول إلى الشاشة).</p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>احسب شعاع الانحناء $R$ للإلكترون داخل الحيز المغناطيسي، وتحقق من شرط تقريب الزوايا الصغيرة ($\\ell \\ll R$). <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>أثبت تعبير الانحراف المغناطيسي $D_m \\approx \\frac{\\ell \\cdot L}{R}$ ثم احسب قيمته على الشاشة بالسنتيمتر. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>لو انقطع المجال المغناطيسي ($B = 0$) وخضع الإلكترون لوزنه فقط ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$)، احسب سقوطه الشاقولي $\\Delta y_e = \\frac{1}{2}g t_e^2$ خلال قطع المسافة الأفقية $D_{\\text{tot}} = 31.0\\text{ cm}$، وقارن النتيجة مع كرة قُذفت أفقياً بسرعة $v'_0 = 10.0\\text{ m}\\cdot\\text{s}^{-1}$ على نفس المسافة. ماذا تستنتج؟ <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                </ol>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('phys12-master-solution', this);" aria-expanded="false" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys12-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلات الزمنية ومعادلة المسار (1.25 ن):</b> في المعلم الغاليلي: $\\vec{P} = m\\vec{a}_G \\implies a_x = 0$ و $a_y = -g = -10\\text{ m/s}^2$.<br/>
                  $v_{0x} = 25(0.80) = 20.0\\text{ m/s}$ و $v_{0y} = 25(0.60) = 15.0\\text{ m/s}$، و $x_0 = y_0 = 0$:<br/>
                  <b>$x(t) = 20.0\\,t$</b>؛ <b>$y(t) = -5.0\\,t^2 + 15.0\\,t$</b>. بإقصاء $t = \\frac{x}{20}$: <b>$y(x) = -\\frac{1}{80}\\,x^2 + 0.75\\,x$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. قمة المسار $S$ والمدى $x_P$ (1.25 ن):</b> عند القمة: $v_y(t_S) = 0 \\implies -10\\,t_S + 15 = 0 \\implies t_S = 1.50\\text{ s}$.<br/>
                  <b>$x_S = 20(1.50) = 30.0\\text{ m}$</b>، <b>$y_S = -5(1.50)^2 + 15(1.50) = 11.25\\text{ m}$</b>، و <b>$v_S = v_{0x} = 20.0\\text{ m/s}$</b>.<br/>
                  المدى ($y_P = 0$): <b>$x_P = 2\\,x_S = 60.0\\text{ m}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. اجتياز الحاجز (1.25 ن):</b> عند $x_C = 50.0\\text{ m}$: $y(50.0) = -\\frac{2500}{80} + 0.75(50) = -31.25 + 37.50 =$ <b>$6.25\\text{ m}$</b>.<br/>
                  بما أن $6.25\\text{ m} \\gt h = 5.50\\text{ m}$ فإن الكرة <b>تجتاز الحاجز</b>! <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. اللحظة ومنظم السرعة فوق الحاجز (1.25 ن):</b> <b>$t_C = \\frac{50.0}{20.0} = 2.50\\text{ s}$</b>.<br/>
                  عندئذ $v_x = 20.0\\text{ m/s}$ و $v_y = -10(2.50) + 15.0 = -10.0\\text{ m/s}$، إذن: <b>$\\|\\vec{v}_C\\| = \\sqrt{20.0^2 + (-10.0)^2} = \\sqrt{500} = 10\\sqrt{5} \\approx 22.4\\text{ m}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-purple-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الدائرية المنتظمة و $v_1$ (1.25 ن):</b> $\\vec{F}_{T/S_1} = G\\frac{M_T m_1}{r_1^2}\\vec{n} = m_1\\vec{a}_G$. في أساس فريني: $a_T = 0 \\implies v_1 = \\text{Cte}$ (حركة <b>منتظمة</b>)، و $a_N = \\frac{v_1^2}{r_1} = \\frac{G M_T}{r_1^2} \\implies r_1 = \\text{Cte}$ (حركة <b>دائرية</b>). وبما أن $GM_T = g_0 R_T^2$، فإن <b>$v_1 = R_T\\sqrt{\\frac{g_0}{R_T + h_1}}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. كتلة الأرض وقانون كيبلر 3 (1.25 ن):</b> $M_T = \\frac{g_0 R_T^2}{G} = \\frac{9.80 \\times (6.40 \\times 10^6)^2}{6.67 \\times 10^{-11}} \\approx$ <b>$6.02 \\times 10^{24}\\text{ kg}$</b>.<br/>
                  من $v = \\frac{2\\pi r}{T} = R_T\\sqrt{\\frac{g_0}{r}}$ وبالتربيع نحصل على: <b>$\\frac{T^2}{r^3} = \\frac{4\\pi^2}{g_0\\,R_T^2}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. $(v_1, T_1)$ وشروط الجيوساكن (1.25 ن):</b> $r_1 = 6.40\\times 10^6 + 3.58\\times 10^7 = 4.22\\times 10^7\\text{ m}$:<br/>
                  • <b>$v_1 \\approx 3.08 \\times 10^3\\text{ m/s}$</b> ($3.08\\text{ km/s}$)، و <b>$T_1 = \\frac{2\\pi r_1}{v_1} \\approx 8.60 \\times 10^4\\text{ s} \\approx 23.9\\text{ h} \\approx 24\\text{ h}$</b>.<br/>
                  شروط الجيوساكن: يدور في مستوى خط الاستواء، في نفس منحى دوران الأرض، ودوره المداري يساوي $T_T \\approx 24\\text{ h}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. الدور $T_2$ بكيبلر (1.25 ن):</b> $r_2 = 6400 + 850 = 7250\\text{ km} = 7.25 \\times 10^6\\text{ m}$:<br/>
                  <b>$T_2 = T_1\\left(\\frac{r_2}{r_1}\\right)^{3/2} = 8.60\\times 10^4\\left(\\frac{7.25\\times 10^6}{4.22\\times 10^7}\\right)^{3/2} \\approx 6124\\text{ s} \\approx 102\\text{ min}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. منحى الانحراف عند $O$ (1.00 ن):</b> $q = +e \\gt 0$، $q\\vec{v}_0$ موجه نحو اليمين و$\\vec{B}$ نحو الداخل ($\\otimes$). بقاعدة اليد اليمنى للثلاثي $(q\\vec{v}_0, \\vec{B}, \\vec{F})$ تكون $\\vec{F}$ موجهة <b>نحو الأعلى</b>! إذن ينحرف الأيونان نحو الأعلى. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. الحركة الدائرية المنتظمة و $R_1$ (1.25 ن):</b> $m_1\\vec{a}_G = q(\\vec{v}\\wedge\\vec{B})$. بما أن $\\vec{B} \\perp \\vec{v}_0$ فالحركة مستوية؛ وفي فريني $a_T=0 \\implies v = v_0$ (منتظمة)، و$a_N = \\frac{v_0^2}{R_1} = \\frac{e\\,v_0\\,B}{m_1} \\implies$ <b>$R_1 = \\frac{m_1\\,v_0}{e\\,B}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. الشعاعان والمسافة $\\Delta d$ (1.50 ن):</b> $m_1 = 6\\times 1.66\\times 10^{-27} = 9.96\\times 10^{-27}\\text{ kg}$:<br/>
                  • <b>$R_1 = \\frac{9.96\\times 10^{-27} \\times 2.50\\times 10^5}{1.60\\times 10^{-19} \\times 0.200} \\approx 7.78 \\times 10^{-2}\\text{ m} = 7.78\\text{ cm}$</b>.<br/>
                  • <b>$R_2 = \\frac{7}{6}R_1 \\approx 9.08\\text{ cm}$</b>.<br/>
                  • يصطدم الأيونان عند القطر $d = 2R$: <b>$\\Delta d = 2(R_2 - R_1) = 2(9.078 - 7.781) \\approx 2.59\\text{ cm}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. مدة العبور $\\Delta t_1$ (1.25 ن):</b> يقطع نصف دائرة: <b>$\\Delta t_1 = \\frac{T_1}{2} = \\frac{\\pi m_1}{e\\,B} = \\frac{\\pi \\times 9.96\\times 10^{-27}}{1.60\\times 10^{-19}\\times 0.200} \\approx 9.78 \\times 10^{-7}\\text{ s} = 0.978\\;\\mu\\text{s}$</b>، وهي <b>لا تتعلق بسرعة الدخول $v_0$</b>! <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-emerald-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الشعاع $R$ وتقريب الزوايا الصغيرة (1.50 ن):</b> $B = 1.00 \\times 10^{-3}\\text{ T}$:<br/>
                  <b>$R = \\frac{m_e\\,v_0}{e\\,B} = \\frac{9.11\\times 10^{-31}\\times 2.00\\times 10^7}{1.60\\times 10^{-19}\\times 1.00\\times 10^{-3}} \\approx 0.114\\text{ m} = 11.4\\text{ cm}$</b>.<br/>
                  بما أن $\\ell = 2.0\\text{ cm} \\ll R = 11.4\\text{ cm}$ ($\\alpha \\approx \\frac{\\ell}{R} \\approx 0.175\\text{ rad}$)، فتقريب الزوايا الصغيرة صالح. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. إثبات وحساب $D_m$ (1.50 ن):</b> في تقريب الزوايا الصغيرة: $\\sin\\alpha \\approx \\frac{\\ell}{R}$ و $\\tan\\alpha \\approx \\frac{D_m}{L} \\implies$ <b>$D_m \\approx \\frac{\\ell \\cdot L}{R} = \\frac{0.020 \\times 0.30}{0.1139} \\approx 5.27 \\times 10^{-2}\\text{ m} = 5.27\\text{ cm}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. مقارنة بالسقوط الحر في الثقالة ($B=0$) (2.00 ن):</b><br/>
                  • للإلكترون ($D_{\\text{tot}} = 0.31\\text{ m}$): $t_e = \\frac{0.31}{2.00\\times 10^7} = 1.55\\times 10^{-8}\\text{ s} \\implies$ <b>$\\Delta y_e = 5\\,(1.55\\times 10^{-8})^2 \\approx 1.20 \\times 10^{-15}\\text{ m}$</b> (ضئيل جداً مقارنة بـ $D_m = 5.27\\text{ cm}$ مما يبرر تماماً إهمال الوزن!).<br/>
                  • للكرة ($v'_0 = 10.0\\text{ m/s}$): $t_b = \\frac{0.31}{10.0} = 0.031\\text{ s} \\implies$ <b>$\\Delta y_b = 5\\,(0.031)^2 \\approx 4.81 \\times 10^{-3}\\text{ m} = 4.81\\text{ mm}$</b>! <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
