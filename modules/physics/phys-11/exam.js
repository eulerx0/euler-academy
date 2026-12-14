window.EulerAcademy.registerExam('phys-11', `
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/30 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold mb-2">
                <span>🏆</span>
                <span>الفرض المحروس الشامل N°11 — معيار د. الرياح والوطني (20 / 20 نقطة)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">تطبيقات: السقوط الرأسي لجسم صلب (في مائع والسقوط الحر)</h3>
              <p class="text-xs text-slate-400 mt-1">المدة المقترحة: ساعتان — يُؤخذ $g = 10\\text{ m}\\cdot\\text{s}^{-2}$. تُقبل كل نتيجة عددية مرفقة بالتعبير الحرفي والوحدة في النظام العالمي $\\mathrm{SI}$.</p>
            </div>
            <div class="px-4 py-2.5 rounded-2xl bg-slate-950/90 border border-slate-800 text-center">
              <div class="text-[11px] text-slate-400">سلم التنقيط الرسمي</div>
              <div class="text-xl font-extrabold font-mono text-amber-400">20.00 نقطة</div>
            </div>
          </div>

          <div class="space-y-6">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): دراسة السقوط الرأسي لكرية في زيت لزج ($F_A$ غير مهملة، احتكاك خطي)</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    عند اللحظة $t = 0$، نحرر بدون سرعة بدئية ($v_0 = 0$) كرية معدنية متجانسة $(S)$ كتلتها $m = 60\\text{ g}$ وحجمها $V = 2.5 \\times 10^{-5}\\text{ m}^3$ في أنبوب مدرّج مملوء بزيت السيليكون كتلته الحجمية $\\rho_f = 840\\text{ kg}\\cdot\\text{m}^{-3}$. ندرس حركة مركز القصور $G$ في معلم أرضي غاليلي $(O, \\vec{k})$ موجه شاقولياً نحو الأسفل. تخضع الكرية، بالإضافة إلى وزنها $\\vec{P}$ ودافعة أرخميدس $\\vec{F}_A$، لقوة احتكاك مائع تعبيرها $\\vec{f} = -k\\,v\\,\\vec{k}$ ($k \\gt 0$). يمثل الشكل جانبه منحنى تغير السرعة $v(t)$ ومماسه $(T)$ عند $t = 0$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>اجرد القوى المطبقة على $(S)$ وأثبت أن المعادلة التفاضلية للسرعة تُكتب: $\\frac{dv}{dt} + \\frac{k}{m}\\,v = g\\left(1 - \\frac{\\rho_f}{\\rho_s}\\right)$ حيث $\\rho_s$ الكتلة الحجمية للكرية. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب القيمة النظرية للتسارع البدئي $a_0$ وقارنها بالقيمة المبيانية المستخلصة من المماس $(T)$ عند أصل التواريخ. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>استنتج مبيانياً السرعة الحدية $v_\\ell$ والزمن المميز $\\tau$، ثم حدّد قيمة معامل الاحتكاك $k$ ووحدته في $\\mathrm{SI}$ باستعمال معادلة الأبعاد. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب شدة دافعة أرخميدس $F_A$ وشدة قوة الاحتكاك $f_{\\text{perm}}$ في النظام الدائم، ثم تحقق من النسبة $F_A / P$ وعلّق على إمكانية إهمال $\\vec{F}_A$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: v(t) exponential fluid curve with tangent (T) and v_lim asymptote -->
                <div id="svgCardExamPhys11FluidVt" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-cyan-300 mb-1.5 text-center">مخطط السرعة $v(t)$ في الزيت والمماس البدئي $(T)$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Graph of speed v(t) during vertical fall in oil with initial tangent (T) and terminal speed 2.60 m/s at tau=0.40 s">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="44" y1="154" x2="344" y2="154" stroke="#475569" stroke-width="1.3" />
                    <line x1="50" y1="18" x2="50" y2="164" stroke="#475569" stroke-width="1.3" />

                    <!-- Asymptote v_lim = 2.60 m/s -->
                    <line x1="50" y1="44" x2="324" y2="44" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4,3" />
                    <!-- Initial tangent (T) from (50,154) to (102,44) -->
                    <line x1="50" y1="154" x2="102" y2="44" stroke="#f43f5e" stroke-width="1.6" stroke-dasharray="4,2" />
                    <!-- Drop vertical guide at tau = 0.40 s -->
                    <line x1="102" y1="44" x2="102" y2="154" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2" />

                    <!-- Curve v(t) = 2.60*(1 - exp(-t/0.40)) -->
                    <polyline points="50,154 76,110.7 102,84.5 128,68.5 154,58.9 206,49.5 258,46.0 310,44.7" fill="none" stroke="#22d3ee" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
                    <circle cx="102" cy="44" r="3" fill="#fb7185" />
                    <circle cx="102" cy="84.5" r="2.8" fill="#22d3ee" />

                    <foreignObject x="56" y="13.4" width="63.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="v(m/s)"></div></foreignObject>
                    <text x="348" y="168" fill="#94a3b8" font-size="9" font-family="monospace" text-anchor="end">t(s)</text>
                    <text x="44" y="47" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">2.60</text>
                    <text x="44" y="166" fill="#cbd5e1" font-size="8.2" font-family="monospace" text-anchor="end">0</text>
                    <text x="102" y="170" fill="#fb7185" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">0.40</text>
                    <text x="206" y="170" fill="#cbd5e1" font-size="8.2" font-family="monospace" text-anchor="middle">1.20</text>
                    <text x="310" y="170" fill="#cbd5e1" font-size="8.2" font-family="monospace" text-anchor="middle">2.00</text>
                    <text x="82" y="64" fill="#fda4af" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">(T)</text>
                    <foreignObject x="181" y="23.1" width="122.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="v_{\\lim} = 2.60 m/s"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.00 نقط): السقوط الشاقولي لكرة فولاذية في الهواء باحتكاك تربيعي وطريقة أويلر</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>
                  نحرر كرة فولاذية $(S)$ كتلتها $m = 0.80\\text{ kg}$ وكتلتها الحجمية $\\rho_s \\approx 7800\\text{ kg}\\cdot\\text{m}^{-3}$ بدون سرعة بدئية ($v_0 = 0$) في الهواء ($\\rho_{\\text{air}} = 1.3\\text{ kg}\\cdot\\text{m}^{-3}$) وفق محور شاقولي $(Oz)$ موجه نحو الأسفل. تُظهر المعالجة المعلوماتية أن سرعة الكرة تحقق المعادلة التفاضلية التالية في النظام العالمي للوحدات $\\mathrm{SI}$:
                  $$\\frac{dv}{dt} = 10 - 0.016\\,v^2$$
                </p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>علّل إهمال دافعة أرخميدس $\\vec{F}_A$ أمام الوزن $\\vec{P}$ عددياً، ثم أثبت بتطبيق القانون الثاني لنيوتن أن قوة الاحتكاك في الهواء من الشكل التربيعي $\\vec{f} = -k\\,v^2\\,\\vec{k}$ ($n = 2$). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>استنتج انطلاقاً من المعادلة التفاضلية قيم كل من: التسارع البدئي $a_0$، السرعة الحدية $v_\\ell$، الزمن المميز $\\tau$، ومعامل الاحتكاك $k$ مع تحديد وحدته بالتحليل البعدي. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>بتطبيق <b>طريقة أويلر</b> بخطوة حسابية $\\Delta t = 0.25\\text{ s}$، احسب القيم التقريبية $a_1$ عند $t_1 = 0.50\\text{ s}$، ثم $v_2$ و $a_2$ عند $t_2 = 0.75\\text{ s}$ علماً أن $v_1 = 5.00\\text{ m}\\cdot\\text{s}^{-1}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>علّل رتابة التسارع $a(t)$ أثناء السقوط، وما أثر مضاعفة الخطوة الحسابية $\\Delta t$ على موقع منحنى أويلر مقارنة بالمنحنى الفعلي لـ $v(t)$؟ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                </ol>
              </div>
            </div>

            <!-- Exercice 3 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.50 نقط): السقوط الرأسي الحر — قذف جسم شاقولياً نحو الأعلى من شرفة وإسقاط $(Oz\\uparrow)$</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    عند اللحظة $t = 0$، نقذف كرة كتلتها $m = 0.50\\text{ kg}$ شاقولياً نحو الأعلى انطلاقاً من شرفة توجد على ارتفاع $z_0 = 20.0\\text{ m}$ فوق سطح الأرض بسرعة بدئية $v_0 = +15.0\\text{ m}\\cdot\\text{s}^{-1}$. ندرس الحركة في معلم أرضي غاليلي $(O, \\vec{k})$ أصله $O$ منطبق مع سطح الأرض ($z_{\\text{sol}} = 0$) ومتجهته الواحدية $\\vec{k}$ موجهة <b>نحو الأعلى</b>. نهمل احتكاكات الهواء ودافعة أرخميدس.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>عرّف السقوط الحر، ثم أوجد متجهة التسارع $\\vec{a}_G$ وحدّد طبيعة الحركة خلال الصعود ثم خلال النزول باستعمال إشارة الجداء السلمي $\\vec{a}_G \\cdot \\vec{v}_G$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>اكتب المعادلتين الزمنيتين للسرعة $v_z(t)$ والأنسوب $z(t)$ مع إبراز الشروط البدئية. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>حدّد لحظة وصول الكرة إلى ذروة مسارها $S$ ($t_S$) وأقصى ارتفاع تبلغه عن سطح الأرض ($z_S$). ما قيمة تسارعها عند الذروة $S$؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب لحظة اصطدام الكرة بالأرض $t_{\\text{imp}}$، ثم احسب منظم سرعتها لحظة الاصطدام بطريقتين: بالمعادلة الزمنية $v_z(t)$ ثم بالعلاقة المستقلة عن الزمن $v_z^2 - v_S^2 = 2a_z(z - z_S)$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: Vertical upward throw + z(t) trajectory from balcony -->
                <div id="svgCardExamPhys11FreeFallPz" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-emerald-300 mb-1.5 text-center">إحداثيات الإطلاق من الشرفة $z_0 = 20\\text{ m}$ والذروة $S$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Upward vertical free fall from z0=20 m along upward axis Oz and parabolic z(t) trajectory reaching apex S at 31.25 m">
                    <defs>
                      <marker id="arrP11Ex3Oz" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                      </marker>
                      <marker id="arrP11Ex3V0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                      </marker>
                      <marker id="arrP11Ex3P" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                      </marker>
                    </defs>
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />

                    <!-- Left: vertical Oz axis upward + balcony -->
                    <line x1="20" y1="166" x2="164" y2="166" stroke="#475569" stroke-width="1.4" />
                    <line x1="60" y1="172" x2="60" y2="20" stroke="#94a3b8" stroke-width="1.3" marker-end="url(#arrP11Ex3Oz)" />
                    <rect x="28" y="86" width="32" height="5" fill="#475569" />
                    <circle cx="80" cy="86" r="5" fill="#34d399" stroke="#ecfdf5" stroke-width="1.2" />
                    <line x1="80" y1="80" x2="80" y2="48" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP11Ex3V0)" />
                    <line x1="94" y1="90" x2="94" y2="126" stroke="#fb7185" stroke-width="2" marker-end="url(#arrP11Ex3P)" />

                    <foreignObject x="3" y="13.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="z"></div></foreignObject>
                    <foreignObject x="3" y="149.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8.16px;" data-svg-math="O"></div></foreignObject>
                    <foreignObject x="2" y="119.8" width="52.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#a7f3d0;font-size:7.68px;" data-svg-math="z_{0}=20m"></div></foreignObject>
                    <text x="88" y="54" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="start">v0</text>
                    <foreignObject x="102" y="111.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="P"></div></foreignObject>

                    <!-- Right: z(t) trajectory plot -->
                    <line x1="190" y1="166" x2="346" y2="166" stroke="#475569" stroke-width="1.3" />
                    <line x1="198" y1="24" x2="198" y2="172" stroke="#475569" stroke-width="1.2" />
                    <line x1="246" y1="41" x2="246" y2="166" stroke="#64748b" stroke-width="1" stroke-dasharray="3,2" />
                    <polyline points="198,86 214,61 230,46 246,41 262,46 278,61 294,86 310,121 326,166" fill="none" stroke="#34d399" stroke-width="2.4" stroke-linecap="round" />
                    <circle cx="198" cy="86" r="3" fill="#fbbf24" />
                    <circle cx="246" cy="41" r="3.4" fill="#22d3ee" />
                    <circle cx="326" cy="166" r="3.2" fill="#fb7185" />

                    <foreignObject x="193.5" y="18.1" width="105.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="S (z_S=31.25)"></div></foreignObject>
                    <text x="192" y="88" fill="#fde68a" font-size="8" font-family="monospace" text-anchor="end">20</text>
                    <text x="198" y="180" fill="#cbd5e1" font-size="8" font-family="monospace" text-anchor="middle">0</text>
                    <text x="246" y="180" fill="#67e8f9" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">tS</text>
                    <text x="326" y="180" fill="#fda4af" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">4.0</text>
                    <text x="352" y="156" fill="#94a3b8" font-size="8.5" font-family="monospace" text-anchor="end">t(s)</text>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.00 pts - Synthese) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.00 نقط): مقارنة سقوط متزامن في الفراغ وفي الهواء من ارتفاع $h = 45.0\\text{ m}$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>نحرر عند اللحظة $t = 0$ وبدون سرعة بدئية كرتين متماثلتين حجماً من نفس الارتفاع $h = 45.0\\text{ m}$ فوق سطح الأرض (نختار $O$ منطبقاً مع نقطة التحرير و$(Oz)$ موجه شاقولياً نحو الأسفل، فيكون $z_0 = 0$ و$v_0 = 0$):</p>
                <ul class="list-disc list-inside space-y-1 text-slate-300">
                  <li>الكرة $(B_1)$ كتلتها $m_1 = 1.20\\text{ kg}$ وتسقط داخل أنبوب مفرغ من الهواء (<b>سقوط حر في الفراغ</b>).</li>
                  <li>الكرة $(B_2)$ كتلتها $m_2 = 0.40\\text{ kg}$ وتسقط في الهواء (مع إهمال دافعة أرخميدس) باحتكاك خطي $\\vec{f} = -k\\,v\\,\\vec{k}$ وفق المعادلة التفاضلية: $\\frac{dv_2}{dt} = 10 - 0.25\\,v_2$ (في $\\mathrm{SI}$).</li>
                </ul>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>بالنسبة للكرة $(B_1)$: اكتب المعادلة الزمنية $z_1(t)$، ثم احسب مدة سقوطها $t_1$ وسرعتها عند وصولها للأرض $v_1(t_1)$. كيف تتغير $t_1$ و $v_1$ لو استُبدلت $(B_1)$ بكتلة $m'_1 = 2m_1$ في الفراغ؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>بالنسبة للكرة $(B_2)$: حدّد قيم كل من: التسارع البدئي $a_{0,2}$، السرعة الحدية $v_\\ell$، الزمن المميز $\\tau$، ومعامل الاحتكاك $k$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>احسب سرعة $(B_1)$ والمسافة المقطوعة خلال أول ثانيتين ($t = 2.00\\text{ s}$)، ثم احسب باستعمال <b>طريقة أويلر</b> بخطوة $\\Delta t = 0.50\\text{ s}$ سرعة $(B_2)$ عند $t = 0.50\\text{ s}$ و $t = 1.00\\text{ s}$ وقارنها بـ $v_1(1.00\\text{ s})$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>فسر فيزيائياً لماذا تصل $(B_1)$ إلى الأرض قبل $(B_2)$ ($t_1 \\lt t_2$) رغم انطلاقهما المتزامن بنفس التسارع البدئي $a_0 = 10\\text{ m}\\cdot\\text{s}^{-2}$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                </ol>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('phys11-master-solution', this);" aria-expanded="false" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys11-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. جرد القوى والمعادلة التفاضلية (1.25 ن):</b> المجموعة المدروسة: الكرية $(S)$. تخضع لثلاث قوى: وزنها $\\vec{P} = m\\vec{g}$ نحو الأسفل، دافعة أرخميدس $\\vec{F}_A = -\\rho_f V\\vec{g}$ نحو الأعلى، وقوة الاحتكاك $\\vec{f} = -kv\\vec{k}$ نحو الأعلى.<br/>
                  بتطبيق القانون الثاني لنيوتن في المعلم الأرضي الغاليلي: $\\vec{P} + \\vec{F}_A + \\vec{f} = m\\vec{a}_G$. بالإسقاط على المحور $(Oz)$ الموجه نحو الأسفل:<br/>
                  $mg - \\rho_f V g - kv = m\\frac{dv}{dt}$. وبما أن $V = \\frac{m}{\\rho_s}$ فإن: $\\frac{dv}{dt} + \\frac{k}{m}v = g\\left(1 - \\frac{\\rho_f}{\\rho_s}\\right)$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. التسارع البدئي $a_0$ (1.00 ن):</b> الكتلة الحجمية للكرية $\\rho_s = \\frac{m}{V} = \\frac{0.060}{2.5 \\times 10^{-5}} = 2400\\text{ kg}\\cdot\\text{m}^{-3}$.<br/>
                  نظرياً (عند $t = 0\\implies v = 0$): <b>$a_0 = g\\left(1 - \\frac{\\rho_f}{\\rho_s}\\right) = 10\\left(1 - \\frac{840}{2400}\\right) = 10(1 - 0.35) = 6.50\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                  مبيانياً (ميل المماس $(T)$): $a_0 = \\frac{v_\\ell - 0}{\\tau - 0} = \\frac{2.60}{0.40} =$ <b>$6.50\\text{ m}\\cdot\\text{s}^{-2}$</b> (تطابق تام). <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>3. $v_\\ell$ و $\\tau$ ومعامل الاحتكاك $k$ (1.25 ن):</b> مبيانياً: <b>$v_\\ell = 2.60\\text{ m}\\cdot\\text{s}^{-1}$</b> و <b>$\\tau = 0.40\\text{ s}$</b>.<br/>
                  بما أن $\\tau = \\frac{m}{k}$ فإن: <b>$k = \\frac{m}{\\tau} = \\frac{0.060}{0.40} = 0.150\\text{ kg}\\cdot\\text{s}^{-1}$</b>. معادلة الأبعاد: $[k] = \\frac{[m]}{[\\tau]} = \\mathrm{M}\\mathrm{T}^{-1}$ (أو من $f=kv$: $[k]=\\frac{\\mathrm{M}\\mathrm{L}\\mathrm{T}^{-2}}{\\mathrm{L}\\mathrm{T}^{-1}}=\\mathrm{M}\\mathrm{T}^{-1}$) إذن وحدته $\\text{kg}\\cdot\\text{s}^{-1}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. المقارنة في النظام الدائم (1.00 ن):</b> $P = mg = 0.060 \\times 10 = 0.600\\text{ N}$؛<br/>
                  <b>$F_A = \\rho_f V g = 840 \\times 2.5 \\times 10^{-5} \\times 10 = 0.210\\text{ N}$</b>؛ و <b>$f_{\\text{perm}} = k v_\\ell = 0.150 \\times 2.60 = 0.390\\text{ N}$</b> (نتحقق أن $F_A + f_{\\text{perm}} = 0.600\\text{ N} = P$).<br/>
                  النسبة: $\\frac{F_A}{P} = \\frac{0.210}{0.600} = 35\\%$، وبالتالي <b>لا يمكن إهمال دافعة أرخميدس</b> في الزيت. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. إهمال $F_A$ وقوة الاحتكاك التربيعية (1.25 ن):</b> $\\frac{F_A}{P} = \\frac{\\rho_{\\text{air}}}{\\rho_s} = \\frac{1.3}{7800} \\approx 1.67 \\times 10^{-4} \\ll 1$ (أقل من $0.02\\%$) فدافعة أرخميدس مهملة.<br/>
                  بتطبيق القانون الثاني لنيوتن وإسقاطه على $(Oz)$ نحو الأسفل: $mg - kv^n = m\\frac{dv}{dt} \\implies \\frac{dv}{dt} = g - \\frac{k}{m}v^n$. بالمطابقة مع $\\frac{dv}{dt} = 10 - 0.016\\,v^2$ نجد <b>$n = 2$</b> أي $\\vec{f} = -k v^2 \\vec{k}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. استخراج الثوابت وتحليل الأبعاد (1.50 ن):</b><br/>
                  • عند $t=0$ ($v_0=0$): <b>$a_0 = 10.0\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                  • في النظام الدائم ($\\frac{dv}{dt}=0$): $10 - 0.016\\,v_\\ell^2 = 0 \\implies v_\\ell^2 = \\frac{10}{0.016} = 625 \\implies$ <b>$v_\\ell = 25.0\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                  • الزمن المميز: <b>$\\tau = \\frac{v_\\ell}{a_0} = \\frac{25.0}{10.0} = 2.50\\text{ s}$</b>.<br/>
                  • $\\frac{k}{m} = 0.016 \\implies$ <b>$k = 0.80 \\times 0.016 = 0.0128\\text{ kg}\\cdot\\text{m}^{-1}$</b> ($1.28 \\times 10^{-2}\\text{ kg}\\cdot\\text{m}^{-1}$). معادلة الأبعاد: $[k] = \\frac{[f]}{[v]^2} = \\frac{\\mathrm{M}\\mathrm{L}\\mathrm{T}^{-2}}{\\mathrm{L}^2\\mathrm{T}^{-2}} = \\mathrm{M}\\mathrm{L}^{-1}$، فوحدته $\\text{kg}\\cdot\\text{m}^{-1}$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. الحساب التكراري بطريقة أويلر ($\\Delta t = 0.25\\text{ s}$) (1.25 ن):</b><br/>
                  • عند $t_1 = 0.50\\text{ s}$: $v_1 = 5.00\\text{ m/s} \\implies$ <b>$a_1 = 10 - 0.016(5.00)^2 = 10 - 0.40 = 9.60\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                  • عند $t_2 = 0.75\\text{ s}$: <b>$v_2 = v_1 + a_1\\,\\Delta t = 5.00 + 9.60 \\times 0.25 = 7.40\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                  • التسارع الموافق: <b>$a_2 = 10 - 0.016(7.40)^2 = 10 - 0.016(54.76) \\approx 9.12\\text{ m}\\cdot\\text{s}^{-2}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. الرتابة وأثر تكبير $\\Delta t$ (1.00 ن):</b> بما أن السرعة $v$ تزداد، يزداد الحد المقاوم $Bv^2$ فيتناقص التسارع $a(t) = g - Bv^2$ رتيباً نحو الصفر. ومضاعفة $\\Delta t$ تنقص الدقة الحسابية وتجعل منحنى أويلر يمر فوق المنحنى الحقيقي (لأن التسارع يُفترض ثابتاً طوال الخطوة رغم تناقصه الفعلي). <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. السقوط الحر وطبيعة الحركة (1.50 ن):</b> السقوط الحر هو حركة جسم خاضع لوزنه $\\vec{P}$ فقط. بتطبيق القانون الثاني لنيوتن: $m\\vec{g} = m\\vec{a}_G \\implies$ <b>$\\vec{a}_G = \\vec{g}$</b> (مستقل عن الكتلة $m$). بالإسقاط على $(Oz)$ نحو الأعلى: $a_z = -g = -10\\text{ m}\\cdot\\text{s}^{-2}$.<br/>
                  • خلال الصعود ($v_z \\gt 0$): $\\vec{a}_G\\cdot\\vec{v}_G = a_z v_z \\lt 0$ فالحركة <b>مستقيمية متباطئة بانتظام</b>.<br/>
                  • خلال النزول ($v_z \\lt 0$): $\\vec{a}_G\\cdot\\vec{v}_G = a_z v_z \\gt 0$ فالحركة <b>مستقيمية متسارعة بانتظام</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. المعادلتان الزمنيتان (1.25 ن):</b> الشروط البدئية: $z(0) = z_0 = 20.0\\text{ m}$ و $v_z(0) = +15.0\\text{ m/s}$. بالتكامل:<br/>
                  <b>$v_z(t) = -10\\,t + 15.0$</b> ($\\text{m/s}$)؛ و <b>$z(t) = -5.0\\,t^2 + 15.0\\,t + 20.0$</b> ($\\text{m}$). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. إحداثيات الذروة $S$ (1.25 ن):</b> عند الذروة $S$ تنعدم السرعة: $v_z(t_S) = 0 \\implies -10\\,t_S + 15.0 = 0 \\implies$ <b>$t_S = 1.50\\text{ s}$</b>.<br/>
                  الارتفاع الأقصى عن سطح الأرض: <b>$z_S = -5(1.50)^2 + 15(1.50) + 20 = -11.25 + 22.50 + 20.0 = 31.25\\text{ m}$</b>.<br/>
                  التسارع عند الذروة لا ينعدم: <b>$a_S = -g = -10\\text{ m}\\cdot\\text{s}^{-2} \\neq 0$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. لحظة الاصطدام وسرعته بطريقتين (1.50 ن):</b> عند سطح الأرض $z(t_{\\text{imp}}) = 0 \\implies -5t^2 + 15t + 20 = 0 \\implies t^2 - 3t - 4 = 0 \\implies (t-4)(t+1) = 0$. وبما أن $t \\gt 0$ فإن <b>$t_{\\text{imp}} = 4.00\\text{ s}$</b>.<br/>
                  • الطريقة 1: $v_z(4.00) = -10(4.00) + 15.0 = -25.0\\text{ m/s} \\implies$ <b>$\\|\\vec{v}_{\\text{imp}}\\| = 25.0\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                  • الطريقة 2 (بين الذروة $S$ والأرض): $v_z^2 - 0 = 2(-10)(0 - 31.25) = 625 \\implies$ <b>$\\|\\vec{v}_{\\text{imp}}\\| = \\sqrt{625} = 25.0\\text{ m}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. حركة $(B_1)$ في الفراغ (1.25 ن):</b> محور $(Oz)$ نحو الأسفل و$z_0 = 0$ و$v_0 = 0$: <b>$z_1(t) = \\frac{1}{2}gt^2 = 5.0\\,t^2$</b>.<br/>
                  عند $z_1(t_1) = 45.0\\text{ m}$: $5.0\\,t_1^2 = 45.0 \\implies t_1^2 = 9.0 \\implies$ <b>$t_1 = 3.00\\text{ s}$</b>، وسرعة الاصطدام: <b>$v_1 = g\\,t_1 = 30.0\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                  إذا ضاعفنا الكتلة ($m'_1 = 2m_1$) في الفراغ، <b>لا تتغير</b> $t_1$ ولا $v_1$ لأن تسارع السقوط الحر $\\vec{a}_G = \\vec{g}$ مستقل عن الكتلة. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. ثوابت $(B_2)$ في الهواء (1.25 ن):</b><br/>
                  • <b>$a_{0,2} = 10.0\\text{ m}\\cdot\\text{s}^{-2}$</b>؛ عند النظام الدائم $10 - 0.25\\,v_\\ell = 0 \\implies$ <b>$v_\\ell = \\frac{10}{0.25} = 40.0\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                  • <b>$\\tau = \\frac{v_\\ell}{a_{0,2}} = \\frac{40.0}{10.0} = 4.00\\text{ s}$</b>؛ ومعامل الاحتكاك: <b>$k = m_2 \\times 0.25 = 0.40 \\times 0.25 = 0.100\\text{ kg}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. مقارنة المسافة والسرعة بطريقة أويلر (1.50 ن):</b><br/>
                  • لـ $(B_1)$ عند $t=2.00\\text{ s}$: <b>$z_1(2.00) = 5(2.00)^2 = 20.0\\text{ m}$</b> و <b>$v_1(2.00) = 20.0\\text{ m/s}$</b> (وعند $t=1.00\\text{ s}$: $v_1(1.00) = 10.0\\text{ m/s}$).<br/>
                  • لـ $(B_2)$ بأويلر ($\\Delta t = 0.50\\text{ s}$): عند $t=0$: $v_2(0)=0 \\implies a_0 = 10.0\\text{ m/s}^2$.<br/>
                  عند $t=0.50\\text{ s}$: <b>$v_2(0.50) = 0 + 10.0 \\times 0.50 = 5.00\\text{ m/s}$</b> $\\implies a_1 = 10 - 0.25(5.00) = 8.75\\text{ m/s}^2$.<br/>
                  عند $t=1.00\\text{ s}$: <b>$v_2(1.00) = 5.00 + 8.75 \\times 0.50 = 9.375 \\approx 9.38\\text{ m/s}$</b>. نلاحظ أن $v_2(1.00) \\lt v_1(1.00) = 10.0\\text{ m/s}$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. التفسير الفيزيائي للتأخر (1.00 ن):</b> رغم تساوي التسارع البدئي عند $t=0$، فإن ظهور السرعة $v_2 \\gt 0$ يولّد قوة الاحتكاك المعاكسة للحركة $\\vec{f} = -k v_2\\vec{k}$ فتقلص التسارع ($a_2 = g - \\frac{k}{m_2}v_2 \\lt g$) عند كل لحظة $t \\gt 0$. تبقى سرعة $(B_2)$ دوماً أصغر من سرعة $(B_1)$ فتستغرق مدة أطول لقطع نفس الارتفاع $h$ ($t_2 \\gt t_1$). <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
