window.EulerAcademy.registerAxis('chem-08', 'c08-ax1', `

              <div class="space-y-6">
                <!-- 1. Forced Transformation Principle, Polarity & Electrode Selection -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. مبدأ التحول القسري (التحليل الكهربائي)، قطبية الإلكترودين، وجرد التفاعلات الممكنة</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 95</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) مبدأ التحول القسري ومقارنته بالعمود التلقائي:</b>
                      • <b>التحول القسري:</b> يفرض مولد للتوتر المستمر $G$ على المجموعة الكيميائية تطوراً في <b>المنحى المعاكس للتطور التلقائي</b> (بعيداً عن حالة التوازن: $Q_r$ يبتعد عن $K$)، حيث تتحوّل <b>الطاقة الكهربائية إلى طاقة كيميائية</b>.<br/>
                      • <b>انقلاب القطبية مع ثبات وظيفة الإلكترود (قاعدة ذهبية!):</b><br/>
                      1) <b>الأنود (Anode = أكسدة دوماً!):</b> يكون متصلاً بالقطب <b>الموجب ($\\oplus$) للمولد</b> (يسحب المولد الإلكترونات من الأنود نحو قطبه $\\oplus$، بينما يدخل التيار الاصطلاحي $I$ عبر الأنود).<br/>
                      2) <b>الكاثود (Cathode = اختزال دوماً!):</b> يكون متصلاً بالقطب <b>السالب ($\\ominus$) للمولد</b> (يدفع المولد الإلكترونات نحو الكاثود، وتنجذب نحوه الكاتيونات $C^+$).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🧪 ب) منهجية جرد الأنواع الكيميائية وتحديد التفاعلين:</b>
                      عند تحليل محلول مائي داخل إلكتروليزور، نجرد <b>3 مصادر للأنواع القابلة للأكسدة أو الاختزال</b>:<br/>
                      • <b>أيونات المحلول</b> (مثل $\\text{Cu}^{2+}, \\text{Br}^-, \\text{Cl}^-, \\text{Sn}^{2+}, \\text{H}^+$)،<br/>
                      • <b>الماء المذيب $\\text{H}_2\\text{O}$</b> (مختزل عند الأنود: $2\\text{H}_2\\text{O} \\rightleftharpoons \\text{O}_2(g) + 4\\text{H}^+ + 4e^-$؛ ومؤكسد عند الكاثود: $2\\text{H}_2\\text{O} + 2e^- \\rightleftharpoons \\text{H}_2(g) + 2\\text{HO}^-$)،<br/>
                      • <b>معدن الإلكترودات</b> إذا لم تكن خامدة (مثل نحاس الأنود القابل للتآكل $\\text{Cu} \\rightleftharpoons \\text{Cu}^{2+} + 2e^-$ عكس الغرافيت والبلاتين الخامدين).<br/>
                      • <b>قاعدة الأسهم:</b> أنصاف المعادلات بسهمين ($\\rightleftharpoons$)، والمعادلة الحصيلة للتحليل الكهربائي <b>بسهم واحد ($\\longrightarrow$)</b> (تحول قسري ما دام $I \\neq 0$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Electrolyzer Polarity & Charge Flow vs Pile Comparison -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardElectrolyzerPolarityAndFlow">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>⚡ التبيانة التجريبية للمحلل الكهربائي ومنحى حملة الشحنة ($e^-$ والأيونات) مقارنةً مع العمود</span>
                      <span class="text-[11px] font-mono text-emerald-400">Anode (+) [Oxydation] | Cathode (-) [Reduction]</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC8Ax1Y" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrC8Ax1C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrC8Ax1R" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Electrolyzer Cell -->
                        <rect x="12" y="12" width="380" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="202" y="28" fill="#67e8f9" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Electrolyse (Transformation forcee)</text>

                        <!-- Top Generator G (+ on LEFT, - on RIGHT) -->
                        <circle cx="202" cy="56" r="14" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>
                        <text x="202" y="60" fill="#6ee7b7" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">G</text>
                        <text x="179" y="52" fill="#fda4af" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">+</text>
                        <text x="225" y="52" fill="#67e8f9" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">-</text>

                        <!-- Left Wire (Anode +): e- flows right into +, I flows down into Anode -->
                        <polyline points="188,56 112,56 112,118" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="126" y1="56" x2="162" y2="56" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arrC8Ax1Y)"/>
                        <text x="144" y="47" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">e-</text>
                        <line x1="112" y1="74" x2="112" y2="104" stroke="#f43f5e" stroke-width="1.8" marker-end="url(#arrC8Ax1R)"/>
                        <text x="98" y="92" fill="#fda4af" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">I</text>

                        <!-- Right Wire (Cathode -): e- flows right from - into Cathode, I flows up from Cathode -->
                        <polyline points="216,56 292,56 292,118" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
                        <line x1="242" y1="56" x2="278" y2="56" stroke="#fbbf24" stroke-width="1.8" marker-end="url(#arrC8Ax1Y)"/>
                        <text x="260" y="47" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">e-</text>
                        <line x1="292" y1="104" x2="292" y2="74" stroke="#f43f5e" stroke-width="1.8" marker-end="url(#arrC8Ax1R)"/>
                        <text x="306" y="92" fill="#fda4af" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="start">I</text>

                        <!-- Beaker & Electrolyte -->
                        <rect x="44" y="132" width="316" height="84" rx="6" fill="rgba(34,211,238,0.08)" stroke="#475569" stroke-width="1.4"/>
                        <line x1="44" y1="142" x2="360" y2="142" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3,3" opacity="0.6"/>

                        <!-- Anode (left) and Cathode (right) electrodes -->
                        <rect x="105" y="118" width="14" height="82" rx="2" fill="#fb7185" fill-opacity="0.35" stroke="#fda4af" stroke-width="1.6"/>
                        <rect x="285" y="118" width="14" height="82" rx="2" fill="#34d399" fill-opacity="0.35" stroke="#6ee7b7" stroke-width="1.6"/>

                        <!-- Clear Anode/Cathode & Ox/Red labels -->
                        <text x="72" y="114" fill="#fda4af" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">Anode (+)</text>
                        <text x="74" y="176" fill="#fda4af" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">Ox</text>

                        <text x="332" y="114" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">Cathode (-)</text>
                        <text x="330" y="176" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">Red</text>

                        <!-- Ion migrations inside solution -->
                        <text x="202" y="160" fill="#fde68a" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">Anions A-</text>
                        <line x1="234" y1="166" x2="170" y2="166" stroke="#fbbf24" stroke-width="1.5" marker-end="url(#arrC8Ax1Y)"/>
                        <text x="202" y="191" fill="#67e8f9" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">Cations C+</text>
                        <line x1="170" y1="197" x2="234" y2="197" stroke="#22d3ee" stroke-width="1.5" marker-end="url(#arrC8Ax1C)"/>

                        <!-- Right Panel: Pile vs Electrolysis Matrix -->
                        <rect x="404" y="12" width="264" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="536" y="30" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Pile vs Electrolyse (2BAC PC)</text>
                        <line x1="416" y1="40" x2="656" y2="40" stroke="#334155" stroke-width="1"/>

                        <text x="536" y="64" fill="#e2e8f0" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">Sens: Qr -&gt; K (Spont) | Inverse (Force)</text>
                        <line x1="420" y1="78" x2="652" y2="78" stroke="#1e293b" stroke-width="1"/>
                        <text x="536" y="100" fill="#fda4af" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">Anode (Ox) : (-) Pile | (+) Electrol.</text>
                        <line x1="420" y1="114" x2="652" y2="114" stroke="#1e293b" stroke-width="1"/>
                        <text x="536" y="136" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">Cathode (Red): (+) Pile | (-) Electrol.</text>
                        <line x1="420" y1="150" x2="652" y2="150" stroke="#1e293b" stroke-width="1"/>
                        <text x="536" y="172" fill="#7dd3fc" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">Energie : Chim-&gt;Elec | Elec-&gt;Chim</text>
                        <line x1="420" y1="186" x2="652" y2="186" stroke="#1e293b" stroke-width="1"/>
                        <text x="536" y="210" fill="#cbd5e1" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">Electrodes: (=) | Bilan: (-&gt;)</text>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في التحول القسري وتحديد تفاعلات الإلكترودين (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">لا تخلط قطبية العمود بالمحلل!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. الخلط القاتل في الإشارة بين أنود العمود ($\\ominus$) وأنود المحلل ($\\oplus$):</b>
                      تبقى القاعدة المطلقة: <b>الأنود مقر الأكسدة دائماً</b> والكاثود مقر الاختزال دائماً؛ لكن في المحلل الكهربائي يُوصل الأنود بقطب المولد <b>الموجب ($\\oplus$)</b> والكاثود بقطبه <b>السالب ($\\ominus$)</b>!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. إهمال الماء $\\text{H}_2\\text{O}$ أو تأكسد معدن الإلكترود نفسه:</b>
                      في محلول مائي، قد يتدخل الماء كمختزل (ينتج $\\text{O}_2$ و$\\text{H}^+$ فيحمر أزرق البروموتيمول حول الأنود) أو مؤكسد (ينتج $\\text{H}_2$ و$\\text{HO}^-$ فيزرق الكاشف حول الكاثود)؛ وإذا كان الأنود من فلز قابل للأكسدة ($\\text{Cu}$ أو $\\text{Ag}$) فقد يتآكل هو نفسه!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ اختزال كاتيونات القلويات مثل $\\text{Na}^+$ أو أنيونات $\\text{SO}_4^{2-}$:</b>
                      أيونات $\\text{Na}^+, \\text{K}^+$ في المحاليل المائية عاجزة عملياً عن الاختزال أمام اختزال الماء الذي يعطي غاز $\\text{H}_2$ و$\\text{HO}^-$؛ وبالمثل تبقى أيونات $\\text{SO}_4^{2-}$ متفرجة أمام أكسدة الماء التي تعطي غاز $\\text{O}_2$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. نسيان سهم التحول القسري الأحادي ($\\longrightarrow$) في المعادلة الحصيلة:</b>
                      تُكتب أنصاف المعادلات بجوار الإلكترودين بسهمين ($\\rightleftharpoons$)، أما المعادلة الحصيلة للتحليل الكهربائي فتُكتب دوماً بسهم وحيد ($\\longrightarrow$).
                    </div>
                  </div>
                </div>

                <!-- 3. Two Worked National-Grade Applications with Grading Rubrics -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">2. تطبيقان نموذجيان محرران بسلم التنقيط (معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400 font-mono">المنهجية الكاملة 20/20</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800 mb-5">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): التحليل الكهربائي لمحلول برومور النحاس II ($\\text{Cu}^{2+} + 2\\text{Br}^-$)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نُعطي ثابتة التوازن المقرونة بالمعادلة $\\text{Cu}(s) + \\text{Br}_2(aq) \\rightleftharpoons \\text{Cu}^{2+}(aq) + 2\\text{Br}^-(aq)$ عند $25^\\circ\\text{C}$ هي $K = 1.2\\times 10^{25}$. نضع محلولاً مائياً لبرومور النحاس II في محلل كهربائي بإلكترودين من الغرافيت $A$ و$B$، ونصله بمولد مستمر، فنلاحظ توضع فلز النحاس على الإلكترود $A$ وظهور تلون أصفر-بني لثنائي البروم $\\text{Br}_2$ بجوار الإلكترود $B$.<br/>
                      <b>1.</b> استنتج، اعتماداً على $K$، أن تكون $\\text{Cu}$ و$\\text{Br}_2$ انطلاقاً من $\\text{Cu}^{2+}$ و$\\text{Br}^-$ لا يمكن أن يحدث تلقائياً بل هو تحول قسري. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> حدّد الأنود والكاثود بين $A$ و$B$، وقطب المولد المرتبط بكل منهما، ثم اكتب نصف المعادلة عند كل إلكترود والمعادلة الحصيلة. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> حدّد منحى حركة كل من الإلكترونات خارجياً، وأيونات $\\text{Cu}^{2+}$ و$\\text{Br}^-$ داخل المحلول. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تعليل التحول القسري (0.50 ن):</b><br/>
                      بالنسبة للمعادلة المعكوسة $\\text{Cu}^{2+} + 2\\text{Br}^- \\rightleftharpoons \\text{Cu} + \\text{Br}_2$، تساوي ثابتة التوازن $K' = \\frac{1}{K} \\approx 8.3\\times 10^{-26} \\ll 1$. تطور $\\text{Cu}^{2+} + 2\\text{Br}^-$ نحو $\\text{Cu} + \\text{Br}_2$ يعاكس المنحى التلقائي (حيث $K=1.2\\times 10^{25}$ يرجّح بشدة $\\text{Cu}^{2+} + 2\\text{Br}^-$)، إذن هو <b>تحول قسري</b> يفرضه المولد.</p>
                      <p><b>2. الإلكترودان والمعادلات (1.00 ن):</b><br/>
                      • بجوار $B$ يتكوّن $\\text{Br}_2$ وفق أكسدة: $2\\text{Br}^-(aq) \\rightleftharpoons \\text{Br}_2(aq) + 2e^- \\implies$ <b>$B$ هو الأنود</b>، وهو متصل بالقطب <b>الموجب ($\\oplus$)</b> للمولد.<br/>
                      • بجوار $A$ يترسب النحاس وفق اختزال: $\\text{Cu}^{2+}(aq) + 2e^- \\rightleftharpoons \\text{Cu}(s) \\implies$ <b>$A$ هو الكاثود</b>، وهو متصل بالقطب <b>السالب ($\\ominus$)</b> للمولد.<br/>
                      • المعادلة الحصيلة: <b>$\\text{Cu}^{2+}(aq) + 2\\text{Br}^-(aq) \\longrightarrow \\text{Cu}(s) + \\text{Br}_2(aq)$</b>.</p>
                      <p><b>3. حركة حملة الشحنة (0.50 ن):</b><br/>
                      تنتقل الإلكترونات $e^-$ في الدارة الخارجية من الأنود $B$ نحو القطب $\\oplus$ ومن $\\ominus$ نحو الكاثود $A$؛ وداخل المحلول تهاجر الكاتيونات $\\text{Cu}^{2+}$ نحو الكاثود $A$ والأنيونات $\\text{Br}^-$ نحو الأنود $B$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): محلول كلورور الصوديوم ($\\text{Na}^+ + \\text{Cl}^-$) وتدخل الماء والمزدوجات</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نجري تحليلاً كهربائياً لمحلول مائي مركز لكلورور الصوديوم ($\\text{Na}^+ + \\text{Cl}^-$) بقطرات من الفينول فتالين وإلكترودي غرافيت خامدين $E_1$ (المتصل بالقطب $\\oplus$) و$E_2$ (المتصل بالقطب $\\ominus$). المزدوجات المتدخلة أو المحتملة: $(\\text{Cl}_2/\\text{Cl}^-)$، $(\\text{O}_2/\\text{H}_2\\text{O})$، $(\\text{H}_2\\text{O}/\\text{H}_2)$، $(\\text{Na}^+/\\text{Na})$. نلاحظ تصاعد غاز ثنائي الكلور $\\text{Cl}_2$ عند $E_1$، وتصاعد غاز قابل للانفجار ($\\text{H}_2$) مع تلوّن المحلول بالوردي البنفسجي بجوار $E_2$.<br/>
                      <b>1.</b> اجرد الأنواع الموجودة واكتب جميع أنصاف المعادلات الممكنة نظرياً عند كل من $E_1$ و$E_2$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> استنتج التفاعلين الحقيقيين اللذين حدثا وفسّر ظهور اللون الوردي بجوار $E_2$، ثم اكتب المعادلة الحصيلة. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. جرد الأنواع والتفاعلات الممكنة نظرياً (0.75 ن):</b><br/>
                      الأنواع: $\\text{Na}^+(aq),\\; \\text{Cl}^-(aq),\\; \\text{H}_2\\text{O}(\\ell)$ (الغرافيت خامل لا يتفاعل).<br/>
                      • بجوار $E_1$ (الأنود $\\oplus$، أكسدة المختزلات): $2\\text{Cl}^- \\rightleftharpoons \\text{Cl}_2(g) + 2e^-$ أو $2\\text{H}_2\\text{O} \\rightleftharpoons \\text{O}_2(g) + 4\\text{H}^+ + 4e^-$.<br/>
                      • بجوار $E_2$ (الكاثود $\\ominus$، اختزال المؤكسدات): $2\\text{H}_2\\text{O} + 2e^- \\rightleftharpoons \\text{H}_2(g) + 2\\text{HO}^-$ أو $\\text{Na}^+ + e^- \\rightleftharpoons \\text{Na}(s)$.</p>
                      <p><b>2. التفاعلان الفعليان وتعليل اللون الوردي والحصيلة (0.75 ن):</b><br/>
                      • نظراً لظهور $\\text{Cl}_2$ عند الأنود $E_1$: التفاعل هو <b>$2\\text{Cl}^- \\rightleftharpoons \\text{Cl}_2(g) + 2e^-$</b>.<br/>
                      • ونظراً لتكون $\\text{H}_2$ وارتفاع $pH$ (تلوّن الفينول فتالين بالوردي بفضل تكوّن أيونات الهيدروكسيد $\\text{HO}^-$) عند الكاثود $E_2$: التفاعل هو <b>$2\\text{H}_2\\text{O} + 2e^- \\rightleftharpoons \\text{H}_2(g) + 2\\text{HO}^-$</b>.<br/>
                      • المعادلة الحصيلة: <b>$2\\text{Cl}^-(aq) + 2\\text{H}_2\\text{O}(\\ell) \\longrightarrow \\text{Cl}_2(g) + \\text{H}_2(g) + 2\\text{HO}^-(aq)$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">فخ الأنود القابل للتآكل (Électrode attaquable) في تنقية النحاس!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نجري التحليل الكهربائي لمحلول كبريتات النحاس II ($\\text{Cu}^{2+} + \\text{SO}_4^{2-}$) باستعمال إلكترودين من النحاس ($\\text{Cu}(s)$) بدلاً من الغرافيت. نلاحظ انطلاقاً من القياسات أن تركيز $[\\text{Cu}^{2+}]$ في المحلول الأزرق لا يتغير بتاتاً مع مرور الزمن، ولا يتصاعد أي غاز عند الإلكترودين! فسّر ذلك بكتابة نصفي المعادلة عند الأنود والكاثود!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• لأن الإلكترودين من النحاس غير خاملين، يتأكسد معدن النحاس مباشرة عند <b>الأنود ($\\oplus$) القابل للتآكل</b> أسهل من الماء: <b>$\\text{Cu}(s) \\rightleftharpoons \\text{Cu}^{2+}(aq) + 2e^-$</b> (يتآكل الأنود ويزوّد المحلول بأيونات $\\text{Cu}^{2+}$).<br/>
                      • وفي نفس الوقت تختزل أيونات المحلول عند <b>الكاثود ($\\ominus$)</b>: <b>$\\text{Cu}^{2+}(aq) + 2e^- \\rightleftharpoons \\text{Cu}(s)$</b> (يترسب النحاس النقي).<br/>
                      • كل مول يتأكسد عند الأنود يعوّض مولاً يترسب عند الكاثود ($n(\\text{Cu}^{2+}) = \\text{cte}$)، ولذا يبقى $[\\text{Cu}^{2+}]$ واللون الأزرق ثابتين — وهذا مبدأ <b>تنقية النحاس بالتحليل الكهربائي</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
