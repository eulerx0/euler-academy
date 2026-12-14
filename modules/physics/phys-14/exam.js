window.EulerAcademy.registerExam('phys-14', `

        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/30 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold mb-2">
                <span>🏆</span>
                <span>الفرض المحروس الشامل N°14 — معيار د. الرياح والوطني (20 / 20 نقطة)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">المجموعات الميكانيكية المتذبذبة (النواس المرن، نواس اللي، النواس الوازن والمواقت، والخمود والرنين)</h3>
              <p class="text-xs text-slate-400 mt-1">المدة المقترحة: ساعتان — يُمنع حفظ الطور $\\varphi_0$ جاهزاً دون اختبار إشارة $\\dot{x}(0)$ أو $\\dot{\\theta}(0)$؛ التحويل إلى الراديان والمتر إلزامي.</p>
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
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (5.00 نقط): النواس المرن المائل ($\\alpha=30^\\circ$) — $\\Delta\\ell_0$، الدراسة المبيانية، والطور $\\varphi_0$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نربط جسماً صلباً $(S)$ كتلته $m = 0.90\\text{ kg}$ بطرف نابض لفاته غير متصلة صلابته $K$ فوق سكة مائلة بزاوية $\\alpha = 30^\\circ$ عن الأفقي (الاحتكاكات مهملة، $g = 10\\text{ m}\\cdot\\text{s}^{-2}$، نأخذ $\\pi^2 \\approx 10$). نمعلم موضع مركز القصور $G$ بأفصوله $x$ على محور $(Ox)$ موجه نحو الأسفل أصله عند التوازن $O$. يمثل المنحنى جانبه تغيرات $x(t)$ بدلالة الزمن.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>بتطبيق القانون الثاني لنيوتن عند الحركة، أثبت المعادلة التفاضلية $\\ddot{x} + \\frac{K}{m}x = 0$ وعلاقة التوازن $mg\\sin\\alpha = K\\Delta\\ell_0$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>مبيانياً، حدّد الدور الخاص $T_0$ والوسع $X_m$، ثم استنتج قيمة صلابة النابض $K$ واستطالته البدئية $\\Delta\\ell_0$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>علماً أن $x(t) = X_m\\cos\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right)$، حدّد بدقة قيمة الطور عند أصل التواريخ $\\varphi_0 \\in ]-\\pi, \\pi]$ مع تعليل إشارته من المنحنى. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب السرعة القصوى $v_{\\max}$ عند التوازن والتوتر الأقصى $T_{\\max}$ للنابض أثناء التذبذب. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: x(t) = 4 cos(10pi*t/3 - pi/3) cm curve -->
                <div id="svgCardExamPhys14SpringCurve" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-cyan-300 mb-1.5 text-center">مبيان $x(t)$ للنواس المرن المائل ($T_0 = 0.60\\text{ s}$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Sinusoidal graph of x(t) with period 0.60 s, amplitude 4 cm, starting at x(0)=2 cm ascending to peak at t=0.10 s">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <!-- Axes: origin (50, 96), x from t=0 to 0.75s (scale 360 px/s -> 50..320), y scale 13 px/cm (4cm -> 52px) -->
                    <line x1="46" y1="96" x2="342" y2="96" stroke="#64748b" stroke-width="1.3" />
                    <line x1="50" y1="24" x2="50" y2="170" stroke="#64748b" stroke-width="1.3" />
                    <line x1="50" y1="44" x2="332" y2="44" stroke="#334155" stroke-width="0.9" stroke-dasharray="3,2" />
                    <line x1="50" y1="148" x2="332" y2="148" stroke="#334155" stroke-width="0.9" stroke-dasharray="3,2" />

                    <!-- Smooth sinusoidal curve: 0(50,70) -> 0.1(86,44) -> 0.25(140,96) -> 0.4(194,148) -> 0.55(248,96) -> 0.7(302,44) -> 0.75(320,51) -->
                    <path d="M 50 70 C 62 53 74 44 86 44 C 110 44 126 74 140 96 C 154 118 170 148 194 148 C 218 148 234 118 248 96 C 262 74 278 44 302 44 C 310 44 316 47 322 52" fill="none" stroke="#22d3ee" stroke-width="2.4" />

                    <line x1="86" y1="44" x2="86" y2="96" stroke="#475569" stroke-width="1" stroke-dasharray="2,2" />
                    <line x1="302" y1="44" x2="302" y2="96" stroke="#475569" stroke-width="1" stroke-dasharray="2,2" />
                    <circle cx="50" cy="70" r="3" fill="#fbbf24" />
                    <circle cx="86" cy="44" r="3" fill="#34d399" />
                    <circle cx="302" cy="44" r="3" fill="#34d399" />

                    <foreignObject x="54" y="16" width="52" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.6px;font-weight:700;" data-svg-math="x\\;(\\text{cm})"></div>
                    </foreignObject>
                    <foreignObject x="16" y="36" width="30" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:7.8px;font-weight:700;" data-svg-math="+4"></div>
                    </foreignObject>
                    <foreignObject x="16" y="62" width="30" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.8px;font-weight:700;" data-svg-math="+2"></div>
                    </foreignObject>
                    <foreignObject x="16" y="140" width="30" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:7.8px;font-weight:700;" data-svg-math="-4"></div>
                    </foreignObject>
                    <foreignObject x="68" y="99" width="36" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.5px;font-weight:700;" data-svg-math="0.10"></div>
                    </foreignObject>
                    <foreignObject x="122" y="99" width="36" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.5px;font-weight:700;" data-svg-math="0.25"></div>
                    </foreignObject>
                    <foreignObject x="286" y="99" width="30" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.5px;font-weight:700;" data-svg-math="0.70"></div>
                    </foreignObject>
                    <foreignObject x="322" y="99" width="32" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.6px;font-weight:700;" data-svg-math="t(\\text{s})"></div>
                    </foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الثاني (5.00 نقط): نواس اللي — تعيين عزم القصور مجهول لأسطوانة والاستقلالية عن $g$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>
                  يتكون نواس لي من سلك فولاذي عمودي ثابتة ليه $C = 0.40\\text{ N}\\cdot\\text{m}\\cdot\\text{rad}^{-1}$ وساق أفقية متجانسة $(AB)$ عزم قصورها $J_0$ (الاحتكاكات مهملة).<br/>
                  <b>المرحلة 1:</b> عند تذبذب الساق لوحدها نقيس دورها الخاص: $T_1 = 0.20\\pi \\approx 0.628\\text{ s}$.<br/>
                  <b>المرحلة 2:</b> نثبت بمحور الساق أسطوانة $(C)$ عزم قصورها المجهول $J_S$ فينتقل الدور الخاص إلى $T_2 = 0.40\\pi \\approx 1.257\\text{ s}$.
                </p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>أثبت المعادلة التفاضلية لحركة الساق لوحدها ثم عبّر عن الدور الخاص $T_1$ بدلالة $J_0$ و $C$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>احسب عزم قصور الساق $J_0$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>انطلاقاً من نسبة الدورين $\\frac{T_2}{T_1}$، أوجد قيمة عزم قصور الأسطوانة المضاف $J_S$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>ندير المجموعة المحملة بزاوية $\\theta_0 = -0.15\\text{ rad}$ ونحررها عند $t = 0$ دون سرعة بدئية. اكتب $\\theta(t)$ ثم احسب $|\\ddot{\\theta}|_{\\max}$، وهل يتغير $T_2$ إذا نُقل هذا النواس إلى سطح القمر؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                </ol>
              </div>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثالث (5.00 نقط): النواس الوازن (طوق دائري محيطي) والنواس البسيط المواقت له</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نعلق طوقاً دائرياً رفيعاً متجانساً كتلته $m = 0.50\\text{ kg}$ وشعاعه $R = 0.20\\text{ m}$ من نقطة $O$ على محيطه حول محور أفقي ثابت $(\\Delta)$ في مستوى رأسي (الاحتكاكات مهملة، $g = 10\\text{ m}\\cdot\\text{s}^{-2}$). عزم قصور الطوق حول المحور $(\\Delta)$ المار بمحيطه هو $J_{\\Delta} = 2mR^2$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>بتطبيق RFD على الطوق عند الزاوية $\\theta$، أثبت المعادلة التفاضلية الدقيقة ثم خطّيتها في حالة الذبذبات الصغيرة ($\\sin\\theta \\approx \\theta$ بالراديان). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>استنتج تعبير الدور الخاص $T_0$ بدلالة $R$ و $g$ فقط، ثم احسب قيمته. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>عرّف النواس البسيط المواقت لهذا النواس الوازن وأثبت أن طول خيطه يساوي قطره $\\ell = 2R = 0.40\\text{ m}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>نحرر الطوق من السكون عند زاوية $\\theta_m = 6.0^\\circ$. احسب تسارعه الزاوي الأقصى $|\\ddot{\\theta}|_{\\max}$ وسرعته الزاوية القصوى $\\dot{\\theta}_{\\max}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: Hoop compound pendulum + synchronous simple pendulum -->
                <div id="svgCardExamPhys14PesantHoop" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-amber-300 mb-1.5 text-center">طوق وازن حول محيطه $O$ ونواسه البسيط المواقت ($\\ell = 2R$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Hoop compound pendulum pivoted at O(92,38) with center G displaced by angle theta compared side-by-side with synchronous simple pendulum of length 2R">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <!-- Vertical ceiling bar -->
                    <line x1="60" y1="30" x2="296" y2="30" stroke="#64748b" stroke-width="1.8" />
                    <line x1="184" y1="30" x2="184" y2="178" stroke="#1e293b" stroke-width="1" />

                    <!-- Left side: Hoop centered around displaced G(106, 88), O at (92, 30), r=59 -->
                    <line x1="92" y1="30" x2="92" y2="164" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />
                    <circle cx="106" cy="88" r="59" fill="none" stroke="#22d3ee" stroke-width="2.6" />
                    <line x1="92" y1="30" x2="106" y2="88" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3,2" />
                    <circle cx="92" cy="30" r="3.6" fill="#fbbf24" />
                    <circle cx="106" cy="88" r="3.2" fill="#ffffff" />
                    <line x1="106" y1="88" x2="106" y2="132" stroke="#fb7185" stroke-width="2" />

                    <foreignObject x="68" y="34" width="20" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.6px;font-weight:700;" data-svg-math="O"></div>
                    </foreignObject>
                    <foreignObject x="112" y="76" width="22" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#ffffff;font-size:7.6px;font-weight:700;" data-svg-math="G"></div>
                    </foreignObject>
                    <foreignObject x="111" y="114" width="38" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:7.4px;font-weight:700;" data-svg-math="m\\vec{g}"></div>
                    </foreignObject>
                    <foreignObject x="100" y="50" width="24" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.2px;font-weight:700;" data-svg-math="R"></div>
                    </foreignObject>

                    <!-- Right side: Synchronous simple pendulum O'(254, 30), length ell = 2R -> bob (282, 144) -->
                    <line x1="254" y1="30" x2="254" y2="164" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />
                    <line x1="254" y1="30" x2="282" y2="144" stroke="#e2e8f0" stroke-width="1.8" />
                    <circle cx="254" cy="30" r="3.6" fill="#fbbf24" />
                    <circle cx="282" cy="144" r="6" fill="#34d399" stroke="#ffffff" stroke-width="1.2" />

                    <foreignObject x="274" y="76" width="60" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.6px;font-weight:700;" data-svg-math="\\ell = 2R"></div>
                    </foreignObject>
                    <foreignObject x="202" y="156" width="136" height="18" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.2px;font-weight:700;" data-svg-math="T_{0,\\text{simple}} = T_0"></div>
                    </foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.00 pts - Synthese) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">المسألة التوليفية الرابعة (5.00 نقط): التمييز بين الخمود المائع والصلب والرنين الميكانيكي القسري</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>ندرس متذبذباً ميكانيكياً أفقياً كتلته $m = 0.50\\text{ kg}$ في نظامين:<br/>
                • <b>التذبذبات الحرة:</b> سجلنا القمم الموجبة للوسع في تجربتين مختلفتين:<br/>
                &nbsp;&nbsp;– <i>التجربة (a):</i> $X_0 = 6.00\\text{ cm}$ ($t_0 = 0$)، $X_1 = 4.80\\text{ cm}$ ($t_1 = 0.50\\text{ s}$)، $X_2 = 3.60\\text{ cm}$ ($t_2 = 1.00\\text{ s}$).<br/>
                &nbsp;&nbsp;– <i>التجربة (b):</i> $X'_0 = 6.00\\text{ cm}$ ($t'_0 = 0$)، $X'_1 = 4.50\\text{ cm}$ ($t'_1 = 0.40\\text{ s}$)، $X'_2 = 3.375\\text{ cm}$ ($t'_2 = 0.80\\text{ s}$). ($\\pi^2 \\approx 10$).<br/>
                • <b>التذبذبات القسرية:</b> نربط المتذبذب $(b)$ بمحرك دوار تردده $N_e$ متغير بين $0.50\\text{ Hz}$ و $4.50\\text{ Hz}$.</p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>حدّد مع التعليل الرياضي نوع الخمود في كل من $(a)$ و $(b)$، واحسب في التجربة $(a)$ اللحظة التي يبلغ فيها الوسع $X_4 = 1.20\\text{ cm}$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>من التجربة $(b)$، استنتج شبه الدور $T$ وصلابة النابض $K$ بافتراض خمود ضعيف ($T_0 \\approx T$). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>عند تغذية $(b)$ بالمحرك، سمِّ المثير والرنان وحدّد سرعة دوران المحرك (بـ $\\text{tr}\\cdot\\text{min}^{-1}$) التي تحقق الرنين الميكانيكي. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>لماذا تُجهّز السيارات بمخمدات صدمات لزجة بجانب النوابض؟ (صف التحول بين الرنين الحاد والرنين الضبابي). <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                </ol>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('phys14-master-solution', this);" aria-expanded="false" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys14-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. علاقة التوازن والمعادلة التفاضلية (1.25 ن):</b> عند التوازن: $mg\\sin\\alpha - K\\Delta\\ell_0 = 0 \\implies mg\\sin\\alpha = K\\Delta\\ell_0$.<br/>
                  أثناء الحركة: $mg\\sin\\alpha - K(\\Delta\\ell_0 + x) = m\\ddot{x} \\implies$ <b>$\\ddot{x} + \\frac{K}{m}x = 0$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. $T_0, X_m, K, \\Delta\\ell_0$ (1.25 ن):</b> من المبيان (بين القمتين $0.10\\text{ s}$ و $0.70\\text{ s}$): <b>$T_0 = 0.60\\text{ s}$</b>، و <b>$X_m = 4.00\\text{ cm} = 0.040\\text{ m}$</b>.<br/>
                  • <b>$K = \\frac{4\\pi^2 m}{T_0^2} \\approx \\frac{4(10)(0.90)}{0.36} = 100\\text{ N}\\cdot\\text{m}^{-1}$</b>.<br/>
                  • <b>$\\Delta\\ell_0 = \\frac{0.90 \\times 10 \\times 0.50}{100} = 0.045\\text{ m} = 4.50\\text{ cm}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. تحديد الطور البدئي $\\varphi_0$ (1.25 ن):</b> عند $t = 0$: $x(0) = +2.00\\text{ cm} = \\frac{X_m}{2} \\implies \\cos\\varphi_0 = \\frac{1}{2} \\implies \\varphi_0 = \\pm\\frac{\\pi}{3}$.<br/>
                  وبما أن المنحنى يتزايد عند $t=0$ ($\\dot{x}(0) = -\\frac{2\\pi}{T_0}X_m\\sin\\varphi_0 \\gt 0$) فإن $\\sin\\varphi_0 \\lt 0 \\implies$ <b>$\\varphi_0 = -\\frac{\\pi}{3}\\text{ rad}$</b>!<br/>
                  إذن: <b>$x(t) = 0.040\\cos\\left(\\frac{10\\pi}{3}t - \\frac{\\pi}{3}\\right)\\;(\\text{m})$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. السرعة القصوى والتوتر الأقصى (1.25 ن):</b><br/>
                  • <b>$v_{\\max} = \\frac{2\\pi}{T_0}X_m = \\frac{10\\pi}{3}(0.040) \\approx 0.419\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                  • <b>$T_{\\max} = K(\\Delta\\ell_0 + X_m) = 100(0.045 + 0.040) = 8.50\\text{ N}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-purple-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلة التفاضلية لنواس اللي (1.25 ن):</b> $\\mathcal{M}_{\\Delta}(\\vec{P}) = \\mathcal{M}_{\\Delta}(\\vec{T}) = 0$ (منطبقتان مع $\\Delta$) ومزدوجة اللي $\\mathcal{M}_C = -C\\theta$. RFD: $-C\\theta = J_0\\ddot{\\theta} \\implies$ <b>$\\ddot{\\theta} + \\frac{C}{J_0}\\theta = 0$</b> (صحيحة لأي وسع مرن)، و <b>$T_1 = 2\\pi\\sqrt{\\frac{J_0}{C}}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. عزم قصور الساق $J_0$ (1.25 ن):</b> <b>$J_0 = C\\left(\\frac{T_1}{2\\pi}\\right)^2 = 0.40\\left(\\frac{0.20\\pi}{2\\pi}\\right)^2 = 0.40(0.01) = 4.0 \\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. عزم قصور الأسطوانة $J_S$ (1.25 ن):</b> $\\frac{T_2}{T_1} = \\sqrt{\\frac{J_0 + J_S}{J_0}} = 2 \\implies J_0 + J_S = 4 J_0 \\implies$ <b>$J_S = 3 J_0 = 1.2 \\times 10^{-2}\\text{ kg}\\cdot\\text{m}^2$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. المعادلة الزمنية والتأثر بالقمر (1.25 ن):</b> $\\omega_2 = \\frac{2\\pi}{0.40\\pi} = 5.00\\text{ rad/s}$. من $\\theta(0) = -0.15$ و $\\dot{\\theta}(0)=0$: <b>$\\theta(t) = 0.15\\cos(5.00\\,t + \\pi)\\;(\\text{rad})$</b>.<br/>
                  <b>$|\\ddot{\\theta}|_{\\max} = \\omega_2^2\\,\\theta_m = 25.0 \\times 0.15 = 3.75\\text{ rad}\\cdot\\text{s}^{-2}$</b>. <b>لا يتغير $T_2$ على القمر</b> لاستقلاليته التامة عن $g$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلة التفاضلية للطوق الوازن (1.25 ن):</b> $d = OG = R$. RFD: $-mgR\\sin\\theta = J_{\\Delta}\\ddot{\\theta} \\implies \\ddot{\\theta} + \\frac{mgR}{J_{\\Delta}}\\sin\\theta = 0$.<br/>
                  في الذبذبات الصغيرة ($\\sin\\theta \\approx \\theta$ بالراديان): <b>$\\ddot{\\theta} + \\frac{mgR}{2mR^2}\\theta = \\ddot{\\theta} + \\frac{g}{2R}\\theta = 0$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. الدور الخاص $T_0$ (1.25 ن):</b> <b>$T_0 = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{mgR}} = 2\\pi\\sqrt{\\frac{2R}{g}} = 2\\pi\\sqrt{\\frac{0.40}{10}} = 0.40\\pi \\approx 1.26\\text{ s}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. النواس البسيط المواقت وطوله (1.25 ن):</b> هو نواس بسيط له نفس الدور الخاص للطوق الوازن:<br/>
                  $2\\pi\\sqrt{\\frac{\\ell}{g}} = 2\\pi\\sqrt{\\frac{2R}{g}} \\implies$ <b>$\\ell = 2R = 0.40\\text{ m}$</b> (طوله يساوي قطر الطوق!). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. المقادير القصوى عند $\\theta_m = 6.0^\\circ$ (1.25 ن):</b> نحوّل للراديان: $\\theta_m = 6.0^\\circ\\frac{\\pi}{180} = \\frac{\\pi}{30} \\approx 0.1047\\text{ rad}$، والنبض $\\omega_0 = \\sqrt{\\frac{10}{0.40}} = 5.00\\text{ rad/s}$:<br/>
                  • <b>$|\\ddot{\\theta}|_{\\max} = \\omega_0^2\\,\\theta_m = 25.0 \\times \\frac{\\pi}{30} \\approx 2.62\\text{ rad}\\cdot\\text{s}^{-2}$</b>؛ • <b>$\\dot{\\theta}_{\\max} = \\omega_0\\,\\theta_m = 5.00 \\times \\frac{\\pi}{30} \\approx 0.524\\text{ rad}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-emerald-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. نوع الخمود واللحظة $t_4$ في $(a)$ (1.50 ن):</b><br/>
                  • التجربة $(a)$: $X_0 - X_1 = X_1 - X_2 = 1.20\\text{ cm}$ ثابتة $\\implies$ تناقص <b>خطي</b> أي <b>خمود صلب</b> بالاحتكاك الجاف. اللحظة $t_4 = 4\\times 0.50 =$ <b>$2.00\\text{ s}$</b> ($X_4 = 6.00 - 4(1.20) = 1.20\\text{ cm}$).<br/>
                  • التجربة $(b)$: $\\frac{4.50}{6.00} = \\frac{3.375}{4.50} = 0.75$ نسبة ثابتة $\\implies$ تناقص <b>أسي</b> أي <b>خمود مائع</b> (نظام شبه دوري). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. شبه الدور وصلابة النابض في $(b)$ (1.25 ن):</b> $T = 0.40\\text{ s} \\approx T_0 \\implies$ <b>$K = \\frac{4\\pi^2 m}{T_0^2} \\approx \\frac{4(10)(0.50)}{0.16} = 125\\text{ N}\\cdot\\text{m}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. المثير والرنان وسرعة الرنين (1.25 ن):</b> المثير هو المحرك الدوار والرنان هو النواس المرن $(b)$ ($N_0 = \\frac{1}{0.40} = 2.50\\text{ Hz}$). يحدث الرنين عند $N_e \\approx N_0 = 2.50\\text{ Hz}$ أي <b>$N_{\\text{res}} = 60 \\times 2.50 = 150\\text{ tr}\\cdot\\text{min}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. دور مخمدات الصدمات (1.00 ن):</b> تزيد معامل الخمود المائع فتحول الرنين من <b>رنين حاد</b> (تأرجح خطير وسع كبير عند $N_e \\approx N_0$) إلى <b>رنين ضبابي</b> بذروة منخفضة وممتصة، مما يحافظ على توازن السيارة وسلامة هيكلها. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);