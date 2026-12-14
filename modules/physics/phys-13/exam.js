window.EulerAcademy.registerExam('phys-13', `

        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/30 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold mb-2">
                <span>🏆</span>
                <span>الفرض المحروس الشامل N°13 — معيار د. الرياح والوطني (20 / 20 نقطة)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">دوران جسم صلب حول محور ثابت (الكينيماتيك، RFD، والمجموعات الميكانيكية المقترنة)</h3>
              <p class="text-xs text-slate-400 mt-1">المدة المقترحة: ساعتان — يُفرض تعليل انعدام عزوم القوى القاطعة للمحور $(\\Delta)$ والتحقق التام من الوحدات في النظام العالمي $\\mathrm{SI}$.</p>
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
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (5.00 نقط): الكينيماتيك الدوراني من مبيان $\\dot{\\theta}(t)$ ومركبتا التسارع في فريني</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    يدور قرص متجانس شعاعه $r = 0.20\\text{ m}$ حول محور أفقي ثابت $(\\Delta)$ انطلاقاً من السكون عند $t = 0$ ($\\theta_0 = 0$). يمثل الشكل جانبه تغيرات سرعته الزاوية $\\dot{\\theta}(t)$ خلال ثلاث مراحل متتالية حتى التوقف التام عند $t = 12.0\\text{ s}$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد طبيعة حركة القرص في كل مجال زمني، ثم احسب التسارع الزاوي $\\ddot{\\theta}_1$ في $[0, 4.0\\text{ s}]$ واكتب المعادلتين الزمنيتين $\\dot{\\theta}(t)$ و $\\theta(t)$ خلال هذه المرحلة. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>عند اللحظة $t = 2.0\\text{ s}$، احسب السرعة الخطية $v_M$ ومركبتي التسارع $(a_T, a_N)$ ومنظم متجهة التسارع الكلي $\\|\\vec{a}_M\\|$ لنقطة $M$ من محيط القرص. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>في المرحلة الثانية $[4.0\\text{ s}, 8.0\\text{ s}]$، بيّن لماذا $\\vec{a}_M \\neq \\vec{0}$ رغم انعدام $a_T$، واحسب قيمة التسارع عندئذ. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب التسارع الزاوي $\\ddot{\\theta}_3$ في مرحلة التباطؤ $[8.0\\text{ s}, 12.0\\text{ s}]$، ثم حدّد الزاوية الكلية $\\theta_{\\text{tot}}$ وعدد الدورات الكلي $n$ المنجز خلال الثواني الاثنتي عشرة. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: Trapezoidal omega(t) graph -->
                <div id="svgCardExamPhys13ThetaDotGraph" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-cyan-300 mb-1.5 text-center">مبيان تغيرات السرعة الزاوية $\\dot{\\theta}(t)$ بدلالة الزمن</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Trapezoidal angular velocity graph rising from 0 to 10 rad/s in 4s, staying constant until 8s, then decelerating to 0 at 12s">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="48" y1="152" x2="332" y2="152" stroke="#64748b" stroke-width="1.3" />
                    <line x1="48" y1="24" x2="48" y2="160" stroke="#64748b" stroke-width="1.3" />

                    <!-- Trapezoid shaded fill -->
                    <polygon points="48,152 128,52 208,52 288,152" fill="rgba(34,211,238,0.12)" />
                    <!-- Curve -->
                    <polyline points="48,152 128,52 208,52 288,152" fill="none" stroke="#22d3ee" stroke-width="2.4" stroke-linejoin="round" />

                    <!-- Guides -->
                    <line x1="48" y1="52" x2="128" y2="52" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />
                    <line x1="128" y1="52" x2="128" y2="152" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />
                    <line x1="208" y1="52" x2="208" y2="152" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />

                    <circle cx="128" cy="52" r="3.2" fill="#34d399" />
                    <circle cx="208" cy="52" r="3.2" fill="#fbbf24" />
                    <circle cx="288" cy="152" r="3.2" fill="#fb7185" />

                    <foreignObject x="56" y="15.1" width="104.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.87px;font-weight:700;" data-svg-math="\\dot{\\theta} (rad/s)"></div></foreignObject>
                    <text x="42" y="55" fill="#67e8f9" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="end">10</text>
                    <text x="42" y="155" fill="#cbd5e1" font-size="8" font-family="monospace" text-anchor="end">0</text>
                    <text x="128" y="168" fill="#6ee7b7" font-size="8" font-family="monospace" text-anchor="middle">4</text>
                    <text x="208" y="168" fill="#fde68a" font-size="8" font-family="monospace" text-anchor="middle">8</text>
                    <text x="288" y="168" fill="#fda4af" font-size="8" font-family="monospace" text-anchor="middle">12</text>
                    <text x="334" y="168" fill="#cbd5e1" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="end">t(s)</text>

                    <foreignObject x="109.5" y="99.8" width="117.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a5f3fc;font-size:7.68px;font-weight:700;" data-svg-math="\\text{Aire} = \\text{theta}_{tot}"></div></foreignObject>
                    <text x="80" y="88" fill="#6ee7b7" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="end">Phase 1</text>
                    <foreignObject x="128" y="31.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.49px;font-weight:700;" data-svg-math="\\ddot{\\theta}=0"></div></foreignObject>
                    <text x="260" y="88" fill="#fda4af" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="start">Phase 3</text>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الثاني (5.00 نقط): ديناميك الدوران من مرحلتين — تعيين عزم القصور $J_{\\Delta}$ ومزدوجة الاحتكاك $\\mathcal{M}_f$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>
                  نعتبر أسطوانة متجانسة $(C)$ شعاعها $R = 0.20\\text{ m}$ وعزم قصورها $J_{\\Delta}$ قابلة للدوران حول محورها الأفقي الثابت $(\\Delta)$. عند $t = 0$ نطبق على محيطها بواسطة خيط ملفوف قوة مماسية ثابتة شدتها $F = 6.00\\text{ N}$ فتنطلق من السكون بتسارع زاوي ثابت $\\ddot{\\theta}_1 = 4.00\\text{ rad}\\cdot\\text{s}^{-2}$ بوجود مزدوجة احتكاك ثابتة عزمها $\\mathcal{M}_f \\lt 0$ بالمحور.<br/>
                  عند اللحظة $t_1 = 5.0\\text{ s}$ ينفصل الخيط عن الأسطوانة، فتستمر في الدوران ثم تتوقف نهائياً بعد إنجاز عدد دورات $n_2 = \\frac{50}{\\pi}\\text{ tours}$ منذ لحظة الانفصال.
                </p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>اجرد القوى المؤثرة على الأسطوانة خلال المرحلة الأولى، وبتطبيق RFD أثبت العلاقة $\\ddot{\\theta}_1 = \\frac{F \\cdot R - |\\mathcal{M}_f|}{J_{\\Delta}}$ (علّل انعدام عزمي الوزن ورد فعل المحور). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>احسب السرعة الزاوية $\\dot{\\theta}_1$ عند $t_1 = 5.0\\text{ s}$، ثم استنتج التسارع الزاوي $\\ddot{\\theta}_2$ خلال المرحلة الثانية بعد انفصال الخيط. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>باستغلال معادلتي RFD للمرحلتين، أوجد القيمتين العدديتين لعزم القصور $J_{\\Delta}$ ولمزدوجة الاحتكاك $\\mathcal{M}_f$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>علماً أن $J_{\\Delta} = \\frac{1}{2}MR^2$، احسب كتلة الأسطوانة $M$ والمدة الزمنية $\\Delta t_2$ المستغرقة لتوقفها خلال المرحلة الثانية. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                </ol>
              </div>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثالث (5.00 نقط): مجموعة مقترنة على مستوى مائل باحتكاك (جسم $S$ في إزاحة + بكرة $C$ في دوران)</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    ينزلق جسم صلب $(S)$ كتلته $m = 0.80\\text{ kg}$ نحو الأسفل فوق سكة مائلة بزاوية $\\alpha = 30^\\circ$ عن الأفقي بوجود قوة احتكاك ثابتة شدتها $f = 0.40\\text{ N}$. يرتبط $(S)$ بخيط غير مدود مهمل الكتلة وموازٍ للمستوى المائل يلتف دون انزلاق حول مجرى بكرة $(C)$ شعاعها $r = 0.10\\text{ m}$ وعزم قصورها $J_{\\Delta} = 4.0 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$ (الاحتكاك بالمحور مهمل، $g = 10\\text{ m}\\cdot\\text{s}^{-2}$). تنطلق المجموعة من السكون عند $t = 0$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>بتطبيق القانون الثاني لنيوتن على $(S)$، عبّر عن شدة توتر الخيط $T$ بدلالة $m, g, \\alpha, f$ والتسارع الخطي $a$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>بتطبيق RFD على البكرة $(C)$ واستثمار شروط الربط، أثبت تعبير التسارع الزاوي $\\ddot{\\theta} = \\frac{(mg\\sin\\alpha - f)\\,r}{J_{\\Delta} + m r^2}$ ثم احسب $\\ddot{\\theta}$ و $a$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>استنتج شدة توتر الخيط $T$، ثم احسب منظم رد فعل السطح المائل $R$ على الجسم $(S)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب المسافة المقطوعة $d$ والمدة الزمنية $\\Delta t$ اللازمة لتبلغ البكرة سرعة زاوية $\\dot{\\theta} = 36.0\\text{ rad}\\cdot\\text{s}^{-1}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: Inclined Plane + Pulley at summit -->
                <div id="svgCardExamPhys13InclinedPulley" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-amber-300 mb-1.5 text-center">جسم $(S)$ على مستوى مائل ($\\alpha=30^\\circ$) مرتبط ببكرة $(C)$</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Inclined plane at 30 degrees with block S sliding downward connected by string parallel to incline to rotating pulley C at top">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <!-- Inclined plane base & slope -->
                    <polygon points="38,160 250,160 250,54" fill="rgba(30,41,59,0.55)" stroke="#64748b" stroke-width="1.5" />
                    <!-- Pulley C at top right (264, 58), radius 20 -->
                    <circle cx="264" cy="58" r="20" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" stroke-width="2" />
                    <circle cx="264" cy="58" r="3" fill="#fbbf24" />
                    <!-- Rotated sliding block S on slope centered at (130, 114) -->
                    <g transform="translate(130, 114) rotate(-26.56)">
                      <rect x="-18" y="-22" width="36" height="22" rx="3" fill="#1e293b" stroke="#22d3ee" stroke-width="1.6" />
                    </g>
                    <!-- Parallel string from block upper edge (141, 96) to pulley upper rim (255, 40) -->
                    <line x1="141" y1="96" x2="255" y2="40" stroke="#e2e8f0" stroke-width="1.5" />
                    <!-- Tension vector T along string -->
                    <line x1="141" y1="96" x2="188" y2="73" stroke="#fbbf24" stroke-width="2.1" />
                    <!-- Weight vector P downward from block -->
                    <line x1="125" y1="104" x2="125" y2="146" stroke="#fb7185" stroke-width="2.1" />
                    <!-- Normal & friction arrows -->
                    <line x1="125" y1="104" x2="108" y2="70" stroke="#34d399" stroke-width="1.8" />
                    <line x1="125" y1="104" x2="152" y2="90" stroke="#a78bfa" stroke-width="1.6" />
                    <!-- Downward x(+) axis -->
                    <line x1="76" y1="125" x2="46" y2="140" stroke="#94a3b8" stroke-width="1.4" />

                    <foreignObject x="88" y="98.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#f8fafc;font-size:7.87px;font-weight:700;" data-svg-math="S"></div></foreignObject>
                    <foreignObject x="152" y="54.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="T"></div></foreignObject>
                    <foreignObject x="66" y="132.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:7.87px;font-weight:700;" data-svg-math="P"></div></foreignObject>
                    <text x="103" y="67" fill="#6ee7b7" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">RN</text>
                    <foreignObject x="160" y="72.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#c4b5fd;font-size:7.49px;font-weight:700;" data-svg-math="f"></div></foreignObject>
                    <foreignObject x="-8" y="122.8" width="50.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.68px;font-weight:700;" data-svg-math="x(+)"></div></foreignObject>
                    <foreignObject x="88" y="142.8" width="70.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="\\alpha =30"></div></foreignObject>
                    <foreignObject x="272" y="43.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.87px;font-weight:700;" data-svg-math="C (r, J)"></div></foreignObject>
                    <foreignObject x="266.5" y="96.5" width="87.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.3px;" data-svg-math="m = 0.80 kg"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.00 pts - Synthese) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">المسألة التوليفية الرابعة (5.00 نقط): رافعة بكتلتين $(m_1, m_2)$ وبكرة حقيقية باحتكاك — إثبات $T_1 \\neq T_2$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>نمرر خيطاً غير مدود مهمل الكتلة دون انزلاق على مجرى بكرة أسطوانية متجانسة $(C)$ كتلتها $M = 2.00\\text{ kg}$ وشعاعها $r = 0.25\\text{ m}$ ($J_{\\Delta} = \\frac{1}{2}M r^2$). نعلق بطرفي الخيط كتلتين $m_1 = 2.50\\text{ kg}$ و $m_2 = 1.50\\text{ kg}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$). عند حركة الدوران، يخضع محور البكرة لمزدوجة احتكاك ثابتة عزمها المقاوم $|\\mathcal{M}_f| = 0.50\\text{ N}\\cdot\\text{m}$. تتحرر المجموعة من السكون ($t = 0$).</p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>حدّد منحى الحركة مع تعليل إمكانية الإقلاع ($m_1 g r - m_2 g r \\gt |\\mathcal{M}_f|$)، ثم عبّر عن توتري الخيط $T_1$ و $T_2$ بتطبيق القانون الثاني لنيوتن على $(S_1)$ و $(S_2)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>بتطبيق RFD على البكرة $(C)$، أثبت التعبير الحرفي للتسارع $a = \\frac{(m_1 - m_2)g - \\frac{|\\mathcal{M}_f|}{r}}{m_1 + m_2 + \\frac{1}{2}M}$ ثم احسب $a$ و $\\ddot{\\theta}$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>احسب شدتي التوتر $T_1$ و $T_2$ وفسّر فيزيائياً لماذا <b>$T_1 \\neq T_2$</b> (قارن بحالة بكرة مهملة الكتلة بدون احتكاك). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>توجد الكتلة $(S_1)$ بدئياً على ارتفاع $h = 3.20\\text{ m}$ فوق الأرض. احسب مدة السقوط $\\Delta t$ ومنظم سرعتها $v_f$ لحظة ملامسة الأرض. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                </ol>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('phys13-master-solution', this);" aria-expanded="false" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys13-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. طبيعة الحركة ومعادلتا $[0, 4.0\\text{ s}]$ (1.25 ن):</b> في $[0, 4.0\\text{ s}]$ دوران متسارع بانتظام؛ في $[4.0, 8.0\\text{ s}]$ دوران منتظم؛ في $[8.0, 12.0\\text{ s}]$ دوران متباطئ بانتظام.<br/>
                  <b>$\\ddot{\\theta}_1 = \\frac{10.0 - 0}{4.0} = 2.50\\text{ rad}\\cdot\\text{s}^{-2}$</b>، ومنه: <b>$\\dot{\\theta}(t) = 2.50\\,t$</b> و <b>$\\theta(t) = 1.25\\,t^2$</b> ($\\theta(4) = 20.0\\text{ rad}$). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. السرعة والتسارع عند $t = 2.0\\text{ s}$ ($r = 0.20\\text{ m}$) (1.25 ن):</b> $\\dot{\\theta}(2) = 5.00\\text{ rad/s} \\implies$ <b>$v_M = 0.20 \\times 5.00 = 1.00\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                  $a_T = 0.20 \\times 2.50 = 0.50\\text{ m}\\cdot\\text{s}^{-2}$ و $a_N = 0.20 \\times 5.00^2 = 5.00\\text{ m}\\cdot\\text{s}^{-2}$، ومنه: <b>$\\|\\vec{a}_M\\| = \\sqrt{0.50^2 + 5.00^2} = \\sqrt{25.25} \\approx 5.025\\text{ m}\\cdot\\text{s}^{-2}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. المرحلة الثانية $[4.0, 8.0\\text{ s}]$ (1.25 ن):</b> رغم كون $a_T = r\\ddot{\\theta} = 0$ لأن $\\dot{\\theta} = 10.0\\text{ rad/s}$ ثابتة، تظل متجهة السرعة متغيرة الاتجاه لذا لا تنعدم المركبة المنظمية: <b>$\\|\\vec{a}_M\\| = a_N = 0.20 \\times 10.0^2 = 20.0\\text{ m}\\cdot\\text{s}^{-2}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. التباطؤ والزاوية الكلية (1.25 ن):</b> $\\ddot{\\theta}_3 = \\frac{0 - 10.0}{12.0 - 8.0} =$ <b>$-2.50\\text{ rad}\\cdot\\text{s}^{-2}$</b>.<br/>
                  مساحة شبه المنحرف (أو مجموع المراحل: $20.0 + 40.0 + 20.0$): <b>$\\theta_{\\text{tot}} = \\frac{(12.0 + 4.0) \\times 10.0}{2} = 80.0\\text{ rad}$</b>، أي <b>$n = \\frac{80.0}{2\\pi} \\approx 12.73\\text{ tours}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-purple-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. تطبيق RFD في المرحلة 1 (1.25 ن):</b> تخضع الأسطوانة لوزنها $\\vec{P}$ ورد فعل المحور $\\vec{R}$ (عزماهما منعدمان لتقاطع خطي تأثيرهما مع محور الدوران $\\Delta$)، ولقوة الشد $\\vec{F}$ (عزمها $+F\\cdot R$) ومزدوجة الاحتكاك $\\mathcal{M}_f = -|\\mathcal{M}_f|$:<br/>
                  $$F\\cdot R - |\\mathcal{M}_f| = J_{\\Delta}\\,\\ddot{\\theta}_1 \\implies \\ddot{\\theta}_1 = \\frac{F\\cdot R - |\\mathcal{M}_f|}{J_{\\Delta}}$$
                  <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. المرحلة 2 بعد انفصال الخيط (1.25 ن):</b> $\\dot{\\theta}_1 = 4.00 \\times 5.0 =$ <b>$20.0\\text{ rad}\\cdot\\text{s}^{-1}$</b>. وتقطع زاوية $\\Delta\\theta_2 = 2\\pi n_2 = 2\\pi(\\frac{50}{\\pi}) = 100\\text{ rad}$.<br/>
                  بالعلاقة المستقلة عن الزمن ($\\dot{\\theta}_f = 0$): $0 - 20.0^2 = 2\\,\\ddot{\\theta}_2 \\times 100 \\implies$ <b>$\\ddot{\\theta}_2 = -2.00\\text{ rad}\\cdot\\text{s}^{-2}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. تعيين $J_{\\Delta}$ و $\\mathcal{M}_f$ (1.50 ن):</b> في المرحلة 2 ($F = 0$): $-|\\mathcal{M}_f| = J_{\\Delta}\\,\\ddot{\\theta}_2 \\implies |\\mathcal{M}_f| = 2.00\\,J_{\\Delta}$.<br/>
                  بالتعويض في معادلة المرحلة 1: $(6.00 \\times 0.20) - 2.00\\,J_{\\Delta} = 4.00\\,J_{\\Delta} \\implies 6.00\\,J_{\\Delta} = 1.20 \\implies$ <b>$J_{\\Delta} = 0.20\\text{ kg}\\cdot\\text{m}^2$</b>، ومنه $|\\mathcal{M}_f| = 2.00(0.20) = 0.40\\text{ N}\\cdot\\text{m}$ أي <b>$\\mathcal{M}_f = -0.40\\text{ N}\\cdot\\text{m}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. الكتلة $M$ ومدة التوقف $\\Delta t_2$ (1.00 ن):</b> <b>$M = \\frac{2\\,J_{\\Delta}}{R^2} = \\frac{0.40}{0.20^2} = 10.0\\text{ kg}$</b>، و <b>$\\Delta t_2 = \\frac{0 - \\dot{\\theta}_1}{\\ddot{\\theta}_2} = \\frac{-20.0}{-2.00} = 10.0\\text{ s}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. القانون الثاني لنيوتن على $(S)$ (1.25 ن):</b> بالإسقاط على محور الحركة نحو أسفل المستوى المائل: $mg\\sin\\alpha - f - T = m\\,a \\implies$ <b>$T = m(g\\sin\\alpha - a) - f$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. RFD وشروط الربط (1.25 ن):</b> على البكرة: $T'\\,r = J_{\\Delta}\\,\\ddot{\\theta}$ مع $T' = T$ و $a = r\\ddot{\\theta}$. بالتعويض:<br/>
                  $(mg\\sin\\alpha - f - m r\\ddot{\\theta})\\,r = J_{\\Delta}\\ddot{\\theta} \\implies$ <b>$\\ddot{\\theta} = \\frac{(mg\\sin\\alpha - f)\\,r}{J_{\\Delta} + m r^2} = \\frac{(4.00 - 0.40) \\times 0.10}{4.0\\times 10^{-3} + 0.80(0.01)} = \\frac{0.36}{0.012} = 30.0\\text{ rad}\\cdot\\text{s}^{-2}$</b>.<br/>
                  ومنه التسارع الخطي: <b>$a = r\\ddot{\\theta} = 0.10 \\times 30.0 = 3.00\\text{ m}\\cdot\\text{s}^{-2}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. التوتر $T$ ورد الفعل $R$ (1.25 ن):</b> <b>$T = 0.80(5.00 - 3.00) - 0.40 = 1.20\\text{ N}$</b> (يتحقق $T r = 0.12 = J_{\\Delta}\\ddot{\\theta}$).<br/>
                  على الناظم: $R_N = mg\\cos 30^\\circ = 4\\sqrt{3} \\approx 6.93\\text{ N}$, إذن <b>$R = \\sqrt{R_N^2 + f^2} = \\sqrt{48 + 0.16} \\approx 6.94\\text{ N}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. المسافة والمدة عند $\\dot{\\theta} = 36.0\\text{ rad/s}$ (1.25 ن):</b> $v = r\\dot{\\theta} = 3.60\\text{ m/s}$، إذن <b>$\\Delta t = \\frac{v}{a} = \\frac{3.60}{3.00} = 1.20\\text{ s}$</b>، و <b>$d = \\frac{1}{2}a(\\Delta t)^2 = 1.50(1.44) = 2.16\\text{ m}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-emerald-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. شرط الإقلاع ومعادلتا الكتلتين (1.25 ن):</b> $(m_1 - m_2)gr = (2.50 - 1.50)(10)(0.25) = 2.50\\text{ N}\\cdot\\text{m} \\gt |\\mathcal{M}_f| = 0.50\\text{ N}\\cdot\\text{m}$؛ إذن تنزل $(S_1)$ وتصعد $(S_2)$:<br/>
                  <b>$T_1 = m_1(g - a)$</b> (لـ $S_1$ نازلة) و <b>$T_2 = m_2(g + a)$</b> (لـ $S_2$ صاعدة). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. RFD واستنتاج $a$ و $\\ddot{\\theta}$ (1.50 ن):</b> للبكرة: $(T_1 - T_2)r - |\\mathcal{M}_f| = J_{\\Delta}\\ddot{\\theta} = \\frac{1}{2}M r^2 \\frac{a}{r} \\implies T_1 - T_2 - \\frac{|\\mathcal{M}_f|}{r} = \\frac{1}{2}M a$.<br/>
                  بتعويض $T_1 - T_2 = (m_1 - m_2)g - (m_1 + m_2)a$: <b>$a = \\frac{(m_1 - m_2)g - \\frac{|\\mathcal{M}_f|}{r}}{m_1 + m_2 + \\frac{1}{2}M} = \\frac{10.0 - 2.00}{2.50 + 1.50 + 1.00} = 1.60\\text{ m}\\cdot\\text{s}^{-2}$</b>، و <b>$\\ddot{\\theta} = \\frac{1.60}{0.25} = 6.40\\text{ rad}\\cdot\\text{s}^{-2}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. التوتران $T_1, T_2$ وتفسير اختلافهما (1.25 ن):</b> <b>$T_1 = 2.50(8.40) = 21.0\\text{ N}$</b> و <b>$T_2 = 1.50(11.60) = 17.4\\text{ N}$</b>.<br/>
                  وجود $T_1 \\gt T_2$ ضروري لتوليد عزم محرك صافٍ $(T_1 - T_2)r = 0.90\\text{ N}\\cdot\\text{m}$ يُدير البكرة ذات القصور غير المهمل ($J_{\\Delta}=0.0625\\text{ kg}\\cdot\\text{m}^2$) ويتغلب على $|\\mathcal{M}_f| = 0.50\\text{ N}\\cdot\\text{m}$! (بينما لبكرة مهملة الكتلة والاحتكاك يتساوى التوتران $T_1 = T_2 = 18.75\\text{ N}$ ويزداد التسارع إلى $2.50\\text{ m/s}^2$). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. مدة السقوط وسرعة الاصطدام (1.00 ن):</b> $h = \\frac{1}{2}a(\\Delta t)^2 \\implies 3.20 = 0.80(\\Delta t)^2 \\implies$ <b>$\\Delta t = 2.00\\text{ s}$</b>، و <b>$v_f = a\\,\\Delta t = 1.60 \\times 2.00 = 3.20\\text{ m}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);