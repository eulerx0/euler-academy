window.EulerAcademy.registerAxis('chem-10', 'c10-ax2', `

              <div class="space-y-6">
                <!-- 1. Alkaline Hydrolysis (Saponification) & Soap Amphiphilic Properties -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. الحلمأة القاعدية للإسترات (التصبن — Saponification) وبنية الصابون وخصائصه</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 102</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🧪 أ) معادلة التصبن ومراحله التجريبية (تحول كلي وبطيء):</b>
                      • <b>الحلمأة القاعدية لإستر بسيط:</b> يتفاعل الإستر مع أيونات الهيدروكسيد $\\text{HO}^-$ (من محلول $\\text{NaOH}$ أو $\\text{KOH}$) وفق تحول <b>كلي ($\\longrightarrow$) وبطيء</b> يُسرَّع بالتسخين بالارتداد:
                      $$\\text{R}-\\text{COO}-\\text{R}' + \\text{HO}^- \\longrightarrow \\text{R}-\\text{COO}^- + \\text{R}'-\\text{OH}$$
                      • <b>تحضير الصابون من ثلاثي الإستر (<code>Triester</code> — زيت أو دهن):</b> كل جزيئة ثلاثي إستر تضم $3$ مجموعات إستر، فتتفاعل مع <b>$3$ جزيئات $\\text{HO}^-$</b> لتعطي $3$ أيونات كربوكسيلات (الصابون) وجزيئة <b>الغليسيرول</b> (بروبان-1،2،3-تريول):
                      $$\\text{Triester} + 3\\,(\\text{Na}^+ + \\text{HO}^-) \\longrightarrow 3\\,(\\text{R}-\\text{COO}^- + \\text{Na}^+) + \\text{CH}_2\\text{OH}-\\text{CHOH}-\\text{CH}_2\\text{OH}$$
                      • <b>أدوار مراحل البروتوكول التجريبي للصابون:</b><br/>
                      1) <b>الإيثانول (<code>Éthanol</code>):</b> <b>مذيب مشترك</b> لا يتفاعل؛ يذيب كلاً من الزيت والماء القاعدي لتمكين تماس المتفاعلات ومجانسة الخليط.<br/>
                      2) <b>التسخين بالارتداد (30 دقيقة):</b> لتسريع التفاعل الكلي دون ضياع الإيثانول.<br/>
                      3) <b>التمليح (<code>Relargage</code>):</b> صب الخليط في <b>ماء مالح مشبع ($\\text{NaCl}$)</b> حيث يكون الصابون شحيح الذوبان جداً فيترسب كلياً، ثم الترشيح عبر قمع <b>بوشنر (<code>Büchner</code>)</b> والغسل بالماء المثلج المالح والبارد.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🫧 ب) البنية الأمفيليكية لأيون الصابون، الميسيلات، وفقدان الفعالية:</b>
                      • يتكون الصابون من أيون كربوكسيلات ذي سلسلة كربونية طويلة ($12$ إلى $18$ ذرة كربون)، مثلاً أيون الأوليات $\\text{C}_{17}\\text{H}_{33}-\\text{COO}^-$، ويجمع بين قطبين متضادين (<b>بنية أمفيليكية — <code>Amphiphile</code></b>):<br/>
                      1) <b>الرأس الأيوني القطبي ($-\\text{COO}^-$):</b> <b>محب للماء (<code>Hydrophile</code>)</b> وكاره للدهون (<code>Lipophobe</code>).<br/>
                      2) <b>الذيل الكربوني غير القطبي ($-\\text{R}$):</b> <b>كاره للماء (<code>Hydrophobe</code>)</b> و<b>محب للدهون (<code>Lipophile</code>)</b>.<br/>
                      • <b>آلية التنظيف (تكوّن الميسيلات <code>Micelles</code>):</b> تغوص الذيول الكارهة للماء في البقع الدهنية بينما تتجه الرؤوس المشحونة سلباً $-\\text{COO}^-$ نحو الماء؛ وبفعل التنافر الكهربائي بين الميسيلات تبتعد البقع عن النسيج وتُجرف بالماء.<br/>
                      • <b>متى يفقد الصابون رغوته وقدرته التنظيفية؟</b><br/>
                      1) في <b>الماء العسر (<code>Eau dure</code>)</b> الغني بأيونات $\\text{Ca}^{2+}$ و $\\text{Mg}^{2+}$ (أو الماء المالح): يترسب على شكل كربوكسيلات الكالسيوم أو المغنيسيوم.<br/>
                      2) في <b>الوسط الحمضي ($\\text{pH} \\lt \\text{p}K_A$)</b>: تكتسب أيونات $\\text{R}-\\text{COO}^-$ بروتوناً وتتحول إلى الحمض الدهني $\\text{R}-\\text{COOH}$ غير الذواب فيترسب.
                    </div>
                  </div>

                  <!-- SVG Diagram: Saponification Reaction Pipeline & Soap Amphiphile Micelle -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardSaponificationAndSoapMicelle">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🔬 بطاقة تفاعل التصبن ($1:3:3:1$) والبنية الأمفيليكية للصابون وتكوّن الميسيل المنظف</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$\\text{Triester} + 3 \\mathrm{HO^-} \\to 3 \\text{Savon} + \\text{Glycerol} \\;\\mid\\; \\text{Queue Lipophile} + \\text{Tete Hydrophile}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC10Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Saponification Stoichiometry & Relargage (x: 12..344) -->
                        <rect x="12" y="12" width="332" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="178" y="30" fill="#cbd5e1" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Saponification &amp; Synthese du Savon</text>

                        <!-- Reaction Schema Box -->
                        <rect x="24" y="42" width="308" height="62" rx="8" fill="#0f172a" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="50" y="43" width="256" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.4px;font-weight:700;" data-svg-math="\\text{Triester }(1\\text{ mol}) + 3\\,(\\mathrm{Na^+} + \\mathrm{HO^-})"></div></foreignObject>
                        <foreignObject x="50" y="57.5" width="256" height="13" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:6.8px;" data-svg-math="\\text{Totale (flèche unique) + Chauffage à reflux}"></div></foreignObject>
                        <line x1="88" y1="74" x2="268" y2="74" stroke="#34d399" stroke-width="1.8" marker-end="url(#arrC10Ax2)"/>
                        <foreignObject x="40" y="81" width="276" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.4px;font-weight:700;" data-svg-math="3\\,\\mathrm{R-COO^-} + 3\\,\\mathrm{Na^+} \\;(\\text{Savon}) + \\text{Glycérol}"></div></foreignObject>

                        <!-- Steps Pipeline -->
                        <rect x="24" y="116" width="96" height="58" rx="7" fill="rgba(34,211,238,0.10)" stroke="#22d3ee" stroke-width="1"/>
                        <text x="72" y="133" fill="#67e8f9" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">1. Ethanol</text>
                        <text x="72" y="146" fill="#cbd5e1" font-size="7.2" font-family="monospace" text-anchor="middle">Solvant commun</text>
                        <foreignObject x="21.5" y="148.5" width="101.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:6.72px;" data-svg-math="(\\text{huile} + \\text{soude})"></div></foreignObject>

                        <line x1="120" y1="145" x2="132" y2="145" stroke="#34d399" stroke-width="1.5" marker-end="url(#arrC10Ax2)"/>

                        <rect x="134" y="116" width="96" height="58" rx="7" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1"/>
                        <text x="182" y="133" fill="#fde68a" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">2. Relargage</text>
                        <text x="182" y="146" fill="#cbd5e1" font-size="7.2" font-family="monospace" text-anchor="middle">NaCl sature</text>
                        <text x="182" y="158" fill="#94a3b8" font-size="7.0" font-family="monospace" text-anchor="middle">Precipite savon</text>

                        <line x1="230" y1="145" x2="242" y2="145" stroke="#34d399" stroke-width="1.5" marker-end="url(#arrC10Ax2)"/>

                        <rect x="244" y="116" width="88" height="58" rx="7" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="1"/>
                        <text x="288" y="133" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace" text-anchor="middle">3. Buchner</text>
                        <text x="288" y="146" fill="#cbd5e1" font-size="7.2" font-family="monospace" text-anchor="middle">Filtration vide</text>
                        <foreignObject x="239.5" y="148.5" width="97.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:6.72px;" data-svg-math="+ \\text{lavage froid}"></div></foreignObject>

                        <rect x="24" y="184" width="308" height="36" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <foreignObject x="9" y="188.8" width="338.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.49px;font-weight:700;" data-svg-math="\\text{Perte} d'efficacite : Eau \\text{dure} (Ca2+, Mg2+) \\text{ou Milieu acide}"></div></foreignObject>
                        <foreignObject x="39" y="202.5" width="278.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.01px;" data-svg-math="\\text{Stoechiometrie critique} : n_{th}(\\text{savon}) = 3 \\cdot \\text{xmax} !"></div></foreignObject>

                        <!-- Right Panel: Amphiphile Ion & Cleaning Micelle (x: 356..668) -->
                        <rect x="356" y="12" width="312" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="512" y="30" fill="#cbd5e1" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Ion Amphiphile &amp; Micelle (Action lavante)</text>

                        <!-- Single Amphiphile Ion Diagram at Top Right -->
                        <path d="M 384 64 L 402 56 L 420 64 L 438 56 L 456 64 L 474 56 L 492 64 L 510 56" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                        <circle cx="520" cy="56" r="10.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1.4"/>
                        <foreignObject x="480" y="49.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#ffffff;font-size:8.16px;font-weight:700;" data-svg-math="-"></div></foreignObject>
                        <foreignObject x="376.5" y="36.8" width="131.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.49px;font-weight:700;" data-svg-math="\\text{Queue} -R (\\text{Apolaire})"></div></foreignObject>
                        <foreignObject x="372.5" y="69.5" width="139.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fbbf24;font-size:7.01px;" data-svg-math="\\text{Hydrophobe} / \\text{Lipophile}"></div></foreignObject>
                        <foreignObject x="556.5" y="42.8" width="83.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:7.49px;font-weight:700;" data-svg-math="\\text{Tete} -COO-"></div></foreignObject>
                        <foreignObject x="543.5" y="55.5" width="109.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#bae6fd;font-size:7.01px;" data-svg-math="\\text{Hydrophile} (Eau)"></div></foreignObject>

                        <!-- Dividing line -->
                        <line x1="372" y1="88" x2="652" y2="88" stroke="#1e293b" stroke-width="1"/>

                        <!-- Micelle Circle Center (512, 160) -->
                        <circle cx="512" cy="160" r="24" fill="rgba(245,158,11,0.34)" stroke="#fbbf24" stroke-width="1.4"/>
                        <text x="512" y="158" fill="#fef3c7" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">Graisse</text>
                        <text x="512" y="169" fill="#fde68a" font-size="7.0" font-family="monospace" text-anchor="middle">(Lipophile)</text>

                        <!-- 8 Radial Soap Ions around the Grease Droplet -->
                        <!-- Top (0 deg) -->
                        <line x1="512" y1="138" x2="512" y2="114" stroke="#f59e0b" stroke-width="2.2"/>
                        <circle cx="512" cy="109" r="5.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1"/>
                        <!-- Bottom (180 deg) -->
                        <line x1="512" y1="182" x2="512" y2="206" stroke="#f59e0b" stroke-width="2.2"/>
                        <circle cx="512" cy="211" r="5.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1"/>
                        <!-- Left (270 deg) -->
                        <line x1="490" y1="160" x2="466" y2="160" stroke="#f59e0b" stroke-width="2.2"/>
                        <circle cx="461" cy="160" r="5.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1"/>
                        <!-- Right (90 deg) -->
                        <line x1="534" y1="160" x2="558" y2="160" stroke="#f59e0b" stroke-width="2.2"/>
                        <circle cx="563" cy="160" r="5.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1"/>
                        <!-- Top-Right -->
                        <line x1="528" y1="144" x2="545" y2="127" stroke="#f59e0b" stroke-width="2.2"/>
                        <circle cx="549" cy="123" r="5.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1"/>
                        <!-- Top-Left -->
                        <line x1="496" y1="144" x2="479" y2="127" stroke="#f59e0b" stroke-width="2.2"/>
                        <circle cx="475" cy="123" r="5.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1"/>
                        <!-- Bottom-Right -->
                        <line x1="528" y1="176" x2="545" y2="193" stroke="#f59e0b" stroke-width="2.2"/>
                        <circle cx="549" cy="197" r="5.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1"/>
                        <!-- Bottom-Left -->
                        <line x1="496" y1="176" x2="479" y2="193" stroke="#f59e0b" stroke-width="2.2"/>
                        <circle cx="475" cy="197" r="5.5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="1"/>

                        <text x="614" y="148" fill="#67e8f9" font-size="7.6" font-weight="bold" font-family="monospace" text-anchor="middle">Milieu aqueux</text>
                        <foreignObject x="555" y="150.5" width="118.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:6.91px;" data-svg-math="\\text{Tetes} (-COO-) \\text{vers}"></div></foreignObject>
                        <foreignObject x="557.5" y="161.5" width="113.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:6.91px;" data-svg-math="l'eau + \\text{repulsion}"></div></foreignObject>
                        <text x="410" y="155" fill="#6ee7b7" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">Micelle</text>
                        <text x="410" y="167" fill="#cbd5e1" font-size="7.1" font-family="monospace" text-anchor="middle">Deplacement tache</text>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: نسيان المعامل $3$ في تصبن ثلاثي الإستر!</b>
                      أمام معادلة التصبن مع ثلاثي الإستر ($1$ مول)، نحتاج إلى <b>$3$ مولات من $\\text{HO}^-$</b>، وبالتالي في اختبار المحدّ نقارن $n_0(\\text{Triester})$ مع <b>$\\frac{n_0(\\text{HO}^-)}{3}$</b>، وتكون كمية مادة الصابون النظرية هي <b>$n_{\\text{th}}(\\text{savon}) = 3\\,x_{\\max}$</b> وليس $x_{\\max}$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: الخلط بين الحلمأة بالماء ($\\rightleftharpoons$) والتصبن ($\\to$)</b>
                      حلمأة إستر بالماء <b>بطيئة ومحدودة</b> وتعطي الحمض والكحول؛ أما التصبن بأيونات $\\text{HO}^-$ فهو <b>بطيء وكلي ($\\longrightarrow$)</b> ويعطي <b>أيون الكربوكسيلات $\\text{R}-\\text{COO}^-$</b> (قاعدة، لا الحمض!) والكحول.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: دور الإيثانول والتمليح وخواص الرأس والذيل</b>
                      <b>الإيثانول</b> مجرد مذيب مشترك لا يشارك في المعادلة؛ و<b>التمليح بماء مالح مشبع ($\\text{NaCl}$)</b> يقلّص ذوبانية الصابون لترسيبه دون تفاعل؛ و<b>لا تقلب</b> المصطلحات: الرأس $-\\text{COO}^-$ <b>Hydrophile</b> (محب للماء) والذيل $-\\text{R}$ <b>Lipophile / Hydrophobe</b> (محب للدهون).
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: التتبع بالمواصلة $\\sigma(t)$ أو بالمعايرة العكسية</b>
                      في حلمأة إستر بسيط بالصودا، تنقص المواصلة $\\sigma(t)$ لأن الأيون المختفي $\\text{HO}^-$ ($\\lambda^\\circ = 19.9$) يُعوَّض بالأيون $\\text{RCOO}^-$ ذي الموصلية الأضعف بكثير ($\\lambda^\\circ \\approx 4.1$)، لكنها <b>لا تنعدم</b> عند النهاية لوجود الأيونات المتفرجة $\\text{Na}^+$ وأيونات الكربوكسيلات!
                    </div>
                  </div>
                </div>

                <!-- 3. Two Rigorous Worked Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6 space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">3. تطبيقان نموذجيان محلولان بسلم التنقيط الرسمي</span>
                    <span class="text-xs text-slate-400 font-mono">تحرير كامل — صفر ضياع للنقط</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-emerald-400">تطبيق 1 (وطني نموذجي): تصبن ثلاثي الأوليين لتحضير الصابون، تعليل البروتوكول، وحساب المردود $r$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يُحضر صابون انطلاقاً من كتلة $m_0 = 17.68\\text{ g}$ من ثلاثي الأوليين (ثلاثي إستر صيغته $\\text{C}_{57}\\text{H}_{104}\\text{O}_6$ وكتلته المولية $M_0 = 884\\text{ g}\\cdot\\text{mol}^{-1}$، حيث جذر الأوليل هو $\\text{R} = \\text{C}_{17}\\text{H}_{33}-$) وحجم $V = 50\\text{ mL}$ من محلول هيدروكسيد الصوديوم تركيزه $C = 2.0\\text{ mol}\\cdot\\text{L}^{-1}$ مع إضافة $20\\text{ mL}$ من الإيثانول. بعد التسخين بالارتداد، يُصب الخليط في ماء مالح مشبع ثم يُرشح بـ <code>Büchner</code> فنحصل بعد التجفيف على كتلة $m_{\\text{exp}} = 15.50\\text{ g}$ من الصابون ($M_s = 304\\text{ g}\\cdot\\text{mol}^{-1}$).<br/>
                      <b>1.</b> اكتب معادلة التصبن الحادث، واذكر دور كل من الإيثانول والماء المالح المشبع. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> حدد المتفاعل المحدّ واحسب التقدم الأقصى $x_{\\max}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب الكتلة النظرية للصابون $m_{\\text{th}}$ ومردود التحضير $r$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة ودور الإيثانول والتمليح (0.75 ن):</b><br/>
                      $$\\text{Triester}(\\text{C}_{57}\\text{H}_{104}\\text{O}_6) + 3\\,(\\text{Na}^+ + \\text{HO}^-) \\longrightarrow 3\\,(\\text{C}_{17}\\text{H}_{33}-\\text{COO}^- + \\text{Na}^+) + \\text{CH}_2\\text{OH}-\\text{CHOH}-\\text{CH}_2\\text{OH}$$
                      • <b>الإيثانول:</b> مذيب مشترك لمجانسة الخليط (إذابة الدهن والمحلول المائي القاعدي).<br/>
                      • <b>الماء المالح المشبع (التمليح <code>Relargage</code>):</b> يقلّص ذوبانية الصابون فينفصل على شكل راسب صلب سهل الترشيح.</p>
                      <p><b>2. المتفاعل المحدّ والتقدم الأقصى (0.75 ن):</b><br/>
                      • $n_0(\\text{Triester}) = \\frac{m_0}{M_0} = \\frac{17.68}{884} = \\mathbf{0.020\\text{ mol}}$.<br/>
                      • $n_0(\\text{HO}^-) = C\\cdot V = 2.0 \\times 50\\times 10^{-3} = \\mathbf{0.100\\text{ mol}}$.<br/>
                      • نقارن نسبتَي التقدم الأقصى: $\\frac{n_0(\\text{Triester})}{1} = 0.020\\text{ mol} \\lt \\frac{n_0(\\text{HO}^-)}{3} = 0.0333\\text{ mol}$. إذن <b>ثلاثي الأوليين هو المتفاعل المحدّ</b> ومنه: <b>$x_{\\max} = 0.020\\text{ mol}$</b>.</p>
                      <p><b>3. الكتلة النظرية والمردود (0.75 ن):</b><br/>
                      • كمية المادة النظرية للصابون: $n_{\\text{th}} = 3\\,x_{\\max} = 3 \\times 0.020 = 0.060\\text{ mol}$.<br/>
                      • الكتلة النظرية: $m_{\\text{th}} = n_{\\text{th}}\\cdot M_s = 0.060 \\times 304 = \\mathbf{18.24\\text{ g}}$.<br/>
                      • المردود: $r = \\frac{m_{\\text{exp}}}{m_{\\text{th}}} = \\frac{15.50}{18.24} \\approx \\mathbf{0.85 = 85\\%}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): التتبع بالمواصلة $\\sigma(t)$ لحلمأة إيثانوات الإيثيل في وسط قاعدي</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      عند $t = 0$، نمزج في حوجلة حجمها $V = 200\\text{ mL}$ كمية $n_0 = 2.0\\times 10^{-3}\\text{ mol}$ من إيثانوات الإيثيل مع نفس الكمية $n_0$ من هيدروكسيد الصوديوم ($\\text{Na}^+ + \\text{HO}^-$) عند درجة حرارة ثابتة، ونتتبع المواصلة $\\sigma(t)$ للخليط.<br/>
                      نعطي الموصليات المولية الأيونية بوحدة $\\text{mS}\\cdot\\text{m}^2\\cdot\\text{mol}^{-1}$: $\\lambda_{\\text{HO}^-} = 19.9$، $\\lambda_{\\text{Na}^+} = 5.0$، $\\lambda_{\\text{CH}_3\\text{COO}^-} = 4.1$.<br/>
                      <b>1.</b> اكتب معادلة التفاعل وفسّر لماذا تتناقص المواصلة $\\sigma(t)$ مع مرور الزمن. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> عبّر عن التقدم $x(t)$ بدلالة $x_{\\max}$، $\\sigma_0$، $\\sigma_f$، و $\\sigma(t)$، ثم احسب قيمتي $\\sigma_0$ و $\\sigma_f$ بوحدة $\\text{mS}\\cdot\\text{m}^{-1}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> عند لحظة $t_1 = 8\\text{ min}$ نقيس $\\sigma(t_1) = 170\\text{ mS}\\cdot\\text{m}^{-1}$. ما ذا تمثل هذه اللحظة بالنسبة للتفاعل؟ <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة وتفسير تناقص $\\sigma(t)$ (0.75 ن):</b><br/>
                      $\\text{CH}_3-\\text{COO}-\\text{C}_2\\text{H}_5 + \\text{HO}^- \\longrightarrow \\text{CH}_3-\\text{COO}^- + \\text{C}_2\\text{H}_5-\\text{OH}$.<br/>
                      أثناء التفاعل يُستهلَك كل أيون $\\text{HO}^-$ ذي الموصلية المولية الكبيرة ($19.9$) ويُعوَّض بأيون $\\text{CH}_3\\text{COO}^-$ ذي الموصلية الأصغر ($4.1$)، بينما تظل $\\text{Na}^+$ ثابتة، لذا <b>تتناقص $\\sigma(t)$</b> تدريجياً.</p>
                      <p><b>2. علاقة $x(t)$ وقيمتا $\\sigma_0$ و $\\sigma_f$ (0.75 ن):</b><br/>
                      • التركيز البدئي: $C = \\frac{n_0}{V} = \\frac{2.0\\times 10^{-3}}{0.200} = 1.0\\times 10^{-2}\\text{ mol}\\cdot\\text{L}^{-1} = \\mathbf{10.0\\text{ mol}\\cdot\\text{m}^{-3}}$، و $x_{\\max} = n_0 = 2.0\\times 10^{-3}\\text{ mol}$.<br/>
                      • $\\sigma_0 = (\\lambda_{\\text{Na}^+} + \\lambda_{\\text{HO}^-})C = (5.0 + 19.9) \\times 10.0 = \\mathbf{249\\text{ mS}\\cdot\\text{m}^{-1}}$.<br/>
                      • عند نهاية التفاعل الكلي ($x_f = x_{\\max}$): $\\sigma_f = (\\lambda_{\\text{Na}^+} + \\lambda_{\\text{CH}_3\\text{COO}^-})C = (5.0 + 4.1) \\times 10.0 = \\mathbf{91\\text{ mS}\\cdot\\text{m}^{-1}}$.<br/>
                      • بما أن $\\sigma(t) = \\sigma_0 - (\\lambda_{\\text{HO}^-} - \\lambda_{\\text{CH}_3\\text{COO}^-})\\frac{x(t)}{V}$ دالة خطية في $x(t)$، نجد بالعلاقة التآلفية:
                      $$x(t) = x_{\\max}\\cdot\\frac{\\sigma_0 - \\sigma(t)}{\\sigma_0 - \\sigma_f}$$</p>
                      <p><b>3. دلالة اللحظة $t_1 = 8\\text{ min}$ (0.50 ن):</b><br/>
                      $$x(t_1) = x_{\\max}\\cdot\\frac{249 - 170}{249 - 91} = x_{\\max}\\cdot\\frac{79}{158} = \\mathbf{\\frac{x_{\\max}}{2}}$$
                      إذن $t_1 = 8\\text{ min}$ تمثل <b>زمن نصف التفاعل $t_{1/2}$</b> لهذا التفاعل التصبني الكلي!</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">معايرة الصودا المتبقية بعد حلمأة إستر وحساب النسبة المئوية للتحول!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نمزج $n_0(E) = 0.050\\text{ mol}$ من إستر بسيط مع حجم $V_b = 100\\text{ mL}$ من الصودا تركيزها $C_b = 0.80\\text{ mol}\\cdot\\text{L}^{-1}$ عند الدرجة $40^\\circ\\text{C}$. بعد إيقاف التفاعل عند لحظة $t$ بالسقي بالماء المثلج، نعاير الخليط كله بمحلول حمض الكلوريدريك تركيزه $C_a = 1.00\\text{ mol}\\cdot\\text{L}^{-1}$ فنبلغ التكافؤ عند حجم $V_{aE} = 45.0\\text{ mL}$ (أيونات $\\text{HO}^-$ المتبقية فقط هي التي تتفاعل مع $\\text{H}_3\\text{O}^+$).<br/>
                    1) احسب كمية مادة $\\text{HO}^-$ المتبقية عند اللحظة $t$ واستنتج التقدم $x(t)$ ونسبة تقدم التفاعل $\\tau(t)$!<br/>
                    2) فسر لماذا لا تتفاعل $\\text{R}-\\text{COO}^-$ مع الحمض إلا <b>بعد</b> نفاد $\\text{HO}^-$ تقريباً؟
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• $n_0(\\text{HO}^-) = 0.80 \\times 0.100 = 0.080\\text{ mol} \\gt n_0(E) = 0.050\\text{ mol} \\implies$ الإستر هو المتفاعل المحدّ و <b>$x_{\\max} = 0.050\\text{ mol}$</b>.<br/>
                      • عند التكافؤ: $n_{\\text{restant}}(\\text{HO}^-) = C_a\\cdot V_{aE} = 1.00 \\times 45.0\\times 10^{-3} = \\mathbf{0.045\\text{ mol}}$.<br/>
                      • التقدم عند اللحظة $t$: $x(t) = n_0(\\text{HO}^-) - n_{\\text{restant}}(\\text{HO}^-) = 0.080 - 0.045 = \\mathbf{0.035\\text{ mol}}$.<br/>
                      • نسبة التقدم اللحظية: $\\tau(t) = \\frac{x(t)}{x_{\\max}} = \\frac{0.035}{0.050} = \\mathbf{0.70 = 70\\%}$.<br/>
                      • <b>التفسير الحمضي-القاعدي:</b> أيونات $\\text{HO}^-$ قاعدة قوية ($\\text{p}K_A = 14$) تتفاعل كلياً أولاً مع $\\text{H}_3\\text{O}^+$ قبل القاعدة الضعيفة $\\text{R}-\\text{COO}^-$ ($\\text{p}K_A \\approx 4.8$)، مما يمكّن من رصد نقطة تكافؤ خاصة بـ $\\text{HO}^-$ بواسطة كاشف ملون مناسب كالفينولفتاليين!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
