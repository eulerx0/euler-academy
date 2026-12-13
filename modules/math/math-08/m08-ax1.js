window.EulerAcademy.registerAxis('math-08', 'm08-ax1', `

              <div class="space-y-6">
                <!-- 1. Exponential Form, Moivre Formula, Euler Formulas & Linearization -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الترميز الأسي $z = r e^{i\\theta}$، صيغة موافر، وصيغتا أويلر والإخطاط</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — بنود 2.4.2 و2.4.3</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) الترميز الأسي، العمليات، وقاعدة زاوية المنتصف:</b>
                      لكل عدد حقيقي $\\theta$، نرمز بـ $e^{i\\theta}$ للعدد العقدي ذي المعيار $1$ والعمدة $\\theta$:<br/>
                      $$e^{i\\theta} = \\cos\\theta + i\\sin\\theta, \\qquad |e^{i\\theta}| = 1, \\quad \\arg(e^{i\\theta}) \\equiv \\theta \\;[2\\pi]$$
                      • كل $z \\in \\mathbb{C}^*$ معياره $r = |z| \\gt 0$ وعمدته $\\theta$ يُكتب: <b>$z = r\\,e^{i\\theta}$</b>.<br/>
                      • <b>القواعد الحسابية ($r, r' \\gt 0$):</b><br/>
                      $$r e^{i\\theta} \\cdot r' e^{i\\theta'} = r r' e^{i(\\theta+\\theta')}, \\qquad \\frac{r e^{i\\theta}}{r' e^{i\\theta'}} = \\frac{r}{r'} e^{i(\\theta-\\theta')}$$
                      $$\\overline{r e^{i\\theta}} = r e^{-i\\theta}, \\qquad \\frac{1}{e^{i\\theta}} = e^{-i\\theta}, \\qquad -r e^{i\\theta} = r e^{i(\\theta+\\pi)}$$
                      • <b>التعميل بزاوية المنتصف (أداة أساسية في الوطني!):</b><br/>
                      $$1 + e^{i\\theta} = 2\\cos\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}, \\qquad 1 - e^{i\\theta} = -2i\\sin\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}$$
                      $$e^{ia} + e^{ib} = 2\\cos\\left(\\frac{a-b}{2}\\right)e^{i\\frac{a+b}{2}}, \\qquad e^{ia} - e^{ib} = 2i\\sin\\left(\\frac{a-b}{2}\\right)e^{i\\frac{a+b}{2}}$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📐 ب) صيغة موافر، صيغتا أويلر، والإخطاط (Linéarisation):</b>
                      • <b>صيغة موافر ($\\forall \\theta \\in \\mathbb{R},\\; \\forall n \\in \\mathbb{Z}$):</b><br/>
                      $$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta) \\qquad \\Longleftrightarrow \\qquad \\left(e^{i\\theta}\\right)^n = e^{in\\theta}$$
                      تُستعمل موافر لنشر $\\cos(n\\theta)$ و$\\sin(n\\theta)$ بدلالة قوى $\\cos\\theta$ و$\\sin\\theta$ عبر حدانية نيوتن.<br/>
                      • <b>صيغتا أويلر (Formules d'Euler):</b><br/>
                      $$\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}, \\qquad \\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$$
                      • <b>منهجية الإخطاط (تُمهّد للحساب التكاملي!):</b> لتحويل جداء أو قوة $\\cos^p x \\sin^q x$ إلى مجموع بدون أسس:<br/>
                      1) نعوّض $\\cos x$ و$\\sin x$ بصيغتي أويلر.<br/>
                      2) ننشر البسط والمقام (انتبه لقوى $2i$، مثلاً $(2i)^2 = -4$ و$(2i)^3 = -8i$).<br/>
                      3) نُجمّع كل حدين مترافقين $e^{ikx}$ و$e^{-ikx}$ ونعوّض بـ $2\\cos(kx)$ أو $2i\\sin(kx)$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Euler's Unit Circle, 1+e^(i theta) Geometry & Moivre/Euler Summary -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardEulerCircleAndFactoring">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>⭕ الدائرة المثلثية لـ $e^{i\\theta}$، التأويل الهندسي لـ $\\cos\\theta$ وزاوية المنتصف $1 + e^{i\\theta}$، وخلاصة أويلر وموافر</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$e^(i.\\theta ) \\;\\mid\\; \\cos = (e^it + e^-it)/2 \\;\\mid\\; 1 + e^it = 2cos(t/2)e^(it/2)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM8Ax1Axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                          <marker id="arrM8Ax1Vec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Unit Circle & Half-Angle Bisector (1 + e^(i theta)) -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <line x1="48" y1="128" x2="314" y2="128" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM8Ax1Axis)"/>
                        <line x1="150" y1="216" x2="150" y2="26" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM8Ax1Axis)"/>
                        <text x="316" y="142" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">Re</text>
                        <text x="142" y="34" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">Im</text>

                        <!-- Unit Circle center (150, 128), radius 72 -->
                        <circle cx="150" cy="128" r="72" fill="none" stroke="#334155" stroke-width="1.5"/>

                        <!-- Points: I=(222,128), M=(196.3, 72.8), Mbar=(196.3, 183.2), Tip 1+e^it=(268.3, 72.8) -->
                        <!-- Rhombus for 1 + e^(i theta) -->
                        <polygon points="150,128 222,128 268.3,72.8 196.3,72.8" fill="rgba(251,191,36,0.08)" stroke="#fbbf24" stroke-width="1.1" stroke-dasharray="3,3"/>
                        <line x1="150" y1="128" x2="268.3" y2="72.8" stroke="#fbbf24" stroke-width="2" marker-end="url(#arrM8Ax1Vec)"/>

                        <!-- Segment M to Mbar passing through cos(theta) at (196.3, 128) -->
                        <line x1="196.3" y1="72.8" x2="196.3" y2="183.2" stroke="#22d3ee" stroke-width="1.4" stroke-dasharray="3,3"/>
                        <line x1="150" y1="128" x2="196.3" y2="72.8" stroke="#34d399" stroke-width="2"/>
                        <line x1="150" y1="128" x2="196.3" y2="183.2" stroke="#f43f5e" stroke-width="1.6"/>

                        <circle cx="222" cy="128" r="3.2" fill="#cbd5e1"/>
                        <text x="225" y="142" fill="#cbd5e1" font-size="9" font-weight="bold" font-family="monospace">1</text>

                        <circle cx="196.3" cy="72.8" r="3.8" fill="#34d399"/>
                        <foreignObject x="131" y="52.4" width="63.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="e^(it)"></div></foreignObject>

                        <circle cx="196.3" cy="183.2" r="3.8" fill="#f43f5e"/>
                        <foreignObject x="156" y="186.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="e^(-it)"></div></foreignObject>

                        <circle cx="196.3" cy="128" r="3" fill="#22d3ee"/>
                        <foreignObject x="131" y="110.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="\\cos t"></div></foreignObject>

                        <foreignObject x="230" y="53.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="1+e^(it)"></div></foreignObject>
                        <foreignObject x="236" y="89.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.68px;" data-svg-math="arg = t/2"></div></foreignObject>

                        <!-- Right Panel: Core Rules Summary Cards -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="508" y="34" fill="#e2e8f0" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">Moivre, Euler &amp; Sommes</text>

                        <rect x="364" y="46" width="288" height="36" rx="7" fill="#020617" stroke="#22d3ee" stroke-width="1.2"/>
                        <foreignObject x="364" y="55.8" width="288.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Moivre}: (e^(it))^n = \\cos (nt) + i.\\sin (nt)"></div></foreignObject>

                        <rect x="364" y="90" width="288" height="44" rx="7" fill="#020617" stroke="#34d399" stroke-width="1.2"/>
                        <foreignObject x="416.5" y="96.4" width="183.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="\\cos (t) = (e^it + e^-it)/2"></div></foreignObject>
                        <foreignObject x="407.5" y="112.4" width="201.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="\\sin (t) = (e^it - e^-it)/(2i)"></div></foreignObject>

                        <rect x="364" y="142" width="288" height="38" rx="7" fill="#020617" stroke="#fbbf24" stroke-width="1.2"/>
                        <foreignObject x="364.5" y="150" width="287.0" height="22" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.1px;font-weight:700;" data-svg-math="\\text{Somme}: \\sum (e^ikt) = (1-e^i(n+1)t)/(1-e^it)"></div></foreignObject>

                        <rect x="364" y="188" width="288" height="34" rx="7" fill="rgba(244,63,94,0.12)" stroke="#f43f5e" stroke-width="1.2"/>
                        <foreignObject x="380" y="197.4" width="256.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="\\text{Regle} d'or: |z| = r \\gt 0 \\text{OBLIGATOIRE} !"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في الترميز الأسي وأويلر والإخطاط (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">احذر إشارة المعيار و$(2i)^n$!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. فخ المعيار السالب في $1 + e^{i\\theta}$ أو $1 - e^{i\\theta}$:</b>
                      كتابة $1 + e^{i\\theta} = 2\\cos(\\frac{\\theta}{2}) e^{i\\theta/2}$ ليست دائماً شكلاً أسياً! إذا كان $\\theta \\in ]\\pi, 2\\pi[$ فإن $\\cos(\\frac{\\theta}{2}) \\lt 0$؛ لذا يجب قلب الإشارة وزيادة $\\pi$ للعمدة: <b>$-2\\cos(\\frac{\\theta}{2})\\,e^{i(\\frac{\\theta}{2}+\\pi)}$</b>!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. نسيان $i$ في مقام $\\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$ وقوى $(2i)^q$:</b>
                      من أشهر أخطاء الإخطاط: إهمال $i$ في $\\sin^3 x$ أو $\\sin^5 x$! تذكّر: $(2i)^2 = -4$، $(2i)^3 = -8i$، $(2i)^4 = +16$؛ وبما أن $\\sin^3 x$ حقيقي فإن الـ $i$ في المقام سيختزل حتماً مع $2i\\sin(kx)$ من البسط!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ قيمة $\\theta = 0 \\;[2\\pi]$ في مجموع المتتالية الهندسية $\\sum e^{ik\\theta}$:</b>
                      لا تستعمل الصيغة $\\frac{1 - q^{n+1}}{1 - q}$ لـ $q = e^{i\\theta}$ إلا بعد <b>التحقق من أن $q \\neq 1$ أي $\\theta \\not\\equiv 0 \\;[2\\pi]$</b>! وعند $\\theta \\equiv 0 \\;[2\\pi]$ يكون $C_n = n + 1$ و$S_n = 0$.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. التحقق العددي السريع للإخطاط في الامتحان:</b>
                      بعد إخطاط أي عبارة $\\cos^p x \\sin^q x$، <b>عوّض فوراً بـ $x = 0$ و$x = \\frac{\\pi}{2}$ (أو $x = \\frac{\\pi}{4}$)</b> في الصيغتين الأصلية والمخططة للتأكد من تطابقهما قبل كتابة الجواب النهائي!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): إخطاط الجداء $\\cos^2(x)\\sin^3(x)$ وتحديد دالة أصلية له</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> باستعمال صيغتي أويلر، أخطط التعبير $f(x) = \\cos^2(x)\\sin^3(x)$ لكل $x \\in \\mathbb{R}$. <span class="text-emerald-400 font-mono">(1.50 ن)</span><br/>
                      <b>2.</b> استنتج دالة أصلية $F$ للدالة $f$ على $\\mathbb{R}$ تحقق $F(0) = 0$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الإخطاط الكامل لـ $f(x)$ (1.50 ن):</b><br/>
                      $$\\cos^2(x)\\sin^3(x) = \\left(\\frac{e^{ix}+e^{-ix}}{2}\\right)^2 \\left(\\frac{e^{ix}-e^{-ix}}{2i}\\right)^3 = \\frac{(e^{ix}+e^{-ix})^2(e^{ix}-e^{-ix})^2 (e^{ix}-e^{-ix})}{4 \\cdot (-8i)}$$
                      • نلاحظ ذكاءً جبرياً مختصراً: $(e^{ix}+e^{-ix})(e^{ix}-e^{-ix}) = e^{2ix}-e^{-2ix}$، إذن:<br/>
                      $$f(x) = \\frac{\\left(e^{2ix}-e^{-2ix}\\right)^2 (e^{ix}-e^{-ix})}{-32i} = \\frac{(e^{4ix} - 2 + e^{-4ix})(e^{ix}-e^{-ix})}{-32i}$$
                      • بالنشر وتجميع الحدود المترافقة:<br/>
                      $$(e^{5ix}-e^{-5ix}) - (e^{3ix}-e^{-3ix}) - 2(e^{ix}-e^{-ix}) = 2i\\sin(5x) - 2i\\sin(3x) - 4i\\sin(x)$$
                      • بالقسمة على $-32i$ (يختزل $i$ وتنقلب الإشارات):<br/>
                      $$f(x) = \\frac{1}{16}\\Big(2\\sin(x) + \\sin(3x) - \\sin(5x)\\Big)$$
                      <i>تحقق عند $x = \\frac{\\pi}{2}$:</i> الطرف الأيسر $0$، والأيمن $\\frac{1}{16}(2(1)+(-1)-(1)) = 0$؛ وعند $x = \\frac{\\pi}{4}$: $\\frac{1}{2}\\cdot\\frac{\\sqrt{2}}{4} = \\frac{\\sqrt{2}}{8}$ والأيمن $\\frac{1}{16}(\\sqrt{2}+\\frac{\\sqrt{2}}{2}-\\frac{\\sqrt{2}}{2}) = \\frac{\\sqrt{2}}{8}$ (صحيح 100%!).</p>
                      <p><b>2. الدالة الأصلية $F(x)$ (0.50 ن):</b><br/>
                      $F_0(x) = \\frac{1}{16}\\left(-2\\cos(x) - \\frac{1}{3}\\cos(3x) + \\frac{1}{5}\\cos(5x)\\right) + C$؛ وشرط $F(0)=0$ يعطي $\\frac{1}{16}(-2 - \\frac{1}{3} + \\frac{1}{5}) + C = 0 \\implies C = \\frac{2}{15}$، إذن $F(x) = \\frac{1}{16}\\left(-2\\cos x - \\frac{1}{3}\\cos(3x) + \\frac{1}{5}\\cos(5x)\\right) + \\frac{2}{15}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): حساب المجموع المثلثي $C_n = \\sum_{k=0}^n \\cos(k\\theta)$ و$S_n = \\sum_{k=0}^n \\sin(k\\theta)$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ليكن $\\theta \\in ]0, 2\\pi[$ و$n \\in \\mathbb{N}^*$. نضع $C_n = \\sum_{k=0}^{n}\\cos(k\\theta)$ و$S_n = \\sum_{k=0}^{n}\\sin(k\\theta)$.<br/>
                      <b>1.</b> احسب $T_n = C_n + i S_n$ باستعمال الترميز الأسي وتعميل زاوية المنتصف. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> استنتج تعبيري $C_n$ و$S_n$ بدلالة $n$ و$\\theta$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب $T_n$ بالمتتالية الهندسية وزاوية المنتصف (1.00 ن):</b><br/>
                      لدينا $T_n = \\sum_{k=0}^{n} e^{ik\\theta} = \\sum_{k=0}^{n} (e^{i\\theta})^k$. وبما أن $\\theta \\in ]0, 2\\pi[$ فإن $e^{i\\theta} \\neq 1$ (أي $\\sin(\\frac{\\theta}{2}) \\neq 0$):<br/>
                      $$T_n = \\frac{1 - e^{i(n+1)\\theta}}{1 - e^{i\\theta}} = \\frac{e^{i\\frac{(n+1)\\theta}{2}} \\left(-2i\\sin\\frac{(n+1)\\theta}{2}\\right)}{e^{i\\frac{\\theta}{2}}\\left(-2i\\sin\\frac{\\theta}{2}\\right)} = \\frac{\\sin\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\left(\\frac{\\theta}{2}\\right)} \\, e^{i\\frac{n\\theta}{2}}$$</p>
                      <p><b>2. استنتاج $C_n$ و$S_n$ (0.50 ن):</b><br/>
                      بالمطابقة $T_n = C_n + i S_n = \\frac{\\sin\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\left(\\frac{\\theta}{2}\\right)}\\left(\\cos\\frac{n\\theta}{2} + i\\sin\\frac{n\\theta}{2}\\right)$ وبما أن النسبة حقيقية:<br/>
                      $$C_n = \\frac{\\sin\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\left(\\frac{\\theta}{2}\\right)}\\cos\\left(\\frac{n\\theta}{2}\\right), \\qquad S_n = \\frac{\\sin\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\left(\\frac{\\theta}{2}\\right)}\\sin\\left(\\frac{n\\theta}{2}\\right)$$</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">فخ الشكل الأسي الصارم بمعيار موجب للعدد $z = 1 - e^{i\\theta}$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    ليكن $\\theta \\in ]0, 2\\pi[$. اكتب العدد العقدي $z = 1 - e^{i\\theta}$ على <b>الشكل الأسي الصارم</b> (معيار موجب قطعاً!), ثم طبّق النتيجة مباشرة من أجل $\\theta = \\frac{5\\pi}{3}$ وتحقّق جبرياً من الشكل الجبري!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• بالتعميل بزاوية المنتصف: $z = e^{i\\frac{\\theta}{2}}\\left(e^{-i\\frac{\\theta}{2}} - e^{i\\frac{\\theta}{2}}\\right) = -2i\\sin\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}$.<br/>
                      • لأن $\\theta \\in ]0, 2\\pi[$ فإن $\\frac{\\theta}{2} \\in ]0, \\pi[$، ومنه <b>$\\sin(\\frac{\\theta}{2}) \\gt 0$</b>! وبما أن $-i = e^{-i\\frac{\\pi}{2}}$ نحصل على:<br/>
                      $$z = 2\\sin\\left(\\frac{\\theta}{2}\\right) e^{-i\\frac{\\pi}{2}} e^{i\\frac{\\theta}{2}} = 2\\sin\\left(\\frac{\\theta}{2}\\right)\\,e^{i\\left(\\frac{\\theta - \\pi}{2}\\right)}$$
                      (احذر: كتابة $2i\\sin(\\frac{\\theta}{2})e^{i\\theta/2}$ أو إشارة سالبة ليست شكلاً أسياً!).<br/>
                      • <b>من أجل $\\theta = \\frac{5\\pi}{3}$:</b> $|z| = 2\\sin\\frac{5\\pi}{6} = 2\\cdot\\frac{1}{2} = 1$ والعمدة $\\frac{5\\pi/3 - \\pi}{2} = \\frac{\\pi}{3} \\implies$ <b>$z = e^{i\\frac{\\pi}{3}}$</b>؛ وبالشكل الجبري: $1 - (\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}) = \\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = e^{i\\frac{\\pi}{3}}$!</p>
                    </div>
                  </details>
                </div>
              </div>

`);
