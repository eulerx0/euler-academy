window.EulerAcademy.registerAxis('chem-07', 'c07-ax1', `

              <div class="space-y-6">
                <!-- 1. Electrochemical Cell Structure, Salt Bridge & Conventional Schematic -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. بنية العمود الكهروكيميائي، القنطرة الملحية، والقطبية والتبيانة الاصطلاحية</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 93</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🔋 أ) مكونات العمود ودور القنطرة الملحية المزدوج:</b>
                      • يتكون العمود الكهروكيميائي من <b>نصفي عمود</b> منفصلين؛ كل نصف عمود يضم صفيحة فلزية $M_i(s)$ مغمورة في محلول إلكتروليتي يحتوي على كاتيوناتها $M_i^{n+}(aq)$.<br/>
                      • يرتبط الإلكترودان خارجياً بدارة كهربائية (موصل أومي، أمبيرمتر...)، وداخلياً بواسطة <b>القنطرة الملحية</b> (أنبوب U أو شريط مشبع بأيونات خاملة مثل $\\text{K}^+ + \\text{Cl}^-$ أو $\\text{NH}_4^+ + \\text{NO}_3^-$).<br/>
                      • <b>الدور المزدوج للقنطرة الملحية:</b><br/>
                      1) <b>إغلاق الدارة الكهربائية</b> داخلياً (دون تماس مباشر بين المتفاعلات).<br/>
                      2) <b>ضمان الحياد الكهربائي</b> للمحلولين أثناء الاشتغال عبر <b>هجرة الأيونات</b> (الكاتيونات نحو نصف العمود الكاثودي لتعويض $M_2^{m+}$ المستهلكة، والأنيونات نحو الأنودي لتعادل فائض $M_1^{n+}$).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">⚡ ب) الأنود ($\\ominus$) والكاثود ($\\oplus$)، التفاعلات، والتبيانة الاصطلاحية:</b>
                      • <b>الأنود (Anode = القطب السالب $\\ominus$ في العمود):</b> مقر <b>الأكسدة</b> (فقدان إلكترونات)، فتتآكل صفيحته ($\\Delta m_1 \\lt 0$):<br/>
                      $$M_1(s) \\rightleftharpoons M_1^{n+}(aq) + n\\,e^-$$
                      • <b>الكاثود (Cathode = القطب الموجب $\\oplus$ في العمود):</b> مقر <b>الاختزال</b> (اكتساب إلكترونات)، فيترسب عليه الفلز ($\\Delta m_2 \\gt 0$):<br/>
                      $$M_2^{m+}(aq) + m\\,e^- \\rightleftharpoons M_2(s)$$
                      • <b>قاعدة الأسهم الإجبارية في الوطني:</b> تُكتب معادلتا الإلكترودين <b>بسهمين ($\\rightleftharpoons$)</b>، أما المعادلة الحصيلة لاشتغال العمود فتُكتب <b>بسهم واحد ($\\longrightarrow$)</b> (تطور تلقائي):<br/>
                      $$m\\,M_1(s) + n\\,M_2^{m+}(aq) \\longrightarrow m\\,M_1^{n+}(aq) + n\\,M_2(s)$$
                      • <b>التبيانة الاصطلاحية للعمود:</b><br/>
                      $$\\ominus\\; M_1(s) \\mid M_1^{n+}(aq) \\parallel M_2^{m+}(aq) \\mid M_2(s)\\; \\oplus$$
                    </div>
                  </div>

                  <!-- SVG Diagram: Daniell-type Galvanic Cell + Charge Carriers & Salt Bridge -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardGalvanicPileSchematic">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>⚡ التبيانة التجريبية للعمود ومنحى انتقال حملة الشحنة ($e^-$ خارجياً والأيونات داخلياً في القنطرة الملحية)</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$(-) \\text{Anode} (\\mathrm{Ox}) \\;\\mid\\; \\text{Pont salin} \\;\\mid\\; \\text{Cathode} (Red) (+)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC7Curr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrC7Elec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrC7Ion" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                        </defs>

                        <!-- External circuit wire & Load R / Ammeter -->
                        <polyline points="84,116 84,32 215,32" fill="none" stroke="#94a3b8" stroke-width="2"/>
                        <rect x="215" y="21" width="50" height="22" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="1.6"/>
                        <foreignObject x="200" y="23.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:9.6px;font-weight:700;" data-svg-math="R / A"></div></foreignObject>
                        <polyline points="265,32 424,32 424,116" fill="none" stroke="#94a3b8" stroke-width="2"/>

                        <!-- Electron flow e- (Left -> Right, from (-) Anode to (+) Cathode) -->
                        <line x1="120" y1="22" x2="188" y2="22" stroke="#fbbf24" stroke-width="2" marker-end="url(#arrC7Elec)"/>
                        <foreignObject x="114" y="2.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="e^-"></div></foreignObject>

                        <!-- Conventional Current I (Right -> Left, from (+) Cathode to (-) Anode) -->
                        <line x1="382" y1="22" x2="314" y2="22" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrC7Curr)"/>
                        <foreignObject x="308" y="2.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="I"></div></foreignObject>

                        <!-- Polarity markers (-) and (+) -->
                        <circle cx="84" cy="56" r="10" fill="rgba(244,63,94,0.2)" stroke="#f43f5e" stroke-width="1.4"/>
                        <foreignObject x="44" y="44.4" width="80.0" height="23" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:11.52px;font-weight:700;" data-svg-math="-"></div></foreignObject>
                        <circle cx="424" cy="56" r="10" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" stroke-width="1.4"/>
                        <foreignObject x="384" y="44.4" width="80.0" height="23" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:11.52px;font-weight:700;" data-svg-math="+"></div></foreignObject>

                        <!-- Left Beaker: Anode (-) -->
                        <rect x="34" y="106" width="136" height="118" rx="8" fill="rgba(15,23,42,0.8)" stroke="#475569" stroke-width="1.6"/>
                        <rect x="36" y="138" width="132" height="84" rx="4" fill="rgba(56,189,248,0.08)"/>
                        <rect x="74" y="96" width="20" height="96" rx="2" fill="#64748b" stroke="#cbd5e1" stroke-width="1.3"/>
                        <text x="84" y="90" fill="#fda4af" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Anode M1</text>
                        <foreignObject x="58" y="197.8" width="88.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="M1^n+(aq)"></div></foreignObject>

                        <!-- Right Beaker: Cathode (+) -->
                        <rect x="338" y="106" width="136" height="118" rx="8" fill="rgba(15,23,42,0.8)" stroke="#475569" stroke-width="1.6"/>
                        <rect x="340" y="138" width="132" height="84" rx="4" fill="rgba(34,211,238,0.12)"/>
                        <rect x="414" y="96" width="20" height="96" rx="2" fill="#d97706" stroke="#fde68a" stroke-width="1.3"/>
                        <text x="424" y="90" fill="#67e8f9" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Cathode M2</text>
                        <foreignObject x="362" y="197.8" width="88.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="M2^m+(aq)"></div></foreignObject>

                        <!-- Salt Bridge inverted U-tube connecting beakers (132..376) -->
                        <path d="M 134 156 L 134 86 Q 134 72 150 72 L 358 72 Q 374 72 374 86 L 374 156 L 354 156 L 354 90 L 154 90 L 154 156 Z" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.5"/>
                        <foreignObject x="174.5" y="52.4" width="159.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="\\text{Pont salin} (K+ + \\mathrm{Cl^-})"></div></foreignObject>

                        <!-- Ion migrations inside salt bridge -->
                        <line x1="234" y1="81" x2="180" y2="81" stroke="#34d399" stroke-width="1.6" marker-end="url(#arrC7Ion)"/>
                        <foreignObject x="154.5" y="94.4" width="103.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="\\mathrm{Cl^-} (\\text{anions})"></div></foreignObject>
                        <line x1="274" y1="81" x2="328" y2="81" stroke="#34d399" stroke-width="1.6" marker-end="url(#arrC7Ion)"/>
                        <foreignObject x="250.5" y="94.4" width="103.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="K+ (\\text{cations})"></div></foreignObject>

                        <!-- Reaction reminders inside/underneath bridge gap -->
                        <foreignObject x="178.5" y="141.1" width="151.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;" data-svg-math="\\mathrm{Ox}: M1 \\to M1^n+ + ne-"></div></foreignObject>
                        <foreignObject x="175.5" y="159.1" width="157.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;" data-svg-math="Red: M2^m+ + me- \\to M2"></div></foreignObject>

                        <!-- Right Summary Panel (x: 492..668) -->
                        <rect x="492" y="18" width="176" height="206" rx="10" fill="rgba(15,23,42,0.85)" stroke="#1e293b" stroke-width="1.4"/>
                        <text x="580" y="40" fill="#e2e8f0" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Regles d'or du Bac</text>
                        <line x1="506" y1="50" x2="654" y2="50" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="484" y="59.1" width="192.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="(-) M1|M1^n+ || M2^m+|M2 (+)"></div></foreignObject>
                        <foreignObject x="507" y="85.1" width="146.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;" data-svg-math="\\text{Anode} (-): m \\text{diminue}"></div></foreignObject>
                        <foreignObject x="498.5" y="105.1" width="163.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;" data-svg-math="\\text{Cathode} (+): m \\text{augmente}"></div></foreignObject>
                        <foreignObject x="501.5" y="133.1" width="157.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;" data-svg-math="Q_{r,i} \\lt K : \\text{sens direct}"></div></foreignObject>
                        <foreignObject x="498.5" y="153.1" width="163.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;" data-svg-math="Q_{r,i} \\gt K : \\text{sens inverse}"></div></foreignObject>
                        <foreignObject x="501.5" y="185.1" width="157.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Pile usee} \\implies Q_{r,\\text{éq}} = K"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في قطبية العمود والتبيانة الاصطلاحية (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">انتبه لإشارة الأمبيرمتر والقنطرة!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. فخ قراءة الأمبيرمتر السالبة ($I \\lt 0$):</b>
                      يدخل التيار الكهربائي $I$ إلى الجهاز عبر القطب <b><code>A</code> (أو <code>mA</code>)</b> ويخرج من <b><code>COM</code></b> ليعطي قيمة موجبة! فإذا رُبط <code>A</code> بصفيحة $M_1$ وأشار الأمبيرمتر إلى <b>$I = -32\\text{ mA} \\lt 0$</b>، فإن التيار الحقيقي يدخل إلى $M_1$ أي أن $M_1$ هو <b>القطب السالب (الأنود)</b>، والقطب المتصل بـ <code>COM</code> هو <b>الموجب (الكاثود)</b>!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. فخ عدم جمع الحجمين $V_1 + V_2$ في حساب $Q_{r,i}$ للعمود:</b>
                      في العمود الكهروكيميائي، <b>لا يُمزج المحلولان معاً</b>! كل محلول معزول في كأسه، لذا يظل التركيز البدئي لكل كاتيون مساوياً لتركيزه الأصلي المعطى ($[M_i^{n+}]_i = C_i$) دون القسمة على $V_1 + V_2$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ أسهم معادلتي الإلكترودين والمعادلة الحصيلة:</b>
                      في سلّم التصحيح الوطني: كتابة $\\to$ بدل $\\rightleftharpoons$ في نصفي المعادلة عند الإلكترودين أو العكس في المعادلة الحصيلة يضيّع نقطاً مجانية! التزم حرفياً بـ <b>$\\rightleftharpoons$ عند الإلكترودين</b> و**$\\longrightarrow$ للمعادلة الحصيلة**.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. فخ حملة الشحنة بين الدارة الخارجية والقنطرة:</b>
                      تتحرك <b>الإلكترونات $e^-$ في الأسلاك والصفائح فقط</b> (من $\\ominus$ إلى $\\oplus$)، ولا تعبر المحاليل أو القنطرة الملحية أبداً؛ بينما تتحرك <b>الأيونات في المحاليل والقنطرة فقط</b> (الكاتيونات نحو $\\oplus$ والأنيونات نحو $\\ominus$).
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): التنبؤ بالقطبية بمعيار التطور التلقائي (عمود ألومنيوم — نيكل)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ننجز عموداً انطلاقاً من صفيحة ألومنيوم $\\text{Al}(s)$ مغمورة في $V_1 = 100\\text{ mL}$ من محلول $\\text{Al}^{3+}(aq)$ تركيزه $C_1 = 0.20\\text{ mol}\\cdot\\text{L}^{-1}$، وصفيحة نيكل $\\text{Ni}(s)$ مغمورة في $V_2 = 100\\text{ mL}$ من محلول $\\text{Ni}^{2+}(aq)$ تركيزه $C_2 = 0.10\\text{ mol}\\cdot\\text{L}^{-1}$، موصولين بقنطرة ملحية من $(\\text{K}^+ + \\text{NO}_3^-)$.<br/>
                      معطى عند $25^\\circ\\text{C}$: $2\\text{Al}(s) + 3\\text{Ni}^{2+}(aq) \\rightleftharpoons 2\\text{Al}^{3+}(aq) + 3\\text{Ni}(s)$ ثابتة توازنه $K = 1.0 \\times 10^{90}$.<br/>
                      <b>1.</b> احسب $Q_{r,i}$ واستنتج منحى التطور التلقائي للعمود ثم اكتب المعادلة الحصيلة أثناء اشتغاله. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> حدّد الأنود والكاثود وإشارة كل إلكترود، واكتب معادلتي الإلكترودين والتبيانة الاصطلاحية للعمود، ثم صف حركة حملة الشحنة. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. خارج التفاعل $Q_{r,i}$ ومنحى التطور التلقائي (1.00 ن):</b><br/>
                      بما أن الأجسام الصلبة ($\\text{Al}$ و$\\text{Ni}$) لا تدخل في $Q_r$ والمحلولين منفصلان:<br/>
                      $$Q_{r,i} = \\frac{[\\text{Al}^{3+}]_i^2}{[\\text{Ni}^{2+}]_i^3} = \\frac{(0.20)^2}{(0.10)^3} = \\frac{0.040}{0.0010} = 40.0$$
                      بما أن $Q_{r,i} = 40.0 \\lt K = 1.0 \\times 10^{90}$، تتطور المجموعة تلقائياً في <b>المنحى المباشر</b>:<br/>
                      $$2\\text{Al}(s) + 3\\text{Ni}^{2+}(aq) \\longrightarrow 2\\text{Al}^{3+}(aq) + 3\\text{Ni}(s)$$</p>
                      <p><b>2. القطبية، المعادلتان، التبيانة الاصطلاحية، وحركة الشحنات (1.00 ن):</b><br/>
                      • <b>الأنود ($\\ominus$) — صفيحة الألومنيوم $\\text{Al}$:</b> تحدث أكسدة: $\\text{Al}(s) \\rightleftharpoons \\text{Al}^{3+}(aq) + 3\\,e^-$.<br/>
                      • <b>الكاثود ($\\oplus$) — صفيحة النيكل $\\text{Ni}$:</b> يحدث اختزال: $\\text{Ni}^{2+}(aq) + 2\\,e^- \\rightleftharpoons \\text{Ni}(s)$.<br/>
                      • التبيانة الاصطلاحية: $\\ominus\\;\\text{Al}(s) \\mid \\text{Al}^{3+}(aq) \\parallel \\text{Ni}^{2+}(aq) \\mid \\text{Ni}(s)\\;\\oplus$.<br/>
                      • خارجياً: تسري الإلكترونات من $\\text{Al}$ ($\\ominus$) إلى $\\text{Ni}$ ($\\oplus$)، والكهرباء من $\\text{Ni}$ إلى $\\text{Al}$؛ وفي القنطرة تهاجر $\\text{K}^+$ نحو $\\text{Ni}^{2+}$ ($\\oplus$) و$\\text{NO}_3^-$ نحو $\\text{Al}^{3+}$ ($\\ominus$).</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): تحديد القطبية من شدة تيار سالبة على الأمبيرمتر ($I = -32.0\\text{ mA}$)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نركب عمود كادميوم/فضة ($\\text{Cd}/\\text{Cd}^{2+}$ و$\\text{Ag}/\\text{Ag}^+$) على التوالي مع موصل أومي وأمبيرمتر حيث يُوصل قطب <b><code>A</code></b> بالألكترود $\\text{Cd}$ وقطب <b><code>COM</code></b> بالألكترود $\\text{Ag}$. يشير الأمبيرمتر إلى القيمة <b>$I = -32.0\\text{ mA}$</b>.<br/>
                      <b>1.</b> استنتج مع التعليل القطب الموجب والقطب السالب للعمود ومنحى انتقال الإلكترونات. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> اكتب معادلة التفاعل عند كل إلكترود (بالأسهم المناسبة)، المعادلة الحصيلة، والتبيانة الاصطلاحية، وما سيحدث لكتلتي الصفيحتين؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. استغلال إشارة الأمبيرمتر السالبة (0.75 ن):</b><br/>
                      القراءة $I \\lt 0$ تعني أن التيار الكهربائي يخرج من المدخل <code>A</code> ويدخل إلى المدخل <code>COM</code>؛ أي أن التيار يخرج من صفيحة <b>$\\text{Ag}$</b> متجهاً نحو صفيحة <b>$\\text{Cd}$</b>!<br/>
                      • وبما أن التيار يخرج دائماً من القطب الموجب للعمود عبر الدارة الخارجية، فإن <b>$\\text{Ag}$ هو القطب الموجب $\\oplus$ (الكاثود)</b> و<b>$\\text{Cd}$ هو القطب السالب $\\ominus$ (الأنود)</b>؛ وتنتقل الإلكترونات خارجياً من $\\text{Cd}$ إلى $\\text{Ag}$.</p>
                      <p><b>2. المعادلات، التبيانة، وتطور الكتل (0.75 ن):</b><br/>
                      • الأنود ($\\ominus$): $\\text{Cd}(s) \\rightleftharpoons \\text{Cd}^{2+}(aq) + 2\\,e^-$ (تتآكل وتنقص كتلة $\\text{Cd}$).<br/>
                      • الكاثود ($\\oplus$): $\\text{Ag}^+(aq) + e^- \\rightleftharpoons \\text{Ag}(s)$ (يترسب الفضة وتزداد كتلة $\\text{Ag}$).<br/>
                      • الحصيلة: $\\text{Cd}(s) + 2\\text{Ag}^+(aq) \\longrightarrow \\text{Cd}^{2+}(aq) + 2\\text{Ag}(s)$؛ والتبيانة: $\\ominus\\;\\text{Cd}(s) \\mid \\text{Cd}^{2+}(aq) \\parallel \\text{Ag}^+(aq) \\mid \\text{Ag}(s)\\;\\oplus$.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">احذر: $Q_{r,i} \\gt K$ يقلب قطبية العمود رأساً على عقب!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نقرن عند $25^\\circ\\text{C}$ نصفي العمود $\\text{Pb}(s)/\\text{Pb}^{2+}(aq)$ و$\\text{Sn}(s)/\\text{Sn}^{2+}(aq)$ بحيث التراكيز البدئية المعزولة هي $[\\text{Pb}^{2+}]_i = 0.60\\text{ mol}\\cdot\\text{L}^{-1}$ و$[\\text{Sn}^{2+}]_i = 0.15\\text{ mol}\\cdot\\text{L}^{-1}$. نُعطي للمعادلة $\\text{Pb}(s) + \\text{Sn}^{2+}(aq) \\rightleftharpoons \\text{Pb}^{2+}(aq) + \\text{Sn}(s)$ ثابتة التوازن $K = 2.20$. حدّد قطبية هذا العمود وتبيانته الاصطلاحية!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• <b>خارج التفاعل البدئي للمعادلة المقترحة:</b> $Q_{r,i} = \\frac{[\\text{Pb}^{2+}]_i}{[\\text{Sn}^{2+}]_i} = \\frac{0.60}{0.15} = 4.00$.<br/>
                      • بما أن <b>$Q_{r,i} = 4.00 \\gt K = 2.20$</b>، تتطور المجموعة تلقائياً في <b>المنحى المعاكس</b> للمعادلة المكتوبة!<br/>
                      • المعادلة الحصيلة الفعلية هي: $\\text{Sn}(s) + \\text{Pb}^{2+}(aq) \\longrightarrow \\text{Sn}^{2+}(aq) + \\text{Pb}(s)$.<br/>
                      • إذن صفيحة القصدير <b>$\\text{Sn}$ هي الأنود ($\\ominus$)</b> وصفيحة الرصاص <b>$\\text{Pb}$ هي الكاثود ($\\oplus$)</b>، والتبيانة الاصطلاحية: $\\ominus\\;\\text{Sn}(s) \\mid \\text{Sn}^{2+}(aq) \\parallel \\text{Pb}^{2+}(aq) \\mid \\text{Pb}(s)\\;\\oplus$.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
