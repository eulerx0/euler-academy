window.EulerAcademy.registerAxis('math-08', 'm08-ax3', `

              <div class="space-y-6">
                <!-- 1. Complex Form of Translation, Homothety & Rotation (2BAC PC) -->
                <div class="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 text-xs font-bold">1. الكتابة العقدية للتحويلات النقطية الاعتيادية والتعرف عليها انطلاقاً من $z' = a z + b$</span>
                    <span class="text-xs text-slate-400 font-mono">الإطار المرجعي 2BAC PC — بنود 2.4.5 و2.4.6</span>
                  </div>

                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-200 leading-relaxed mb-4">
                    <div class="bg-slate-950 p-4 rounded-xl border border-cyan-500/30">
                      <b class="text-cyan-400 text-sm block mb-1.5">🔄 أ) التعريف الهندسي والكتابة العقدية للتحويلات الثلاثة:</b>
                      لتكن $M(z)$ نقطة وصورتها $M'(z')$ في المستوى العقدي $(O;\\vec{u},\\vec{v})$، والنقطة الثابتة $\\Omega(\\omega)$:<br/>
                      1) <b>الإزاحة $T_{\\vec{u}}$</b> ذات المتجهة $\\vec{u}(b)$: $\\overrightarrow{MM'} = \\vec{u} \\iff$:<br/>
                      $$z' = z + b$$
                      2) <b>التحاكي $h(\\Omega, k)$</b> ذو المركز $\\Omega(\\omega)$ والنسبة $k \\in \\mathbb{R}^* \\setminus \\{1\\}$: $\\overrightarrow{\\Omega M'} = k\\overrightarrow{\\Omega M} \\iff$:<br/>
                      $$z' - \\omega = k(z - \\omega) \\qquad \\Longleftrightarrow \\qquad z' = k z + (1-k)\\omega$$
                      (ملاحظة: من أجل $k = -1$ نحصل على <b>التماثل المركزي</b> $S_\\Omega$: $z' = -z + 2\\omega$).<br/>
                      3) <b>الدوران $R(\\Omega, \\theta)$</b> ذو المركز $\\Omega(\\omega)$ والزاوية $\\theta$:
                      $$\\begin{cases} \\Omega M' = \\Omega M \\\\ (\\widehat{\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega M'}}) \\equiv \\theta \\;[2\\pi] \\end{cases} \\iff \\mathbf{z' - \\omega = e^{i\\theta}(z - \\omega)}$$
                    </div>

                    <div class="bg-slate-950 p-4 rounded-xl border border-emerald-500/30">
                      <b class="text-emerald-400 text-sm block mb-1.5">🔍 ب) خوارزمية التعرف على التحويل $F: z' = a z + b$ (حصرية لـ 2BAC PC):</b>
                      لتحديد طبيعة التحويل المعرّف بـ $z' = az + b$ ($a \\in \\mathbb{C}^*$) وعناصره المميزة دون حفظٍ أعمى:<br/>
                      • <b>إذا كان $a = 1$:</b> التحويل <b>إزاحة</b> متجهتها $\\vec{u}(b)$.<br/>
                      • <b>إذا كان $a \\in \\mathbb{R}^* \\setminus \\{1\\}$ ($a = k$):</b> التحويل <b>تحاكٍ</b> نسبته $k = a$ ومركزه النقطة الصامدة $\\Omega(\\omega = \\frac{b}{1-k})$.<br/>
                      • <b>إذا كان $|a| = 1$ و$a \\neq 1$:</b> نكتب $a = e^{i\\theta}$؛ فالتحويل <b>دوران</b> زاويته $\\theta \\equiv \\arg(a)\\;[2\\pi]$ ومركزه النقطة الصامدة الوحيدة $\\Omega$ التي تحقق:<br/>
                      $$\\omega = a\\omega + b \\implies \\omega = \\frac{b}{1 - a}$$
                      • <b>تنبيه المقرر الرسمي:</b> التشابه المباشر العام ($|a| \\neq 1$ و$a \\notin \\mathbb{R}$) <b>خارج المقرر الأساسي لـ 2BAC PC</b>.<br/>
                      • <b>التأويل الهندسي للدوران:</b> إذا كانت $M' = R(\\Omega, \\frac{\\pi}{2})(M)$ فـ$\\Omega MM'$ قائم ومتساوي الساقين؛ وإذا كانت $\\theta = \\pm\\frac{\\pi}{3}$ فـ$\\Omega MM'$ متساوي الأضلاع!
                    </div>
                  </div>

                  <!-- SVG Diagram: 3 Panels for Translation, Homothety & Rotation -->
                  <div class="my-4 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 sm:p-4" id="svgCardComplexTransforms">
                    <div class="text-xs font-bold text-slate-300 mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span>📐 التمثيل الهندسي للتحويلات الاعتيادية الثلاثة: الإزاحة $T_{\\vec{u}}$، التحاكي $h(\\Omega, k)$، والدوران $R(\\Omega, \\theta)$</span>
                      <span class="text-[11px] text-cyan-400" dir="ltr">$\\dot{z}=z+b \\;\\mid\\; \\dot{z}-w=k(z-w) \\;\\mid\\; \\dot{z}-w=e^(i.\\theta )(z-w)$</span>
                    </div>
                    <div class="bg-[#050811] rounded-xl border border-slate-800/80 p-2 sm:p-3">
                      <svg direction="ltr" style="direction: ltr;" viewBox="0 0 680 245" class="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <marker id="arrM8T" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399"/>
                          </marker>
                          <marker id="arrM8H" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#fbbf24"/>
                          </marker>
                          <marker id="arrM8R" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                          </marker>
                        </defs>

                        <!-- Panel 1: Translation -->
                        <rect x="12" y="12" width="212" height="220" rx="10" fill="rgba(15,23,42,0.75)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="45" y="19.8" width="146.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:9.12px;font-weight:700;" data-svg-math="1. \\text{Translation} T_u"></div></foreignObject>
                        <line x1="56" y1="152" x2="178" y2="92" stroke="#34d399" stroke-width="2.4" marker-end="url(#arrM8T)"/>
                        <circle cx="56" cy="152" r="4" fill="#cbd5e1"/>
                        <circle cx="178" cy="92" r="4" fill="#34d399"/>
                        <foreignObject x="16" y="160.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="M(z)"></div></foreignObject>
                        <text x="178" y="80" fill="#6ee7b7" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">M'(z')</text>
                        <foreignObject x="68" y="94.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;font-weight:700;" data-svg-math="u(b)"></div></foreignObject>
                        <foreignObject x="72.5" y="200.4" width="91.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="\\dot{z} = z + b"></div></foreignObject>

                        <!-- Panel 2: Homothety -->
                        <rect x="234" y="12" width="212" height="220" rx="10" fill="rgba(15,23,42,0.75)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="260.5" y="19.8" width="159.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="2. \\text{Homothetie} h(w,k)"></div></foreignObject>
                        <line x1="274" y1="174" x2="400" y2="68" stroke="#fbbf24" stroke-width="2.2" marker-end="url(#arrM8H)"/>
                        <circle cx="274" cy="174" r="4" fill="#f43f5e"/>
                        <circle cx="328" cy="128" r="4" fill="#cbd5e1"/>
                        <circle cx="400" cy="68" r="4" fill="#fbbf24"/>
                        <foreignObject x="236" y="180.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="\\Omega (w)"></div></foreignObject>
                        <foreignObject x="342" y="132.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="M(z)"></div></foreignObject>
                        <text x="392" y="56" fill="#fde68a" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">M'(z')</text>
                        <foreignObject x="256" y="200.4" width="168.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.45px;font-weight:700;" data-svg-math="\\dot{z}-w = k(z-w) [k \\in \\mathbb{R} \\cdot ]"></div></foreignObject>

                        <!-- Panel 3: Rotation -->
                        <rect x="456" y="12" width="212" height="220" rx="10" fill="rgba(15,23,42,0.75)" stroke="#1e293b" stroke-width="1.2"/>
                        <foreignObject x="476" y="19.8" width="172.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="3. \\text{Rotation} R(w,\\theta )"></div></foreignObject>
                        <!-- Center Omega=(510, 176), R=82, M=(590.8, 161.8), M'=(538.0, 98.9) -->
                        <line x1="510" y1="176" x2="590.8" y2="161.8" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,2"/>
                        <line x1="510" y1="176" x2="538.0" y2="98.9" stroke="#22d3ee" stroke-width="1.8"/>
                        <path d="M 590.8 161.8 A 82 82 0 0 0 538.0 98.9" fill="none" stroke="#22d3ee" stroke-width="2.2" marker-end="url(#arrM8R)"/>
                        <path d="M 539.5 170.8 A 30 30 0 0 0 520.3 147.8" fill="none" stroke="#fbbf24" stroke-width="1.4"/>
                        <foreignObject x="556" y="136.4" width="57.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.64px;font-weight:700;" data-svg-math="\\theta"></div></foreignObject>
                        <circle cx="510" cy="176" r="4" fill="#f43f5e"/>
                        <circle cx="590.8" cy="161.8" r="4" fill="#cbd5e1"/>
                        <circle cx="538.0" cy="98.9" r="4" fill="#22d3ee"/>
                        <foreignObject x="466" y="182.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:8.64px;font-weight:700;" data-svg-math="\\Omega (w)"></div></foreignObject>
                        <foreignObject x="598" y="154.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#cbd5e1;font-size:8.64px;font-weight:700;" data-svg-math="M(z)"></div></foreignObject>
                        <text x="538" y="86" fill="#67e8f9" font-size="9" font-weight="bold" font-family="monospace" text-anchor="middle">M'(z')</text>
                        <foreignObject x="493" y="200.4" width="138.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:8.45px;font-weight:700;" data-svg-math="\\dot{z}-w = e^(it)(z-w)"></div></foreignObject>
                      </svg>
                    </div>
                  </div>
                </div>

                <!-- 2. High-Yield Exam Traps (Dr. Riah Standard) -->
                <div class="bg-rose-950/20 border border-rose-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold">⚠️ 4 فخاخ قاتلة في التحويلات العقدية (معيار د. الرياح)</span>
                    <span class="text-xs text-rose-400 font-mono">انتبه لإشارة الزاوية والمركز والتركيب!</span>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-200 leading-relaxed">
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">1. فخ الخلط بين $z' - \\omega = e^{i\\theta}(z - \\omega)$ وبين الدوران العكسي:</b>
                      صورة $M(z)$ هي $M'(z')$؛ لذا يكون الطرف الأيسر دائماً $z' - \\omega$ والطرف الأيمن $e^{i\\theta}(z - \\omega)$ (بزاوية $+\\theta$ لليسار/عكس عقارب الساعة، أو $-i$ لـ $-\\frac{\\pi}{2}$). عكس الطرفين يعطي مركزاً خاطئاً وزاوية معكوسة!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">2. التمييز السريع بين التحاكي ($k \\lt 0$) والدوران ($\\theta = \\pi$):</b>
                      انتبه لـ $z' = -2z + b$: هنا المعامل $a = -2 \\in \\mathbb{R}^*$, فمعياره $|a|=2 \\neq 1$! هو <b>تحاكٍ نسبته $k = -2$</b> ومركزه $\\frac{b}{3}$ وليس دوراناً. أما $z' = -z + b$ فمعاملها $|{-1}|=1$ فهو <b>التماثل المركزي</b> (أو دوران بزاوية $\\pi$) مركزه $\\frac{b}{2}$.
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">3. فخ الحساب المباشر للمركز $\\omega = \\frac{b}{1-a}$ بدل $\\frac{b}{1+a}$:</b>
                      الأضمن من الحفظ: حل معادلة النقطة الصامدة $z' = z \\iff \\omega = a\\omega + b \\iff (1 - a)\\omega = b \\implies \\omega = \\frac{b}{1 - a}$؛ ولا تنس ضرب البسط والمقام في المرافق لكتابة $\\omega$ جبرياً!
                    </div>
                    <div class="bg-slate-950/85 p-3.5 rounded-xl border border-rose-500/20">
                      <b class="text-rose-300 block mb-1">4. ترتيب التركيب $(R \\circ T)(M) = R(T(M))$ وأثر $h$ على الشعاع:</b>
                      التركيب غير تبادلي ($R \\circ T \\neq T \\circ R$)! نطبق $T$ أولاً ($z_1 = z + b_T$) ثم نعوّض $z_1$ داخل صيغة $R$. وفي صورة دائرة شعاعها $R_0$ بتحاكٍ نسبته $k \\lt 0$، الشعاع الجديد هو <b>$|k| R_0 \\gt 0$</b> وليس $k R_0$!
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
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 1 (كلاسيكي وطني): الكتابات العقدية للدوران والتحاكي والتعرف على تحويل مجهول $z' = a z + b$</h6>
                      <span class="text-[11px] text-slate-400 font-mono">2.00 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      نعتبر النقط $A(2 + 3i)$ و$B(4 + i)$ والمركز $\\Omega(1 + i)$.<br/>
                      <b>1.</b> أوجد الكتابة العقدية للدوران $R(\\Omega, \\frac{\\pi}{2})$، ثم احسب لحق $A' = R(A)$ واستنتج طبيعة المثلث $\\Omega A A'$. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>2.</b> أوجد الكتابة العقدية للتحاكي $h(B, -2)$، واحسب لحق $C = h(A)$ ثم بيّن أن $B, A, C$ مستقيمية. <span class="text-emerald-400 font-mono">(0.75 ن)</span><br/>
                      <b>3.</b> حدّد طبيعة وعناصر التحويل $f$ المعرّف بـ $z' = \\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right)z + 1 - i\\sqrt{3}$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. الدوران $R(\\Omega, \\frac{\\pi}{2})$ والمثلث (0.75 ن):</b><br/>
                      $z' - (1+i) = e^{i\\frac{\\pi}{2}}(z - (1+i)) = i(z - 1 - i) = iz - i + 1 \\implies$ <b>$z' = i z + 2$</b>.<br/>
                      • صورة $A$: $z_{A'} = i(2 + 3i) + 2 = 2i - 3 + 2 = -1 + 2i$.<br/>
                      • بما أن $A' = R(A)$ بزاوية $\\frac{\\pi}{2}$ فإن $\\Omega A' = \\Omega A$ و$(\\widehat{\\overrightarrow{\\Omega A}, \\overrightarrow{\\Omega A'}}) \\equiv \\frac{\\pi}{2}\\;[2\\pi]$، فالمثلث <b>$\\Omega A A'$ قائم ومتساوي الساقين في $\\Omega$</b>.</p>
                      <p><b>2. التحاكي $h(B, -2)$ (0.75 ن):</b><br/>
                      $z' - z_B = -2(z - z_B) \\implies z' = -2z + 3z_B = -2z + 12 + 3i$.<br/>
                      • صورة $A$: $z_C = -2(2 + 3i) + 12 + 3i = 8 - 3i$.<br/>
                      • لدينا $\\frac{z_C - z_B}{z_A - z_B} = -2 \\in \\mathbb{R}^*$ (أو $\\overrightarrow{BC} = -2\\overrightarrow{BA}$)، فالنقط $B, A, C$ مستقيمية.</p>
                      <p><b>3. التعرف على $f$ (0.50 ن):</b><br/>
                      لدينا $a = \\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = e^{i\\frac{\\pi}{3}}$ حيث $|a| = 1$ و$a \\neq 1$؛ إذن $f$ <b>دوران</b> زاويته $\\frac{\\pi}{3}$، ومركزه يحقق:<br/>
                      $\\omega = \\frac{1 - i\\sqrt{3}}{1 - (\\frac{1}{2} + i\\frac{\\sqrt{3}}{2})} = \\frac{1 - i\\sqrt{3}}{\\frac{1}{2}(1 - i\\sqrt{3})} = 2 \\implies$ <b>المركز $G(2)$</b>.</p>
                    </div>
                  </div>

                  <!-- Application 2 -->
                  <div class="bg-slate-950 p-3 sm:p-5 rounded-2xl border border-slate-800">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h6 class="text-xs font-bold text-amber-400">تطبيق 2 (د. الرياح): تركيب إزاحة ودوران ($g = R \\circ T$) وصورة دائرة تحت تحاكٍ سالب النسبة</h6>
                      <span class="text-[11px] text-slate-400 font-mono">1.50 نقطة</span>
                    </div>
                    <p class="text-xs text-slate-300 mb-3 leading-relaxed">
                      لتكن $(\\mathcal{C})$ الدائرة التي مركزها $A(1 + 2i)$ وشعاعها $R_0 = 2$، و$T$ الإزاحة ذات المتجهة $\\vec{u}(-2 + i)$، و$R$ الدوران ذا المركز $O$ والزاوية $-\\frac{\\pi}{2}$.<br/>
                      <b>1.</b> أوجد الكتابة العقدية للمركب $g = R \\circ T$ وحدّد طبيعته وعناصره المميزة، ثم أحسب لحق $A_2 = g(A)$. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                      <b>2.</b> نطبّق بعد $g$ التحاكي $h(O, -\\frac{3}{2})$. استنتج مركز وشعاع الدائرة $(\\mathcal{C}')$ صورة $(\\mathcal{C})$ بالتحويل $h \\circ g$. <span class="text-emerald-400 font-mono">(0.50 ن)</span>
                    </p>
                    <div class="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/20 text-xs text-slate-200 space-y-2.5 leading-relaxed">
                      <p class="font-bold text-cyan-300">💡 عناصر الإجابة النموذجية وسلم التنقيط:</p>
                      <p><b>1. المركب $g = R \\circ T$ وطبيعته وصورة $A$ (1.00 ن):</b><br/>
                      لدينا $T(z) = z - 2 + i$ و$R(z) = e^{-i\\frac{\\pi}{2}} z = -i z$. ومنه:<br/>
                      $$z' = R(T(z)) = -i(z - 2 + i) = -i z + 1 + 2i$$
                      • بما أن $|{-i}| = 1$ و$-i \\neq 1$، فـ$g$ <b>دوران</b> زاويته $-\\frac{\\pi}{2}$، ومركزه يحقق $\\omega(1 + i) = 1 + 2i \\implies \\omega = \\frac{(1 + 2i)(1 - i)}{2} = \\frac{3}{2} + \\frac{1}{2}i$.<br/>
                      • صورة $A$: $z_{A_1} = (1+2i) + (-2+i) = -1 + 3i \\implies$ <b>$z_{A_2} = -i(-1 + 3i) = 3 + i$</b>.</p>
                      <p><b>2. صورة الدائرة $(\\mathcal{C})$ بـ $h \\circ g$ (0.50 ن):</b><br/>
                      يحافظ الدوران $g$ على الشعاع ($R_0 = 2$) وينقل المركز إلى $A_2(3+i)$؛ ثم يضرب $h(O, -\\frac{3}{2})$ اللحق في $-\\frac{3}{2}$ والشعاع في $|{-\\frac{3}{2}}|$:<br/>
                      • مركز $(\\mathcal{C}')$ هو $A'(-\\frac{9}{2} - \\frac{3}{2}i)$ وشعاعها <b>$R' = \\left|-\\frac{3}{2}\\right| \\times 2 = 3$</b>!</p>
                    </div>
                  </div>
                </div>

                <!-- 4. Interactive Auto-Test -->
                <div class="bg-emerald-950/20 border border-emerald-500/30 rounded-2xl p-3.5 sm:p-6">
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold">🎯 التحدي الذاتي السريع (Auto-Évaluation — معيار د. الرياح)</span>
                    <span class="text-xs text-slate-400">تعرّف على تحويل بمعامل $a$ على شكل خارج عقدي!</span>
                  </div>
                  <p class="text-xs text-slate-200 leading-relaxed mb-4">
                    حدّد طبيعة وعناصر التحويل $F$ المعرّف في $\\mathbb{C}$ بالعلاقة: $z' = \\frac{1 + i\\sqrt{3}}{1 - i\\sqrt{3}} z + 3 + i\\sqrt{3}$!
                  </p>
                  <details class="group bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <summary class="cursor-pointer px-4 py-3 text-xs font-bold text-emerald-300 hover:text-emerald-200 flex items-center justify-between select-none">
                      <span>👁️ إظهار / إخفاء الحل البرهاني المفصل</span>
                      <span class="transform transition group-open:rotate-180">▼</span>
                    </summary>
                    <div class="p-4 border-t border-slate-800 text-xs text-slate-300 space-y-2 leading-relaxed">
                      <p>• نبسط المعامل $a = \\frac{1 + i\\sqrt{3}}{1 - i\\sqrt{3}} = \\frac{2\\,e^{i\\frac{\\pi}{3}}}{2\\,e^{-i\\frac{\\pi}{3}}} = e^{i\\frac{2\\pi}{3}} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$.<br/>
                      • بما أن $|a| = 1$ و$a \\neq 1$، فـ$F$ <b>دوران</b> زاويته <b>$\\theta \\equiv \\frac{2\\pi}{3}\\;[2\\pi]$</b>.<br/>
                      • لحق المركز $\\Omega(\\omega)$: $\\omega = \\frac{3 + i\\sqrt{3}}{1 - \\left(-\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right)} = \\frac{3 + i\\sqrt{3}}{\\frac{3}{2} - i\\frac{\\sqrt{3}}{2}} = \\frac{2(3 + i\\sqrt{3})(3 + i\\sqrt{3})}{9 + 3} = \\frac{2(6 + 6i\\sqrt{3})}{12} =$ <b>$1 + i\\sqrt{3}$</b>.</p>
                    </div>
                  </details>
                </div>
              </div>

`);
