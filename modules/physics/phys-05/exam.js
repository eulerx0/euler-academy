window.EulerAcademy.registerExam('phys-05', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°5 Physique (20/20) -->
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
                امتحان توليفي شامل في النوى، الكتلة والطاقة ($\\Delta m$، $E_\\ell$، منحنى أستون، الانشطار، الاندماج، ومخطط الطاقة)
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
            <b>ثوابت معطاة (2BAC PC):</b> $m_p = 1.00728\\text{ u}$؛ $m_n = 1.00866\\text{ u}$؛ $m_e = 0.00055\\text{ u}$؛ $1\\text{ u}\\cdot c^2 = 931.5\\text{ MeV}$؛ $1\\text{ MeV} = 1.6 \\times 10^{-13}\\text{ J}$؛ $N_A = 6.02 \\times 10^{23}\\text{ mol}^{-1}$؛ $1\\text{ jour} = 86400\\text{ s}$.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (5.00 نقط): مقارنة استقرار النوى واستغلال منحنى أستون</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نعتبر ثلاث نوى ذرية كتلها الفعلية هي: $m({}_{6}^{12}\\text{C}) = 11.99671\\text{ u}$، $m({}_{26}^{56}\\text{Fe}) = 55.92067\\text{ u}$، و $m({}_{83}^{209}\\text{Bi}) = 208.9344\\text{ u}$.
                  </p>
                </div>

                <!-- Inline SVG Card: Aston Curve regions -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamPhys5Aston" viewBox="0 0 420 215" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <rect width="420" height="215" rx="12" fill="#020617"/>
                    <line x1="56" y1="36" x2="388" y2="36" stroke="#475569" stroke-width="1.6"/>
                    <polygon points="386,32 396,36 386,40" fill="#475569"/>
                    <line x1="64" y1="22" x2="64" y2="194" stroke="#475569" stroke-width="1.6"/>
                    <polygon points="60,192 64,202 68,192" fill="#475569"/>
                    <foreignObject x="404" y="26.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:10.08px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                    <foreignObject x="2" y="193.1" width="56.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:9.6px;font-weight:700;" data-svg-math="-El/A"></div></foreignObject>

                    <!-- Aston Curve -->
                    <path d="M 72 52 Q 82 122, 102 156 Q 116 174, 146 172 C 186 168, 255 154, 368 122" fill="none" stroke="#cbd5e1" stroke-width="2.6"/>
                    <circle cx="88" cy="146" r="4" fill="#22d3ee"/>
                    <foreignObject x="95" y="125.8" width="52.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="C-12"></div></foreignObject>

                    <circle cx="146" cy="172" r="4.5" fill="#34d399"/>
                    <foreignObject x="89" y="177.8" width="114.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="Fe-56 (-8.79)"></div></foreignObject>

                    <circle cx="348" cy="128" r="4" fill="#fbbf24"/>
                    <foreignObject x="279" y="101.8" width="65.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="Bi-209"></div></foreignObject>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>احسب النقص الكتلي $\\Delta m$ وطاقة الربط $E_\\ell$ (بـ $\\text{MeV}$) لكل من $ {}_{6}^{12}\\text{C}$، $ {}_{26}^{56}\\text{Fe}$، و $ {}_{83}^{209}\\text{Bi}$. <span class="font-mono text-cyan-400 text-[11px]">(2.25 ن)</span></li>
                <li>احسب طاقة الربط بالنسبة لنويدة $\\xi = E_\\ell / A$ لكل نواة؛ رتّب هذه النوى تزايدياً حسب استقرارها مع التحقق من فخ مقارنة $E_\\ell$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>انطلاقاً من منحنى أستون، اذكر أي نوع من التفاعلات النووية ($A \\lt 40$ مقابل $A \\gt 190$) يمكّن من تحرير طاقة، ولماذا. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.50 نقط): محطة نووية بقدرة $900\\text{ MW}$ واستهلاك الأورانيوم $235$</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                يحدث في قلب مفاعل محطة نووية انشطار نواة الأورانيوم $ {}_{92}^{235}\\text{U}$ ($M = 235\\text{ g}\\cdot\\text{mol}^{-1}$) وفق المعادلة:<br/>
                $$ {}_{92}^{235}\\text{U} + {}_{0}^{1}n \\longrightarrow {}_{56}^{141}\\text{Ba} + {}_{Z}^{A}\\text{Kr} + 3\\,{}_{0}^{1}n$$
                <b>معطيات:</b> $m({}^{235}\\text{U}) = 234.9934\\text{ u}$؛ $m({}^{141}\\text{Ba}) = 140.8835\\text{ u}$؛ $m({}^{A}\\text{Kr}) = 91.9061\\text{ u}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>عيّن $A$ و $Z$ لنواة الكريبتون $\\text{Kr}$ بتطبيق قانونَي صودي. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                <li>احسب الحصيلة الطاقية $\\Delta E$ لهذا الانشطار بوحدة $\\text{MeV}$، ثم استنتج الطاقة المحررة $E_{\\text{lib}}$ لانشطار نواة واحدة بوحدة الجول ($\\text{J}$). <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>تزود المحطة الشبكة الكهربائية بقدرة $P_{\\text{élec}} = 900\\text{ MW}$ بمردود تحويل طاقي $\\eta = 36\\%$ طيلة مدة $\\Delta t = 30\\text{ jours}$. احسب الطاقة الكهربائية المنتجة $E_{\\text{élec}}$ ثم الطاقة النووية الإجمالية المستهلكة $E_{\\text{tot}}$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>استنتج كتلة الأورانيوم $235$ المستهلكة $m$ بالـ $\\text{kg}$ خلال هذه المدة، واذكر اثنين من تطبيقات النشاط الإشعاعي واثنين من أخطاره. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): مخطط الطاقة لتفتت $\\alpha$ والاندماج الشمسي</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    <b>الجزء الأول:</b> نعتبر التفتت التلقائي للبولونيوم: $ {}_{84}^{210}\\text{Po} \\longrightarrow {}_{82}^{206}\\text{Pb} + {}_{2}^{4}\\text{He}$. يمثل الشكل جانبه مخطط الطاقة المقرون بهذا التحول، حيث $E_\\ell({}^{210}\\text{Po}) = 1644.9\\text{ MeV}$ و $E_\\ell({}^{206}\\text{Pb}) = 1622.0\\text{ MeV}$ و $E_\\ell({}^{4}\\text{He}) = 28.30\\text{ MeV}$.
                  </p>
                </div>

                <!-- Inline SVG Diagram: Po-210 Alpha Energy Diagram -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamPhys5Diagram" viewBox="0 0 420 215" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <rect width="420" height="215" rx="12" fill="#020617"/>
                    <line x1="48" y1="196" x2="48" y2="20" stroke="#64748b" stroke-width="1.6"/>
                    <polygon points="44,22 48,12 52,22" fill="#64748b"/>
                    <foreignObject x="-14" y="10.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:10.08px;font-weight:700;" data-svg-math="E"></div></foreignObject>

                    <!-- Top Level: 84p + 126n -->
                    <line x1="82" y1="42" x2="368" y2="42" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,3"/>
                    <foreignObject x="169" y="17.1" width="112.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:9.6px;font-weight:700;" data-svg-math="84 p + 126 n"></div></foreignObject>

                    <!-- Initial Level: Po-210 -->
                    <line x1="82" y1="138" x2="196" y2="138" stroke="#22d3ee" stroke-width="2.6"/>
                    <foreignObject x="98" y="143.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="Po-210"></div></foreignObject>

                    <!-- Final Level: Pb-206 + He-4 -->
                    <line x1="226" y1="172" x2="368" y2="172" stroke="#34d399" stroke-width="2.6"/>
                    <foreignObject x="237" y="177.1" width="118.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="Pb-206 + He-4"></div></foreignObject>

                    <!-- Arrow Up +1644.9 -->
                    <line x1="138" y1="136" x2="138" y2="46" stroke="#fbbf24" stroke-width="2"/>
                    <foreignObject x="146" y="79.8" width="71.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="+1644.9"></div></foreignObject>

                    <!-- Arrow Down -1650.3 -->
                    <line x1="262" y1="44" x2="262" y2="168" stroke="#34d399" stroke-width="2"/>
                    <text x="270" y="108" fill="#6ee7b7" font-size="9.5" font-weight="bold" font-family="monospace">-1650.3</text>

                    <!-- Net Arrow -->
                    <line x1="348" y1="138" x2="348" y2="170" stroke="#f43f5e" stroke-width="2.2"/>
                    <text x="356" y="158" fill="#fda4af" font-size="9.5" font-weight="bold" font-family="monospace">DE?</text>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>انطلاقاً من مخطط الطاقة جانبه (وبالكتابة الصريحة للعلاقة بطاقات الربط)، حدّد قيمة $\\Delta E$ والطاقة المحررة $E_{\\text{lib}}$ لتفتت نواة بولونيوم واحدة. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                <li><b>الجزء الثاني (الاندماج الشمسي):</b> ينتج الهيليوم في قلب الشمس وفق التحول الإجمالي: $4\\,{}_{1}^{1}p \\longrightarrow {}_{2}^{4}\\text{He} + 2\\,{}_{+1}^{0}e$. علماً أن $m({}_{2}^{4}\\text{He}) = 4.00150\\text{ u}$، احسب بالكتل $\\Delta E$ ثم الطاقة المحررة بالـ $\\text{MeV}$ وبالجول. <span class="font-mono text-cyan-400 text-[11px]">(3.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-purple-500/30 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (4.50 نقط): الربط بين التناقص الإشعاعي والحصيلة الطاقية (الكوبالت 60)</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نستعمل منبعاً من الكوبالت المشع $ {}_{27}^{60}\\text{Co}$ ($t_{1/2} = 5.27\\text{ ans}$) الذي يتفتت إلى النيكل $ {}_{28}^{60}\\text{Ni}^*$ وفق طراز إشعاعي متبوع بإصدار $\\gamma$. تُعطى: $m({}^{60}\\text{Co}) = 59.91901\\text{ u}$ و $m({}^{60}\\text{Ni}) = 59.91544\\text{ u}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>تعرّف على الطراز الإشعاعي واكتب معادلة التفتت مع إظهار مرحلة فقدان الإثارة $\\gamma$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>احسب الحصيلة الطاقية $\\Delta E$ لتفتت نواة كوبالت $60$ واحدة بالـ $\\text{MeV}$ ثم الطاقة المحررة $E_{\\text{lib}}$ بالجول. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>عند اللحظة $t = 0$ يبلغ نشاط المنبع $a_0 = 4.00 \\times 10^{13}\\text{ Bq}$. احسب القدرة الحرارية البدئية $P_0 = a_0 \\cdot E_{\\text{lib}}$ بالواط ($\\text{W}$)، ثم استنتج قيمتها بعد مرور مدة $t = 10.54\\text{ ans}$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
              </ol>
            </div>
          </div>

          <!-- Collapsible Master Solution & Marking Scheme -->
          <div class="border border-amber-500/30 rounded-2xl overflow-hidden bg-slate-950/90 mt-6">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('phys5-master-solution', this);" class="w-full text-right p-4 sm:p-5 bg-gradient-to-r from-amber-500/20 via-slate-900 to-cyan-500/20 hover:from-amber-500/30 text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-between transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys5-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. النقص الكتلي $\\Delta m$ وطاقة الربط $E_\\ell$ (2.25 ن):</b><br/>
                  • <b>الكربون $ {}_{6}^{12}\\text{C}$ ($Z=6, N=6$):</b> $\\Delta m = 6(1.00728) + 6(1.00866) - 11.99671 = 0.09893\\text{ u} \\implies E_\\ell = 0.09893 \\times 931.5 \\approx 92.15\\text{ MeV}$.<br/>
                  • <b>الحديد $ {}_{26}^{56}\\text{Fe}$ ($Z=26, N=30$):</b> $\\Delta m = 26(1.00728) + 30(1.00866) - 55.92067 = 0.52841\\text{ u} \\implies E_\\ell = 0.52841 \\times 931.5 \\approx 492.21\\text{ MeV}$.<br/>
                  • <b>البزموت $ {}_{83}^{209}\\text{Bi}$ ($Z=83, N=126$):</b> $\\Delta m = 83(1.00728) + 126(1.00866) - 208.9344 = 1.7610\\text{ u} \\implies E_\\ell = 1.7610 \\times 931.5 \\approx 1640.4\\text{ MeV}$. <span class="text-emerald-400 font-mono">(2.25 ن)</span></p>
                  <p><b>2. طاقة الربط للنويدة $\\xi$ والترتيب (1.75 ن):</b><br/>
                  • $\\xi({}^{12}\\text{C}) = \\frac{92.15}{12} \\approx 7.68\\text{ MeV/nucl}$؛ $\\xi({}^{56}\\text{Fe}) = \\frac{492.21}{56} \\approx 8.79\\text{ MeV/nucl}$؛ $\\xi({}^{209}\\text{Bi}) = \\frac{1640.4}{209} \\approx 7.85\\text{ MeV/nucl}$.<br/>
                  • الترتيب التزايدي حسب الاستقرار (من الأقل استقراراً إلى الأكثر استقراراً): <b>$ {}_{6}^{12}\\text{C} \\lt {}_{83}^{209}\\text{Bi} \\lt {}_{26}^{56}\\text{Fe}$</b> (فرغم كبر $E_\\ell({}^{209}\\text{Bi})$ فالمعيار هو $\\xi$). <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. استغلال منحنى أستون (1.00 ن):</b> النوى الخفيفة ($A \\lt 40$) تحرر طاقة بـ<b>الاندماج</b>، والثقيلة ($A \\gt 190$) تحرر طاقة بـ<b>الانشطار</b>، لأن كل منهما ينقل النويات نحو منطقة الاستقرار الأقصى حيث ترتفع $\\xi$ وتنخفض الطاقة الكلية. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. تحديد الكريبتون بصودي (0.75 ن):</b> $92 + 0 = 56 + Z \\implies Z = 36$؛ و $235 + 1 = 141 + A + 3(1) \\implies A = 92$ (النواة هي $ {}_{36}^{92}\\text{Kr}$). <span class="text-emerald-400 font-mono">(0.75 ن)</span></p>
                  <p><b>2. الحصيلة $\\Delta E$ والطاقة المحررة (1.75 ن):</b><br/>
                  • $\\Delta m_{\\text{réac}} = 140.8835 + 91.9061 + 2(1.00866) - 234.9934 = -0.1865\\text{ u}$.<br/>
                  • $\\Delta E = -0.1865 \\times 931.5 \\approx -173.71\\text{ MeV}$.<br/>
                  • الطاقة المحررة: $E_{\\text{lib}} = |\\Delta E| = 173.71 \\times 1.6 \\times 10^{-13} \\approx 2.779 \\times 10^{-11}\\text{ J}$. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. الطاقة الكهربائية والإجمالية (1.50 ن):</b> $\\Delta t = 30 \\times 86400 = 2.592 \\times 10^6\\text{ s}$.<br/>
                  • $E_{\\text{élec}} = P_{\\text{élec}} \\cdot \\Delta t = 900 \\times 10^6 \\times 2.592 \\times 10^6 \\approx 2.333 \\times 10^{15}\\text{ J}$.<br/>
                  • $E_{\\text{tot}} = \\frac{E_{\\text{élec}}}{\\eta} = \\frac{2.333 \\times 10^{15}}{0.36} \\approx 6.480 \\times 10^{15}\\text{ J}$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. الكتلة المستهلكة والتطبيقات والأخطار (1.50 ن):</b><br/>
                  • عدد الانشطارات: $N = \\frac{E_{\\text{tot}}}{E_{\\text{lib}}} = \\frac{6.480 \\times 10^{15}}{2.779 \\times 10^{-11}} \\approx 2.332 \\times 10^{26}$ نواة.<br/>
                  • الكتلة: $m = \\frac{N \\cdot M}{N_A} = \\frac{2.332 \\times 10^{26} \\times 235}{6.02 \\times 10^{23}} \\approx 91.01\\text{ kg}$.<br/>
                  • تطبيقان: الطب النووي (العلاج الإشعاعي) وإنتاج الكهرباء/التأريخ؛ خطران: إتلاف الخلايا الحية وتلويث البيئة بنفايات مشعة طويلة العمر. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. استغلال مخطط الطاقة لتفتت $ {}_{84}^{210}\\text{Po}$ (2.00 ن):</b><br/>
                  من المخطط: $\\Delta E = +E_\\ell({}^{210}\\text{Po}) - \\left[E_\\ell({}^{206}\\text{Pb}) + E_\\ell({}^{4}\\text{He})\\right] = 1644.9 - (1622.0 + 28.30) = -5.40\\text{ MeV}$.<br/>
                  ومنه الطاقة المحررة: $E_{\\text{lib}} = |\\Delta E| = 5.40\\text{ MeV} = 5.40 \\times 1.6 \\times 10^{-13} = 8.64 \\times 10^{-13}\\text{ J}$. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>2. الحصيلة الطاقية للاندماج الشمسي (3.00 ن):</b><br/>
                  • $\\Delta m_{\\text{réac}} = m({}^{4}\\text{He}) + 2\\,m_e - 4\\,m_p = 4.00150 + 2(0.00055) - 4(1.00728) = -0.02652\\text{ u}$.<br/>
                  • $\\Delta E = -0.02652 \\times 931.5 \\approx -24.70\\text{ MeV} \\implies E_{\\text{lib}} = 24.70\\text{ MeV} = 24.70 \\times 1.6 \\times 10^{-13} \\approx 3.95 \\times 10^{-12}\\text{ J}$. <span class="text-emerald-400 font-mono">(3.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلتان وطراز التفتت (1.00 ن):</b> ارتفاع $Z$ من $27$ إلى $28$ مع ثبات $A = 60$ يوافق طراز <b>$\\beta^-$</b>:<br/>
                  $$ {}_{27}^{60}\\text{Co} \\longrightarrow {}_{28}^{60}\\text{Ni}^* + {}_{-1}^{0}e, \\qquad {}_{28}^{60}\\text{Ni}^* \\longrightarrow {}_{28}^{60}\\text{Ni} + \\gamma$$
                  <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. الحصيلة $\\Delta E$ والطاقة المحررة (1.75 ن):</b><br/>
                  • $\\Delta m_{\\text{réac}} = m({}^{60}\\text{Ni}) + m_e - m({}^{60}\\text{Co}) = 59.91544 + 0.00055 - 59.91901 = -0.00302\\text{ u}$.<br/>
                  • $\\Delta E = -0.00302 \\times 931.5 \\approx -2.813\\text{ MeV} \\implies E_{\\text{lib}} = 2.813 \\times 1.6 \\times 10^{-13} \\approx 4.501 \\times 10^{-13}\\text{ J}$. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. القدرة الحرارية وتناقصها عبر الزمن (1.75 ن):</b><br/>
                  • عند $t = 0$: $P_0 = a_0 \\cdot E_{\\text{lib}} = 4.00 \\times 10^{13} \\times 4.501 \\times 10^{-13} = 18.00\\text{ W}$ (لان $1\\text{ Bq} = 1\\text{ s}^{-1}$).<br/>
                  • عند $t = 10.54\\text{ ans} = 2\\,t_{1/2}$: ينخفض النشاط بعامل $2^2 = 4$ ($a(t) = a_0 / 4$)، ومنه <b>$P(2t_{1/2}) = \\frac{P_0}{4} = \\frac{18.00}{4} = 4.50\\text{ W}$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
