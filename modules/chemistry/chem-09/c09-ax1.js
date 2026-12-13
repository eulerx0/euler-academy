window.EulerAcademy.registerAxis('chem-09', 'c09-ax1', `

              <div class="space-y-6">
                <!-- 1. Functional Groups & IUPAC Nomenclature (<= 5 Carbons) -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. المجموعات المميزة الأربعة والتسمية النظامية (IUPAC — حتى 5 ذرات كربون)</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 97</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🧪 أ) المجموعات المميزة وأصناف الكحولات:</b>
                      • <b>الكحولات (<code>Alcools</code>):</b> تضم مجموعة الهيدروكسيل <b>$-\\text{OH}$</b> مرتبطة بكربون رباعي الأوجه ($\\text{R}-\\text{OH}$). وتُصنَّف حسب عدد الجذور الألكيلية المرتبطة بالكربون الوظيفي $\\text{C}-\\text{OH}$ إلى:<br/>
                      1) <b>أولي ($1^\\circ$):</b> $\\text{R}-\\text{CH}_2-\\text{OH}$ (مثل الإيثانول).<br/>
                      2) <b>ثانوي ($2^\\circ$):</b> $\\text{R}_1-\\text{CH}(\\text{OH})-\\text{R}_2$ (مثل <code>propan-2-ol</code>).<br/>
                      3) <b>ثالثي ($3^\\circ$):</b> $\\text{R}_1\\text{R}_2\\text{R}_3\\text{C}-\\text{OH}$ (مثل <code>2-méthylpropan-2-ol</code>).<br/>
                      • <b>الأحماض الكربوكسيلية (<code>Acides carboxyliques</code>):</b> تضم مجموعة الكربوكسيل <b>$-\\text{COOH}$</b> (أو $-\\text{CO}_2\\text{H}$)، وكربونها الوظيفي يأخذ دوماً <b>الرقم 1</b>.<br/>
                      • <b>الإسترات (<code>Esters</code>):</b> تضم المجموعة المميزة <b>$-\\text{COO}-$</b> ($\\text{R}-\\text{COO}-\\text{R}'$).<br/>
                      • <b>أنهيدريدات الحمض (<code>Anhydrides</code>):</b> تضم المجموعة <b>$-\\text{CO}-\\text{O}-\\text{CO}-$</b> (سيدرس تفاعلها السريع والكلي في الدرس 10).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📐 ب) التسمية النظامية (حتى 5 ذرات كربون) والتفكيك العكسي للإستر:</b>
                      • <b>اسم الإستر (<code>Alcanoate d'alkyle</code>):</b> يتكوّن من شقّين:<br/>
                      1) الشق الحمضي <b>$\\text{R}-\\text{COO}-$</b> (يضم كربون $=\\text{O}$ الذي يأخذ الرقم <b>1</b>): <b>ألكان + وات (<code>-oate</code>)</b> (أو مع تفرعاته).<br/>
                      2) الشق الكحولي <b>$-\\text{R}'$</b> (ترقيمه من الكربون المرتبط بالأكسجين $-\\text{O}-$ بالرقم <b>1&#39;</b>): <b>الألكيل (<code>d'alkyle</code>)</b> (قد يتفرع مثل <code>1-méthyléthyle</code>).<br/>
                      • <b>التفكيك العكسي لإستر إلى حمض + كحول:</b> نقطع الرابطة الأحادية $\\text{C}(=\\text{O})\\!\\boldsymbol{-}\\!\\text{O}\\text{R}'$:<br/>
                      – الطرف الذي يحمل الرابطة المزدوجة <b>$=\\text{O}$</b> يأخذ $-\\text{OH}$ ليعطي <b>الحمض $\\text{R}-\\text{COOH}$</b>.<br/>
                      – الطرف المرتبط بالأكسجين الأحادي <b>$-\\text{O}-\\text{R}'$</b> يأخذ $\\text{H}$ ليعطي <b>الكحول $\\text{R}'-\\text{OH}$</b>.
                    </div>
                  </div>

                  <!-- SVG Diagram: 4 Functional Groups + Ester Splitting & Alcohol Classification -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardOrganicGroupsAndEsterNomenclature">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🔬 بطاقة المجموعات المميزة الأربعة وقواعد ترقيم وتفكيك الإستر ($\\text{R}-\\text{COO}-\\text{R}'$)</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$\\text{Alcanoate} (C=O, \\#1) + \\text{Alkyle} (-O-, \\#1')$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <!-- Left Panel: 4 Functional Groups -->
                        <rect x="12" y="12" width="290" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="25.5" y="17.8" width="263.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="4 \\text{Groupes caracteristiques} (2BAC PC)"></div></foreignObject>
                        <line x1="24" y1="40" x2="290" y2="40" stroke="#334155" stroke-width="1"/>

                        <text x="26" y="64" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace">1. Alcool:</text>
                        <foreignObject x="120" y="51.8" width="104.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e2e8f0;font-size:9.12px;font-weight:700;" data-svg-math="R - CH2 - OH"></div></foreignObject>
                        <foreignObject x="57" y="69.8" width="200.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.49px;" data-svg-math="(\\text{Hydroxyle} -OH \\text{sur} C \\text{tetragonal})"></div></foreignObject>
                        <line x1="24" y1="90" x2="290" y2="90" stroke="#1e293b" stroke-width="1"/>

                        <text x="26" y="112" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace">2. Acide:</text>
                        <foreignObject x="120" y="99.8" width="116.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e2e8f0;font-size:9.12px;font-weight:700;" data-svg-math="R - C(=O) - OH"></div></foreignObject>
                        <foreignObject x="41" y="117.8" width="232.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.49px;" data-svg-math="(\\text{Carboxyle} -COOH, \\text{Carbone} \\#1 \\text{toujours})"></div></foreignObject>
                        <line x1="24" y1="138" x2="290" y2="138" stroke="#1e293b" stroke-width="1"/>

                        <text x="26" y="160" fill="#6ee7b7" font-size="9" font-weight="bold" font-family="monospace">3. Ester:</text>
                        <foreignObject x="120" y="147.8" width="142.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e2e8f0;font-size:9.12px;font-weight:700;" data-svg-math="R - C(=O) - O - R'"></div></foreignObject>
                        <foreignObject x="65" y="165.8" width="184.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.49px;" data-svg-math="(\\text{Alcanoate} d'alkyle, R' \\neq H)"></div></foreignObject>
                        <line x1="24" y1="186" x2="290" y2="186" stroke="#1e293b" stroke-width="1"/>

                        <text x="26" y="206" fill="#d8b4fe" font-size="9" font-weight="bold" font-family="monospace">4. Anhydride:</text>
                        <foreignObject x="120" y="194.4" width="93.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e2e8f0;font-size:8.64px;font-weight:700;" data-svg-math="R-CO-O-CO-R"></div></foreignObject>
                        <foreignObject x="46.5" y="211.8" width="221.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.49px;" data-svg-math="(\\text{Groupe} -CO-O-CO- : vu \\text{au cours} \\#10)"></div></foreignObject>

                        <!-- Right Panel: Splitting Example of propanoate d'ethyle (5 C) & Inverted Ester Trap -->
                        <rect x="314" y="12" width="354" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="347" y="17.8" width="288.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Exemple IUPAC} (5 C) \\&amp; \\text{Coupure de} l'ester"></div></foreignObject>
                        <line x1="326" y1="40" x2="656" y2="40" stroke="#334155" stroke-width="1"/>

                        <!-- Ester structural formula drawn cleanly -->
                        <foreignObject x="352" y="61.7" width="123.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:10.56px;font-weight:700;" data-svg-math="CH3 - CH2 - C"></div></foreignObject>
                        <foreignObject x="458" y="44.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="= O"></div></foreignObject>
                        <foreignObject x="488" y="61.7" width="138.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:10.56px;font-weight:700;" data-svg-math="- O - CH2 - CH3"></div></foreignObject>

                        <!-- Numbering bubbles -->
                        <text x="364" y="94" fill="#94a3b8" font-size="8.5" font-family="monospace" text-anchor="middle">3</text>
                        <text x="406" y="94" fill="#94a3b8" font-size="8.5" font-family="monospace" text-anchor="middle">2</text>
                        <text x="448" y="94" fill="#22d3ee" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">1</text>
                        <text x="536" y="94" fill="#34d399" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">1&#39;</text>
                        <text x="580" y="94" fill="#94a3b8" font-size="8.5" font-family="monospace" text-anchor="middle">2&#39;</text>

                        <!-- Cleavage dashed red line between C(=O) and O -->
                        <line x1="484" y1="54" x2="484" y2="104" stroke="#f43f5e" stroke-width="2" stroke-dasharray="4,3"/>
                        <foreignObject x="420" y="108.1" width="128.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Coupure} C(=O) - O"></div></foreignObject>

                        <!-- Acid vs Alcohol products -->
                        <rect x="330" y="132" width="160" height="44" rx="6" fill="rgba(34,211,238,0.12)" stroke="#22d3ee" stroke-width="1"/>
                        <foreignObject x="349" y="138.1" width="122.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Propanoate} (3 C)"></div></foreignObject>
                        <foreignObject x="362.5" y="155.8" width="95.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="CH3-CH2-COOH"></div></foreignObject>

                        <rect x="502" y="132" width="152" height="44" rx="6" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="1"/>
                        <foreignObject x="522.5" y="138.1" width="111.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="d'ethyle (2 C)"></div></foreignObject>
                        <foreignObject x="536" y="155.8" width="84.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="CH3-CH2-OH"></div></foreignObject>

                        <foreignObject x="346" y="191.1" width="290.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Piege inverse}: R'-O-CO-R (C=O \\text{reste} l'acide!)"></div></foreignObject>
                        <foreignObject x="359" y="208.8" width="264.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.68px;" data-svg-math="Max 5 \\text{atomes} C (\\text{Programme officiel} 2BAC PC)"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Lethal Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في التسمية النظامية وتفكيك الإسترات (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">احذر قلب صيغة الإستر وإهمال كربون $-\\text{COO}-$!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. فخ الصيغة المقلوبة لإستر ($\\text{R}'-\\text{O}-\\text{CO}-\\text{R}$):</b>
                      في الفروض الوطنية كثيراً ما يُكتب الإستر معكوساً مثل $\\text{CH}_3-\\text{CH}_2-\\text{O}-\\text{CO}-\\text{H}$! هنا الشق الحمضي يوجد على <b>اليمين</b> (الذي يضم $-\\text{CO}-$) وهو الميثانوات ($\\text{H}-\\text{COOH}$)، والشق الكحولي على اليسار وهو الإيثيل (الإيثانول)! دائماً اتبع ذرة الكربون $C=O$.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. الترقيم الخاطئ للشق الكحولي المتفرع (-1&#39;-):</b>
                      عند وجود تفرع في المجموعة $-\\text{R}'$ للإستر، يبدأ الترقيم ($1'$) <b>إلزامياً من الكربون المتصل بالأكسجين $-\\text{O}-$</b> وليس من طرف السلسلة الأبعد! فمجموعة $-\\text{CH}(\\text{CH}_3)_2$ تُسمى <code>1-méthyléthyle</code> (مشتقة من كحول ثانوي <code>propan-2-ol</code>).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. نسيان كربون المجموعة الوظيفية في التعداد:</b>
                      في $\\text{CH}_3-\\text{CH}_2-\\text{COOH}$ توجد <b>3</b> ذرات كربون (وليس 2!) لذا فهو <b>حمض البروبانويك</b>. وكذلك الميثانوات $\\text{H}-\\text{COO}-\\text{R}'$ يضم ذرة كربون واحدة في الشق الحمضي.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. الخلط في أصناف الكحولات والحد الرسمي (5 ذرات كربون):</b>
                      يُحدَّد صنف الكحول بعدد الكربونات المرتبطة مباشرةً بالكربون الوظيفي $\\text{C}-\\text{OH}$ وليس بعدد الكربونات الإجمالي؛ مثلاً <code>butan-2-ol</code> كحول ثانوي ($2^\\circ$) أما <code>2-méthylpropan-1-ol</code> فهو كحول أولي ($1^\\circ$)! كما تقتصر التسمية في <code>2BAC PC</code> على ما لا يتجاوز 5 ذرات كربون.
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): تفكيك إستر معطى بصيغة مقلوبة وتسميته النظامية</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر المركب العضوي $(E)$ ذا الصيغة نصف المنشورة: $\\text{CH}_3-\\text{CH}(\\text{CH}_3)-\\text{O}-\\text{CO}-\\text{CH}_3$ (يضم $5$ ذرات كربون).<br/>
                      <b>1.</b> سمِّ المجموعة المميزة التي ينتمي إليها $(E)$ وأعطِ اسمه النظامي حسب قواعد IUPAC. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> أوجد الصيغة نصف المنشورة والاسم النظامي لكل من الحمض الكربوكسيلي $(A)$ والكحول $(B)$ اللذين يُمكنان من اصطناع $(E)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> حدّد صنف الكحول $(B)$ مع التعليل. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المجموعة المميزة والتسمية النظامية (0.75 ن):</b><br/>
                      • ينتمي المركب $(E)$ إلى فئة <b>الإسترات</b> (المجموعة المميزة $-\\text{COO}-$ كُتبت مقلوبة على شكل $-\\text{O}-\\text{CO}-$).<br/>
                      • الطرف الحمضي $-\\text{CO}-\\text{CH}_3$ يضم كربونين (<code>éthanoate</code>)، والطرف الكحولي $-\\text{CH}(\\text{CH}_3)_2$ يبدأ الترقيم $1'$ من الكربون المتصل بالأكسجين (<code>1-méthyléthyle</code>).<br/>
                      • الاسم النظامي: <b>إيثانوات 1-ميثيل إيثيل (<code>Éthanoate de 1-méthyléthyle</code>)</b>.</p>
                      <p><b>2. الحمض $(A)$ والكحول $(B)$ الموافقان (0.75 ن):</b><br/>
                      • الحمض $(A)$: <b>$\\text{CH}_3-\\text{COOH}$</b> — <b>حمض الإيثانويك (<code>Acide éthanoïque</code>)</b>.<br/>
                      • الكحول $(B)$: <b>$\\text{CH}_3-\\text{CH}(\\text{OH})-\\text{CH}_3$</b> — <b>بروبان-2-ول (<code>Propan-2-ol</code>)</b>.</p>
                      <p><b>3. صنف الكحول $(B)$ (0.50 ن):</b><br/>
                      الكربون الوظيفي المرتبط بـ $-\\text{OH}$ مرتبط بـ <b>ذرتي كربون</b> (ويحمل ذرة هيدروجين واحدة)، إذن $(B)$ <b>كحول ثانوي ($2^\\circ$)</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): إحصاء متماكبات $\\text{C}_4\\text{H}_8\\text{O}_2$ وأصناف كحولات $\\text{C}_4\\text{H}_{10}\\text{O}$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> اكتب الصيغ نصف المنشورة وسمِّ الإسترات الأربعة الممكنة التي صيغتها الإجمالية $\\text{C}_4\\text{H}_8\\text{O}_2$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> أعطِ اسماً وصيغةً لكحول صيغته $\\text{C}_4\\text{H}_{10}\\text{O}$ يكون في المرة الأولى ثانوياً ($2^\\circ$) وفي المرة الثانية ثالثياً ($3^\\circ$). <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الإسترات الأربعة ذات الصيغة $\\text{C}_4\\text{H}_8\\text{O}_2$ (1.00 ن):</b><br/>
                      • <b>بروبانوات الميثيل:</b> $\\text{CH}_3-\\text{CH}_2-\\text{COO}-\\text{CH}_3$ (<code>Propanoate de méthyle</code>)<br/>
                      • <b>إيثانوات الإيثيل:</b> $\\text{CH}_3-\\text{COO}-\\text{CH}_2-\\text{CH}_3$ (<code>Éthanoate d'éthyle</code>)<br/>
                      • <b>ميثانوات البروبيل:</b> $\\text{H}-\\text{COO}-\\text{CH}_2-\\text{CH}_2-\\text{CH}_3$ (<code>Méthanoate de propyle</code>)<br/>
                      • <b>ميثانوات 1-ميثيل إيثيل:</b> $\\text{H}-\\text{COO}-\\text{CH}(\\text{CH}_3)_2$ (<code>Méthanoate de 1-méthyléthyle</code>)</p>
                      <p><b>2. كحولا $\\text{C}_4\\text{H}_{10}\\text{O}$ (0.50 ن):</b><br/>
                      • ثانوي ($2^\\circ$): $\\text{CH}_3-\\text{CH}(\\text{OH})-\\text{CH}_2-\\text{CH}_3$ (<code>Butan-2-ol</code>).<br/>
                      • ثالثي ($3^\\circ$): $\\text{CH}_3-\\text{C}(\\text{OH})(\\text{CH}_3)-\\text{CH}_3$ (<code>2-méthylpropan-2-ol</code>).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تحديد إستر من كتلته المولية وصنف الكحول الناتج!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    إستر عضوي $(E)$ كتلته المولية $M(E) = 102\\text{ g}\\cdot\\text{mol}^{-1}$ ($M(\\text{C})=12,\\; M(\\text{H})=1,\\; M(\\text{O})=16\\text{ g/mol}$). عند حلمأته يعطي حمضاً كربوكسيلياً متعادلاً يضم $3$ ذرات كربون وكحولاً لا ينفصل لصنف ثالثي.<br/>
                    1) أوجد الصيغة الإجمالية العامة لإستر مشبع من شكل $\\text{C}_n\\text{H}_{2n}\\text{O}_2$ واستنتج $n$.<br/>
                    2) سمِّ الإستر $(E)$ واذكر اسم الكحول وصنفه!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• الكتلة المولية: $M(\\text{C}_n\\text{H}_{2n}\\text{O}_2) = 12n + 2n + 32 = 14n + 32 = 102 \\implies 14n = 70 \\implies$ <b>$n = 5$</b>، إذن الصيغة الإجمالية هي <b>$\\text{C}_5\\text{H}_{10}\\text{O}_2$</b>.<br/>
                      • بما أن الحمض يضم $3$ ذرات كربون فهو <b>حمض البروبانويك</b> ($\\text{CH}_3-\\text{CH}_2-\\text{COOH}$)، وتبقى للكحول $5 - 3 = 2$ ذرتا كربون: فهو <b>الإيثانول</b> ($\\text{CH}_3-\\text{CH}_2-\\text{OH}$)، وهو كحول <b>أولي ($1^\\circ$)</b>.<br/>
                      • ومنه $(E)$ هو <b>بروبانوات الإيثيل (<code>Propanoate d'éthyle</code>)</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
