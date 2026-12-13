window.EulerAcademy.registerExam('phys-09', `

        <!-- Master Exam Bank: Devoir Surveillé Blanc N°9 Physique (20/20) -->
        <div id="masterExam" class="scroll-mt-28 glass rounded-3xl p-4 sm:p-8 border border-amber-500/40 bg-slate-900/90 shadow-2xl space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div class="flex items-center gap-2 mb-1.5">
                <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                  الفرض المحروس التجريبي الشامل N°9 • معيار د. الرياح
                </span>
                <span class="text-xs text-slate-400 font-mono">Devoir Surveillé N°9 Blanc (20/20)</span>
              </div>
              <h3 class="text-xl sm:text-2xl font-extrabold text-white">
                امتحان توليفي شامل في الموجات الكهرمغنطيسية، تضمين الوسع AM، شبه المنحرف والطيف، وإزالة التضمين في جهاز راديو AM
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
            <b>توجيهات منهجية (2BAC PC):</b> سرعة انتشار الموجات الكهرمغنطيسية في الفراغ $c = 3.00 \\times 10^8\\text{ m}\\cdot\\text{s}^{-1}$. يُمنع الخلط بين التوتر قاع-إلى-قمة ($2U_{\\max},\\; 2U_{\\min}$) والوسع ($U_{\\max},\\; U_{\\min}$)، وتُذكر وحدة ثابتة الضارب $k$ ($\\text{V}^{-1}$) ويُفسَّر كل شرط جودة في التضمين أو إزالة التضمين حسابياً وفيزيائياً.
          </p>

          <!-- Exam Paper: 4 Exercises = 20.00 pts -->
          <div class="space-y-5">
            <!-- Exercice 1 (4.50 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-cyan-400">التمرين الأول (4.50 نقط): تضمين الوسع بالدارة الضاربة <code>AD633</code>، نسبة التضمين، وثابتة الضارب $k$</span>
                <span class="font-mono text-xs text-slate-400">4.50 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>
                    لإنجاز تضمين الوسع لإشارة جيبية مضمِّنة $s(t) = S_m\\cos(2\\pi f_s t)$ ($S_m = 1.50\\text{ V}$)، نطبّق على مدخلَي دارة متكاملة ضاربة AD633 التوترين: $u_1(t) = s(t) + U_0$ والحاملة $p(t) = P_m\\cos(2\\pi F_p t)$ ($P_m = 4.00\\text{ V}$). يعرض راسم التذبذب جانبه توتر الخروج المضمَّن $u_s(t) = k\\,u_1(t)\\,p(t)$ بدور غلاف $T_s = 2.00\\text{ ms}$، ويحتوي كل دور غلاف على <b>40 ذبذبة</b> للحاملة. نقيس على الشاشة المسافتين قاع-إلى-قمة: $D_{\\max} = 2U_{\\max} = 7.20\\text{ V}$ و$D_{\\min} = 2U_{\\min} = 2.40\\text{ V}$.
                  </p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>أثبت التعبير $u_s(t) = A[1 + m\\cos(2\\pi f_s t)]\\cos(2\\pi F_p t)$ مع تحديد تعبيرَي $A$ و$m$ بدلالة $k, U_0, S_m, P_m$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>احسب الترددين $f_s$ و$F_p$، ثم استنتج نسبة التضمين $m$ وهل التضمين جيد أم لا؟ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>استخرج قيمتَي الوسع $A$ وتوتر الإزاحة $U_0$، ثم احسب ثابتة الضارب $k$ (بوحدتها!). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>إذا ضاعفنا وسع الإشارة المضمِّنة $S_m$ ثلاث مرات ($S'_m = 3 S_m$) مع الاحتفاظ بنفس $U_0$، ماذا يحدث؟ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 1: Modulated signal u_s(t) with clear Umax/Umin -->
                <div id="svgCardExamPhys9Waveform" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-cyan-300 mb-1.5 text-center">راسم التذبذب للتوتر المضمَّن $u_s(t)$ ($D_{\\max}=7.2\\text{V},\\; D_{\\min}=2.4\\text{V}$)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Amplitude modulated waveform oscilloscope diagram">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <!-- Oscilloscope Grid -->
                    <line x1="24" y1="95" x2="338" y2="95" stroke="#475569" stroke-width="1.2" />
                    <line x1="34" y1="16" x2="34" y2="176" stroke="#475569" stroke-width="1.2" />
                    <line x1="34" y1="32" x2="336" y2="32" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3,3" />
                    <line x1="34" y1="158" x2="336" y2="158" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3,3" />
                    <line x1="34" y1="74" x2="220" y2="74" stroke="#34d399" stroke-width="1" stroke-dasharray="3,3" />
                    <line x1="34" y1="116" x2="220" y2="116" stroke="#34d399" stroke-width="1" stroke-dasharray="3,3" />

                    <!-- Carrier + Envelope -->
                    <polyline fill="none" stroke="#22d3ee" stroke-width="1.35"
                      points="34.0,32.0 35.6,37.0 37.3,51.3 38.9,72.5 40.5,97.2 42.2,121.4 43.8,141.4 45.4,153.8 47.1,156.8 48.7,149.9 50.3,134.4 52.0,112.8 53.6,88.7 55.2,65.8 56.9,47.9 58.5,37.7 60.1,36.8 61.8,45.0 63.4,61.1 65.0,82.1 66.7,104.8 68.3,125.5 69.9,140.9 71.6,148.7 73.2,147.8 74.8,138.6 76.5,122.9 78.1,103.1 79.7,82.6 81.4,64.7 83.0,52.1 84.6,46.6 86.3,48.9 87.9,58.4 89.5,73.3 91.2,91.0 92.8,108.8 94.4,123.7 96.1,133.6 97.7,137.1 99.3,133.8 101.0,124.6 102.6,111.1 104.2,95.7 105.9,80.8 107.5,68.8 109.1,61.4 110.8,59.5 112.4,63.3 114.0,71.9 115.7,83.7 117.3,96.7 118.9,108.9 120.6,118.3 122.2,123.7 123.8,124.4 125.5,120.5 127.1,112.7 128.7,102.6 130.4,91.7 132.0,81.8 133.6,74.4 135.3,70.4 136.9,70.5 138.5,74.4 140.2,81.3 141.8,90.1 143.4,99.4 145.1,107.7 146.7,113.8 148.3,116.8 150.0,116.3 151.6,112.5 153.2,106.1 154.9,98.0 156.5,89.5 158.1,82.0 159.8,76.6 161.4,74.1 163.0,74.9 164.7,78.9 166.3,85.4 167.9,93.5 169.6,102.0 171.2,109.4 172.8,114.7 174.5,117.0 176.1,115.8 177.7,111.2 179.4,104.0 181.0,95.0 182.6,85.7 184.3,77.7 185.9,72.1 187.5,70.0 189.2,71.8 190.8,77.5 192.4,86.3 194.1,96.9 195.7,107.7 197.3,116.8 199.0,122.9 200.6,124.7 202.2,121.7 203.9,114.2 205.5,103.3 207.1,90.4 208.8,77.8 210.4,67.3 212.0,60.8 213.7,59.7 215.3,64.2 216.9,74.0 218.6,87.7 220.2,103.1 221.8,117.9 223.5,129.6 225.1,136.2 226.7,136.3 228.4,129.6 230.0,117.1 231.6,100.5 233.3,82.4 234.9,65.6 236.5,53.1 238.2,46.9 239.8,48.3 241.4,57.3 243.1,72.8 244.7,92.3 246.3,112.8 248.0,131.1 249.6,144.0 251.2,149.3 252.9,146.0 254.5,134.3 256.1,116.1 257.8,94.0 259.4,71.6 261.0,52.6 262.7,40.0 264.3,36.0 265.9,41.5 267.6,55.6 269.2,76.3 270.8,100.3 272.5,123.7 274.1,142.8 275.7,154.4 277.4,156.6 279.0,148.9 280.6,132.6 282.3,110.2 283.9,85.2 285.5,61.7 287.2,43.4 288.8,33.4 290.4,33.2 292.1,42.8 293.7,60.7 295.3,84.1 297.0,109.1 298.6,131.7 300.2,148.4 301.9,156.5 303.5,154.7 305.1,143.5 306.8,124.7 308.4,101.4 310.0,77.3 311.7,56.4 313.3,41.9 314.9,36.1 316.6,39.6 318.2,51.9 319.8,70.7 321.5,93.0 323.1,115.2 324.7,133.7 326.4,145.6 328.0,149.3" />
                    <polyline fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5,3"
                      points="34.0,32.0 38.9,32.2 43.8,32.6 48.7,33.4 53.6,34.4 58.5,35.7 63.4,37.2 68.3,39.0 73.2,41.0 78.1,43.2 83.0,45.5 87.9,47.9 92.8,50.4 97.7,52.9 102.6,55.4 107.5,57.9 112.4,60.3 117.3,62.6 122.2,64.8 127.1,66.8 132.0,68.6 136.9,70.2 141.8,71.5 146.7,72.6 151.6,73.3 156.5,73.8 161.4,74.0 166.3,73.9 171.2,73.4 176.1,72.7 181.0,71.7 185.9,70.4 190.8,68.9 195.7,67.1 200.6,65.2 205.5,63.0 210.4,60.7 215.3,58.3 220.2,55.9 225.1,53.3 230.0,50.8 234.9,48.3 239.8,45.9 244.7,43.6 249.6,41.4 254.5,39.4 259.4,37.5 264.3,35.9 269.2,34.6 274.1,33.5 279.0,32.7 283.9,32.2 288.8,32.0 293.7,32.1 298.6,32.5 303.5,33.2 308.4,34.2 313.3,35.4 318.2,37.0 323.1,38.7 328.0,40.7" />
                    <polyline fill="none" stroke="#34d399" stroke-width="1.5" stroke-dasharray="4,3"
                      points="34.0,158.0 38.9,157.8 43.8,157.4 48.7,156.6 53.6,155.6 58.5,154.3 63.4,152.8 68.3,151.0 73.2,149.0 78.1,146.8 83.0,144.5 87.9,142.1 92.8,139.6 97.7,137.1 102.6,134.6 107.5,132.1 112.4,129.7 117.3,127.4 122.2,125.2 127.1,123.2 132.0,121.4 136.9,119.8 141.8,118.5 146.7,117.4 151.6,116.7 156.5,116.2 161.4,116.0 166.3,116.1 171.2,116.6 176.1,117.3 181.0,118.3 185.9,119.6 190.8,121.1 195.7,122.9 200.6,124.8 205.5,127.0 210.4,129.3 215.3,131.7 220.2,134.1 225.1,136.7 230.0,139.2 234.9,141.7 239.8,144.1 244.7,146.4 249.6,148.6 254.5,150.6 259.4,152.5 264.3,154.1 269.2,155.4 274.1,156.5 279.0,157.3 283.9,157.8 288.8,158.0 293.7,157.9 298.6,157.5 303.5,156.8 308.4,155.8 313.3,154.6 318.2,153.0 323.1,151.3 328.0,149.3" />

                    <!-- Labels -->
                    <foreignObject x="12" y="25.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;" data-svg-math="+Umax"></div></foreignObject>
                    <foreignObject x="12" y="151.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;" data-svg-math="-Umax"></div></foreignObject>
                    <foreignObject x="12" y="67.1" width="55.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#6ee7b7;font-size:8.16px;" data-svg-math="+Umin"></div></foreignObject>
                    <foreignObject x="276" y="10.1" width="82.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#fde68a;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Dmax} = 7.20 V"></div></foreignObject>
                    <foreignObject x="66" y="166.1" width="192.0" height="16" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.16px;font-weight:700;" data-svg-math="\\text{Dmin} = 2.40 V \\;\\mid\\; Ts = 2.00 ms"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 2 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-amber-400">التمرين الثاني (5.00 نقط): طيف الترددات، طريقة شبه المنحرف $X-Y$، وتعبير التوتر المضمَّن</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">
                بواسطة محلل الطيف لتوتر مضمَّن وسعاً $u_s(t) = A[1 + m\\cos(2\\pi f_s t)]\\cos(2\\pi F_p t)$، نسجّل <b>ثلاث حزات ترددية</b> أوساعها على التوالي $0.90\\text{ V}$ عند $48.0\\text{ kHz}$، و$3.00\\text{ V}$ عند $50.0\\text{ kHz}$، و$0.90\\text{ V}$ عند $52.0\\text{ kHz}$.
              </p>
              <ol class="list-decimal list-inside text-xs text-slate-300 space-y-2 leading-relaxed">
                <li>انشر تعبير $u_s(t)$ إلى مجموع ثلاث دوال جيبية باستغلال المتطابقة $\\cos a\\cos b = \\frac{1}{2}[\\cos(a+b)+\\cos(a-b)]$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>استخرج من الطيف التردد الحامل $F_p$، تردد الإشارة المضمِّنة $f_s$، عرض الحزمة المحتلة $\\Delta F$، ونسبة التضمين $m$. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>اكتب التعبير العددي الحرفي الكامل لـ $u_s(t)$ بالوحدات العالمية ($\\text{V}$ و $\\text{s}$). <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                <li>إذا عاينا هذا التوتر على راسم التذبذب في <b>الوضع $X-Y$</b> (حيث $X = s(t)+U_0$ و$Y = u_s(t)$)، فما الشكل المحصل عليه؟ وما قيمتا قاعدتيه $B$ و$b$ بالفولط؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
              </ol>
            </div>

            <!-- Exercice 3 (5.00 pts) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-emerald-400">التمرين الثالث (5.00 نقط): طوابق مستقبِل AM، البعد الزمني لـ $RC$، وضبط الانتقاء وكشف الغلاف</span>
                <span class="font-mono text-xs text-slate-400">5.00 نقط</span>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                <div class="lg:col-span-7 text-xs text-slate-300 leading-relaxed space-y-2">
                  <p>يمثل الشكل جانبه التبيانة الوظيفية لجهاز استقبال AM لاستقبال محطة تبث بموجة حاملة $F_p = 200\\text{ kHz}$ وإشارة صوتية $f_s = 1.00\\text{ kHz}$. نعطي $L = 1.00\\text{ mH}$ وسعة مكثف كاشف الغلاف $C_2 = 10.0\\text{ nF}$.</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>حدّد أسماء وأدوار الطوابق الثلاثة (I) و(II) و(III) ونوع المرشح الموافق لكل طابق. <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>احسب سعة مكثف الانتقاء $C_1$ (بالبيكوفاراد $\\text{pF}$) اللازمة لالتقاط هذه المحطة. <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                    <li>أثبت بُعد الجداء $\\tau = R_2 C_2$ ($[RC] = \\mathrm{T}$)، ثم أوجد المجال العملي لقيمة المقاومة $R_2$ التي تحقق $10\\,T_p \\le R_2 C_2 \\lt T_s$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>ماذا نلاحظ بين المخرجين $A$ و$E$ إذا أُلغي الطابق (III)؟ وماذا يحدث لو استُعملت مقاومة $R_2 = 200\\text{ k}\\Omega$؟ <span class="font-mono text-cyan-400 text-[11px]">(1.25 ن)</span></li>
                  </ol>
                </div>

                <!-- Inline SVG Card 2: AM Receiver Schematic (Stages I, II, III) -->
                <div id="svgCardExamPhys9Receiver" class="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#050811] p-3">
                  <div class="text-[11px] font-bold text-emerald-300 mb-1.5 text-center">التبيانة الكاملة لمستقبِل راديو AM: الطوابق (I) و(II) و(III)</div>
                  <svg direction="ltr" style="direction: ltr;" viewBox="0 0 360 190" class="w-full h-auto block" role="img" aria-label="Three-stage AM radio receiver schematic">
                    <rect x="0" y="0" width="360" height="190" rx="10" fill="#050811" />
                    <!-- Stage dividers -->
                    <line x1="112" y1="16" x2="112" y2="165" stroke="#334155" stroke-width="1" stroke-dasharray="4,3" />
                    <line x1="252" y1="16" x2="252" y2="165" stroke="#334155" stroke-width="1" stroke-dasharray="4,3" />
                    <foreignObject x="20" y="11.8" width="88.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#67e8f9;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Etape} (I)"></div></foreignObject>
                    <foreignObject x="134.5" y="11.8" width="95.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Etape} (II)"></div></foreignObject>
                    <foreignObject x="255.5" y="11.8" width="101.0" height="18" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#d8b4fe;font-size:9.12px;font-weight:700;" data-svg-math="\\text{Etape} (III)"></div></foreignObject>

                    <!-- Top & Ground Rails -->
                    <polyline points="22,42 28,54 34,42" fill="none" stroke="#34d399" stroke-width="1.6" />
                    <line x1="28" y1="42" x2="28" y2="66" stroke="#34d399" stroke-width="1.6" />
                    <line x1="28" y1="66" x2="280" y2="66" stroke="#94a3b8" stroke-width="1.6" />
                    <line x1="28" y1="142" x2="342" y2="142" stroke="#94a3b8" stroke-width="1.6" />

                    <!-- Stage I: L // C1 -->
                    <line x1="54" y1="66" x2="54" y2="82" stroke="#94a3b8" stroke-width="1.5" />
                    <path d="M 54 82 A 5 5 0 0 1 54 92 A 5 5 0 0 1 54 102 A 5 5 0 0 1 54 112" fill="none" stroke="#38bdf8" stroke-width="1.8" />
                    <line x1="54" y1="112" x2="54" y2="142" stroke="#94a3b8" stroke-width="1.5" />
                    <foreignObject x="41" y="89.4" width="50.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:flex-start;color:#7dd3fc;font-size:8.64px;" data-svg-math="L"></div></foreignObject>

                    <line x1="88" y1="66" x2="88" y2="96" stroke="#94a3b8" stroke-width="1.5" />
                    <line x1="78" y1="96" x2="98" y2="96" stroke="#22d3ee" stroke-width="2" />
                    <line x1="78" y1="104" x2="98" y2="104" stroke="#22d3ee" stroke-width="2" />
                    <line x1="88" y1="104" x2="88" y2="142" stroke="#94a3b8" stroke-width="1.5" />
                    <text x="101" y="103" fill="#67e8f9" font-size="9" font-family="monospace">C1</text>

                    <!-- Stage II: Diode D + R2 // C2 -->
                    <polygon points="126,57 126,75 144,66" fill="#fbbf24" stroke="#fde68a" stroke-width="1.2" />
                    <line x1="144" y1="57" x2="144" y2="75" stroke="#fde68a" stroke-width="2" />
                    <foreignObject x="95" y="38.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#fde68a;font-size:8.64px;" data-svg-math="D"></div></foreignObject>

                    <line x1="176" y1="66" x2="176" y2="82" stroke="#94a3b8" stroke-width="1.5" />
                    <rect x="168" y="82" width="16" height="32" rx="2" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5" />
                    <line x1="176" y1="114" x2="176" y2="142" stroke="#94a3b8" stroke-width="1.5" />
                    <text x="162" y="102" fill="#fcd34d" font-size="9" font-family="monospace" text-anchor="end">R2</text>

                    <line x1="222" y1="66" x2="222" y2="96" stroke="#94a3b8" stroke-width="1.5" />
                    <line x1="212" y1="96" x2="232" y2="96" stroke="#34d399" stroke-width="2" />
                    <line x1="212" y1="104" x2="232" y2="104" stroke="#34d399" stroke-width="2" />
                    <line x1="222" y1="104" x2="222" y2="142" stroke="#94a3b8" stroke-width="1.5" />
                    <text x="235" y="103" fill="#6ee7b7" font-size="9" font-family="monospace">C2</text>

                    <!-- Probe A before C3 -->
                    <circle cx="240" cy="66" r="3" fill="#34d399" />
                    <foreignObject x="200" y="42.4" width="80.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#6ee7b7;font-size:8.64px;" data-svg-math="A"></div></foreignObject>

                    <!-- Stage III: C3 + R3 -->
                    <line x1="280" y1="56" x2="280" y2="76" stroke="#c084fc" stroke-width="2.2" />
                    <line x1="288" y1="56" x2="288" y2="76" stroke="#c084fc" stroke-width="2.2" />
                    <line x1="288" y1="66" x2="342" y2="66" stroke="#94a3b8" stroke-width="1.6" />
                    <text x="284" y="49" fill="#d8b4fe" font-size="9" font-family="monospace" text-anchor="middle">C3</text>

                    <line x1="316" y1="66" x2="316" y2="82" stroke="#94a3b8" stroke-width="1.5" />
                    <rect x="308" y="82" width="16" height="32" rx="2" fill="#0f172a" stroke="#c084fc" stroke-width="1.5" />
                    <line x1="316" y1="114" x2="316" y2="142" stroke="#94a3b8" stroke-width="1.5" />
                    <text x="302" y="102" fill="#e9d5ff" font-size="9" font-family="monospace" text-anchor="end">R3</text>

                    <circle cx="342" cy="66" r="3" fill="#c084fc" />
                    <circle cx="342" cy="142" r="3" fill="#94a3b8" />
                    <foreignObject x="326" y="42.4" width="32.0" height="17" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e9d5ff;font-size:8.64px;" data-svg-math="B"></div></foreignObject>
                    <text x="64" y="175" fill="#94a3b8" font-size="8" font-family="monospace" text-anchor="middle">Masse</text>
                    <foreignObject x="261" y="164.8" width="90.0" height="15" class="euler-svg-fo"><div xmlns="http://www.w3.org/1999/xhtml" class="euler-svg-fo-inner" style="justify-content:center;color:#e9d5ff;font-size:7.68px;" data-svg-math="\\text{Sortie} s(t)"></div></foreignObject>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Exercice 4 (5.50 pts - Synthese complete) -->
            <div class="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-3">
              <div class="flex justify-between items-center border-b border-slate-800/80 pb-2">
                <span class="text-sm font-bold text-purple-400">المسألة التوليفية الرابعة (5.50 نقط): سلسلة الإرسال بالموجات الكهرمغنطيسية، الرنين $LC$، وحدّ تغيّر التردد الصوتي</span>
                <span class="font-mono text-xs text-slate-400">5.50 نقط</span>
              </div>
              <div class="text-xs text-slate-300 leading-relaxed space-y-3">
                <div>
                  <p class="font-bold text-cyan-300 mb-1">الجزء الأول (2.50 نقط): الموجة الحاملة وطول الموجة والهوائي</p>
                  <p class="mb-1">تبث محطة إذاعية في مجال الموجات الطويلة موجة كهرمغنطيسية مضمَّنة الوسع طول موجتها في الفراغ هو $\\lambda_p = 1500\\text{ m}$، لنقل إشارة صوتية ترددها $f_s = 2.50\\text{ kHz}$.</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>احسب تردد الموجة الحاملة $F_p$، ثم بيّن ما إذا كانت الهوائيات الباعثة والمستقبلة تشتغل بنفس التردد وبأي سرعة تنتشر الموجة؟ <span class="font-mono text-cyan-400 text-[11px]">(1.00 ن)</span></li>
                    <li>تحقّق من شرط الترددات $F_p \\gg f_s$ لهذه المحطة، وما قيمة توتر الإزاحة الأصغر $U_{0,\\min}$ اللازم لتفادي فرط التضمين إذا كانت $S_m = 2.20\\text{ V}$؟ <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  </ol>
                </div>
                <div class="border-t border-slate-800/80 pt-3">
                  <p class="font-bold text-purple-300 mb-1">الجزء الثاني (3.00 نقط): ربط دارة الانتقاء $LC$ بكاشف الغلاف $RC$ وتغيّر نغمة الإشارة</p>
                  <p class="mb-1">نستعمل وشيعة $L = 1.25\\text{ mH}$ في دارة الانتقاء، وكاشف غلاف يضم $C_2 = 4.00\\text{ nF}$ ومقاومة مضبوطة على $R_2 = 25.0\\text{ k}\\Omega$.</p>
                  <ol class="list-decimal list-inside space-y-1.5">
                    <li>احسب سعة مكثف الانتقاء $C_1$ بالبيكوفاراد ($\\text{pF}$) لالتقاط المحطة، وتحقق حسابياً من جودة كشف الغلاف عند $f_s = 2.50\\text{ kHz}$. <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                    <li>تنتقل الإشارة فجأة إلى نغمة حادة ترددها $f'_s = 12.5\\text{ kHz}$ دون تعديل $R_2, C_2$. هل يظل كشف الغلاف صالحاً أم يحدث تشويه؟ وإلى أين نعدّل $R_2$ لاسترجاع الجودة؟ <span class="font-mono text-cyan-400 text-[11px]">(1.50 ن)</span></li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <!-- Master Solution Collapsible -->
          <div class="rounded-2xl border border-amber-500/40 bg-slate-950/80 overflow-hidden">
            <button type="button" onclick="window.EulerAcademy.toggleCollapsible('phys9-master-solution', this);" aria-expanded="false" class="w-full p-4 sm:p-5 flex items-center justify-between text-right text-amber-300 font-extrabold text-sm hover:bg-amber-500/10 transition">
              <span class="flex items-center gap-2">
                <span>🏆</span>
                <span>إظهار / إخفاء عناصر الإجابة النموذجية وسلم التنقيط الرسمي المفصل (20.00 / 20)</span>
              </span>
              <span class="font-mono text-xs px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center gap-1.5"><span>Corrigé Officiel</span><span class="sol-chevron inline-block transition-transform">▼</span></span>
            </button>

            <div id="phys9-master-solution" class="hidden p-4 sm:p-6 border-t border-slate-800 space-y-6 text-xs text-slate-300 leading-relaxed">
              <!-- Solution Ex 1 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-cyan-400">حل التمرين الأول (4.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. تعبير $u_s(t)$ (1.25 ن):</b><br/>
                  $u_s(t) = k\\big(S_m\\cos(2\\pi f_s t) + U_0\\big)\\,P_m\\cos(2\\pi F_p t) = k\\,U_0\\,P_m\\left[1 + \\frac{S_m}{U_0}\\cos(2\\pi f_s t)\\right]\\cos(2\\pi F_p t)$.<br/>
                  بالمطابقة نجد: <b>$A = k\\,U_0\\,P_m$</b> و <b>$m = \\frac{S_m}{U_0}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. الترددان ونسبة التضمين $m$ (1.00 ن):</b><br/>
                  • $f_s = \\frac{1}{T_s} = \\frac{1}{2.00\\times 10^{-3}} =$ <b>$500\\text{ Hz}$</b>؛ وبما أن كل دور $T_s$ يضم $40$ دوراً $T_p$ فإن <b>$F_p = 40\\,f_s = 20.0\\text{ kHz}$</b> ($F_p \\gg f_s$).<br/>
                  • انطلاقاً من القياسات قاع-إلى-قمة: $U_{\\max} = \\frac{D_{\\max}}{2} = 3.60\\text{ V}$ و $U_{\\min} = \\frac{D_{\\min}}{2} = 1.20\\text{ V}$.<br/>
                  $m = \\frac{U_{\\max} - U_{\\min}}{U_{\\max} + U_{\\min}} = \\frac{3.60 - 1.20}{3.60 + 1.20} =$ <b>$0.50 \\lt 1$</b> $\\implies$ <b>التضمين جيد</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>3. تعيين $A, U_0$ وثابتة الضارب $k$ (1.25 ن):</b><br/>
                  • $A = \\frac{U_{\\max} + U_{\\min}}{2} = \\frac{3.60 + 1.20}{2} =$ <b>$2.40\\text{ V}$</b>.<br/>
                  • $U_0 = \\frac{S_m}{m} = \\frac{1.50}{0.50} =$ <b>$3.00\\text{ V}$</b>.<br/>
                  • $k = \\frac{A}{U_0\\,P_m} = \\frac{2.40}{3.00 \\times 4.00} =$ <b>$0.20\\text{ V}^{-1}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. أثر مضاعفة $S_m$ ثلاث مرات (1.00 ن):</b><br/>
                  يصبح $m' = \\frac{3S_m}{U_0} = 3\\times 0.50 =$ <b>$1.50 \\gt 1$</b> ($S'_m = 4.50\\text{ V} \\gt U_0$): <b>يحدث فرط التضمين (Surmodulation)</b> مع انعكاس طور الغلاف وتشويه الإشارة المضمِّنة! <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 2 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-amber-400">حل التمرين الثاني (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. النشر الطيفي لـ $u_s(t)$ (1.25 ن):</b><br/>
                  $$u_s(t) = A\\cos(2\\pi F_p t) + mA\\cos(2\\pi f_s t)\\cos(2\\pi F_p t) = A\\cos(2\\pi F_p t) + \\frac{mA}{2}\\cos\\big(2\\pi(F_p - f_s)t\\big) + \\frac{mA}{2}\\cos\\big(2\\pi(F_p + f_s)t\\big)$$ <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>2. استثمار الطيف الترددي (1.25 ن):</b><br/>
                  • الحزة المركزية: <b>$F_p = 50.0\\text{ kHz}$</b> بوسع $A = 3.00\\text{ V}$.<br/>
                  • تردد الإشارة: $f_s = 50.0 - 48.0 = 52.0 - 50.0 =$ <b>$2.00\\text{ kHz}$</b>؛ عرض الحزمة: <b>$\\Delta F = 2f_s = 4.00\\text{ kHz}$</b>.<br/>
                  • نسبة التضمين: $\\frac{mA}{2} = 0.90 \\implies m = \\frac{2\\times 0.90}{3.00} =$ <b>$0.60$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. التعبير العددي الحرفي لـ $u_s(t)$ (1.25 ن):</b><br/>
                  $$u_s(t) = 3.00\\big[1 + 0.60\\cos(4.00\\pi\\times 10^3 t)\\big]\\cos(1.00\\pi\\times 10^5 t) \\quad (\\text{en }\\mathrm{V})$$ <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>4. الوضع $X-Y$ وشبه المنحرف (1.25 ن):</b><br/>
                  لأن $m = 0.60 \\lt 1$ فالشكل المحصل هو <b>شبه منحرف (Trapèze)</b>، وقاعدتاه هما:<br/>
                  $B = 2U_{\\max} = 2A(1 + m) = 6.00\\times 1.60 =$ <b>$9.60\\text{ V}$</b> و $b = 2U_{\\min} = 2A(1 - m) = 6.00\\times 0.40 =$ <b>$2.40\\text{ V}$</b> (تحقق: $\\frac{9.60-2.40}{9.60+2.40} = 0.60$). <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 3 -->
              <div class="space-y-2 border-b border-slate-800 pb-5">
                <h5 class="text-sm font-extrabold text-emerald-400">حل التمرين الثالث (5.00 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>1. الطوابق الثلاثة وأنواع المرشحات (1.00 ن):</b><br/>
                  • (I) دارة الانتقاء $LC_1$ توازي: <b>انتقاء المحطة</b> ($F_p$) — مرشح ممرر للمنطقة (<code>Passe-bande</code>).<br/>
                  • (II) كاشف الغلاف $D + R_2//C_2$: <b>حذف الحاملة</b> وتتبع الغلاف — مرشح ممرر للترددات المنخفضة (<code>Passe-bas</code>).<br/>
                  • (III) مرشح $C_3 - R_3$: <b>حذف المركبة المستمرة</b> — مرشح ممرر للترددات العالية (<code>Passe-haut</code>). <span class="text-emerald-400 font-mono">(1.00 ن)</span></p>
                  <p><b>2. سعة الانتقاء $C_1$ (1.25 ن):</b><br/>
                  $f_0 = F_p = \\frac{1}{2\\pi\\sqrt{L C_1}} \\implies C_1 = \\frac{1}{4\\pi^2 L F_p^2} = \\frac{1}{4\\pi^2\\times (1.00\\times 10^{-3})\\times (200\\times 10^3)^2} \\approx 6.33\\times 10^{-10}\\text{ F} =$ <b>$633\\text{ pF}$</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                  <p><b>3. التحليل البُعدي ومجال $R_2$ (1.50 ن):</b><br/>
                  • البُعد: $[R] = \\frac{[U]}{[I]}$ و$[C] = \\frac{[I]\\cdot\\mathrm{T}}{[U]} \\implies [RC] = \\mathrm{T}$.<br/>
                  • لدينا $T_p = \\frac{1}{200\\times 10^3} = 5.0\\;\\mu\\text{s}$ و $T_s = \\frac{1}{1.00\\times 10^3} = 1000\\;\\mu\\text{s}$.<br/>
                  $10\\,T_p \\le R_2 C_2 \\lt T_s \\implies \\frac{50\\times 10^{-6}}{10.0\\times 10^{-9}} \\le R_2 \\lt \\frac{1000\\times 10^{-6}}{10.0\\times 10^{-9}} \\implies$ <b>$5.0\\text{ k}\\Omega \\le R_2 \\lt 100\\text{ k}\\Omega$</b>. <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>4. أثر إلغاء الطابق (III) وأثر $R_2 = 200\\text{ k}\\Omega$ (1.25 ن):</b><br/>
                  • في النقطة $A$ (بعد إلغاء الطابق III) يظل توتر الخروج مزاحاً نحو الأعلى بـ <b>المركبة المستمرة $U'_0 \\gt 0$</b> ولا يتمركز حول الصفر.<br/>
                  • إذا كانت $R_2 = 200\\text{ k}\\Omega$ فإن $\\tau = 2000\\;\\mu\\text{s} \\gt T_s = 1000\\;\\mu\\text{s}$: <b>يفرغ المكثف ببطء شديد فلا يواكب هبوط الغلاف وتتشوه الإشارة</b>. <span class="text-emerald-400 font-mono">(1.25 ن)</span></p>
                </div>
              </div>

              <!-- Solution Ex 4 -->
              <div class="space-y-2">
                <h5 class="text-sm font-extrabold text-purple-400">حل المسألة التوليفية الرابعة (5.50 نقط):</h5>
                <div class="space-y-2 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <p><b>الجزء الأول (2.50 نقط):</b><br/>
                  <b>1. التردد، الانتشار، والهوائيات (1.00 ن):</b> تنتشر بسرعة الضوء <b>$c = 3.00\\times 10^8\\text{ m/s}$</b> وترددها <b>$F_p = \\frac{c}{\\lambda_p} = \\frac{3.00\\times 10^8}{1500} = 200\\text{ kHz}$</b>؛ ويبعث الهوائي الباعث والمستقبِل موجة وإشارة لهما <b>نفس التردد $F_p$</b>. <span class="text-emerald-400 font-mono">(1.00 ن)</span><br/>
                  <b>2. التحقق والتوتر الأدنى $U_{0,\\min}$ (1.50 ن):</b> $F_p = 200\\text{ kHz} = 80 f_s \\gg f_s$ (محقق!). لتفادي فرط التضمين يجب $m = \\frac{S_m}{U_0} \\lt 1 \\implies$ <b>$U_0 \\gt S_m = 2.20\\text{ V}$</b> (الحد الأدنى لتفادي التشويه هو $2.20\\text{ V}$). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                  <p><b>الجزء الثاني (3.00 نقط):</b><br/>
                  <b>1. $C_1$ وكشف الغلاف عند $2.50\\text{ kHz}$ (1.50 ن):</b><br/>
                  • $C_1 = \\frac{1}{4\\pi^2 (1.25\\times 10^{-3})(200\\times 10^3)^2} \\approx$ <b>$507\\text{ pF}$</b>.<br/>
                  • لدينا $\\tau = R_2 C_2 = (25.0\\times 10^3)(4.00\\times 10^{-9}) = 100\\;\\mu\\text{s}$، ومع $T_p = 5.0\\;\\mu\\text{s}$ و $T_s = \\frac{1}{2.50\\times 10^3} = 400\\;\\mu\\text{s}$ يتحقق بقوة <b>$5.0\\;\\mu\\text{s} \\ll 100\\;\\mu\\text{s} \\lt 400\\;\\mu\\text{s}$</b> ($\\tau = 20\\,T_p$ — كشف جيد!). <span class="text-emerald-400 font-mono">(1.50 ن)</span><br/>
                  <b>2. التغير نحو $f'_s = 12.5\\text{ kHz}$ (1.50 ن):</b><br/>
                  يصبح الدور الجديد $T'_s = \\frac{1}{12.5\\times 10^3} = 80\\;\\mu\\text{s}$؛ بما أن <b>$\\tau = 100\\;\\mu\\text{s} \\gt 80\\;\\mu\\text{s}$</b>، <b>يتشوّه كشف الغلاف (تفريغ بطيء)</b>! لاسترجاع الجودة يجب تخفيض $R_2$ بحيث $50\\;\\mu\\text{s} \\le R_2 C_2 \\lt 80\\;\\mu\\text{s} \\implies$ <b>$12.5\\text{ k}\\Omega \\le R_2 \\lt 20.0\\text{ k}\\Omega$</b> (مثلاً $R_2 = 15.0\\text{ k}\\Omega$). <span class="text-emerald-400 font-mono">(1.50 ن)</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>

`);
