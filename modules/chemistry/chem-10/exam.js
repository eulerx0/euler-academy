window.EulerAcademy.registerExam('chem-10', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°10 Chimie (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°10 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°10 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في التحكم في تطور المجموعات الكيميائية: التقطير وانتقائية الحفاز، اصطناع إستر بأنهيدريد الحمض والمردود $r$، تصبن ثلاثي الإستر <code>1:3:3:1</code>، والتتبع بالمواصلة $\\sigma(t)$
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
            <b>توجيهات صارمة (2BAC PC):</b> نعطي الكتل المولية الذرية بوحدة $\\text{g}\\cdot\\text{mol}^{-1}$: $M(\\text{H})=1,\\; M(\\text{C})=12,\\; M(\\text{O})=16,\\; M(\\text{Na})=23$، والكتلة الحجمية للماء $\\rho_{\\text{eau}} = 1.00\\text{ g}\\cdot\\text{mL}^{-1}$. يُميَّز بدقة بين السهمين ($\\rightleftharpoons$) في الأسترة والسهم الواحد ($\\longrightarrow$) في تفاعل الأنهيدريد والتصبن، مع فحص المعاملات التناسبية قبل تحديد المتفاعل المحدّ!
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): التقطير المجزأ، إزاحة التوازن بنزع الإستر، وانتقائية الحفاز</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    لإنجاز أسترة حمض الإيثانويك ($T_{\\text{éb}} = 118^\\circ\\text{C}$) مع الميثانول ($T_{\\text{éb}} = 65^\\circ\\text{C}$)، نُركب في البداية حوجلة بها $0.25\\text{ mol}$ حمض و$0.20\\text{ mol}$ ميثانول مع حجر الخفاف، وبعد التسخين بالارتداد ننتقل إلى جهاز التقطير المجزأ جانبه لعزل إستر <b>إيثانوات الميثيل</b> ($M = 74\\text{ g/mol}$، $T_{\\text{éb}} = 57^\\circ\\text{C}$).
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>تعرّف على عناصر التركيب المرقمة <code>1</code>، <code>2</code>، <code>3</code>، <code>4</code> في الرسم، وحدّد دور حجر الخفاف واتجاه دخول الماء البارد في <code>3</code>. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>أي نوع كيميائي يُجمع أولاً عند <code>4</code> وما درجة الحرارة المقروءة على المحرار؟ فسّر لماذا يرفع عزله المستمر المردود $r$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>يمرّر بخار الإيثانول على الألومين $\\text{Al}_2\\text{O}_3$ ($350^\\circ\\text{C}$) فيعطي الإيثين $+\\text{H}_2\\text{O}$، وعلى النحاس $\\text{Cu}$ ($300^\\circ\\text{C}$) فيعطي الإيثانال $+\\text{H}_2$. ما دور الحفاز المبرز هنا؟ واذكر قاعدتي سلامة أساسيتين. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>إذا حُصِل تجريبياً على كتلة $m_{\\text{exp}} = 11.1\\text{ g}$ من إيثانوات الميثيل، حدّد المتفاعل المحدّ واحسب المردود $r$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: Fractional Distillation Setup -->
                <div id="svgCardExamChem10DistillationSetup" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-cyan-300 mb-1.5 text-center">التركيب التجريبي للتقطير المجزأ (Distillation fractionnée)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 200" class="w-full h-auto block" role="img" aria-label="Fractional distillation apparatus with labels 1 to 4">
                    <rect x="0" y="0" width="360" height="200" rx="10" fill="#050811" />

                    <!-- Chauffe-ballon + Ballon -->
                    <path d="M 46 160 L 106 160 L 112 184 L 40 184 Z" fill="#1e293b" stroke="#475569" stroke-width="1.4" />
                    <foreignObject x="26.5" y="165.5" width="99.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#f87171;font-size:6.91px;font-weight:700;" data-svg-math="\\text{Chauffe}-ballon"></div></foreignObject>
                    <circle cx="76" cy="144" r="22" fill="rgba(16,185,129,0.16)" stroke="#34d399" stroke-width="1.5" />
                    <path d="M 57 151 A 20 20 0 0 0 95 151 Z" fill="rgba(16,185,129,0.40)" />

                    <!-- Vigreux Column (Label 1) -->
                    <rect x="70" y="54" width="12" height="70" fill="rgba(148,163,184,0.10)" stroke="#94a3b8" stroke-width="1.3" />
                    <line x1="70" y1="72" x2="77" y2="75" stroke="#94a3b8" stroke-width="1" />
                    <line x1="82" y1="88" x2="75" y2="91" stroke="#94a3b8" stroke-width="1" />
                    <line x1="70" y1="104" x2="77" y2="107" stroke="#94a3b8" stroke-width="1" />
                    <circle cx="48" cy="88" r="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2" />
                    <text x="48" y="91" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">1</text>

                    <!-- Thermometer (Label 2) -->
                    <line x1="76" y1="22" x2="76" y2="54" stroke="#fbbf24" stroke-width="2" />
                    <circle cx="76" cy="54" r="3" fill="#f43f5e" />
                    <circle cx="102" cy="30" r="8" fill="#0f172a" stroke="#fbbf24" stroke-width="1.2" />
                    <text x="102" y="33" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">2</text>

                    <!-- Slanted Condenser (Label 3) -->
                    <line x1="82" y1="58" x2="262" y2="112" stroke="#cbd5e1" stroke-width="2.2" />
                    <path d="M 114 58 L 234 94 L 228 112 L 108 76 Z" fill="rgba(34,211,238,0.14)" stroke="#22d3ee" stroke-width="1.3" />
                    <circle cx="172" cy="58" r="8" fill="#0f172a" stroke="#22d3ee" stroke-width="1.2" />
                    <text x="172" y="61" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">3</text>
                    <!-- Water ports -->
                    <text x="234" y="132" fill="#22d3ee" font-size="7.2" font-family="monospace" text-anchor="middle">Entree eau</text>
                    <text x="108" y="50" fill="#fde68a" font-size="7.2" font-family="monospace" text-anchor="middle">Sortie</text>

                    <!-- Receiving Flask (Label 4) -->
                    <path d="M 272 126 L 284 126 L 302 182 L 254 182 Z" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.5" />
                    <path d="M 260 166 L 296 166 L 300 182 L 256 182 Z" fill="rgba(34,211,238,0.40)" />
                    <circle cx="322" cy="154" r="8" fill="#0f172a" stroke="#34d399" stroke-width="1.2" />
                    <text x="322" y="157" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">4</text>

                    <!-- Teb legend box -->
                    <rect x="210" y="16" width="142" height="44" rx="6" fill="#0f172a" stroke="#334155" stroke-width="1" />
                    <text x="218" y="30" fill="#cbd5e1" font-size="7.2" font-family="monospace">Ester: 57C | Alc: 65C</text>
                    <text x="218" y="42" fill="#cbd5e1" font-size="7.2" font-family="monospace">Eau: 100C | Acide: 118C</text>
                    <text x="218" y="54" fill="#fde68a" font-size="7.0" font-family="monospace">Pierre ponce ds ballon</text>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثاني (5.00 نقط): اصطناع بروبانوات الإيثيل باستعمال أنهيدريد البروبانويك</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                لتحضير الإستر $(E)$ <b>بروبانوات الإيثيل</b> ($M_E = 102\\text{ g/mol}$)، نمزج في حوجلة جافة تماماً كتلة $m_1 = 19.5\\text{ g}$ من <b>أنهيدريد البروبانويك</b> $(A)$ ($M_1 = 130\\text{ g/mol}$) مع حجم $V_2 = 11.6\\text{ mL}$ من الإيثانول $(B)$ ($M_2 = 46\\text{ g/mol}$، كثافته $d_2 = 0.79$). بعد التسخين بالارتداد والغسل والتقطير نحصل على كتلة تجريبية $m_{\\text{exp}}(E) = 13.46\\text{ g}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>اكتب معادلة التفاعل الحاصل بالصيغ نصف المنشورة، وسمِّ الناتج الثانوي المرافق لـ $(E)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>علّل منع دخول الماء إلى الحوجلة، واذكر احتياطَي السلامة المخبريين عند التعامل مع أنهيدريد الحمض. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>احسب الكميتين البدئيتين $n_0(A)$ و $n_0(B)$ وحدّد المتفاعل المحدّ ثم احسب الكتلة النظرية $m_{\\text{th}}(E)$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>احسب المردود التجريبي $r$، وفسّر علمياً سبب تفوقه على مردود الأسترة المباشرة انطلاقاً من حمض البروبانويك ($67\\%$). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثالث (5.50 نقط): تحضير صابون ستيارات الصوديوم (ثلاثي الستيارين) وبنيته الأمفيليكية</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نضع في حوجلة كتلة $m_0 = 26.7\\text{ g}$ من <b>ثلاثي الستيارين</b> (ثلاثي إستر صيغته $\\text{C}_{57}\\text{H}_{110}\\text{O}_6$ وكتلته المولية $M_0 = 890\\text{ g/mol}$، حيث $\\text{R} = \\text{C}_{17}\\text{H}_{35}-$)، ونضيف حجماً $V = 40.0\\text{ mL}$ من محلول هيدروكسيد الصوديوم تركيزه $C = 2.00\\text{ mol/L}$ و$25\\text{ mL}$ من الإيثانول. نسخن بالارتداد $30\\text{ min}$ ثم نصب الخليط في ماء مالح مشبع فترشَّح البلورات عبر <code>Büchner</code> فنحصل بعد التجفيف على $m_{\\text{exp}} = 20.81\\text{ g}$ من الصابون ($M_s = 306\\text{ g/mol}$).
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>اكتب معادلة التصبن مع تسمية الغليسيرول نظامياً وذكر المميزات التجريبية لهذا التحول. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>ما دور كل من: الإيثانول، التسخين بالارتداد، الماء المالح المشبع (التمليح)، والترشيح تحت الفراغ بـ <code>Büchner</code>؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>احسب $n_0(\\text{Tristéarine})$ و $n_0(\\text{HO}^-)$ وحدّد المتفاعل المحدّ بدقة، ثم احسب $m_{\\text{th}}$ والمردود $r$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>عيّن في أيون الستيارات $\\text{C}_{17}\\text{H}_{35}-\\text{COO}^-$ الجزء المحب للماء والجزء المحب للدهون، وفسّر فقدان فعاليته في الماء العسر ($\\text{Ca}^{2+}, \\text{Mg}^{2+}$) أو الوسط الحمضي. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الرابع (5.00 نقط): المسألة الحركية التوليفية — التتبع بالمواصلة $\\sigma(t)$ لحلمأة ميثانوات الميثيل</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    عند $t=0$ و$25^\\circ\\text{C}$، نحضّر خليطاً متفاعلاً حجمه $V = 100\\text{ mL}$ من مزج كميتين متساويتين $n_0 = 2.00\\times 10^{-3}\\text{ mol}$ من <b>ميثانوات الميثيل</b> ($\\text{H}-\\text{COO}-\\text{CH}_3$) ومن الصودا ($\\text{Na}^+ + \\text{HO}^-$).<br/>
                    نعطي الموصليات المولية الأيونية بوحدة $\\text{mS}\\cdot\\text{m}^2\\cdot\\text{mol}^{-1}$: $\\lambda_{\\text{Na}^+} = 5.0$، $\\lambda_{\\text{HO}^-} = 19.9$، $\\lambda_{\\text{HCOO}^-} = 5.5$. يوضح المنحنى جانبه تطور المواصلة $\\sigma(t)$ ومماسه عند $t=0$ المار بالمقارب $\\sigma_f = 210\\text{ mS/m}$ عند $\\tau = 8.0\\text{ min}$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>اكتب معادلة التفاعل وأنجز جدول التقدم مبيناً لماذا تتناقص المواصلة $\\sigma(t)$ دون أن تنعدم. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>أثبت العلاقة <bdi class="math-inline" dir="ltr">$x(t) = x_{\\max}\\cdot\\frac{\\sigma_0 - \\sigma(t)}{\\sigma_0 - \\sigma_f}$</bdi> وتحقق حسابياً من $\\sigma_0 = 498\\text{ mS/m}$ و $\\sigma_f = 210\\text{ mS/m}$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>حدّد قيمة $\\sigma(t_{1/2})$ واستخرج مبيانياً $t_{1/2}$؛ ثم اذكر كيف يتأثر كل من $t_{1/2}$ و $\\sigma_f$ عند التسخين. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>استغل المماس عند $t=0$ لحساب السرعة الحجمية البدئية للتفاعل $v_0$ بـ $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: sigma(t) curve with initial tangent hitting sigma_f=210 at t=8.0 min & t1/2=5.5 min -->
                <div id="svgCardExamChem10CondGraph" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-purple-300 mb-1.5 text-center">منحنى المواصلة $\\sigma(t)$ والمماس عند $t=0$ ($\\tau = 8.0\\text{ min}$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Conductivity curve sigma(t) during saponification">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="42" y1="158" x2="346" y2="158" stroke="#475569" stroke-width="1.3" />
                    <line x1="48" y1="22" x2="48" y2="168" stroke="#475569" stroke-width="1.3" />
                    <text x="348" y="149" fill="#94a3b8" font-size="9" font-family="monospace" text-anchor="end">t(min)</text>
                    <foreignObject x="53" y="15.4" width="93.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.64px;" data-svg-math="\\sigma (mS/m)"></div></foreignObject>

                    <!-- Y scale: 0 -> y=158, 498 -> y=34 (dy = 124/498 ~ 0.249 px/(mS/m)) -->
                    <!-- sigma_0=498 (y=34), sigma(t1/2)=354 (y=69.9), sigma_f=210 (y=105.7) -->
                    <text x="42" y="37" fill="#67e8f9" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">498</text>
                    <text x="42" y="73" fill="#fde68a" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">354</text>
                    <text x="42" y="109" fill="#c084fc" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">210</text>
                    <text x="42" y="161" fill="#94a3b8" font-size="8" font-family="monospace" text-anchor="end">0</text>

                    <!-- X scale: 0 -> x=48, 30 min -> x=328 (dx = 280/30 = 9.333 px/min) -->
                    <!-- t1/2 = 5.55 min -> x=99.8; tau = 8.0 min -> x=122.7; t=20 -> x=234.7 -->
                    <!-- Asymptote sigma_f = 210 -->
                    <line x1="48" y1="105.7" x2="328" y2="105.7" stroke="#c084fc" stroke-width="1.3" stroke-dasharray="5,3" />

                    <!-- Half-reaction dashed guides -->
                    <line x1="48" y1="69.9" x2="99.8" y2="69.9" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3,3" />
                    <line x1="99.8" y1="69.9" x2="99.8" y2="158" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3,3" />
                    <text x="95" y="170" fill="#fde68a" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">5.5</text>

                    <!-- Initial tangent from (0,498) [48, 34] to (8.0, 210) [122.7, 105.7] -->
                    <line x1="48" y1="34" x2="122.7" y2="105.7" stroke="#34d399" stroke-width="1.6" stroke-dasharray="4,2" />
                    <line x1="122.7" y1="105.7" x2="122.7" y2="158" stroke="#34d399" stroke-width="0.9" stroke-dasharray="2,3" />
                    <text x="128" y="170" fill="#6ee7b7" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">8.0</text>
                    <text x="195" y="170" fill="#94a3b8" font-size="8" font-family="monospace" text-anchor="middle">15</text>
                    <text x="290" y="170" fill="#94a3b8" font-size="8" font-family="monospace" text-anchor="middle">25</text>

                    <!-- Decay Curve: sigma(t) = 210 + 288 * exp(-t/8) -->
                    <path d="M 48 34 C 72 56, 98 78, 138 92 C 178 102, 238 105, 326 105.6" fill="none" stroke="#22d3ee" stroke-width="2.4" />
                    <circle cx="99.8" cy="69.9" r="3.5" fill="#fbbf24" stroke="#ffffff" stroke-width="1" />
                    <circle cx="122.7" cy="105.7" r="3" fill="#34d399" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('chem10-master-solution', this);" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="chem10-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. عناصر التركيب والتوصيل (1.25 ن):</b><br/>
                  • <code>1</code>: <b>عمود التقطير المجزأ (عمود فغرو <code>Colonne de Vigreux</code>)</b>؛ <code>2</code>: <b>محرار (<code>Thermomètre</code>)</b>؛ <code>3</code>: <b>مكثف مائل (<code>Réfrigérant droit</code>)</b>؛ <code>4</code>: <b>إرلينماير/حوجلة الاستقبال (<code>Erlenmeyer</code>)</b>.<br/>
                  • دور <b>حجر الخفاف</b>: تنظيم الغليان ومنع تشكل فقاعات عنيفة. ويدخل الماء البارد من <b>الأسفل</b> (الفتحة السفلى) ويخرج من <b>الأعلى</b> لضمان امتلاء المكثف وتبريد فعال للأبخرة. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. النوع المقطّر أولاً وتعليل رفع المردود (1.25 ن):</b><br/>
                  • يُجمع أولاً <b>إيثانوات الميثيل</b> عند درجة الحرارة الثابتة <b>$57^\\circ\\text{C}$</b> لأنه الأكثر تطايراً (أدنى درجة غليان).<br/>
                  • استمرار تقطير الإستر يخفض كميته في الوسط فينخفض $Q_r$ ليصبح دائماً $Q_r \\lt K$، مما يزيح التوازن باستمرار في المنحى المباشر ويرفع المردود $r$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. دور الحفاز وقواعد السلامة (1.00 ن):</b><br/>
                  • يبرز المثال <b>الدور الانتقائي للحفاز (<code>Sélectivité</code>)</b>: يوجّه نفس المتفاعل نحو تفاعل محدد ($\\text{Al}_2\\text{O}_3$ للبتر، $\\text{Cu}$ لانتزاع الهيدروجين).<br/>
                  • قواعد السلامة: استعمال <b>مسخن الحوجلة (<code>Chauffe-ballon</code>)</b> بدل لهب مباشر، العمل تحت <b>الغطاء الشافط (<code>Hotte</code>)</b>، وارتداء النظارات والقفازات. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>4. حساب المردود (1.00 ن):</b><br/>
                  • المتفاعل المحدّ هو الميثانول ($0.20\\text{ mol} \\lt 0.25\\text{ mol} \\implies x_{\\max} = 0.20\\text{ mol}$).<br/>
                  • الكتلة النظرية: $m_{\\text{th}} = 0.20 \\times 74 = 14.8\\text{ g} \\implies r = \\frac{11.1}{14.8} =$ <b>$0.750 = 75.0\\%$</b>! <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. معادلة التفاعل واسم الناتج الثانوي (1.25 ن):</b><br/>
                  $$\\text{CH}_3-\\text{CH}_2-\\text{CO}-\\text{O}-\\text{CO}-\\text{CH}_2-\\text{CH}_3 + \\text{CH}_3-\\text{CH}_2-\\text{OH} \\longrightarrow \\text{CH}_3-\\text{CH}_2-\\text{COO}-\\text{CH}_2-\\text{CH}_3 + \\text{CH}_3-\\text{CH}_2-\\text{COOH}$$
                  الناتج الثانوي هو <b>حمض البروبانويك (<code>Acide propanoïque</code>)</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. منع الماء واحتياطات السلامة (1.00 ن):</b><br/>
                  • يُمنع وجود الماء لأنه يتفاعل مع أنهيدريد الحمض بعنف ويُحلمئه إلى حمض البروبانويك مفسداً التفاعل.<br/>
                  • العمل تحت الغطاء الشافط + نظارات واقية وقفازات لأن أنهيدريد الحمض آكال ومهيّج للعينين والمسالك التنفسية. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>3. كميات المادة والمحدّ و $m_{\\text{th}}(E)$ (1.50 ن):</b><br/>
                  • $n_0(A) = \\frac{19.5}{130} = \\mathbf{0.150\\text{ mol}}$؛ و $n_0(B) = \\frac{d_2\\rho_{\\text{eau}}V_2}{M_2} = \\frac{0.79 \\times 1.00 \\times 11.6}{46} \\approx \\mathbf{0.199\\text{ mol}}$.<br/>
                  • بما أن $n_0(A) \\lt n_0(B)$ والمعاملات $1:1$، فإن <b>أنهيدريد البروبانويك $(A)$ هو المتفاعل المحدّ</b> و $x_{\\max} = 0.150\\text{ mol}$.<br/>
                  • الكتلة النظرية للإستر: $m_{\\text{th}}(E) = 0.150 \\times 102 =$ <b>$15.30\\text{ g}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. المردود $r$ والتعليل (1.25 ن):</b><br/>
                  • $r = \\frac{13.46}{15.30} \\approx$ <b>$0.880 = 88.0\\%$</b>.<br/>
                  • تفوقه لأن تفاعل الأنهيدريد مع الكحول <b>سريع وكلي</b> ولا ينتج الماء فلا تحدث حلمأة عكسية (الضياع المتبقي ناتج فقط عن الغسل والتقطير). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثالث (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. معادلة التصبن والغليسيرول ومميزات التفاعل (1.25 ن):</b><br/>
                  $$\\text{Tristéarine}(\\text{C}_{57}\\text{H}_{110}\\text{O}_6) + 3\\,(\\text{Na}^+ + \\text{HO}^-) \\longrightarrow 3\\,(\\text{C}_{17}\\text{H}_{35}-\\text{COO}^- + \\text{Na}^+) + \\text{CH}_2\\text{OH}-\\text{CHOH}-\\text{CH}_2\\text{OH}$$
                  الاسم النظامي للغليسيرول: <b>بروبان-1،2،3-تريول (<code>Propan-1,2,3-triol</code>)</b>؛ التفاعل <b>بطيء وكلي ($\\longrightarrow$)</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. أدوار مراحل البروتوكول (1.25 ن):</b><br/>
                  • <b>الإيثانول:</b> مذيب مشترك لمجانسة المتفاعلين دون مشاركة في التفاعل. • <b>التسخين بالارتداد:</b> تسريع التفاعل دون ضياع الإيثانول.<br/>
                  • <b>التمليح بـ $\\text{NaCl}$ المشبع:</b> ترسيب الصابون لقلة ذوبانيته في الماء المالح. • <b><code>Büchner</code>:</b> ترشيح سريع وتجفيف البلورات تحت الفراغ. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. الفحص الستكيومتري والمردود (1.75 ن):</b><br/>
                  • $n_0(\\text{Tristéarine}) = \\frac{26.7}{890} = \\mathbf{0.030\\text{ mol}}$؛ و $n_0(\\text{HO}^-) = 2.00 \\times 0.040 = \\mathbf{0.080\\text{ mol}}$.<br/>
                  • نقارن: $\\frac{n_0(\\text{HO}^-)}{3} = \\frac{0.080}{3} \\approx \\mathbf{0.0267\\text{ mol}} \\lt n_0(\\text{Tristéarine}) = 0.030\\text{ mol}$! إذن <b>أيونات $\\text{HO}^-$ (الصودا) هي المتفاعل المحدّ</b> ($x_{\\max} = \\frac{0.080}{3}\\text{ mol}$).<br/>
                  • $n_{\\text{th}}(\\text{savon}) = 3\\,x_{\\max} = 0.080\\text{ mol} \\implies m_{\\text{th}} = 0.080 \\times 306 =$ <b>$24.48\\text{ g}$</b>؛ والمردود <b>$r = \\frac{20.81}{24.48} = 85.0\\%$</b>! <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>4. البنية الأمفيليكية وفقدان الفعالية (1.25 ن):</b><br/>
                  • الرأس $-\\text{COO}^-$ <b>محب للماء (<code>Hydrophile</code>)</b> والذيل $-\\text{C}_{17}\\text{H}_{35}$ <b>كاره للماء ومحب للدهون (<code>Hydrophobe / Lipophile</code>)</b>.<br/>
                  • في الماء العسر يترسب مع $\\text{Ca}^{2+}, \\text{Mg}^{2+}$ على شكل $(\\text{RCOO})_2\\text{Ca}$؛ وفي الوسط الحمضي يكتسب $\\text{H}^+$ متحولاً إلى الحمض غير الذواب $\\text{R}-\\text{COOH}$ فيزول رغوه ومفعوله المنظف. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة الحركية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلة وتناقص $\\sigma(t)$ (1.25 ن):</b><br/>
                  $\\text{H}-\\text{COO}-\\text{CH}_3 + \\text{HO}^- \\longrightarrow \\text{H}-\\text{COO}^- + \\text{CH}_3-\\text{OH}$.<br/>
                  تتناقص $\\sigma(t)$ لأن كل أيون $\\text{HO}^-$ ذا موصلية كبيرة ($19.9$) يُعوَّض بأيون ميثانوات $\\text{HCOO}^-$ ذي موصلية أصغر ($5.5$)؛ ولا تنعدم المواصلة نهائياً لبقاء الأيونات المتفرجة $\\text{Na}^+$ وأيونات $\\text{HCOO}^-$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. برهان $x(t)$ وحساب $\\sigma_0$ و $\\sigma_f$ (1.50 ن):</b><br/>
                  • $C = \\frac{n_0}{V} = \\frac{2.00\\times 10^{-3}}{0.100} = 2.00\\times 10^{-2}\\text{ mol/L} = 20.0\\text{ mol/m}^3$ و $x_{\\max} = 2.00\\times 10^{-3}\\text{ mol}$.<br/>
                  • $\\sigma(t) = \\lambda_{\\text{Na}^+}C + \\lambda_{\\text{HO}^-}\\left(C - \\frac{x}{V}\\right) + \\lambda_{\\text{HCOO}^-}\\frac{x}{V} = \\sigma_0 - (\\lambda_{\\text{HO}^-} - \\lambda_{\\text{HCOO}^-})\\frac{x(t)}{V}$.<br/>
                  عند التفاعل الكلي: $\\sigma_0 - \\sigma_f = (\\lambda_{\\text{HO}^-} - \\lambda_{\\text{HCOO}^-})\\frac{x_{\\max}}{V}$؛ وبقسمة التعبيرين: <b>$x(t) = x_{\\max}\\cdot\\frac{\\sigma_0 - \\sigma(t)}{\\sigma_0 - \\sigma_f}$</b>.<br/>
                  • التحقق: $\\sigma_0 = (5.0+19.9)\\times 20.0 =$ <b>$498\\text{ mS/m}$</b>؛ و $\\sigma_f = (5.0+5.5)\\times 20.0 =$ <b>$210\\text{ mS/m}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. زمن نصف التفاعل وأثر الحرارة (1.00 ن):</b><br/>
                  • عند $t_{1/2}$ ($x = \\frac{x_{\\max}}{2}$): $\\sigma(t_{1/2}) = \\frac{\\sigma_0 + \\sigma_f}{2} = \\frac{498 + 210}{2} =$ <b>$354\\text{ mS/m}$</b>؛ وبإسقاطها مبيانياً نجد <b>$t_{1/2} \\approx 5.5\\text{ min}$</b>.<br/>
                  • عند التسخين يتسارع التفاعل فيتناقص $t_{1/2}$، بينما ترتفع الموصلية الأيونية النهائية $\\sigma_f$ قليلاً لازدياد $\\lambda_i^\\circ$ مع الحرارة (ثبات $x_f = x_{\\max}$ لأن التفاعل كلي!). <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>4. السرعة الحجمية البدئية $v_0$ (1.25 ن):</b><br/>
                  $$\\left(\\frac{d\\sigma}{dt}\\right)_0 = \\frac{210 - 498}{8.0 - 0} = -36.0\\text{ mS}\\cdot\\text{m}^{-1}\\cdot\\text{min}^{-1}$$
                  $$v_0 = \\frac{1}{V}\\left(\\frac{dx}{dt}\\right)_0 = -\\frac{x_{\\max}}{V(\\sigma_0 - \\sigma_f)}\\left(\\frac{d\\sigma}{dt}\\right)_0 = \\frac{2.00\\times 10^{-3}}{0.100 \\times 288}\\times 36.0 = \\mathbf{2.50\\times 10^{-3}\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}}$$ <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
