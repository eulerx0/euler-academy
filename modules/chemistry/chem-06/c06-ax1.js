window.EulerAcademy.registerAxis('chem-06', 'c06-ax1', `

              <div class="space-y-6">
                <!-- 1. Criterion of Spontaneous Evolution of a Chemical System -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. خارج التفاعل البدئي $Q_{r,i}$ ومعيار التطور التلقائي لمجموعة كيميائية</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚖️ أ) خارج التفاعل في الحالة البدئية $Q_{r,i}$ ومقارنته مع $K$:</b>
                      • لمعادلة تفاعل نمذجتها: $\\alpha\\,A + \\beta\\,B \\rightleftharpoons \\gamma\\,C + \\delta\\,D$ (في محلول مائي)، يُعرَّف <b>خارج التفاعل</b> عند أي لحظة بالعلاقة:<br/>
                      $$Q_r = \\frac{[C]^\\gamma \\cdot [D]^\\delta}{[A]^\\alpha \\cdot [B]^\\beta}$$
                      <i>قاعدة إقصاء حتمية:</i> لا تدخل الأجسام الصلبة ($s$) ولا الماء المذيب ($\\text{H}_2\\text{O}(\\ell)$) ولا الأيونات المتفرجة في $Q_r$ (تُعوَّض بالعدد $1$).<br/>
                      • عند خلط عدة محاليل، تُحسب التراكيز البدئية $ [X]_i$ <b>بقسمة كميات المادة البدئية على الحجم الكلي للخليط $V_{\\text{tot}} = \\sum V_k$</b>:<br/>
                      $$[X]_i = \\frac{n_i(X)}{V_{\\text{tot}}} = \\frac{C_k \\cdot V_k}{V_{\\text{tot}}}$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🧭 ب) معيار التطور التلقائي (Critère d’évolution spontanée):</b>
                      • تتطور كل مجموعة كيميائية معزولة، تلقائياً، في المنحى الذي يقود خارج تفاعلها $Q_r$ نحو القيمة الثابتة $K$ (ثابتة التوازن المقرونة بالمعادلة عند نفس درجة الحرارة $T$):<br/>
                      1) إذا كان <b>$Q_{r,i} \\lt K$</b>: تتطور المجموعة تلقائياً في <b>المنحى المباشر</b> ($\\longrightarrow$، تكون النواتج واستهلاك المتفاعلات) حتى يصبح $Q_{r,\\text{éq}} = K$.<br/>
                      2) إذا كان <b>$Q_{r,i} \\gt K$</b>: تتطور المجموعة تلقائياً في <b>المنحى المعاكس</b> ($\\longleftarrow$، تكون المتفاعلات واستهلاك النواتج) شريطة توفر جميع الأنواع المتدخلة في هذا المنحى.<br/>
                      3) إذا كان <b>$Q_{r,i} = K$</b>: المجموعة في <b>حالة توازن كيميائي</b> ولا يلاحظ أي تطور عياني.<br/>
                      • <i>الحالات الحدية:</i> غياب ناتج في المزج $\\implies Q_{r,i} = 0 \\lt K$ (منحى مباشر)؛ غياب متفاعل مذاب مع حضور النواتج $\\implies Q_{r,i} \\to +\\infty \\gt K$ (منحى معاكس).
                    </div>
                  </div>

                  <!-- SVG Diagram: Evolution Criterion Axis Q_r vs K & Exclusion/Dilution Rules -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardSpontaneousEvolutionAxis">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🧭 محور معيار التطور التلقائي ($Q_{r,i}$ مقارنة مع $K$) وقواعد الحساب الدقيق</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$Q_{r,i} \\lt K : \\text{Direct} \\;\\mid\\; Q_{r,i} = K : \\text{Equilibre} \\;\\mid\\; Q_{r,i} \\gt K : \\text{Inverse}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 230" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC6Cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrC6Rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e"/>
                          </marker>
                        </defs>

                        <!-- Left Zone: Direct (Qr,i < K) -->
                        <rect x="20" y="22" width="230" height="114" rx="10" fill="rgba(34,211,238,0.08)" stroke="#22d3ee" stroke-width="1.3"/>
                        <foreignObject x="90" y="29.7" width="90.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:10.56px;font-weight:700;" data-svg-math="Q_{r,i} \\lt K"></div></foreignObject>
                        <foreignObject x="65" y="53.8" width="140.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Sens direct} (- \\to )"></div></foreignObject>
                        <line x1="72" y1="84" x2="212" y2="84" stroke="#22d3ee" stroke-width="2.4" marker-end="url(#arrC6Cyan)"/>
                        <foreignObject x="62" y="101.8" width="146.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="Q_r \\text{augmente vers} K"></div></foreignObject>

                        <!-- Center Equilibrium Tick: Qr = K -->
                        <line x1="340" y1="44" x2="340" y2="112" stroke="#34d399" stroke-width="2.6"/>
                        <circle cx="340" cy="84" r="5" fill="#34d399"/>
                        <foreignObject x="253.5" y="18.4" width="173.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:10.08px;font-weight:700;" data-svg-math="Q_{r,i} = K (\\text{Equilibre})"></div></foreignObject>
                        <text x="340" y="130" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Pas d'evolution</text>

                        <!-- Right Zone: Inverse (Qr,i > K) -->
                        <rect x="430" y="22" width="230" height="114" rx="10" fill="rgba(244,63,94,0.08)" stroke="#f43f5e" stroke-width="1.3"/>
                        <foreignObject x="500" y="29.7" width="90.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:10.56px;font-weight:700;" data-svg-math="Q_{r,i} \\gt K"></div></foreignObject>
                        <foreignObject x="472" y="53.8" width="146.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Sens inverse} ( \\leftarrow -)"></div></foreignObject>
                        <line x1="608" y1="84" x2="468" y2="84" stroke="#f43f5e" stroke-width="2.4" marker-end="url(#arrC6Rose)"/>
                        <foreignObject x="475" y="101.8" width="140.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="Q_r \\text{diminue vers} K"></div></foreignObject>

                        <!-- Bottom Rule Pills -->
                        <rect x="20" y="152" width="308" height="62" rx="9" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.2"/>
                        <foreignObject x="74" y="162.1" width="200.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="\\text{Regle} d'exclusion \\text{dans} Q_r"></div></foreignObject>
                        <foreignObject x="30" y="185.8" width="288.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Solides} (s) \\to 1 \\;\\mid\\; \\text{Solvant} H2O(l) \\to 1"></div></foreignObject>

                        <rect x="352" y="152" width="308" height="62" rx="9" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.2"/>
                        <text x="506" y="175" fill="#6ee7b7" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">Dilution du melange initial</text>
                        <foreignObject x="352" y="185.8" width="308.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="[X]_i = (Ck . Vk) / V_{tot} (V_{tot} = Sum Vk)"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ التخفيف $V_{\\text{tot}}$ وغياب الصلب وانعكاس جدول التقدم</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «تعويض التراكيز البدئية $C_k$ مباشرة في $Q_{r,i}$ دون قسمتها على $V_{\\text{tot}}$!»</b>
                      عندما لا يتساوى مجموع أسس البسط والمقام في $Q_r$ (مثلاً وجود صلب في طرف دون الآخر)، فإن $V_{\\text{tot}}$ <b>لا يُختزل</b>؛ وإهمال التخفيف $n_k / V_{\\text{tot}}$ قد يعكس النتيجة من $Q_{r,i} \\lt K$ إلى $Q_{r,i} \\gt K$ رأساً على عقب!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «عدم التحقق من الوجود الفعلي للأجسام الصلبة المتفاعلة عند $Q_{r,i} \\gt K$!»</b>
                      رغم أن $Q_r$ لا يتضمن الصلب حسابياً، إلا أنه يشترط حضوره فيزيائياً! إذا أعطى الحساب $Q_{r,i} \\gt K$ في معادلة ناتجها صلب مثل $\\text{Ag}(s)$، ولم نغمر أي قطعة من $\\text{Ag}(s)$ في البيشر، <b>يستحيل التطور في المنحى المعاكس</b>!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «استعمال $n_i - x_{\\text{éq}}$ للمتفاعلات رغم أن التطور في المنحى المعاكس!»</b>
                      عندما يثبت المعيار أن $Q_{r,i} \\gt K$، تزداد كميات المتفاعلات بـ $+\\alpha x'$ وتنقص النواتج بـ $-\\gamma x'$؛ لذلك يُضبط جدول التقدم حسب منحى التطور الفعلي قبل حل معادلة $Q_{r,\\text{éq}} = K$.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «نسيان قلب $K$ أو نسيان الأسس التناسبية $\\alpha, \\beta, \\gamma, \\delta$!»</b>
                      قيمة $K$ <b>مقرونة باتجاه كتابة المعادلة</b>: عكس المعادلة يعطي $K' = \\frac{1}{K}$، كما أن $Q_r$ يرفع كل تركيز إلى أُس معامله التناسبي (مثلاً $2\\,\\text{I}^- \\implies [\\text{I}^-]^2$).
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (توليف حمض-قاعدة وتطور تلقائي): تحديد $K$، منحى التطور، التقدم النهائي $x'_{\\text{éq}}$ و$pH$ التوازن</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نمزج في بيشر حجماً كلياً $V_{\\text{tot}} = 100\\text{ mL}$ يحتوي بدئياً عند $25^\\circ\\text{C}$ على: $n_1 = 3.0\\text{ mmol}$ من $\\text{CH}_3\\text{COOH}$، و$n_2 = 4.0\\text{ mmol}$ من $\\text{HCOO}^-$، و$n_3 = 2.0\\text{ mmol}$ من $\\text{CH}_3\\text{COO}^-$، و$n_4 = 3.0\\text{ mmol}$ من $\\text{HCOOH}$. ننمذج التحول بالمعادلة:<br/>
                      $$\\text{CH}_3\\text{COOH}(\\text{aq}) + \\text{HCOO}^-(\\text{aq}) \\rightleftharpoons \\text{CH}_3\\text{COO}^-(\\text{aq}) + \\text{HCOOH}(\\text{aq})$$
                      <i>معطيات:</i> $pK_{A1}(\\text{CH}_3\\text{COOH}/\\text{CH}_3\\text{COO}^-) = 4.80$؛ $pK_{A2}(\\text{HCOOH}/\\text{HCOO}^-) = 3.80$.<br/>
                      <b>1.</b> احسب ثابتة التوازن $K$ المقرونة بهذه المعادلة، ثم احسب $Q_{r,i}$ واستنتج منحى التطور التلقائي للمجموعة. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> أوجد قيمة التقدم عند التوازن $x'_{\\text{éq}}$ وتراكيز الأنواع عند التوازن، ثم استنتج قيمة $pH_{\\text{éq}}$ النهائي للخليط. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. ثابتة التوازن $K$ ومعيار التطور التلقائي (1.00 ن):</b><br/>
                      • $K = \\frac{K_{A1}}{K_{A2}} = 10^{pK_{A2} - pK_{A1}} = 10^{3.80 - 4.80} = 10^{-1} = 0.100$.<br/>
                      • $Q_{r,i} = \\frac{[\\text{CH}_3\\text{COO}^-]_i[\\text{HCOOH}]_i}{[\\text{CH}_3\\text{COOH}]_i[\\text{HCOO}^-]_i} = \\frac{0.020 \\times 0.030}{0.030 \\times 0.040} = 0.500$.<br/>
                      • بما أن <b>$Q_{r,i} = 0.500 \\gt K = 0.100$</b>، تتطور المجموعة تلقائياً في <b>المنحى المعاكس</b> (تكون $\\text{CH}_3\\text{COOH}$ و$\\text{HCOO}^-$).</p>
                      <p><b>2. تقدم التوازن $x'_{\\text{éq}}$ والـ$pH$ النهائي (1.00 ن):</b><br/>
                      • بوضع $x'_{\\text{éq}}$ التقدم نحو اليسار (بالـ $\\text{mmol}$): عند التوازن يتحقق $Q_{r,\\text{éq}} = K$:<br/>
                      $$\\frac{(2.0 - x'_{\\text{éq}})(3.0 - x'_{\\text{éq}})}{(3.0 + x'_{\\text{éq}})(4.0 + x'_{\\text{éq}})} = 0.100$$
                      وبالحل (أو التحقق المباشر): <b>$x'_{\\text{éq}} = 1.00\\text{ mmol}$</b> (لأن $\\frac{1.0 \\times 2.0}{4.0 \\times 5.0} = \\frac{2}{20} = 0.100$!).<br/>
                      • إذن $[\\text{CH}_3\\text{COOH}]_{\\text{éq}} = 4.00 \\times 10^{-2}\\text{ mol/L}$ و$[\\text{CH}_3\\text{COO}^-]_{\\text{éq}} = 1.00 \\times 10^{-2}\\text{ mol/L}$.<br/>
                      • ومن علاقة هندرسون: <b>$pH_{\\text{éq}} = 4.80 + \\log\\left(\\frac{1.00}{4.00}\\right) \\approx 4.20$</b> (ونجد نفس القيمة من المزدوجة الثانية: $3.80 + \\log(5/2) \\approx 4.20$).</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (فخ التخفيف وإقصاء الصلب): تفاعل $\\text{Ag}^+/\\text{Ag}$ و $\\text{Fe}^{3+}/\\text{Fe}^{2+}$ عند $25^\\circ\\text{C}$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في بيشر يحتوي على سلك من الفضة $\\text{Ag}(s)$، نمزج ثلاثة محاليل لها نفس الحجم $V = 20.0\\text{ mL}$: محلول نترات الفضة ($\\text{Ag}^+$، $C_1 = 0.150\\text{ mol/L}$)، محلول كبريتات الحديد II ($\\text{Fe}^{2+}$، $C_2 = 0.150\\text{ mol/L}$)، ومحلول كلورور الحديد III ($\\text{Fe}^{3+}$، $C_3 = 0.060\\text{ mol/L}$). ننمذج التحول بالمعادلة:<br/>
                      $$\\text{Ag}^+(\\text{aq}) + \\text{Fe}^{2+}(\\text{aq}) \\rightleftharpoons \\text{Ag}(s) + \\text{Fe}^{3+}(\\text{aq}) \\qquad (K = 3.2)$$
                      <b>1.</b> اكتب تعبير $Q_r$ مع تعليل إقصاء الفضة الصلبة $\\text{Ag}(s)$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> احسب التراكيز البدئية الفعلية بعد المزج ثم احسب $Q_{r,i}$ واستنتج منحى التطور التلقائي (مع إبراز فخ إهمال $V_{\\text{tot}}$!). <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. عبارة خارج التفاعل $Q_r$ (0.50 ن):</b> يُقصى الصلب $\\text{Ag}(s)$ والماء المذيب فتصبح: <b>$Q_r = \\frac{[\\text{Fe}^{3+}]}{[\\text{Ag}^+]\\cdot[\\text{Fe}^{2+}]}$</b>.</p>
                      <p><b>2. التراكيز بعد التخفيف وتحديد المنحى (1.00 ن):</b><br/>
                      • الحجم الكلي للخليط: $V_{\\text{tot}} = 3V = 60.0\\text{ mL}$ (تنقسم كل التراكيز البدئية على $3$):<br/>
                      $[\\text{Ag}^+]_i = 0.050\\text{ mol/L}$؛ $[\\text{Fe}^{2+}]_i = 0.050\\text{ mol/L}$؛ $[\\text{Fe}^{3+}]_i = 0.020\\text{ mol/L}$.<br/>
                      • منه: <b>$Q_{r,i} = \\frac{0.020}{0.050 \\times 0.050} = 8.00$</b> (لاحظ أنه لو نُسِيَ $V_{\\text{tot}}$ لَحُسب $\\frac{0.060}{0.150^2} = 2.67 \\lt 3.2$ خطأً!).<br/>
                      • بما أن $Q_{r,i} = 8.00 \\gt K = 3.2$ وبوجود سلك الفضة $\\text{Ag}(s)$، تتطور المجموعة تلقائياً في <b>المنحى المعاكس</b> (أكسدة $\\text{Ag}(s)$ واختزال $\\text{Fe}^{3+}$).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">فخ الشرط الفيزيائي الحرج لـ $Q_{r,i} \\gt K$: ماذا لو غاب الصلب $\\text{Ag}(s)$؟</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نعيد إنجاز نفس الخليط السابق ($[\\text{Ag}^+]_i = 0.050\\text{ M}$، $[\\text{Fe}^{2+}]_i = 0.050\\text{ M}$، $[\\text{Fe}^{3+}]_i = 0.020\\text{ M}$ مع $K = 3.2$) لكن <b>دون غمر سلك الفضة $\\text{Ag}(s)$</b> داخل البيشر! هل تتطور المجموعة في المنحى المعاكس؟ ولماذا تتغيّر الموصلية $\\sigma$ عند إضافة سلك الفضة لاحقاً؟
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>1) <b>في غياب سلك الفضة $\\text{Ag}(s)$:</b> رغم أن $Q_{r,i} = 8.00 \\gt K = 3.2$ يفرض التطور في المنحى المعاكس ($\\text{Ag}(s) + \\text{Fe}^{3+} \\to \\text{Ag}^+ + \\text{Fe}^{2+}$)، فإن <b>المجموعة لا تتطور مطلقاً (تبقى مجمدة)</b> لأن أحد متفاعلات المنحى المعاكس وهو الفضة الصلبة <b>منعدم كمياً</b> ($n_i(\\text{Ag}) = 0$)!<br/>
                      2) <b>بمجرد غمر سلك الفضة $\\text{Ag}(s)$:</b> ينطلق التفاعل المعاكس فيتناقص $[\\text{Fe}^{3+}]$ ويزداد كل من $[\\text{Ag}^+]$ و$[\\text{Fe}^{2+}]$ حتى التوازن ($Q_{r,\\text{éq}} = 3.2$)، فتتغير الموصلية $\\sigma = \\sum \\lambda_k [X_k]$ من قيمتها البدئية تبعاً لإشارة $\\lambda(\\text{Ag}^+) + \\lambda(\\text{Fe}^{2+}) - \\lambda(\\text{Fe}^{3+})$!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
