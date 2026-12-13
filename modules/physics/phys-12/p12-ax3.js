window.EulerAcademy.registerAxis('phys-12', 'p12-ax3', `

              <div class="space-y-6">
                <!-- 1. Charged Particle in Uniform Magnetic Field B, Lorentz Force & Magnetic Deflection -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">1. حركة دقيقة مشحونة في مجال مغناطيسي منتظم $\\vec{B}$: قوة لورنتز، المسار الدائري ($R = \\frac{mv_0}{|q|B}$)، والانحراف المغناطيسي $D_m$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 60</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/30">
                      <b class="text-amber-400 text-sm block mb-1.5">🧲 أ) قوة لورنتز وإثبات الحركة المستوية الدائرية المنتظمة:</b>
                      • تخضع دقيقة كتلتها $m$ وشحنتها $q$، تدخل مجالاً مغناطيسياً منتظماً $\\vec{B}$ بسرعة $\\vec{v}_0$ عمودية على $\\vec{B}$ (مع إهمال وزنها $P \\ll F_m$)، إلى <b>قوة لورنتز المغناطيسية</b>:<br/>
                      $$\\vec{F} = q\\,(\\vec{v} \\wedge \\vec{B}) \\qquad ; \\qquad F = |q|\\,v\\,B\\,\\sin(\\vec{v}, \\vec{B})$$
                      (يتحدد منحاها بقاعدة <b>اليد اليمنى</b> للثلاثي المباشر $(q\\vec{v}, \\vec{B}, \\vec{F})$ مع الانتباه لقلب منحى $q\\vec{v}$ إذا كان $q \\lt 0$!).<br/>
                      • <b>بتطبيق القانون الثاني لنيوتن ($\\vec{F} = m\\vec{a}_G$) في أساس فريني $(\\vec{u}, \\vec{n})$:</b><br/>
                      1) <b>حركة مستوية:</b> $\\vec{B} \\perp \\vec{v}_0$ ولا مركبة للقوة وفق محور $\\vec{B} \\implies$ تبقى الحركة في المستوى العمودي على $\\vec{B}$.<br/>
                      2) <b>حركة منتظمة:</b> $\\vec{F} \\perp \\vec{v} \\implies F_T = 0 \\implies a_T = \\frac{dv}{dt} = 0 \\implies \\mathbf{v = v_0 = \\text{Cte}}$.<br/>
                      3) <b>حركة دائرية:</b> $a_N = \\frac{v_0^2}{\\rho} = \\frac{|q|\\,v_0\\,B}{m} \\implies \\rho = \\mathbf{R = \\frac{m\\,v_0}{|q|\\,B} = \\text{Cte}}$، ودورها المداري <b>$T = \\frac{2\\pi R}{v_0} = \\frac{2\\pi\\,m}{|q|\\,B}$</b> (مستقل عن $v_0$!).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">📺 ب) الانحراف المغناطيسي (Déflexion magnétique $D_m$):</b>
                      • عند اجتياز دقيقة مشحونة حيزاً ضيقاً عرضه $\\ell$ يسود فيه مجال مغناطيسي منتظم $\\vec{B}$ ($\\ell \\ll R$)، تخرج عند النقطة $S$ بزاوية انحراف صغيرة $\\alpha$ وتواصل حركتها <b>مستقيمية منتظمة</b> (عدم وجود قوى، $\\vec{B}=\\vec{0}$) نحو شاشة عمودية تبعد بمسافة $L$ عن مركز منطقة المجال (أو منتصف الحيز $\\ell$ حيث $L \\gg \\ell$).<br/>
                      • في تقريب <b>الزوايا الصغيرة</b> ($\\alpha$ بالراديان):<br/>
                      من الدائرة: $\\sin\\alpha = \\frac{\\ell}{R} \\approx \\alpha$؛ ومن مثلث الشاشة: $\\tan\\alpha = \\frac{D_m}{L} \\approx \\alpha$.<br/>
                      • بتساوي التعبيرين نحصل على <b>الانحراف المغناطيسي $D_m = O'I$</b>:<br/>
                      $$D_m \\approx \\frac{\\ell \\cdot L}{R} = \\frac{|q|\\,B\\,\\ell\\,L}{m\\,v_0}$$
                      (يتناسب $D_m$ طرداً مع $B$ وعكساً مع الكتلة $m$ والسرعة $v_0$).
                    </div>
                  </div>

                  <!-- SVG Diagram: Uniform B Circular Orbit & Exit Magnetic Deflection D_m -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardLorentzCircularAndDeflection">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 التأويل الهندسي: المسار الدائري في مجال $\\vec{B}$ والانحراف المغناطيسي $D_m = O'I$ نحو الشاشة</span>
                      <span class="text-[11px] text-amber-400" dir="ltr">$R = m \\cdot v_{0}/(|q| \\cdot B) \\;\\mid\\; T = 2 \\cdot \\pi \\cdot m/(|q| \\cdot B) \\;\\mid\\; Dm \\text{approx} (ell \\cdot L)/R$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP12Ax3V" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP12Ax3F" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Deflection inside region ell & tangent flight to screen (x: 12..368) -->
                        <rect x="12" y="12" width="356" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="40.5" y="18.4" width="299.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="\\text{Champ} B (\\text{zone} ell) \\&amp; \\text{Deflexion Magnetique} Dm"></div></foreignObject>

                        <!-- Optical reference horizontal axis -->
                        <line x1="28" y1="168" x2="340" y2="168" stroke="#475569" stroke-width="1.1" stroke-dasharray="4,3"/>
                        <!-- B-field zone box width ell (x: 78..162) -->
                        <rect x="78" y="64" width="84" height="140" rx="4" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <foreignObject x="80" y="68.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="B (ell)"></div></foreignObject>
                        <text x="98" y="102" fill="#f59e0b" font-size="9" font-family="monospace">(.)</text>
                        <text x="136" y="102" fill="#f59e0b" font-size="9" font-family="monospace">(.)</text>
                        <text x="136" y="138" fill="#f59e0b" font-size="9" font-family="monospace">(.)</text>

                        <!-- Entry v0 arrow into zone at O(78, 168) -->
                        <line x1="36" y1="168" x2="74" y2="168" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrP12Ax3V)"/>
                        <text x="48" y="159" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">v0</text>
                        <circle cx="78" cy="168" r="3" fill="#22d3ee"/>
                        <foreignObject x="22" y="171.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:7.87px;" data-svg-math="O"></div></foreignObject>

                        <!-- Lorentz force upward at entry + upward arc to S(162, 148) -->
                        <line x1="78" y1="168" x2="78" y2="128" stroke="#fb7185" stroke-width="1.8" marker-end="url(#arrP12Ax3F)"/>
                        <foreignObject x="22" y="124.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:7.87px;font-weight:700;" data-svg-math="F"></div></foreignObject>
                        <path d="M 78 168 Q 124 168 162 148" fill="none" stroke="#34d399" stroke-width="2.4"/>
                        <circle cx="162" cy="148" r="3" fill="#34d399"/>
                        <foreignObject x="166" y="149.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:7.87px;font-weight:700;" data-svg-math="S"></div></foreignObject>

                        <!-- Tangent continuation line from center of deflection (120, 168) -> S(162, 148) -> Screen I(340, 62) -->
                        <line x1="120" y1="168" x2="162" y2="148" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
                        <line x1="162" y1="148" x2="340" y2="62" stroke="#34d399" stroke-width="2.1"/>

                        <!-- Screen E vertical line at x=340 -->
                        <line x1="340" y1="44" x2="340" y2="204" stroke="#e2e8f0" stroke-width="2"/>
                        <circle cx="340" cy="62" r="3.4" fill="#fbbf24" stroke="#ffffff" stroke-width="1"/>
                        <circle cx="340" cy="168" r="3" fill="#94a3b8"/>
                        <foreignObject x="348" y="54.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="I"></div></foreignObject>
                        <foreignObject x="348" y="161.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:7.87px;" data-svg-math="O'"></div></foreignObject>

                        <!-- Dm bracket left of screen line cleanly & L distance at bottom -->
                        <line x1="322" y1="62" x2="322" y2="168" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="3,2"/>
                        <foreignObject x="257" y="105.1" width="59.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="Dm=O'I"></div></foreignObject>
                        <line x1="120" y1="214" x2="340" y2="214" stroke="#67e8f9" stroke-width="1.2"/>
                        <text x="230" y="227" fill="#67e8f9" font-size="7.8" font-weight="bold" font-family="monospace" text-anchor="middle">L (du milieu de B a l'ecran)</text>
                        <foreignObject x="176" y="151.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a7f3d0;font-size:7.49px;font-weight:700;" data-svg-math="\\alpha"></div></foreignObject>

                        <!-- Right Panel: Core Formulas Summary Card (x: 380..668) -->
                        <rect x="380" y="12" width="288" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="524" y="30" fill="#67e8f9" font-size="9.2" font-weight="bold" font-family="monospace" text-anchor="middle">Lois de Lorentz &amp; Deflexion</text>

                        <rect x="394" y="42" width="260" height="38" rx="7" fill="#0f172a" stroke="#f59e0b" stroke-width="0.9"/>
                        <foreignObject x="400" y="46.8" width="248.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="1. \\text{Force magnetique} (\\text{toujours perp} a v):"></div></foreignObject>
                        <foreignObject x="408.5" y="61.5" width="231.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.1px;" data-svg-math="F = q (v ^ B) \\implies v = v_{0} = Cte (a_T = 0)"></div></foreignObject>

                        <rect x="394" y="88" width="260" height="38" rx="7" fill="#0f172a" stroke="#22d3ee" stroke-width="0.9"/>
                        <text x="524" y="103" fill="#67e8f9" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">2. Rayon &amp; Periode cyclotron:</text>
                        <foreignObject x="401" y="107.5" width="246.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.1px;" data-svg-math="R = m \\cdot v_{0} / (|q| \\cdot B) \\;\\mid\\; T = 2 \\cdot \\pi \\cdot m / (|q| \\cdot B)"></div></foreignObject>

                        <rect x="394" y="134" width="260" height="40" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="0.9"/>
                        <foreignObject x="443.5" y="138.8" width="161.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:7.68px;font-weight:700;" data-svg-math="3. \\text{Deflexion} (ell \\ll R):"></div></foreignObject>
                        <foreignObject x="406" y="153.5" width="236.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:7.1px;" data-svg-math="Dm = (ell \\cdot L) / R = |q| \\cdot B \\cdot ell \\cdot L / (m \\cdot v_{0})"></div></foreignObject>

                        <rect x="394" y="182" width="260" height="38" rx="7" fill="rgba(244,63,94,0.10)" stroke="#fb7185" stroke-width="0.9"/>
                        <text x="524" y="197" fill="#fda4af" font-size="8" font-weight="bold" font-family="monospace" text-anchor="middle">4. Attention au signe de q:</text>
                        <foreignObject x="412" y="201.5" width="224.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.01px;" data-svg-math="\\text{Si} q \\lt 0 (\\text{electron}), q \\cdot v est \\text{OPPOSE} a v"></div></foreignObject>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: نسيان إشارة $q$ عند تحديد منحى $\\vec{F} = q(\\vec{v} \\wedge \\vec{B})$</b>
                      عندما تكون الدقيقة سالبة الشحنة مثل الإلكترون ($q = -e \\lt 0$) أو أيون سالب ($\\text{Cl}^-$)، فإن متجهة $(q\\vec{v})$ <b>تعاكس $\\vec{v}$</b>! عدم عكسها عند تطبيق قاعدة اليد اليمنى يقلب اتجاه المسار خطأً من الأعلى إلى الأسفل!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: توهم تغير منظم السرعة $v$ داخل المجال المغناطيسي</b>
                      قوة لورنتز متعامدة دوماً مع $\\vec{v}$ ($\\vec{F} \\cdot \\vec{v} = 0$)؛ وبالتالي <b>شغلها منعدم دوماً</b> ($\\Delta E_c = 0$). فالمجال $\\vec{B}$ يحرف مسار الدقيقة فقط ولا يزيد سرعتها ولا ينقصها أبداً ($v = v_0 = \\text{Cte}$)!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: إهمال تحويل الوحدات المجهرية ($\\text{mT}, \\text{cm}, u$) أو القيمة المطلقة $|q|$</b>
                      احرص على كتابة <b>القيمة المطلقة $|q|$</b> داخل تعبيري $R = \\frac{m v_0}{|q| B}$ و $D_m$ حتى لا تحصل على شعاع أو انحراف سالب مع الإلكترون! وحوّل $\\text{mT} \\to 10^{-3}\\text{ T}$ و $\\text{cm} \\to 10^{-2}\\text{ m}$ و $1\\text{ u} \\approx 1.66 \\times 10^{-27}\\text{ kg}$.
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: الخلط بين الشعاع $R$ والقطر $2R$ أو بين تعريف $L$ و $L'$ في $D_m$</b>
                      في مطياف الكتلة الذي يدور فيه الأيون نصف دائرة، موضع التصادم على الكاشف يساوي <b>القطر $d = 2R$</b> وليس $R$! وفي الانحراف المغناطيسي $D_m \\approx \\frac{\\ell\\,L}{R}$، تأكد أن $L$ مقيسة من منتصف حيز $\\vec{B}$ إلى الشاشة!
                    </div>
                  </div>
                </div>

                <!-- 3. Two Rigorous Worked Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6 space-y-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="px-3 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">3. تطبيقان نموذجيان محلولان بسلم التنقيط الرسمي</span>
                    <span class="text-xs text-slate-400 font-mono">تحرير كامل — صفر ضياع للنقط</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (وطني نموذجي): حركة إلكترون في مجال مغناطيسي منتظم $\\vec{B}$ — قاعدة المنحى، الشعاع $R$، والدور $T$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      يدخل إلكترون ($q = -e = -1.60 \\times 10^{-19}\\text{ C}$، $m_e = 9.11 \\times 10^{-31}\\text{ kg}$) عند النقطة $O$ بسرعة أفقية موجهة نحو اليمين منظمها $v_0 = 2.00 \\times 10^7\\text{ m}\\cdot\\text{s}^{-1}$ داخل حيز يسوده مجال مغناطيسي منتظم $\\vec{B}$ متجهته عمودية على مستوى الشكل ومتجهة <b>نحو الأمام</b> ($\\odot$)، شدته $B = 2.00\\text{ mT}$. نهمل وزن الإلكترون أمام قوة لورنتز.<br/>
                      <b>1.</b> حدّد مميزات قوة لورنتز $\\vec{F}$ عند اللحظة البدئية $O$، واستنتج هل ينحرف الإلكترون نحو الأعلى أم نحو الأسفل. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> بتطبيق القانون الثاني لنيوتن في أساس فريني، أثبت أن حركة الإلكترون مستوية دائرية منتظمة ثم أثبت تعبير شعاع المسار $R$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> احسب الشعاع $R$ بالسنتيمتر ($\\text{cm}$) والدور المداري $T$ بالنانوثانية ($\\text{ns}$). <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-amber-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-amber-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. مميزات $\\vec{F}$ ومنحى الانحراف (0.75 ن):</b> الأصل: النقطة $O$. الاتجاه: عمودي على كل من $\\vec{v}_0$ و $\\vec{B}$ (أي شاقولي في مستوى الورقة). الشدة: $F = e\\,v_0\\,B = 1.60\\times 10^{-19}\\times 2.00\\times 10^7\\times 2.00\\times 10^{-3} = 6.40 \\times 10^{-15}\\text{ N}$.<br/>
                      المنحى: بما أن $q = -e \\lt 0$ فـ $q\\vec{v}_0$ موجه نحو اليسار و $\\vec{B}$ نحو الأمام ($\\odot$)، وبتطبيق قاعدة اليد اليمنى تكون $\\vec{F}$ موجهة <b>نحو الأعلى</b>!</p>
                      <p><b>2. إثبات الحركة الدائرية المنتظمة (1.00 ن):</b> $m_e \\vec{a}_G = q(\\vec{v} \\wedge \\vec{B})$. بالإسقاط في أساس فريني $(\\vec{u}, \\vec{n})$:<br/>
                      • $\\vec{B} \\perp \\vec{v}_0 \\implies$ لا تسارع عمودي على مستوى الحركة، فالحركة <b>مستوية</b>.<br/>
                      • $\\vec{F} \\perp \\vec{v} \\implies a_T = \\frac{dv}{dt} = 0 \\implies v = v_0 = \\text{Cte}$ (حركة <b>منتظمة</b>).<br/>
                      • $a_N = \\frac{v_0^2}{\\rho} = \\frac{|q|\\,v_0\\,B}{m_e} \\implies \\rho = \\mathbf{R = \\frac{m_e\\,v_0}{e\\,B} = \\text{Cte}}$ (حركة <b>دائرية</b> شعاعها $R$).</p>
                      <p><b>3. الحساب العددي (0.50 ن):</b><br/>
                      • <b>$R = \\frac{9.11 \\times 10^{-31} \\times 2.00 \\times 10^7}{1.60 \\times 10^{-19} \\times 2.00 \\times 10^{-3}} \\approx 5.69 \\times 10^{-2}\\text{ m} = 5.69\\text{ cm}$</b>.<br/>
                      • <b>$T = \\frac{2\\pi R}{v_0} = \\frac{2\\pi\\,m_e}{e\\,B} \\approx 1.79 \\times 10^{-8}\\text{ s} = 17.9\\text{ ns}$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 2 (د. الرياح): الانحراف المغناطيسي $D_m$ لبروتون ومقارنة انحرافه مع الدوتريوم</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      تدخل حزمة بروتونات ($q = +e = 1.60 \\times 10^{-19}\\text{ C}$، $m_p = 1.67 \\times 10^{-27}\\text{ kg}$) بسرعة $v_0 = 4.00 \\times 10^5\\text{ m}\\cdot\\text{s}^{-1}$ عمودياً داخل مجال مغناطيسي منتظم شدته $B = 20.0\\text{ mT}$ يسود في منطقة عرضها $\\ell = 2.0\\text{ cm}$، ثم تستقبلها شاشة على مسافة $L = 40.0\\text{ cm}$ من منتصف منطقة المجال.<br/>
                      <b>1.</b> احسب شعاع المسار الدائري $R$ داخل المجال وتحقق من صلاحية تقريب الزوايا الصغيرة ($\\ell \\ll R$). <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> استنتج قيمة الانحراف المغناطيسي $D_m$ على الشاشة بالسنتيمتر. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> إذا استبدلنا البروتون بنظير الدوتريوم $^2\\text{H}^+$ ($q = +e$، $m_D = 2\\,m_p$) بنفس السرعة $v_0$، ما قيمة الانحراف الجديد $D'_m$؟ <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-amber-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-amber-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب الشعاع والتحقق (1.00 ن):</b> $B = 2.00 \\times 10^{-2}\\text{ T}$:<br/>
                      <b>$R = \\frac{m_p\\,v_0}{e\\,B} = \\frac{1.67\\times 10^{-27} \\times 4.00\\times 10^5}{1.60\\times 10^{-19} \\times 2.00\\times 10^{-2}} \\approx 0.209\\text{ m} = 20.9\\text{ cm}$</b>.<br/>
                      بما أن $\\ell = 2.0\\text{ cm} \\ll R = 20.9\\text{ cm}$ ($\\alpha \\approx \\frac{\\ell}{R} \\approx 0.096\\text{ rad} \\lt 0.17\\text{ rad}$)، فإن تقريب الزوايا الصغيرة محقق تماماً.</p>
                      <p><b>2. الانحراف المغناطيسي $D_m$ (0.75 ن):</b> $\\ell = 0.020\\text{ m}$ و $L = 0.40\\text{ m}$:<br/>
                      $$D_m \\approx \\frac{\\ell \\cdot L}{R} = \\frac{0.020 \\times 0.40}{0.20875} \\approx \\mathbf{3.83 \\times 10^{-2}\\text{ m} = 3.83\\text{ cm}}$$</p>
                      <p><b>3. مقارنة مع الدوتريوم (0.50 ن):</b> بما أن $D_m = \\frac{|q| B \\ell L}{m\\,v_0}$ يتناسب عكساً مع $m$، وبما أن $m_D = 2\\,m_p$ فإن <b>$D'_m = \\frac{D_m}{2} \\approx 1.92\\text{ cm}$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">مطياف الكتلة — تعيين عدد النوكليونات $A$ انطلاقاً من نقطتي اصطدام بنصف دائرة!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    في جهاز لفرز النظائر، يدخل أيونا الكلور $^{35}\\text{Cl}^-$ و $^{A}\\text{Cl}^-$ (لهما نفس الشحنة $q = -e$) بنفس السرعة $v_0$ عمودياً داخل مجال مغناطيسي منتظم $\\vec{B}$. يرسم كل أيون <b>نصف دائرة</b> ليصطدم بكاشف موضوع في مستوى فتحة الدخول على مسافتين $d_1 = 28.0\\text{ cm}$ و $d_2 = 29.6\\text{ cm}$ من الفتحة (علماً أن كتلة الأيون متناسبة مع عدد نوكليوناته: $m \\approx A\\,u$).<br/>
                    أوجد قيمة عدد الكتلة $A$ للنظير الثاني (مبيناً الفرق بين المسافة $d$ والشعاع $R$)!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• بما أن الأيون يرسم نصف دائرة عند عودته لخط الدخول، فإن المسافة المقيسة هي <b>القطر $d = 2R = \\frac{2\\,m\\,v_0}{|q|\\,B}$</b> (وليس $R$ وحده؛ ومع ذلك تُختزل $2$ في النسبة!).<br/>
                      • عند نفس $v_0$ و $B$ و $|q|$، يكون $d \\propto m \\propto A$، إذن:<br/>
                      $$\\frac{d_2}{d_1} = \\frac{A}{35} \\implies A = 35 \\times \\frac{29.6}{28.0} = \\frac{5}{4} \\times 29.6 = \\mathbf{37}$$
                      إذن النظير الثاني هو الكلور 37 ($^{37}\\text{Cl}^-$)!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
