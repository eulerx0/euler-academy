window.EulerAcademy.registerExam('phys-10', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°10 Physique (20/20) -->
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
                امتحان توليفي شامل في قوانين نيوتن: الكينماتيك وأساس فريني، الانزلاق على مرحلتين، التحليل التجريبي $v(t)$، وجملة البكرة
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
            <b>توجيهات صارمة (2BAC PC — استهلال الميكانيك):</b> تُذكر المرجعيات القانونية قبل كل تطبيق: 1) المجموعة المدروسة، 2) جرد القوى الخارجية بالتمثيل الدقيق، 3) المعلم الأرضي الغاليلي. نأخذ شدة مجال الثقالة $g = 10\\text{ m}\\cdot\\text{s}^{-2}$، وتُحرر الأرقام المعنوية بدقة مع الوحدات.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): استثمار تسجيل نقطي مستقيمي وحركة دائرية متسارعة في أساس فريني</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p><b>الجزء الأول (2.25 نقط):</b> سُجل شريط نقطي لحركة متزلج على محور أفقي $(Ox)$ خلال فواصل زمنية متساوية $\\tau = 40\\text{ ms}$، فكانت الأفاصيل بالسنتمتر: $x_1 = 2.0\\text{ cm}$، $x_2 = 6.8\\text{ cm}$، $x_3 = 13.2\\text{ cm}$، $x_4 = 21.2\\text{ cm}$، $x_5 = 30.8\\text{ cm}$.</p>
                <ol class="list-decimal list-inside space-y-1">
                  <li>احسب قيمتي السرعتين اللحظيتين $v_2$ و$v_4$ عند $M_2$ و$M_4$ بالتأطير التجريبي ($\\text{m}\\cdot\\text{s}^{-1}$). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>استنتج قيمة التسارع اللحظي $a_3$ عند الموضع $M_3$ وحدّد طبيعة الحركة. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                </ol>
                <p class="pt-1 border-t border-slate-800/80"><b>الجزء الثاني (2.25 نقط):</b> يدخل قطار سريع منعطفاً دائرياً شعاعه $R = 400\\text{ m}$ فتتزايد سرعته خطياً من $v_1 = 20\\text{ m/s}$ إلى $v_2 = 40\\text{ m/s}$ خلال مدة $\\Delta t = 10\\text{ s}$ بتسارع مماسي $a_T$ ثابت. احسب عند بلوغ $v_2 = 40\\text{ m/s}$ كل من $a_T$، $a_N$، منظم التسارع الكلي $a_G$، والجداء السلمي $\\vec{a}_G \\cdot \\vec{v}_G$.</p>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.00 نقط): حركة صلب على مسار من مرحلتين (أفقي بجر مائل ثم صعود باحتكاك)</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نعتبر جسماً صلباً $(S)$ كتلته $m = 2.0\\text{ kg}$ ينطلق بدون سرعة بدئية من موضع $A$ على مستوى أفقي أملس طوله $AB = 4.5\\text{ m}$، تحت تأثير قوة جر ثابتة $\\vec{F}$ شدتها $F = 16.0\\text{ N}$ تصنع زاوية $\\theta = 60^\\circ$ مع الأفقي. عند بلوغ $B$ نحذف القوة $\\vec{F}$ فينزلق $(S)$ صعوداً على مستوى مائل $BC$ بزاوية $\\alpha = 30^\\circ$ حيث يخضع لقوة احتكاك ثابتة $f_2 = 2.0\\text{ N}$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li><b>على $AB$:</b> بتطبيق القانون الثاني لنيوتن، أوجد تسارع الحركة $a_1$ وتحقق من بقاء التماس ($R_{N1} \\gt 0$)، ثم احسب السرعة $v_B$ عند $B$. <span class="font-mono text-cyan-400 text-[11px]">(2.25 ن)</span></li>
                    <li><b>على $BC$:</b> أوجد التسارع الجبري $a_2$ أثناء الصعود (محور $Bx$ للأعلى) والمسافة القصوى $BC'$ حتى التوقف اللحظي عند $C'$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                    <li>هل يستقر $(S)$ في $C'$ أم ينزل راجعاً علماً أن الحد الأقصى للاحتكاك $2.0\\text{ N}$؟ احسب تسارع نزوله $a_3$ في حالة النزول. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: Two-Stage Track AB horizontal with F(theta) + BC ramp with slope alpha -->
                <div id="svgCardExamPhys10TwoStage" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-amber-300 mb-1.5 text-center">المسار ذو المرحلتين: $AB$ أفقي ($\\theta=60^\\circ$) ثم $BC$ صعوداً ($\\alpha=30^\\circ$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Two stage track: horizontal AB with angled pull force and inclined BC plane">
                    <defs>
                      <marker id="arrP10Ex2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                      </marker>
                      <marker id="arrP10Ex2C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                      </marker>
                    </defs>
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <!-- Track AB horizontal + BC ramp -->
                    <line x1="28" y1="146" x2="184" y2="146" stroke="#64748b" stroke-width="2" />
                    <line x1="184" y1="146" x2="326" y2="64" stroke="#64748b" stroke-width="2" />
                    <line x1="184" y1="146" x2="332" y2="146" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />

                    <!-- Block at A with F angled at 60 deg -->
                    <rect x="52" y="122" width="34" height="22" rx="4" fill="rgba(34,211,238,0.22)" stroke="#22d3ee" stroke-width="1.5" />
                    <line x1="69" y1="133" x2="108" y2="66" stroke="#fbbf24" stroke-width="2.2" marker-end="url(#arrP10Ex2)" />
                    <line x1="69" y1="133" x2="112" y2="133" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2" />

                    <!-- Block ascending on BC (rotated around B) -->
                    <polygon points="222,124 252,107 241,88 211,105" fill="rgba(244,63,94,0.22)" stroke="#fb7185" stroke-width="1.5" />
                    <line x1="232" y1="106" x2="262" y2="88" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP10Ex2C)" />

                    <circle cx="48" cy="146" r="2.8" fill="#cbd5e1" />
                    <circle cx="184" cy="146" r="2.8" fill="#fbbf24" />
                    <circle cx="300" cy="79" r="3" fill="#34d399" />

                    <foreignObject x="8" y="151.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                    <foreignObject x="144" y="151.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="B"></div></foreignObject>
                    <foreignObject x="330" y="49.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="C"></div></foreignObject>
                    <foreignObject x="296" y="57.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="C'"></div></foreignObject>
                    <foreignObject x="114" y="59.1" width="96.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.26px;font-weight:700;" data-svg-math="F (\\theta =60)"></div></foreignObject>
                    <foreignObject x="234" y="129.1" width="72.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:8.16px;" data-svg-math="\\alpha =30"></div></foreignObject>
                    <foreignObject x="266" y="81.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.87px;font-weight:700;" data-svg-math="v"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): التتبع المبياني لـ $v(t)$ على مستوى مائل، زاوية الاحتكاك $\\varphi$، وحالة التوازن</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    ينزلق جسم صلب $(S)$ كتلته $m = 0.80\\text{ kg}$ نحو الأسفل على سكة مائلة بزاوية $\\alpha$ حيث $\\sin\\alpha = 0.40$ ($\\cos\\alpha \\approx 0.9165$). يمثل الرسم جانبه منحنى تغير سرعته $v(t)$ بين $t=0$ و$t=0.80\\text{ s}$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد مبيانياً التسارع التجريبي $a_G$، السرعة البدئية $v_0$، والمسافة المقطوعة $d$ خلال $0.80\\text{ s}$ (بالمعادلة الزمنية وبمساحة المنحنى). <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>بتطبيق القانون الثاني لنيوتن، احسب شدة قوة الاحتكاك $f$، المركبة المنظمية $R_N$، شدة رد الفعل الكلي $R$، وزاوية الاحتكاك $\\varphi$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                    <li>ما شدة القوة الإضافية $\\vec{F}$ الموازية للسكة نحو الأعلى اللازمة لجعل النزول <b>مستقيمياً منتظماً</b>؟ <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: v(t) linear graph from (0, 0.50) to (0.80, 2.90) -->
                <div id="svgCardExamPhys10VtGraph" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-emerald-300 mb-1.5 text-center">مخطط السرعة $v(t)$ للنزول المائل ($v_0=0.50\\text{ m/s}$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Velocity-time linear plot v(t) from 0.50 to 2.90 m/s">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="40" y1="154" x2="344" y2="154" stroke="#475569" stroke-width="1.3" />
                    <line x1="50" y1="20" x2="50" y2="168" stroke="#475569" stroke-width="1.3" />
                    <text x="350" y="148" fill="#94a3b8" font-size="9.5" font-family="monospace" text-anchor="end">t(s)</text>
                    <foreignObject x="56" y="13.8" width="65.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.12px;" data-svg-math="v(m/s)"></div></foreignObject>

                    <!-- Shaded trapezoid distance d = 1.36 m -->
                    <polygon points="50,154 50,134 290,38 290,154" fill="rgba(52,211,153,0.16)" />
                    <line x1="50" y1="134" x2="290" y2="38" stroke="#34d399" stroke-width="2.5" />
                    <line x1="290" y1="38" x2="290" y2="154" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2" />
                    <line x1="50" y1="38" x2="290" y2="38" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2" />

                    <circle cx="50" cy="134" r="3.4" fill="#fbbf24" />
                    <circle cx="290" cy="38" r="3.4" fill="#22d3ee" />
                    <text x="43" y="137" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">0.50</text>
                    <text x="43" y="42" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">2.90</text>
                    <text x="50" y="170" fill="#cbd5e1" font-size="8.5" font-family="monospace" text-anchor="middle">0</text>
                    <text x="290" y="170" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">0.80</text>
                    <foreignObject x="148" y="111.1" width="88.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a7f3d0;font-size:8.16px;font-weight:700;" data-svg-math="d = 1.36 m"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.50 pts - Synthese) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.50 نقط): جملة صلب صاعد على مستوى مائل مرتبط بجسم معلق ثم انقطاع الخيط</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-3">
                <p>نربط جسماً $(S_1)$ كتلته $m_1 = 1.00\\text{ kg}$ موضوعاً على مستوى مائل بزاوية $\\alpha = 30^\\circ$ بخيط غير مدود مهمل الكتلة يمر على مجرى بكرة مهملة الكتلة متصلة بجسم $(S_2)$ كتلته $m_2 = 1.00\\text{ kg}$ معلق شاقولياً. يخضع $(S_1)$ لاحتكاك ثابت شدته $f = 1.00\\text{ N}$، ونحرر المجموعة من السكون عند $t = 0$.</p>
                <div>
                  <p class="font-bold text-cyan-300 mb-1">الجزء الأول (3.00 نقط): قبل انقطاع الخيط ($0 \\le t \\le t_1 = 0.50\\text{ s}$)</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>تحقق عددياً من صعود $(S_1)$ ونزول $(S_2)$، ثم أوجد بتطبيق القانون الثاني لنيوتن على الجسمين تعبير التسارع المشترك $a_1$ واحسبه. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                    <li>احسب شدة توتر الخيط $T$ وسرعة المجموعة $v_1$ لحظة بلوغ $t_1 = 0.50\\text{ s}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>
                <div class="border-t border-slate-800/80 pt-3">
                  <p class="font-bold text-purple-300 mb-1">الجزء الثاني (2.50 نقط): لحظة انقطاع الخيط عند $t_1 = 0.50\\text{ s}$</p>
                  <p class="mb-1">عند اللحظة $t_1 = 0.50\\text{ s}$ ينقطع الخيط فجأة، بينما يواصل $(S_1)$ صعوده بالسرعة البدئية $v_1 = 1.00\\text{ m/s}$:</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد التسارع الجديد $a'_1$ لـ $(S_1)$ بعد انقطاع الخيط أثناء صعوده. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب المسافة الإضافية $d_2$ التي يقطعها $(S_1)$ صعوداً قبل توقفه اللحظي والمدة الزمنية $\\Delta t_2$ المستغرقة لذلك. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('phys10-master-solution', this);" aria-expanded="false" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys10-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>الجزء الأول — الشريط النقطي (2.25 ن):</b> $\\tau = 0.04\\text{ s}$:<br/>
                  <b>1.</b> $v_2 = \\frac{x_3 - x_1}{2\\tau} = \\frac{0.132 - 0.020}{0.08} =$ <b>$1.40\\text{ m}\\cdot\\text{s}^{-1}$</b>؛ $v_4 = \\frac{x_5 - x_3}{2\\tau} = \\frac{0.308 - 0.132}{0.08} =$ <b>$2.20\\text{ m}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span><br/>
                  <b>2.</b> <b>$a_3 = \\frac{v_4 - v_2}{2\\tau} = \\frac{2.20 - 1.40}{0.08} = 10.0\\text{ m}\\cdot\\text{s}^{-2}$</b>. وبما أن $a_3\\cdot v_3 \\gt 0$ فالحركة <b>مستقيمية متسارعة بانتظام</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>الجزء الثاني — القطار في أساس فريني (2.25 ن):</b><br/>
                  • $a_T = \\frac{v_2 - v_1}{\\Delta t} = \\frac{40 - 20}{10} =$ <b>$2.00\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                  • عند $v_2 = 40\\text{ m/s}$: $a_N = \\frac{v_2^2}{R} = \\frac{40^2}{400} =$ <b>$4.00\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                  • منظم التسارع: <b>$a_G = \\sqrt{a_T^2 + a_N^2} = \\sqrt{4 + 16} = 2\\sqrt{5} \\approx 4.47\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                  • الجداء السلمي: <b>$\\vec{a}_G \\cdot \\vec{v}_G = v_2\\,a_T = 40 \\times 2.00 = +80\\text{ m}^2\\cdot\\text{s}^{-3} \\gt 0$</b> (حركة متسارعة). <span class="text-emerald-400 font-mono">(2.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المرحلة الأفقية $AB$ (2.25 ن):</b><br/>
                  المجموعة: $(S)$. القوى: $\\vec{P}, \\vec{R}, \\vec{F}$ ($f_1 = 0 \\implies \\vec{R} = \\vec{R}_{N1}$). في المعلم الغاليلي: $\\vec{P} + \\vec{R}_{N1} + \\vec{F} = m\\vec{a}_1$.<br/>
                  • على $(Ox)$ الأفقي: $F\\cos 60^\\circ = m\\,a_1 \\implies a_1 = \\frac{16.0\\times 0.50}{2.0} =$ <b>$4.00\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                  • على $(Oy)$ الشاقولي: $R_{N1} + F\\sin 60^\\circ - m g = 0 \\implies R_{N1} = 20 - 8\\sqrt{3} \\approx 6.14\\text{ N} \\gt 0$ (يبقى التماس محققاً).<br/>
                  • السرعة في $B$ ($v_A = 0$): $v_B^2 = 2\\,a_1\\,AB = 2(4.00)(4.5) = 36 \\implies$ <b>$v_B = 6.00\\text{ m}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(2.25 ن)</span></p>
                  <p><b>2. الصعود على $BC$ باحتكاك $f_2 = 2.0\\text{ N}$ (1.75 ن):</b><br/>
                  على محور $(Bx)$ الموجه للأعلى: $\\vec{P}$ و$\\vec{f}_2$ يعاكسان الحركة: $-m g\\sin 30^\\circ - f_2 = m\\,a_2 \\implies$ <b>$a_2 = -\\frac{20(0.5)+2.0}{2.0} = -6.00\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                  عند التوقف اللحظي في $C'$ ($v_{C'} = 0$): $0 - v_B^2 = 2\\,a_2\\,BC' \\implies$ <b>$BC' = \\frac{-36}{2(-6.00)} = 3.00\\text{ m}$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. التوازن أم النزول من $C'$ (1.00 ن):</b><br/>
                  المركبة المحركة للميل $P_x = mg\\sin 30^\\circ = 10.0\\text{ N} \\gt f_{\\max} = 2.0\\text{ N}$، إذن لا يستقر بل <b>ينزل راجعاً</b> نحو $B$ بتسارع:<br/>
                  <b>$a_3 = g\\sin 30^\\circ - \\frac{f_2}{m} = 5.0 - 1.0 = 4.00\\text{ m}\\cdot\\text{s}^{-2}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. استغلال المبيان $v(t)$ (1.50 ن):</b><br/>
                  • <b>$v_0 = 0.50\\text{ m/s}$</b>، ومعامل التوجيه: <b>$a_G = \\frac{2.90 - 0.50}{0.80 - 0} = 3.00\\text{ m}\\cdot\\text{s}^{-2}$</b>.<br/>
                  • المسافة: بالمعادلة $d = \\frac{1}{2}(3.00)(0.80)^2 + 0.50(0.80) = 0.96 + 0.40 = 1.36\\text{ m}$، وبمساحة شبه المنحرف $d = \\frac{0.50 + 2.90}{2}\\times 0.80 =$ <b>$1.36\\text{ m}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. الاحتكاك ورد الفعل (2.00 ن):</b><br/>
                  على محور النزول: $m g\\sin\\alpha - f = m\\,a_G \\implies$ <b>$f = 0.80(10\\times 0.40 - 3.00) = 0.80\\text{ N}$</b>.<br/>
                  <b>$R_N = m g\\cos\\alpha = 0.80\\times 10\\times 0.9165 \\approx 7.33\\text{ N}$</b>؛ و <b>$R = \\sqrt{7.33^2 + 0.80^2} \\approx 7.38\\text{ N}$</b>؛ $\\tan\\varphi = \\frac{0.80}{7.33} \\approx 0.109 \\implies$ <b>$\\varphi \\approx 6.2^\\circ$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>3. قوة الكبح لحركة منتظمة ($a_G = 0$) (1.50 ن):</b><br/>
                  $m g\\sin\\alpha - f - F = 0 \\implies$ <b>$F = 0.80\\times 4.00 - 0.80 = 2.40\\text{ N}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>الجزء الأول — قبل الانقطاع ($0 \\le t \\le 0.50\\text{ s}$) (3.00 ن):</b><br/>
                  <b>1.</b> $m_2 g = 10.0\\text{ N} \\gt m_1 g\\sin 30^\\circ + f = 5.0 + 1.0 = 6.0\\text{ N}$ إذن $(S_2)$ ينزل و $(S_1)$ يصعد.<br/>
                  على $(S_1)$ صعوداً: $T - m_1 g\\sin 30^\\circ - f = m_1\\,a_1$. على $(S_2)$ نزولاً: $m_2 g - T = m_2\\,a_1$.<br/>
                  بالجمع: <b>$a_1 = \\frac{m_2 g - m_1 g\\sin 30^\\circ - f}{m_1 + m_2} = \\frac{10.0 - 5.0 - 1.0}{1.00 + 1.00} = 2.00\\text{ m}\\cdot\\text{s}^{-2}$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span><br/>
                  <b>2.</b> التوتر: <b>$T = m_2(g - a_1) = 1.00(10.0 - 2.00) = 8.00\\text{ N}$</b>. والسرعة عند $t_1 = 0.50\\text{ s}$: <b>$v_1 = a_1\\,t_1 = 2.00\\times 0.50 = 1.00\\text{ m}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>الجزء الثاني — بعد انقطاع الخيط ($T = 0$) (2.50 ن):</b><br/>
                  <b>1.</b> أثناء استمرار الصعود على المحور المتجه للأعلى: $m_1\\,a'_1 = -m_1 g\\sin 30^\\circ - f \\implies$ <b>$a'_1 = -\\frac{5.0 + 1.0}{1.00} = -6.00\\text{ m}\\cdot\\text{s}^{-2}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span><br/>
                  <b>2.</b> عند التوقف اللحظي: $0 - v_1^2 = 2\\,a'_1\\,d_2 \\implies$ <b>$d_2 = \\frac{-1.00}{2(-6.00)} = \\frac{1}{12} \\approx 0.083\\text{ m}$</b> ($8.3\\text{ cm}$)، والمدة: <b>$\\Delta t_2 = \\frac{0 - v_1}{a'_1} = \\frac{1}{6} \\approx 0.17\\text{ s}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
