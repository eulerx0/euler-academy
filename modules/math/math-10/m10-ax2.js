window.EulerAcademy.registerAxis('math-10', 'm10-ax2', `

              <div class="space-y-6">
                <!-- 1. Integration by Parts Theorem & ALPES Strategy -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-purple-500/15 text-purple-300 text-xs font-bold">1. مبرهنة المكاملة بالأجزاء (IPP) وقاعدة الاختيار الاستراتيجية (ALPES)</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرة 100</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-purple-500/30">
                      <b class="text-purple-400 text-sm block mb-1.5">⚡ أ) نص المبرهنة وصيغة المكاملة بالأجزاء:</b>
                      • لتكن $u$ و$v$ دالتين قابلتين للاشتقاق على قطعة $[a, b]$ بحيث تكون مشتقتاهما $u'$ و$v'$ <b>متصلتين</b> على $[a, b]$ (من الصنف $\\mathcal{C}^1$). بتكامل علاقة اشتقاق الجداء $(u v)' = u' v + u v'$ نحصل على:<br/>
                      $$\\int_a^b u(x)\\,v'(x)\\,dx = \\Big[u(x)\\,v(x)\\Big]_a^b - \\int_a^b u'(x)\\,v(x)\\,dx$$
                      • <b>منهجية التحرير الإجبارية في الوطني:</b><br/>
                      1. عيّن بوضوح الدالة المُشتَقّة <b>$u(x)$</b> والدالة المُكاملة <b>$v'(x)$</b>.<br/>
                      2. احسب بدقة <b>$u'(x)$</b> ودالة أصلية <b>$v(x)$</b> واذكر اتصال $u'$ و$v'$ على $[a,b]$.<br/>
                      3. طبّق الصيغة بعناية تامة في المعقوفتين $\\big[u(x)v(x)\\big]_a^b$ وإشارة الطرح <b>$-$</b> قبل التكامل المتبقي.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🧭 ب) استراتيجية اختيار $u(x)$ (سُلم أولويات <code class="text-amber-300">ALPES</code>):</b>
                      • نختار للدالة $u(x)$ (التي نشتقها) الدالة الأعلى مرتبة في الترتيب التالي:<br/>
                      — <b>1. اللوغاريتم <code class="text-cyan-300">L</code> ($\\ln$):</b> دالة $\\ln$ هي دائماً $u(x)$؛ وإذا ظهرت منفردة $\\int \\ln x\\,dx$ نعتبرها $\\int \\ln x \\cdot 1\\,dx$ بوضع $u=\\ln x$ و$v'=1$.<br/>
                      — <b>2. كثيرات الحدود <code class="text-cyan-300">P</code>:</b> مثل $x, x^2, ax+b$؛ تشتق لتخفيض درجتها أمام $e^{ax}$ أو $\\cos(bx)$ أو $\\sin(bx)$، لكنها تصبح $v'(x)$ عندما تصاحب $\\ln x$!<br/>
                      — <b>3. الأسية والمثلثية <code class="text-cyan-300">E / S</code> ($e^{ax}, \\cos, \\sin$):</b> تُختار $v'(x)$ أمام كثيرات الحدود؛ وإذا اجتمع $e^{ax}$ مع $\\sin(bx)$ أو $\\cos(bx)$، نُجري مكاملتين بالأجزاء بنفس الترتيب لنحصل على معادلة من النوع $I = C - kI$.
                    </div>
                  </div>

                  <!-- SVG Diagram: 4 Canonical IPP Decision Patterns -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardIPPAlpeStrategyTree">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🌲 خريطة القرار السريع للمكاملة بالأجزاء في البكالوريا (الأصناف الأربعة القياسية في 2BAC PC)</span>
                      <span class="text-[11px] text-purple-400" dir="ltr">$\\text{ALPES Choice}: \\text{Differentiate} u(x), \\text{Integrate} v'(x)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 232" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <rect x="16" y="10" width="648" height="34" rx="8" fill="rgba(88,28,135,0.22)" stroke="#a855f7" stroke-width="1.2"/>
                        <foreignObject x="99.5" y="14.7" width="481.0" height="24" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e9d5ff;font-size:9.18px;font-weight:700;" data-svg-math="\\int_{a }^{b} u(x).v'(x)dx = [u(x).v(x)]_a^b - \\int_{a }^{b} u'(x).v(x)dx"></div></foreignObject>

                        <!-- Box 1: P(x) ln(x) -->
                        <rect x="16" y="56" width="153" height="164" rx="10" fill="rgba(15,23,42,0.8)" stroke="#06b6d4" stroke-width="1.3"/>
                        <foreignObject x="35.5" y="63.8" width="114.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="1) P(x).\\ln (x)"></div></foreignObject>
                        <line x1="30" y1="84" x2="155" y2="84" stroke="#1e293b" stroke-width="1"/>
                        <foreignObject x="41.5" y="90.4" width="102.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#22d3ee;font-size:8.45px;font-weight:700;" data-svg-math="u(x) = \\ln (x)"></div></foreignObject>
                        <foreignObject x="46" y="107.1" width="93.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.06px;" data-svg-math="u'(x) = 1/x"></div></foreignObject>
                        <foreignObject x="41.5" y="128.4" width="102.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.45px;font-weight:700;" data-svg-math="v'(x) = P(x)"></div></foreignObject>
                        <foreignObject x="37.5" y="145.1" width="110.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.06px;" data-svg-math="v(x) = \\text{Prim}(P)"></div></foreignObject>
                        <rect x="26" y="168" width="133" height="42" rx="6" fill="rgba(6,182,212,0.10)"/>
                        <foreignObject x="36" y="174.8" width="113.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.78px;font-weight:700;" data-svg-math="\\text{Astuce} \\ln (x+1):"></div></foreignObject>
                        <foreignObject x="32.5" y="189.1" width="120.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.97px;" data-svg-math="\\text{choisir} v(x)=x+1"></div></foreignObject>

                        <!-- Box 2: P(x) exp(ax) -->
                        <rect x="181" y="56" width="153" height="164" rx="10" fill="rgba(15,23,42,0.8)" stroke="#10b981" stroke-width="1.3"/>
                        <foreignObject x="194" y="63.8" width="127.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="2) P(x).\\exp (ax)"></div></foreignObject>
                        <line x1="195" y1="84" x2="320" y2="84" stroke="#1e293b" stroke-width="1"/>
                        <foreignObject x="209.5" y="90.4" width="96.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#34d399;font-size:8.45px;font-weight:700;" data-svg-math="u(x) = P(x)"></div></foreignObject>
                        <foreignObject x="192.5" y="107.1" width="130.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.87px;" data-svg-math="deg(u') = deg(P)-1"></div></foreignObject>
                        <foreignObject x="197.5" y="128.4" width="120.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.45px;font-weight:700;" data-svg-math="v'(x) = \\exp (ax)"></div></foreignObject>
                        <foreignObject x="191.5" y="145.1" width="132.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.97px;" data-svg-math="v(x) = (1/a)e^(ax)"></div></foreignObject>
                        <rect x="191" y="168" width="133" height="42" rx="6" fill="rgba(16,185,129,0.10)"/>
                        <foreignObject x="204" y="174.8" width="107.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a7f3d0;font-size:7.78px;font-weight:700;" data-svg-math="\\text{Si} deg(P) = 2:"></div></foreignObject>
                        <text x="257.5" y="200" fill="#a7f3d0" font-size="8.3" font-family="monospace" text-anchor="middle">2 IPP successives</text>

                        <!-- Box 3: P(x) cos/sin(ax) -->
                        <rect x="346" y="56" width="153" height="164" rx="10" fill="rgba(15,23,42,0.8)" stroke="#f59e0b" stroke-width="1.3"/>
                        <foreignObject x="359" y="63.8" width="127.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="3) P(x).\\cos /\\sin"></div></foreignObject>
                        <line x1="360" y1="84" x2="485" y2="84" stroke="#1e293b" stroke-width="1"/>
                        <foreignObject x="374.5" y="90.4" width="96.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fbbf24;font-size:8.45px;font-weight:700;" data-svg-math="u(x) = P(x)"></div></foreignObject>
                        <text x="422.5" y="118" fill="#cbd5e1" font-size="8.2" font-family="monospace" text-anchor="middle">polynome abaisse</text>
                        <foreignObject x="350.5" y="128.4" width="144.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.45px;font-weight:700;" data-svg-math="v'(x) = \\sin /\\cos (ax)"></div></foreignObject>
                        <foreignObject x="354" y="145.1" width="137.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.97px;" data-svg-math="v = (-\\cos )/(+\\sin )/a"></div></foreignObject>
                        <rect x="356" y="168" width="133" height="42" rx="6" fill="rgba(245,158,11,0.10)"/>
                        <foreignObject x="352.5" y="174.8" width="140.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.78px;font-weight:700;" data-svg-math="\\text{Piege du double} (-):"></div></foreignObject>
                        <foreignObject x="356.5" y="189.1" width="132.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:7.97px;" data-svg-math="- Int u'(-\\cos ) = +"></div></foreignObject>

                        <!-- Box 4: exp(ax) sin/cos(bx) -->
                        <rect x="511" y="56" width="153" height="164" rx="10" fill="rgba(15,23,42,0.8)" stroke="#a855f7" stroke-width="1.3"/>
                        <foreignObject x="514.5" y="63.8" width="146.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="4) \\exp (ax).\\sin (bx)"></div></foreignObject>
                        <line x1="525" y1="84" x2="650" y2="84" stroke="#1e293b" stroke-width="1"/>
                        <foreignObject x="530.5" y="90.4" width="114.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#c084fc;font-size:8.45px;font-weight:700;" data-svg-math="u(x) = \\sin (bx)"></div></foreignObject>
                        <foreignObject x="530" y="107.1" width="115.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.97px;" data-svg-math="v'(x) = \\exp (ax)"></div></foreignObject>
                        <text x="587.5" y="140" fill="#6ee7b7" font-size="8.6" font-weight="bold" font-family="monospace" text-anchor="middle">Faire 2 IPP avec</text>
                        <foreignObject x="525" y="145.1" width="125.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:7.87px;" data-svg-math="\\text{meme choix} u=trig"></div></foreignObject>
                        <rect x="521" y="168" width="133" height="42" rx="6" fill="rgba(168,85,247,0.12)"/>
                        <text x="587.5" y="185" fill="#e9d5ff" font-size="8.1" font-weight="bold" font-family="monospace" text-anchor="middle">Boucle fermee:</text>
                        <foreignObject x="541.5" y="189.1" width="92.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e9d5ff;font-size:7.97px;" data-svg-math="I = C - k.I"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في المكاملة بالأجزاء (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">لا تجعل $\\ln x$ في مكان $v'$ ولا تعكس اختيارك في الدورة الثانية!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. وضع $\\ln x$ في $v'(x)$ بدل $u(x)$:</b>
                      في $\\int_1^e (2x+1)\\ln x\\,dx$، اختيار $v' = \\ln x$ يغلق المسار تماماً! ضع دائماً $u(x) = \\ln x$ فتشتق إلى $\\frac{1}{x}$ وتختزل مع أصلية كثير الحدود $v(x) = x^2 + x$.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. ضياع الإشارة السالبة المزدوجة في $-\\int u'(x)v(x)\\,dx$:</b>
                      عندما تكون $v(x)$ سالبة مثل $v(x) = -e^{-x}$ أو $v(x) = -\\cos x$، فإن الطرح في صيغة المكاملة بالأجزاء ينقلب إلى جمع: $-\\int u'(x)(-e^{-x})\\,dx = +\\int u'(x)e^{-x}\\,dx$! راقب الأقواس في كل سطر.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. إضاعة الوقت بـ IPP في تكامل دالة مركبة مباشرة:</b>
                      ميز بين $\\int_0^1 x\\,e^{x^2}\\,dx$ (مباشرة: $\\frac{1}{2}[e^{x^2}]_0^1$ لأن $u'=2x$) وبين $\\int_0^1 x\\,e^{2x}\\,dx$ (تتطلب IPP)، وكذا بين $\\int_1^e \\frac{\\ln x}{x}\\,dx = [\\frac{1}{2}(\\ln x)^2]_1^e$ و$\\int_1^e \\frac{\\ln x}{x^2}\\,dx$ (تتطلب IPP).
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. إلغاء العمل في التكامل الدوري بعكس الاختيار:</b>
                      في $\\int e^x \\sin x\\,dx$، إذا اخترت في المرة الأولى $u = \\sin x$ ثم في المرة الثانية عكست إلى $u = e^x$ فستعود إلى الهوية العديمة الجدوى $I = I$! حافظ دائماً على نفس العائلة في $u(x)$ خلال الخطوتين، ولا تنس حيلة $v(x) = x + c$ في $\\ln(x+c)$.
                    </div>
                  </div>
                </div>

                <!-- 3. Two Worked National-Grade Applications with Grading Rubrics -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">2. تطبيقان نموذجيان محرران بسلم التنقيط (معيار د. الرياح والوطني)</span>
                    <span class="text-xs text-slate-400 font-mono">المنهجية الكاملة 20/20</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800 mb-5">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (وطني متكامل): حيلة الأصلية الذكية في $\\ln(x+1)$ ومكاملتا $x^2\\ln x$ و $(2x-1)e^{-x}$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      باستعمال تقنية المكاملة بالأجزاء، احسب التكاملات الثلاثة التالية:<br/>
                      <b>1.</b> $K = \\int_0^1 \\ln(x + 1)\\,dx$ <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> $L = \\int_1^e x^2 \\ln x\\,dx$ <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> $M = \\int_0^1 (2x - 1)e^{-x}\\,dx$ <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب $K$ بحيلة د. الرياح الذهبية (0.75 ن):</b><br/>
                      نضع: $\\begin{cases} u(x) = \\ln(x + 1) & \\implies u'(x) = \\frac{1}{x + 1} \\\\ v'(x) = 1 & \\implies v(x) = x + 1 \\end{cases}$ <i>(لاحظ اختيار $v(x)=x+1$ كأصلية لـ $1$ بدلاً من $x$!)</i><br/>
                      $u'$ و$v'$ متصلتان على $[0,1]$، ومنه: $K = \\big[(x+1)\\ln(x+1)\\big]_0^1 - \\int_0^1 \\frac{x+1}{x+1}\\,dx = (2\\ln 2 - 0) - \\int_0^1 1\\,dx = \\mathbf{2\\ln 2 - 1}$.</p>
                      <p><b>2. حساب $L$ (0.75 ن):</b><br/>
                      نضع: $\\begin{cases} u(x) = \\ln x & \\implies u'(x) = \\frac{1}{x} \\\\ v'(x) = x^2 & \\implies v(x) = \\frac{x^3}{3} \\end{cases}$ ($u'$ و$v'$ متصلتان على $[1, e]$).<br/>
                      $L = \\left[\\frac{x^3}{3}\\ln x\\right]_1^e - \\int_1^e \\frac{x^2}{3}\\,dx = \\left(\\frac{e^3}{3} - 0\\right) - \\left[\\frac{x^3}{9}\\right]_1^e = \\frac{e^3}{3} - \\frac{e^3 - 1}{9} = \\mathbf{\\frac{2e^3 + 1}{9}}$.</p>
                      <p><b>3. حساب $M$ مع الانتباه لإشارة $-e^{-x}$ (0.50 ن):</b><br/>
                      نضع: $\\begin{cases} u(x) = 2x - 1 & \\implies u'(x) = 2 \\\\ v'(x) = e^{-x} & \\implies v(x) = -e^{-x} \\end{cases}$.<br/>
                      $M = \\big[-(2x-1)e^{-x}\\big]_0^1 - \\int_0^1 (-2e^{-x})\\,dx = (-e^{-1} - 1) + 2\\big[-e^{-x}\\big]_0^1 = -e^{-1} - 1 + 2(-e^{-1} + 1) = \\mathbf{1 - 3e^{-1}}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): إثبات علاقة ترجع تكاملية بالمكاملة بالأجزاء $(I_n)$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      لكل $n \\in \\mathbb{N}$، نعتبر المتتالية التكاملية: $I_n = \\int_0^1 x^n e^{1 - x}\\,dx$.<br/>
                      <b>1.</b> احسب $I_0$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> باستعمال المكاملة بالأجزاء، بيّن أن لكل $n \\in \\mathbb{N}$: $I_{n+1} = (n + 1) I_n - 1$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>3.</b> استنتج القيمتين المضبوطتين لـ $I_1$ و$I_2$ بدلالة $e$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب $I_0$ (0.50 ن):</b><br/>
                      $I_0 = \\int_0^1 e^{1-x}\\,dx = \\big[-e^{1-x}\\big]_0^1 = (-e^0) - (-e^1) = \\mathbf{e - 1}$.</p>
                      <p><b>2. العلاقة الترجعية لـ $I_{n+1}$ (1.00 ن):</b><br/>
                      في $I_{n+1} = \\int_0^1 x^{n+1} e^{1-x}\\,dx$ نضع: $\\begin{cases} u(x) = x^{n+1} & \\implies u'(x) = (n+1)x^n \\\\ v'(x) = e^{1-x} & \\implies v(x) = -e^{1-x} \\end{cases}$.<br/>
                      $u'$ و$v'$ متصلتان على $[0, 1]$، لذا:<br/>
                      $I_{n+1} = \\big[-x^{n+1}e^{1-x}\\big]_0^1 - \\int_0^1 -(n+1)x^n e^{1-x}\\,dx = (-1\\cdot 1 - 0) + (n+1)\\int_0^1 x^n e^{1-x}\\,dx = \\mathbf{(n+1)I_n - 1}$.</p>
                      <p><b>3. استنتاج $I_1$ و$I_2$ (0.50 ن):</b><br/>
                      • من أجل $n = 0$: $I_1 = 1\\cdot I_0 - 1 = (e - 1) - 1 = \\mathbf{e - 2}$.<br/>
                      • من أجل $n = 1$: $I_2 = 2\\cdot I_1 - 1 = 2(e - 2) - 1 = \\mathbf{2e - 5}$.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">مكاملة بالأجزاء مزدوجة من الصنف الدوري (<code>E + S</code>)!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    احسب باستعمال المكاملة بالأجزاء مرتين متتاليتين القيمة المضبوطة للتكامل: <b>$I = \\int_0^{\\pi} e^x \\sin x\\,dx$</b>.<br/>
                    <i>(تلميح: حافظ على الدالة المثلثية كدالة $u(x)$ في الخطوتين معاً لتصل إلى معادلة بدلالة $I$!)</i>
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p><b>1. المكاملة الأولى بالأجزاء:</b> نضع $u(x) = \\sin x$ ($u'(x) = \\cos x$) و$v'(x) = e^x$ ($v(x) = e^x$):<br/>
                      $I = \\big[e^x \\sin x\\big]_0^{\\pi} - \\int_0^{\\pi} e^x \\cos x\\,dx = (0 - 0) - J = -J$ حيث $J = \\int_0^{\\pi} e^x \\cos x\\,dx$.</p>
                      <p><b>2. المكاملة الثانية على $J$ (نفس الترتيب $u$ مثلثي):</b> نضع $u(x) = \\cos x$ ($u'(x) = -\\sin x$) و$v'(x) = e^x$ ($v(x) = e^x$):<br/>
                      $J = \\big[e^x \\cos x\\big]_0^{\\pi} - \\int_0^{\\pi} (-e^x \\sin x)\\,dx = (-e^{\\pi} - 1) + \\int_0^{\\pi} e^x \\sin x\\,dx = -(e^{\\pi} + 1) + I$.</p>
                      <p><b>3. حل المعادلة في $I$:</b> نعوّض $J$ في $I = -J$:<br/>
                      $I = -\\big(-(e^{\\pi} + 1) + I\\big) = e^{\\pi} + 1 - I \\implies 2I = e^{\\pi} + 1 \\implies$ <b>$I = \\frac{e^{\\pi} + 1}{2}$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
