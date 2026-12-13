window.EulerAcademy.registerAxis('chem-10', 'c10-ax1', `

              <div class="space-y-6">
                <!-- 1. Yield, Experimental Setups, Safety Rules & Acid Anhydride Reaction -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">1. المردود $r$، المعدات التجريبية (التسخين بالارتداد والتقطير)، وتفاعل أنهيدريد الحمض مع كحول</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتان 100 و101</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚗️ أ) مردود التحول الكيميائي والمعدات التجريبية الأساسية:</b>
                      • <b>تعريف مردود التحول الكيميائي ($r$):</b> نسبة كمية المادة المحصل عليها تجريبياً $n_{\\text{exp}}$ إلى كمية المادة القصوى النظرية $n_{\\text{th}}$ (الموافقة لتحول كلي انطلاقاً من <b>المتفاعل المحدّ</b>):
                      $$r = \\frac{n_{\\text{exp}}}{n_{\\text{th}}} = \\frac{m_{\\text{exp}}}{m_{\\text{th}}} = \\frac{x_f}{x_{\\max}} \\in [0, 1]$$ (أو من $0\\%$ إلى $100\\%$)<br/>
                      • <b>المعدات والبروتوكولات التجريبية وتعليلها في الوطني:</b><br/>
                      1) <b>التسخين بالارتداد (<code>Chauffage à reflux</code>):</b> يتألف من مسخن حوجلة (<code>Chauffe-ballon</code>)، حوجلة بها <b>حجر الخفاف (<code>Pierre ponce</code>)</b> لتنظيم الغليان، ومكثف عمودي (يدخل الماء البارد من <b>الأسفل</b> ويخرج من <b>الأعلى</b>!). <b>التعليل:</b> تسريع التفاعل برفع درجة الحرارة وتكثيف الأبخرة وإعادتها إلى الخليط لمنع ضياع المتفاعلات والنواتج.<br/>
                      2) <b>التقطير المجزأ (<code>Distillation fractionnée</code>):</b> لفصل مكونات خليط متجانس سائل اعتماداً على اختلاف درجات غليانها (الأكثر تطايراً أي الأقل درجة غليان يخرج أولاً).<br/>
                      3) <b>التبلور (<code>Cristallisation</code>) والترشيح تحت الفراغ (<code>Büchner</code>):</b> لترسيب جسم صلب بالتبريد ثم فصله بسرعة وتجفيفه بواسطة حوجلة التفريغ ومضخة الماء.<br/>
                      • <b>قواعد السلامة:</b> استخدام النظارات الواقية والقفازات والعمل تحت الغطاء الشافط (<code>Hotte</code>) خاصة عند مناولة أنهيدريد الحمض أو $\\text{H}_2\\text{SO}_4$ المركز.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">⚡ ب) اصطناع إستر بواسطة أنهيدريد الحمض ودور الحفاز:</b>
                      • <b>تسمية أنهيدريد الحمض (<code>Anhydride alcanoïque</code>):</b> صيغته المتناظرة $\\text{R}-\\text{CO}-\\text{O}-\\text{CO}-\\text{R}$؛ يُسمّى باستبدال كلمة حمض بكلمة <b>أنهيدريد</b> (مثلاً: $(\\text{CH}_3\\text{CO})_2\\text{O}$ هو <b>أنهيدريد الإيثانويك</b> $M=102\\text{ g}\\cdot\\text{mol}^{-1}$).<br/>
                      • <b>معادلة التفاعل مع كحول (بسهم واحد $\\longrightarrow$):</b>
                      $$\\text{R}-\\text{CO}-\\text{O}-\\text{CO}-\\text{R} + \\text{R}'-\\text{OH} \\longrightarrow \\text{R}-\\text{COO}-\\text{R}' + \\text{R}-\\text{COOH}$$
                      • <b>مميزاته التجريبية:</b> تحول <b>سريع</b> و<b>كلي</b> (يعطي مردوداً نظرياً $r_{\\text{th}} = 100\\%$ حتى مع الكحولات الثالثية!) لأن الناتج الثانوي هو الحمض الكربوكسيلي $\\text{R}-\\text{COOH}$ وليس الماء، فلا تحدث حلمأة عكسية للإستر.<br/>
                      • <b>الدوران المزدوجان للحفاز (<code>Catalyseur</code>):</b><br/>
                      1) <b>الدور التسريعي:</b> يرفع سرعة التفاعل (يُخفض طاقة التنشيط) دون أن يُستهلك ودون تغيير الحالة النهائية لتوازن عكوس.<br/>
                      2) <b>الدور الانتقائي (<code>Sélectivité</code>):</b> يوجّه المجموعة نحو تفاعل محدد من بين عدة تفاعلات ممكنة (مثلاً: تفكك الإيثانول يعطي <b>إيثين + ماء</b> فوق $\\text{Al}_2\\text{O}_3$ عند $350^\\circ\\text{C}$، بينما يعطي <b>إيثانال + $\\text{H}_2$</b> فوق $\\text{Cu}$ عند $300^\\circ\\text{C}$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Chauffage a reflux setup + Acid vs Anhydride kinetics/yield comparison -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardRefluxVsAnhydrideReaction">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🔬 التركيب التجريبي للتسخين بالارتداد ومقارنة حصيلة الأسترة: الحمض الكربوكسيلي مقابل أنهيدريد الحمض</span>
                      <span class="text-[11px] text-emerald-400" dir="ltr">$Eau bas \\to \\text{haut} \\;\\mid\\; \\text{Anhydride} : \\text{rapide} \\& \\text{total} (100\\%)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 250" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrC10Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                          <marker id="arrCyanC10Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrAmberC10Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Chauffage a reflux (x: 12..324) -->
                        <rect x="12" y="12" width="312" height="226" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="17.5" y="17.8" width="301.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Chauffage} a \\text{reflux} (\\text{sans perte de matiere})"></div></foreignObject>

                        <!-- Vertical Condenser Jacket -->
                        <rect x="128" y="48" width="28" height="84" rx="5" fill="rgba(34,211,238,0.12)" stroke="#38bdf8" stroke-width="1.4"/>
                        <!-- Inner Vapor Tube + Condenser Bulbs -->
                        <line x1="142" y1="44" x2="142" y2="142" stroke="#94a3b8" stroke-width="2.2"/>
                        <circle cx="142" cy="68" r="7" fill="#0f172a" stroke="#64748b" stroke-width="1.2"/>
                        <circle cx="142" cy="90" r="7" fill="#0f172a" stroke="#64748b" stroke-width="1.2"/>
                        <circle cx="142" cy="112" r="7" fill="#0f172a" stroke="#64748b" stroke-width="1.2"/>

                        <!-- Open top indicator -->
                        <foreignObject x="83.5" y="32.5" width="117.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.2px;" data-svg-math="\\text{Ouvert} (P = \\text{Patm})"></div></foreignObject>

                        <!-- Cooling Water IN (Bottom) & OUT (Top) -->
                        <line x1="188" y1="120" x2="158" y2="120" stroke="#22d3ee" stroke-width="1.8" marker-end="url(#arrCyanC10Ax1)"/>
                        <foreignObject x="193" y="107.8" width="111.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.49px;font-weight:700;" data-svg-math="Eau \\text{froide} (BAS)"></div></foreignObject>
                        <text x="193" y="129" fill="#94a3b8" font-size="7.2" font-family="monospace">Entree obligatoire</text>

                        <line x1="156" y1="60" x2="188" y2="60" stroke="#f59e0b" stroke-width="1.8" marker-end="url(#arrAmberC10Ax1)"/>
                        <foreignObject x="193" y="47.8" width="111.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.49px;font-weight:700;" data-svg-math="Eau \\text{tiede} (\\text{HAUT})"></div></foreignObject>
                        <text x="193" y="69" fill="#94a3b8" font-size="7.2" font-family="monospace">Sortie evitant bulles</text>

                        <!-- Ballon (Round-bottom flask) & Chauffe-ballon -->
                        <circle cx="142" cy="168" r="28" fill="rgba(16,185,129,0.16)" stroke="#34d399" stroke-width="1.6"/>
                        <path d="M 118 176 A 26 26 0 0 0 166 176 Z" fill="rgba(16,185,129,0.42)"/>
                        <!-- Pierre ponce grains -->
                        <circle cx="136" cy="189" r="2.1" fill="#e2e8f0"/>
                        <circle cx="145" cy="190" r="2.2" fill="#e2e8f0"/>
                        <circle cx="151" cy="188" r="1.8" fill="#e2e8f0"/>

                        <!-- Chauffe-ballon base -->
                        <path d="M 106 184 L 178 184 L 184 212 L 100 212 Z" fill="#1e293b" stroke="#475569" stroke-width="1.4"/>
                        <foreignObject x="89" y="190.8" width="106.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#f87171;font-size:7.68px;font-weight:700;" data-svg-math="\\text{Chauffe}-ballon"></div></foreignObject>

                        <!-- Left labels pointing to flask & pierre ponce -->
                        <text x="22" y="160" fill="#6ee7b7" font-size="7.8" font-weight="bold" font-family="monospace">Milieu</text>
                        <text x="22" y="170" fill="#6ee7b7" font-size="7.8" font-weight="bold" font-family="monospace">reactionnel</text>
                        <foreignObject x="22" y="178.5" width="97.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.2px;" data-svg-math="+ \\text{Pierre ponce}"></div></foreignObject>
                        <text x="22" y="198" fill="#94a3b8" font-size="7.0" font-family="monospace">(regule ebullition)</text>
                        <foreignObject x="21" y="219.5" width="294.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.3px;" data-svg-math="\\text{Vapeurs condensees retombent} \\to \\text{aucun reactif perdu}"></div></foreignObject>

                        <!-- Right Panel: Kinetics Acid vs Anhydride (x: 338..668) -->
                        <rect x="338" y="12" width="330" height="226" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="349" y="17.8" width="308.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Comparaison} : \\text{Acide vs Anhydride} (x / \\text{xmax})"></div></foreignObject>

                        <!-- Axes -->
                        <line x1="376" y1="184" x2="646" y2="184" stroke="#475569" stroke-width="1.4" marker-end="url(#arrC10Ax1)"/>
                        <line x1="382" y1="194" x2="382" y2="48" stroke="#475569" stroke-width="1.4" marker-end="url(#arrC10Ax1)"/>
                        <foreignObject x="649" y="177.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:8.16px;" data-svg-math="t"></div></foreignObject>
                        <foreignObject x="324" y="43.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:7.87px;font-weight:700;" data-svg-math="r"></div></foreignObject>

                        <!-- Asymptotes r = 100% (y=64) and r = 67% (y=103.6) -->
                        <line x1="382" y1="64" x2="638" y2="64" stroke="#10b981" stroke-width="1" stroke-dasharray="4,3"/>
                        <text x="377" y="67" fill="#6ee7b7" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="end">100%</text>

                        <line x1="382" y1="103.6" x2="638" y2="103.6" stroke="#f59e0b" stroke-width="1" stroke-dasharray="4,3"/>
                        <text x="377" y="106.5" fill="#fde68a" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="end">67%</text>

                        <!-- Curve 1: Anhydride + Alcool (Rapide & Total -> 100%) -->
                        <path d="M 382 184 C 392 92, 412 65, 455 64 L 635 64" fill="none" stroke="#10b981" stroke-width="2.5"/>
                        <foreignObject x="458" y="45.8" width="220.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.68px;font-weight:700;" data-svg-math="\\text{Anhydride} + R'-OH (\\text{Rapide}, \\text{Total} \\to )"></div></foreignObject>

                        <!-- Curve 2: Acide + Alcool + Catalyseur (Plus rapide, s'arrete a 67%) -->
                        <path d="M 382 184 C 415 128, 450 105, 510 103.6 L 635 103.6" fill="none" stroke="#22d3ee" stroke-width="2" stroke-dasharray="5,3"/>
                        <foreignObject x="485" y="112.5" width="186.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:7.3px;font-weight:700;" data-svg-math="\\text{Acide} + \\text{Alcool} + \\mathrm{H_3O^+} (eq: 67\\%)"></div></foreignObject>

                        <!-- Curve 3: Acide + Alcool sans catalyseur (Lent, 67%) -->
                        <path d="M 382 184 C 455 152, 520 112, 625 105" fill="none" stroke="#f59e0b" stroke-width="2"/>
                        <foreignObject x="515" y="132.5" width="160.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.3px;" data-svg-math="\\text{Acide} + \\text{Alcool seul} (\\text{Lent})"></div></foreignObject>

                        <!-- Bottom summary box inside right panel -->
                        <rect x="352" y="196" width="302" height="32" rx="6" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="0.9"/>
                        <foreignObject x="384.5" y="199.5" width="237.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a7f3d0;font-size:7.3px;font-weight:700;" data-svg-math="\\text{Produit secondaire} : R-COOH (pas \\text{de} \\mathrm{H_2O})"></div></foreignObject>
                        <foreignObject x="360.5" y="211.5" width="285.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:6.91px;" data-svg-math="\\implies \\text{Aucune hydrolyse inverse} + \\text{Reactif} eau \\text{interdit} !"></div></foreignObject>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: ماء المكثف المعكوس أو نسيان جفاف الأنهيدريد</b>
                      دخول الماء البارد في مكثف التسخين بالارتداد يجب أن يكون من <b>الأسفل</b> وخروجه من <b>الأعلى</b> (لملء الغلاف المبرد كلياً دون فقاعات هواء). والأخطر: في تفاعل الأنهيدريد يجب أن تكون الأواني <b>جافة تماماً</b> لأن الماء يحلمئ الأنهيدريد بعنف إلى حمض كربوكسيلي!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: كتابة $\\rightleftharpoons$ أو $\\text{H}_2\\text{O}$ في معادلة الأنهيدريد</b>
                      يقع التلاميذ تلقائياً في كتابة سهمين $\\rightleftharpoons$ وناتج الماء $\\text{H}_2\\text{O}$ كما في الأسترة العادية! تفاعل أنهيدريد الحمض مع الكحول يُكتب دائماً <b>بسهم واحد ($\\longrightarrow$)</b> وينتج <b>الحمض الكربوكسيلي $\\text{R}-\\text{COOH}$</b> لا الماء.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: نسيان الكثافة $d$ أو البحث عن المتفاعل المحدّ قبل حساب $r$</b>
                      لحساب $n_{\\text{th}} = x_{\\max}$ يجب تحويل الحجوم السائلة عبر $m = \\rho\\cdot V = d\\cdot \\rho_{\\text{eau}}\\cdot V$ ثم قسمة على الكتلة المولية $M$ وأخذ النقوة $p\\%$ إن وُجدت، ثم <b>تحديد المتفاعل المحدّ</b> بمقارنة $n_0(A)$ و$n_0(B)$ قبل حساب $r = \\frac{m_{\\text{exp}}}{x_{\\max}\\cdot M(\\text{ester})}$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: الخلط بين الحفاز ($r$ ثابت) وإزاحة التوازن أو الأنهيدريد</b>
                      إضافة حفاز ($\\text{H}_3\\text{O}^+$) أو التسخين يسرّعان تفاعل الأسترة <b>دون رفع المردود $r$</b>؛ أما رفع المردود فوق $67\\%$ فيتطلب إما <b>إدخال أحد المتفاعلين بوفرة</b>، أو <b>إزالة أحد النواتج</b>، أو <b>تعويض الحمض بأنهيدريد الحمض</b> (تفاعل جديد كلي!).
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
                      <h6 class="text-xs font-bold text-emerald-400">تطبيق 1 (وطني نموذجي): اصطناع إيثانوات البروبيل انطلاقاً من أنهيدريد الإيثانويك وحساب المردود $r$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في حوجلة جافة نخلط حجماً $V_1 = 18.9\\text{ mL}$ من أنهيدريد الإيثانويك $(A)$ ($M_1 = 102\\text{ g}\\cdot\\text{mol}^{-1}$، كثافته $d_1 = 1.08$) مع حجم $V_2 = 11.25\\text{ mL}$ من بروبان-1-ول $(B)$ ($M_2 = 60\\text{ g}\\cdot\\text{mol}^{-1}$، كثافته $d_2 = 0.80$) ونسخن الخليط بالارتداد. بعد انتهاء التفاعل وفصل الإستر $(E)$ وتقطيره مجزّئاً، نحصل على كتلة $m_{\\text{exp}}(E) = 13.77\\text{ g}$. (نعطي $\\rho_{\\text{eau}} = 1.00\\text{ g}\\cdot\\text{mL}^{-1}$ و $M(E) = 102\\text{ g}\\cdot\\text{mol}^{-1}$).<br/>
                      <b>1.</b> اكتب معادلة التفاعل المنمذج لهذا الاصطناع باستعمال الصيغ نصف المنشورة. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> حدد المتفاعل المحدّ واستنتج التقدم الأقصى $x_{\\max}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب مردود هذا الاصطناع $r$. ولماذا فُضِّل استعمال أنهيدريد الإيثانويك على حمض الإيثانويك؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. معادلة التفاعل الكلي (0.75 ن):</b><br/>
                      $$\\text{CH}_3-\\text{CO}-\\text{O}-\\text{CO}-\\text{CH}_3 + \\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{OH} \\longrightarrow \\text{CH}_3-\\text{COO}-\\text{CH}_2-\\text{CH}_2-\\text{CH}_3 + \\text{CH}_3-\\text{COOH}$$</p>
                      <p><b>2. المتفاعل المحدّ والتقدم الأقصى $x_{\\max}$ (0.75 ن):</b><br/>
                      • كمية المادة البدئية لأنهيدريد الإيثانويك $(A)$:
                      $$n_0(A) = \\frac{d_1\\cdot \\rho_{\\text{eau}}\\cdot V_1}{M_1} = \\frac{1.08 \\times 1.00 \\times 18.9}{102} \\approx \\mathbf{0.200\\text{ mol}}$$
                      • كمية المادة البدئية لبروبان-1-ول $(B)$:
                      $$n_0(B) = \\frac{d_2\\cdot \\rho_{\\text{eau}}\\cdot V_2}{M_2} = \\frac{0.80 \\times 1.00 \\times 11.25}{60} = \\mathbf{0.150\\text{ mol}}$$
                      • المعاملات التناسبية متساوية ($1$ و$1$)، وبما أن $n_0(B) = 0.150\\text{ mol} \\lt n_0(A) = 0.200\\text{ mol}$، فإن <b>الكحول $(B)$ هو المتفاعل المحدّ</b> ومنه: <b>$x_{\\max} = 0.150\\text{ mol}$</b>.</p>
                      <p><b>3. حساب المردود $r$ وتعليل استعمال الأنهيدريد (0.75 ن):</b><br/>
                      • الكتلة النظرية للإستر: $m_{\\text{th}}(E) = n_{\\text{th}}\\cdot M(E) = x_{\\max}\\cdot M(E) = 0.150 \\times 102 = \\mathbf{15.30\\text{ g}}$.<br/>
                      • مردود الاصطناع: $r = \\frac{m_{\\text{exp}}}{m_{\\text{th}}} = \\frac{13.77}{15.30} = \\mathbf{0.90 = 90\\%}$ (الضياع الـ $10\\%$ ناتج فقط عن عمليات الفصل والغسل والتقطير).<br/>
                      • <b>التعليل:</b> تفاعل أنهيدريد الحمض مع الكحول <b>سريع وكلي</b> ولا يُنتج الماء (بل حمضاً)، عكس الأسترة بالحمض التي هي بطيئة ومحدودة.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): تعليل البروتوكول التجريبي، مقارنة 3 طرق لتحسين المردود، وانتقائية الحفاز</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يريد تلاميذ تحضير إستر سائل درجة غليانه $77^\\circ\\text{C}$ (أقل من درجتي غليان الحمض $118^\\circ\\text{C}$ والكحول $78^\\circ\\text{C}$ أو الماء $100^\\circ\\text{C}$، مثلاً إيثانوات الإيثيل).<br/>
                      <b>1.</b> لماذا نضيف <b>حجر الخفاف</b> إلى حوجلة التسخين بالارتداد، ولماذا نوصل <b>الماء البارد من أسفل</b> المكثف؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> بعد التسخين بالارتداد، يُنقل الخليط إلى جهاز <b>التقطير المجزأ</b>. ما الغرض من هذه المرحلة، وأي نوع يُجمع أولاً في قمة العمود؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> ميّز بين دور $\\text{H}_2\\text{SO}_4$ في الأسترة ودور كل من $\\text{Al}_2\\text{O}_3$ ($350^\\circ\\text{C}$) و$\\text{Cu}$ ($300^\\circ\\text{C}$) عند تمرير بخار الإيثانول عليهما. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. تعليل حجر الخفاف واتجاه ماء التبريد (0.75 ن):</b><br/>
                      • <b>حجر الخفاف (<code>Pierre ponce</code>):</b> لتنظيم الغليان وتفادي تشكل فقاعات غازية كبيرة عنيفة قد تقذف الخليط.<br/>
                      • <b>دخول الماء من الأسفل وخروجه من الأعلى:</b> لضمان امتلاء غلاف المكثف كلياً بالماء البارد وطرد فقاعات الهواء لضمان تبريد وتكثيف فعالين للأبخرة المتصاعدة.</p>
                      <p><b>2. دور التقطير المجزأ والنوع المجمع أولاً (0.75 ن):</b><br/>
                      • الغرض هو <b>فصل الإستر الناتج عن باقي مكونات الخليط</b> (الحمض، الكحول، الماء) اعتماداً على اختلاف درجات غليانها.<br/>
                      • بما أن إيثانوات الإيثيل هو <b>الأكثر تطايراً (أدنى درجة غليان $77^\\circ\\text{C}$)</b>، فهو <b>يُجمع أولاً</b> في قمة عمود التقطير.</p>
                      <p><b>3. الدوران التسريعي والانتقائي للحفاز (0.50 ن):</b><br/>
                      • يضطلع $\\text{H}_2\\text{SO}_4$ (أيونات $\\text{H}_3\\text{O}^+$) بـ<b>دور تسريعي</b> يرفع سرعة الأسترة دون تغيير توازنها؛ بينما يؤدي $\\text{Al}_2\\text{O}_3$ (ينتج الإيثين $\\text{C}_2\\text{H}_4 + \\text{H}_2\\text{O}$) و$\\text{Cu}$ (ينتج الإيثانال $\\text{CH}_3\\text{CHO} + \\text{H}_2$) <b>دوراً انتقائياً</b> بتوجيه تفكك الإيثانول نحو تفاعلين مختلفين تماماً.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">استنتاج الكتلة الدنيا لأنهيدريد الحمض لتحقيق تفاعل كلي بمردود تجريبي معلوم!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نُنجز اصطناع ميثانوات أو إيثانوات الإيثيل بتفاعل $n_0 = 0.25\\text{ mol}$ من الإيثانول مع كمية بدئية $n_0'$ من أنهيدريد الإيثانويك ($M = 102\\text{ g}\\cdot\\text{mol}^{-1}$)، فنحصل تجريبياً على $m_{\\text{exp}} = 17.6\\text{ g}$ من إيثانوات الإيثيل ($M = 88\\text{ g}\\cdot\\text{mol}^{-1}$) بمردود $r = 80\\%$.<br/>
                    1) علماً أن الإيثانول هو المتفاعل المحدّ، ما هو أصغر حجم بدئي $V_{\\min}$ لأنهيدريد الإيثانويك ذي الكثافة $d = 1.08$؟<br/>
                    2) تحقق من توافق الكتلة التجريبية $17.6\\text{ g}$ مع المردود $r = 80\\%$، واستنتج كتلة الحمض الإيثانويك المتكون في الوسط إذا افترضنا أنه بقي بالكامل!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• بما أن الإيثانول ($n_0 = 0.25\\text{ mol}$) هو المتفاعل المحدّ والمعاملان $(1, 1)$، يجب على الأقل أن يكون $n_0' \\ge 0.25\\text{ mol}$.<br/>
                      • الكتلة الدنيا للأنهيدريد: $m_{\\min} = 0.25 \\times 102 = 25.5\\text{ g}$، ومنه أصغر حجم: $V_{\\min} = \\frac{25.5}{1.08\\times 1.00} \\approx \\mathbf{23.6\\text{ mL}}$.<br/>
                      • التحقق من المردود: $m_{\\text{th}} = x_{\\max}\\cdot M(E) = 0.25 \\times 88 = 22.0\\text{ g}$، وإذن $r = \\frac{17.6}{22.0} = \\mathbf{0.80 = 80\\%}$!<br/>
                      • بما أن التفاعل كلي في المرحلة الأولى فإن التقدم الفعلي للتحول هو $x_f = x_{\\max} = 0.25\\text{ mol}$ (وضياع الـ $20\\%$ يقع غالباً عند التقطير/الغسل)، أي يتكون $0.25\\text{ mol}$ من حمض الإيثانويك ($M = 60\\text{ g/mol}$)، كتلته $0.25 \\times 60 = \\mathbf{15.0\\text{ g}}$.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
