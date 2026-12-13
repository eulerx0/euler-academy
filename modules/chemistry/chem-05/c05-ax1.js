window.EulerAcademy.registerAxis('chem-05', 'c05-ax1', `

              <div class="space-y-6">
                <!-- 1. Water Autoprotolysis Ke, Ka, pKa, Equilibrium Constant K & Predominance/Distribution -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. الجداء الأيوني للماء $K_e$، ثابتة الحمضية $K_A$ و $pK_A$، ومخططا الهيمنة والتوزيع</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">💧 أ) التحلل البروتوني الذاتي للماء والجداء الأيوني $K_e$:</b>
                      • يتفاعل الماء مع نفسه وفق التحول المحدود:
                      $$2\\,\\text{H}_2\\text{O}(\\ell) \\rightleftharpoons \\text{H}_3\\text{O}^+(\\text{aq}) + \\text{HO}^-(\\text{aq})$$
                      • ثابتة توازنه تسمى <b>الجداء الأيوني للماء $K_e$</b> (تتعلق فقط بـ $T$):
                      $$K_e = [\\text{H}_3\\text{O}^+]_{\\text{éq}} \\cdot [\\text{HO}^-]_{\\text{éq}}, \\qquad pK_e = -\\log K_e \\iff K_e = 10^{-pK_e}$$
                      • عند $25^\\circ\\text{C}$: $K_e = 1.0 \\times 10^{-14}$ أي $pK_e = 14.0$ (وبالعموم: $[\\text{HO}^-]_{\\text{éq}} = \\frac{K_e}{10^{-pH}} = 10^{pH - pK_e}$).<br/>
                      • <b>طبيعة المحلول عند أي درجة حرارة $T$:</b><br/>
                      – حمضي: $pH \\lt \\frac{pK_e}{2}$؛ محايد: <b>$pH = \\frac{pK_e}{2}$</b>؛ قاعدي: $pH \\gt \\frac{pK_e}{2}$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">⚖️ ب) ثابتة الحمضية $K_A$، هندرسون، وثابتة التوازن $K$:</b>
                      • لمزدوجة $(\\text{HA}/\\text{A}^-)$ في الماء ($\\text{HA} + \\text{H}_2\\text{O} \\rightleftharpoons \\text{A}^- + \\text{H}_3\\text{O}^+$):
                      $$K_A = \\frac{[\\text{A}^-]_{\\text{éq}}[\\text{H}_3\\text{O}^+]_{\\text{éq}}}{[\\text{HA}]_{\\text{éq}}}, \\qquad pK_A = -\\log K_A \\iff K_A = 10^{-pK_A}$$
                      • <b>علاقة هندرسون (Henderson):</b> <b>$pH = pK_A + \\log\\left(\\frac{[\\text{A}^-]_{\\text{éq}}}{[\\text{HA}]_{\\text{éq}}}\\right)$</b>.<br/>
                      • <b>مقارنة القوة بنفس $C$:</b> كلما <b>كبر $K_A$ (صغر $pK_A$)</b> كان الحمض أقوى و$\\tau$ أكبر؛ وكلما <b>كبر $pK_A$</b> كانت القاعدة $\\text{A}^-$ أقوى.<br/>
                      • <b>ثابتة التوازن $K$ لتفاعل حمض-قاعدة:</b><br/>
                      1) $\\text{HA}_1 + \\text{A}_2^- \\rightleftharpoons \\text{A}_1^- + \\text{HA}_2$: <b>$K = \\frac{K_{A1}}{K_{A2}} = 10^{pK_{A2} - pK_{A1}}$</b>.<br/>
                      2) قاعدة مع الماء ($\\text{A}^- + \\text{H}_2\\text{O}$): $K = \\frac{K_e}{K_A} = 10^{pK_A - pK_e}$.<br/>
                      3) حمض مع $\\text{HO}^-$: $K = \\frac{K_A}{K_e} = 10^{pK_e - pK_A}$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Dual Diagram of Predominance Strip & Species Distribution % Curves -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardPredominanceAndDistribution">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 مخططا الهيمنة والتوزيع المئوي ($pH = pK_A + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}$)</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\text{Intersection} 50\\% : \\mathrm{pH} = \\mathrm{p}K_A$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC5D" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                        </defs>

                        <!-- Top Panel: Predominance Strip Diagram -->
                        <rect x="14" y="12" width="652" height="58" rx="8" fill="rgba(15,23,42,0.8)" stroke="#334155" stroke-width="1.2"/>
                        <line x1="40" y1="44" x2="640" y2="44" stroke="#94a3b8" stroke-width="2" marker-end="url(#arrC5D)"/>
                        <foreignObject x="646" y="34.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:10.08px;font-weight:700;" data-svg-math="\\mathrm{pH}"></div></foreignObject>

                        <!-- Cutoff pKa at x=340 -->
                        <line x1="340" y1="22" x2="340" y2="62" stroke="#fbbf24" stroke-width="2"/>
                        <foreignObject x="246.5" y="6.4" width="187.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:10.08px;font-weight:700;" data-svg-math="\\mathrm{pH} = \\mathrm{p}K_A ([HA] = [A-])"></div></foreignObject>
                        <foreignObject x="61" y="20.4" width="258.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:10.08px;font-weight:700;" data-svg-math="\\text{Acide} HA \\text{predomine} ([HA] \\gt [A-])"></div></foreignObject>
                        <foreignObject x="364.5" y="20.4" width="251.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:10.08px;font-weight:700;" data-svg-math="\\text{Base} A- \\text{predomine} ([A-] \\gt [HA])"></div></foreignObject>

                        <!-- Bottom Panel: % Distribution Curves -->
                        <rect x="14" y="80" width="652" height="154" rx="8" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <line x1="72" y1="214" x2="628" y2="214" stroke="#475569" stroke-width="1.5" marker-end="url(#arrC5D)"/>
                        <line x1="82" y1="224" x2="82" y2="90" stroke="#475569" stroke-width="1.5" marker-end="url(#arrC5D)"/>
                        <foreignObject x="634" y="205.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:9.6px;font-weight:700;" data-svg-math="\\mathrm{pH}"></div></foreignObject>
                        <text x="72" y="96" fill="#cbd5e1" font-size="10" font-weight="bold" font-family="monospace" text-anchor="end">%</text>

                        <!-- Grid lines 100% and 50% -->
                        <line x1="82" y1="104" x2="610" y2="104" stroke="#334155" stroke-width="1" stroke-dasharray="3,3"/>
                        <text x="74" y="108" fill="#cbd5e1" font-size="9.5" font-family="monospace" text-anchor="end">100%</text>
                        <line x1="82" y1="159" x2="610" y2="159" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4,3"/>
                        <text x="74" y="163" fill="#fde68a" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="end">50%</text>

                        <!-- Acid % Curve (drops from 100% at y=104 through (340,159) down to 0% at y=214) -->
                        <path d="M 96 105 L 220 107 C 275 110, 310 132, 340 159 C 370 186, 405 208, 460 211 L 606 213" fill="none" stroke="#22d3ee" stroke-width="2.6"/>
                        <text x="150" y="124" fill="#67e8f9" font-size="10.5" font-weight="bold" font-family="monospace">% HA</text>

                        <!-- Base % Curve (rises from 0% at y=214 through (340,159) up to 100% at y=104) -->
                        <path d="M 96 213 L 220 211 C 275 208, 310 186, 340 159 C 370 132, 405 110, 460 107 L 606 105" fill="none" stroke="#34d399" stroke-width="2.6"/>
                        <foreignObject x="530" y="110.4" width="55.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:10.08px;font-weight:700;" data-svg-math="\\% A-"></div></foreignObject>

                        <!-- Intersection at (340, 159) -->
                        <line x1="340" y1="92" x2="340" y2="214" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="3,3"/>
                        <circle cx="340" cy="159" r="5" fill="#fbbf24"/>
                        <foreignObject x="300" y="216.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="\\mathrm{p}K_A"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ المحايد عند غير 25°C وترتيب المزدوجتين في K</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «محلول له $pH = 6.5$ عند $60^\\circ\\text{C}$ فهو حمضي!»</b>
                      خطأ شائع! الماء النقي محايد في كل حرارة ($[\\text{H}_3\\text{O}^+] = [\\text{HO}^-]$)؛ وبما أن $K_e$ يرتفع مع الحرارة فإن $pK_e(60^\\circ\\text{C}) \\approx 13.02$، وبالتالي فالماء المحايد له $pH = \\frac{pK_e}{2} = 6.51 \\lt 7$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «عكس $pK_{A1}$ و $pK_{A2}$ في صيغة $K = 10^{pK_{A2} - pK_{A1}}$!»</b>
                      ضع دائماً المزدوجة التي يتفاعل <b>حمضها</b> ($\\text{HA}_1$) مع إشارة <b>الناقص</b> في الأس ($-pK_{A1}$)، والمزدوجة التي تتفاعل <b>قاعدتها</b> ($\\text{A}_2^-$) مع إشارة <b>الزائد</b> ($+pK_{A2}$)!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «قوة القاعدة عكس قوة الحمض في $pK_A$!»</b>
                      في مقارنة الأحماض (نفس $C$): الأصغر $pK_A$ هو الأقوى؛ أما في مقارنة <b>القواعد</b> (نفس $C$): فـ<b>الأكبر $pK_A$</b> هو القاعدة الأقوى والأكثر ارتفاعاً في الـ $pH$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «الاعتقاد بأن $K_A$ تخص تفاعل الحمض مع الماء فقط!»</b>
                      تحقق العلاقة $K_A = \\frac{[\\text{A}^-]_{\\text{éq}}[\\text{H}_3\\text{O}^+]_{\\text{éq}}}{[\\text{HA}]_{\\text{éq}}}$ عند التوازن في <b>أي خليط مائي</b> يحتوي على الحمض وقاعدته المرافقة (خلال المعايرة أو عند إضافة حمض/قاعدة آخرين!).
                    </div>
                  </div>
                </div>

                <!-- 3. Worked National-Grade Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">2. تطبيقان نموذجيان محرران بسلم التنقيط (معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400 font-mono">المنهجية الكاملة 20/20</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800 mb-5">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): حساب $K$ لتفاعل حمض-قاعدة، واستغلال هندرسون ومخطط التوزيع</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>معطيات عند $25^\\circ\\text{C}$:</b> $pK_A(\\text{HCOOH}/\\text{HCOO}^-) = 3.75$؛ $pK_A(\\text{CH}_3\\text{COOH}/\\text{CH}_3\\text{COO}^-) = 4.75$؛ $pK_A(\\text{NH}_4^+/\\text{NH}_3) = 9.20$.<br/>
                      <b>1.</b> نمزج حمض الميثانويك $\\text{HCOOH}$ مع محلول الأمونياك $\\text{NH}_3$. اكتب معادلة التفاعل وأثبت قيمة ثابتة التوازن $K$ بدلالة $K_{A1}$ و $K_{A2}$ ثم احسبها. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> نقيس $pH$ خليط يحتوي على المزدوجة $(\\text{CH}_3\\text{COOH}/\\text{CH}_3\\text{COO}^-)$ فنجد $pH = 5.05$. حدّد النوع المهيمن، ثم احسب النسبة $\\frac{[\\text{CH}_3\\text{COO}^-]}{[\\text{CH}_3\\text{COOH}]}$ والنسبة المئوية لكل نوع. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. معادلة التفاعل وحساب $K$ (1.00 ن):</b><br/>
                      $\\text{HCOOH}(\\text{aq}) + \\text{NH}_3(\\text{aq}) \\rightleftharpoons \\text{HCOO}^-(\\text{aq}) + \\text{NH}_4^+(\\text{aq})$.<br/>
                      بضرب البسط والمقام في $[\\text{H}_3\\text{O}^+]_{\\text{éq}}$:
                      $$K = \\frac{[\\text{HCOO}^-]_{\\text{éq}}[\\text{NH}_4^+]_{\\text{éq}}}{[\\text{HCOOH}]_{\\text{éq}}[\\text{NH}_3]_{\\text{éq}}} = \\frac{K_{A1}}{K_{A2}} = 10^{pK_{A2} - pK_{A1}} = 10^{9.20 - 3.75} = 10^{5.45} \\approx 2.82 \\times 10^5$$
                      </p>
                      <p><b>2. النوع المهيمن والنسب المئوية (1.00 ن):</b><br/>
                      • بما أن $pH = 5.05 \\gt pK_A = 4.75$، فإن القاعدة <b>$\\text{CH}_3\\text{COO}^-$ هي النوع المهيمن</b>.<br/>
                      • من علاقة هندرسون: $\\frac{[\\text{CH}_3\\text{COO}^-]}{[\\text{CH}_3\\text{COOH}]} = 10^{pH - pK_A} = 10^{5.05 - 4.75} = 10^{0.30} \\approx 2.00$.<br/>
                      • وباعتبار $\\%(\\text{A}^-) + \\%(\\text{HA}) = 100\\%$ مع $\\%(\\text{A}^-) = 1.995\\,\\%(\\text{HA})$:<br/>
                      $\\%(\\text{CH}_3\\text{COOH}) = \\frac{100}{1 + 1.995} \\approx 33.4\\%$ و <b>$\\%(\\text{CH}_3\\text{COO}^-) \\approx 66.6\\%$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: تغيّر الحياد مع $T$ ($K_e$ عند $60^\\circ\\text{C}$) واستنتاج $pK_A$ لقاعدة عبر $pH$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> عند $60^\\circ\\text{C}$ يساوي الجداء الأيوني للماء $K_e = 9.55 \\times 10^{-14}$. احسب $pH$ الماء الخالص عند $60^\\circ\\text{C}$؛ وهل محلول له $pH = 6.80$ عند $60^\\circ\\text{C}$ حمضي أم قاعدي؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> نقيس عند $25^\\circ\\text{C}$ ($pK_e = 14.0$) قيمة $pH = 10.60$ لمحلول أمونياك $\\text{NH}_3$ تركيزه $C = 1.00 \\times 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$. استنتج ثابتة التوازن $K$ لتفاعل $\\text{NH}_3$ مع الماء ثم احسب $pK_A(\\text{NH}_4^+/\\text{NH}_3)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الماء المحايد عند $60^\\circ\\text{C}$ (0.75 ن):</b><br/>
                      • $pK_e = -\\log(9.55 \\times 10^{-14}) \\approx 13.02$. في الماء الخالص $[\\text{H}_3\\text{O}^+] = [\\text{HO}^-] \\implies pH_{\\text{neutre}} = \\frac{pK_e}{2} = 6.51$.<br/>
                      • بما أن $6.80 \\gt 6.51 = \\frac{pK_e}{2}$، فالمحلول ذو $pH = 6.80$ عند $60^\\circ\\text{C}$ هو محلول <b>قاعدي</b>!</p>
                      <p><b>2. تفاعل $\\text{NH}_3$ مع الماء واستنتاج $pK_A$ (0.75 ن):</b><br/>
                      • المعادلة: $\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^+ + \\text{HO}^-$. عند $25^\\circ\\text{C}$:<br/>
                      $[\\text{HO}^-]_{\\text{éq}} = [\\text{NH}_4^+]_{\\text{éq}} = 10^{pH - 14} = 10^{-3.40} \\approx 3.98 \\times 10^{-4}\\text{ mol}\\cdot\\text{L}^{-1}$.<br/>
                      • $K = \\frac{[\\text{HO}^-]_{\\text{éq}}^2}{C - [\\text{HO}^-]_{\\text{éq}}} = \\frac{(3.98\\times 10^{-4})^2}{1.00\\times 10^{-2} - 3.98\\times 10^{-4}} \\approx 1.65 \\times 10^{-5}$.<br/>
                      • ولأن $K = \\frac{K_e}{K_A} \\implies K_A = \\frac{10^{-14}}{1.65 \\times 10^{-5}} \\approx 6.06 \\times 10^{-10} \\implies pK_A = -\\log K_A \\approx 9.22$.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">حمض البنزويك ($pK_A = 4.20$): التوزيع في الوسط المعدي والمعايرة بالـ $\\text{HO}^-$</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    1) يحتوي عصير محفوظ بمادة حمض البنزويك ($\\text{C}_6\\text{H}_5\\text{COOH}/\\text{C}_6\\text{H}_5\\text{COO}^-$, $pK_A = 4.20$) على $pH = 3.20$. احسب النسبة المئوية للنوع الحافظ الفعّال ($\\text{C}_6\\text{H}_5\\text{COOH}$).<br/>
                    2) احسب ثابتة التوازن $K$ لتفاعل حمض البنزويك مع أيونات الهيدروكسيد $\\text{HO}^-$ عند $25^\\circ\\text{C}$؛ ماذا تستنتج بشأن طابع هذا التفاعل؟
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p><b>1. النسبة المئوية عند $pH = 3.20$:</b><br/>
                      $\\frac{[\\text{A}^-]}{[\\text{HA}]} = 10^{3.20 - 4.20} = 10^{-1} = 0.10$؛ إذن $[\\text{HA}] = 10[\\text{A}^-]$ أي <b>$\\%(\\text{C}_6\\text{H}_5\\text{COOH}) = \\frac{1}{1 + 0.10} \\approx 90.9\\%$</b> مقابل $9.1\\%$ لأيونات البنزوات.</p>
                      <p><b>2. تفاعل $\\text{HA} + \\text{HO}^- \\longrightarrow \\text{A}^- + \\text{H}_2\\text{O}$:</b><br/>
                      $$K = \\frac{K_A}{K_e} = 10^{14 - 4.20} = 10^{9.80} \\approx 6.31 \\times 10^9 \\gg 10^4$$
                      بما أن $K$ ضخمة جداً، فهذا التفاعل <b>كلي عملياً</b> ويصلح تفاعل معايرة!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
