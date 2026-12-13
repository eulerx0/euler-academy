window.EulerAcademy.registerAxis('math-10', 'm10-ax3', `

              <div class="space-y-6">
                <!-- 1. Area Between Two Curves & Volume of Revolution Around (Ox) -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. حساب المساحات المستوية وحجوم مجسمات الدوران حول محور الأفاصيل $(Ox)$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — فقرات 101 و 102</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">📐 أ) مساحة حيز مستوٍ (Calcul d’aires):</b>
                      لتكن $f$ و$g$ دالتين متصلتين على قطعة $[a, b]$ ($a \\le b$) في معلم متعامد $(O, \\vec{i}, \\vec{j})$:<br/>
                      • <b>المساحة بين $(C_f)$ ومحور الأفاصيل و$x=a, x=b$:</b><br/>
                      $$\\mathcal{A} = \\left(\\int_a^b |f(x)|\\,dx\\right) \\cdot \\text{u.a}$$
                      • <b>المساحة بين المنحنيين $(C_f)$ و$(C_g)$ و$x=a, x=b$:</b><br/>
                      $$\\mathcal{A} = \\left(\\int_a^b |f(x) - g(x)|\\,dx\\right) \\cdot \\text{u.a}$$
                      حيث وحدة المساحة هي <b>$\\text{u.a} = \\|\\vec{i}\\| \\times \\|\\vec{j}\\|$</b>.<br/>
                      • <b>إزالة القيمة المطلقة (الوضع النسبي):</b> ندرس إشارة $f(x) - g(x)$ على $[a, b]$: حيث يكون $(C_f)$ فوق $(C_g)$ نأخذ $f - g$، وعندما يتقاطعان في $c \\in ]a, b[$ نقسّم بعلاقة شال: $\\int_a^c + \\int_c^b$.
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🌀 ب) حجم مجسم الدوران حول $(Ox)$ (Volume de révolution):</b>
                      لتكن $f$ دالة متصلة على $[a, b]$ ($a \\le b$). حجم المجسم المولّد بدوران قوس المنحنى $(C_f)$ دورة كاملة حول محور الأفاصيل $(Ox)$ في معلم متعامد $(O, \\vec{i}, \\vec{j}, \\vec{k})$ هو:<br/>
                      $$V = \\left(\\pi \\int_a^b \\big(f(x)\\big)^2\\,dx\\right) \\cdot \\text{u.v}$$
                      حيث وحدة الحجم هي <b>$\\text{u.v} = \\|\\vec{i}\\| \\times \\|\\vec{j}\\| \\times \\|\\vec{k}\\|$</b>.<br/>
                      • <b>الأفكار الجوهرية في الامتحان الوطني:</b><br/>
                      — لا تنس عامل <b>$\\pi$</b> خارج التكامل ولا <b>مربع الدالة $(f(x))^2$</b> داخله.<br/>
                      — إذا كانت $f(x) = \\sqrt{u(x)}$ يزول الجذر المربع تلقائياً: $(f(x))^2 = u(x)$.<br/>
                      — في $\\cos^2 x$ و$\\sin^2 x$ أخطِط دائماً: $\\cos^2 x = \\frac{1+\\cos(2x)}{2}$؛ وفي $x\\,e^x$ أو $\\ln x$ نطبق IPP على $(f(x))^2$.
                    </div>
                  </div>

                  <!-- SVG Diagram: Area Between Two Curves & 3D Solid of Revolution Discs -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardAreaBetweenCurvesAndSolidRevolution">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📏 التمثيل الهندسي: المساحة المحصورة بين $C_f$ و$C_g$ (بتقاطع $c$) وتوليد الحجم بالأقراص الدوارة $\\pi[f(x)]^2$ حول $(Ox)$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\text{Aire entre} \\mathcal{C}_f, Cg \\& \\text{Solide de revolution} (\\mathrm{Ox})$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM10Ax3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                          </marker>
                        </defs>

                        <!-- Left Panel: Area Between Cf and Cg -->
                        <rect x="12" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="53.5" y="16.8" width="237.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Aire} = Int |f(x) - g(x)|dx . u.a"></div></foreignObject>

                        <line x1="34" y1="192" x2="318" y2="192" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM10Ax3)"/>
                        <line x1="46" y1="204" x2="46" y2="42" stroke="#475569" stroke-width="1.3" marker-end="url(#arrM10Ax3)"/>
                        <foreignObject x="268" y="195.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="x"></div></foreignObject>
                        <foreignObject x="-12" y="37.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#67e8f9;font-size:8.16px;font-weight:700;" data-svg-math="y"></div></foreignObject>

                        <!-- Shaded areas -->
                        <polygon points="73.6,101.3 79.1,99.6 84.6,98.0 90.2,96.5 95.7,95.1 101.2,93.8 106.7,92.6 112.2,91.6 117.8,90.7 123.3,90.0 128.8,89.4 134.3,89.0 139.8,88.7 145.4,88.6 150.9,88.7 156.4,88.9 161.9,89.3 167.4,89.9 173.0,90.6 178.5,91.5 184.0,92.5 189.5,93.6 195.0,94.9 200.6,96.3 201.3,96.5 201.3,96.5 200.6,96.9 195.0,99.2 189.5,101.6 184.0,104.0 178.5,106.4 173.0,108.8 167.4,111.1 161.9,113.5 156.4,115.9 150.9,118.3 145.4,120.6 139.8,123.0 134.3,125.4 128.8,127.8 123.3,130.1 117.8,132.5 112.2,134.9 106.7,137.3 101.2,139.6 95.7,142.0 90.2,144.4 84.6,146.8 79.1,149.1 73.6,151.5" fill="rgba(34,211,238,0.22)" />
                        <polygon points="201.3,96.5 206.1,94.5 211.6,92.1 217.1,89.7 222.6,87.4 228.2,85.0 233.7,82.6 239.2,80.2 244.7,77.9 250.2,75.5 255.8,73.1 261.3,70.7 266.8,68.4 272.3,66.0 277.8,63.6 283.4,61.2 288.9,58.9 294.4,56.5 294.4,126.0 288.9,124.5 283.4,123.0 277.8,121.4 272.3,119.7 266.8,117.9 261.3,116.1 255.8,114.2 250.2,112.3 244.7,110.4 239.2,108.5 233.7,106.6 228.2,104.7 222.6,102.9 217.1,101.1 211.6,99.4 206.1,97.8 201.3,96.5" fill="rgba(251,191,36,0.22)" />

                        <!-- Vertical guides a, c, b -->
                        <line x1="73.6" y1="101.3" x2="73.6" y2="192" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>
                        <line x1="201.3" y1="96.5" x2="201.3" y2="192" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4,3"/>
                        <line x1="294.4" y1="56.5" x2="294.4" y2="192" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3,2"/>

                        <!-- Curves Cf and Cg -->
                        <polyline points="73.6,101.3 79.1,99.6 84.6,98.0 90.2,96.5 95.7,95.1 101.2,93.8 106.7,92.6 112.2,91.6 117.8,90.7 123.3,90.0 128.8,89.4 134.3,89.0 139.8,88.7 145.4,88.6 150.9,88.7 156.4,88.9 161.9,89.3 167.4,89.9 173.0,90.6 178.5,91.5 184.0,92.5 189.5,93.6 195.0,94.9 200.6,96.3 206.1,97.8 211.6,99.4 217.1,101.1 222.6,102.9 228.2,104.7 233.7,106.6 239.2,108.5 244.7,110.4 250.2,112.3 255.8,114.2 261.3,116.1 266.8,117.9 272.3,119.7 277.8,121.4 283.4,123.0 288.9,124.5 294.4,126.0" fill="none" stroke="#22d3ee" stroke-width="2.4"/>
                        <polyline points="73.6,151.5 79.1,149.1 84.6,146.8 90.2,144.4 95.7,142.0 101.2,139.6 106.7,137.3 112.2,134.9 117.8,132.5 123.3,130.1 128.8,127.8 134.3,125.4 139.8,123.0 145.4,120.6 150.9,118.3 156.4,115.9 161.9,113.5 167.4,111.1 173.0,108.8 178.5,106.4 184.0,104.0 189.5,101.6 195.0,99.2 200.6,96.9 206.1,94.5 211.6,92.1 217.1,89.7 222.6,87.4 228.2,85.0 233.7,82.6 239.2,80.2 244.7,77.9 250.2,75.5 255.8,73.1 261.3,70.7 266.8,68.4 272.3,66.0 277.8,63.6 283.4,61.2 288.9,58.9 294.4,56.5" fill="none" stroke="#fbbf24" stroke-width="2.2"/>
                        <circle cx="201.3" cy="96.5" r="3.4" fill="#ffffff" stroke="#fbbf24" stroke-width="1.5"/>

                        <text x="140" y="79" fill="#67e8f9" font-size="8.6" font-weight="bold" font-family="monospace" text-anchor="middle">Cf</text>
                        <text x="278" y="51" fill="#fde68a" font-size="8.6" font-weight="bold" font-family="monospace" text-anchor="middle">Cg</text>
                        <foreignObject x="90" y="103.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#a5f3fc;font-size:7.68px;font-weight:700;" data-svg-math="f - g"></div></foreignObject>
                        <foreignObject x="216" y="85.8" width="80.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fef08a;font-size:7.68px;font-weight:700;" data-svg-math="g - f"></div></foreignObject>
                        <foreignObject x="34" y="194.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="a"></div></foreignObject>
                        <foreignObject x="161" y="194.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="c"></div></foreignObject>
                        <foreignObject x="254" y="194.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="b"></div></foreignObject>
                        <foreignObject x="27" y="211.8" width="290.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.49px;" data-svg-math="u.a = \\|\\vec{i}\\| x \\|\\vec{j}\\| \\;\\mid\\; \\text{Split} at c if \\mathcal{C}_f \\text{crosses} Cg"></div></foreignObject>

                        <!-- Right Panel: Solid of Revolution Around (Ox) -->
                        <rect x="348" y="12" width="320" height="220" rx="10" fill="rgba(15,23,42,0.72)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="354" y="13.4" width="308.0" height="23" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.55px;font-weight:700;" data-svg-math="\\text{Volume} V = \\pi . \\int_{a }^{b} [f(x)]^{2} dx . u.v"></div></foreignObject>

                        <!-- 3D Volume Silhouette -->
                        <polygon points="410.0,99.7 418.2,97.3 426.3,95.0 434.5,92.8 442.7,90.7 450.8,88.7 459.0,87.0 467.2,85.4 475.3,84.0 483.5,82.8 491.7,81.8 499.8,81.0 508.0,80.4 516.2,80.1 524.3,80.0 532.5,80.1 540.7,80.5 548.8,81.1 557.0,81.9 565.2,82.9 573.3,84.1 581.5,85.5 589.7,87.1 597.8,88.9 606.0,90.9 606.0,161.1 597.8,163.1 589.7,164.9 581.5,166.5 573.3,167.9 565.2,169.1 557.0,170.1 548.8,170.9 540.7,171.5 532.5,171.9 524.3,172.0 516.2,171.9 508.0,171.6 499.8,171.0 491.7,170.2 483.5,169.2 475.3,168.0 467.2,166.6 459.0,165.0 450.8,163.3 442.7,161.3 434.5,159.2 426.3,157.0 418.2,154.7 410.0,152.3" fill="rgba(16,185,129,0.14)" stroke="none"/>

                        <!-- Rotation Axis (Ox) -->
                        <line x1="376" y1="126" x2="648" y2="126" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#arrM10Ax3)"/>
                        <foreignObject x="652" y="119.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="\\mathrm{Ox}"></div></foreignObject>

                        <!-- Disc ellipses at a=410, mid=508, b=606 -->
                        <ellipse cx="410" cy="126" rx="9" ry="26.3" fill="rgba(16,185,129,0.15)" stroke="#34d399" stroke-width="1.3"/>
                        <ellipse cx="508" cy="126" rx="13" ry="45.6" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="1.6"/>
                        <ellipse cx="606" cy="126" rx="11" ry="35.1" fill="rgba(16,185,129,0.18)" stroke="#34d399" stroke-width="1.4"/>
                        <!-- Radius vertical segment at x=508 -->
                        <line x1="508" y1="126" x2="508" y2="80.4" stroke="#fde68a" stroke-width="1.5"/>

                        <!-- Top curve y=f(x) and reflected bottom boundary -->
                        <polyline points="410.0,99.7 418.2,97.3 426.3,95.0 434.5,92.8 442.7,90.7 450.8,88.7 459.0,87.0 467.2,85.4 475.3,84.0 483.5,82.8 491.7,81.8 499.8,81.0 508.0,80.4 516.2,80.1 524.3,80.0 532.5,80.1 540.7,80.5 548.8,81.1 557.0,81.9 565.2,82.9 573.3,84.1 581.5,85.5 589.7,87.1 597.8,88.9 606.0,90.9" fill="none" stroke="#34d399" stroke-width="2.4"/>
                        <polyline points="410.0,152.3 418.2,154.7 426.3,157.0 434.5,159.2 442.7,161.3 450.8,163.3 459.0,165.0 467.2,166.6 475.3,168.0 483.5,169.2 491.7,170.2 499.8,171.0 508.0,171.6 516.2,171.9 524.3,172.0 532.5,171.9 540.7,171.5 548.8,170.9 557.0,170.1 565.2,169.1 573.3,167.9 581.5,166.5 589.7,164.9 597.8,163.1 606.0,161.1" fill="none" stroke="#10b981" stroke-width="1.4" stroke-dasharray="4,3"/>

                        <foreignObject x="490" y="56.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.26px;font-weight:700;" data-svg-math="y = f(x)"></div></foreignObject>
                        <foreignObject x="514" y="95.8" width="70.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:7.68px;font-weight:700;" data-svg-math="r=|f(x)|"></div></foreignObject>
                        <foreignObject x="370" y="180.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="x=a"></div></foreignObject>
                        <foreignObject x="454.5" y="180.8" width="107.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:7.78px;font-weight:700;" data-svg-math="S = \\pi [f(x)]^{2}"></div></foreignObject>
                        <foreignObject x="566" y="180.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.16px;font-weight:700;" data-svg-math="x=b"></div></foreignObject>
                        <foreignObject x="403" y="209.8" width="210.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:7.49px;" data-svg-math="u.v = \\|\\vec{i}\\| x \\|\\vec{j}\\| x \\|\\vec{k}\\| (cm^{3})"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في حساب المساحات والحجوم (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">راقب $\\text{u.a}$ و$\\text{u.v}$ ولا تنس $\\pi$ والقيمة المطلقة!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. فخ وحدة الرسم $\\text{u.a}$ و$\\text{u.v}$:</b>
                      إذا أعطاك المعطى «في معلم متعامد ممنظم وحدته $2\\text{ cm}$»، فإن $\\|\\vec{i}\\|=\\|\\vec{j}\\|=2\\text{ cm}$، لذا <b>$\\text{u.a} = 2 \\times 2 = 4\\text{ cm}^2$</b> (وليس $2\\text{ cm}^2$!) وفي الحجم <b>$\\text{u.v} = 2^3 = 8\\text{ cm}^3$</b>! اكتب دائماً حساب $\\text{u.a}$ أو $\\text{u.v}$ صراحة قبل الضرب.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. إهمال القيمة المطلقة والوضع النسبي على $[a, b]$:</b>
                      كتابة $\\mathcal{A} = \\int_a^b (f(x)-g(x))\\,dx$ قد تعطي مساحة سالبة أو تقضم جزءاً متقاطعاً! ادرس إشارة $f(x)-g(x)$ أولاً؛ وإذا وجدت نقطة تقاطع $c \\in ]a,b[$ فجزاؤك الإجباري تقسيم التكامل بعلاقة شال.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. الخلط بين $\\int (f(x))^2 dx$ و$\\left(\\int f(x)dx\\right)^2$:</b>
                      في صيغة الحجم نربّع الدالة <b>داخل التكامل</b> أولاً ($\\pi\\int_a^b [f(x)]^2 dx$)، ولا نربع قيمة التكامل أبداً! كما يُشترط عدم نسيان الثابتة $\\pi$ التي تُضيع ثلث تنقيط السؤال في الوطني.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. نسيان النشر قبل التكامل أو نسيان الوحدة الهندسية في الجواب:</b>
                      في مربع مجموع مثل $(e^x - 1)^2$، انشر إلى $e^{2x} - 2e^x + 1$ ولا تكامل القوس كمركب مرفوع للأس $2$ لأن $u'=e^x$ غائبة! واختم دوماً النتيجة بـ $\\text{cm}^2$ أو $\\text{cm}^3$ (أو $\\text{u.a}$ / $\\text{u.v}$).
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (د. الرياح): مساحة حيز محصور بين منحنيين متقاطعين مع المكاملة بالأجزاء ووحدة $2\\text{ cm}$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في معلم متعامد ممنظم $(O, \\vec{i}, \\vec{j})$ حيث $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$، نعتبر الدالتين المعرفتين على $[0, 2]$ بـ:<br/>
                      $f(x) = x\\,e^{-x}$ و $g(x) = x^2\\,e^{-x}$.<br/>
                      <b>1.</b> ادرس الوضع النسبي للمنحنيين $(C_f)$ و$(C_g)$ على القطعة $[0, 2]$. <span class="text-emerald-400 font-mono">(0.50 ن)</span><br/>
                      <b>2.</b> باستعمال المكاملة بالأجزاء، احسب التكامل $\\int_0^1 (x - x^2)e^{-x}\\,dx$، ثم استنتج بـ $\\text{cm}^2$ مساحة الحيز المحصور بين $(C_f)$ و$(C_g)$ والمستقيمين $x=0$ و$x=2$. <span class="text-emerald-400 font-mono">(1.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الوضع النسبي على $[0, 2]$ (0.50 ن):</b><br/>
                      لكل $x \\in [0, 2]$: $f(x) - g(x) = x(1 - x)e^{-x}$ وبما أن $x \\ge 0$ و$e^{-x} \\gt 0$:<br/>
                      • على $[0, 1]$: $1 - x \\ge 0 \\implies f(x) \\ge g(x)$ إذن $(C_f)$ <b>فوق</b> $(C_g)$.<br/>
                      • على $[1, 2]$: $1 - x \\le 0 \\implies f(x) \\le g(x)$ إذن $(C_f)$ <b>تحت</b> $(C_g)$، ويتقاطعان عند $x = 1$ (وعند $x=0$).</p>
                      <p><b>2. المكاملة بالأجزاء وحساب المساحة $\\mathcal{A}$ (1.50 ن):</b><br/>
                      • لتحديد أصلية لـ $(x - x^2)e^{-x}$ نطبق المكاملة بالأجزاء مرتين: في الأولى نضع $u(x) = x - x^2$ ($u'(x) = 1 - 2x$) و$v'(x) = e^{-x}$ ($v(x) = -e^{-x}$):<br/>
                      $\\int_a^b (x - x^2)e^{-x}\\,dx = \\big[-(x - x^2)e^{-x}\\big]_a^b + \\int_a^b (1 - 2x)e^{-x}\\,dx$.<br/>
                      في الثانية نضع $u_1(x) = 1 - 2x$ ($u_1'(x) = -2$) و$v_1'(x) = e^{-x}$ ($v_1(x) = -e^{-x}$):<br/>
                      $\\int_a^b (1 - 2x)e^{-x}\\,dx = \\big[-(1 - 2x)e^{-x}\\big]_a^b - 2\\int_a^b e^{-x}\\,dx = \\big[-(1 - 2x)e^{-x} + 2e^{-x}\\big]_a^b = \\big[(2x + 1)e^{-x}\\big]_a^b$.<br/>
                      بالجمع نحصل على الدالة الأصلية <b>$F(x) = (x^2 + x + 1)e^{-x}$</b>، ومنه:<br/>
                      — على $[0, 1]$: $I_1 = \\int_0^1 (x - x^2)e^{-x}\\,dx = F(1) - F(0) = 3e^{-1} - 1$.<br/>
                      — على $[1, 2]$: $I_2 = \\int_1^2 (x^2 - x)e^{-x}\\,dx = -\\big(F(2) - F(1)\\big) = 3e^{-1} - 7e^{-2}$.<br/>
                      • وحدة المساحة هي $\\text{u.a} = 2\\text{ cm} \\times 2\\text{ cm} = 4\\text{ cm}^2$. بعلاقة شال:<br/>
                      $\\mathcal{A} = (I_1 + I_2)\\cdot\\text{u.a} = \\big((3e^{-1}-1)+(3e^{-1}-7e^{-2})\\big)\\times 4 = \\mathbf{4\\left(6e^{-1} - 7e^{-2} - 1\\right)\\text{ cm}^2}$.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (وطني): حجم مجسم الدوران حول $(Ox)$ بالإخطاط المثلثي وبالجذر المربع ($\\text{u.v} = 8\\text{ cm}^3$)</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      في معلم متعامد ممنظم بالفضاء $(O, \\vec{i}, \\vec{j}, \\vec{k})$ وحدته $\\|\\vec{i}\\| = \\|\\vec{j}\\| = \\|\\vec{k}\\| = 2\\text{ cm}$، احسب بـ $\\text{cm}^3$:<br/>
                      <b>1.</b> حجم المجسم $V_1$ المولّد بدوران منحنى $f(x) = \\cos x$ حول $(Ox)$ على $\\left[0, \\frac{\\pi}{2}\\right]$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> حجم المجسم $V_2$ المولّد بدوران منحنى $h(x) = \\sqrt{1 + \\frac{1}{x}}$ حول $(Ox)$ على $[1, e]$. <span class="text-emerald-400 font-mono">(1.00 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p>وحدة الحجم في الحالتين هي <b>$\\text{u.v} = 2 \\times 2 \\times 2 = 8\\text{ cm}^3$</b>.<br/>
                      <b>1. حساب $V_1$ باستعمال الإخطاط (1.00 ن):</b><br/>
                      $V_1 = \\left(\\pi \\int_0^{\\pi/2} \\cos^2 x\\,dx\\right)\\cdot\\text{u.v}$. باستعمال $\\cos^2 x = \\frac{1 + \\cos(2x)}{2}$:<br/>
                      $\\int_0^{\\pi/2} \\cos^2 x\\,dx = \\frac{1}{2}\\left[x + \\frac{1}{2}\\sin(2x)\\right]_0^{\\pi/2} = \\frac{1}{2}\\left(\\frac{\\pi}{2} + 0\\right) = \\frac{\\pi}{4}$.<br/>
                      ومنه: $V_1 = \\left(\\pi \\cdot \\frac{\\pi}{4}\\right) \\times 8 = \\mathbf{2\\pi^2\\text{ cm}^3}$.</p>
                      <p><b>2. حساب $V_2$ بتبسيط الجذر المربع (1.00 ن):</b><br/>
                      $h$ متصلة على $[1, e]$ و$(h(x))^2 = 1 + \\frac{1}{x}$. إذن:<br/>
                      $V_2 = \\left(\\pi \\int_1^e \\left(1 + \\frac{1}{x}\\right)dx\\right)\\cdot\\text{u.v} = \\pi\\big[x + \\ln x\\big]_1^e \\times 8 = 8\\pi\\big((e + 1) - (1 + 0)\\big) = \\mathbf{8\\pi e\\text{ cm}^3}$.</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تطبيق مشترك للمساحة (معلم غير ممنظم) وحجم الدوران للدالة $\\ln x$!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    نعتبر على $[1, e]$ الدالة $f(x) = \\ln x$.<br/>
                    1. في معلم متعامد (غير ممنظم!) حيث $\\|\\vec{i}\\| = 1\\text{ cm}$ و$\\|\\vec{j}\\| = 2\\text{ cm}$، احسب بـ $\\text{cm}^2$ مساحة الحيز المحصور بين $(C_f)$ ومحور الأفاصيل و$x=1$ و$x=e$.<br/>
                    2. استنتج بالمكاملة بالأجزاء حجم المجسم المولّد بدوران $(C_f)$ حول $(Ox)$ على $[1, e]$ علماً أن $\\text{u.v} = 1\\text{ cm}^3$.
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p><b>1. حساب المساحة $\\mathcal{A}$:</b> على $[1, e]$ لدينا $\\ln x \\ge 0$ ووحدة المساحة $\\text{u.a} = 1\\text{ cm}\\times 2\\text{ cm} = 2\\text{ cm}^2$.<br/>
                      وبما أن أصلية $\\ln x$ على $[1, e]$ هي $x\\ln x - x$، فإن $\\int_1^e \\ln x\\,dx = (e - e) - (0 - 1) = 1$. إذن <b>$\\mathcal{A} = 1 \\times 2 = 2\\text{ cm}^2$</b>.</p>
                      <p><b>2. حساب حجم الدوران $V$:</b> نحتاج لحساب $K = \\int_1^e (\\ln x)^2\\,dx$ بالمكاملة بالأجزاء:<br/>
                      نضع $u(x) = (\\ln x)^2$ ($u'(x) = \\frac{2\\ln x}{x}$) و$v'(x) = 1$ ($v(x) = x$).<br/>
                      $K = \\big[x(\\ln x)^2\\big]_1^e - \\int_1^e x\\cdot\\frac{2\\ln x}{x}\\,dx = (e\\cdot 1 - 0) - 2\\int_1^e \\ln x\\,dx = e - 2(1) = e - 2$.<br/>
                      إذن حجم مجسم الدوران هو: <b>$V = \\pi (e - 2)\\text{ cm}^3$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
