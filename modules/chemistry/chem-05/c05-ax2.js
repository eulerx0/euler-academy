window.EulerAcademy.registerAxis('chem-05', 'c05-ax2', `

              <div class="space-y-6">
                <!-- 1. Acid-Base pH-metric Titration, Equivalence & Half-Equivalence, Indicators -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. المعايرة $pH$-مترية، نقطة التكافؤ $E(V_E, pH_E)$، نصف التكافؤ، والكاشف الملون</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🧪 أ) شروط ومعادلة المعايرة وعلاقة التكافؤ:</b>
                      • يجب أن يكون تفاعل المعايرة <b>سريعاً</b>، <b>كلياً</b>، و<b>انتقائياً (وحيداً)</b>؛ لذلك تُكتب معادلة المعايرة دائماً <b>بسهم واحد فقط ($\\longrightarrow$)</b>:<br/>
                      – معايرة حمض $\\text{HA}$ بقاعدة قوية ($\\text{Na}^+ + \\text{HO}^-$):
                      $$\\text{HA}(\\text{aq}) + \\text{HO}^-(\\text{aq}) \\longrightarrow \\text{A}^-(\\text{aq}) + \\text{H}_2\\text{O}(\\ell)$$
                      • <b>عند التكافؤ ($E$):</b> يتغير المتفاعل المحد ويكون المزيج في النسب التناسبية ($n_{\\text{éq}} = 0$):
                      $$C_A \\cdot V_A = C_B \\cdot V_{BE}$$
                      • <b>المعلمة المبيانية لنقطة التكافؤ $E(V_{BE}, pH_E)$:</b><br/>
                      1) <b>طريقة المماسات المتوازية</b> (مماسان موازيان عند تغيّر التقعر، ونقطة تقاطع المتوسط العمودي مع المنحنى هي $E$).<br/>
                      2) <b>منحنى الدالة المشتقة $\\frac{dpH}{dV_B}$:</b> أفصول الذروة (القيمة القصوى أو الدنيا) هو الحجم عند التكافؤ $V_{BE}$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🎯 ب) نقطة نصف التكافؤ ($pK_A$) واختيار الكاشف الملون:</b>
                      • <b>عند نصف التكافؤ ($V_B = \\frac{V_{BE}}{2}$)</b> أثناء معايرة حمض ضعيف بقاعدة قوية (أو قاعدة ضعيفة بحمض قوي):<br/>
                      تُستهلَك نصف كمية $\\text{HA}$ البدئية وتتحول إلى $\\text{A}^-$، فيكون <b>$[\\text{HA}] = [\\text{A}^-]$</b>، ومنه بعلاقة هندرسون:
                      $$pH_{1/2} = pK_A + \\log(1) = pK_A$$
                      • <b>موضع $pH_E$ حسب نوع المعايرة:</b><br/>
                      – حمض ضعيف بقاعدة قوية: يتبقى $\\text{A}^-$ القاعدية عند التكافؤ $\\implies$ <b>$pH_E \\gt 7$</b>.<br/>
                      – قاعدة ضعيفة بحمض قوي: يتبقى $\\text{BH}^+$ الحمضي عند التكافؤ $\\implies$ <b>$pH_E \\lt 7$</b>.<br/>
                      – حمض قوي بقاعدة قوية: $pH_E = 7$ عند $25^\\circ\\text{C}$.<br/>
                      • <b>شرط الكاشف الملون الملائم:</b> يجب أن تنتمي قيمة <b>$pH_E$ إلى منطقة انعطاف الكاشف الملون</b> ($[pH_1,\\; pH_2]$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Acid-Base Titration Curve with Parallel Tangents, Half-Equivalence pKa, Derivative Peak & Indicator Zone -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardAcidBaseTitrationCurve">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📈 منحنى معايرة حمض ضعيف بقاعدة قوية: المماسات المتوازية، نصف التكافؤ $pK_A$، ذروة $\\frac{dpH}{dV}$ ومنطقة الكاشف</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$E(V_{BE}, \\mathrm{\\mathrm{pH}}_E) \\;\\mid\\; V = V_{BE}/2 \\implies \\mathrm{pH} = \\mathrm{p}K_A$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 250" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC5Tit" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: pH(Vb) Titration Curve -->
                        <rect x="12" y="12" width="420" height="226" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>

                        <line x1="48" y1="214" x2="410" y2="214" stroke="#475569" stroke-width="1.5" marker-end="url(#arrC5Tit)"/>
                        <line x1="60" y1="226" x2="60" y2="22" stroke="#475569" stroke-width="1.5" marker-end="url(#arrC5Tit)"/>
                        <text x="418" y="218" fill="#94a3b8" font-size="10" font-weight="bold" font-family="monospace" text-anchor="end">Vb</text>
                        <foreignObject x="0" y="14.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:10.08px;font-weight:700;" data-svg-math="\\mathrm{pH}"></div></foreignObject>

                        <!-- Indicator Virage Band around pH_E (y=80..108) -->
                        <rect x="60" y="76" width="340" height="32" fill="rgba(168,85,247,0.12)" stroke="rgba(192,132,252,0.35)" stroke-width="1" stroke-dasharray="3,3"/>
                        <text x="72" y="87" fill="#d8b4fe" font-size="9" font-weight="bold" font-family="monospace" text-anchor="start">Zone virage indicateur</text>

                        <!-- Titration Curve: starts (60,178), half-eq (160,152), steep jump around x=260 through E(260,92), plateau y=44 -->
                        <path d="M 60 180 C 86 164, 120 156, 160 152 C 214 146, 240 138, 252 114 L 268 70 C 280 50, 315 44, 396 40" fill="none" stroke="#22d3ee" stroke-width="2.8"/>

                        <!-- Parallel Tangents T1, T2 and Equivalence E(260,92) -->
                        <line x1="210" y1="158" x2="294" y2="128" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="4,3"/>
                        <line x1="228" y1="56" x2="312" y2="26" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="4,3"/>
                        <line x1="260" y1="42" x2="260" y2="214" stroke="#34d399" stroke-width="1.4" stroke-dasharray="4,3"/>
                        <line x1="60" y1="92" x2="260" y2="92" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <circle cx="260" cy="92" r="5" fill="#34d399"/>
                        <foreignObject x="272" y="83.1" width="114.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="E(V_{BE}, \\mathrm{\\mathrm{pH}}_E)"></div></foreignObject>
                        <foreignObject x="220" y="216.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="V_{BE}"></div></foreignObject>
                        <foreignObject x="2" y="83.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="\\mathrm{\\mathrm{pH}}_E"></div></foreignObject>

                        <!-- Half-equivalence Point (160, 152) -->
                        <line x1="160" y1="152" x2="160" y2="214" stroke="#f43f5e" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <line x1="60" y1="152" x2="160" y2="152" stroke="#f43f5e" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <circle cx="160" cy="152" r="4.5" fill="#f43f5e"/>
                        <foreignObject x="120" y="216.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="V_{BE}/2"></div></foreignObject>
                        <foreignObject x="2" y="143.8" width="50.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="\\mathrm{p}K_A"></div></foreignObject>

                        <!-- Right Panel: Derivative Peak & Rules -->
                        <rect x="444" y="12" width="224" height="226" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <foreignObject x="462.5" y="20.4" width="187.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:10.08px;font-weight:700;" data-svg-math="Pic dpH/dV \\&amp; \\text{Protocole}"></div></foreignObject>
                        <line x1="458" y1="46" x2="654" y2="46" stroke="#334155" stroke-width="1"/>

                        <!-- Mini Derivative Peak Sketch -->
                        <line x1="468" y1="128" x2="642" y2="128" stroke="#475569" stroke-width="1.2"/>
                        <path d="M 472 126 Q 535 124, 548 64 Q 556 54, 564 64 Q 577 124, 636 126" fill="none" stroke="#c084fc" stroke-width="2.2"/>
                        <line x1="556" y1="58" x2="556" y2="128" stroke="#34d399" stroke-width="1.2" stroke-dasharray="3,3"/>
                        <circle cx="556" cy="58" r="3.5" fill="#34d399"/>
                        <foreignObject x="496" y="129.8" width="120.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="V_{BE} (Pic \\max )"></div></foreignObject>

                        <line x1="458" y1="152" x2="654" y2="152" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="466.5" y="161.8" width="179.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="1. \\text{Fleche simple} ( \\to ) !"></div></foreignObject>
                        <foreignObject x="483" y="183.8" width="146.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="2. Ca.Va = Cb.V_{BE}"></div></foreignObject>
                        <foreignObject x="463.5" y="205.8" width="185.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="3. \\mathrm{\\mathrm{pH}}_E in [Zone \\text{virage}]"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ المعايرة ونصف التكافؤ والكواشف</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «كتابة معادلة المعايرة بسهمين ($\\rightleftharpoons$) بدل سهم واحد ($\\longrightarrow$)!»</b>
                      في <b>جميع تفاعلات المعايرة</b> الحمضية-القاعدية نكتب <b>سهماً واحداً ($\\longrightarrow$)</b> لأن التفاعل سريع وكلي ($K \\gg 10^4$) وانتقائي؛ كتابة سهمين تفقدك نقطاً في التصحيح الوطني!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «توهم أن $pH_E = 7$ في جميع المعايرات!»</b>
                      • حمض ضعيف + قاعدة قوية $\\implies$ <b>$pH_E \\gt 7$</b> (بسبب $\\text{A}^-$ القاعدية عند التكافؤ).<br/>
                      • قاعدة ضعيفة + حمض قوي $\\implies$ <b>$pH_E \\lt 7$</b> (بسبب $\\text{BH}^+$ الحمضية عند التكافؤ).<br/>
                      • وإضافة الماء المقطر إلى الكأس لرفع الالكترود يغيّر $pH$ البدئي لكنه <b>لا يغيّر $V_{BE}$ إطلاقاً</b>!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «نسيان شروط الإدراج الصحيح: إدراج القيمة $pH_E$ داخل منطقة انعطاف الكاشف!»</b>
                      لا يكفي القول «أزرق البروموتيمول كاشف مشهور»؛ إذا كان $pH_E = 8.4$ فإن مجال BBT ($6.0 - 7.6$) خارجها، ويجب اختيار <b>الفينول فتالئين ($8.2 - 10.0$)</b> مع التعليل الحرفي: $pH_E \\in [8.2,\\; 10.0]$.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «خلط علاقة التكافؤ مع معادلة غير ذات معاملات $1:1$ أو تخفيف سابق»</b>
                      إذا أُخِذ الحجم $V_A$ من محلول <b>مخفف $F$ مرات</b> (مثلاً $10$ مرات) فإن $C_A$ المحسوبة بـ $C_B V_{BE}/V_A$ هي تركيز المحلول <b>المخفف</b>، ويجب ضربها في $F$ لإيجاد التركيز التجاري $C_0$!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): معايرة حمض البنزويك بالصودا، قبل التكافؤ، والتخفيف التجاري $\\times 10$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      خففنا محلولاً تجارياً $(S_0)$ لحمض البنزويك $\\text{C}_6\\text{H}_5\\text{COOH}$ $10$ مرات لنحصل على محلول $(S)$ تركيزه $C_A$. نعاير حجماً $V_A = 20.0\\text{ mL}$ من $(S)$ بواسطة محلول هيدروكسيد الصوديوم تركيزه $C_B = 2.00 \\times 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$. نحصل على نقطة التكافؤ $E(V_{BE} = 15.0\\text{ mL},\\; pH_E = 8.40)$، وعند $V_B = 7.5\\text{ mL}$ نقيس $pH = 4.20$.<br/>
                      <b>1.</b> اكتب معادلة تفاعل المعايرة، ثم احسب التركيز $C_A$ واستنتج $C_0$ للمحلول التجاري. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> استنتج $pK_A(\\text{C}_6\\text{H}_5\\text{COOH}/\\text{C}_6\\text{H}_5\\text{COO}^-)$، وعلّل اختيار الكاشف الأنسب من بين: الهيليانتين ($3.1 - 4.4$)، أزرق البروموتيمول ($6.0 - 7.6$)، والفينول فتالئين ($8.2 - 10.0$). <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب قيمة الـ $pH$ المتوقعة عند سكب الحجم $V_B = 5.0\\text{ mL} \\lt V_{BE}$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة والتركيزان (0.75 ن):</b> $\\text{C}_6\\text{H}_5\\text{COOH}(\\text{aq}) + \\text{HO}^-(\\text{aq}) \\longrightarrow \\text{C}_6\\text{H}_5\\text{COO}^-(\\text{aq}) + \\text{H}_2\\text{O}(\\ell)$ (سهم واحد!).<br/>
                      • عند التكافؤ: $C_A V_A = C_B V_{BE} \\implies C_A = \\frac{2.00\\times 10^{-2} \\times 15.0}{20.0} = 1.50 \\times 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$.<br/>
                      • التركيز التجاري: $C_0 = 10 \\, C_A = 0.150\\text{ mol}\\cdot\\text{L}^{-1}$.</p>
                      <p><b>2. نصف التكافؤ والكاشف (0.75 ن):</b><br/>
                      • $V_B = 7.5\\text{ mL} = \\frac{V_{BE}}{2}$ (نصف التكافؤ) $\\implies$ <b>$pK_A = pH_{1/2} = 4.20$</b>.<br/>
                      • بما أن $pH_E = 8.40 \\in [8.2,\\; 10.0]$ فإن <b>الفينول فتالئين</b> هو الكاشف الملون الملائم.</p>
                      <p><b>3. الـ $pH$ قبل التكافؤ عند $V_B = 5.0\\text{ mL}$ (0.50 ن):</b><br/>
                      يكون $\\text{HO}^-$ متفاعلاً محداً (تفاعل كلي): $n(\\text{A}^-) = C_B V_B = 0.10\\text{ mmol}$ و $n(\\text{HA}) = C_A V_A - C_B V_B = 0.30 - 0.10 = 0.20\\text{ mmol}$:<br/>
                      $$pH = pK_A + \\log\\left(\\frac{n(\\text{A}^-)}{n(\\text{HA})}\\right) = 4.20 + \\log\\left(\\frac{0.10}{0.20}\\right) = 4.20 - 0.30 = 3.90$$
                      </p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: معايرة قاعدة ضعيفة ($\\text{NH}_3$) بحمض قوي ($\\text{H}_3\\text{O}^+$) وتعليل $pH_E \\lt 7$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعاير حجماً $V_B = 20.0\\text{ mL}$ من محلول الأمونياك $\\text{NH}_3$ تركيزه $C_B = 2.50 \\times 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$ بمحلول حمض الكلوريدريك تركيزه $C_A = 2.00 \\times 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1}$ عند $25^\\circ\\text{C}$ (حيث $pK_A(\\text{NH}_4^+/\\text{NH}_3) = 9.20$).<br/>
                      <b>1.</b> اكتب معادلة تفاعل المعايرة، احسب ثابتة توازنه $K$، واستنتج الحجم عند التكافؤ $V_{AE}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> برّر لماذا يكون <b>$pH_E \\lt 7$</b> عند التكافؤ ثم تحقق من المعطى التجريبي <b>$pH_E = 5.58$</b>، واختر الكاشف الأنسب: أحمر الميثيل ($4.2 - 6.2$) أم الفينول فتالئين ($8.2 - 10.0$). <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة، $K$، و $V_{AE}$ (0.75 ن):</b> $\\text{NH}_3(\\text{aq}) + \\text{H}_3\\text{O}^+(\\text{aq}) \\longrightarrow \\text{NH}_4^+(\\text{aq}) + \\text{H}_2\\text{O}(\\ell)$.<br/>
                      • $K = \\frac{1}{K_A} = 10^{pK_A} = 10^{9.20} \\approx 1.58 \\times 10^9 \\gg 10^4$ (كلي).<br/>
                      • عند التكافؤ: $C_B V_B = C_A V_{AE} \\implies V_{AE} = \\frac{2.50\\times 10^{-2} \\times 20.0}{2.00\\times 10^{-2}} = 25.0\\text{ mL}$.</p>
                      <p><b>2. نوعية الوسط عند التكافؤ والكاشف (0.75 ن):</b><br/>
                      عند التكافؤ يُستهلك كل من $\\text{NH}_3$ و $\\text{H}_3\\text{O}^+$ المضاف ويتبقى فقط محلول لحمض <b>$\\text{NH}_4^+$</b> بتركيز $c_E = \\frac{C_B V_B}{V_B + V_{AE}} \\approx 1.11 \\times 10^{-2}\\text{ mol/L}$؛ تفاعله مع الماء ($\\text{NH}_4^+ + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_3 + \\text{H}_3\\text{O}^+$) يرفع $[\\text{H}_3\\text{O}^+]$ فيكون <b>$pH_E \\lt 7$</b> (وبتحقق معادلة التوازن $[\\text{H}_3\\text{O}^+]_E \\approx \\sqrt{K_A \\cdot c_E} = 2.65\\times 10^{-6}\\text{ mol/L} \\implies pH_E = 5.58$). وبما أن $5.58 \\in [4.2,\\; 6.2]$ فإن <b>أحمر الميثيل</b> هو الملائم.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تعرّف مزدوج عبر الكتلة المولية M و $pK_A$ عند نصف التكافؤ</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نذيب كتلة $m = 0.148\\text{ g}$ من حمض كربوكسيلي صلب/نقي صيغته $\\text{R}-\\text{COOH}$ في $V_A = 20.0\\text{ mL}$ ماء مقطر ثم نعايرها كلياً بالصودا ($C_B = 0.100\\text{ mol}\\cdot\\text{L}^{-1}$)، فنبلغ التكافؤ عند $V_{BE} = 20.0\\text{ mL}$ ونقيس عند سكب $V_B = 10.0\\text{ mL}$ قيمة $pH = 4.87$.<br/>
                    احسب الكتلة المولية $M$ واستنتج صيغة الحمض وتأكد من قيمة $pK_A$. (نعطي $M(\\text{C})=12, M(\\text{O})=16, M(\\text{H})=1\\text{ g/mol}$).
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• كمية المادة المعايَرة عند التكافؤ: $n_A = C_B V_{BE} = 0.100 \\times 20.0 \\times 10^{-3} = 2.00 \\times 10^{-3}\\text{ mol}$.<br/>
                      • الكتلة المولية: $M = \\frac{m}{n_A} = \\frac{0.148}{2.00 \\times 10^{-3}} = 74.0\\text{ g}\\cdot\\text{mol}^{-1}$.<br/>
                      • صيغة الحمض الكربوكسيلي $\\text{C}_n\\text{H}_{2n}\\text{O}_2$: $14n + 32 = 74 \\implies 14n = 42 \\implies n = 3$، أي <b>حمض البروبانويك $\\text{C}_2\\text{H}_5\\text{COOH}$</b>.<br/>
                      • عند $V_B = 10.0\\text{ mL} = \\frac{V_{BE}}{2}$: $pK_A = pH_{1/2} = 4.87$ (وهي القيمة الدقيقة المرجعية لحمض البروبانويك!).</p>
                    </div>
                  </details>
                </div>
              </div>

`);
