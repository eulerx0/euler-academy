window.EulerAcademy.registerExam('phys-15', `

        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/30 space-y-6">
          <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold mb-2">
                <span>🏆</span>
                <span>الفرض المحروس الشامل N°15 — معيار د. الرياح والوطني (20 / 20 نقطة)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">المظاهر الطاقية للتذبذبات الميكانيكية (النواس المرن الأفقي والرأسي، نواس اللي، والنواس الوازن)</h3>
              <p class="text-xs text-slate-400 mt-1">المدة المقترحة: ساعتان — التحويل إلى المتر ($\\text{m}$) والراديان ($\\text{rad}$) إلزامي في كل تعبير طاقي؛ نأخذ $g = 10\\text{ m}\\cdot\\text{s}^{-2}$ و $\\pi^2 \\approx 10$.</p>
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
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (5.00 نقط): النواس المرن المائل — استثمار المخطط $E(x)$، الدور الطاقي، وتبدد الاحتكاك الصلب</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    يرتبط جسم صلب $(S)$ كتلته $m = 0.50\\text{ kg}$ بطرف نابض لفاته غير متصلة صلابته $K$ على سكة مائلة بزاوية $\\alpha = 30^\\circ$ عن الأفقي. نختار موضع التوازن $O$ أصلاً للأفاصيل على المحور النازل $(Ox)$ ومرجعاً لطاقة الوضع الكلية المدمجة ($E_p(0) = 0$).<br/>
                    • <b>المرحلة 1 (دون احتكاك):</b> نُزح الجسم ونحرره ليتذبذب فيعطي المبيان جانبه تغيرات $E_p(x)$ و $E_c(x)$.<br/>
                    • <b>المرحلة 2 (باحتكاك صلب ثابت $f$):</b> ينطلق $(S)$ من السكون عند $+X_m = +4.00\\text{ cm}$، فيبلغ القمة السالبة $-3.00\\text{ cm}$ ثم يتوقف لحظياً عند $+2.00\\text{ cm}$ بعد قطعه مسافة كلية $d = 12.0\\text{ cm}$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد من المبيان قيمة الطاقة الميكانيكية $E_m$ والوسع $X_m$، ثم استنتج الصلابة $K$ واستطالة التوازن $\\Delta\\ell_0$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب السرعة القصوى $v_{\\max}$ والدور الطاقي $T_e$ لتبادل الطاقتين الحركية والوضعية. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>أوجد الأفصولين اللذين يتحقق عندهما $E_c = 3\\,E_p$، واحسب شدة سرعة الجسم عندئذ. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>في المرحلة 2، طبّق تغير الطاقة الميكانيكية $\\Delta E_m = W(\\vec{f})$ لاستنتاج شدة قوة الاحتكاك $f$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: E(x) Parabolas -->
                <div id="svgCardExamPhys15SpringEnergy" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-cyan-300 mb-1.5 text-center">مخطط الطاقة $E(x)$ للنواس المرن المائل ($E_m = 40.0\\text{ mJ}$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Energy diagram vs displacement showing upward Ep parabola and inverted Ec parabola intersecting under Em = 40 mJ between -4 cm and +4 cm">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <line x1="46" y1="152" x2="314" y2="152" stroke="#64748b" stroke-width="1.3" />
                    <line x1="180" y1="22" x2="180" y2="164" stroke="#64748b" stroke-width="1.3" />
                    <line x1="68" y1="40" x2="292" y2="40" stroke="#34d399" stroke-width="2" />
                    <line x1="68" y1="40" x2="68" y2="152" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />
                    <line x1="292" y1="40" x2="292" y2="152" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />

                    <!-- Ep(x) upward parabola (68,40)->(180,152)->(292,40) -->
                    <path d="M 68 40 Q 180 264 292 40" fill="none" stroke="#fbbf24" stroke-width="2.3" />
                    <!-- Ec(x) downward parabola (68,152)->(180,40)->(292,152) -->
                    <path d="M 68 152 Q 180 -72 292 152" fill="none" stroke="#22d3ee" stroke-width="2.3" />

                    <foreignObject x="184" y="14" width="60" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.6px;font-weight:700;" data-svg-math="E\\;(\\text{mJ})"></div>
                    </foreignObject>
                    <foreignObject x="116" y="29" width="58" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:7.5px;font-weight:700;" data-svg-math="40.0"></div>
                    </foreignObject>
                    <foreignObject x="40" y="156" width="56" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.5px;font-weight:700;" data-svg-math="-4.0"></div>
                    </foreignObject>
                    <foreignObject x="264" y="156" width="56" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.5px;font-weight:700;" data-svg-math="+4.0"></div>
                    </foreignObject>
                    <foreignObject x="166" y="156" width="28" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.5px;font-weight:700;" data-svg-math="0"></div>
                    </foreignObject>
                    <foreignObject x="308" y="144" width="50" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.6px;font-weight:700;" data-svg-math="x\\;(\\text{cm})"></div>
                    </foreignObject>
                    <foreignObject x="72" y="70" width="38" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.6px;font-weight:700;" data-svg-math="E_p"></div>
                    </foreignObject>
                    <foreignObject x="118" y="54" width="38" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.6px;font-weight:700;" data-svg-math="E_c"></div>
                    </foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.00 نقط): النواس المرن الرأسي — دمج $E_{pp}+E_{pe}$ والفصل بين $W(\\vec{T})$ و $W(\\vec{P})$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>
                  نعلّق رأسياً بطرف نابض صلابته $K = 20.0\\text{ N}\\cdot\\text{m}^{-1}$ جسماً $(S)$ كتلته $m = 0.20\\text{ kg}$ (احتكاك مهمل). نختار أصل المحور $(Oz)$ النازل في التوازن $O$، ونختار المرجع $E_{pp}(0) = 0$ للثقالة و $E_{pe}(\\Delta\\ell=0) = 0$ للمرونة.
                </p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li>احسب استطالة النابض عند التوازن $\\Delta\\ell_0$ ثم عبّر عن $E_{pp}(z)$ و $E_{pe}(z)$ بدلالة $z$ و $\\Delta\\ell_0$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>أثبت أن طاقة الوضع الكلية تكتب على الشكل $E_p(z) = \\frac{1}{2}Kz^2 + E_p(0)$ مع تحديد قيمة $E_p(0)$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>نسحب الجسم نحو الأسفل إلى $z_A = +6.00\\text{ cm}$ ونحرره دون سرعة بدئية. احسب الشغلين الفرديين $W_{A\\to O}(\\vec{T})$ و $W_{A\\to O}(\\vec{P})$ عند بلوغ التوازن $O$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>استنتج السرعة القصوى $v_{\\max}$ عند المرور بـ $O$ عبر مبرهنة الطاقة الحركية وانحفاظ الطاقة الميكانيكية، وقارن النتيجتين. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                </ol>
              </div>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">التمرين الثالث (5.00 نقط): نواس اللي — تحليل المبيان $E_c(\\theta^2)$، شغل مزدوجة اللي، واحتكاك المحور</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نعلق قضيب نواس لي عزم قصوره $J_{\\Delta} = 4.0\\times 10^{-3}\\text{ kg}\\cdot\\text{m}^2$ بسلك ثابتة ليه $C$. يمثل الشكل جانبه تغيرات الطاقة الحركية $E_c$ بدلالة $\\theta^2$ في نظام حر دون احتكاك.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>انطلاقاً من تعبير $E_m = E_c + E_{pt}$، أثبت العلاقة النظرية $E_c = E_m - \\frac{1}{2}C\\theta^2$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>استثمر المنحنى لإيجاد $E_m$، والوسع الزاوي $\\theta_m$، وثابتة اللي $C$، ثم استنتج $\\dot{\\theta}_{\\max}$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>احسب شغل مزدوجة اللي $W_{1\\to 2}(\\mathcal{M}_C)$ عند انتقال القضيب من $\\theta_1 = -0.30\\text{ rad}$ إلى $\\theta_2 = +0.40\\text{ rad}$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>بوجود احتكاك محور ثابت، ينطلق النواس من $+0.40\\text{ rad}$ فيبلغ $-0.36\\text{ rad}$ ثم يتوقف لحظياً عند $+0.32\\text{ rad}$ (زاوية كلية $\\Delta\\theta_{\\text{tot}} = 1.44\\text{ rad}$). احسب عزم الاحتكاك $|\\mathcal{M}_f|$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: Linear graph Ec vs theta^2 -->
                <div id="svgCardExamPhys15TorsionPlot" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-purple-300 mb-1.5 text-center">مبيان $E_c(\\theta^2)$ الخطي لنواس اللي</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Linear graph of Ec versus theta squared decreasing from 20.0 mJ at theta^2=0 to 0 at theta^2=0.16 rad^2">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <!-- Origin (58, 154) -->
                    <line x1="50" y1="154" x2="322" y2="154" stroke="#64748b" stroke-width="1.3" />
                    <line x1="58" y1="26" x2="58" y2="162" stroke="#64748b" stroke-width="1.3" />
                    <line x1="58" y1="104" x2="162" y2="104" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />
                    <line x1="162" y1="104" x2="162" y2="154" stroke="#475569" stroke-width="1" stroke-dasharray="3,2" />

                    <line x1="58" y1="54" x2="266" y2="154" stroke="#c084fc" stroke-width="2.5" />
                    <circle cx="58" cy="54" r="3.2" fill="#34d399" />
                    <circle cx="162" cy="104" r="3.2" fill="#fbbf24" />
                    <circle cx="266" cy="154" r="3.2" fill="#fda4af" />

                    <foreignObject x="62" y="14" width="66" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.6px;font-weight:700;" data-svg-math="E_c\\;(\\text{mJ})"></div>
                    </foreignObject>
                    <foreignObject x="16" y="45" width="38" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:7.5px;font-weight:700;" data-svg-math="20.0"></div>
                    </foreignObject>
                    <foreignObject x="16" y="96" width="38" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.5px;font-weight:700;" data-svg-math="10.0"></div>
                    </foreignObject>
                    <foreignObject x="32" y="156" width="24" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.5px;font-weight:700;" data-svg-math="0"></div>
                    </foreignObject>
                    <foreignObject x="136" y="158" width="52" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.5px;font-weight:700;" data-svg-math="0.08"></div>
                    </foreignObject>
                    <foreignObject x="240" y="158" width="52" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.5px;font-weight:700;" data-svg-math="0.16"></div>
                    </foreignObject>
                    <foreignObject x="288" y="136" width="68" height="16" class="euler-svg-fo">
                      <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.4px;font-weight:700;" data-svg-math="\\theta^2\\;(\\text{rad}^2)"></div>
                    </foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.00 pts - Synthese) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">المسألة التوليفية الرابعة (5.00 نقط): النواس الوازن بالزوايا الكبيرة مقابل الذبذبات الصغيرة وحاجز القمة $2mgd$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-2.5">
                <p>
                  ننجز نواساً وازناً من ساق متجانسة $OA$ كتلتها $m = 0.60\\text{ kg}$ وطولها $L = 0.80\\text{ m}$ ($d = OG = 0.40\\text{ m}$، وعزم قصورها حول محور أفقي $(\\Delta)$ يمر من $O$ هو $J_{\\Delta} = \\frac{1}{3}mL^2 = 0.128\\text{ kg}\\cdot\\text{m}^2$). نختار $E_{pp}(0) = 0$ عند التوازن المستقر الأدنى ونُهمل جميع الاحتكاكات.
                </p>
                <ol class="list-decimal list-inside space-y-1.5">
                  <li><b>التجربة 1:</b> نحرر الساق من السكون من زاوية كبيرة <b>$\\theta_0 = 60^\\circ$</b>. احسب الطاقة الميكانيكية البدئية $E_m$ بالصيغة المضبوطة، وبّين الخطأ النسبي الناتج عن استعمال تقريب الذبذبات الصغيرة $\\frac{1}{2}mgd\\theta_0^2$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  <li>استنتج السرعة الزاوية القصوى $\\dot{\\theta}_{\\max}$ للساق عند مرورها بموضع التوازن ($\\theta = 0$). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  <li>احسب الطاقة الحركية $E_c$ عند المرور بالزاوية $\\theta_1 = 30^\\circ$ ($\\cos 30^\\circ \\approx 0.866$)، وهل تتجاوز الساق الموضع العلوي $\\theta = \\pi$؟ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                  <li><b>التجربة 2 (تحدي الدوران الكامل):</b> أعدنا الساق إلى $\\theta = 0$؛ ما هي السرعة الزاوية البدئية الدنيا $\\dot{\\theta}_{0,\\min}$ اللازم إعطاؤها للساق لكي تبلغ القمة $\\theta = \\pi$ بسرعة منعدمة وتجتاز حاجز التذبذب؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                </ol>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('phys15-master-solution', this);" aria-expanded="false" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys15-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. القيم المبيانية $E_m, X_m, K, \\Delta\\ell_0$ (1.25 ن):</b> من المبيان <b>$E_m = 40.0\\text{ mJ} = 0.040\\text{ J}$</b> و <b>$X_m = 4.00\\text{ cm} = 0.040\\text{ m}$</b>.<br/>
                  • $E_m = \\frac{1}{2}KX_m^2 \\implies K = \\frac{2E_m}{X_m^2} = \\frac{0.080}{0.0016} =$ <b>$50.0\\text{ N}\\cdot\\text{m}^{-1}$</b>.<br/>
                  • عند التوازن المائل: <b>$\\Delta\\ell_0 = \\frac{mg\\sin\\alpha}{K} = \\frac{0.50 \\times 10 \\times 0.50}{50.0} = 0.050\\text{ m} = 5.00\\text{ cm}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. السرعة القصوى والدور الطاقي (1.25 ن):</b> $\\frac{1}{2}mv_{\\max}^2 = E_m \\implies v_{\\max}^2 = \\frac{0.080}{0.50} = 0.160 \\implies$ <b>$v_{\\max} = 0.40\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                  • $T_0 = 2\\pi\\sqrt{\\frac{0.50}{50.0}} = 0.20\\pi \\approx 0.628\\text{ s} \\implies$ <b>$T_e = \\frac{T_0}{2} = 0.10\\pi \\approx 0.314\\text{ s}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. حالة $E_c = 3\\,E_p$ (1.25 ن):</b> $E_m = E_c + E_p = 4\\,E_p \\implies \\frac{1}{2}KX_m^2 = 4\\left(\\frac{1}{2}Kx^2\\right) \\implies x^2 = \\frac{X_m^2}{4} \\implies$ <b>$x = \\pm 2.00\\text{ cm}$</b>.<br/>
                  • $E_c = \\frac{3}{4}E_m = 30.0\\text{ mJ} = 0.030\\text{ J} \\implies |v| = \\sqrt{\\frac{2(0.030)}{0.50}} = \\sqrt{0.12} \\approx$ <b>$0.346\\text{ m}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. شدة الاحتكاك $f$ في المرحلة 2 (1.25 ن):</b> عند $x_f = +2.00\\text{ cm}$ ($v=0$): $E_{m,f} = \\frac{1}{2}(50.0)(0.020)^2 = 10.0\\text{ mJ}$.<br/>
                  • $\\Delta E_m = 10.0 - 40.0 = -30.0\\text{ mJ} = -0.030\\text{ J} = -f\\cdot d \\implies$ <b>$f = \\frac{0.030}{0.120} = 0.250\\text{ N}$</b>! <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. التوازن والتعابير الفردية (1.25 ن):</b> <b>$\\Delta\\ell_0 = \\frac{mg}{K} = \\frac{0.20\\times 10}{20.0} = 0.10\\text{ m} = 10.0\\text{ cm}$</b>.<br/>
                  • محور $(Oz)$ نحو الأسفل و $E_{pp}(0)=0$: <b>$E_{pp}(z) = -mg\\,z$</b>؛ والمرونة: <b>$E_{pe}(z) = \\frac{1}{2}K(\\Delta\\ell_0 + z)^2$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. برهان دمج طاقة الوضع الكلية (1.25 ن):</b> بالنشر:<br/>
                  $E_p(z) = -mg\\,z + \\frac{1}{2}K\\Delta\\ell_0^2 + K\\Delta\\ell_0\\,z + \\frac{1}{2}Kz^2 = (K\\Delta\\ell_0 - mg)z + \\frac{1}{2}Kz^2 + \\frac{1}{2}K\\Delta\\ell_0^2$.<br/>
                  بما أن $mg = K\\Delta\\ell_0$ ينعدم الحد الخطي: <b>$E_p(z) = \\frac{1}{2}Kz^2 + E_p(0)$</b> حيث <b>$E_p(0) = \\frac{1}{2}(20.0)(0.10)^2 = 0.100\\text{ J}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. الشغلان الفرديان من $z_A=+6.0\\text{ cm}$ إلى $O$ (1.50 ن):</b> انتباه! القوة $\\vec{T}$ متغيرة وتنقص الإطالة من $0.160\\text{ m}$ إلى $0.100\\text{ m}$:<br/>
                  • <b>$W_{A\\to O}(\\vec{T}) = \\frac{1}{2}K\\big((\\Delta\\ell_0+z_A)^2 - \\Delta\\ell_0^2\\big) = 10(0.160^2 - 0.100^2) = 10(0.0156) = +0.156\\text{ J}$</b>!<br/>
                  • بينما الوزن مقاوم نحو الأعلى ($z_O - z_A = -0.060\\text{ m}$): <b>$W_{A\\to O}(\\vec{P}) = -mg\\,z_A = -2.0(0.060) = -0.120\\text{ J}$</b>! <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. مقارنة TEC وانحفاظ $E_m$ وحساب $v_{\\max}$ (1.00 ن):</b><br/>
                  • بـ TEC: $\\Delta E_c = W(\\vec{T}) + W(\\vec{P}) = +0.156 - 0.120 = +0.036\\text{ J}$.<br/>
                  • بانحفاظ $E_m$: $\\Delta E_c = -\\Delta E_p = \\frac{1}{2}Kz_A^2 = 10(0.060)^2 = +0.036\\text{ J}$ (تطابق تام!).<br/>
                  ومن $\\frac{1}{2}(0.20)v_{\\max}^2 = 0.036$: <b>$v_{\\max} = 0.60\\text{ m}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-purple-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. العلاقة النظرية (1.00 ن):</b> $E_m = E_c + E_{pt} = E_c + \\frac{1}{2}C\\theta^2 \\implies$ <b>$E_c = E_m - \\frac{1}{2}C\\theta^2$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. استثمار المبيان الخطي (1.50 ن):</b> عند $\\theta^2=0$: <b>$E_m = 20.0\\text{ mJ} = 0.020\\text{ J}$</b>؛ وعند $E_c=0$: $\\theta_m^2 = 0.160\\text{ rad}^2 \\implies$ <b>$\\theta_m = 0.40\\text{ rad}$</b>.<br/>
                  • المعامل الموجه للمستقيم: $-\\frac{1}{2}C = \\frac{0 - 0.020}{0.160 - 0} = -0.125 \\implies$ <b>$C = 0.250\\text{ N}\\cdot\\text{m}\\cdot\\text{rad}^{-1}$</b>.<br/>
                  • عند التوازن ($E_c = E_m$): $\\dot{\\theta}_{\\max} = \\sqrt{\\frac{2E_m}{J_{\\Delta}}} = \\sqrt{\\frac{0.040}{0.004}} = \\sqrt{10} \\approx$ <b>$3.16\\text{ rad}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. شغل مزدوجة اللي (1.25 ن):</b> <b>$W_{1\\to 2} = \\frac{1}{2}C(\\theta_1^2 - \\theta_2^2) = 0.125\\big((-0.30)^2 - (0.40)^2\\big) = 0.125(-0.070) = -8.75\\text{ mJ}$</b> (مقاوم). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. عزم الاحتكاك $|\\mathcal{M}_f|$ (1.25 ن):</b> $E_{m,f} = \\frac{1}{2}(0.250)(0.32)^2 = 12.8\\text{ mJ} \\implies \\Delta E_m = 12.8 - 20.0 = -7.20\\text{ mJ}$.<br/>
                  • <b>$|\\mathcal{M}_f| = \\frac{-\\Delta E_m}{\\Delta\\theta_{\\text{tot}}} = \\frac{7.20\\times 10^{-3}}{1.44} = 5.00\\times 10^{-3}\\text{ N}\\cdot\\text{m}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-emerald-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الطاقة الميكانيكية الدقيقة والخطأ النسبي (1.50 ن):</b> $mgd = 0.60 \\times 10 \\times 0.40 = 2.40\\text{ J}$.<br/>
                  • الصيغة الدقيقة ($\\cos 60^\\circ = 0.50$): <b>$E_m = mgd(1 - \\cos 60^\\circ) = 2.40(0.50) = 1.20\\text{ J}$</b>.<br/>
                  • بالتقريب التربيعي ($\\theta_0 = \\frac{\\pi}{3}\\text{ rad}$): $E_{p,\\text{approx}} = \\frac{1}{2}(2.40)\\left(\\frac{\\pi}{3}\\right)^2 \\approx 1.316\\text{ J}$، أي خطأ نسبي يقارب $+9.7\\%$، لذا يرفض التقريب في الزوايا الكبيرة! <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. السرعة الزاوية عند التوازن $\\theta = 0$ (1.25 ن):</b> $E_{pp}(0) = 0 \\implies \\frac{1}{2}J_{\\Delta}\\dot{\\theta}_{\\max}^2 = 1.20 \\implies 0.064\\,\\dot{\\theta}_{\\max}^2 = 1.20 \\implies \\dot{\\theta}_{\\max}^2 = 18.75 \\implies$ <b>$\\dot{\\theta}_{\\max} = \\sqrt{18.75} \\approx 4.33\\text{ rad}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. الطاقة الحركية عند $\\theta_1 = 30^\\circ$ وطبيعة الحركة (1.00 ن):</b> $E_{pp}(30^\\circ) = 2.40(1 - 0.866) = 0.322\\text{ J}$.<br/>
                  • بانحفاظ $E_m$: <b>$E_c = 1.20 - 0.322 = 0.878\\text{ J}$</b>. ولأن $E_m = 1.20\\text{ J} \\lt 2mgd = 4.80\\text{ J}$ فالنواس يتذبذب فقط ولن يبلغ القمة $\\pi$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>4. السرعة البدئية الدنيا لبلوغ القمة $\\theta = \\pi$ (1.25 ن):</b> $E_{pp}(\\pi) = mgd(1 - (-1)) = 2mgd = 4.80\\text{ J}$.<br/>
                  • $\\frac{1}{2}J_{\\Delta}\\dot{\\theta}_{0,\\min}^2 = 4.80 \\implies 0.064\\,\\dot{\\theta}_{0,\\min}^2 = 4.80 \\implies \\dot{\\theta}_{0,\\min}^2 = 75.0 \\implies$ <b>$\\dot{\\theta}_{0,\\min} = 5\\sqrt{3} \\approx 8.66\\text{ rad}\\cdot\\text{s}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
