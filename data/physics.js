/**
 * Euler Academy — 2BAC PC Physique (15 Lessons Registry)
 * Axis contentHtml modules live in ./modules/physics/<lessonId>/<axisId>.js
 */
window.EulerAcademy.registerSubject({
  "id": "physics",
  "titleAr": "الفيزياء",
  "titleFr": "Physique",
  "badge": "2BAC PC • المعامل 7",
  "color": "amber",
  "description": "المنهاج الرسمي الكامل للفيزياء خاص حصرياً بمسلك العلوم الفيزيائية (2BAC PC — 15 درساً رسمياً موزعة على الوحدات الـ 4: الموجات، التحولات النووية، الكهرباء، والميكانيك).",
  "lessons": [
    {
      "id": "phys-01",
      "num": "01",
      "unit": "الجزء 1: الموجات (Ondes)",
      "status": "active",
      "progressText": "جميع المحاور الـ 3 مكتملة + المختبر التفاعلي (5 أنماط) + الفرض المحروس الشامل N°1 (100%)",
      "titleAr": "الموجات الميكانيكية المتوالية",
      "titleFr": "Ondes mécaniques progressives",
      "summary": "تعريف الموجة الميكانيكية، الموجة المستعرضة والطولية، سرعة الانتشار $v = d/\\Delta t$، والتأخر الزمني $\\tau = SM/v$.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°1 (20/20)",
      "simulator": {
        "navLabel": "🌊 المختبر البصري للموجات (5 أنماط)",
        "script": "./simulators/phys-01.js"
      },
      "axes": [
        {
          "id": "p01-ax1",
          "num": "المحور 01",
          "titleAr": "مفهوم الموجة الميكانيكية المتوالية وخواصها العامة والفرق بين المستعرضة والطولية",
          "titleFr": "Définition et propriétés générales",
          "status": "completed",
          "requirements": [
            "تعريف الموجة الميكانيكية والموجة الميكانيكية المتوالية بدقة (انتشار تشويه في وسط مادي مرن دون انتقال للمادة).",
            "التمييز بين الموجة المستعرضة ($\\vec{d}_{\\text{pert}} \\perp \\vec{d}_{\\text{prop}}$) والموجة الطولية ($\\vec{d}_{\\text{pert}} \\parallel \\vec{d}_{\\text{prop}}$) وتصنيف الصوت والموجات الزلزالية.",
            "معرفة الخواص العامة للانتشار: انتقال الطاقة دون المادة، أبعاد الانتشار (1D, 2D, 3D)، وتراكب موجتين.",
            "تحديد منحى حركة نقطة من وسط الانتشار انطلاقاً من مظهر الوسط في لحظة معينة بتقنية الإزاحة الزمنية."
          ]
        },
        {
          "id": "p01-ax2",
          "num": "المحور 02",
          "titleAr": "سرعة انتشار موجة ميكانيكية والعوامل المؤثرة فيها (قصور ومرونة الوسط)",
          "titleFr": "Célérité d’une onde mécanique",
          "status": "completed",
          "requirements": [
            "تعريف سرعة انتشار موجة ميكانيكية $v = \\frac{d}{\\Delta t}$ واستعمال الوحدات الدولية والتحويلات الدقيقة.",
            "قياس $v$ تجريبياً من صورتين متتاليتين (التصوير المتتالي) أو راسم التذبذب ($\\Delta t = n_{\\text{div}} \\cdot S_h$) أو تقنية الصدى ($2D$).",
            "معرفة العوامل المؤثرة في سرعة الانتشار: مرونة وصلابة الوسط، قصوره ($\\rho$ أو $\\mu$)، ودرجة الحرارة، واستقلاليتها عن وسع التشويه.",
            "استعمال والتحقق البعدي من علاقة سرعة موجة على طول حبل مشدود $v = \\sqrt{\\frac{F}{\\mu}}$."
          ]
        },
        {
          "id": "p01-ax3",
          "num": "المحور 03",
          "titleAr": "مفهوم التأخر الزمني $\\tau = \\frac{SM}{v}$ والعلاقة الاستطالية $y_M(t) = y_S(t - \\tau)$",
          "titleFr": "Retard temporel et relation d’élongation",
          "status": "completed",
          "requirements": [
            "تعريف وحساب التأخر الزمني $\\tau = \\frac{SM}{v}$ بين منبع $S$ ونقطة $M$ أو بين نقطتين $M_1$ و $M_2$.",
            "إثبات واستغلال العلاقة الاستطالية $y_M(t) = y_S(t - \\tau)$ لحساب الاستطالات وتحديد لحظتي بداية وسكون نقطة.",
            "استنتاج المنحنى الزمني $y_M(t)$ انطلاقاً من مظهر الحبل $y(x)$ للتشويهات المتماثلة وغير المتماثلة مع مراعاة انعكاس الجبهة."
          ]
        }
      ]
    },
    {
      "id": "phys-02",
      "num": "02",
      "unit": "الجزء 1: الموجات (Ondes)",
      "status": "active",
      "progressText": "جميع المحاور الـ 3 مكتملة + معجم ثنائي (15 مصطلحاً) + مختبر تفاعلي (4 أنماط) + الفرض المحروس N°2 (100%)",
      "titleAr": "الموجات الميكانيكية المتوالية الدورية",
      "titleFr": "Ondes mécaniques progressives périodiques",
      "summary": "الدورية الزمانية $T$ والدورية المكانية $\\lambda$، العلاقة $\\lambda = v \\cdot T = v/N$، توافق وتعاكس الطور، حيود الموجات، والوسط المبدد.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°2 (20/20)",
      "simulator": {
        "navLabel": "🌊 مختبر الموجات الدورية (4 أنماط)",
        "script": "./simulators/phys-02.js"
      },
      "axes": [
        {
          "id": "p02-ax1",
          "num": "المحور 01",
          "titleAr": "الدورية الزمانية $T$ وطول الموجة $\\lambda$ والعلاقة الأساسية $\\lambda = v / N$",
          "titleFr": "Périodicité temporelle et spatiale",
          "status": "completed",
          "requirements": [
            "تعريف الموجة الميكانيكية المتوالية الدورية والجيبية، والتمييز بين الدور $T$ والتردد $N = 1/T$.",
            "التعبير عن طول الموجة $\\lambda$ بطريقتين ($\\lambda = v \\cdot T = v/N$ وأصغر مسافة بين نقطتين على توافق في الطور).",
            "استغلال المظهر المكاني $y(x)$ وشاشة راسم التذبذب $y_M(t)$ والوماض الكهربائي لتحديد $T, N, \\lambda, v$ واختبار تبديد الوسط."
          ]
        },
        {
          "id": "p02-ax2",
          "num": "المحور 02",
          "titleAr": "مقارنة الحركة الاهتزازية لنقطتين من وسط الانتشار (على توافق في الطور $d = k\\lambda$ أو تعاكس في الطور $d = (2k+1)\\frac{\\lambda}{2}$)",
          "titleFr": "Comparaison de l’état vibratoire de deux points",
          "status": "completed",
          "requirements": [
            "معرفة شرط التوافق في الطور ($d = k\\lambda$ أو $\\tau = kT$) وشرط التعاكس في الطور ($d = (2k+1)\\frac{\\lambda}{2}$ أو $\\tau = (k+\\frac{1}{2})T$).",
            "التمييز في التطبيق بين الانتشار أحادي البعد ($d = M_1 M_2$) والانتشار الدائري 2D ($d = |SM_2 - SM_1|$) مع التحقق من وصول الجبهة ($t \\ge SM/v$).",
            "تحديد عدد النقط المهتزة على توافق أو تعاكس على قطعة، واستثمار إزاحة مستقبل صوتي لحساب $\\lambda$ و $v$."
          ]
        },
        {
          "id": "p02-ax3",
          "num": "المحور 03",
          "titleAr": "ظاهرة الحيود (شرط $a \\le \\lambda$) ومفهوم الوسط المبدد",
          "titleFr": "Phénomène de diffraction et milieu dispersif",
          "status": "completed",
          "requirements": [
            "تعريف ظاهرة حيود موجة ميكانيكية متوالية جيبية وتطبيق شرط وضوحها $a \\le \\lambda$.",
            "التحقق من ثبات التردد $N$ والسرعة $v$ وطول الموجة $\\lambda$ للموجة المحيدة مع تناقص وسعها فقط.",
            "تعريف الوسط المبدد (تعلق $v$ بالتردد $N$) والتمييز بين تأثير تغيير التردد وتأثير تغيير عمق الماء على الحيود."
          ]
        }
      ]
    },
    {
      "id": "phys-03",
      "num": "03",
      "unit": "الجزء 1: الموجات (Ondes)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم والمختبر البصري والفرض 20/20)",
      "titleAr": "انتشار موجة ضوئية",
      "titleFr": "Propagation d’une onde lumineuse",
      "summary": "الطبيعة الموجية للضوء، حيود الضوء الأحادي اللون ($\\theta = \\lambda/a$ و $L = 2\\lambda D/a$)، حدود الطيف المرئي، معامل الانكسار $n = c/v$، والإبراز التجريبي والتفسير النوعي لتبدد الضوء الأبيض بالموشور.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°3 (20/20)",
      "simulator": {
        "navLabel": "🔬 المختبر البصري للضوء (4 أنماط)",
        "script": "./simulators/phys-03.js"
      },
      "axes": [
        {
          "id": "p03-ax1",
          "num": "المحور 01",
          "titleAr": "حيود الضوء الأحادي اللون، الفرق الزاوي $\\theta = \\frac{\\lambda}{a}$، وعرض البقعة المركزية $L = \\frac{2\\lambda D}{a}$",
          "titleFr": "Diffraction de la lumière monochromatique",
          "status": "completed",
          "requirements": [
            "الربط بين ظاهرة حيود الضوء بشق أو خيط رفيع والطبيعة الموجية للضوء، وتقديم تبيانة التركيب التجريبي وتحديد اتجاه بقع الحيود (التعامد).",
            "معرفة وتطبيق العلاقتين $\\theta = \\frac{\\lambda}{a}$ و $\\tan\\theta \\approx \\theta = \\frac{L}{2D}$ لاستنتاج $L = \\frac{2\\lambda D}{a}$ في تقريب الزوايا الصغيرة.",
            "استغلال المنحنيات التجريبية $\\theta = f(1/a)$ أو $L = f(1/a)$ لتحديد طول الموجة $\\lambda$ أو قياس قطر خيط رفيع $d$."
          ]
        },
        {
          "id": "p03-ax2",
          "num": "المحور 02",
          "titleAr": "معامل انكسار وسط شفاف $n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda}$، حدود الطيف المرئي ($400\\text{ nm} \\le \\lambda_0 \\le 800\\text{ nm}$)، والإبراز التجريبي والتفسير النوعي لتبدد الضوء الأبيض بالموشور",
          "titleFr": "Indice de réfraction, spectre visible et dispersion qualitative par un prisme",
          "status": "completed",
          "requirements": [
            "التمييز بين الضوء الأحادي اللون (تردد ثابت لا يتبدد) والمتعدد الألوان، وتحديد حدود الطيف المرئي في الفراغ ($400\\text{ nm} \\le \\lambda_0 \\le 800\\text{ nm}$).",
            "تعريف وحساب معامل الانكسار $n = \\frac{c}{v} = \\frac{\\lambda_0}{\\lambda} \\ge 1$ وإبراز ثبات التردد $\\nu$ وتناقص $v$ و $\\lambda$ داخل الوسط الشفاف.",
            "التفسير النوعي لتبدد الضوء الأبيض بالموشور بتعلق معامل الانكسار والسرعة بالتردد، مع حصر علاقات الموشور الحسابية خارج مقرر 2BAC PC."
          ]
        }
      ]
    },
    {
      "id": "phys-04",
      "num": "04",
      "unit": "الجزء 2: التحولات النووية (Nucléaire)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم والمختبر النووي والفرض 20/20)",
      "titleAr": "التناقص الإشعاعي",
      "titleFr": "Décroissance radioactive",
      "summary": "استقرار وعدم استقرار النوى، مخطط سيغري $(N,Z)$، قوانين صودي للانحفاظ، النشاط الإشعاعي $\\alpha, \\beta^-, \\beta^+, \\gamma$، وقانون التناقص $N(t) = N_0 e^{-\\lambda t}$.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°4 (20/20)",
      "simulator": {
        "navLabel": "☢️ المختبر النووي للتناقص الإشعاعي (4 أنماط)",
        "script": "./simulators/phys-04.js"
      },
      "axes": [
        {
          "id": "p04-ax1",
          "num": "المحور 01",
          "titleAr": "مخطط سيغري $(N,Z)$، قوانين صودي للانحفاظ، ومعادلات التفتتات الإشعاعية $\\alpha, \\beta^-, \\beta^+, \\gamma$",
          "titleFr": "Diagramme de Segrè et lois de conservation de Soddy",
          "status": "completed",
          "requirements": [
            "تحديد تركيب النواة $ {}_{Z}^{A}X$ والنظائر، وضبط خصائص التفتت الإشعاعي (تلقائي، عشوائي، حتمي، ومستقل عن العوامل الفيزيوكيميائية).",
            "استغلال مخطط سيغري $(N,Z)$ وتحديد مناطق عدم الاستقرار ($\\alpha, \\beta^-, \\beta^+$) مقارنة بمنطقة الاستقرار والمستقيم $N=Z$.",
            "تطبيق قانوني صودي للانحفاظ لكتابة معادلات $\\alpha, \\beta^-, \\beta^+, \\gamma$ وحساب عدد التفتتات المتتالية وتفسير نشأة $\\beta^-$ و $\\beta^+$."
          ]
        },
        {
          "id": "p04-ax2",
          "num": "المحور 02",
          "titleAr": "قانون التناقص الإشعاعي $N(t) = N_0 e^{-\\lambda t}$، ثابتة الزمن $\\tau$، عمر النصف $t_{1/2} = \\frac{\\ln 2}{\\lambda}$، والتأريخ بالنشاط $a(t)$",
          "titleFr": "Loi de décroissance radioactive, demi-vie et datation",
          "status": "completed",
          "requirements": [
            "صياغة وتطبيق قانون التناقص الإشعاعي للأنوية المتبقية والمتفتتة وللكتلة $m(t)$ وكمية المادة $n(t)$.",
            "تحديد ثابتة الزمن $\\tau = \\frac{1}{\\lambda}$ وعمر النصف $t_{1/2} = \\frac{\\ln 2}{\\lambda}$ مبيانياً وتحليلياً مع معادلة الأبعاد لوحدتيهما.",
            "توظيف النشاط الإشعاعي $a(t) = \\lambda N(t)$ بوحدة البكريل ($\\text{Bq}$ بتحويل $\\lambda$ إلى $\\text{s}^{-1}$) وتقنية التأريخ واختيار النويدة الملائمة."
          ]
        }
      ]
    },
    {
      "id": "phys-05",
      "num": "05",
      "unit": "الجزء 2: التحولات النووية (Nucléaire)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم والمختبر النووي والفرض 20/20)",
      "titleAr": "النوى والكتلة والطاقة",
      "titleFr": "Noyaux, masse et énergie",
      "summary": "علاقة تكافؤ الكتلة-الطاقة لأينشتاين $E = \\Delta m \\cdot c^2$، النقص الكتلي، طاقة الربط للنويدة $\\xi = E_l/A$، منحنى أستون، والانشطار والاندماج النووي.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°5 (20/20)",
      "simulator": {
        "navLabel": "⚛️ المختبر الطاقي ومنحنى أستون (4 أنماط)",
        "script": "./simulators/phys-05.js"
      },
      "axes": [
        {
          "id": "p05-ax1",
          "num": "المحور 01",
          "titleAr": "النقص الكتلي $\\Delta m$، طاقة الربط للنواة $E_l = \\Delta m \\cdot c^2$، وطاقة الربط بالنسبة لنويدة $\\xi = E_l/A$ ومنحنى أستون",
          "titleFr": "Défaut de masse, énergie de liaison et courbe d’Aston",
          "status": "completed",
          "requirements": [
            "تعريف وحساب النقص الكتلي $\\Delta m = [Z m_p + (A-Z)m_n] - m({}_{Z}^{A}X) > 0$ وطاقة الربط $E_\\ell = \\Delta m \\cdot c^2$ بوحدتَي $\\text{MeV}$ و $\\text{J}$.",
            "حساب طاقة الربط بالنسبة لنويدة $\\xi = E_\\ell / A$ لمقارنة استقرار النوى دون الوقوع في فخ مقارنة $E_\\ell$ الكلية.",
            "قراءة وتحليل منحنى أستون $-E_\\ell/A = f(A)$ لتحديد منطقة الاستقرار ($40 \\lesssim A \\lesssim 190$) وإبراز الفائدة الطاقية للاندماج والانشطار."
          ]
        },
        {
          "id": "p05-ax2",
          "num": "المحور 02",
          "titleAr": "الحصيلة الطاقية لتحول نووي $\\Delta E$ وتفاعلا الانشطار والاندماج النوويين",
          "titleFr": "Bilan énergétique, fission et fusion nucléaires",
          "status": "completed",
          "requirements": [
            "التمييز بين الانشطار النووي والاندماج النووي وكتابة معادلتيهما بقانوني صودي مع التعرف على التطبيقات والأخطار.",
            "حساب الحصيلة الطاقية $\\Delta E$ بالطرق الثلاث: بالكتل ($\\sum m_{\\text{prod}} - \\sum m_{\\text{réact}}$)، بطاقات الربط ($\\sum E_\\ell(\\text{réact}) - \\sum E_\\ell(\\text{prod})$)، وبمخطط الطاقة.",
            "استنتاج الطاقة المحررة $E_{\\text{lib}} = |\\Delta E|$ لنواة واحدة ولعينة ماكروسكوبية كتلتها $m$ عبر $E_{\\text{tot}} = N \\cdot E_{\\text{lib}}$."
          ]
        }
      ]
    },
    {
      "id": "phys-06",
      "num": "06",
      "unit": "الجزء 3: الكهرباء (Électricité)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر RC والفرض 20/20)",
      "titleAr": "ثنائي القطب RC",
      "titleFr": "Dipôle RC",
      "summary": "المكثف، العلاقة $i = C \\frac{du_C}{dt}$، المعادلة التفاضلية لشحن وتفريغ مكثف، ثابتة الزمن $\\tau = RC$، والطاقة الكهربائية المخزونة $E_e = \\frac{1}{2}Cu_C^2$.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°6 (20/20)",
      "simulator": {
        "navLabel": "🔋 مختبر ثنائي القطب RC (4 أنماط)",
        "script": "./simulators/phys-06.js"
      },
      "axes": [
        {
          "id": "p06-ax1",
          "num": "المحور 01",
          "titleAr": "المكثف، العلاقة بين الشحنة والتوتر $q = C \\cdot u_C$، وتجميع المكثفات على التوالي والتوازي",
          "titleFr": "Le condensateur et associations de condensateurs",
          "status": "completed",
          "requirements": [
            "تمثيل التوترين $u_R$ و$u_C$ في اصطلاح مستقبل وتحديد إشارة شحنتي لبوسي المكثف وتطبيق $q=Cu_C$ و$i=C\\frac{du_C}{dt}$.",
            "تعيين السعة $C$ مبيانياً انطلاقاً من الشحن بتيار ثابت $I_0$ ($u_C = \\frac{I_0}{C}t$) وإتقان التحويلات نحو الفاراد ($\\mu\\text{F}, \\text{nF}, \\text{pF}$).",
            "إثبات وتطبيق قوانين تجميع المكثفات على التوازي ($C_{\\text{éq}} = \\sum C_i$) وعلى التوالي ($\\frac{1}{C_{\\text{éq}}} = \\sum \\frac{1}{C_i}$) مع بيان الفائدة العملية لكل منهما."
          ]
        },
        {
          "id": "p06-ax2",
          "num": "المحور 02",
          "titleAr": "استجابة ثنائي القطب RC لرتبة توتر صاعدة ونازلة (المعادلة التفاضلية، الحل، وثابتة الزمن $\\tau = RC$)",
          "titleFr": "Réponse d’un dipôle RC à un échelon de tension",
          "status": "completed",
          "requirements": [
            "إثبات المعادلات التفاضلية للشحن ($u_C + RC\\frac{du_C}{dt} = E$) والتفريغ ($u_C + RC\\frac{du_C}{dt} = 0$) وتعيين حلول $u_C(t), q(t), i(t), u_R(t)$ بما فيها $u_C(0) \\neq 0$.",
            "التحقق من وحدة $\\tau = RC$ بمعادلة الأبعاد ($[T]$)، وتحديد $\\tau$ و$5\\tau$ مبيانياً ($0.63E$, $0.37E$ والمماس عند $t=0$) وأثر $R$ و$C$ و$E$.",
            "اقتراح تبيانة التركيب التجريبي وتوصيل راسم التذبذب (Masse, $Y_1, Y_2$ والزر INV) لمعاينة $u_C(t)$ و$u_R(t)$."
          ]
        },
        {
          "id": "p06-ax3",
          "num": "المحور 03",
          "titleAr": "الطاقة الكهربائية المخزونة في المكثف $E_e = \\frac{1}{2}Cu_C^2 = \\frac{1}{2}\\frac{q^2}{C}$",
          "titleFr": "Énergie électrique emmagasinée dans un condensateur",
          "status": "completed",
          "requirements": [
            "إثبات تعبير الطاقة الكهربائية المخزونة في المكثف انطلاقاً من القدرة $P = u_C i = \\frac{dE_e}{dt}$ وتوظيف الصيغ المكافئة $E_e = \\frac{1}{2}Cu_C^2 = \\frac{1}{2}\\frac{q^2}{C} = \\frac{1}{2}qu_C$.",
            "تحليل التطور الزمني للطاقة $E_e(t)$ أثناء الشحن والتفريغ مع تحديد ثابتة الزمن الطاقية $\\tau_E = \\frac{\\tau}{2}$ بمماس التفريغ وتجنب فخ $0.63E$ عند $\\tau$.",
            "إنجاز الحصيلة الطاقية للشحن ($E_{\\text{gén}} = CE^2$، $E_J = \\frac{1}{2}CE^2$، مردود $\\rho = 50\\%$) وحساب الطاقة المبددة بمفعول جول أثناء التفريغ وعند تجميع مكثفين."
          ]
        }
      ]
    },
    {
      "id": "phys-07",
      "num": "07",
      "unit": "الجزء 3: الكهرباء (Électricité)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر RL والفرض 20/20)",
      "titleAr": "ثنائي القطب RL",
      "titleFr": "Dipôle RL",
      "summary": "الوشيعة، التوتر $u_L = r i + L \\frac{di}{dt}$، استجابة ثنائي القطب RL لرتبة توتر صاعدة ونازلة، ثابتة الزمن $\\tau = \\frac{L}{R_T}$، الصمام الثنائي الحر، والطاقة المغنطيسية $E_m = \\frac{1}{2}Li^2$.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°7 (20/20)",
      "simulator": {
        "navLabel": "🧲 مختبر ثنائي القطب RL (4 أنماط)",
        "script": "./simulators/phys-07.js"
      },
      "axes": [
        {
          "id": "p07-ax1",
          "num": "المحور 01",
          "titleAr": "الوشيعة وتعبير التوتر بين مربطيها $u_L = r \\cdot i + L \\frac{di}{dt}$ وتأثيرها على التيار",
          "titleFr": "La bobine et tension à ses bornes",
          "status": "completed",
          "requirements": [
            "تمثيل التوتر $u_L$ والتيار $i$ للوشيعة في اصطلاح مستقبل وتطبيق $u_L = r \\cdot i + L \\frac{di}{dt}$ (و$u_L = L \\frac{di}{dt}$ للوشيعة المثالية) مع معرفة وحدتي $L$ ($\\text{H}$) و$r$ ($\\Omega$) ومعادلة أبعاد $L$.",
            "تفسير دور الوشيعة في تأخير إقامة وانقطاع التيار وإثبات اتصال شدة التيار $i(t)$ مقابل عدم اتصال التوتر $u_L(t)$ عند القفزات.",
            "تحديد المقاومة الداخلية $r$ في النظام الدائم المستمر ($U_{L,\\text{perm}} = r I_0$) ومعامل التحريض $L$ باستغلال تيار مثلثي $i(t)$ وعتبات $u_L(t)$ المربعة أو المائلة."
          ]
        },
        {
          "id": "p07-ax2",
          "num": "المحور 02",
          "titleAr": "المعادلة التفاضلية لإقامة وانقطاع التيار، الحل، ثابتة الزمن $\\tau = \\frac{L}{R+r}$، والطاقة المغنطيسية $E_m = \\frac{1}{2}Li^2$",
          "titleFr": "Établissement et rupture du courant dans un dipôle RL",
          "status": "completed",
          "requirements": [
            "إثبات المعادلتين التفاضليتين لإقامة وانقطاع التيار في ثنائي القطب $RL$ ($\\frac{L}{R_T}\\frac{di}{dt}+i=\\frac{E}{R_T}$ و$\\frac{L}{R_T}\\frac{di}{dt}+i=0$) وتعيين حلول $i(t), u_R(t), u_L(t)$ وبيان دور الصمام الثنائي الحر.",
            "التحقق من بُعد $\\tau = \\frac{L}{R+r}$ ($[T]$) وتحديدها مبيانياً ($0.63I_0$, $0.37I_0$, المماس عند $t=0$) وتحديد نظامي التشغيل ($5\\tau$) وأثر $R, L, E$.",
            "حساب واستغلال الطاقة المغنطيسية المخزنة $E_m = \\frac{1}{2}Li^2$ واتصالها وتجنب فخ تربيع النسبة عند $t=\\tau$ وتغير المقاومة المكافئة $R'$ أثناء الانقطاع."
          ]
        }
      ]
    },
    {
      "id": "phys-08",
      "num": "08",
      "unit": "الجزء 3: الكهرباء (Électricité)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر RLC والفرض 20/20)",
      "titleAr": "الذبذبات الحرة في دارة RLC متوالية",
      "titleFr": "Oscillations libres dans un circuit RLC série",
      "summary": "أنظمة التذبذب الثلاثة، المعادلة التفاضلية للدارة المثالية LC وللدارة RLC، الدور الخاص $T_0 = 2\\pi\\sqrt{LC}$، الدراسات الطاقية، وصيانة الذبذبات.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°8 (20/20)",
      "simulator": {
        "navLabel": "⚡ مختبر الذبذبات الحرة RLC (4 أنماط)",
        "script": "./simulators/phys-08.js"
      },
      "axes": [
        {
          "id": "p08-ax1",
          "num": "المحور 01",
          "titleAr": "التفريغ التذبذبي وأنظمة التذبذب الثلاثة (شبه الدوري، اللادوري، والحرج) وتأثير المقاومة الكلية",
          "titleFr": "Régimes d’oscillations libres dans un circuit RLC série",
          "status": "completed",
          "requirements": [
            "معرفة أنظمة التذبذب الحرة الثلاثة (شبه الدوري $R_t < R_c$، الحرج $R_t = R_c = 2\\sqrt{\\frac{L}{C}}$، اللادوري $R_t > R_c$) وتفسير تأثير المقاومة الكلية $R_t = R + r$ وتجنب فخ نسيان مقاومة الوشيعة $r$.",
            "إثبات المعادلة التفاضلية بدلالة $u_C(t)$ أو $q(t)$ في دارة $RLC$ متوالية ($\\frac{d^2 u_C}{dt^2} + \\frac{R_t}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$) وتفسير دور حد الخمود في تناقص الوسع.",
            "استثمار المنحنيات التجريبية عبر راسم التذبذب أو وسيط معلوماتي لقياس شبه الدور $T$ (واعتبار $T \\approx T_0$ عند الخمود الضعيف لاستنتاج $L$ أو $C$)."
          ]
        },
        {
          "id": "p08-ax2",
          "num": "المحور 02",
          "titleAr": "الدراسة التحليلية والطاقية للدارة المثالية LC والدور الخاص $T_0 = 2\\pi\\sqrt{LC}$",
          "titleFr": "Étude analytique et énergétique du circuit LC idéal",
          "status": "completed",
          "requirements": [
            "إثبات المعادلة التفاضلية للدارة المثالية $LC$ ($\\frac{d^2 u_C}{dt^2} + \\frac{1}{LC}u_C = 0$) والتحقق من بُعد الدور الخاص $T_0 = 2\\pi\\sqrt{LC}$ ($[T_0] = \\mathrm{T}$) وتأثير $L$ و$C$ على $T_0$ و$f_0$.",
            "كتابة وحل التعابير الجيبية لـ $u_C(t)$ و$q(t)$ و$i(t) = \\frac{dq}{dt}$ وتحديد $U_m$ و$I_m = C\\omega_0 U_m$ والطور $\\varphi_0$ انطلاقاً من الشروط البدئية (شحن أولي محض أو $(u_C(0), i(0)) \\ne (0,0)$).",
            "إثبات انحفاظ الطاقة الكلية $E_T = E_e + E_m = \\frac{1}{2}CU_m^2 = \\frac{1}{2}LI_m^2 = \\text{cte}$ في الدارة المثالية واستثمار المنحنيات الطاقية ($T_E = \\frac{T_0}{2}$) دون الوقوع في فخ جمع القيم القصوى أو دور الطاقة."
          ]
        },
        {
          "id": "p08-ax3",
          "num": "المحور 03",
          "titleAr": "تبدد الطاقة بمفعول جول في دارة RLC متوالية وصيانة الذبذبات بواسطة مولد يزود الدارة بتوتر $u_G = k \\cdot i$",
          "titleFr": "Bilan énergétique et entretien des oscillations",
          "status": "completed",
          "requirements": [
            "إثبات تناقص الطاقة الكلية في دارة $RLC$ بمفعول جول ($\\frac{dE_T}{dt} = -R_T i^2 \\le 0$)، تفسير المظهر السُّلّمي لمنحنى $E_T(t)$ عند قمم التوتر ($i = 0$)، وحساب الطاقة المبددة $E_J = |\\Delta E_T|$ بدقة.",
            "تطبيق قانون إضافية التوترات عند ربط جهاز صيانة يزوّد الدارة بتوتر $u_G = k\\cdot i$ لإثبات المعادلة التفاضلية $\\frac{d^2 u_C}{dt^2} + \\frac{R_T - k}{L}\\frac{du_C}{dt} + \\frac{1}{LC}u_C = 0$ واستخلاص شرط الصيانة الجيبية $k = R_T = R + r$.",
            "استثمار شرط الصيانة لحساب المقاومة الداخلية للوشيعة $r = k - R$، والربط الطاقي لتعويض المولد لمفعول جول آنياً ($\\mathcal{P}_G = k i^2 = R_T i^2 = \\mathcal{P}_J$)."
          ]
        }
      ]
    },
    {
      "id": "phys-09",
      "num": "09",
      "unit": "الجزء 3: الكهرباء (Électricité)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر AM والفرض 20/20)",
      "titleAr": "الموجات الكهرمغنطيسية وتضمين الوسع",
      "titleFr": "Ondes électromagnétiques et modulation d’amplitude",
      "summary": "نقل المعلومات بالموجات الكهرمغنطيسية، تضمين الوسع، نسبة التضمين $m = U_m/U_0$، شروط التضمين الجيد، ومراحل إزالة التضمين.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°9 (20/20)",
      "simulator": {
        "navLabel": "📡 مختبر التضمين وإزالة التضمين AM (4 أنماط)",
        "script": "./simulators/phys-09.js"
      },
      "axes": [
        {
          "id": "p09-ax1",
          "num": "المحور 01",
          "titleAr": "تضمين الوسع، تعبير التوتر المضمَّن، ونسبة التضمين $m$ وشروط التضمين الجيد ($m < 1$ و $F_P \\gg f_s$)",
          "titleFr": "Modulation d’amplitude et conditions d’une bonne modulation",
          "status": "completed",
          "requirements": [
            "معرفة خواص الموجات الكهرومغناطيسية ونقل المعلومات ($c \\approx 3 \\times 10^8\\text{ m/s}$ وتكافؤ تردد الهوائي الباعث والمستقبل) وتعبير التوتر المضمَّن عبر الدارة الضاربة $u_s(t) = A[1 + m\\cos(2\\pi f_s t)]\\cos(2\\pi F_p t)$.",
            "حساب نسبة التضمين $m = \\frac{S_m}{U_0} = \\frac{U_{\\max} - U_{\\min}}{U_{\\max} + U_{\\min}}$ مبيانياً أو بطريقة شبه المنحرف $m = \\frac{B - b}{B + b}$ ($B=2U_{\\max}, b=2U_{\\min}$) وتجنب فخ قراءة $2U_{\\max}$.",
            "التحقق من شرطي التضمين الجيد ($m \\lt 1$ و$F_p \\gg f_s$ أي $F_p \\ge 10f_s$) واستغلال طيف الترددات ($F_p - f_s,\\; F_p,\\; F_p + f_s$)."
          ]
        },
        {
          "id": "p09-ax2",
          "num": "المحور 02",
          "titleAr": "مراحل إزالة التضمين وشرط كشف الغلاف الجيد $T_P \\ll \\tau < T_s$ ودور دارة الانتقاء LC",
          "titleFr": "Démodulation d’amplitude et détection d’enveloppe",
          "status": "completed",
          "requirements": [
            "التعرف على الطوابق الثلاثة لمستقبِل راديو $AM$ وأدوار مرشحاتها: الدارة السدادة $LC$ توازي (مرشح ممرر للمنطقة لاختيار $F_p = f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$)، كاشف الغلاف ($D + R_2//C_2$ ممرر للترددات المنخفضة)، ومرشح إزالة المركبة المستمرة ($R_3 C_3$ ممرر للترددات العالية).",
            "تطبيق وتفسير شرط كشف الغلاف الجيد $T_p \\ll \\tau = R_2 C_2 \\lt T_s$ (أي $\\frac{1}{F_p} \\ll R_2 C_2 \\lt \\frac{1}{f_s}$) دون قلب المتراجحات والتمييز بين $\\tau \\le T_p$ و$\\tau \\ge T_s$.",
            "إثبات البُعد الزمني لثابتة الزمن $[RC] = \\mathrm{T}$ واختيار القيمة التجريبية الأنسب لـ $R$ أو $C$ لانتقاء المحطة وكشف غلافها بدقة."
          ]
        }
      ]
    },
    {
      "id": "phys-10",
      "num": "10",
      "unit": "الجزء 4: الميكانيك (Mécanique)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر نيوتن والفرض 20/20)",
      "titleAr": "قوانين نيوتن",
      "titleFr": "Les lois de Newton",
      "summary": "متجهة الموضع والسرعة والتسارع في معلم ديكارتي وأساس فريني، القانون الثاني لنيوتن $\\sum \\vec{F}_{ext} = m \\vec{a}_G$، والحركة المستقيمية على مستوى أفقي ومائل.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°10 (20/20)",
      "simulator": {
        "navLabel": "⚖️ مختبر قوانين نيوتن (4 أنماط)",
        "script": "./simulators/phys-10.js"
      },
      "axes": [
        {
          "id": "p10-ax1",
          "num": "المحور 01",
          "titleAr": "متجهة السرعة اللحظية ومتجهة التسارع في معلم ديكارتي وفي أساس فريني $(\\vec{u}, \\vec{n})$",
          "titleFr": "Vecteurs vitesse et accélération (Repère cartésien et base de Frenet)",
          "status": "completed",
          "requirements": [
            "استخراج تعبيري $\\vec{v}_G(\\dot{x},\\dot{y},\\dot{z})$ و $\\vec{a}_G(\\ddot{x},\\ddot{y},\\ddot{z})$ ومنظميهما في معلم ديكارتي، وحساب السرعة والتسارع تجريبياً بالتأطير ($2\\tau$) مع إقصاء الزمن لاستنتاج معادلة المسار.",
            "توظيف أساس فريني $\\vec{a}_G = a_T\\vec{u} + a_N\\vec{n}$ ($a_T = \\frac{dv}{dt}$ و $a_N = \\frac{v^2}{\\rho}$) وحساب شعاع الانحناء $\\rho$ ومنظم التسارع الكلي $a_G = \\sqrt{a_T^2 + a_N^2}$.",
            "تحديد طبيعة الحركة (متسارعة، متباطئة، منتظمة) بدقة باستعمال إشارة الجداء السلمي $\\vec{a}_G \\cdot \\vec{v}_G$."
          ]
        },
        {
          "id": "p10-ax2",
          "num": "المحور 02",
          "titleAr": "القانون الثاني لنيوتن وتطبيقه على حركة مركز قصور جسم صلب على مستوى أفقي أو مائل مع أو بدون احتكاك",
          "titleFr": "Deuxième loi de Newton et mouvements rectilignes",
          "status": "completed",
          "requirements": [
            "صياغة القانون الثاني لنيوتن $\\sum\\vec{F}_{ext} = m\\vec{a}_G$ في معلم أرضي غاليلي مع جرد القوى الخارجية ومعادلة الأبعاد $[F] = \\mathrm{M}\\mathrm{L}\\mathrm{T}^{-2}$.",
            "إسقاط القوى ($\\vec{P}, \\vec{R}_N, \\vec{f}, \\vec{T}$) على مستوى أفقي أو مائل بزاوية $\\alpha$ (صعوداً ونزولاً) لتحديد التسارع $a_G$ والمعادلات الزمنية والعلاقة $v_B^2 - v_A^2 = 2a_x(x_B-x_A)$.",
            "حساب المقادير التحريكية: $f$، $R_N$، شدة رد الفعل الكلي $R = \\sqrt{R_N^2 + f^2}$، وزاوية ومعامل الاحتكاك $\\tan\\varphi = \\frac{f}{R_N}$ واستغلال مخطط السرعة $v(t)$."
          ]
        }
      ]
    },
    {
      "id": "phys-11",
      "num": "11",
      "unit": "الجزء 4: الميكانيك (Mécanique)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر السقوط الرأسي والفرض 20/20)",
      "titleAr": "تطبيقات: السقوط الرأسي لجسم صلب",
      "titleFr": "Applications : Chute verticale d’un solide",
      "summary": "السقوط الرأسي باحتكاك في مائع (دافعة أرخميدس وقوة الاحتكاك $f = kv^n$)، المعادلة التفاضلية، السرعة الحدية $v_{lim}$، طريقة أويلر، والسقوط الرأسي الحر.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°11 (20/20)",
      "simulator": {
        "navLabel": "🪂 مختبر السقوط الرأسي (4 أنماط)",
        "script": "./simulators/phys-11.js"
      },
      "axes": [
        {
          "id": "p11-ax1",
          "num": "المحور 01",
          "titleAr": "السقوط الرأسي باحتكاك في مائع: المعادلة التفاضلية، التسارع البدئي $a_0$، السرعة الحدية $v_{lim}$، الزمن المميز $\\tau$، وطريقة أويلر",
          "titleFr": "Chute verticale avec frottement fluide et méthode d’Euler",
          "status": "completed",
          "requirements": [
            "جرد القوى (الوزن $\\vec{P}$، دافعة أرخميدس $\\vec{F}_A$، وقوة الاحتكاك المائع $\\vec{f} = -kv^n\\vec{k}$) وإثبات المعادلة التفاضلية $\\frac{dv_G}{dt} = A - Bv_G^n$ بتطبيق القانون الثاني لنيوتن.",
            "استغلال منحنى $v_G(t)$ للتمييز بين النظام البدئي والنظام الدائم وتعيين $a_0 = A$، السرعة الحدية $v_\\ell = (A/B)^{1/n}$، الزمن المميز $\\tau = v_\\ell/a_0$، ووحدة معامل الاحتكاك $k$ بالتحليل البعدي.",
            "تطبيق طريقة أويلر التكرارية ($a_i = A - Bv_i^n$ و $v_{i+1} = v_i + a_i\\Delta t$) لحساب السرعة والتسارع رقمياً بخطوة زمنية $\\Delta t$."
          ]
        },
        {
          "id": "p11-ax2",
          "num": "المحور 02",
          "titleAr": "السقوط الرأسي الحر والمعادلات الزمنية للحركة $v_z(t)$ و $z(t)$",
          "titleFr": "Chute verticale libre d’un solide",
          "status": "completed",
          "requirements": [
            "تعريف السقوط الحر ($\\vec{P}$ فقط $\\implies \\vec{a}_G = \\vec{g}$ مستقل عن الكتلة) وكتابة المعادلتين التفاضليتين والزمنيتين $v_z(t) = \\pm gt + v_{0z}$ و $z(t) = \\pm\\frac{1}{2}gt^2 + v_{0z}t + z_0$ حسب توجيه $(Oz)$.",
            "تحديد إحداثيات الذروة $S$ ($v_S=0$ مع بقاء $a_S=-g \\neq 0$) عند القذف الصاعد وحل معادلة الاصطدام والتمكن من العلاقة المستقلة عن الزمن $v_B^2 - v_A^2 = 2a_z(z_B-z_A)$.",
            "تفسير تزامن السقوط الحر لأجسام مختلفة الكتل وتوظيف الشروط البدئية في المسائل التطبيقية."
          ]
        }
      ]
    },
    {
      "id": "phys-12",
      "num": "12",
      "updatedAt": "2026-12-11T05:00:00Z",
      "unit": "الجزء 4: الميكانيك (Mécanique)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر الحركات المستوية والفرض 20/20)",
      "titleAr": "تطبيقات: الحركات المستوية (القذيفة، المجال المغناطيسي $\\vec{B}$، والأقمار الاصطناعية)",
      "titleFr": "Applications : Mouvements plans (Projectile, champ B et satellites)",
      "summary": "حركة قذيفة في مجال الثقالة المنتظم (المعادلات الزمنية، المسار، القمة $S$، المدى $P$)، حركة دقيقة مشحونة في مجال مغناطيسي منتظم $\\vec{B}$ والانحراف المغناطيسي $D_m$، وحركة الكواكب والأقمار الاصطناعية وقوانين كيبلر.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°12 (20/20)",
      "simulator": {
        "navLabel": "🚀 مختبر الحركات المستوية (4 أنماط)",
        "script": "./simulators/phys-12.js"
      },
      "axes": [
        {
          "id": "p12-ax1",
          "num": "المحور 01",
          "titleAr": "حركة قذيفة في مجال الثقالة المنتظم: المعادلات الزمنية، معادلة المسار $y(x)$، إحداثيات قمة المسار $S$، والمدى $P$",
          "titleFr": "Mouvement d’un projectile dans un champ de pesanteur uniforme",
          "status": "completed",
          "requirements": [
            "تطبيق القانون الثاني لنيوتن في مجال ثقالة منتظم لإثبات $a_x=0$ و $a_y=-g$ واستخراج المعادلتين الزمنيتين $x(t)$ و $y(t)$ ومعادلة المسار الشلجمية $y(x)$.",
            "تحديد إحداثيات قمة المسار $S$ ($v_y=0$ مع بقاء $v_S=v_0\\cos\\alpha \\neq 0$) والمدى الأفقي $P$ عند $y=y_0$ أو حل معادلة السقوط للأرض عند $y_0 \\gt 0$.",
            "توظيف معادلة المسار والشروط البدئية لحل مسائل اجتياز الحواجز أو القذف الأفقي ($\\alpha=0$)."
          ]
        },
        {
          "id": "p12-ax2",
          "num": "المحور 02",
          "titleAr": "قوانين كيبلر الثلاثة وتطبيق القانون الثاني لنيوتن على الحركة الدائرية المنتظمة لكوكب أو قمر اصطناعي ($v$, $T$, والمدار الجيوساكن)",
          "titleFr": "Mouvement des planètes et des satellites artificiels",
          "status": "completed",
          "requirements": [
            "صياغة قوانين كيبلر الثلاثة وتوظيف المرجع المركزي الأرضي أو الشمسي والتجاذب الكوني الجاذب مركزياً.",
            "إثبات دائرية وانتظام الحركة في أساس فريني، وإثبات تعبيري السرعة المدارية $v = \\sqrt{\\frac{GM_T}{r}}$ والدور المداري وإثبات القانون الثالث لكيبلر $\\frac{T^2}{r^3} = \\frac{4\\pi^2}{GM_T}$ (وعلاقته بـ $g_0 R_T^2$).",
            "التحقق من الشروط الثلاثة للقمر الساكن بالنسبة للأرض (مستوى خط الاستواء، نفس منحى الدوران، و$T \\approx 24\\text{ h}$)."
          ]
        },
        {
          "id": "p12-ax3",
          "num": "المحور 03",
          "titleAr": "حركة دقيقة مشحونة في مجال مغناطيسي منتظم $\\vec{B}$: قوة لورنتز، المسار الدائري ($R = \\frac{mv_0}{|q|B}$)، والانحراف المغناطيسي $D_m$",
          "titleFr": "Particule chargée dans un champ magnétique uniforme B et déflexion magnétique",
          "status": "completed",
          "requirements": [
            "تحديد مميزات قوة لورنتز $\\vec{F} = q(\\vec{v} \\wedge \\vec{B})$ وتعيين منحاها بقاعدة اليد اليمنى مع الانتباه لإشارة الشحنة $q$.",
            "إثبات أن حركة الدقيقة في مجال مغناطيسي منتظم ($\\vec{B} \\perp \\vec{v}_0$) مستوية ودائرية ومنتظمة في أساس فريني ($v=v_0=\\text{Cte}$, $R=\\frac{mv_0}{|q|B}$, $T=\\frac{2\\pi m}{|q|B}$).",
            "حساب الانحراف المغناطيسي $D_m \\approx \\frac{\\ell \\cdot L}{R} = \\frac{|q|B\\ell L}{mv_0}$ عند الزوايا الصغيرة والتطبيق في فرز النظائر."
          ]
        }
      ]
    },
    {
      "id": "phys-13",
      "num": "13",
      "updatedAt": "2026-12-12T05:00:00Z",
      "unit": "الجزء 4: الميكانيك (Mécanique)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر الدوران والفرض 20/20)",
      "titleAr": "دوران جسم صلب حول محور ثابت",
      "titleFr": "Rotation d’un solide autour d’un axe fixe",
      "summary": "الأفصول الزاوي $\\theta$، السرعة الزاوية $\\omega = \\dot{\\theta}$، التسارع الزاوي $\\ddot{\\theta}$، والعلاقة الأساسية للديناميك في حالة الدوران $\\sum \\mathcal{M}_{\\Delta}(\\vec{F}_{ext}) = J_{\\Delta} \\cdot \\ddot{\\theta}$.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°13 (20/20)",
      "simulator": {
        "navLabel": "🌀 مختبر دوران جسم صلب (4 أنماط)",
        "script": "./simulators/phys-13.js"
      },
      "axes": [
        {
          "id": "p13-ax1",
          "num": "المحور 01",
          "titleAr": "معادلات الحركة الدورانية والعلاقة بين المقادير الخطية والمقادير الزاوية ($s = r\\theta$, $v = r\\dot{\\theta}$, $a_T = r\\ddot{\\theta}$)",
          "titleFr": "Repérage angulaire et cinématique de rotation",
          "status": "completed",
          "requirements": [
            "معلمة نقطة من جسم في دوران بالأفصول الزاوي $\\theta(t)$ والسرعة الزاوية $\\dot{\\theta}(t)$ والتسارع الزاوي $\\ddot{\\theta}(t)$.",
            "استغلال العلاقات الخطية–الزاوية في أساس فريني: $s = r\\theta$، $v = r|\\dot{\\theta}|$، $a_T = r\\ddot{\\theta}$ و $a_N = r\\dot{\\theta}^2$.",
            "كتابة واستثمار المعادلات الزمنية للدوران المتغير بانتظام والعلاقة المستقلة عن الزمن $\\dot{\\theta}_B^2 - \\dot{\\theta}_A^2 = 2\\ddot{\\theta}(\\theta_B - \\theta_A)$."
          ]
        },
        {
          "id": "p13-ax2",
          "num": "المحور 02",
          "titleAr": "العلاقة الأساسية للديناميك في حالة الدوران $\\sum \\mathcal{M}_{\\Delta} = J_{\\Delta} \\cdot \\ddot{\\theta}$ وتطبيقها على مجموعة ميكانيكية (بكرة + جسم معلق)",
          "titleFr": "Relation fondamentale de la dynamique en rotation",
          "status": "completed",
          "requirements": [
            "تطبيق العلاقة الأساسية للتحريك في الدوران $\\sum \\mathcal{M}_{\\Delta}(\\vec{F}_{\\text{ext}}) = J_{\\Delta}\\ddot{\\theta}$ لتعيين التسارع الزاوي أو عزم القصور $J_{\\Delta}$.",
            "دراسة مجموعة ميكانيكية مقترنة (جسم في إزاحة + بكرة في دوران) باستعمال شروط الربط $a = r\\ddot{\\theta}$ و $T = T'$ على نفس مقطع الخيط.",
            "التمييز الصارم لحالة كتلتين على طرفي بكرة ذات عزم قصور $J_{\\Delta} \\neq 0$ حيث $T_1 \\neq T_2$ مع تعليل انعدام عزوم القوى القاطعة للمحور."
          ]
        }
      ]
    },
    {
      "id": "phys-14",
      "num": "14",
      "updatedAt": "2026-12-13T11:16:15Z",
      "unit": "الجزء 4: الميكانيك (Mécanique)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر المتذبذبات والفرض 20/20)",
      "titleAr": "المجموعات الميكانيكية المتذبذبة",
      "titleFr": "Systèmes mécaniques oscillants",
      "summary": "النواس المرن، نواس اللي، النواس الوازن، والنواس البسيط، المعادلات التفاضلية، الدور الخاص $T_0$، وظاهرة الخمود والرنين الميكانيكي.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°14 (20/20)",
      "simulator": {
        "navLabel": "🕰️ مختبر المتذبذبات الميكانيكية (4 أنماط)",
        "script": "./simulators/phys-14.js"
      },
      "axes": [
        {
          "id": "p14-ax1",
          "num": "المحور 01",
          "titleAr": "النواس المرن (الأفقي، المائل، والرأسي): قوة الارتداد $\\vec{T} = -kx\\vec{i}$، المعادلة التفاضلية، الحل الجيبي، والدور الخاص $T_0 = 2\\pi\\sqrt{\\frac{m}{k}}$",
          "titleFr": "Le pendule élastique",
          "status": "completed",
          "requirements": [
            "كتابة مميزات قوة الارتداد المطبقة من طرف نابض ($\\vec{T} = -K\\Delta\\ell\\,\\vec{i}$) واستثمار شرط التوازن $mg\\sin\\alpha = K\\Delta\\ell_0$ في الوضعين المائل والرأسي لإثبات $\\ddot{x} + \\frac{K}{m}x = 0$.",
            "استغلال المعادلات الزمنية $x(t) = X_m\\cos\\left(\\frac{2\\pi}{T_0}t + \\varphi_0\\right)$ و $\\dot{x}(t)$ و $\\ddot{x}(t)$ وتحديد $X_m$ و $\\varphi_0$ من الشروط البدئية.",
            "إثبات واستغلال الدور الخاص $T_0 = 2\\pi\\sqrt{\\frac{m}{K}}$ (وكذلك للمجموعة المركبة: جسم + بكرة + نابض) ومعرفة استقلاليته عن $X_m$ و $\\alpha$ و $g$."
          ]
        },
        {
          "id": "p14-ax2",
          "num": "المحور 02",
          "titleAr": "نواس اللي ($T_0 = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{C}}$)، النواس الوازن ($T_0 = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{m \\cdot g \\cdot d}}$)، والنواس البسيط في حالة الذبذبات الصغيرة",
          "titleFr": "Pendule de torsion, pendule pesant et pendule simple",
          "status": "completed",
          "requirements": [
            "تطبيق RFD على نواس اللي ($\\mathcal{M}_C = -C\\theta$) لإثبات $\\ddot{\\theta} + \\frac{C}{J_{\\Delta}}\\theta = 0$ واستغلال دوره الخاص $T_0 = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{C}}$ المستقل عن $g$.",
            "تطبيق RFD على النواس الوازن في حالة الذبذبات الصغيرة ($\\sin\\theta \\approx \\theta$ بالراديان) لإثبات $\\ddot{\\theta} + \\frac{mgd}{J_{\\Delta}}\\theta = 0$ واستنتاج $T_0 = 2\\pi\\sqrt{\\frac{J_{\\Delta}}{mgd}}$.",
            "تعريف النواس البسيط المواقت للنواس الوازن ($T_0 = 2\\pi\\sqrt{\\frac{\\ell}{g}}$) وتحديد طوله المواقت $\\ell = \\frac{J_{\\Delta}}{m\\,d}$."
          ]
        },
        {
          "id": "p14-ax3",
          "num": "المحور 03",
          "titleAr": "خمود التذبذبات الميكانيكية وظاهرة الرنين الميكانيكي",
          "titleFr": "Amortissement et phénomène de résonance mécanique",
          "status": "completed",
          "requirements": [
            "التمييز مبيانياً بين الخمود المائع (تناقص أسي للوسع؛ نظام شبه دوري حيث $T \\approx T_0$ أو حرج/لادوري) والخمود الصلب بالاحتكاك الجاف (تناقص خطي للوسع).",
            "تحديد المثير ($N_e$) والرنان ($N_0$) في التذبذبات القسرية والتعبير عن شرط حدوث الرنين الميكانيكي ($N_e \\approx N_0$).",
            "تفسير تأثير شدة الخمود على حدة الرنين (رنين حاد عند خمود ضعيف مقابل رنين ضبابي عند خمود قوي لحماية المنشآت)."
          ]
        }
      ]
    },
    {
      "id": "phys-15",
      "num": "15",
      "updatedAt": "2026-12-14T05:00:00Z",
      "unit": "الجزء 4: الميكانيك (Mécanique)",
      "status": "active",
      "progressText": "مكتمل (100% — المعجم ومختبر الطاقة الميكانيكية والفرض 20/20)",
      "titleAr": "المظاهر الطاقية للتذبذبات الميكانيكية",
      "titleFr": "Aspects énergétiques des oscillations mécaniques",
      "summary": "شغل قوة، طاقة الوضع المرنة $E_{pe} = \\frac{1}{2}kx^2$، طاقة الوضع اللي $E_{pt} = \\frac{1}{2}C\\theta^2$، طاقة الوضع الثقالية، والطاقة الميكانيكية للنواس المرن والوازن ولي.",
      "hasLexique": true,
      "hasExam": true,
      "examNavLabel": "📝 الفرض المحروس N°15 (20/20)",
      "simulator": {
        "navLabel": "⚡ مختبر الطاقة الميكانيكية (4 أنماط)",
        "script": "./simulators/phys-15.js"
      },
      "axes": [
        {
          "id": "p15-ax1",
          "num": "المحور 01",
          "titleAr": "شغل قوة الارتداد وطاقة الوضع المرنة $E_{pe} = \\frac{1}{2}kx^2 + Cte$ والدراسة الطاقية للنواس المرن",
          "titleFr": "Étude énergétique du pendule élastique",
          "status": "completed",
          "requirements": [
            "حساب شغل قوة الارتداد $W_{A\\to B}(\\vec{T}) = \\frac{1}{2}K(x_A^2 - x_B^2) = -\\Delta E_{pe}$ وتعبير طاقة الوضع المرنة $E_{pe} = \\frac{1}{2}Kx^2 + \\text{Cte}$.",
            "دمج $E_{pp} + E_{pe} = \\frac{1}{2}Kx^2$ عند التوازن في الوضعين المائل والرأسي وكتابة الطاقة الميكانيكية $E_m = \\frac{1}{2}m\\dot{x}^2 + \\frac{1}{2}Kx^2$.",
            "استغلال مخططات الطاقة $E(x)$ و $E(t)$ (بدور طاقي $\\frac{T_0}{2}$) وانحفاظ $E_m$ أو تناقصها بالاحتكاك ($\\Delta E_m = W(\\vec{f}) \\lt 0$)."
          ]
        },
        {
          "id": "p15-ax2",
          "num": "المحور 02",
          "titleAr": "الدراسة الطاقية لنواس اللي ($E_{pt} = \\frac{1}{2}C\\theta^2$) وللنواس الوازن وانحفاظ أو عدم انحفاظ الطاقة الميكانيكية $E_m$",
          "titleFr": "Étude énergétique du pendule de torsion et du pendule pesant",
          "status": "completed",
          "requirements": [
            "حساب شغل مزدوجة اللي $W_{1\\to 2} = \\frac{1}{2}C(\\theta_1^2 - \\theta_2^2)$ وتوظيف $E_m = \\frac{1}{2}J_{\\Delta}\\dot{\\theta}^2 + \\frac{1}{2}C\\theta^2$ ومخططات الطاقة.",
            "استغلال طاقة الوضع الثقالية الدقيقة $E_{pp} = mgd(1 - \\cos\\theta)$ وتقريب الذبذبات الصغيرة ($E_{pp} \\approx \\frac{1}{2}mgd\\theta^2$ بالراديان) في النواس الوازن.",
            "تطبيق انحفاظ أو تغير الطاقة الميكانيكية لاستنتاج السرعات الزاوية وعزم الاحتكاك المقاوم $|\\mathcal{M}_f|$ وعتبة الدوران المستمر $2mgd$."
          ]
        }
      ]
    }
  ]
});
