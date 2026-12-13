window.EulerAcademy.registerAxis('phys-11', 'p11-ax1', `

              <div class="space-y-6">
                <!-- 1. Forces in Fluid, Differential Equation, Characteristics & Euler Method -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-amber-500/15 text-amber-300 text-xs font-bold">1. السقوط الرأسي باحتكاك في مائع: المعادلة التفاضلية، المقادير المميزة $(a_0, v_\\ell, \\tau)$، وطريقة أولير</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 54، 55 و 56</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-amber-500/30">
                      <b class="text-amber-400 text-sm block mb-1.5">🌊 أ) جرد القوى والمعادلة التفاضلية للحركة ($Oz$ نحو الأسفل):</b>
                      يخضع جسم صلب متجانس (كتلته $m = \\rho_s V$ وحجمه $V$) أثناء سقوطه الرأسي في مائع (كتلته الحجمية $\\rho_f$) إلى <b>3 قوى</b>:<br/>
                      1) <b>الوزن:</b> $\\vec{P} = m\\vec{g} = +m g\\,\\vec{k}$.<br/>
                      2) <b>دافعة أرخميدس:</b> $\\vec{F}_A = -\\rho_f V\\vec{g} = -\\rho_f V g\\,\\vec{k}$ (نحو الأعلى دائماً).<br/>
                      3) <b>قوة الاحتكاك المائع:</b> $\\vec{f} = -k v^n\\,\\vec{k}$ (مع $n=1$ للسرعات الصغيرة أو $n=2$ للسرعات الكبيرة).<br/>
                      • بتطبيق القانون الثاني لنيوتن في مرجع أرضي غاليلي والإسقاط على $(Oz)$ النازل:<br/>
                      $$m\\frac{dv_G}{dt} = m g - \\rho_f V g - k v_G^n \\implies \\mathbf{\\frac{dv_G}{dt} + B\\,v_G^n = A}$$
                      حيث $A = g\\left(1 - \\frac{\\rho_f V}{m}\\right) = g\\left(1 - \\frac{\\rho_f}{\\rho_s}\\right)$ و $B = \\frac{k}{m}$.<br/>
                      • <b>تحليل أبعاد $k$:</b> بما أن $[f] = \\mathrm{M}\\mathrm{L}\\mathrm{T}^{-2}$:<br/>
                      — إذا $n=1$: $[k] = \\mathrm{M}\\mathrm{T}^{-1}$ ($\\text{kg}\\cdot\\text{s}^{-1}$). — إذا $n=2$: $[k] = \\mathrm{M}\\mathrm{L}^{-1}$ ($\\text{kg}\\cdot\\text{m}^{-1}$).
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📈 ب) استغلال منحنى $v_G(t)$ وطريقة أولير (Méthode d'Euler):</b>
                      • يبرز المنحنى $v_G(t)$ طورين: <b>النظام البدئي (الانتقالي)</b> تتزايد فيه السرعة، ثم <b>النظام الدائم</b> حيث تثبت عند $v_\\ell$ ($\\frac{dv_G}{dt} = 0$).<br/>
                      • <b>استخراج المقادير المميزة الثلاثة:</b><br/>
                      1) <b>التسارع البدئي $a_0$:</b> عند $t=0$ ($v=0$), $a_0 = \\left(\\frac{dv_G}{dt}\\right)_0 = A = g\\left(1 - \\frac{\\rho_f}{\\rho_s}\\right)$ (ميل المماس عند $t=0$).<br/>
                      2) <b>السرعة الحدية $v_\\ell$:</b> $A - B v_\\ell^n = 0 \\implies \\mathbf{v_\\ell = \\left(\\frac{A}{B}\\right)^{1/n}}$.<br/>
                      3) <b>الزمن المميز $\\tau$:</b> $\\tau = \\frac{v_\\ell}{a_0}$ (يتحدد مبيانياً بتقاطع المماس عند $t=0$ مع المقارب الأفقي $v = v_\\ell$). في الحالة الخطية ($n=1$) فقط: $v(t) = v_\\ell(1 - e^{-t/\\tau})$ و $\\tau = \\frac{m}{k}$.<br/>
                      • <b>طريقة أولير التكرارية</b> (بخطوة حساب $\\Delta t$ صغيرة):<br/>
                      $$a_i = A - B\\,v_i^n \\qquad ; \\qquad v_{i+1} = v_i + a_i\\,\\Delta t$$
                    </div>
                  </div>

                  <!-- SVG Diagram: Vertical Forces Balance + v(t) Transitory vs Permanent Regime & Euler Step -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardFluidFallForcesAndVtEuler">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🔬 جرد القوى في مائع ومنحنى السرعة $v_G(t)$: التسارع البدئي $a_0$، الزمن المميز $\\tau$، وطريقة أولير</span>
                      <span class="text-[11px] text-amber-400" dir="ltr">$dv/dt = A - B v^n \\;\\mid\\; \\tau = v_{\\lim} / a0 \\;\\mid\\; v_(i+1) = v_i + a_i \\cdot dt$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrP11Ax1C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                          <marker id="arrP11Ax1G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                          <marker id="arrP11Ax1R" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fb7185"/>
                          </marker>
                          <marker id="arrP11Ax1S" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Forces in Fluid Column (x: 12..250) -->
                        <rect x="12" y="12" width="238" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="35" y="17.8" width="192.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Bilan} des \\text{forces} (Oz bas)"></div></foreignObject>

                        <!-- Viscous Fluid Beaker -->
                        <rect x="64" y="44" width="128" height="162" rx="6" fill="rgba(34,211,238,0.08)" stroke="#38bdf8" stroke-width="1.2"/>
                        <line x1="64" y1="58" x2="192" y2="58" stroke="#38bdf8" stroke-width="1" stroke-dasharray="3,2"/>

                        <!-- Downward Axis Oz on left -->
                        <line x1="36" y1="52" x2="36" y2="196" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrP11Ax1S)"/>
                        <foreignObject x="2" y="35.1" width="68.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="O"></div></foreignObject>
                        <foreignObject x="2" y="198.4" width="68.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="z"></div></foreignObject>

                        <!-- Sphere G at (128, 124) -->
                        <circle cx="128" cy="124" r="14" fill="rgba(245,158,11,0.30)" stroke="#fbbf24" stroke-width="1.8"/>
                        <circle cx="128" cy="124" r="2.2" fill="#ffffff"/>

                        <!-- Force P downward -->
                        <line x1="128" y1="124" x2="128" y2="194" stroke="#22d3ee" stroke-width="2.4" marker-end="url(#arrP11Ax1C)"/>
                        <foreignObject x="140" y="173.1" width="61.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="P = mg"></div></foreignObject>

                        <!-- Force FA upward (left offset) -->
                        <line x1="122" y1="124" x2="122" y2="82" stroke="#34d399" stroke-width="2.1" marker-end="url(#arrP11Ax1G)"/>
                        <text x="72" y="88" fill="#6ee7b7" font-size="8.2" font-weight="bold" font-family="monospace">FA</text>

                        <!-- Force f upward (right offset) -->
                        <line x1="134" y1="124" x2="134" y2="70" stroke="#fb7185" stroke-width="2.1" marker-end="url(#arrP11Ax1R)"/>
                        <foreignObject x="145" y="64.1" width="65.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:7.87px;font-weight:700;" data-svg-math="f=-kv^n"></div></foreignObject>

                        <foreignObject x="33" y="212.5" width="196.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.1px;" data-svg-math="\\text{Regime permanent} : P = FA + f_{lim}"></div></foreignObject>

                        <!-- Right Panel: v(t) Curve, Tangent tau & Euler Method (x: 264..668) -->
                        <rect x="264" y="12" width="404" height="221" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="315.5" y="17.8" width="301.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Courbe} vG(t), \\text{temps} \\tau \\text{et methode} d'Euler"></div></foreignObject>

                        <!-- Axes -->
                        <line x1="296" y1="186" x2="648" y2="186" stroke="#475569" stroke-width="1.4" marker-end="url(#arrP11Ax1S)"/>
                        <line x1="304" y1="196" x2="304" y2="48" stroke="#475569" stroke-width="1.4" marker-end="url(#arrP11Ax1S)"/>
                        <foreignObject x="598" y="188.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;" data-svg-math="t"></div></foreignObject>
                        <text x="297" y="54" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">vG</text>

                        <!-- Regime background shading -->
                        <rect x="304" y="68" width="190" height="118" fill="rgba(245,158,11,0.06)"/>
                        <rect x="494" y="68" width="146" height="118" fill="rgba(16,185,129,0.06)"/>
                        <text x="399" y="199" fill="#fde68a" font-size="7.4" font-weight="bold" font-family="monospace" text-anchor="middle">Regime transitoire</text>
                        <text x="567" y="199" fill="#6ee7b7" font-size="7.4" font-weight="bold" font-family="monospace" text-anchor="middle">Regime permanent</text>

                        <!-- Asymptote v_lim (y=68) -->
                        <line x1="304" y1="68" x2="640" y2="68" stroke="#10b981" stroke-width="1.3" stroke-dasharray="5,3"/>
                        <foreignObject x="244" y="60.1" width="54.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:7.87px;font-weight:700;" data-svg-math="v_{\\lim}"></div></foreignObject>

                        <!-- Initial Tangent from (304, 186) intersecting v_lim=68 at tau=364 -->
                        <line x1="304" y1="186" x2="364" y2="68" stroke="#fbbf24" stroke-width="1.7" stroke-dasharray="4,2"/>
                        <line x1="364" y1="68" x2="364" y2="186" stroke="#fbbf24" stroke-width="1" stroke-dasharray="3,3"/>
                        <foreignObject x="324" y="167.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="\\tau"></div></foreignObject>
                        <foreignObject x="342" y="92.5" width="77.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.2px;" data-svg-math="\\text{pente} = a0"></div></foreignObject>

                        <!-- Speed Curve v(t) -->
                        <path d="M 304 186 C 334 128, 378 82, 464 70.5 C 510 68.5, 570 68, 638 68" fill="none" stroke="#22d3ee" stroke-width="2.6"/>

                        <!-- Euler step triangle on curve -->
                        <circle cx="384" cy="100" r="3" fill="#fb7185"/>
                        <circle cx="424" cy="83" r="3" fill="#fb7185"/>
                        <line x1="384" y1="100" x2="424" y2="100" stroke="#fb7185" stroke-width="1.2" stroke-dasharray="2,2"/>
                        <line x1="424" y1="100" x2="424" y2="83" stroke="#fb7185" stroke-width="1.2" stroke-dasharray="2,2"/>
                        <foreignObject x="368" y="104.5" width="94.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:6.91px;font-weight:700;" data-svg-math="\\text{Euler}: +ai \\cdot dt"></div></foreignObject>

                        <foreignObject x="288" y="210.5" width="356.0" height="14" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.2px;" data-svg-math="v(\\tau ) = 0.63 \\cdot v_{\\lim} (\\text{seulement si} n=1) \\;\\mid\\; \\tau = v_{\\lim}/a0 \\text{toujours}"></div></foreignObject>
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
                      <b class="text-rose-400 block mb-1">🚫 الفخ 1: إهمال دافعة أرخميدس دون إذن النص!</b>
                      إذا أُعطيت الكتلة الحجمية للمائع $\\rho_f$ وحجم الجسم $V$ (أو كانت $a_0 \\lt g$)، <b>يُمنع إهمال $\\vec{F}_A$</b>! وتذكر أن دافعة أرخميدس هي $\\rho_f V g$ وليس $\\rho_s V g$!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 2: الخلط بين وحدة $k$ في حالتي $n=1$ و $n=2$</b>
                      قوة الاحتكاك وحدتها $\\text{N}$؛ لكن في النموذج الخطي $f = k v$ تكون وحدة $k$ هي $\\text{kg}\\cdot\\text{s}^{-1}$، بينما في النموذج التربيعي $f = k v^2$ تكون وحدة $k$ هي $\\text{kg}\\cdot\\text{m}^{-1}$ (أو استنتج $[B]$ مباشرة من $\\frac{dv}{dt} + Bv^n = A$).
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 3: تعميم $v(\\tau) = 0.63\\,v_\\ell$ و $\\tau = \\frac{m}{k}$ على حالة $n=2$</b>
                      العلاقة المبيانية $\\tau = \\frac{v_\\ell}{a_0}$ صالحة دائماً لتقاطع مماس الصفر مع المقارب؛ لكن <b>$\\tau = \\frac{m}{k}$ و $v(\\tau) = 0.63\\,v_\\ell$ تخصان الاحتكاك الخطي ($n=1$) فقط</b>!
                    </div>
                    <div class="bg-slate-950 p-3.5 rounded-xl border border-rose-500/30">
                      <b class="text-rose-400 block mb-1">🚫 الفخ 4: خطأ الترتيب في علاقتي أولير التكراريتين</b>
                      عند الخطوة $i$ نحسب أولاً <b>$a_i = A - B v_i^n$</b> باستعمال $v_i$، ثم نحسب <b>$v_{i+1} = v_i + a_i\\Delta t$</b> (ولا ننسى تحويل $\\Delta t$ إلى الثواني وكتابة الوحدات)!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (وطني نموذجي): السقوط في سائل باحتكاك خطي ($n=1$) ودافعة أرخميدس وطريقة أولير</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.25 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نحرر كرية متجانسة كتلتها $m = 40\\text{ g}$ وحجمها $V = 2.0\\times 10^{-5}\\text{ m}^3$ عند $t=0$ بدون سرعة بدئية داخل مائع كتلته الحجمية $\\rho_f = 900\\text{ kg}\\cdot\\text{m}^{-3}$. تخضع الكرية لوزنها ودافعة أرخميدس وقوة احتكاك $\\vec{f} = -k v\\,\\vec{k}$ (نعطي $g = 10\\text{ m}\\cdot\\text{s}^{-2}$). يبيّن التسجيل أن السرعة الحدية تبلغ $v_\\ell = 2.20\\text{ m}\\cdot\\text{s}^{-1}$.<br/>
                      <b>1.</b> بتطبيق القانون الثاني لنيوتن على $(Oz)$ النازل، أثبت المعادلة التفاضلية $\\frac{dv}{dt} = A - B v$ محدّداً تعبيري $A$ و $B$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> احسب $a_0$ والزمن المميز $\\tau$ واستنتج قيمة معامل الاحتكاك $k$ ووحدته بالتحليل البعدي. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> طبّق طريقة أولير بخطوة $\\Delta t = 0.05\\text{ s}$ لحساب $v_1$ (عند $t_1=0.05\\text{ s}$) ثم $a_1$ و $v_2$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المعادلة التفاضلية (0.75 ن):</b><br/>
                      بإسقاط $\\vec{P} + \\vec{F}_A + \\vec{f} = m\\vec{a}_G$ على المحور $(Oz)$ الموجه نحو الأسفل:<br/>
                      $m g - \\rho_f V g - k v = m\\frac{dv}{dt} \\iff$ <b>$\\frac{dv}{dt} = A - B v$</b> حيث $A = g\\left(1 - \\frac{\\rho_f V}{m}\\right)$ و $B = \\frac{k}{m}$.</p>
                      <p><b>2. حساب $a_0$ و $\\tau$ و $k$ (0.75 ن):</b><br/>
                      • عند $t=0$ ($v=0$): $a_0 = A = 10\\left(1 - \\frac{900 \\times 2.0\\times 10^{-5}}{0.040}\\right) = 10(1 - 0.45) = \\mathbf{5.50\\text{ m}\\cdot\\text{s}^{-2}}$.<br/>
                      • $\\tau = \\frac{v_\\ell}{a_0} = \\frac{2.20}{5.50} = \\mathbf{0.40\\text{ s}}$.<br/>
                      • في الحالة الخطية $B = \\frac{k}{m} = \\frac{1}{\\tau} \\implies k = \\frac{m}{\\tau} = \\frac{0.040}{0.40} = \\mathbf{0.100\\text{ kg}\\cdot\\text{s}^{-1}}$ (بالتحليل البعدي $[k] = \\frac{[f]}{[v]} = \\mathrm{M}\\mathrm{T}^{-1}$).</p>
                      <p><b>3. حساب أولير ($\\Delta t = 0.05\\text{ s}$) (0.75 ن):</b><br/>
                      • عند $t_0 = 0$: $v_0 = 0$, $a_0 = 5.50\\text{ m/s}^2 \\implies v_1 = 0 + 5.50\\times 0.05 = \\mathbf{0.275\\text{ m}\\cdot\\text{s}^{-1}}$.<br/>
                      • $B = \\frac{1}{\\tau} = 2.50\\text{ s}^{-1} \\implies a_1 = 5.50 - 2.50\\times 0.275 = \\mathbf{4.8125\\text{ m}\\cdot\\text{s}^{-2}}$.<br/>
                      • ومنه $v_2 = 0.275 + 4.8125\\times 0.05 \\approx \\mathbf{0.516\\text{ m}\\cdot\\text{s}^{-1}}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-cyan-400">تطبيق 2 (د. الرياح): النموذج التربيعي للاحتكاك ($n=2$) في الهواء وتحديد وحدة $k$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      تسقط كرة كتلتها $m = 0.50\\text{ kg}$ شاقولياً في الهواء (تُهمَل دافعة أرخميدس) فتخضع لاحتكاك من نوع $\\vec{f} = -k v^2\\,\\vec{k}$ وتكتب معادلتها التفاضلية عددياً: $\\frac{dv}{dt} = 10 - 0.025\\,v^2$ (الوحدات العالمية).<br/>
                      <b>1.</b> استنتج قيمة التسارع البدئي $a_0$ (وبالتالي شدة الثقالة $g$)، والسرعة الحدية $v_\\ell$، والزمن المميز $\\tau$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> أوجد قيمة $k$ ووحدتها العالمية، ثم احسب $a_1$ و $v_2$ بطريقة أولير بخطوة $\\Delta t = 0.40\\text{ s}$ علماً أن $v_1 = 4.0\\text{ m}\\cdot\\text{s}^{-1}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المقادير المميزة الثلاثة (1.00 ن):</b><br/>
                      • عند $t=0$ ($v=0$): <b>$a_0 = 10\\text{ m}\\cdot\\text{s}^{-2}$</b> (وبما أن الدافعة مهملة فـ $g = a_0 = 10\\text{ m}\\cdot\\text{s}^{-2}$).<br/>
                      • في النظام الدائم ($\\frac{dv}{dt} = 0$): $10 - 0.025\\,v_\\ell^2 = 0 \\implies v_\\ell^2 = 400 \\implies$ <b>$v_\\ell = 20.0\\text{ m}\\cdot\\text{s}^{-1}$</b>.<br/>
                      • الزمن المميز (نقطة تقاطع مماس الصفر مع $v_\\ell$): <b>$\\tau = \\frac{v_\\ell}{a_0} = \\frac{20.0}{10} = 2.00\\text{ s}$</b>.</p>
                      <p><b>2. معامل الاحتكاك $k$ وحساب أولير (1.00 ن):</b><br/>
                      • بالمطابقة $B = \\frac{k}{m} = 0.025\\text{ m}^{-1} \\implies k = 0.50 \\times 0.025 = \\mathbf{0.0125\\text{ kg}\\cdot\\text{m}^{-1}}$ (بالتحليل البعدي $[k] = \\frac{[f]}{[v^2]} = \\mathrm{M}\\mathrm{L}^{-1}$).<br/>
                      • حساب أولير: $a_1 = 10 - 0.025\\times (4.0)^2 = 10 - 0.40 = \\mathbf{9.60\\text{ m}\\cdot\\text{s}^{-2}}$، ومنه:<br/>
                      $$v_2 = v_1 + a_1\\Delta t = 4.0 + 9.60 \\times 0.40 = \\mathbf{7.84\\text{ m}\\cdot\\text{s}^{-1}}$$</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">استخراج الكتلة الحجمية للكرية $\\rho_s$ ومعامل الاحتكاك $k$ من $a_0$ و $v_\\ell$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    تسقط كرية حجمها $V = 5.0\\times 10^{-5}\\text{ m}^3$ في مائع كتلته الحجمية $\\rho_f = 800\\text{ kg}\\cdot\\text{m}^{-3}$ وفق احتكاك خطي ($n=1$). يعطي المبيان $a_0 = 6.0\\text{ m}\\cdot\\text{s}^{-2}$ و $v_\\ell = 1.50\\text{ m}\\cdot\\text{s}^{-1}$ ($g = 10\\text{ m}\\cdot\\text{s}^{-2}$).<br/>
                    احسب الكتلة الحجمية للكرية $\\rho_s$ ثم كتلتها $m$ ومعامل الاحتكاك $k$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• من التسارع البدئي: $a_0 = g\\left(1 - \\frac{\\rho_f}{\\rho_s}\\right) \\implies \\frac{6.0}{10} = 1 - \\frac{\\rho_f}{\\rho_s} \\implies \\frac{\\rho_f}{\\rho_s} = 0.40 \\implies \\mathbf{\\rho_s = \\frac{800}{0.40} = 2000\\text{ kg}\\cdot\\text{m}^{-3}}$.<br/>
                      • الكتلة: $m = \\rho_s\\cdot V = 2000 \\times 5.0\\times 10^{-5} = \\mathbf{0.100\\text{ kg}}$.<br/>
                      • الزمن المميز: $\\tau = \\frac{v_\\ell}{a_0} = \\frac{1.50}{6.0} = \\mathbf{0.25\\text{ s}}$؛ ومنه بما أن $n=1$: $k = \\frac{m}{\\tau} = \\frac{0.100}{0.25} = \\mathbf{0.40\\text{ kg}\\cdot\\text{s}^{-1}}$.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
