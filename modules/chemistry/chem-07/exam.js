window.EulerAcademy.registerExam('chem-07', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°7 Chimie (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°7 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°7 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في الأعمدة الكهروكيميائية (القطبية via $Q_{r,i}$ والأمبيرمتر، القنطرة الملحية، التبيانة، وفاراداي بـ $z=6$)
              </h3>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 font-bold">
                المدة: ساعة ونصف (1h30)
              </span>
              <span class="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">
                النقطة: 20.00 / 20
              </span>
            </div>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">
            <b>توجيهات صارمة (2BAC PC):</b> تكتب معادلتا الإلكترودين <b>بسهمين ($\\rightleftharpoons$)</b> والمعادلة الحصيلة لاشتغال العمود <b>بسهم واحد ($\\longrightarrow$)</b>؛ ولا تُجمع أحجام نصفي العمود المعزولين عند حساب $Q_{r,i}$. المعطيات: $F = 9.65\\times 10^4\\text{ C}\\cdot\\text{mol}^{-1}$.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): التنبؤ بالقطبية، دور القنطرة الملحية، والتبيانة الاصطلاحية (عمود قصدير — فضة)</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نركّب عند $25^\\circ\\text{C}$ عموداً من نصفي عمود منفصلين: صفيحة قصدير $\\text{Sn}(s)$ مغمورة في $V_1 = 100\\text{ mL}$ من محلول نترات القصدير II ($[\\text{Sn}^{2+}]_i = 0.10\\text{ mol/L}$)، وصفيحة فضة $\\text{Ag}(s)$ مغمورة في $V_2 = 100\\text{ mL}$ من نترات الفضة ($[\\text{Ag}^+]_i = 0.050\\text{ mol/L}$)، وتصل بينهما قنطرة ملحية تحتوي على أيونات $(\\text{K}^+ + \\text{NO}_3^-)$.<br/>
                نعتبر المعادلة: $\\text{Sn}(s) + 2\\text{Ag}^+(aq) \\rightleftharpoons \\text{Sn}^{2+}(aq) + 2\\text{Ag}(s)$ بثابتة توازن $K = 1.0 \\times 10^{32}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>احسب خارج التفاعل البدئي $Q_{r,i}$ (دون جمع الحجمين!) وحدّد منحى التطور التلقائي للعمود والمعادلة الحصيلة لاشتغاله. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>حدّد الأنود ($\\ominus$) والكاثود ($\\oplus$) واكتب التفاعل عند كل إلكترود بالأسهم الصحيحة ثم التبيانة الاصطلاحية للعمود. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>ما الدور المزدوج للقنطرة الملحية؟ وحدّد منحى انتقال الإلكترونات والتيار وأيونات $\\text{K}^+$ و$\\text{NO}_3^-$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.50 نقط): تحديد القطبية بفخ الأمبيرمتر السالب والحصيلة الكتلية ($\\text{Co}/\\text{Cu}$)</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    ننجز عمود كوبالت/نحاس الممثل جانبه: $V_1 = 100\\text{ mL}$ من $(\\text{Co}^{2+}+\\text{SO}_4^{2-})$ بتركيز $[\\text{Co}^{2+}]_i = 0.10\\text{ mol/L}$ وصفيحة كوبالت $\\text{Co}(s)$؛ و$V_2 = 100\\text{ mL}$ من $(\\text{Cu}^{2+}+\\text{SO}_4^{2-})$ بتركيز $[\\text{Cu}^{2+}]_i = 0.25\\text{ mol/L}$ وصفيحة نحاس $\\text{Cu}(s)$.
                  </p>
                  <p>
                    نوصل قطب <b><code>A</code></b> للأمبيرمتر بصفيحة $\\text{Co}$ وقطب <b><code>COM</code></b> بصفيحة $\\text{Cu}$؛ فيشير الأمبيرمتر عند غلق القاطع إلى القيمة الثابتة <b>$I = -200\\text{ mA}$</b> طيلة مدة $\\Delta t = 4825\\text{ s}$. ($M(\\text{Co}) = 58.9\\text{ g/mol}$، $M(\\text{Cu}) = 63.5\\text{ g/mol}$).
                  </p>
                </div>

                <!-- Inline SVG Card: Co/Cu pile with A -> Co and COM -> Cu reading I = -200 mA -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamChem7Cell" viewBox="0 0 420 205" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <rect width="420" height="205" rx="12" fill="#020617"/>
                    <!-- Wire loop -->
                    <polyline points="82,110 82,36 168,36" fill="none" stroke="#94a3b8" stroke-width="2"/>
                    <rect x="168" y="22" width="84" height="28" rx="6" fill="#0f172a" stroke="#fbbf24" stroke-width="1.8"/>
                    <foreignObject x="162.5" y="27.8" width="95.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="I = -200mA"></div></foreignObject>
                    <foreignObject x="110" y="13.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                    <text x="260" y="24" fill="#cbd5e1" font-size="8.5" font-weight="bold" font-family="monospace">COM</text>
                    <polyline points="252,36 338,36 338,110" fill="none" stroke="#94a3b8" stroke-width="2"/>

                    <!-- Beaker Left Co -->
                    <rect x="34" y="102" width="110" height="90" rx="6" fill="rgba(15,23,42,0.85)" stroke="#475569" stroke-width="1.5"/>
                    <rect x="36" y="130" width="106" height="60" fill="rgba(148,163,184,0.12)"/>
                    <rect x="74" y="92" width="16" height="78" fill="#64748b" stroke="#cbd5e1"/>
                    <text x="82" y="84" fill="#e2e8f0" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Co(s)</text>
                    <foreignObject x="49" y="170.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.64px;" data-svg-math="Co2+(aq)"></div></foreignObject>

                    <!-- Beaker Right Cu -->
                    <rect x="276" y="102" width="110" height="90" rx="6" fill="rgba(15,23,42,0.85)" stroke="#475569" stroke-width="1.5"/>
                    <rect x="278" y="130" width="106" height="60" fill="rgba(14,165,233,0.18)"/>
                    <rect x="330" y="92" width="16" height="78" fill="#d97706" stroke="#fde68a"/>
                    <text x="338" y="84" fill="#fde68a" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Cu(s)</text>
                    <foreignObject x="291" y="170.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.64px;" data-svg-math="Cu2+(aq)"></div></foreignObject>

                    <!-- Salt Bridge -->
                    <path d="M 118 144 L 118 76 Q 118 66 130 66 L 290 66 Q 302 66 302 76 L 302 144 L 286 144 L 286 80 L 134 80 L 134 144 Z" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.4"/>
                    <text x="210" y="114" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">Pont salin</text>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>استغل الإشارة السالبة للأمبيرمتر ($I = -200\\text{ mA}$) لتحديد الأنود والكاثود واكتب المعادلتين والمعادلة الحصيلة. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>أثبت كمية الإلكترونات المتبادلة $n(e^-)$ وتقدم التفاعل $x$ خلال $\\Delta t = 4825\\text{ s}$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>احسب تغيري الكتلة $\\Delta m(\\text{Co})$ و$\\Delta m(\\text{Cu})$ (بالميليغرام مع الإشارة!) والتراكيز الجديدة $[\\text{Co}^{2+}]$ و$[\\text{Cu}^{2+}]$. <span class="font-mono text-cyan-400 text-[11px]">(2.50 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): الاستغلال المبياني لتطور كتلة الكاثود $\\Delta m(\\text{Ag}) = f(t)$</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-6 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    ننجز عموداً $\\ominus\\;\\text{Zn}(s) \\mid \\text{Zn}^{2+}(aq) \\parallel \\text{Ag}^+(aq) \\mid \\text{Ag}(s)\\;\\oplus$ كتلة صفيحة الزنك فيه $m_0(\\text{Zn}) = 6.54\\text{ g}$ (وافرة) وحجم محلول نترات الفضة $V_2 = 100\\text{ mL}$ بتركيز $[\\text{Ag}^+]_i = 0.40\\text{ mol/L}$. يزوّد العمود الدارة بتيار مستمر شدته ثابتة $I$.
                  </p>
                  <p>
                    يتيح تتبع كتلة الفضة المترسبة على الكاثود رسم المنحنى $\\Delta m(\\text{Ag}) = f(t)$ الممثل جانبه، حيث ينقطع الازدياد عند $t = 9650\\text{ s}$ بقيمة قصوى $4.32\\text{ g}$. ($M(\\text{Zn})=65.4,\\; M(\\text{Ag})=108\\text{ g/mol}$).
                  </p>
                </div>

                <!-- Inline SVG Card: Delta m(Ag) vs t(s) linear up to (9650 s, 4.32 g) then flat -->
                <div class="lg:col-span-6 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamChem7Graph" viewBox="0 0 420 195" direction="ltr" style="direction: ltr;" class="w-full max-w-[390px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExC7G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                      </marker>
                    </defs>
                    <rect width="420" height="195" rx="12" fill="#020617"/>
                    <line x1="56" y1="158" x2="392" y2="158" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExC7G)"/>
                    <line x1="64" y1="168" x2="64" y2="24" stroke="#475569" stroke-width="1.5" marker-end="url(#arrExC7G)"/>
                    <text x="394" y="176" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">t (s)</text>
                    <text x="58" y="28" fill="#6ee7b7" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">dm(Ag) (g)</text>

                    <!-- Plot: 0 -> (9650 s = x=264, 4.32g = y=46) -> flat to x=370 -->
                    <polyline points="64,158 264,46 374,46" fill="none" stroke="#22d3ee" stroke-width="2.6"/>
                    <line x1="64" y1="46" x2="264" y2="46" stroke="#64748b" stroke-dasharray="3,3"/>
                    <line x1="264" y1="46" x2="264" y2="158" stroke="#fbbf24" stroke-dasharray="3,3"/>
                    <circle cx="264" cy="46" r="4" fill="#fbbf24"/>
                    <text x="58" y="50" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">4.32</text>
                    <text x="264" y="174" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">9650</text>
                    <text x="320" y="38" fill="#94a3b8" font-size="8.5" font-family="monospace" text-anchor="middle">Pile usee</text>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>تأكد حسابياً من أن $\\text{Ag}^+$ هو المتفاعل المحد وأن الكتلة القصوى المترسبة هي فعلاً $4.32\\text{ g}$. <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>أثبت العلاقة النظرية لـ $\\Delta m(\\text{Ag})$ بدلالة $I, t, F, M(\\text{Ag})$ خلال الاشتغال، ثم استنتج مبيانياً شدة التيار $I$ والسعة $Q_{\\max}$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
                <li>احسب النقص الكتلي الكلي لصفيحة الزنك $\\Delta m_{\\max}(\\text{Zn})$ عند نضوب العمود ($t = 9650\\text{ s}$). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-purple-500/30 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.00 نقط): عمود التوازن 2:3 ($\\text{Al}/\\text{Ni}$) بفخ المعامل $z=6$ والتغير الكتلي الصافي</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نعتبر العمود $\\ominus\\;\\text{Al}(s) \\mid \\text{Al}^{3+}(aq) \\parallel \\text{Ni}^{2+}(aq) \\mid \\text{Ni}(s)\\;\\oplus$ بمعادلة حصيلة كليّة: $2\\text{Al}(s) + 3\\text{Ni}^{2+}(aq) \\longrightarrow 2\\text{Al}^{3+}(aq) + 3\\text{Ni}(s)$. كتلة الألومنيوم البدئية $m_0(\\text{Al}) = 5.40\\text{ g}$، وحجم محلول النيكل $V_2 = 200\\text{ mL}$ بتركيز $[\\text{Ni}^{2+}]_i = 0.30\\text{ mol/L}$. يمر تيار شدته الثابتة $I = 0.600\\text{ A}$. ($M(\\text{Al})=27.0,\\; M(\\text{Ni})=58.7\\text{ g/mol}$).
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>حدّد المتفاعل المحد، التقدم الأقصى $x_{\\max}$، وكمية الإلكترونات القصوى $n_{\\max}(e^-)$ (انتبه لمعامل $z$!). <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>احسب السعة القصوى $Q_{\\max}$ والمدة القصوى للاشتغال $\\Delta t_{\\max}$ بالثانية والساعة. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>نعرّف التغيّر الكتلي الصافي للصفيحتين معاً بـ $\\Delta m_{\\text{net}} = \\Delta m(\\text{Ni}) + \\Delta m(\\text{Al})$. عبّر عن $\\Delta m_{\\text{net}}$ بدلالة $x$، ثم حدّد المدة الزمنية $\\Delta t$ التي يصبح عندها التغيّر الصافي $\\Delta m_{\\text{net}} = +1.221\\text{ g}$! <span class="font-mono text-cyan-400 text-[11px]">(2.25 ن)</span></li>
              </ol>
            </div>
          </div>

          <!-- Collapsible Master Solution & Marking Scheme -->
          <div class="border border-amber-500/30 rounded-2xl overflow-hidden bg-slate-950/90 mt-6">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('chem7-master-solution', this);" class="w-full text-right p-4 sm:p-5 bg-gradient-to-r from-amber-500/20 via-slate-900 to-emerald-500/20 hover:from-amber-500/30 text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-between transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="chem7-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. $Q_{r,i}$ ومنحى التطور التلقائي (1.25 ن):</b> المحلولان منفصلان ($[\\text{Sn}^{2+}]_i = 0.10\\text{ M}$ و$[\\text{Ag}^+]_i = 0.050\\text{ M}$)، والصلبان يُقصيان من $Q_r$:<br/>
                  $Q_{r,i} = \\frac{[\\text{Sn}^{2+}]_i}{[\\text{Ag}^+]_i^2} = \\frac{0.10}{(0.050)^2} = 40.0 \\lt K = 1.0\\times 10^{32} \\implies$ تطور تلقائي في <b>المنحى المباشر</b>:<br/>
                  $\\text{Sn}(s) + 2\\text{Ag}^+(aq) \\longrightarrow \\text{Sn}^{2+}(aq) + 2\\text{Ag}(s)$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. القطبية، المعادلتان، والتبيانة (1.75 ن):</b><br/>
                  • الأنود ($\\ominus$): صفيحة $\\text{Sn}$ (أكسدة: $\\text{Sn}(s) \\rightleftharpoons \\text{Sn}^{2+}(aq) + 2e^-$).<br/>
                  • الكاثود ($\\oplus$): صفيحة $\\text{Ag}$ (اختزال: $\\text{Ag}^+(aq) + e^- \\rightleftharpoons \\text{Ag}(s)$).<br/>
                  • التبيانة الاصطلاحية: <b>$\\ominus\\;\\text{Sn}(s) \\mid \\text{Sn}^{2+}(aq) \\parallel \\text{Ag}^+(aq) \\mid \\text{Ag}(s)\\;\\oplus$</b>. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. القنطرة الملحية وحملة الشحنة (1.50 ن):</b> تغلق الدارة داخلياً وتضمن الحياد الكهربائي للمحلولين؛ تسري الإلكترونات في الدارة الخارجية من $\\text{Sn}$ نحو $\\text{Ag}$ والتيار من $\\text{Ag}$ نحو $\\text{Sn}$، وفي القنطرة تهاجر الكاتيونات $\\text{K}^+$ نحو نصف عمود الفضة ($\\oplus$) والأنيونات $\\text{NO}_3^-$ نحو نصف عمود القصدير ($\\ominus$). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. استغلال الإشارة السالبة $I = -200\\text{ mA}$ (1.50 ن):</b> بما أن القراءة سالبة و<code>A</code> موصول بـ $\\text{Co}$، فإن التيار يخرج من <code>A</code> ويدخل إلى <code>COM</code>؛ إذن التيار خارج من صفيحة النحاس! فـ <b>$\\text{Cu}$ هو الكاثود ($\\oplus$)</b> و<b>$\\text{Co}$ هو الأنود ($\\ominus$)</b>.<br/>
                  • الأنود: $\\text{Co}(s) \\rightleftharpoons \\text{Co}^{2+}(aq) + 2e^-$؛ الكاثود: $\\text{Cu}^{2+}(aq) + 2e^- \\rightleftharpoons \\text{Cu}(s)$؛ الحصيلة: $\\text{Co}(s) + \\text{Cu}^{2+}(aq) \\longrightarrow \\text{Co}^{2+}(aq) + \\text{Cu}(s)$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. $n(e^-)$ والتقدم $x$ (1.50 ن):</b> $Q = |I|\\cdot\\Delta t = 0.200 \\times 4825 = 965\\text{ C} \\implies n(e^-) = \\frac{965}{96500} = 0.0100\\text{ mol}$؛ ولأن $z=2$: <b>$x = \\frac{n(e^-)}{2} = 5.00\\times 10^{-3}\\text{ mol}$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. الكتل والتراكيز الجديدة (2.50 ن):</b><br/>
                  • <b>$\\Delta m(\\text{Co}) = -x\\,M(\\text{Co}) = -0.0050 \\times 58.9 = -0.2945\\text{ g} = -294.5\\text{ mg}$</b>.<br/>
                  • <b>$\\Delta m(\\text{Cu}) = +x\\,M(\\text{Cu}) = +0.0050 \\times 63.5 = +0.3175\\text{ g} = +317.5\\text{ mg}$</b>.<br/>
                  • $[\\text{Co}^{2+}] = \\frac{0.0100 + 0.0050}{0.100} = 0.150\\text{ mol/L}$؛ و$[\\text{Cu}^{2+}] = \\frac{0.0250 - 0.0050}{0.100} = 0.200\\text{ mol/L}$. <span class="text-emerald-400 font-mono">(2.50 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المتفاعل المحد والكتلة القصوى (1.75 ن):</b> $n_i(\\text{Zn}) = \\frac{6.54}{65.4} = 0.100\\text{ mol}$ و$n_i(\\text{Ag}^+) = 0.40 \\times 0.100 = 0.040\\text{ mol}$. الحصيلة $\\text{Zn} + 2\\text{Ag}^+ \\longrightarrow \\text{Zn}^{2+} + 2\\text{Ag}$ تعطي $\\frac{0.040}{2} = 0.020\\text{ mol} \\lt 0.100\\text{ mol} \\implies$ <b>$\\text{Ag}^+$ محد</b> و$x_{\\max}=0.020\\text{ mol}$؛ إذن $\\Delta m_{\\max}(\\text{Ag}) = 2 x_{\\max} M(\\text{Ag}) = 0.040 \\times 108 = 4.32\\text{ g}$. <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>2. العلاقة الخطية وشدة التيار $I$ و$Q_{\\max}$ (2.00 ن):</b> $n(e^-) = 2x = \\frac{I\\,t}{F}$، ولأن $n_{\\text{dep}}(\\text{Ag}) = 2x = n(e^-)$:<br/>
                  $$\\Delta m(\\text{Ag}) = \\frac{I \\cdot M(\\text{Ag})}{F}\\,t$$
                  من المبيان عند $\\Delta t_{\\max} = 9650\\text{ s}$ نجد $\\Delta m = 4.32\\text{ g}$، إذن $Q_{\\max} = 2x_{\\max}F = 0.040 \\times 96500 = 3860\\text{ C}$ ومنه <b>$I = \\frac{3860}{9650} = 0.400\\text{ A} = 400\\text{ mA}$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                  <p><b>3. تآكل الزنك الكلي (1.25 ن):</b> $\\Delta m_{\\max}(\\text{Zn}) = -x_{\\max} M(\\text{Zn}) = -0.020 \\times 65.4 = -1.308\\text{ g}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المتفاعل المحد، $x_{\\max}$، والمعامل $z=6$ (1.50 ن):</b><br/>
                  • $\\frac{n_i(\\text{Al})}{2} = \\frac{5.40/27.0}{2} = 0.100\\text{ mol}$؛ و$\\frac{n_i(\\text{Ni}^{2+})}{3} = \\frac{0.30\\times 0.200}{3} = 0.020\\text{ mol} \\implies$ <b>$\\text{Ni}^{2+}$ محد</b> و$x_{\\max} = 0.020\\text{ mol}$.<br/>
                  • من $2\\text{Al} \\rightleftharpoons 2\\text{Al}^{3+} + 6e^-$ نجد <b>$n_{\\max}(e^-) = 6\\,x_{\\max} = 0.120\\text{ mol}$</b>! <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. $Q_{\\max}$ والمدة $\\Delta t_{\\max}$ (1.25 ن):</b> $Q_{\\max} = 0.120 \\times 96500 = 11\\,580\\text{ C}$؛ و$\\Delta t_{\\max} = \\frac{11580}{0.600} = 19\\,300\\text{ s} \\approx 5\\text{ h}\\; 21\\text{ min}\\; 40\\text{ s}$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. التغير الكتلي الصافي $\\Delta m_{\\text{net}}$ والمدة $\\Delta t$ (2.25 ن):</b><br/>
                  • $\\Delta m(\\text{Ni}) = +3x\\,M(\\text{Ni}) = 176.1\\,x$ و$\\Delta m(\\text{Al}) = -2x\\,M(\\text{Al}) = -54.0\\,x$.<br/>
                  • ومنه $\\Delta m_{\\text{net}} = (176.1 - 54.0)x = 122.1\\,x$ (بالغرام).<br/>
                  • عند $+1.221\\text{ g}$: <b>$x = \\frac{1.221}{122.1} = 0.0100\\text{ mol}$</b>، إذن $n(e^-) = 6x = 0.0600\\text{ mol} \\implies$ <b>$\\Delta t = \\frac{0.0600 \\times 96500}{0.600} = 9650\\text{ s}$</b> ($2\\text{ h}\\; 40\\text{ min}\\; 50\\text{ s}$). <span class="text-emerald-400 font-mono">(2.25 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
