window.EulerAcademy.registerAxis('phys-14', 'p14-ax3', `

              <div class="space-y-6">
                <!-- 1. Mechanical Damping Types & Forced Mechanical Resonance -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. ظاهرة الخمود الميكانيكي ونوعاه، والتذبذبات القسرية وظاهرة الرنين الميكانيكي</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرتا 71 و 72</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">📉 أ) ظاهرة الخمود الميكانيكي ونوعاه (من المخططات الزمنية):</b>
                      • في التذبذبات الحرة، تؤدي الاحتكاكات إلى تناقص الوسع تدريجياً مع الزمن بفعل ضياع الطاقة الميكانيكية (<b>ظاهرة الخمود</b>). نميّز مبيانياً نوعين:<br/>
                      1. <b>الخمود المائع (Amortissement fluide — وسط لزج/هواء):</b> تتناقص الوسوع القصوى وفق دالة <b>أسية</b> (نسبة حدين متتاليين $\\frac{X_{k+1}}{X_k} = \\text{Cte} \\lt 1$):<br/>
                      &nbsp;&nbsp;– <i>نظام شبه دوري:</i> خمود ضعيف، تتناقص الوسوع وشبه الدور يقارب الدور الخاص ($T \\approx T_0$).<br/>
                      &nbsp;&nbsp;– <i>نظام حرج أو لادوري:</i> خمود شديد (لزوجة عالية)، يعود الجسم نحو التوازن دون تذبذب.<br/>
                      2. <b>الخمود الصلب بالاحتكاك الجاف (Amortissement solide — تماس صلب/صلب):</b> تتناقص القمم المتتالية بشكل <b>خطي</b> ($X_k = X_0 - k\\,\\Delta X$، أي تقع القمم على مستقيم أفيني متناقص).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔔 ب) الرنين الميكانيكي (Résonance mécanique) وتأثير الخمود:</b>
                      • عند ربط متذبذب ذي تردد خاص $N_0 = \\frac{1}{T_0}$ (<b>الرنان — Résonateur</b>) بجهاز محرك دوري تردده $N_e$ قابل للضبط (<b>المثير — Excitateur</b>)، يفرض المثير تردده فيتذبذب الرنان في النظام القسري دائماً بالتردد <b>$N_e$</b>!<br/>
                      • <b>شرط حدوث الرنين الميكانيكي:</b> يبلغ وسع التذبذبات القسرية $X_m$ قيمته القصوى عند تقارب تردد المثير مع التردد الخاص للرنان:<br/>
                      $$N_e \\approx N_0 \\qquad \\Longleftrightarrow \\qquad T_e \\approx T_0$$
                      • <b>تأثير الخمود على منحنيات الرنين $X_m(N_e)$:</b><br/>
                      &nbsp;&nbsp;– <i>خمود ضعيف:</i> نحصل على <b>رنين حاد (Résonance aiguë)</b> بذروة مرتفعة وضيقة جداً قرب $N_0$ (خطر تحطم الجسور والمنشآت!).<br/>
                      &nbsp;&nbsp;– <i>خمود قوي:</i> نحصل على <b>رنين ضبابي (Résonance floue)</b> بقمة منخفضة ومفلطحة ومزاحة طفيفاً نحو ترددات أصغر ($N_r \\lt N_0$) — مبدأ مخمدات الصدمات في السيارات.
                    </div>
                  </div>

                  <!-- SVG Diagram: Fluid vs Solid Damping + Sharp vs Blurred Resonance -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardP14Ax3DampingAndResonance">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 التمييز المبياني: الخمود المائع (أسي) مقابل الصلب (خطي)، والرنين الحاد مقابل الضبابي</span>
                      <span class="text-[11px] font-mono text-cyan-400">Fluide: exp decay (T~T0) | Solide: linear decay | Resonance: Ne ~ N0</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP14Ax3Ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Fluid vs Solid Damping (x: 12..338) -->
                        <rect x="12" y="12" width="326" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>

                        <!-- Top half: Fluid Damping (y: 30..124) -->
                        <text x="175" y="26" fill="#67e8f9" font-size="8.6" font-weight="bold" font-family="monospace" text-anchor="middle">Amortissement Fluide (Exponentiel)</text>
                        <line x1="36" y1="84" x2="322" y2="84" stroke="#64748b" stroke-width="1.2" marker-end="url(#arrP14Ax3Ax)"/>
                        <line x1="36" y1="120" x2="36" y2="38" stroke="#64748b" stroke-width="1.2" marker-end="url(#arrP14Ax3Ax)"/>
                        <foreignObject x="16" y="34" width="18" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8px;font-weight:700;" data-svg-math="x"></div>
                        </foreignObject>
                        <foreignObject x="312" y="84" width="18" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8px;font-weight:700;" data-svg-math="t"></div>
                        </foreignObject>

                        <!-- Exponential envelopes -->
                        <path d="M 36 52 Q 140 62 316 80" fill="none" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3,2"/>
                        <path d="M 36 116 Q 140 106 316 88" fill="none" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="3,2"/>
                        <!-- Pseudo-periodic curve -->
                        <path d="M 36 52 C 48 52 54 84 64 84 C 74 84 80 109 92 109 C 104 109 110 84 120 84 C 130 84 136 62 148 62 C 160 62 166 84 176 84 C 186 84 192 99 204 99 C 216 99 222 84 232 84 C 242 84 248 72 260 72 C 272 72 278 84 288 84 C 296 84 302 90 314 90" fill="none" stroke="#22d3ee" stroke-width="1.9"/>
                        <!-- Pseudo-period T guide between peak2 (148, 62) and peak3 (260, 72) -->
                        <line x1="148" y1="62" x2="148" y2="48" stroke="#475569" stroke-width="0.9" stroke-dasharray="2,2"/>
                        <line x1="260" y1="72" x2="260" y2="48" stroke="#475569" stroke-width="0.9" stroke-dasharray="2,2"/>
                        <line x1="148" y1="50" x2="260" y2="50" stroke="#6ee7b7" stroke-width="1.2"/>
                        <foreignObject x="164" y="33" width="80" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.6px;font-weight:700;" data-svg-math="T \\approx T_0"></div>
                        </foreignObject>
                        <foreignObject x="262" y="52" width="66" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.2px;font-weight:700;" data-svg-math="\\propto e^{-t/\\tau}"></div>
                        </foreignObject>

                        <!-- Divider -->
                        <line x1="24" y1="128" x2="326" y2="128" stroke="#1e293b" stroke-width="1"/>

                        <!-- Bottom half: Solid Dry Damping (y: 134..228) -->
                        <text x="175" y="143" fill="#fda4af" font-size="8.6" font-weight="bold" font-family="monospace" text-anchor="middle">Amortissement Solide (Lineaire)</text>
                        <line x1="36" y1="186" x2="322" y2="186" stroke="#64748b" stroke-width="1.2" marker-end="url(#arrP14Ax3Ax)"/>
                        <line x1="36" y1="222" x2="36" y2="148" stroke="#64748b" stroke-width="1.2" marker-end="url(#arrP14Ax3Ax)"/>
                        <foreignObject x="16" y="144" width="18" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8px;font-weight:700;" data-svg-math="x"></div>
                        </foreignObject>
                        <foreignObject x="312" y="187" width="18" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8px;font-weight:700;" data-svg-math="t"></div>
                        </foreignObject>

                        <!-- Linear envelopes -->
                        <line x1="36" y1="152" x2="288" y2="186" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="4,2"/>
                        <line x1="36" y1="220" x2="288" y2="186" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="4,2"/>
                        <!-- Linearly damped oscillation -->
                        <path d="M 36 152 C 48 152 54 186 64 186 C 74 186 80 214 92 214 C 104 214 110 186 120 186 C 130 186 136 167 148 167 C 160 167 166 186 176 186 C 186 186 192 199 204 199 C 216 199 222 186 232 186 C 242 186 248 180 260 180 C 272 180 278 186 288 186" fill="none" stroke="#fb7185" stroke-width="1.9"/>
                        <circle cx="288" cy="186" r="2.8" fill="#fb7185"/>
                        <text x="322" y="164" fill="#fde68a" font-size="7.4" font-weight="bold" font-family="monospace" text-anchor="end">Enveloppe droite</text>
                        <text x="288" y="210" fill="#fda4af" font-size="7.2" font-family="monospace" text-anchor="middle">Arret sec</text>

                        <!-- Right Panel: Forced Resonance Curves (x: 350..668) -->
                        <rect x="350" y="12" width="318" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="509" y="29" fill="#6ee7b7" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Courbes de Resonance Xm(Ne)</text>

                        <!-- Plot axes -->
                        <line x1="386" y1="202" x2="648" y2="202" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP14Ax3Ax)"/>
                        <line x1="386" y1="206" x2="386" y2="42" stroke="#64748b" stroke-width="1.3" marker-end="url(#arrP14Ax3Ax)"/>
                        <foreignObject x="354" y="38" width="30" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:8px;font-weight:700;" data-svg-math="X_m"></div>
                        </foreignObject>
                        <foreignObject x="588" y="206" width="68" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.8px;font-weight:700;" data-svg-math="N_e\\;(\\text{Hz})"></div>
                        </foreignObject>

                        <!-- Vertical N0 dashed guide at x=504 -->
                        <line x1="504" y1="48" x2="504" y2="202" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <foreignObject x="484" y="205" width="40" height="16" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.2px;font-weight:700;" data-svg-math="N_0"></div>
                        </foreignObject>

                        <!-- Curve 1: Sharp Resonance (Weak Damping) -->
                        <path d="M 392 194 C 458 190 484 128 504 54 C 524 128 550 190 638 198" fill="none" stroke="#22d3ee" stroke-width="2.4"/>
                        <circle cx="504" cy="54" r="3.4" fill="#22d3ee"/>
                        <text x="524" y="65" fill="#67e8f9" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="start">Faible amort. (Aigue)</text>

                        <!-- Curve 2: Blurred Resonance (Strong Damping) -->
                        <path d="M 392 196 C 450 191 474 146 494 142 C 522 138 566 184 638 199" fill="none" stroke="#fbbf24" stroke-width="2.2"/>
                        <text x="546" y="136" fill="#fde68a" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="start">Fort amort. (Floue)</text>

                        <foreignObject x="394" y="76" width="90" height="18" class="euler-svg-fo">
                          <div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.6px;font-weight:700;" data-svg-math="N_e \\approx N_0"></div>
                        </foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Four Classic Dr. Riah Traps -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-bold">2. فخاخ قاتلة في التمارين — معيار د. الرياح</span>
                    <span class="text-xs text-slate-400 font-mono">4 أخطاء متكررة في الخمود والرنين الميكانيكي</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: الخلط بين التناقص الخطي والأسي في تحديد نوع الخمود</b>
                      لا تحكم بالنظر السريع! في <b>الخمود الصلب</b> يكون الفرق بين قمتين متتاليتين <b>ثابتاً</b> ($X_1 - X_2 = X_2 - X_3 = \\Delta X$)؛ أما في <b>الخمود المائع</b> فتكون <b>النسبة ثابتة</b> تقريباً ($\\frac{X_2}{X_1} \\approx \\frac{X_3}{X_2} \\lt 1$) والتناقص أسياً.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: الخلط بين شبه الدور $T$ والدور الخاص $T_0$</b>
                      على منحنى تذبذبات متخامدة مائعياً، نقيس تجريبياً <b>شبه الدور $T$</b> (pseudo-période) وليس $T_0$ مباشرة! نكتب دائماً في التحرير: «لأن الخمود ضعيف، نأخذ تقريبياً $T_0 \\approx T$» قبل حساب $K$ أو $m$ أو $J_{\\Delta}$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: الاعتقاد بأن الرنان يتذبذب بتردده الخاص $N_0$ خارج الرنين</b>
                      في نظام التذبذبات القسرية المستقرة، يفرض المثير إيقاعه؛ لذا يتذبذب الرنان <b>دائماً بتردد المثير $N_e$</b> مهما كانت قيمته! اما الرنين فيعني فقط بلوغ وسع الحركة <b>ذروته القصوى</b> عند $N_e \\approx N_0$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: قلب مدلول «رنين حاد» و«رنين ضبابي» وتأثيرهما التطبيقي</b>
                      <b>خمود ضعيف $\\implies$ رنين حاد</b> (خطر جداً على المنشآت الميكانيكية والجسور لارتفاع الوسع المفاجئ عند $N_e \\approx N_0$)؛ بينما زيادة اللزوجة أو إضافة مخمد صدمات (خمود قوي) تعطي <b>رنيناً ضبابياً</b> يقلّص الذروة الخطرة ويحمي الهيكل!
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
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 1 (وطني نموذجي): استغلال تسجيل زمني متخامد لنواس مرن — تعيين نوع الخمود، شبه الدور $T$، وصلابة النابض $K$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يتذبذب نواس مرن أفقي كتلته $m = 0.20\\text{ kg}$ في وسط مائع ضعيف اللزوجة. أعطى التسجيل الرقمي القيم الموجبة المتتالية للوسع الأقصى وأزمنتها الموافقة:<br/>
                      $X_0 = 4.00\\text{ cm}$ عند $t_0 = 0$؛ &nbsp; $X_1 = 2.80\\text{ cm}$ عند $t_1 = 0.40\\text{ s}$؛ &nbsp; $X_2 = 1.96\\text{ cm}$ عند $t_2 = 0.80\\text{ s}$. (نأخذ $\\pi^2 \\approx 10$).<br/>
                      <b>1.</b> تحقّق حسابياً أن التناقص أسي وليس خطياً، ثم حدّد نظام التذبذب ونوع الخمود. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> عيّن قيمة شبه الدور $T$، ثم باستعمال التقريب $T_0 \\approx T$ احسب صلابة النابض $K$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> ماذا يحدث إذا غُمر النواس كلياً في زيت كثيف جداً؟ <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. إثبات الخمود المائع والنظام شبه الدوري (0.75 ن):</b> نحسب الفروق مقابل النسب:<br/>
                      • الفروق غير متساوية: $X_0 - X_1 = 1.20\\text{ cm} \\neq X_1 - X_2 = 0.84\\text{ cm}$ (فالتناقص <b>ليس خطياً</b>).<br/>
                      • النسب ثابتة: $\\frac{X_1}{X_0} = \\frac{2.80}{4.00} = 0.70$ و $\\frac{X_2}{X_1} = \\frac{1.96}{2.80} = 0.70$!<br/>
                      إذن التناقص <b>أسي</b>، والنظام <b>شبه دوري</b> ناتج عن <b>خمود مائع</b> ضعيف.</p>
                      <p><b>2. شبه الدور $T$ وصلابة النابض $K$ (1.00 ن):</b> المدة بين ذروتين موجبتين متتاليتين هي <b>$T = t_1 - t_0 = t_2 - t_1 = 0.40\\text{ s}$</b>.<br/>
                      لخمود ضعيف نأخذ $T_0 \\approx T = 0.40\\text{ s}$:<br/>
                      $$T_0 = 2\\pi\\sqrt{\\frac{m}{K}} \\implies K = \\frac{4\\pi^2\\,m}{T_0^2} \\approx \\frac{4 \\times 10 \\times 0.20}{0.40^2} = \\frac{8.00}{0.16} = \\mathbf{50.0\\text{ N}\\cdot\\text{m}^{-1}}$$</p>
                      <p><b>3. الغمر في زيت شديد اللزوجة (0.50 ن):</b> يشتد الخمود المائع فينتقل المتذبذب إلى <b>النظام اللادوري</b> (Apériodique) حيث يعود ببطء إلى موضع التوازن دون أي تذبذب.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): الرنين الميكانيكي لنواس مرن مرتبط بمحرك دوار (تحديد المثير والرنان، سرعة الرنين، وتأثير اللزوجة)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يُعلق جسم صلب $(S)$ كتلته $m = 0.25\\text{ kg}$ بنابض صلابته $K = 40.0\\text{ N}\\cdot\\text{m}^{-1}$ مكوناً متذبذباً رأسياً يُغذى دورياً بواسطة قرص محرك دوار بسرعة دورانية قابلة للضبط $N_{\\text{mot}}$ (بوحدة $\\text{tr}\\cdot\\text{min}^{-1}$). يُغمر الجزء السفلي من $(S)$ في أسطوانة هواء أولاً (خمود ضعيف)، ثم في سائل لزج ثانياً (خمود قوي). نأخذ $\\pi^2 \\approx 10$.<br/>
                      <b>1.</b> سمِّ كلاً من <b>المثير</b> و<b>الرنان</b>، وما تردد اهتزاز $(S)$ إذا دار المحرك عند $N_{\\text{mot}} = 90\\text{ tr}\\cdot\\text{min}^{-1}$؟ <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب الدور الخاص $T_0$ والتردد الخاص $N_0$ للنواس، ثم استنتج سرعة دوران المحرك $N_{\\text{res}}$ (بـ $\\text{tr}\\cdot\\text{min}^{-1}$) التي يحدث عندها الرنين الحاد في الهواء. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> صف التغير الذي يطرأ على منحنى الرنين $X_m(N_e)$ عند تعويض الهواء بالسائل اللزج. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المثير والرنان وتردد النظام القسري (0.75 ن):</b> <b>المثير</b> هو القرص المحرك الدوار، و<b>الرنان</b> هو النواس المرن (الجسم + النابض).<br/>
                      يتذبذب الجسم $(S)$ بتردد المثير نفسه: <b>$N_e = \\frac{N_{\\text{mot}}}{60} = \\frac{90}{60} = 1.50\\text{ Hz}$</b>.</p>
                      <p><b>2. التردد الخاص وسرعة الرنين (1.00 ن):</b><br/>
                      $$T_0 = 2\\pi\\sqrt{\\frac{m}{K}} \\approx 2\\sqrt{10\\times\\frac{0.25}{40.0}} = 2\\sqrt{\\frac{1}{16}} = \\mathbf{0.50\\text{ s}} \\implies N_0 = \\frac{1}{T_0} = \\mathbf{2.00\\text{ Hz}}$$
                      يحدث الرنين الميكانيكي عندما يساوي تردد المثير التردد الخاص تقريباً ($N_e \\approx N_0 = 2.00\\text{ Hz}$)، أي عند:<br/>
                      <b>$N_{\\text{res}} = 60 \\times N_0 = 60 \\times 2.00 = 120\\text{ tr}\\cdot\\text{min}^{-1}$</b>.</p>
                      <p><b>3. تأثير زيادة اللزوجة (0.50 ن):</b> يتحول الرنين من <b>رنين حاد</b> (ذروة عالية جداً قرب $2.00\\text{ Hz}$) إلى <b>رنين ضبابي</b> (وسع أقصى أقل بكثير، قمة منفرجة مفلطحة، وانزياح طفيف للقمة إلى قيمة أصغر من $2.00\\text{ Hz}$).</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">استنتاج نوع الخمود والمدة اللازمة قبل التوقف من قمم $x(t)$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    يُترك متذبذب مرن ذو دور $T = 0.50\\text{ s}$ يتذبذب على مستوى أفقي خشن، فتُسجل القمم الموجبة المتتالية لأفصوله على التوالي:<br/>
                    عند $t_0 = 0$: $X_0 = 8.0\\text{ cm}$؛ عند $t_1 = 0.50\\text{ s}$: $X_1 = 6.5\\text{ cm}$؛ عند $t_2 = 1.00\\text{ s}$: $X_2 = 5.0\\text{ cm}$.<br/>
                    حدّد نوع الخمود الملاحظ، ثم احسب كم دورةً كاملة ينجزها الجسم قبل أن يبلغ وسعه الموجب $X_k = 0.5\\text{ cm}$ واللحظة $t_k$ الموافقة!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• بما أن الفرق ثابت: $X_0 - X_1 = 8.0 - 6.5 = 1.5\\text{ cm}$ و $X_1 - X_2 = 6.5 - 5.0 = 1.5\\text{ cm}$، فالتناقص <b>خطي</b> ناتج عن <b>خمود صلب بالاحتكاك الجاف</b>.<br/>
                      • معادلة القمم الموجبة بعد $k$ دوراً هي $X_k = 8.0 - 1.5\\,k$. نبحث عن $k$ بحيث $X_k = 0.5\\text{ cm}$:<br/>
                      $$8.0 - 1.5\\,k = 0.5 \\implies 1.5\\,k = 7.5 \\implies \\mathbf{k = 5\\text{ cycles}}$$
                      • اللحظة الموافقة لهذا الوسع هي: <b>$t_5 = 5 \\times T = 5 \\times 0.50 = 2.50\\text{ s}$</b>!</p>
                    </div>
                  </details>
                </div>
              </div>

`);