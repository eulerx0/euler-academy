window.EulerAcademy.registerAxis('math-08', 'm08-ax2', `

              <div class="space-y-6">
                <!-- 1. Quadratic Equations with Real Coefficients in C & Reducible Equations -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. حل المعادلة $a z^2 + b z + c = 0$ بمعاملات حقيقية ($a,b,c \\in \\mathbb{R}$) وما يؤول إليها</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — بنود 2.4.8 و2.4.9</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🧮 أ) مناقشة مميز المعادلة $a z^2 + b z + c = 0$ ($a \\neq 0$):</b>
                      لتكن $(E): a z^2 + b z + c = 0$ حيث <b>$(a, b, c) \\in \\mathbb{R}^* \\times \\mathbb{R} \\times \\mathbb{R}$</b> ومميزها $\\Delta = b^2 - 4ac \\in \\mathbb{R}$:<br/>
                      • <b>الحالة 1 ($\\Delta \\gt 0$):</b> للمعادلة حلان حقيقيان متمايزان:<br/>
                      $$z_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}, \\qquad z_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$$
                      • <b>الحالة 2 ($\\Delta = 0$):</b> للمعادلة حل حقيقي مزدوج $z_0 = -\\frac{b}{2a}$.<br/>
                      • <b>الحالة 3 ($\\Delta \\lt 0$):</b> نكتب $\\Delta = i^2(-\\Delta) = \\left(i\\sqrt{-\\Delta}\\right)^2$، فللمعادلة حلان عقديان <b>مترافقان</b> غير حقيقيين:<br/>
                      $$z_1 = \\frac{-b - i\\sqrt{-\\Delta}}{2a}, \\qquad z_2 = \\overline{z_1} = \\frac{-b + i\\sqrt{-\\Delta}}{2a}$$
                      • <b>علاقتا فييت والتعميل:</b> في كل الحالات $z_1 + z_2 = -\\frac{b}{a}$، $z_1 z_2 = \\frac{c}{a}$، و$a z^2 + bz + c = a(z - z_1)(z - z_2)$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔀 ب) المعادلات التي تؤول إلى الدرجة الثانية (2BAC PC):</b>
                      • <b>تنبيه المقرر الرسمي:</b> المعادلات $az^2+bz+c=0$ ذات المعاملات العقدية غير الحقيقية <b>خارج المقرر الأساسي 2BAC PC</b>.<br/>
                      • <b>1. الدرجة الثالثة $P(z) = a z^3 + b z^2 + c z + d = 0$ بمعرفة جذر $z_0$:</b><br/>
                      بمجرد التحقق من $P(z_0) = 0$، نعمل $P(z) = (z - z_0)(a z^2 + \\alpha z + \\beta)$ بالمطابقة أو القسمة الإقليدية ثم نحل الدرجة الثانية. (إذا كان $a,b,c,d \\in \\mathbb{R}$ وكان $z_1$ حلاً غير حقيقي فإن <b>$\\overline{z_1}$ حل كذلك!</b>).<br/>
                      • <b>2. مضاعفة التربيع ($a z^4 + b z^2 + c = 0$):</b> نضع $Z = z^2$ فنجد جذري $Z$، ثم نحل $z^2 = r e^{i\\alpha} \\implies z = \\pm\\sqrt{r}e^{i\\alpha/2}$ (في $\\mathbb{C}$ نحتفظ بالحلول السالبة والعقدية لـ $Z$!).<br/>
                      • <b>3. معادلات وسيطية بزاوية $\\theta$:</b> مثل $z^2 - 2(\\cos\\theta)z + 1 = 0$ حيث $\\Delta = -4\\sin^2\\theta = (2i\\sin\\theta)^2 \\implies z_{1,2} = e^{\\pm i\\theta}$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Conjugate Roots Symmetry & Equilateral Triangle in Complex Plane -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardQuadraticRootsSymmetry">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>🔷 تماثل الحلين المترافقين $z_1$ و$\\overline{z_1}$ بالنسبة للمحور الحقيقي ومثلث جذور $P(z) = z^3 - 9z^2 + 27z - 19$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\Delta \\lt 0 \\implies z_{2} = bar(z_{1}) \\;\\mid\\; z_{1} + z_{2} = -b/a \\;\\mid\\; z_{1}.z_{2} = c/a$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM8Ax2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Complex Plane Symmetry & Equilateral Triangle (A=1, B=4+isqrt3, C=4-isqrt3) -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <line x1="36" y1="126" x2="314" y2="126" stroke="#475569" stroke-width="1.4" marker-end="url(#arrM8Ax2)"/>
                        <line x1="68" y1="214" x2="68" y2="26" stroke="#475569" stroke-width="1.4" marker-end="url(#arrM8Ax2)"/>
                        <text x="314" y="142" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">Re</text>
                        <text x="60" y="34" fill="#94a3b8" font-size="9" font-weight="bold" font-family="monospace" text-anchor="end">Im</text>
                        <foreignObject x="10" y="127.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.64px;" data-svg-math="O"></div></foreignObject>

                        <!-- Scale: O=(68, 126), xScale=40 px/unit, yScale=40 px/unit -> A(1,0)=(108,126), B(4, 1.732)=(228, 56.7), C(4,-1.732)=(228, 195.3) -->
                        <polygon points="108,126 228,56.7 228,195.3" fill="rgba(52,211,153,0.1)" stroke="#34d399" stroke-width="2"/>
                        <line x1="228" y1="56.7" x2="228" y2="195.3" stroke="#22d3ee" stroke-width="1.6" stroke-dasharray="3,3"/>

                        <circle cx="108" cy="126" r="4" fill="#fbbf24"/>
                        <foreignObject x="68" y="101.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="A(z_{0}=1)"></div></foreignObject>

                        <circle cx="228" cy="56.7" r="4" fill="#22d3ee"/>
                        <foreignObject x="234" y="40.4" width="93.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="B(z_{1}=4+iV3)"></div></foreignObject>

                        <circle cx="228" cy="195.3" r="4" fill="#f43f5e"/>
                        <foreignObject x="234" y="194.4" width="93.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="C(z_{2}=4-iV3)"></div></foreignObject>

                        <text x="172" y="160" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="middle">Equilateral</text>

                        <!-- Right Panel: Discriminant Decision Tree -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="387.5" y="21.1" width="241.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e2e8f0;font-size:9.6px;font-weight:700;" data-svg-math="az^{2} + bz + c = 0 (a,b,c \\text{reels})"></div></foreignObject>

                        <rect x="364" y="46" width="288" height="38" rx="7" fill="#020617" stroke="#34d399" stroke-width="1.2"/>
                        <foreignObject x="373.5" y="57.4" width="269.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="\\Delta \\gt 0 : 2 \\text{reels} (-b +- \\text{VDelta})/(2a)"></div></foreignObject>

                        <rect x="364" y="92" width="288" height="36" rx="7" fill="#020617" stroke="#fbbf24" stroke-width="1.2"/>
                        <foreignObject x="376.5" y="102.4" width="263.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="\\Delta = 0 : 1 \\text{reel double} z_{0} = -b/(2a)"></div></foreignObject>

                        <rect x="364" y="136" width="288" height="42" rx="7" fill="#020617" stroke="#22d3ee" stroke-width="1.2"/>
                        <foreignObject x="401" y="142.4" width="214.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.64px;font-weight:700;" data-svg-math="\\Delta \\lt 0 : 2 \\text{conjugues dans} C"></div></foreignObject>
                        <foreignObject x="403.5" y="159.1" width="209.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;" data-svg-math="z_{1},2 = (-b +- i.V(-\\Delta ))/(2a)"></div></foreignObject>

                        <rect x="364" y="186" width="288" height="36" rx="7" fill="rgba(168,85,247,0.12)" stroke="#a855f7" stroke-width="1.2"/>
                        <foreignObject x="358.5" y="196.4" width="299.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:8.45px;font-weight:700;" data-svg-math="\\text{Si} P(z) a \\text{coeff}. \\text{reels} : P(z)=0 \\implies P(bar z)=0"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في المعادلات العقدية (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">لا تنس الترافق وحلول $Z \\lt 0$!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. فخ الكتابة الخاطئة $\\sqrt{\\Delta}$ عندما يكون $\\Delta \\lt 0$:</b>
                      يُمنع كتابة $\\sqrt{-12}$! التزم بالكتابة الصارمة: $\\Delta = -12 = (2i\\sqrt{3})^2 \\implies \\sqrt{-\\Delta} = 2\\sqrt{3}$، ومنه الجذور $-i\\sqrt{-\\Delta}$ وليس $\\sqrt{\\Delta}$.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. رفض $Z \\lt 0$ في المعادلات مضاعفة التربيع داخل $\\mathbb{C}$:</b>
                      في معادلة مثل $z^4 + 5z^2 + 4 = 0$ نجد $Z = -1$ أو $Z = -4$؛ في $\\mathbb{R}$ نرفضهما، أما في <b>$\\mathbb{C}$</b> فهما ينتجان أربعة حلول حتمية ($\\pm i$ و$\\pm 2i$)!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ معادلة وسيطية $\\Delta_\\theta = -4\\sin^2\\theta$ وإهمال حالة الانعدام:</b>
                      في $z^2 - 2(1+\\cos\\theta)z + 2(1+\\cos\\theta) = 0$ يكون $\\Delta = -4\\sin^2\\theta$. عند $\\theta \\in \\{0, \\pi\\}$ ينعدم المميز ($z_0$ مزدوج)، بينما لكل $\\theta \\in ]0, \\pi[$ لدينا $\\sin\\theta \\gt 0$ والمميز سالب قطعاً.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. نسيان حصر مجموعة الحلول $S$ بالشرط الهندسي أو المقام:</b>
                      عند تغيير المتغير $Z = \\frac{z - 1}{z + 1}$ أو معادلة كسرية، تأكّد دوماً من أن الحل لا يساوي القيمة المحظورة ($z \\neq -1$) قبل إدراجه في مجموعة الحلول $S$!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): معادلة من الدرجة الثالثة $P(z) = z^3 - 9z^2 + 27z - 19 = 0$ والمثلث المتساوي الأضلاع</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر في $\\mathbb{C}$ الحدودية $P(z) = z^3 - 9z^2 + 27z - 19$.<br/>
                      <b>1.</b> احسب $P(1)$، ثم حدّد الأعداد الحقيقية $a, b, c$ بحيث $P(z) = (z - 1)(a z^2 + bz + c)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> حل في $\\mathbb{C}$ المعادلة $P(z) = 0$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> لتكن $A(1)$ و$B(4 + i\\sqrt{3})$ و$C(4 - i\\sqrt{3})$ صور الحلول. بيّن أن المثلث $ABC$ <b>متساوي الأضلاع</b>! <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. التعميل والمطابقة (0.75 ن):</b> $P(1) = 1 - 9 + 27 - 19 = 0$. بالنشر نجد $a = 1$، $c = 19$، ومعامل $z^2$ هو $b - 1 = -9 \\implies b = -8$ (نتحقق من $z$: $19 - (-8) = 27$). إذن <b>$P(z) = (z - 1)(z^2 - 8z + 19)$</b>.</p>
                      <p><b>2. الحل في $\\mathbb{C}$ (0.75 ن):</b> $z - 1 = 0 \\implies z_0 = 1$ أو $z^2 - 8z + 19 = 0$.<br/>
                      • $\\Delta = (-8)^2 - 4(1)(19) = 64 - 76 = -12 \\lt 0 \\implies$ حلان مترافقان:<br/>
                      $$z_1 = \\frac{8 + 2i\\sqrt{3}}{2} = 4 + i\\sqrt{3}, \\qquad z_2 = 4 - i\\sqrt{3}$$
                      • مجموعة الحلول: $S = \\left\\{1,\\; 4 + i\\sqrt{3},\\; 4 - i\\sqrt{3}\\right\\}$.</p>
                      <p><b>3. طبيعة المثلث $ABC$ (0.50 ن):</b><br/>
                      $\\frac{z_B - z_A}{z_C - z_A} = \\frac{3 + i\\sqrt{3}}{3 - i\\sqrt{3}} = \\frac{(3 + i\\sqrt{3})^2}{9 + 3} = \\frac{6 + 6i\\sqrt{3}}{12} = \\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = e^{i\\frac{\\pi}{3}}$.<br/>
                      وبما أن <b>$\\left|\\frac{z_B - z_A}{z_C - z_A}\\right| = 1$</b> و<b>$\\arg\\left(\\frac{z_B - z_A}{z_C - z_A}\\right) \\equiv \\frac{\\pi}{3}\\;[2\\pi]$</b> فإن المثلث $ABC$ متساوي الأضلاع!</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): المعادلة الوسيطية $z^2 - 2(1 + \\cos\\theta)z + 2(1 + \\cos\\theta) = 0$ والشكل الأسي للحلين</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      ليكن $\\theta \\in ]0, \\pi[$. نعتبر في $\\mathbb{C}$ المعادلة $(E_\\theta):\\; z^2 - 2(1 + \\cos\\theta)z + 2(1 + \\cos\\theta) = 0$.<br/>
                      <b>1.</b> احسب المميز $\\Delta$ واكتبه على شكل $-4\\sin^2\\theta$، ثم حدّد حلي $(E_\\theta)$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> اكتب الحلين على الشكل الأسي بدلالة $\\theta$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب $\\Delta$ والحلين (0.75 ن):</b><br/>
                      $$\\Delta = 4(1 + \\cos\\theta)^2 - 8(1 + \\cos\\theta) = 4(1 + \\cos\\theta)(1 + \\cos\\theta - 2) = 4(\\cos^2\\theta - 1) = -4\\sin^2\\theta$$
                      لأن $\\theta \\in ]0, \\pi[$ لدينا $\\sin\\theta \\gt 0 \\implies \\Delta = (2i\\sin\\theta)^2 \\lt 0$، ومنه الحلان:<br/>
                      $$z_1 = (1 + \\cos\\theta) + i\\sin\\theta = 1 + e^{i\\theta}, \\qquad z_2 = (1 + \\cos\\theta) - i\\sin\\theta = 1 + e^{-i\\theta}$$</p>
                      <p><b>2. الشكل الأسي للحلين (0.75 ن):</b><br/>
                      بالتعميل بزاوية المنتصف: $z_1 = 2\\cos\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}$ و$z_2 = 2\\cos\\left(\\frac{\\theta}{2}\\right)e^{-i\\frac{\\theta}{2}}$. وبما أن $\\frac{\\theta}{2} \\in ]0, \\frac{\\pi}{2}[$ فإن <b>$2\\cos(\\frac{\\theta}{2}) \\gt 0$</b>، فالشكلان الأسّيان صحيحان وموجبا المعيار!</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">معادلة من الدرجة الرابعة $z^4 + 2 z^2 + 4 = 0$ في $\\mathbb{C}$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    حل في المجموعة $\\mathbb{C}$ المعادلة $(E):\\; z^4 + 2 z^2 + 4 = 0$ بوضع $Z = z^2$، ثم اكتب الحلول الأربعة على <b>الشكل الأسي</b>!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• نضع $Z = z^2$ فتصبح المعادلة $Z^2 + 2Z + 4 = 0$؛ مميزها $\\Delta = 4 - 16 = -12 \\lt 0$.<br/>
                      • حلّا $Z$ هما: $Z_1 = -1 + i\\sqrt{3} = 2\\,e^{i\\frac{2\\pi}{3}}$ و$Z_2 = -1 - i\\sqrt{3} = 2\\,e^{-i\\frac{2\\pi}{3}}$.<br/>
                      • بكتابة $z = r e^{i\\theta}$ ($r \\gt 0$) في $z^2 = r^2 e^{i2\\theta} = 2 e^{\\pm i\\frac{2\\pi}{3}}$ نحصل على $r = \\sqrt{2}$ و$2\\theta \\equiv \\pm\\frac{2\\pi}{3} \\;[2\\pi] \\implies \\theta \\equiv \\pm\\frac{\\pi}{3}\\;[\\pi]$.<br/>
                      • إذن الحلول الأربعة على الشكل الأسي هي:<br/>
                      $$S = \\left\\{\\sqrt{2}\\,e^{i\\frac{\\pi}{3}},\\; \\sqrt{2}\\,e^{-i\\frac{2\\pi}{3}},\\; \\sqrt{2}\\,e^{-i\\frac{\\pi}{3}},\\; \\sqrt{2}\\,e^{i\\frac{2\\pi}{3}}\\right\\}$$</p>
                    </div>
                  </details>
                </div>
              </div>

`);
