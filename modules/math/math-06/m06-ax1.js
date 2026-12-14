window.EulerAcademy.registerAxis('math-06', 'm06-ax1', `

              <div class="space-y-6">
                <!-- 1. Algebraic Form, Operations in C, Conjugate & Modulus -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الكتابة الجبرية $z = a + ib$، العمليات في $\\mathbb{C}$، المرافق $\\bar{z}$، والمعيار $|z| = \\sqrt{z\\bar{z}}$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🔢 أ) الكتابة الجبرية، التساوي، والعمليات:</b>
                      • يُكتب كل عدد عقدي $z \\in \\mathbb{C}$ بكيفية <b>وحيدة</b> على الشكل الجبري:
                      $$z = a + ib \\quad (a,b) \\in \\mathbb{R}^2, \\qquad i^2 = -1$$
                      حيث $a = \\text{Re}(z)$ (الجزء الحقيقي) و$b = \\text{Im}(z)$ (الجزء التخيلي — عدد <b>حقيقي بدون $i$</b>).<br/>
                      • <b>شرط التساوي والانعدام:</b>
                      $$a + ib = a' + ib' \\iff \\begin{cases} a = a' \\\\ b = b' \\end{cases}, \\qquad a + ib = 0 \\iff \\begin{cases} a = 0 \\\\ b = 0 \\end{cases}$$
                      • <b>مقلوب وخارج عددين عقديين ($z_2 \\neq 0$):</b> نضرب البسط والمقام في مرافق المقام $\\overline{z_2}$:<br/>
                      $$\\frac{1}{a+ib} = \\frac{a - ib}{a^2 + b^2}, \\qquad \\frac{z_1}{z_2} = \\frac{z_1 \\overline{z_2}}{|z_2|^2}$$
                      • <b>قوى العدد التخيلي $i$:</b> لكل $k \\in \\mathbb{N}$: $i^{4k}=1$، $i^{4k+1}=i$، $i^{4k+2}=-1$، $i^{4k+3}=-i$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🪞 ب) المرافق $\\bar{z}$ والمعيار $|z|$ (الخاصيات الحاسمة):</b>
                      • <b>المرافق:</b> إذا كان $z = a + ib$ فإن <b>$\\bar{z} = a - ib$</b>. ومن خواصه:<br/>
                      – $\\overline{z_1 + z_2} = \\overline{z_1} + \\overline{z_2}$، $\\overline{z_1 z_2} = \\overline{z_1}\\,\\overline{z_2}$، $\\overline{\\left(\\frac{z_1}{z_2}\\right)} = \\frac{\\overline{z_1}}{\\overline{z_2}}$، و$\\overline{z^n} = (\\bar{z})^n$.<br/>
                      – <b>$z\\bar{z} = a^2 + b^2 \\in \\mathbb{R}_+$</b>، $\\text{Re}(z) = \\frac{z + \\bar{z}}{2}$، و$\\text{Im}(z) = \\frac{z - \\bar{z}}{2i}$.<br/>
                      – <b>المعيار الذهبي:</b> <b>$z \\in \\mathbb{R} \\iff \\bar{z} = z$</b>، و <b>$z \\in i\\mathbb{R} \\iff \\bar{z} = -z$</b>.<br/>
                      • <b>المعيار:</b> <b>$|z| = \\sqrt{a^2 + b^2} = \\sqrt{z\\bar{z}} \\ge 0$</b>:<br/>
                      – $|z| = 0 \\iff z = 0$؛ $|\\bar{z}| = |-z| = |z|$؛ $|z_1 z_2| = |z_1|\\,|z_2|$؛ $|z^n| = |z|^n$؛ $|\\frac{z_1}{z_2}| = \\frac{|z_1|}{|z_2|}$.<br/>
                      – <b>المتفاوتة المثلثية:</b> $|z_1 + z_2| \\le |z_1| + |z_2|$ و$\\big||z_1| - |z_2|\\big| \\le |z_1 - z_2|$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Conjugate Symmetry and Modulus Right Triangle -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardComplexAlgebraicConjugate">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📐 المرافق $\\bar{z}$ كتماثل بالنسبة للمحور الحقيقي ومعيار العدد $|z| = \\sqrt{a^2 + b^2}$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$z = a + ib \\;\\mid\\; z.\\bar{z} = |z|^{2}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 235" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM6Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Complex Plane (O; Re, Im) -->
                        <rect x="12" y="12" width="390" height="210" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <line x1="36" y1="118" x2="386" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#arrM6Ax1)"/>
                        <line x1="116" y1="212" x2="116" y2="24" stroke="#475569" stroke-width="1.5" marker-end="url(#arrM6Ax1)"/>
                        <foreignObject x="326" y="121.1" width="60.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:9.6px;font-weight:700;" data-svg-math="Re(z)"></div></foreignObject>
                        <foreignObject x="46" y="15.1" width="60.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:9.6px;font-weight:700;" data-svg-math="Im(z)"></div></foreignObject>
                        <foreignObject x="54" y="119.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:9.6px;font-weight:700;" data-svg-math="O"></div></foreignObject>

                        <!-- Point M(z = a + ib) at (268, 58) & Right Triangle -->
                        <polygon points="116,118 268,118 268,58" fill="rgba(34,211,238,0.10)"/>
                        <line x1="116" y1="118" x2="268" y2="58" stroke="#22d3ee" stroke-width="2.5"/>
                        <line x1="268" y1="58" x2="268" y2="178" stroke="#fbbf24" stroke-width="1.3" stroke-dasharray="4,3"/>
                        <line x1="116" y1="58" x2="268" y2="58" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,3"/>
                        <circle cx="268" cy="58" r="5" fill="#22d3ee"/>
                        <foreignObject x="278" y="49.1" width="114.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="M(z = a + ib)"></div></foreignObject>
                        <text x="184" y="76" fill="#67e8f9" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">|z|</text>

                        <!-- Point M'(z_bar = a - ib) at (268, 178) -->
                        <line x1="116" y1="118" x2="268" y2="178" stroke="#34d399" stroke-width="2" stroke-dasharray="5,3"/>
                        <line x1="116" y1="178" x2="268" y2="178" stroke="#475569" stroke-width="1.1" stroke-dasharray="3,3"/>
                        <circle cx="268" cy="178" r="5" fill="#34d399"/>
                        <foreignObject x="278" y="169.1" width="148.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="M'(\\bar{z} = a - ib)"></div></foreignObject>

                        <!-- Axis coordinates a, b, -b -->
                        <foreignObject x="228" y="120.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="a"></div></foreignObject>
                        <foreignObject x="56" y="49.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#cbd5e1;font-size:9.6px;font-weight:700;" data-svg-math="b"></div></foreignObject>
                        <foreignObject x="56" y="169.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="-b"></div></foreignObject>
                        <text x="336" y="106" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">Sym. axe reel</text>

                        <!-- Right Panel: Core Algebraic & Conjugate Rules -->
                        <rect x="414" y="12" width="254" height="210" rx="10" fill="rgba(15,23,42,0.85)" stroke="#334155" stroke-width="1.3"/>
                        <text x="541" y="36" fill="#fde68a" font-size="10.5" font-weight="bold" font-family="monospace" text-anchor="middle">Criteres sans calcul</text>
                        <line x1="428" y1="48" x2="654" y2="48" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="451" y="63.1" width="180.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="z \\in \\mathbb{R} \\iff \\bar{z} = z"></div></foreignObject>
                        <foreignObject x="448" y="89.1" width="186.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="z \\in i\\mathbb{R} \\iff \\bar{z} = -z"></div></foreignObject>
                        <line x1="428" y1="120" x2="654" y2="120" stroke="#334155" stroke-width="1"/>
                        <foreignObject x="427.5" y="135.1" width="227.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="|z|^{2} = z . \\bar{z} = a^{2} + b^{2}"></div></foreignObject>
                        <foreignObject x="458" y="163.8" width="166.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;" data-svg-math="Re(z) = (z + \\bar{z})/2"></div></foreignObject>
                        <foreignObject x="448.5" y="189.8" width="185.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:9.12px;" data-svg-math="Im(z) = (z - \\bar{z})/(2i)"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. Classic National Exam Traps -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ ركن الفخاخ الكلاسيكية في الوطني (Pièges Classiques — معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">فخاخ الجزء التخيلي والمعيار ومجموعة النقط</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1️⃣ فخ «قول أن $\\text{Im}(3 + 5i) = 5i$!»</b>
                      الجزء التخيلي للعدد العقدي $z = a + ib$ هو <b>العدد الحقيقي $b$ وحده</b> (أي $\\text{Im}(3 + 5i) = 5 \\in \\mathbb{R}$ وليس $5i$!). نفس الشيء: $z^2 \\neq |z|^2$ عموماً لأن $z^2$ عدد عقدي بينما $|z|^2 = z\\bar{z} \\ge 0$ حقيقي!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2️⃣ فخ «حساب $|a + ib|$ بتعويض $i$ داخل الجذر $\\sqrt{a^2 + (ib)^2}$!»</b>
                      خطأ قاتل! المعيار هو $|z| = \\sqrt{a^2 + b^2}$ وليس $\\sqrt{a^2 - b^2}$؛ ومثال ذلك $|1 + i| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ و$|3i| = 3$.
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3️⃣ فخ «نسيان إقصاء نقطة انعدام المقام في مجموعة النقط!»</b>
                      عند تحديد مجموعة النقط $M(z)$ بحيث $Z = \\frac{z - 2i}{z + 1} \\in \\mathbb{R}$، الشرط المكافئ هو <b>$\\text{Im}(Z) = 0$ مع $z \\neq -1$</b>؛ إذا كانت النقطة $A(-1)$ تنتمي إلى المستقيم المحصّل وجب الإعلان عن استثنائها بصراحة: المستقيم محروماً من $A$!
                    </div>
                    <div class="bg-slate-950 p-4 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4️⃣ فخ «النشر الثقيل لـ $(x+iy)$ حين يكفي استغلال خواص $|\\cdot|$ و $\\bar{z}$!»</b>
                      لحساب $\\left|\\frac{(1-i\\sqrt{3})^5}{(1+i)^4}\\right|$ لا تنشر القوى! استعمل فوراً $\\frac{|1-i\\sqrt{3}|^5}{|1+i|^4} = \\frac{2^5}{(\\sqrt{2})^4} = \\frac{32}{4} = 8$!
                    </div>
                  </div>
                </div>

                <!-- 3. Worked National-Grade Applications -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-bold">2. تطبيقان نموذجيان محرران بسلم التنقيط (معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400 font-mono">المنهجية الكاملة 20/20</span>
                  </div>

                  <!-- Application 1 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800 mb-5">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): معادلة تمزج $z$ و$\\bar{z}$، الشكل الجبري لخارج، وتوظيف خواص المعيار</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> حل في المجموعة $\\mathbb{C}$ المعادلة: $(E):\\quad 2z + i\\bar{z} = 5 + 4i$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> نضع $u = \\frac{1 - i\\sqrt{3}}{1 + i}$. اكتب $u$ على الشكل الجبري، ثم احسب $|u|$ بطريقتين مختلفتين. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حل المعادلة $(E)$ باستعمال الشكل الجبري $z = x + iy$ مع $(x,y)\\in\\mathbb{R}^2$ (1.00 ن):</b><br/>
                      $$2(x + iy) + i(x - iy) = 5 + 4i \\iff (2x + y) + i(x + 2y) = 5 + 4i$$
                      بمساواة الجزءين الحقيقيين والتخيليين:
                      $$\\begin{cases} 2x + y = 5 \\\\ x + 2y = 4 \\end{cases} \\iff \\begin{cases} y = 5 - 2x \\\\ x + 2(5 - 2x) = 4 \\end{cases} \\iff \\begin{cases} x = 2 \\\\ y = 1 \\end{cases}$$
                      إذن مجموعة حلول المعادلة $(E)$ هي: <b>$S = \\{2 + i\\}$</b>.</p>
                      <p><b>2. الشكل الجبري لـ $u$ ومعياره بطريقتين (1.00 ن):</b><br/>
                      • بالضرب في مرافق المقام $1 - i$:
                      $$u = \\frac{(1 - i\\sqrt{3})(1 - i)}{(1 + i)(1 - i)} = \\frac{1 - i - i\\sqrt{3} + i^2\\sqrt{3}}{1^2 + 1^2} = \\frac{1 - \\sqrt{3}}{2} - i\\frac{1 + \\sqrt{3}}{2}$$
                      • <b>المعيار بالطريقة 1 (خاصية الخارج):</b> $|u| = \\frac{|1 - i\\sqrt{3}|}{|1 + i|} = \\frac{\\sqrt{1 + 3}}{\\sqrt{1 + 1}} = \\frac{2}{\\sqrt{2}} = \\sqrt{2}$.<br/>
                      • <b>المعيار بالطريقة 2 (من الشكل الجبري):</b> $|u| = \\sqrt{\\left(\\frac{1-\\sqrt{3}}{2}\\right)^2 + \\left(\\frac{1+\\sqrt{3}}{2}\\right)^2} = \\sqrt{\\frac{(1 - 2\\sqrt{3} + 3) + (1 + 2\\sqrt{3} + 3)}{4}} = \\sqrt{\\frac{8}{4}} = \\sqrt{2}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2: مجموعة النقط المحققة لـ $Z \\in \\mathbb{R}$ وعلاقة معيار بتعميل ذكي</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      <b>1.</b> لكل عدد عقدي $z = x + iy \\neq -1$ ($(x,y)\\in\\mathbb{R}^2$)، نضع $Z = \\frac{z - 2i}{z + 1}$. حدّد مجموعة النقط $M(z)$ بحيث يكون $Z \\in \\mathbb{R}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> حدّد مجموعة النقط $M(z)$ بحيث: $|(1 + i)z - 3 + i| = 2\\sqrt{2}$. <span class="text-emerald-400 font-mono">(0.75 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. مجموعة النقط بحيث $Z \\in \\mathbb{R}$ (0.75 ن):</b><br/>
                      $$Z = \\frac{[x + i(y - 2)][(x + 1) - iy]}{(x + 1)^2 + y^2} = \\frac{[x(x + 1) + y(y - 2)] + i[(y - 2)(x + 1) - xy]}{(x + 1)^2 + y^2}$$
                      لدينا $Z \\in \\mathbb{R} \\iff \\text{Im}(Z) = 0$ مع $(x,y) \\neq (-1, 0)$:<br/>
                      $(y - 2)(x + 1) - xy = 0 \\iff xy + y - 2x - 2 - xy = 0 \\iff -2x + y - 2 = 0 \\iff y = 2x + 2$.<br/>
                      وبما أن إحداثيي $A(-1, 0)$ تحقق $2(-1) + 2 = 0$، فإن المجموعة هي <b>المستقيم ذو المعادلة $y = 2x + 2$ محروماً من النقطة $A(-1, 0)$</b>.</p>
                      <p><b>2. تعميل المعامل $(1+i)$ داخل المعيار (0.75 ن):</b><br/>
                      $$|(1 + i)z - 3 + i| = |1 + i| \\cdot \\left|z - \\frac{3 - i}{1 + i}\\right| = 2\\sqrt{2}$$
                      وبما أن $|1 + i| = \\sqrt{2}$ و$\\frac{3 - i}{1 + i} = \\frac{(3 - i)(1 - i)}{2} = \\frac{2 - 4i}{2} = 1 - 2i$:<br/>
                      $$\\sqrt{2}\\,|z - (1 - 2i)| = 2\\sqrt{2} \\iff |z - (1 - 2i)| = 2$$
                      وهي <b>الدائرة التي مركزها $\\Omega(1 - 2i)$ وشعاعها $R = 2$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">برهان المرافق المجرد ($\\bar{z} = -z$) وقوى $(1+i)^{20}$</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    1) ليكن $z \\in \\mathbb{C} \\setminus \\{-1\\}$ بحيث $|z| = 1$. بيّن <b>دون اللجوء إلى الكتابة الجبرية $x+iy$</b> أن العدد $Z = \\frac{z - 1}{z + 1}$ تخيلي صرف ($Z \\in i\\mathbb{R}$).<br/>
                    2) احسب الشكل الجبري للعدد $(1 + i)^{20}$.
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p><b>1. برهان أن $Z \\in i\\mathbb{R}$ عبر المرافق فقط:</b><br/>
                      بما أن $|z| = 1$ فإن $z\\bar{z} = |z|^2 = 1 \\implies \\bar{z} = \\frac{1}{z}$. نحسب $\\bar{Z}$:<br/>
                      $$\\bar{Z} = \\overline{\\left(\\frac{z - 1}{z + 1}\\right)} = \\frac{\\bar{z} - 1}{\\bar{z} + 1} = \\frac{\\frac{1}{z} - 1}{\\frac{1}{z} + 1} = \\frac{1 - z}{1 + z} = -\\frac{z - 1}{z + 1} = -Z$$
                      إذن <b>$\\bar{Z} = -Z$</b>، ومنه $Z \\in i\\mathbb{R}$!</p>
                      <p><b>2. حساب $(1 + i)^{20}$:</b><br/>
                      نعلم أن $(1 + i)^2 = 1 + 2i + i^2 = 2i$. ومنه:<br/>
                      $$(1 + i)^{20} = \\left[(1 + i)^2\\right]^{10} = (2i)^{10} = 2^{10} \\cdot i^{4\\times 2 + 2} = 1024 \\times (-1) = -1024$$</p>
                    </div>
                  </details>
                </div>
              </div>

`);
