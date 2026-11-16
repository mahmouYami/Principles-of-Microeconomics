 

        function switchView(viewId) {

            document.querySelectorAll('.page-container').forEach(page => page.classList.remove('active-page'));

            document.getElementById(viewId).classList.add('active-page');

            window.scrollTo({ top: 0, behavior: 'smooth' }); // يرجعك لأول الصفحة لما تبدل بين الصفحات

        }



        function enterPlatform(mode) {

            document.getElementById('bg-overlay').classList.add('dark-mode');

            switchView('view-home');

            const studyCard = document.getElementById('card-study');

            const examCards = document.querySelectorAll('.card-exam');

            const subtitle = document.getElementById('dashboard-subtitle');



            if (mode === 'learn') {

                subtitle.innerText = "Learning Mode Active";

                studyCard.style.display = 'flex';

                examCards.forEach(card => card.style.display = 'none');

            } else if (mode === 'battle') {

                subtitle.innerText = "Battle Mode Active";

                studyCard.style.display = 'none';

                examCards.forEach(card => card.style.display = 'flex');

            }

        }



        function goHome() {

            document.getElementById('bg-overlay').classList.remove('dark-mode');

            switchView('view-landing');

        }



        function toggleAccordion(header) {

            const item = header.parentElement;

            const allItems = document.querySelectorAll('.accordion-item');

            allItems.forEach(i => { if (i !== item) i.classList.remove('active'); });

            item.classList.toggle('active');

        }



        const midtermQuestions = [const questions = [
    {
        q: "إذا كانت التكلفة الكلية لإنتاج 10 وحدات 500 جنيه ومتوسط التكلفة المتغيرة 30 جنيهاً، فإن التكلفة الثابتة تساوي 200 جنيه.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "1. نحسب التكلفة المتغيرة الكلية (TVC): TVC = AVC × Q = 30 × 10 = 300 جنيه. 2. نحسب التكلفة الثابتة (TFC): TFC = TC - TVC = 500 - 300 = 200 جنيه."
    },
    {
        q: "المسافة الرأسية بين منحنى متوسط التكلفة الكلية ومنحنى متوسط التكلفة المتغيرة تتسع كلما زاد حجم الإنتاج.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "المسافة الرأسية بين منحنى متوسط التكلفة الكلية (ATC) ومنحنى متوسط التكلفة المتغيرة (AVC) تمثل متوسط التكلفة الثابتة (AFC)، حيث إن: ATC - AVC = AFC. وبما أن متوسط التكلفة الثابتة يتناقص باستمرار كلما زاد حجم الإنتاج (لأن التكلفة الثابتة الكلية تُقسم على عدد أكبر من الوحدات)، فإن هذه المسافة الرأسية تضيق (تتقارب) ولا تتسع."
    },
    {
        q: "إذا كانت مرونة الطلب السعرية تساوي 2 وأراد البائع زيادة الكمية المباعة بنسبة 10%، فعليه خفض السعر بنسبة 20%.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "مرونة الطلب السعرية (Ed) = التغير النسبي في الكمية المطلوبة / التغير النسبي في السعر. 2 = 10% / نسبة خفض السعر. نسبة خفض السعر = 10% / 2 = 5%. إذن عليه خفض السعر بنسبة 5% وليس 20%."
    },
    {
        q: "الطلب على شاي من ماركة معينة أقل مرونة من الطلب على الشاي عموماً.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "الطلب على ماركة معينة يكون أكثر مرونة من الطلب على السلعة عموماً؛ لأن المستهلك يجد بدائل كثيرة (ماركات أخرى من الشاي) يمكنه التحول إليها بسهولة إذا ارتفع سعر هذه الماركة."
    },
    {
        q: "إذا ارتفع إيجار المصنع (تكلفة ثابتة)، يرتفع متوسط التكلفة الكلية ولا تتغير التكلفة الحدية.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "إيجار المصنع هو تكلفة ثابتة (TFC)، وزيادتها تؤدي لزيادة التكلفة الكلية (TC) ومن ثم زيادة متوسط التكلفة الكلية (ATC). أما التكلفة الحدية (MC) فتعتمد فقط على التغير في التكلفة المتغيرة (MC = ΔTC / ΔQ = ΔTVC / ΔQ)، لذلك لا تتأثر بتغير التكاليف الثابتة."
    },
    {
        q: "إذا خفّض البائع سعر سلعته فزاد إيراده الكلي، فالطلب على هذه السلعة مرن.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "عندما يكون الطلب مرناً (Ed > 1)، فإن نسبة الزيادة في الكمية المطلوبة تكون أكبر من نسبة الانخفاض في السعر؛ مما يؤدي إلى زيادة الإيراد الكلي (TR = P × Q) عند خفض السعر."
    },
    {
        q: "في المدى القصير، مجموع التكاليف الحدية لكل الوحدات المنتجة يساوي التكلفة الكلية.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "مجموع التكاليف الحدية (∑MC) يساوي التكلفة المتغيرة الكلية (TVC) فقط، وليس التكلفة الكلية (TC)؛ لأن التكلفة الحدية لا تشمل التكاليف الثابتة (TFC) التي يتحملها المشروع حتى عند صفر إنتاج."
    },
    {
        q: "مرونة الطلب السعرية في المدى الطويل تكون غالباً أكبر منها في المدى القصير.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "في المدى الطويل، يتوفر للمستهلكين وقت كافٍ لتعديل عاداتهم الاستهلاكية والبحث عن بدائل أكثر للسلعة إذا ارتفع سعرها؛ لذلك يكون الطلب أكثر مرونة في المدى الطويل مقارنة بالمدى القصير."
    },
    {
        q: "على منحنى الطلب الخطي (المستقيم) تكون مرونة الطلب السعرية ثابتة عند كل النقاط، لأن ميل المنحنى ثابت.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "على منحنى الطلب الخطي، الميل ثابت بالفعل، لكن مرونة الطلب السعرية تتغير من نقطة لأخرى على طول المنحنى (تكون أكبر من الواحد في الجزء العلوي، وتساوي الواحد في المنتصف، وأقل من الواحد في الجزء السفلي)؛ لأن المرونة تعتمد على النسبة بين السعر والكمية (P / Q) وليس على الميل فقط."
    },
    {
        q: "إذا كان متوسط التكلفة الكلية 50 جنيهاً عند إنتاج 20 وحدة ومتوسط التكلفة الثابتة 10 جنيهات، فإن التكلفة المتغيرة الكلية تساوي 800 جنيه.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "1. نحسب متوسط التكلفة المتغيرة (AVC): AVC = ATC - AFC = 50 - 10 = 40 جنيهاً. 2. نحسب التكلفة المتغيرة الكلية (TVC): TVC = AVC × Q = 40 × 20 = 800 جنيه."
    },
    {
        q: "إذا حقق المشروع ربحاً محاسبياً موجباً، فلا بد أن يكون ربحه الاقتصادي موجباً أيضاً.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "الربح المحاسبي يطرح التكاليف الصريحة فقط من الإيرادات، بينما الربح الاقتصادي يطرح التكاليف الصريحة والتكاليف الضمنية (تكلفة الفرصة البديلة) معاً. لذلك، قد يحقق المشروع ربحاً محاسبياً موجباً، لكن إذا كانت التكاليف الضمنية أكبر من هذا الربح، فسيكون الربح الاقتصادي صفراً أو سالباً (خسارة اقتصادية)."
    },
    {
        q: "إذا ارتفعت التكلفة الكلية من 400 إلى 460 جنيهاً عند زيادة الإنتاج من 10 إلى 12 وحدة، فإن متوسط التكلفة الكلية يرتفع.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "1. نحسب متوسط التكلفة الكلية (ATC1) عند إنتاج 10 وحدات: ATC1 = 400 / 10 = 40 جنيهاً. 2. نحسب متوسط التكلفة الكلية (ATC2) عند إنتاج 12 وحدة: ATC2 = 460 / 12 ≈ 38.33 جنيهاً. بما أن المتوسط انخفض من 40 إلى 38.33 جنيهاً، فإن العبارة خاطئة."
    },
    {
        q: "إذا كان العرض عديم المرونة تماماً، فإن زيادة الطلب ترفع السعر دون أن تتغير الكمية المتبادلة.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "العرض عديم المرونة تماماً (Es = 0) يعني أن الكمية المعروضة ثابتة تماماً مهما تغير السعر (يمثله خط رأسي موازٍ لمحور السعر). وبالتالي، عند زيادة الطلب ينتقل منحنى الطلب إلى اليمين فيرتفع السعر التوازني بينما تظل الكمية المتبادلة ثابتة دون تغيير."
    },
    {
        q: "في المدى الطويل تصبح كل التكاليف متغيرة، ولذلك لا يوجد منحنى لمتوسط التكلفة الثابتة في المدى الطويل.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "في المدى الطويل، يتمكن المشروع من تغيير جميع عناصر الإنتاج (بما في ذلك حجم المصنع والآلات)، لذا لا توجد تكاليف ثابتة، وتكون جميع التكاليف متغيرة؛ وبالتالي لا يوجد منحنى لمتوسط التكلفة الثابتة (AFC) في المدى الطويل."
    },
    {
        q: "ما دامت التكلفة الحدية متزايدة، فإن متوسط التكلفة الكلية يكون متزايداً أيضاً.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "تبدأ التكلفة الحدية (MC) في التزايد بعد وصولها إلى أدنى نقطة لها، ولكن طالما أن قيمة التكلفة الحدية أقل من متوسط التكلفة الكلية (MC < ATC)، فإن متوسط التكلفة الكلية يستمر في التناقص. لا يبدأ ATC في التزايد إلا عندما تصبح التكلفة الحدية أكبر منه (MC > ATC)."
    },
    {
        q: "يقطع منحنى التكلفة الحدية منحنى متوسط التكلفة المتغيرة عند أدنى نقطة له، وذلك عند كمية أقل من الكمية التي يبلغ عندها متوسط التكلفة الكلية أدناه.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "منحنى التكلفة الحدية (MC) يقطع كلاً من منحنى متوسط التكلفة المتغيرة (AVC) ومنحنى متوسط التكلفة الكلية (ATC) عند أدنى نقطة لكل منهما. وبما أن منحنى ATC يقع أعلى منحنى AVC (بمقدار متوسط التكلفة الثابتة AFC)، فإن أدنى نقطة لـ AVC تتحقق دائماً عند حجم إنتاج أقل من حجم الإنتاج الذي تتحقق عنده أدنى نقطة لـ ATC."
    },
    {
        q: "كلما زاد عدد البدائل القريبة للسلعة، قلّت مرونة الطلب السعرية عليها.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "كلما زاد عدد البدائل القريبة للسلعة، زادت مرونة الطلب السعرية عليها؛ لأن المستهلك يستطيع الاستغناء عنها والتحول بسهولة إلى البدائل المتاحة إذا ارتفع سعرها."
    },
    {
        q: "إذا ارتفع السعر من 20 إلى 25 جنيهاً فانخفضت الكمية المطلوبة من 100 إلى 90 وحدة، فإن الطلب غير مرن والإيراد الكلي يرتفع.",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "1. حساب مرونة الطلب السعرية (Ed): التغير النسبي في الكمية = (90 - 100) / 100 = -10%. التغير النسبي في السعر = (25 - 20) / 20 = +25%. Ed = |-10% / 25%| = 0.4. بما أن المرونة (0.4) أقل من الواحد الصحيح، فالطلب غير مرن. 2. حساب الإيراد الكلي (TR = P × Q): الإيراد الكلي قبل ارتفاع السعر: 20 × 100 = 2000 جنيه. الإيراد الكلي بعد ارتفاع السعر: 25 × 90 = 2250 جنيه. إذن الإيراد الكلي يرتفع فعلاً."
    },
    {
        q: "إذا كانت المرونة الدخلية للطلب على سلعة 0.4، فإن نصيب هذه السلعة من دخل المستهلك ينخفض كلما زاد دخله (مع ثبات سعرها).",
        c: ["صح", "خطأ"],
        a: 0,
        exp: "المرونة الدخلية تساوي 0.4 (أي موجبة وأقل من الواحد الصحيح: 0 < Ey < 1)، وهذا يعني أنها سلعة عادية ضرورية. وبما أن نسبة الزيادة في الكمية المطلوبة (وبالتالي الإنفاق عليها مع ثبات السعر) تكون أقل من نسبة الزيادة في الدخل، فإن نصيبها النسبي من دخل المستهلك ينخفض كلما زاد الدخل (قانون إنجل)."
    },
    {
        q: "إذا ارتفع سعر السلعة (أ) بنسبة 10% فانخفضت الكمية المطلوبة من السلعة (ب) بنسبة 5%، فالسلعتان بديلتان.",
        c: ["صح", "خطأ"],
        a: 1,
        exp: "نحسب مرونة الطلب التقاطعية (Exy): Exy = التغير النسبي في كمية (ب) / التغير النسبي في سعر (أ) = -5% / +10% = -0.5. بما أن الإشارة سالبة (ارتفاع سعر إحداهما أدى لانخفاض الطلب على الأخرى)، فالسلعتان مكملتان وليستا بديلتين."
    }
];


        const lastYearQuestions = [{ q: "اكتب سؤال العام الماضي هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 2, exp: "الشرح هنا" }];

        const generalQuestions = [ {
    q: "سعر السلعة ارتفع من 20 إلى 25 جنيها فانخفضت الكمية المطلوبة من 400 إلى 360 وحدة؛ إذن انخفض الإيراد الكلي.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 1,
    exp: "لأن الإيراد الكلي زاد من 8000 إلى 9000 ولم ينخفض (20 × 400 = 8000، 25 × 360 = 9000)."
  },
  {
    q: "ارتفع سعر السلعة Y بمقدار 20% فانخفضت الكمية المطلوبة من السلعة X بمقدار 10%؛ إذن المرونة المتقاطعة Exy = -0.5 والسلعتان متكاملتان.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 0,
    exp: "لأن المرونة المتقاطعة = -10% / 20% = -0.5 والإشارة السالبة تعني أنهما سلعتان متكاملتان."
  },
  {
    q: "تغير سعر السلعة يؤدي إلى انتقال منحنى الطلب بأكمله.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 1,
    exp: "لأن تغير السعر يؤدي إلى تغير في الكمية المطلوبة انتقالاً على نفس المنحنى وليس تغيراً في الطلب."
  },
  {
    q: "إذا كانت دالة الطلب Qd = 100 - P ودالة العرض Qs = -20 + 2P وفرضت الحكومة ضريبة بـ 3 جنيهات على كل وحدة يبيعها المنتج، فإن المنتج يتحمل العبء الأكبر من الضريبة.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 1,
    exp: "لأن ميل دالة الطلب بالقيمة المطلقة أقل من ميل العرض، فالطلب أقل مرونة، وبالتالي يقع العبء الأكبر من الضريبة على المستهلك وليس المنتج."
  },
  {
    q: "إذا كان سعر السوق أعلى من سعر التوازن، فإن الفائض يدفع السعر إلى أقل من ذلك.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 0,
    exp: "عندما يكون السعر أعلى من التوازن يحدث فائض (زيادة في العرض عن الطلب) يدفع الأسعار للانخفاض باتجاه نقطة التوازن."
  },
  {
    q: "إذا كانت دالة الطلب Qd = 90 - 3P ودالة العرض Qs = -10 + 2P فإن سعر التوازن 20 وكمية التوازن 30.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 0,
    exp: "بمساواة الدالتين: 90 - 3P = -10 + 2P، ينتج 5P = 100، إذن السعر P = 20، وبالتعويض تكون الكمية Q = 90 - 3(20) = 30."
  },
  {
    q: "في النظام الاشتراكي الذي يحدد ما ننتجه هو جهاز الأثمان والقوى السوقية.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 1,
    exp: "لأن جهاز قوى السوق والأثمان يحدد الإنتاج في النظام الرأسمالي، بينما يحدده جهاز التخطيط المركزي في النظام الاشتراكي."
  },
  {
    q: "السلع الدنيا الرديئة تكون مرونة الطلب الدخلية لها سالبة.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 0,
    exp: "السلع الدنيا والرديئة تكون مرونة الطلب الدخلية لها سالبة دائماً، حيث يقل الطلب عليها بزيادة الدخل."
  },
  {
    q: "إذا انخفض إنتاج الطعام من 30 إلى 27 ثم إلى 22 وحدة عند زيادة إنتاج الآلات من صفر إلى 1 ثم إلى 2، فإن تكلفة الفرصة البديلة للآلة الثانية 5 وحدات، وتشير إلى تزايد التكلفة البديلة.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 0,
    exp: "تكلفة الآلة الأولى = 30 - 27 = 3، وتكلفة الآلة الثانية = 27 - 22 = 5، وهي تكلفة فرصة بديلة متزايدة."
  },
  {
    q: "منحنى إمكانيات الإنتاج يكون محدباً نحو نقطة الأصل بسبب تزايد التكلفة البديلة.",
    c: ["حقيقي", "خطأ شنيع"],
    a: 1,
    exp: "لأن منحنى إمكانيات الإنتاج يكون مقعراً نحو نقطة الأصل بسبب قاعدة تزايد التكلفة البديلة وليس محدباً."
  }];

        const comprehensiveQuestions = [{ q: "اكتب سؤال الاختبار الشامل هنا؟", c: ["الاختيار الأول", "الاختيار الثاني", "الاختيار الثالث", "الاختيار الرابع"], a: 3, exp: "الشرح هنا" }];



        let activeQuiz = [];

        let currentIndex = 0;

        let correctAnswers = 0;

        let wrongAnswers = 0;

        let hasAnswered = false;



        function startQuiz(type) {

            if (type === 'midterm') { activeQuiz = midtermQuestions; document.getElementById('quiz-title').innerText = "الميدتيرم"; }

            else if (type === 'lastYear') { activeQuiz = lastYearQuestions; document.getElementById('quiz-title').innerText = "العام الماضي"; }

            else if (type === 'general') { activeQuiz = generalQuestions; document.getElementById('quiz-title').innerText = "بنك الكويز"; }

            

            currentIndex = 0; correctAnswers = 0; wrongAnswers = 0;

            switchView('view-quiz');

            renderQuestion();

        }



        function startComprehensiveQuiz() {

            activeQuiz = comprehensiveQuestions; 

            currentIndex = 0; correctAnswers = 0; wrongAnswers = 0;

            document.getElementById('quiz-title').innerText = "الاختبار الشامل";

            switchView('view-quiz'); 

            renderQuestion(); 

        }



        function renderQuestion() {

            hasAnswered = false;

            document.getElementById('btn-next').style.display = 'none';

            document.getElementById('explanation-box').style.display = 'none';

            

            document.getElementById('val-correct').innerText = correctAnswers;

            document.getElementById('val-wrong').innerText = wrongAnswers;

            document.getElementById('val-remain').innerText = activeQuiz.length - currentIndex;

            

            let progress = (currentIndex / activeQuiz.length) * 100;

            document.getElementById('progress-bar').style.width = progress + '%';



            let currentQ = activeQuiz[currentIndex];

            if(!currentQ) return; 

            

            document.getElementById('question-text').innerText = `${currentIndex + 1}. ${currentQ.q}`;

            let container = document.getElementById('options-container');

            container.innerHTML = '';

            

            currentQ.c.forEach((choice, index) => {

                let btn = document.createElement('button');

                btn.className = 'option-btn';

                btn.innerText = choice;

                btn.onclick = () => checkAnswer(index, btn);

                container.appendChild(btn);

            });

        }



        function checkAnswer(selectedIndex, clickedBtn) {

            if (hasAnswered) return;

            hasAnswered = true;

            let currentQ = activeQuiz[currentIndex];

            let buttons = document.querySelectorAll('.option-btn');

            buttons.forEach(btn => btn.disabled = true);



            if (selectedIndex === currentQ.a) {

                clickedBtn.classList.add('correct-ans'); 

                correctAnswers++;

            } else {

                clickedBtn.classList.add('wrong-ans'); 

                buttons[currentQ.a].classList.add('correct-ans'); 

                wrongAnswers++;

            }

            

            document.getElementById('val-correct').innerText = correctAnswers;

            document.getElementById('val-wrong').innerText = wrongAnswers;

            

            let expBox = document.getElementById('explanation-box');

            expBox.innerHTML = `<strong>إضاءة:</strong> ${currentQ.exp || "الإجابة الصحيحة مظللة بالأخضر"}`;

            expBox.style.display = 'block';

            

            document.getElementById('btn-next').style.display = 'block';

        }



        function processNext() {

            currentIndex++;

            if (currentIndex < activeQuiz.length) { 

                renderQuestion(); 

            } else {

                document.getElementById('progress-bar').style.width = '100%';

                switchView('view-score');

                

                let percentage = Math.round((correctAnswers / activeQuiz.length) * 100) || 0;

                document.getElementById('score-value').innerText = percentage + '%';

                document.getElementById('score-fraction').innerText = `${correctAnswers} إجابات صحيحة من أصل ${activeQuiz.length}`;

                document.getElementById('score-circle').style.background = `conic-gradient(var(--neon-cyan) ${percentage}%, transparent 0%)`;

                

                if(percentage >= 50) fireConfetti(); 

            }

        }



        function fireConfetti() {

            var duration = 3000; 

            var end = Date.now() + duration;

            (function frame() {

                confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#00e5ff', '#ff2a75', '#ffffff'] });

                confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#00e5ff', '#ff2a75', '#ffffff'] });

                if (Date.now() < end) requestAnimationFrame(frame);

            }());

        }

    
