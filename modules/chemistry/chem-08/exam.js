window.EulerAcademy.registerExam('chem-08', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°8 Chimie (20/20) -->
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
                امتحان توليفي شامل في التحولات القسرية والتحليل الكهربائي (تحديد الأقطاب من $I$، الطلاء بـ $\\text{Cr}^{3+}$، لغز غازي الماء $2:1$، ودورة شحن وتفريغ مركم الرصاص)
              </h3>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 font-bold">
                المدة: ساعة ونصف (1h30)
              </span>
              <span class="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">
                النقطة: 20.00 / 20
              </span>
            </div>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">
            <b>توجيهات صارمة (2BAC PC):</b> تكتب أنصاف المعادلات عند الإلكترودين <b>بسهمين ($\\rightleftharpoons$)</b>، أما المعادلة الحصيلة للتحليل الكهربائي القسري فتُكتب <b>بسهم واحد ($\\longrightarrow$)</b>. نعطي: $F = 96\\,500\\text{ C}\\cdot\\text{mol}^{-1}$ و$V_m = 24.0\\text{ L}\\cdot\\text{mol}^{-1}$.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): التحول القسري لـ ($\\text{K}^+ + \\text{I}^-$)، قطبية المولد المخفية، والكاشف الملون</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نغمر إلكترودين من الغرافيت $E_1$ و$E_2$ في محلول مائي ليودور البوتاسيوم ($\\text{K}^+ + \\text{I}^-$) المضاف إليه بضع قطرات من الفينول فتالين، ثم نصل التركيب بمولد للتوتر المستمر $G$ كما يبين الشكل جانبه (دون إظهار إشارة قطبي المولد، مع الإشارة لمنحى التيار $I$).
                  </p>
                  <p>
                    نلاحظ تكون صبغة صفراء-بنية لثنائي اليود $\\text{I}_2$ بجوار $E_1$، وانطلاق غاز ثنائي الهيدروجين $\\text{H}_2$ مع تلوّن المحلول بالوردي البنفسجي بجوار $E_2$. نعطي المزدوجات: $(\\text{I}_2/\\text{I}^-)$، $(\\text{O}_2/\\text{H}_2\\text{O})$، $(\\text{H}_2\\text{O}/\\text{H}_2)$، $(\\text{K}^+/\\text{K})$، وثابتة التوازن للمعادلة العكسية $\\text{H}_2 + \\text{I}_2 + 2\\text{HO}^- \\rightleftharpoons 2\\text{I}^- + 2\\text{H}_2\\text{O}$ هي $K = 2.0\\times 10^{29}$.
                  </p>
                </div>

                <!-- Inline SVG Card: K+ + I- Electrolyzer with current arrow I -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamChem8Cell" viewBox="0 0 420 205" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExC8I" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e"/>
                      </marker>
                    </defs>
                    <rect width="420" height="205" rx="12" fill="#020617"/>
                    <polyline points="118,112 118,36 188,36" fill="none" stroke="#94a3b8" stroke-width="2"/>
                    <circle cx="210" cy="36" r="20" fill="#0f172a" stroke="#34d399" stroke-width="2"/>
                    <foreignObject x="170" y="25" width="80.0" height="25" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:12.48px;font-weight:700;" data-svg-math="G"></div></foreignObject>
                    <polyline points="232,36 302,36 302,112" fill="none" stroke="#94a3b8" stroke-width="2"/>

                    <!-- I arrows without +/- printed on G -->
                    <line x1="118" y1="62" x2="118" y2="92" stroke="#f43f5e" stroke-width="2" marker-end="url(#arrExC8I)"/>
                    <foreignObject x="54" y="67.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:9.6px;font-weight:700;" data-svg-math="I"></div></foreignObject>
                    <line x1="302" y1="92" x2="302" y2="62" stroke="#f43f5e" stroke-width="2" marker-end="url(#arrExC8I)"/>
                    <foreignObject x="316" y="67.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:9.6px;font-weight:700;" data-svg-math="I"></div></foreignObject>

                    <!-- Beaker -->
                    <rect x="64" y="110" width="292" height="82" rx="6" fill="rgba(14,165,233,0.12)" stroke="#475569" stroke-width="1.6"/>
                    <rect x="111" y="102" width="14" height="72" rx="2" fill="#475569" stroke="#cbd5e1"/>
                    <rect x="295" y="102" width="14" height="72" rx="2" fill="#475569" stroke="#cbd5e1"/>
                    <text x="86" y="102" fill="#fde68a" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">E1</text>
                    <text x="334" y="102" fill="#f472b6" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">E2</text>
                    <foreignObject x="127" y="143.8" width="166.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="(K+ + \\mathrm{I^-}) + \\text{Phenolph}."></div></foreignObject>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>استنتج من منحى التيار $I$ قطبي المولد ($\\oplus$ و$\\ominus$)، وحدّد أي الإلكترودين أنود وأيهما كاثود، ثم بيّن منحى انتقال الإلكترونات $e^-$ خارجياً وأيونات $\\text{K}^+$ و$\\text{I}^-$ داخل المحلول. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>اكتب أنصاف المعادلات الممكنة نظرياً ثم عيّن الحادثة فعلياً مع تعليل التلوّن الوردي حول $E_2$، واكتب المعادلة الحصيلة بالأسهم الصحيحة. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>علّل انطلاقاً من قيمة $K = 2.0\\times 10^{29}$ لماذا يمثل هذا التحول تحولاً قسرياً لا تلقائياً. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.50 نقط): الطلاء الكهربائي بالكروم ($\\text{Cr}^{3+}$) واستغلال منحنى الكتلة $m(t)$</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    لوقاية قطعة فولاذية مساحتها الإجمالية $S = 100\\text{ cm}^2$ من التآكل، نطليها بطبقة من الكروم عبر التحليل الكهربائي لمحلول حمضي يحتوي على أيونات الكروم III ($\\text{Cr}^{3+}(aq)$) تحت تيار شدته ثابتة $I$. يمثل البيان جانبه تغيرات كتلة الكروم المتوضعة $m(\\text{Cr})$ بدلالة الزمن $t$.
                  </p>
                  <p>
                    نعطي: المزدوجة $(\\text{Cr}^{3+}(aq)/\\text{Cr}(s))$، الكتلة المولية $M(\\text{Cr}) = 52.0\\text{ g}\\cdot\\text{mol}^{-1}$، والكتلة الحجمية $\\rho(\\text{Cr}) = 7.20\\text{ g}\\cdot\\text{cm}^{-3}$.
                  </p>
                </div>

                <!-- Inline SVG Card: Linear m(Cr) vs t graph (0->0, 25min->0.52g, 50min->1.04g) -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamChem8Graph" viewBox="0 0 420 215" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExC8G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                      </marker>
                    </defs>
                    <rect width="420" height="215" rx="12" fill="#020617"/>
                    <line x1="48" y1="178" x2="394" y2="178" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExC8G)"/>
                    <line x1="54" y1="186" x2="54" y2="24" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExC8G)"/>

                    <text x="50" y="26" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">m(g)</text>
                    <text x="394" y="195" fill="#94a3b8" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">t(min)</text>

                    <!-- Dashed projections -->
                    <line x1="54" y1="118" x2="184" y2="118" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
                    <line x1="184" y1="118" x2="184" y2="178" stroke="#64748b" stroke-width="1" stroke-dasharray="3,3"/>
                    <line x1="54" y1="58" x2="314" y2="58" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3,3"/>
                    <line x1="314" y1="58" x2="314" y2="178" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3,3"/>

                    <!-- Linear curve -->
                    <line x1="54" y1="178" x2="366" y2="34" stroke="#22d3ee" stroke-width="2.5"/>
                    <circle cx="184" cy="118" r="3.2" fill="#22d3ee"/>
                    <circle cx="314" cy="58" r="3.5" fill="#fbbf24"/>

                    <text x="48" y="121" fill="#cbd5e1" font-size="8.5" font-family="monospace" text-anchor="end">0.52</text>
                    <text x="48" y="61" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">1.04</text>
                    <text x="184" y="194" fill="#cbd5e1" font-size="8.5" font-family="monospace" text-anchor="middle">25</text>
                    <text x="314" y="194" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">50</text>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>بأي قطب للمولد يجب وصل القطعة الفولاذية؟ اكتب نصف معادلة التوضع عليها مع تحديد المعامل $z$. <span class="font-mono text-amber-400 text-[11px]">(1.25 ن)</span></li>
                <li>أثبت العلاقة الخطية $m(\\text{Cr}) = \\frac{M(\\text{Cr})\\cdot I}{3 F}\\,t$، ثم استنتج من المنحنى قيمة شدة التيار الثابتة $I$ بالأمبير ($\\text{A}$). <span class="font-mono text-amber-400 text-[11px]">(2.25 ن)</span></li>
                <li>استمر التحليل لمدة $\\Delta t = 2\\text{ h }30\\text{ min}$ ($150\\text{ min}$): احسب الكتلة الكلية المترسبة ثم سُمك طبقة الكروم $e$ بالميكرومتر ($\\mu\\text{m}$). <span class="font-mono text-amber-400 text-[11px]">(2.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): التحليل الكهربائي للماء المحمض ولغز الحجم الكلي $V_{\\text{tot}}$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                ننجز التحليل الكهربائي لمحلول مائي مخفف من حمض الكبريتيك ($2\\text{H}_3\\text{O}^+ + \\text{SO}_4^{2-}$) بإلكترودين من البلاتين، ونمرر تياراً كهربائياً ثابتاً شدته $I = 0.965\\text{ A}$ خلال مدة $\\Delta t$. يتصاعد غاز عند كل إلكترود، بحيث يبلغ مجموع حجمي الغازين المنطلقين $V_{\\text{tot}} = V(\\text{H}_2) + V(\\text{O}_2) = 540\\text{ mL}$ في شروط يكون فيها $V_m = 24.0\\text{ L}\\cdot\\text{mol}^{-1}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>اكتب نصفي المعادلة عند الأنود والكاثود والمعادلة الحصيلة، واستنتج لماذا لا تتغير كمية مادة أيونات $\\text{H}^+$ ($\\text{H}_3\\text{O}^+$) عملياً رغم تدخلها. <span class="font-mono text-emerald-400 text-[11px]">(1.75 ن)</span></li>
                <li>أثبت أن $V(\\text{H}_2) = 2 V(\\text{O}_2)$ ثم عبّر عن $V_{\\text{tot}}$ بدلالة $n(e^-)$ و$V_m$. <span class="font-mono text-emerald-400 text-[11px]">(1.50 ن)</span></li>
                <li>احسب $n(e^-)$، وحجم كل غاز على حدة ($V(\\text{H}_2)$ و$V(\\text{O}_2)$)، ثم المدة الزمنية $\\Delta t$ للتحليل بالدقائق. <span class="font-mono text-emerald-400 text-[11px]">(1.75 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.00 نقط): دورة مركم الرصاص ($\\text{Pb}/\\text{PbO}_2$) — من التفريغ التلقائي إلى الشحن القسري</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                مركم رصاص مغمور في $V = 2.00\\text{ L}$ من حمض الكبريتيك المائي، قطباه هما الرصاص $\\text{Pb}(s)$ وثنائي أوكسيد الرصاص $\\text{PbO}_2(s)$، المزدوجتان: $(\\text{PbO}_2(s)/\\text{PbSO}_4(s))$ و$(\\text{PbSO}_4(s)/\\text{Pb}(s))$.<br/>
                • <b>المرحلة (أ) التفريغ:</b> يشغل المركم دارة خارجية كعمود بتيار $I_1 = 1.93\\text{ A}$ لمدة $\\Delta t_1 = 5000\\text{ s}$ وفق التفاعل التلقائي: $\\text{Pb}(s) + \\text{PbO}_2(s) + 4\\text{H}^+(aq) + 2\\text{SO}_4^{2-}(aq) \\longrightarrow 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(\\ell)$.<br/>
                • <b>المرحلة (ب) الشحن القسري:</b> نربط المركم بشاحن مستمر يفرض تياراً $I_2 = 3.86\\text{ A}$ لمدة $\\Delta t_2 = 1250\\text{ s}$. نعطي $M(\\text{PbO}_2) = 239\\text{ g}\\cdot\\text{mol}^{-1}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>في المرحلة (أ)، حدّد الأنود والكاثود واكتب كمية الإلكترونات المتبادلة $n_1(e^-)$ وتناقص التركيز $\\Delta[\\text{H}^+]_1$. <span class="font-mono text-purple-400 text-[11px]">(1.50 ن)</span></li>
                <li>في المرحلة (ب)، بأي قطب للشاحن نوصل صفيحة $\\text{PbO}_2$؟ وما وظيفتها الجديدة؟ اكتب نصفي المعادلة والمعادلة الحصيلة للشحن. <span class="font-mono text-purple-400 text-[11px]">(1.50 ن)</span></li>
                <li>احسب كمية الإلكترونات $n_2(e^-)$ أثناء الشحن، كتلة $\\text{PbO}_2$ المسترجعة، النسبة المئوية للاسترجاع، والتغير الصافي النهائي للتركيز $[\\text{H}^+]$ بعد المرحلتين! <span class="font-mono text-purple-400 text-[11px]">(2.00 ن)</span></li>
              </ol>
            </div>
          </div>

          <!-- Collapsible Master Solution & Marking Scheme -->
          <div class="border border-amber-500/30 rounded-2xl overflow-hidden bg-slate-950/90 mt-6">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('chem8-master-solution', this);" class="w-full text-right p-4 sm:p-5 bg-gradient-to-r from-amber-500/20 via-slate-900 to-emerald-500/20 hover:from-amber-500/30 text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-between transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="chem8-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الأقطاب وحملة الشحنة (1.50 ن):</b><br/>
                  • يخرج التيار $I$ من المولد نحو $E_1 \\implies$ المتصل بـ $E_1$ هو <b>القطب الموجب ($\\oplus$)</b> والمتصل بـ $E_2$ هو <b>القطب السالب ($\\ominus$)</b>.<br/>
                  • بما أن $E_1$ متصل بـ $\\oplus$: <b>$E_1$ هو الأنود</b> (أكسدة) و<b>$E_2$ هو الكاثود</b> (اختزال).<br/>
                  • تنتقل الإلكترونات $e^-$ في الدارة الخارجية عكس $I$ (من $E_1 \\to G \\to E_2$)؛ وداخل المحلول تهاجر $\\text{I}^-$ نحو الأنود $E_1$ و$\\text{K}^+$ نحو الكاثود $E_2$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. المعادلات وتعليل الفينول فتالين (1.75 ن):</b><br/>
                  • أنود $E_1$ (ممكنتان: $2\\text{I}^- \\rightleftharpoons \\text{I}_2 + 2e^-$ أو $2\\text{H}_2\\text{O} \\rightleftharpoons \\text{O}_2 + 4\\text{H}^+ + 4e^-$) $\\longrightarrow$ تكوّن $\\text{I}_2$ يؤكد: <b>$2\\text{I}^-(aq) \\rightleftharpoons \\text{I}_2(aq) + 2e^-$</b>.<br/>
                  • كاثود $E_2$ (ممكنتان: $2\\text{H}_2\\text{O} + 2e^- \\rightleftharpoons \\text{H}_2 + 2\\text{HO}^-$ أو $\\text{K}^+ + e^- \\rightleftharpoons \\text{K}$) $\\longrightarrow$ تصاعد $\\text{H}_2$ وتلون الفينول فتالين بالوردي (قاعدية $\\text{HO}^-$) يؤكدان: <b>$2\\text{H}_2\\text{O}(\\ell) + 2e^- \\rightleftharpoons \\text{H}_2(g) + 2\\text{HO}^-(aq)$</b>.<br/>
                  • المعادلة الحصيلة: <b>$2\\text{I}^-(aq) + 2\\text{H}_2\\text{O}(\\ell) \\longrightarrow \\text{I}_2(aq) + \\text{H}_2(g) + 2\\text{HO}^-(aq)$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. تعليل التحول القسري (1.25 ن):</b><br/>
                  ثابتة توازن التحليل الملاحظ تساوي مقلوب ثابتة التوازن التلقائي: <b>$K' = \\frac{1}{K} = \\frac{1}{2.0\\times 10^{29}} = 5.0\\times 10^{-30} \\ll 1$</b>؛ فهو تطور معاكس للمنحى التلقائي يتطلب فرضه بالمولد $G$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. توصيل القطعة ونصف المعادلة (1.25 ن):</b> تُربط القطعة الفولاذية بالـ <b>كاثود ($\\ominus$)</b> ليتم اختزال الكاتيونات عليها: <b>$\\text{Cr}^{3+}(aq) + 3e^- \\rightleftharpoons \\text{Cr}(s)$</b> (إذن <b>$z = 3$</b>). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. العلاقة الخطية وحساب $I$ من البيان (2.25 ن):</b><br/>
                  • $n(e^-) = \\frac{I\\cdot t}{F} = 3\\,n(\\text{Cr}) \\implies n(\\text{Cr}) = \\frac{I\\cdot t}{3F} \\implies$ <b>$m(\\text{Cr}) = \\frac{M(\\text{Cr})\\cdot I}{3F}\\,t$</b>.<br/>
                  • من نقطة المنحنى $(t = 50.0\\text{ min} = 3000\\text{ s},\\; m = 1.04\\text{ g})$: $n(\\text{Cr}) = \\frac{1.04}{52.0} = 0.0200\\text{ mol} \\implies n(e^-) = 3\\times 0.0200 = 0.0600\\text{ mol}$.<br/>
                  • ومنه: <b>$I = \\frac{n(e^-)\\cdot F}{t} = \\frac{0.0600 \\times 96\\,500}{3000} = 1.93\\text{ A}$</b>. <span class="text-emerald-400 font-mono">(2.25 ن)</span></p>
                  <p><b>3. الكتلة والسُّمك عند $\\Delta t = 150\\text{ min}$ (2.00 ن):</b><br/>
                  • بالخطية ($150 = 3\\times 50$): $m(\\text{Cr}) = 3\\times 1.04 =$ <b>$3.12\\text{ g}$</b>.<br/>
                  • الحجم $V = \\frac{m}{\\rho} = \\frac{3.12}{7.20} \\approx 0.4333\\text{ cm}^3 \\implies$ <b>$e = \\frac{V}{S} = \\frac{0.4333}{100} = 4.33\\times 10^{-3}\\text{ cm} = 43.3\\;\\mu\\text{m}$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلات وبقاء الحمضية ثابتة (1.75 ن):</b><br/>
                  • كاثود ($\\ominus$): $2\\text{H}^+(aq) + 2e^- \\rightleftharpoons \\text{H}_2(g)$ (أو مع $2\\text{H}_3\\text{O}^+$).<br/>
                  • أنود ($\\oplus$): $2\\text{H}_2\\text{O}(\\ell) \\rightleftharpoons \\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^-$.<br/>
                  • الحصيلة (بعد ضرب معادلة الكاثود في $2$): <b>$2\\text{H}_2\\text{O}(\\ell) \\longrightarrow 2\\text{H}_2(g) + \\text{O}_2(g)$</b>. نفس كمية $\\text{H}^+$ المستهلكة كاثودياً تُجدَّد أنودياً (إضافة لإهمال استهلاك الماء)، فلا يتغير $[\\text{H}_3\\text{O}^+]$ عملياً. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>2. برهان $V(\\text{H}_2) = 2V(\\text{O}_2)$ وتعبير $V_{\\text{tot}}$ (1.50 ن):</b><br/>
                  $n(\\text{H}_2) = \\frac{n(e^-)}{2}$ و$n(\\text{O}_2) = \\frac{n(e^-)}{4} \\implies n(\\text{H}_2) = 2\\,n(\\text{O}_2) \\implies V(\\text{H}_2) = 2 V(\\text{O}_2)$.<br/>
                  ومنه: <b>$V_{\\text{tot}} = (n(\\text{H}_2) + n(\\text{O}_2))\\,V_m = \\left(\\frac{1}{2} + \\frac{1}{4}\\right) n(e^-)\\,V_m = \\frac{3}{4} n(e^-)\\,V_m$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. الحجوم والمدة $\\Delta t$ (1.75 ن):</b><br/>
                  • $n(e^-) = \\frac{4\\,V_{\\text{tot}}}{3\\,V_m} = \\frac{4 \\times 0.540}{3 \\times 24.0} = \\frac{2.160}{72.0} =$ <b>$0.0300\\text{ mol}$</b>.<br/>
                  • <b>$V(\\text{H}_2) = \\frac{0.0300}{2}\\times 24.0 = 360\\text{ mL}$</b>، و<b>$V(\\text{O}_2) = \\frac{0.0300}{4}\\times 24.0 = 180\\text{ mL}$</b> ($360 + 180 = 540\\text{ mL}$).<br/>
                  • <b>$\\Delta t = \\frac{n(e^-)\\cdot F}{I} = \\frac{0.0300\\times 96\\,500}{0.965} = 3000\\text{ s} = 50.0\\text{ min}$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. مرحلة التفريغ كعمود (1.50 ن):</b><br/>
                  تتأكسد $\\text{Pb}$ فهي <b>الأنود ($\\ominus$)</b>، وتختزل $\\text{PbO}_2$ فهي <b>الكاثود ($\\oplus$)</b>.<br/>
                  $n_1(e^-) = \\frac{I_1\\cdot\\Delta t_1}{F} = \\frac{1.93\\times 5000}{96\\,500} =$ <b>$0.100\\text{ mol}$</b>؛ ومن المعادلة ($4\\text{H}^+$ لـ $2e^-$ أي $n(\\text{H}^+)_{\\text{cons}} = 2\\,n_1(e^-) = 0.200\\text{ mol}$): <b>$\\Delta[\\text{H}^+]_1 = -\\frac{0.200}{2.00} = -0.100\\text{ mol}\\cdot\\text{L}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. مرحلة الشحن القسري (1.50 ن):</b><br/>
                  توصل صفيحة $\\text{PbO}_2$ بالقطب <b>الموجب ($\\oplus$) للشاحن</b> فتتحوّل إلى <b>أنود</b> (تتأكسد عليها $\\text{PbSO}_4$ لاستعادة $\\text{PbO}_2$):<br/>
                  • أنود ($\\oplus$): $\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(\\ell) \\rightleftharpoons \\text{PbO}_2(s) + \\text{SO}_4^{2-}(aq) + 4\\text{H}^+(aq) + 2e^-$<br/>
                  • كاثود ($\\ominus$): $\\text{PbSO}_4(s) + 2e^- \\rightleftharpoons \\text{Pb}(s) + \\text{SO}_4^{2-}(aq)$<br/>
                  • الحصيلة: <b>$2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(\\ell) \\longrightarrow \\text{Pb}(s) + \\text{PbO}_2(s) + 4\\text{H}^+(aq) + 2\\text{SO}_4^{2-}(aq)$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. حصيلة الشحن والاسترجاع النهائية (2.00 ن):</b><br/>
                  • $n_2(e^-) = \\frac{I_2\\cdot\\Delta t_2}{F} = \\frac{3.86\\times 1250}{96\\,500} =$ <b>$0.0500\\text{ mol}$</b>.<br/>
                  • كمية $\\text{PbO}_2$ المسترجعة ($n_2(e^-)=2x_2$): $x_2 = 0.0250\\text{ mol} \\implies$ <b>$m(\\text{PbO}_2) = 0.0250\\times 239 = 5.975\\text{ g}$</b> (أي بنسبة استرجاع $\\frac{0.0500}{0.100} = 50.0\\%$).<br/>
                  • تُحرَّر أثناء الشحن كمية $n(\\text{H}^+)_{\\text{prod}} = 2\\,n_2(e^-) = 0.100\\text{ mol}$؛ إذن الحصيلة الصافية بعد المرحلتين هي $\\Delta n(\\text{H}^+)_{\\text{net}} = -0.200 + 0.100 = -0.100\\text{ mol} \\implies$ <b>$\\Delta[\\text{H}^+]_{\\text{net}} = -\\frac{0.100}{2.00} = -0.050\\text{ mol}\\cdot\\text{L}^{-1}$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
