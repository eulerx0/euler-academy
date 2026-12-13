window.EulerAcademy.registerExam('phys-06', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°6 Physique (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°6 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°6 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في ثنائي القطب RC (تجميع المكثفات، المعادلة التفاضلية بـ $u_C(0)\\neq 0$، الاستخطاط، والحصيلة الطاقية)
              </h3>
            </div>
            <div class="flex items-center gap-3">
              <span class="px-3.5 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400 font-bold">
                المدة: ساعتان (2h00)
              </span>
              <span class="px-3.5 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold">
                النقطة: 20.00 / 20
              </span>
            </div>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">
            <b>توجيهات منهجية (2BAC PC):</b> تُمثَّل التوترات دائماً في <b>اصطلاح مستقبل</b> للمكثف والموصلات الأومية ما لم يُنص على خلاف ذلك، مع إجبارية التحويل إلى وحدات النظام العالمي ($\\text{F}, \\Omega, \\text{V}, \\text{A}, \\text{s}, \\text{J}$) عند كل تطبيق عددي.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): الشحن بمولد مؤمثل للتيار وتجميع المكثفات تحت توتر مرتفع</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                <b>الجزء الأول (2.50 ن):</b> نشحن مكثفاً سعته $C_1$ بدئياً فارغاً بواسطة مولد مؤمثل يعطي تياراً شدته ثابتة $I_0 = 0.40\\text{ mA}$، فيبلغ التوتر بين مربطيه القيمة $u_C = 8.0\\text{ V}$ عند اللحظة $t = 5.0\\text{ s}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>مثّل تبيانة المكثف في اصطلاح مستقبل مع توضيح منحى $i$ وسهم $u_C$ وإشارة شحنتَي لبوسيه، ثم أثبت العلاقة $u_C(t) = \\frac{I_0}{C_1}\\,t$. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                <li>استنتج قيمة السعة $C_1$ بالميكروفاراد ($\\mu\\text{F}$)، ثم احسب الشحنة $q$ والطاقة الكهربائية المخزونة $E_e$ عند اللحظة $t = 5.0\\text{ s}$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>نركب مكثفاً ثانياً $C_2$ مع $C_1$ للحصول على مكثف مكافئ سعته $C_{\\text{éq}} = 150\\;\\mu\\text{F}$. هل يجب تركيبه على التوالي أم على التوازي؟ احسب $C_2$. <span class="font-mono text-cyan-400 text-[11px]">(0.75 ن)</span></li>
                <li><b>الجزء الثاني (2.00 ن):</b> نركب مكثفين $C_a = 10.0\\;\\mu\\text{F}$ و $C_b = 15.0\\;\\mu\\text{F}$ (توتر الانهيار لكل منهما $U_{\\max} = 12.0\\text{ V}$) <b>على التوالي</b> بين مربطي مصدر يعطي $U = 18.0\\text{ V}$. احسب التوترين $u_a$ و $u_b$ وتأكّد من سلامة المكثفين، ثم احسب الطاقة الكلية المخزونة في المجموعة. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 2 (5.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.50 نقط): استجابة ثنائي القطب $RC$ لرتبة صاعدة ($u_C(0) \\neq 0$) وضبط راسم التذبذب</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    ننجز التركيب الممثل جانبه والمكون على التوالي من مولد مؤمثل للتوتر $E = 12.0\\text{ V}$، قاطع تيار $K$، موصلين أوميين $R_1 = 200\\;\\Omega$ و $R_2 = 300\\;\\Omega$، ومكثف سعته $C = 40.0\\;\\mu\\text{F}$ مشحون مسبقاً بتوتر بدئي $u_C(0) = U_0 = 2.0\\text{ V}$. نغلق القاطع $K$ عند $t = 0$.
                  </p>
                </div>

                <!-- Inline SVG Card: Series RC circuit with R1, R2, C & Oscilloscope Masse -->
                <div class="lg:col-span-5 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamPhys6Circuit" viewBox="0 0 420 205" direction="ltr" style="direction: ltr;" class="w-full max-w-[360px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExP6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
                      </marker>
                    </defs>
                    <rect width="420" height="205" rx="12" fill="#020617"/>
                    <rect x="74" y="48" width="272" height="106" fill="none" stroke="#94a3b8" stroke-width="2"/>

                    <!-- Generator E on left -->
                    <circle cx="74" cy="101" r="16" fill="#020617" stroke="#22d3ee" stroke-width="2"/>
                    <foreignObject x="34" y="90.7" width="80.0" height="21" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:10.56px;font-weight:700;" data-svg-math="E"></div></foreignObject>
                    <foreignObject x="-2" y="75.1" width="50.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:9.6px;font-weight:700;" data-svg-math="+"></div></foreignObject>

                    <!-- Switch K -->
                    <rect x="108" y="40" width="30" height="16" fill="#020617"/>
                    <line x1="108" y1="48" x2="134" y2="36" stroke="#fbbf24" stroke-width="2.2"/>
                    <foreignObject x="81" y="16.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.6px;font-weight:700;" data-svg-math="K"></div></foreignObject>

                    <!-- R1 on top branch -->
                    <rect x="164" y="38" width="54" height="20" rx="3" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>
                    <text x="191" y="52" fill="#6ee7b7" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">R1</text>

                    <!-- R2 on top branch -->
                    <rect x="242" y="38" width="54" height="20" rx="3" fill="#0f172a" stroke="#34d399" stroke-width="1.8"/>
                    <text x="269" y="52" fill="#6ee7b7" font-size="10" font-weight="bold" font-family="monospace" text-anchor="middle">R2</text>

                    <!-- Current arrow -->
                    <line x1="220" y1="24" x2="250" y2="24" stroke="#22d3ee" stroke-width="2" marker-end="url(#arrExP6)"/>
                    <foreignObject x="195" y="3.1" width="80.0" height="19" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.6px;font-weight:700;" data-svg-math="i"></div></foreignObject>

                    <!-- Capacitor C on right -->
                    <rect x="336" y="92" width="20" height="18" fill="#020617"/>
                    <line x1="332" y1="93" x2="360" y2="93" stroke="#e2e8f0" stroke-width="2.8"/>
                    <line x1="332" y1="109" x2="360" y2="109" stroke="#e2e8f0" stroke-width="2.8"/>
                    <foreignObject x="374" y="91.4" width="50.0" height="20" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#e2e8f0;font-size:10.08px;font-weight:700;" data-svg-math="C"></div></foreignObject>

                    <!-- Points A, B, M -->
                    <circle cx="322" cy="48" r="4" fill="#fbbf24"/>
                    <foreignObject x="282" y="19.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="A"></div></foreignObject>
                    <circle cx="322" cy="154" r="4" fill="#f43f5e"/>
                    <foreignObject x="278" y="163.8" width="88.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fda4af;font-size:9.12px;font-weight:700;" data-svg-math="M (\\text{Masse})"></div></foreignObject>
                    <circle cx="150" cy="48" r="4" fill="#a855f7"/>
                    <foreignObject x="110" y="19.8" width="80.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="B"></div></foreignObject>

                    <foreignObject x="91.5" y="181.8" width="237.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#94a3b8;font-size:9.12px;font-weight:700;" data-svg-math="u_C(0) = 2.0 V \\;\\mid\\; R_{1}+R_{2} \\text{en serie}"></div></foreignObject>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>أثبت المعادلة التفاضلية التي يحققها $u_C(t)$ مبيناً تعبير ثابتة الزمن $\\tau$، وتحقّق بمعادلة الأبعاد من أن $[\\tau]=[T]$، ثم احسب $\\tau$ ومدة النظام الانتقالي $5\\tau$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>عيّن الثابتتين $A$ و $B$ للحل $u_C(t) = A\\,e^{-t/\\tau} + B$، ثم استنتج تعبير $i(t)$ وبيّن أن $u_C$ متصلة عند $t=0$ بينما $i$ غير متصلة (احسب $i(0^-)$ و $i(0^+)$). <span class="font-mono text-cyan-400 text-[11px]">(1.75 ن)</span></li>
                <li>احسب $u_C(\\tau)$ مبيّناً لماذا تختلف عن $0.63\\,E$. إذا ربطنا الهيكل (Masse) في النقطة $M$، ما هي النقطة الموافقة لـ $Y_1$ (معاينة $+u_C$) ولـ $Y_2$، وهل يجب تفعيل الزر <code>INV</code> لمعاينة $+(R_1+R_2)i(t)$؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>إذا عوّضنا $R_1$ بموصل مقاومته أصغر عند شحن مكثف فارغ تحت نفس $E$، كيف تتغير $\\tau$ والطاقة المبددة بمفعول جول $E_J$ عند الشحن الكلي؟ علّل. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): استثمار المستقيم $\\ln u_C(t)$ ومنحنى الطاقة $E_e(t)$ أثناء التفريغ</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-6 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    نفرّغ مكثفاً سعته $C$ مشحوناً كلياً تحت توتر $E = 10.0\\text{ V}$ عبر موصل أومي $R = 500\\;\\Omega$. يمثل المبيانان جانبه تغيرات كل من $\\ln u_C(t)$ (دالة تآلفية معادلتها $\\ln u_C = -80\\,t + 2.3026$، تمر من $(25\\text{ ms},\\; 0.3026)$) والطاقة الكهربائية المخزونة $E_e(t)$ بدلالة الزمن (حيث $E_{e,0} = 1.25\\text{ mJ}$ ويقطع مماس $E_e(t)$ عند $t=0$ محور الأفاصيل عند $t_M = 6.25\\text{ ms}$).
                  </p>
                </div>

                <!-- Inline SVG Card: Dual Graph ln(uC) and Ee(t) -->
                <div class="lg:col-span-6 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex justify-center">
                  <svg id="svgCardExamPhys6Curves" viewBox="0 0 440 200" direction="ltr" style="direction: ltr;" class="w-full max-w-[400px] h-auto" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker id="arrExP6C" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                      </marker>
                    </defs>
                    <rect width="440" height="200" rx="12" fill="#020617"/>

                    <!-- Left subplot: ln(uC) vs t -->
                    <rect x="10" y="10" width="204" height="180" rx="8" fill="#0f172a" stroke="#1e293b"/>
                    <line x1="40" y1="166" x2="202" y2="166" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP6C)"/>
                    <line x1="48" y1="174" x2="48" y2="24" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP6C)"/>
                    <foreignObject x="143" y="171.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="t(ms)"></div></foreignObject>
                    <foreignObject x="-8" y="19.1" width="50.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="\\ln u_C"></div></foreignObject>

                    <line x1="48" y1="54" x2="184" y2="151" stroke="#34d399" stroke-width="2.4"/>
                    <circle cx="48" cy="54" r="3.5" fill="#34d399"/>
                    <text x="56" y="48" fill="#6ee7b7" font-size="8.5" font-weight="bold" font-family="monospace">2.3026</text>
                    <circle cx="184" cy="151" r="3.5" fill="#fbbf24"/>
                    <line x1="184" y1="151" x2="184" y2="166" stroke="#fbbf24" stroke-dasharray="3,2"/>
                    <text x="176" y="143" fill="#fde68a" font-size="8" font-weight="bold" font-family="monospace" text-anchor="end">(25 ; 0.30)</text>

                    <!-- Right subplot: Ee(t) vs t -->
                    <rect x="224" y="10" width="206" height="180" rx="8" fill="#0f172a" stroke="#1e293b"/>
                    <line x1="254" y1="166" x2="420" y2="166" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP6C)"/>
                    <line x1="264" y1="174" x2="264" y2="24" stroke="#475569" stroke-width="1.4" marker-end="url(#arrExP6C)"/>
                    <foreignObject x="363" y="171.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-end;color:#94a3b8;font-size:8.16px;font-weight:700;" data-svg-math="t(ms)"></div></foreignObject>
                    <text x="256" y="30" fill="#67e8f9" font-size="8.5" font-weight="bold" font-family="monospace" text-anchor="end">Ee</text>

                    <path d="M 264.0,44.0 L 269.0,66.1 L 274.0,84.2 L 279.0,99.0 L 284.0,111.2 L 289.0,121.1 L 294.0,129.3 L 299.0,135.9 L 304.0,141.4 L 309.0,145.8 L 314.0,149.5 L 319.0,152.5 L 324.0,154.9 L 329.0,156.9 L 334.0,158.6 L 339.0,159.9 L 344.0,161.0 L 349.0,161.9 L 354.0,162.7 L 359.0,163.3 L 364.0,163.8 L 369.0,164.2 L 374.0,164.5 L 379.0,164.8 L 384.0,165.0 L 389.0,165.2 L 394.0,165.3 L 399.0,165.4 L 404.0,165.5 L 409.0,165.6 L 414.0,165.7" fill="none" stroke="#22d3ee" stroke-width="2.4"/>
                    <line x1="264" y1="44" x2="289" y2="166" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="4,2"/>
                    <text x="272" y="44" fill="#e2e8f0" font-size="8.5" font-weight="bold" font-family="monospace">1.25 mJ</text>
                    <foreignObject x="252" y="171.1" width="80.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="tM=6.25"></div></foreignObject>
                  </svg>
                </div>
              </div>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>أثبت المعادلة التفاضلية للتفريغ ثم استنتج تعبير $u_C(t)$ وتعبير المستقيم $\\ln u_C(t) = \\ln E - \\frac{1}{\\tau}t$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>حدّد قيمة $\\tau$ وسعة المكثف $C$ انطلاقاً من المستقيم، ثم تحقّق من قيمة $C$ بطريقتين انطلاقاً من معطيات منحنى $E_e(t)$ ($E_{e,0}$ و $t_M$). <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>احسب شدة التيار $i(\\tau)$، ثم حدّد اللحظة $t^*$ التي يتبقى عندها $25\\%$ من الطاقة البدئية، واحسب الطاقة المبددة بمفعول جول خلال $[0, t^*]$. <span class="font-mono text-cyan-400 text-[11px]">(2.00 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 4 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-purple-500/30 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.00 نقط): برهان $E_e$، الحصيلة الطاقية للشحن، وتقاسم الشحنة بين مكثفين</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                نشحن كلياً مكثفاً سعته $C_1 = 60.0\\;\\mu\\text{F}$ عبر موصل أومي $R_0 = 200\\;\\Omega$ ومولد توتره المستمر $E = 15.0\\text{ V}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 leading-relaxed">
                <li>أثبت انطلاقاً من القدرة الكهربائية $P = u_C\\,i = \\frac{dE_e}{dt}$ تعبير الطاقة الكهربائية المخزونة $E_e = \\frac{1}{2}Cu_C^2$. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                <li>احسب الطاقة الممنوحة من المولد $E_{\\text{gén}} = \\int_0^{+\\infty} E\\,i(t)\\,dt$، والطاقة المخزونة نهائياً $E_{e,1}$، والطاقة المبددة بمفعول جول $E_J$ ومردود الشحن $\\rho$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                <li>نفصل $C_1$ المشحون عن المولد ونربطه على التوازي بمكثف آخر فارغ سعته $C_2 = 30.0\\;\\mu\\text{F}$. بتطبيق مبدأ انحفاظ الشحنة عند التوازن، حدّد التوتر المشترك $U_f$ وشحنتي المكثفين $q_1'$ و $q_2'$، ثم استنتج الطاقة الضائعة بمفعول جول في أسلاك الربط. <span class="font-mono text-cyan-400 text-[11px]">(2.50 ن)</span></li>
              </ol>
            </div>
          </div>

          <!-- Collapsible Master Solution & Marking Scheme -->
          <div class="border border-amber-500/30 rounded-2xl overflow-hidden bg-slate-950/90 mt-6">
            <button type="button" aria-expanded="false" onclick="window.EulerAcademy.toggleCollapsible('phys6-master-solution', this);" class="w-full text-right p-4 sm:p-5 bg-gradient-to-r from-amber-500/20 via-slate-900 to-cyan-500/20 hover:from-amber-500/30 text-xs sm:text-sm font-bold text-amber-300 flex items-center justify-between transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys6-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. اصطلاح المستقبل وبرهان $u_C(t)$ (0.75 ن):</b> يدخل التيار $i$ من اللبوس الحامل للشحنة $+q$ ويكون سهم التوتر $u_C$ معاكساً لمنحى $i$. لدينا $i = I_0 = \\frac{dq}{dt}$ وبالتكامل مع $q(0) = 0$ نجد $q(t) = I_0\\,t$. ولأن $q = C_1\\,u_C$ فإن <b>$u_C(t) = \\frac{I_0}{C_1}\\,t$</b>. <span class="text-emerald-400 font-mono">(0.75 ن)</span></p>
                  <p><b>2. السعة $C_1$ والشحنة والطاقة (1.00 ن):</b><br/>
                  • المعامل الموجه: $k = \\frac{8.0}{5.0} = 1.60\\text{ V}\\cdot\\text{s}^{-1} \\implies$ <b>$C_1 = \\frac{I_0}{k} = \\frac{0.40 \\times 10^{-3}}{1.60} = 2.50 \\times 10^{-4}\\text{ F} = 250\\;\\mu\\text{F}$</b>.<br/>
                  • $q(5.0\\text{ s}) = I_0\\,t = 0.40 \\times 10^{-3} \\times 5.0 = 2.00\\text{ mC}$؛ و $E_e = \\frac{1}{2}C_1 u_C^2 = \\frac{1}{2}(250 \\times 10^{-6})(8.0)^2 = 8.00\\text{ mJ}$. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>3. التجميع المكافئ $C_{\\text{éq}} = 150\\;\\mu\\text{F}$ (0.75 ن):</b> بما أن $C_{\\text{éq}} \\lt C_1$، يجب تركيب $C_2$ <b>على التوالي</b>:<br/>
                  $\\frac{1}{C_2} = \\frac{1}{150} - \\frac{1}{250} = \\frac{5 - 3}{750} = \\frac{2}{750} \\implies$ <b>$C_2 = 375\\;\\mu\\text{F}$</b>. <span class="text-emerald-400 font-mono">(0.75 ن)</span></p>
                  <p><b>4. حماية المكثفين على التوالي وطاقة المجموعة (2.00 ن):</b><br/>
                  • $C_{\\text{éq}} = \\frac{C_a C_b}{C_a + C_b} = \\frac{10.0 \\times 15.0}{10.0 + 15.0} = 6.00\\;\\mu\\text{F} \\implies q = C_{\\text{éq}}\\,U = 6.00 \\times 10^{-6} \\times 18.0 = 108\\;\\mu\\text{C}$.<br/>
                  • $u_a = \\frac{q}{C_a} = \\frac{108}{10.0} = 10.8\\text{ V} \\lt 12.0\\text{ V}$؛ و $u_b = \\frac{q}{C_b} = \\frac{108}{15.0} = 7.2\\text{ V} \\lt 12.0\\text{ V}$ $\\implies$ <b>لا يتلف أي مكثف</b>.<br/>
                  • الطاقة الكلية للمجموعة: $E_{e,\\text{tot}} = \\frac{1}{2}C_{\\text{éq}}\\,U^2 = \\frac{1}{2}(6.00 \\times 10^{-6})(18.0)^2 = 9.72 \\times 10^{-4}\\text{ J} = 0.972\\text{ mJ}$. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. المعادلة التفاضلية، الأبعاد، و $\\tau$ (1.50 ن):</b><br/>
                  • إضافية التوترات: $u_{R_1} + u_{R_2} + u_C = E \\implies (R_1+R_2)i + u_C = E \\implies$ <b>$u_C + (R_1+R_2)C\\frac{du_C}{dt} = E$</b> حيث $\\tau = (R_1+R_2)C$.<br/>
                  • الأبعاد: $[\\tau] = [R][C] = \\frac{[U]}{[I]} \\cdot \\frac{[I][T]}{[U]} = [T]$ (الثانية $\\text{s}$).<br/>
                  • حسابياً: $\\tau = (200 + 300) \\times 40.0 \\times 10^{-6} = 20.0\\text{ ms}$، ومدة الشحن: $5\\tau = 100\\text{ ms}$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. الحل بـ $u_C(0) = 2.0\\text{ V}$ وعدم اتصال التيار (1.75 ن):</b><br/>
                  • بالتعويض في المعادلة التفاضلية: $B = E = 12.0\\text{ V}$؛ ومع الشرط البدئي $u_C(0) = A + 12.0 = 2.0 \\implies A = -10.0\\text{ V}$، إذن:<br/>
                  $$u_C(t) = 12.0 - 10.0\\,e^{-t/\\tau}, \\qquad i(t) = C\\frac{du_C}{dt} = \\frac{10.0}{500}\\,e^{-t/\\tau} = 20.0\\,e^{-t/\\tau}\\text{ (mA)}$$
                  • التوتر $u_C$ دالة متصلة ($u_C(0^-) = u_C(0^+) = 2.0\\text{ V}$)، بينما يقفز التيار من $i(0^-) = 0\\text{ mA}$ إلى <b>$i(0^+) = 20.0\\text{ mA}$</b> (غير متصل عند $t=0$). <span class="text-emerald-400 font-mono">(1.75 ن)</span></p>
                  <p><b>3. قيمة $u_C(\\tau)$ وربط راسم التذبذب (1.25 ن):</b><br/>
                  • عند $t = \\tau$: $u_C(\\tau) = 12.0 - 10.0\\,e^{-1} \\approx 8.32\\text{ V} \\neq 0.632 \\times 12.0 = 7.59\\text{ V}$ لأن المكثف كان مشحوناً بدئياً ($U_0 = 2.0\\text{ V} \\neq 0$).<br/>
                  • بما أن الهيكل <code>Masse</code> في $M$، يعطي المدخل <b>$Y_1$ في النقطة $A$</b> التوتر $u_{AM} = +u_C(t)$، ويعطي المدخل <b>$Y_2$ في النقطة $B$</b> التوتر $u_{BM} = -u_{R_1+R_2} = -(R_1+R_2)i$ (عبر إضافة جهدين عكسياً)؛ لذلك <b>نفعّل الزر <code>INV</code></b> على $Y_2$ لمعاينة $+(R_1+R_2)i(t)$. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. أثر تخفيض $R_1$ على $\\tau$ و $E_J$ (1.00 ن):</b> تنخفض $\\tau = (R_1+R_2)C$ فيتم الشحن أسرع، بينما <b>لا تتغير الطاقة المبددة $E_J = \\frac{1}{2}CE^2$</b> إطلاقاً لأنها مستقلة عن المقاومة الكلية في الشحن تحت توتر ثابت. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. معادلة التفريغ وتعبير $\\ln u_C(t)$ (1.50 ن):</b><br/>
                  $u_R + u_C = 0 \\implies$ <b>$u_C + RC\\frac{du_C}{dt} = 0$</b>. بحلها مع $u_C(0) = E$: $u_C(t) = E\\,e^{-t/\\tau}$، وبإدخال اللوغاريتم النيبيري: <b>$\\ln u_C(t) = \\ln E - \\frac{1}{\\tau}t$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>2. تحديد $\\tau$ و $C$ والتحقق من منحنى $E_e(t)$ (1.50 ن):</b><br/>
                  • من المستقيم $\\ln u_C = -80\\,t + 2.3026$: $-\\frac{1}{\\tau} = -80\\text{ s}^{-1} \\implies$ <b>$\\tau = 12.5\\text{ ms}$</b>؛ إذن <b>$C = \\frac{\\tau}{R} = \\frac{12.5 \\times 10^{-3}}{500} = 25.0\\;\\mu\\text{F}$</b>.<br/>
                  • التحقق 1 ($E_{e,0}$): $C = \\frac{2E_{e,0}}{E^2} = \\frac{2 \\times 1.25 \\times 10^{-3}}{10.0^2} = 25.0\\;\\mu\\text{F}$.<br/>
                  • التحقق 2 (مماس $E_e$): $t_M = \\frac{\\tau}{2} = 6.25\\text{ ms} \\implies \\tau = 12.5\\text{ ms} \\implies C = \\frac{\\tau}{R} = 25.0\\;\\mu\\text{F}$. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. التيار عند $\\tau$ ولحظة بقاء $25\\%$ من الطاقة (2.00 ن):</b><br/>
                  • $i(\\tau) = -\\frac{E}{R}\\,e^{-1} = -\\frac{10.0}{500}\\,e^{-1} \\approx -7.36\\text{ mA}$.<br/>
                  • $\\frac{E_e(t^*)}{E_{e,0}} = e^{-2t^*/\\tau} = 0.25 \\implies e^{-t^*/\\tau} = 0.5 \\implies$ <b>$t^* = \\tau\\ln 2 = 12.5 \\times 0.6931 \\approx 8.66\\text{ ms}$</b>.<br/>
                  • الطاقة المبددة بمفعول جول خلال $[0, t^*]$: <b>$E_J = E_{e,0} - E_e(t^*) = 0.75\\,E_{e,0} = 0.75 \\times 1.25 = 0.9375\\text{ mJ}$</b>. <span class="text-emerald-400 font-mono">(2.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. برهان $E_e$ انطلاقاً من القدرة (1.00 ن):</b><br/>
                  $P = \\frac{dE_e}{dt} = u_C\\,i = u_C\\left(C\\frac{du_C}{dt}\\right) = \\frac{d}{dt}\\left(\\frac{1}{2}Cu_C^2\\right) \\implies$ باعتبار $E_e(0)=0$ عند $u_C=0$: <b>$E_e = \\frac{1}{2}C u_C^2$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. الحصيلة الطاقية ومردود الشحن (1.50 ن):</b><br/>
                  • الطاقة الممنوحة من المولد: $E_{\\text{gén}} = E\\int_0^{+\\infty} i(t)\\,dt = E\\,Q_{\\max} = C_1 E^2 = 60.0 \\times 10^{-6} \\times 15.0^2 = 13.50\\text{ mJ}$.<br/>
                  • الطاقة المخزونة: $E_{e,1} = \\frac{1}{2}C_1 E^2 = 6.75\\text{ mJ}$؛ والطاقة المبددة في $R_0$: $E_J = E_{\\text{gén}} - E_{e,1} = 6.75\\text{ mJ}$.<br/>
                  • المردود: <b>$\\rho = \\frac{E_{e,1}}{E_{\\text{gén}}} = 0.50 = 50\\%$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>3. تقاسم الشحنة والضياع الطاقي بين $C_1$ و $C_2$ (2.50 ن):</b><br/>
                  • الشحنة الكلية المحفوظة: $q_0 = C_1 E = 60.0 \\times 10^{-6} \\times 15.0 = 900\\;\\mu\\text{C}$.<br/>
                  • عند التوازن على التوازي: $q_1' + q_2' = q_0 \\implies (C_1 + C_2)U_f = q_0 \\implies$ <b>$U_f = \\frac{900}{60.0 + 30.0} = 10.0\\text{ V}$</b>.<br/>
                  • الشحنتان النهائيتان: $q_1' = 60.0 \\times 10.0 = 600\\;\\mu\\text{C}$ و $q_2' = 30.0 \\times 10.0 = 300\\;\\mu\\text{C}$.<br/>
                  • الطاقة النهائية: $E_{e,f} = \\frac{1}{2}(C_1+C_2)U_f^2 = \\frac{1}{2}(90.0 \\times 10^{-6})(10.0)^2 = 4.50\\text{ mJ}$.<br/>
                  • الطاقة الضائعة بمفعول جول في أسلاك التوصيل: <b>$E_{J,\\text{pertes}} = E_{e,1} - E_{e,f} = 6.75 - 4.50 = 2.25\\text{ mJ}$</b>. <span class="text-emerald-400 font-mono">(2.50 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
