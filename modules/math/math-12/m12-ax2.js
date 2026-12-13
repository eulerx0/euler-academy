window.EulerAcademy.registerAxis('math-12', 'm12-ax2', `

              <div class="space-y-6">
                <!-- 1. Conditional Probability, Total Probabilities & Independence -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. الاحتمال الشرطي $P_A(B)$، شجرة الاحتمالات، صيغة الاحتمالات الكلية، واستقلالية حدثين</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 131 إلى 133</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">⚡ أ) الاحتمال الشرطي، شجرة الاحتمالات، والاحتمالات الكلية:</b>
                      • ليكن $A$ و $B$ حدثين بحيث $P(A) \\gt 0$. احتمال تحقق $B$ <b>علماً أن $A$ محقق</b> هو:<br/>
                      $$P_A(B) = \\frac{P(A \\cap B)}{P(A)} \\iff P(A \\cap B) = P(A) \\times P_A(B)$$
                      • <b>قواعد شجرة الاحتمالات المرجحة:</b><br/>
                      1) مجموع الاحتمالات على الفروع المنطلقة من نفس العقدة يساوي $1$ ($P_A(B) + P_A(\\bar{B}) = 1$).<br/>
                      2) احتمال كل مسار في الشجرة يساوي <b>جداء أوزان فروعه</b> ($P(A \\cap B) = P(A) \\cdot P_A(B)$).<br/>
                      • <b>صيغة الاحتمالات الكلية:</b> إذا شكّلت الأحداث $\\{A_1, A_2, \\dots, A_n\\}$ تجزيئاً للكون $\\Omega$، ولكل حدث $B$:<br/>
                      $$P(B) = \\sum_{i=1}^{n} P(A_i)\\,P_{A_i}(B)$$
                      (بالنسبة لتجزيء ثنائي $\\{A, \\bar{A}\\}$: $P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B)$).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">📐 ب) استقلالية حدثين واستقلالية اختبارين:</b>
                      • يكون الحدثان $A$ و $B$ <b>مستقلين (Indépendants)</b> إذا وفقط إذا تحققت المساواة العددية:<br/>
                      $$P(A \\cap B) = P(A) \\times P(B)$$
                      (وإذا كان $P(A) \\neq 0$ فهذا يكافئ $P_A(B) = P(B)$، أي أن تحقق $A$ لا يؤثر على احتمال $B$).<br/>
                      • <b>الاستنتاج التلقائي:</b> إذا كان $A$ و $B$ مستقلين، فإن $A$ و $\\bar{B}$، و $\\bar{A}$ و $B$، و $\\bar{A}$ و $\\bar{B}$ مستقلون مثنى مثنى أيضاً.<br/>
                      • <b>استقلالية اختبارين (تكرار تجربة):</b> عند تكرار تجربة في شروط مستقلة (كالسحب بإحلال أو من صندوقين منفصلين أو رمي نرد وقطعة)، يكون احتمال تحقق النتيجتين معاً هو جداء احتماليهما.<br/>
                      • <b>لا تخلط أبداً بين:</b> <b>عدم الانسجام</b> ($A \\cap B = \\emptyset \\implies P(A \\cap B) = 0$) و <b>الاستقلالية</b> ($P(A \\cap B) = P(A)P(B)$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Weighted Tree & Conditional/Independence Box -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardConditionalTreeAndIndependence">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 شجرة الاحتمالات المرجحة، صيغة الاحتمالات الكلية، ومعيار الاستقلالية</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$P(A \\cap B) = P(A) \\cdot PA(B) \\;\\mid\\; \\text{Indep}: P(A \\cap B) = P(A) \\cdot P(B)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <!-- Left Panel: Weighted Probability Tree (x: 12..358) -->
                        <rect x="12" y="12" width="346" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="185" y="30" fill="#6ee7b7" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Arbre Pondere &amp; Loi des Probabilites Totales</text>

                        <!-- Root Omega -->
                        <circle cx="38" cy="126" r="4" fill="#fbbf24"/>
                        <foreignObject x="-20" y="118.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="O"></div></foreignObject>

                        <!-- Main branches to A & A' -->
                        <line x1="42" y1="124" x2="132" y2="74" stroke="#22d3ee" stroke-width="1.8"/>
                        <line x1="42" y1="128" x2="132" y2="178" stroke="#94a3b8" stroke-width="1.8"/>
                        <foreignObject x="34" y="77.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:7.87px;font-weight:700;" data-svg-math="P(A)"></div></foreignObject>
                        <text x="84" y="170" fill="#cbd5e1" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="end">P(A')</text>

                        <circle cx="136" cy="74" r="3.5" fill="#22d3ee"/>
                        <foreignObject x="96" y="52.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                        <circle cx="136" cy="178" r="3.5" fill="#94a3b8"/>
                        <foreignObject x="96" y="182.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="A'"></div></foreignObject>

                        <!-- Sub-branches from A -->
                        <line x1="140" y1="72" x2="236" y2="50" stroke="#34d399" stroke-width="1.6"/>
                        <line x1="140" y1="76" x2="236" y2="100" stroke="#fb7185" stroke-width="1.4"/>
                        <foreignObject x="148" y="42.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.49px;" data-svg-math="PA(B)"></div></foreignObject>
                        <text x="188" y="102" fill="#fda4af" font-size="7.8" font-family="monospace" text-anchor="middle">PA(B')</text>
                        <foreignObject x="244" y="42.1" width="98.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#34d399;font-size:7.87px;font-weight:700;" data-svg-math="B \\implies P(A \\cap B)"></div></foreignObject>
                        <foreignObject x="244" y="92.1" width="104.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:7.87px;font-weight:700;" data-svg-math="B' \\implies P(A \\cap B')"></div></foreignObject>

                        <!-- Sub-branches from A' -->
                        <line x1="140" y1="176" x2="236" y2="152" stroke="#34d399" stroke-width="1.6"/>
                        <line x1="140" y1="180" x2="236" y2="202" stroke="#fb7185" stroke-width="1.4"/>
                        <foreignObject x="148" y="145.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.49px;" data-svg-math="PA'(B)"></div></foreignObject>
                        <text x="188" y="204" fill="#fda4af" font-size="7.8" font-family="monospace" text-anchor="middle">PA'(B')</text>
                        <foreignObject x="244" y="144.1" width="98.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#34d399;font-size:7.87px;font-weight:700;" data-svg-math="B \\implies P(A'n B)"></div></foreignObject>
                        <foreignObject x="244" y="194.1" width="104.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:7.87px;font-weight:700;" data-svg-math="B' \\implies P(A'n B')"></div></foreignObject>

                        <foreignObject x="48.5" y="214.5" width="273.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.3px;font-weight:700;" data-svg-math="\\text{Somme issue} d'un \\text{noeud} = 1 \\;\\mid\\; A'=non A, B'=non B"></div></foreignObject>

                        <!-- Right Panel: Formula & Trap Summary (x: 370..668) -->
                        <rect x="370" y="12" width="298" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="432" y="18.4" width="174.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.83px;font-weight:700;" data-svg-math="\\text{Formules Cles} (2BAC PC)"></div></foreignObject>

                        <rect x="384" y="42" width="270" height="38" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <text x="519" y="57" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">1. Probabilite conditionnelle:</text>
                        <foreignObject x="369.5" y="62.5" width="299.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.3px;" data-svg-math="PA(B) = P(A \\cap B) / P(A) \\text{et} PB(A) = P(A \\cap B) / P(B)"></div></foreignObject>

                        <rect x="384" y="88" width="270" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <text x="519" y="103" fill="#67e8f9" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">2. Probabilites totales:</text>
                        <foreignObject x="421.5" y="108.5" width="195.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.3px;" data-svg-math="P(B) = P(A) \\cdot PA(B) + P(A') \\cdot PA'(B)"></div></foreignObject>

                        <rect x="384" y="134" width="270" height="38" rx="7" fill="#0f172a" stroke="#f59e0b" stroke-width="0.9"/>
                        <text x="519" y="149" fill="#fde68a" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">3. Test d'independance:</text>
                        <foreignObject x="400.5" y="154.5" width="237.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.3px;" data-svg-math="A \\text{et} B \\text{indep}. \\iff P(A \\cap B) = P(A) \\cdot P(B)"></div></foreignObject>

                        <rect x="384" y="180" width="270" height="40" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <foreignObject x="447" y="184.8" width="144.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.68px;font-weight:700;" data-svg-math="4. \\text{Attention} (\\text{Piege}):"></div></foreignObject>
                        <foreignObject x="398.5" y="200.5" width="241.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.1px;" data-svg-math="\\text{Incompatibles} (P(A \\cap B)=0) \\neq \\text{Independants}"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Classic Dr. Riah Traps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">2. فخاخ قاتلة في التمارين — معيار د. الرياح</span>
                    <span class="text-xs text-slate-400 font-mono">4 أخطاء متكررة في الوطني والامتحانات</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: الخلط بين $P_A(B)$ و $P(A \\cap B)$ أو قلب $P_A(B) \\leftrightarrow P_B(A)$</b>
                      المقدار $P_A(B)$ هو الاحتمال المسجّل فوق الفرع الثاني انطلاقاً من $A$، أما $P(A \\cap B) = P(A)P_A(B)$ فهو حاصل ضرب المسار! كذلك $P_A(B) \\neq P_B(A)$ عموماً، إذ يجب حساب $P(B)$ أولاً بالاحتمالات الكلية ثم استنتاج $P_B(A) = \\frac{P(A\\cap B)}{P(B)}$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: ادعاء الاستقلالية بالحدس دون التحقق الحسابي من المساواة</b>
                      لا تستنتج أبداً من شكل السحب التزامني أن الحدثين مستقلان أو غير مستقلين بالحدس! القاعدة الوحيدة المقبولة في التحرير هي حساب $P(A\\cap B)$ وحساب الجداء $P(A)\\cdot P(B)$ ومقارنتهما عددياً.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: الخلط بين الحدثين المنفصلين ($A \\cap B = \\emptyset$) والمستقلين</b>
                      إذا كان $P(A) \\gt 0$ و $P(B) \\gt 0$ وكان $A$ و $B$ غير منسجمين ($P(A\\cap B) = 0$)، فهما <b>غير مستقلين حتماً</b> لأن $0 \\neq P(A)P(B)$ (بل وقوع $A$ يمنع وقوع $B$ تماماً!).
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: أخطاء مجموع الفروع في شجرة الاحتمالات</b>
                      عند بناء الشجرة، تأكد من أن مجموع أوزان كل عقدة يساوي $1$ تماماً، وتذكر في السحب بدون إحلال لكرتين متتابعتين أن المقام وعدد الكرات المتبقية ينقصان بمقدار $1$ في الفرع الثاني (مع تغيّر البسط حسب لون الكرة الأولى!).
                    </div>
                  </div>
                </div>

                <!-- 3. Two Rigorous Worked Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6 space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">3. تطبيقان نموذجيان محلولان بسلم التنقيط الرسمي</span>
                    <span class="text-xs text-slate-400 font-mono">تحرير كامل — صفر ضياع للنقط</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-emerald-400">تطبيق 1 (وطني نموذجي): اختيار صندوق عبر رمي نرد، شجرة الاحتمالات، والاحتمال الشرطي العكسي</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يحتوي صندوق $U_1$ على $4$ كرات بيضاء و$2$ سوداء ($6$ كرات)، ويحتوي صندوق $U_2$ على $3$ كرات بيضاء و$5$ سوداء ($8$ كرات). نرمي نرداً متوازناً أوجهه مرقمة من $1$ إلى $6$: إذا حصلنا على $5$ أو $6$ (الحدث $A$) نسحب عشوائياً كرة واحدة من $U_1$، وإلا (الحدث $\\bar{A}$) نسحب كرة واحدة من $U_2$. ليكن $B$: «الكرة المسحوبة بيضاء».<br/>
                      <b>1.</b> أنشئ شجرة الاحتمالات المرجحة، ثم احسب $P(A \\cap B)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> بيّن باستعمال صيغة الاحتمالات الكلية أن $P(B) = \\frac{17}{36}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> علماً أن الكرة المسحوبة بيضاء، ما احتمال أن تكون قد سُحبت من الصندوق $U_1$؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-emerald-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. معطيات الشجرة وحساب $P(A \\cap B)$ (0.75 ن):</b><br/>
                      • بالنسبة للنرد: $P(A) = \\frac{2}{6} = \\frac{1}{3}$ و $P(\\bar{A}) = 1 - \\frac{1}{3} = \\frac{2}{3}$.<br/>
                      • من الصندوق $U_1$: $P_A(B) = \\frac{4}{6} = \\frac{2}{3}$؛ ومن الصندوق $U_2$: $P_{\\bar{A}}(B) = \\frac{3}{8}$.<br/>
                      $$P(A \\cap B) = P(A) \\times P_A(B) = \\frac{1}{3} \\times \\frac{2}{3} = \\mathbf{\\frac{2}{9}}$$</p>
                      <p><b>2. صيغة الاحتمالات الكلية (0.75 ن):</b><br/>
                      الحادثان $\\{A, \\bar{A}\\}$ يشكّلان تجزيئاً للكون، إذن:<br/>
                      $$P(B) = P(A)P_A(B) + P(\\bar{A})P_{\\bar{A}}(B) = \\frac{2}{9} + \\frac{2}{3} \\times \\frac{3}{8} = \\frac{2}{9} + \\frac{1}{4} = \\frac{8 + 9}{36} = \\mathbf{\\frac{17}{36}}$$</p>
                      <p><b>3. الاحتمال الشرطي العكسي $P_B(A)$ (0.75 ن):</b><br/>
                      $$P_B(A) = \\frac{P(A \\cap B)}{P(B)} = \\frac{2/9}{17/36} = \\frac{2}{9} \\times \\frac{36}{17} = \\mathbf{\\frac{8}{17}}$$</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): دراسة استقلالية حدثين عدديّاً وتكرار اختبار في شروط مستقلة</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يحتوي صندوق على $9$ بطاقات لا يُميّز بينها باللمس: <b>$6$ حمراء</b> تحمل الأرقام $\\{1, 1, 1, 2, 2, 2\\}$، و <b>$3$ بيضاء</b> تحمل الأرقام $\\{1, 2, 2\\}$. نسحب تزامنياً $2$ بطاقتين من الصندوق. نعتبر الحدثين: $E$: «البطاقتان من نفس اللون» و $F$: «البطاقتان تحملان معاً الرقم $1$».<br/>
                      <b>1.</b> احسب $P(E)$ و $P(F)$ و $P(E \\cap F)$. <span class="text-emerald-400 font-mono">(1.25 ن)</span><br/>
                      <b>2.</b> هل الحدثان $E$ و $F$ مستقلان؟ علّل جوابك. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>3.</b> نعيد هذه التجربة مرتين متتاليتين مع إرجاع البطاقتين إلى الصندوق بعد السحبة الأولى. احسب احتمال تحقق $E$ في المرة الأولى وعدم تحقق $F$ في الثانية. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-emerald-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الاحتمالات الثلاثة (1.25 ن):</b> $\\text{Card}(\\Omega) = C_9^2 = 36$.<br/>
                      • $\\text{Card}(E) = C_6^2 + C_3^2 = 15 + 3 = 18 \\implies$ <b>$P(E) = \\frac{18}{36} = \\frac{1}{2}$</b>.<br/>
                      • توجد $4$ بطاقات بالرقم $1$: $\\text{Card}(F) = C_4^2 = 6 \\implies$ <b>$P(F) = \\frac{6}{36} = \\frac{1}{6}$</b>.<br/>
                      • الحدث $E \\cap F$ يعني «بطاقتان من نفس اللون وتحملان معاً الرقم $1$» (ممكن فقط في الحمراء لأن البيضاء فيها بطاقة واحدة بالرقم $1$):<br/>
                      $\\text{Card}(E \\cap F) = C_3^2 + 0 = 3 \\implies$ <b>$P(E \\cap F) = \\frac{3}{36} = \\frac{1}{12}$</b>.</p>
                      <p><b>2. دراسة الاستقلالية (0.50 ن):</b><br/>
                      لدينا $P(E) \\times P(F) = \\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12} = P(E \\cap F)$.<br/>
                      إذن الحدثان <b>$E$ و $F$ مستقلان</b>!</p>
                      <p><b>3. استقلالية اختبارين (0.50 ن):</b><br/>
                      بما أن التجربتين مستقلتان (السحب بإرجاع): $P(\\bar{F}) = 1 - \\frac{1}{6} = \\frac{5}{6}$، والاحتمال المطلوب هو:<br/>
                      $$P(E) \\times P(\\bar{F}) = \\frac{1}{2} \\times \\frac{5}{6} = \\mathbf{\\frac{5}{12}}$$</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تطبيق صيغة الاحتمالات الكلية والاحتمال الشرطي العكسي في اختبار تشخيصي طبي!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    في أحد المختبرات الطبية، يصيب فيروس نادر $2\\%$ من السكان ($P(M) = 0.02$). يعطي الفحص المخبري نتيجة إيجابية ($T$) عند $95\\%$ من المرضى ($P_M(T) = 0.95$)، ويعطي نتيجة إيجابية كاذبة عند $5\\%$ من الأصحاء ($P_{\\bar{M}}(T) = 0.05$).<br/>
                    جاء شخص نتيجة فحصه إيجابية! احسب بدقة الكسر المضبوط والنسبة المئوية لـ $P_T(M)$ (احتمال أن يكون مريضاً فعلاً علماً أن اختباره إيجابي)!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• معطيات الشجرة: $P(M) = 0.02 \\implies P(\\bar{M}) = 0.98$.<br/>
                      • $P(M \\cap T) = 0.02 \\times 0.95 = 0.019$، و $P(\\bar{M} \\cap T) = 0.98 \\times 0.05 = 0.049$.<br/>
                      • بصيغة الاحتمالات الكلية: $P(T) = 0.019 + 0.049 = 0.068$.<br/>
                      • الاحتمال الشرطي العكسي: <b>$P_T(M) = \\frac{P(M \\cap T)}{P(T)} = \\frac{0.019}{0.068} = \\frac{19}{68} \\approx 27.9\\%$</b>!<br/>
                      (رغم دقة الاختبار $95\\%$، فإن ندرة المرض تجعل أغلبية الإيجابيات ناتجة عن الأصحاء الكثر $98\\%$!)</p>
                    </div>
                  </details>
                </div>
              </div>

`);
