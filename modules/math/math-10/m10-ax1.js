window.EulerAcademy.registerAxis('math-10', 'm10-ax1', `

              <div class="space-y-6">
                <!-- 1. Core Definition via Antiderivatives & Fundamental Properties -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. تعريف التكامل بالدوال الأصلية والخاصيات الأساسية (الخطانية، شال، الترتيب، والقيمة المتوسطة)</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 97 إلى 99 و 103</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">⚡ أ) تعريف التكامل والدوال الأصلية المعتادة:</b>
                      • لتكن $f$ دالة متصلة على مجال $I$، و$F$ دالة أصلية لها على $I$. لكل $a, b \\in I$:<br/>
                      $$\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)$$
                      • <b>خصائص فورية:</b> المتغير $x$ صامت ($\\int_a^b f(x)\\,dx = \\int_a^b f(t)\\,dt$)؛ $\\int_a^a f(x)\\,dx = 0$؛ وقلب الحدين يعكس الإشارة: <b>$\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$</b>.<br/>
                      • <b>ترسانة الدوال الأصلية السريعة ($2\\text{BAC PC}$):</b><br/>
                      — $\\int_a^b u'(x)[u(x)]^r\\,dx = \\left[\\frac{[u(x)]^{r+1}}{r+1}\\right]_a^b$ ($r \\in \\mathbb{Q}\\setminus\\{-1\\}$).<br/>
                      — $\\int_a^b \\frac{u'(x)}{u(x)}\\,dx = \\big[\\ln|u(x)|\\big]_a^b$، و$\\int_a^b u'(x)e^{u(x)}\\,dx = \\big[e^{u(x)}\\big]_a^b$.<br/>
                      — $\\int_a^b \\frac{u'(x)}{\\sqrt{u(x)}}\\,dx = \\big[2\\sqrt{u(x)}\\big]_a^b$، مع تذكر إخطاط $\\cos^2 x = \\frac{1+\\cos(2x)}{2}$ و$\\sin^2 x = \\frac{1-\\cos(2x)}{2}$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">📐 ب) الخطانية، علاقة شال، الترتيب، والقيمة المتوسطة:</b>
                      • <b>الخطانية:</b> $\\int_a^b (\\alpha f(x) + \\beta g(x))\\,dx = \\alpha \\int_a^b f(x)\\,dx + \\beta \\int_a^b g(x)\\,dx$.<br/>
                      • <b>علاقة شال (Chasles):</b> لكل $a, b, c \\in I$: $\\int_a^b f(x)\\,dx = \\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx$ <i>(تُفرض عند تكامل $|u(x)|$ أو دالة مقطّعة)</i>.<br/>
                      • <b>الترتيب والإيجابية (بشرط $a \\le b$):</b><br/>
                      — إذا كان $f(x) \\ge 0$ على $[a, b]$ فإن $\\int_a^b f(x)\\,dx \\ge 0$.<br/>
                      — إذا كان $f(x) \\le g(x)$ على $[a, b]$ فإن $\\int_a^b f(x)\\,dx \\le \\int_a^b g(x)\\,dx$، ومنه $\\left|\\int_a^b f(x)\\,dx\\right| \\le \\int_a^b |f(x)|\\,dx$.<br/>
                      • <b>القيمة المتوسطة وتأطيرها ($a \\lt b$):</b> القيمة المتوسطة هي $\\mu = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$؛ وإذا كان $m \\le f(x) \\le M$ على $[a, b]$ فإن:<br/>
                      $$m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a)$$ وتتحقق $\\exists\\,c \\in [a,b]$ بحيث $f(c) = \\mu$.
                      <span class="block mt-1 text-[11px] text-amber-300">📌 <b>حدود المقرر (2BAC PC):</b> تقنية تغيير المتغير (Changement de variable) والدوال المعرّفة بـ $F(x)=\\int_a^x f(t)\\,dt$ خاصة بمسلك SM فقط.</span>
                    </div>
                  </div>

                  <!-- SVG Diagram: Chasles Signed Area & Mean Value Theorem Bounds -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardIntegralSignedAreaAndMeanValue">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📊 التأويل الهندسي: إشارة التكامل وعلاقة شال ($\\int_a^c f + \\int_c^b f$) مقابل القيمة المتوسطة $\\mu$ وتأطير $m \\le f \\le M$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\text{Signed Area} (\\text{Chasles}) \\& \\text{Mean Value Bounds}$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM10Ax1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Signed Area & Chasles -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="172" y="29" fill="#67e8f9" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Chasles &amp; Signe de l'integrale</text>

                        <line x1="34" y1="145" x2="318" y2="145" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM10Ax1)"/>
                        <line x1="44" y1="208" x2="44" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM10Ax1)"/>
                        <foreignObject x="268" y="148.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="-12" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                        <!-- Positive & Negative shaded regions -->
                        <polygon points="62.8,145.0 62.8,145.0 68.7,136.7 74.6,128.7 80.4,121.1 86.3,113.9 92.2,107.4 98.1,101.6 104.0,96.6 109.8,92.5 115.7,89.3 121.6,87.1 127.5,85.9 133.4,85.7 139.2,86.5 145.1,88.2 151.0,90.9 156.9,94.5 162.8,98.8 168.6,103.8 174.5,109.5 180.4,115.6 186.3,122.2 192.2,129.0 198.0,136.0 203.9,143.0 205.6,145.0" fill="rgba(34,211,238,0.20)" />
                        <polygon points="205.6,145.0 209.8,149.9 215.7,156.7 221.6,163.1 227.4,169.2 233.3,174.7 239.2,179.6 245.1,183.9 251.0,187.5 256.8,190.3 262.7,192.2 268.6,193.4 274.5,193.7 280.4,193.2 286.2,191.9 292.1,189.9 298.0,187.1 298.0,145.0" fill="rgba(244,63,94,0.22)" />

                        <line x1="298" y1="145" x2="298" y2="187.1" stroke="#fb7185" stroke-width="1.2" stroke-dasharray="3,2"/>
                        <polyline points="62.8,145.0 68.7,136.7 74.6,128.7 80.4,121.1 86.3,113.9 92.2,107.4 98.1,101.6 104.0,96.6 109.8,92.5 115.7,89.3 121.6,87.1 127.5,85.9 133.4,85.7 139.2,86.5 145.1,88.2 151.0,90.9 156.9,94.5 162.8,98.8 168.6,103.8 174.5,109.5 180.4,115.6 186.3,122.2 192.2,129.0 198.0,136.0 203.9,143.0 209.8,149.9 215.7,156.7 221.6,163.1 227.4,169.2 233.3,174.7 239.2,179.6 245.1,183.9 251.0,187.5 256.8,190.3 262.7,192.2 268.6,193.4 274.5,193.7 280.4,193.2 286.2,191.9 292.1,189.9 298.0,187.1" fill="none" stroke="#22d3ee" stroke-width="2.4"/>

                        <circle cx="62.8" cy="145" r="2.8" fill="#22d3ee"/>
                        <circle cx="205.6" cy="145" r="3" fill="#fbbf24"/>
                        <circle cx="298" cy="145" r="2.8" fill="#fb7185"/>
                        <foreignObject x="23" y="148.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="a"></div></foreignObject>
                        <foreignObject x="157" y="148.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="c"></div></foreignObject>
                        <foreignObject x="258" y="126.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="b"></div></foreignObject>
                        <foreignObject x="89" y="113.1" width="88.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="+Aire ( \\gt 0)"></div></foreignObject>
                        <foreignObject x="218" y="164.1" width="88.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="-Aire ( \\lt 0)"></div></foreignObject>
                        <foreignObject x="51" y="207.1" width="242.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.2px;" data-svg-math="\\int_{a }^{b} f = \\int_{a }^{c} f + \\int_{c }^{b} f"></div></foreignObject>

                        <!-- Right Panel: Mean Value & Framing m <= f <= M -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <text x="508" y="29" fill="#6ee7b7" font-size="9.5" font-weight="bold" font-family="monospace" text-anchor="middle">Valeur moyenne &amp; Encadrement [m, M]</text>

                        <line x1="372" y1="196" x2="654" y2="196" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM10Ax1)"/>
                        <line x1="382" y1="206" x2="382" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM10Ax1)"/>
                        <foreignObject x="604" y="199.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="326" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                        <!-- Mean value rectangle mu * (b - a) -->
                        <rect x="407.2" y="105.8" width="218.4" height="90.2" fill="rgba(251,191,36,0.12)" stroke="none"/>
                        <!-- Bounds m, mu, M -->
                        <line x1="382" y1="84.1" x2="625.6" y2="84.1" stroke="#fb7185" stroke-width="1.2" stroke-dasharray="4,3"/>
                        <line x1="382" y1="105.8" x2="625.6" y2="105.8" stroke="#fbbf24" stroke-width="1.6" stroke-dasharray="5,3"/>
                        <line x1="382" y1="131.8" x2="625.6" y2="131.8" stroke="#34d399" stroke-width="1.2" stroke-dasharray="4,3"/>
                        <foreignObject x="327" y="76.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#fda4af;font-size:8.16px;font-weight:700;" data-svg-math="M"></div></foreignObject>
                        <text x="377" y="109" fill="#fde68a" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">mu</text>
                        <foreignObject x="327" y="124.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="m"></div></foreignObject>

                        <!-- Vertical guides a, c, b -->
                        <line x1="407.2" y1="127.8" x2="407.2" y2="196" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <line x1="548.8" y1="105.8" x2="548.8" y2="196" stroke="#fbbf24" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <line x1="625.6" y1="131.4" x2="625.6" y2="196" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>

                        <polyline points="407.2,127.8 413.3,122.9 419.3,118.0 425.4,113.2 431.5,108.6 437.5,104.2 443.6,100.1 449.7,96.4 455.7,93.1 461.8,90.2 467.9,87.9 473.9,86.1 480.0,84.9 486.1,84.2 492.1,84.1 498.2,84.6 504.3,85.5 510.3,87.0 516.4,89.0 522.5,91.3 528.5,94.0 534.6,97.1 540.7,100.3 546.7,103.7 552.8,107.2 558.9,110.8 564.9,114.2 571.0,117.6 577.1,120.7 583.1,123.6 589.2,126.1 595.3,128.2 601.3,129.9 607.4,131.1 613.5,131.7 619.5,131.8 625.6,131.4" fill="none" stroke="#34d399" stroke-width="2.4"/>
                        <circle cx="548.8" cy="105.8" r="3.4" fill="#fbbf24"/>

                        <foreignObject x="367" y="198.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="a"></div></foreignObject>
                        <foreignObject x="509" y="198.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="c"></div></foreignObject>
                        <foreignObject x="586" y="198.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="b"></div></foreignObject>
                        <foreignObject x="564" y="85.8" width="64.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="f(c)=\\mu"></div></foreignObject>
                        <foreignObject x="421" y="155.1" width="114.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.87px;font-weight:700;" data-svg-math="\\mu (b-a) = Int f"></div></foreignObject>
                        <foreignObject x="397.5" y="211.1" width="221.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.02px;" data-svg-math="m(b-a) \\le \\int_{a }^{b} f(x)dx \\le M(b-a)"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في حساب التكامل والترتيب (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">تحقق من $a \\le b$ ومن وجود $u'(x)$ قبل المكاملة!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. نسيان شرط $a \\le b$ في الترتيب والإيجابية:</b>
                      إذا كان $f(x) \\ge 0$ على $[1, 3]$، فإن $\\int_1^3 f(x)\\,dx \\ge 0$ لكن <b>$\\int_3^1 f(x)\\,dx \\le 0$</b>! اكتب دائماً في التبرير: «بما أن $a \\le b$ و$f(x) \\le g(x)$ لكل $x \\in [a,b]$» وإلا خُصمت نقطة الترتيب.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. إغفال القيمة المطلقة في $\\ln|u(x)|$:</b>
                      عندما تكون $u(x) \\lt 0$ على $[a, b]$ (مثل $\\int_{-2}^{-1} \\frac{1}{x}\\,dx = [\\ln|x|]_{-2}^{-1} = -\\ln 2$)، فإن كتابة $[\\ln x]_{-2}^{-1}$ خطأ فادح يُلغي الجواب لأنه غير معرف في $\\mathbb{R}$!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ توزيع التكامل على الجداء أو الخارج:</b>
                      التكامل يحترم الجمع والضرب في عدد ثابت فقط (الخطانية)، ولا يساوي أبداً جداء التكاملين! قسّم المقامات من الشكل $\\frac{P(x)}{ax+b}$ أو ابحث عن بنية مركبة مثل $\\frac{u'}{u}$ أو $u' e^u$ أو أخطِط الدوال المثلثية.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. القيمة المطلقة داخل التكامل ونقص مشتقة المركب:</b>
                      في $\\int_a^b |u(x)|\\,dx$ ندرس إشارة $u(x)$ على $[a,b]$ ونفصل عند الانعدام بعلاقة شال. وفي $\\int_0^1 x\\,e^{-x^2}dx$ لا تنس الضرب في $-\\frac{1}{2}$ لموازنة مشتقة $-x^2$ وهي $-2x$!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): الخطانية، علاقة شال في القيمة المطلقة، والتفكيك الكسري</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      احسب التكاملات الثلاثة التالية مع إبراز الدوال الأصلية المستعملة:<br/>
                      <b>1.</b> $I_1 = \\int_0^{\\ln 2} \\frac{e^x}{1 + e^x}\\,dx + \\int_0^1 \\frac{x}{\\sqrt{x^2 + 3}}\\,dx$ <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> $I_2 = \\int_{-1}^2 |e^x - 1|\\,dx$ <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> $I_3 = \\int_0^1 \\frac{x + 2}{x + 1}\\,dx$ <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. حساب $I_1$ (0.75 ن):</b><br/>
                      • $\\int_0^{\\ln 2} \\frac{e^x}{1+e^x}\\,dx = \\big[\\ln(1+e^x)\\big]_0^{\\ln 2} = \\ln(1+2) - \\ln(1+1) = \\ln\\left(\\frac{3}{2}\\right)$.<br/>
                      • $\\frac{x}{\\sqrt{x^2+3}} = \\frac{1}{2}\\cdot\\frac{2x}{\\sqrt{x^2+3}} \\implies \\int_0^1 \\frac{x}{\\sqrt{x^2+3}}\\,dx = \\big[\\sqrt{x^2+3}\\big]_0^1 = \\sqrt{4} - \\sqrt{3} = 2 - \\sqrt{3}$.<br/>
                      • إذن: <b>$I_1 = 2 - \\sqrt{3} + \\ln\\left(\\frac{3}{2}\\right)$</b>.</p>
                      <p><b>2. حساب $I_2$ بعلاقة شال (0.75 ن):</b><br/>
                      على $[-1, 0]$ لدينا $e^x - 1 \\le 0 \\implies |e^x - 1| = 1 - e^x$؛ وعلى $[0, 2]$ لدينا $e^x - 1 \\ge 0 \\implies |e^x - 1| = e^x - 1$.<br/>
                      $I_2 = \\int_{-1}^0 (1 - e^x)\\,dx + \\int_0^2 (e^x - 1)\\,dx = \\big[x - e^x\\big]_{-1}^0 + \\big[e^x - x\\big]_0^2 = \\big(-1 - (-1 - e^{-1})\\big) + \\big((e^2 - 2) - 1\\big) = \\mathbf{e^2 + e^{-1} - 3}$.</p>
                      <p><b>3. تفكيك $I_3$ (0.50 ن):</b><br/>
                      لكل $x \\in [0, 1]$: $\\frac{x+2}{x+1} = \\frac{(x+1)+1}{x+1} = 1 + \\frac{1}{x+1}$. ومنه <b>$I_3 = \\big[x + \\ln(x+1)\\big]_0^1 = 1 + \\ln 2$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): الترتيب، القيمة المتوسطة، وحصر متتالية تكاملية $J_n$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      لكل $n \\in \\mathbb{N}^*$ نضع: $J_n = \\int_0^1 \\frac{x^n}{1 + x^2}\\,dx$.<br/>
                      <b>1.</b> حدّد رتابة المتتالية $(J_n)$ وبيّن أنها متقاربة. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> أطر $\\frac{x^n}{1 + x^2}$ على $[0, 1]$، ثم استنتج تأطيراً لـ $J_n$ ونهايتها $\\lim_{n\\to+\\infty} J_n$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> احسب $J_1$ واستنتج القيمة المتوسطة $\\mu$ للدالة $f(x) = \\frac{x}{1+x^2}$ على $[0, 1]$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الرتابة والتقارب (0.75 ن):</b><br/>
                      • بالخطانية: $J_{n+1} - J_n = \\int_0^1 \\frac{x^n(x - 1)}{1 + x^2}\\,dx$. لكل $x \\in [0, 1]$ لدينا $x^n \\ge 0$ و$x - 1 \\le 0$ و$1 + x^2 \\gt 0$، وبما أن $0 \\le 1$ فإن $J_{n+1} - J_n \\le 0$، إذن $(J_n)$ <b>تناقصية</b>.<br/>
                      • ولكون $\\frac{x^n}{1+x^2} \\ge 0$ على $[0, 1]$ و$0 \\le 1$، فإن $J_n \\ge 0$؛ فهي تناقصية ومصغورة بـ $0$، ومنه $(J_n)$ <b>متقاربة</b>.</p>
                      <p><b>2. الحصر والنهاية (0.75 ن):</b><br/>
                      • لكل $x \\in [0, 1]$: $1 \\le 1 + x^2 \\le 2 \\implies \\frac{1}{2} \\le \\frac{1}{1+x^2} \\le 1 \\implies \\frac{1}{2}x^n \\le \\frac{x^n}{1+x^2} \\le x^n$ (لأن $x^n \\ge 0$).<br/>
                      • بتكامل الأطراف على $[0, 1]$ ($0 \\le 1$): $\\frac{1}{2}\\left[\\frac{x^{n+1}}{n+1}\\right]_0^1 \\le J_n \\le \\left[\\frac{x^{n+1}}{n+1}\\right]_0^1 \\implies$ <b>$\\frac{1}{2(n+1)} \\le J_n \\le \\frac{1}{n+1}$</b>.<br/>
                      • بما أن $\\lim_{n\\to+\\infty}\\frac{1}{2(n+1)} = \\lim_{n\\to+\\infty}\\frac{1}{n+1} = 0$، فبمصداق الدركيين: <b>$\\lim_{n\\to+\\infty} J_n = 0$</b>.</p>
                      <p><b>3. $J_1$ والقيمة المتوسطة (0.50 ن):</b><br/>
                      $J_1 = \\int_0^1 \\frac{x}{1+x^2}\\,dx = \\frac{1}{2}\\big[\\ln(1+x^2)\\big]_0^1 = \\frac{1}{2}\\ln 2$، والقيمة المتوسطة على $[0, 1]$ هي <b>$\\mu = \\frac{1}{1-0} J_1 = \\frac{1}{2}\\ln 2$</b>.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">توظيف الخطانية في زوجي تكاملات مرتبطين ($I$ و $J$)!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نعتبر التكاملين: $J = \\int_0^{\\ln 2} \\frac{1}{e^x + 1}\\,dx$ و $I = \\int_0^{\\ln 2} \\frac{e^{2x}}{e^x + 1}\\,dx$.<br/>
                    1. احسب $J$ بالخطانية بعد كتابة $\\frac{1}{e^x + 1} = 1 - \\frac{e^x}{e^x + 1}$.<br/>
                    2. احسب $I - J$ بالخطانية، ثم استنتج القيمة المضبوطة للتكامل <b>$I$</b>.
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p><b>1.</b> $J = \\int_0^{\\ln 2}\\left(1 - \\frac{e^x}{e^x+1}\\right)dx = \\big[x - \\ln(e^x + 1)\\big]_0^{\\ln 2} = (\\ln 2 - \\ln 3) - (0 - \\ln 2) = 2\\ln 2 - \\ln 3 = \\ln\\left(\\frac{4}{3}\\right)$.<br/>
                      <b>2.</b> $I - J = \\int_0^{\\ln 2} \\frac{e^{2x} - 1}{e^x + 1}\\,dx = \\int_0^{\\ln 2} \\frac{(e^x - 1)(e^x + 1)}{e^x + 1}\\,dx = \\int_0^{\\ln 2}(e^x - 1)\\,dx = \\big[e^x - x\\big]_0^{\\ln 2} = (2 - \\ln 2) - 1 = 1 - \\ln 2$.<br/>
                      <b>3.</b> بالجمع نجد: <b>$I = J + (1 - \\ln 2) = (2\\ln 2 - \\ln 3) + 1 - \\ln 2 = 1 + \\ln\\left(\\frac{2}{3}\\right)$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
