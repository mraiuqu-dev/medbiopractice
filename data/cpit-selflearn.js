window.CPIT_SELF_LEARN = {
  introduction: [
    "This site is your CPIT110 self-learning guide: read the chapter summaries here first, then answer the chapter MCQs. The summaries follow the supplied slides; the existing CPIT lectures and question banks remain available separately.",
    "هذا الموقع دليلك للتعلم الذاتي في CPIT110: ادرس ملخص الفصل هنا أولاً، ثم أجب عن أسئلة الاختيار من متعدد الخاصة به. تتبع الملاحظات الشرائح المرفقة، وتبقى المحاضرات وبنوك الأسئلة الحالية متاحة بشكل منفصل."
  ],
  chapters: [
    {
      id: "cpit_self_ch1",
      code: "CHAPTER 1",
      title: ["Problem-Solving and Programming", "حل المشكلات والبرمجة"],
      subtitle: ["Algorithms, program development, Python basics, and debugging", "الخوارزميات وتطوير البرامج وأساسيات بايثون وتصحيح الأخطاء"],
      topics: [
        {
          slides: "1–9",
          title: ["Chapter roadmap and objectives", "خريطة الفصل وأهدافه"],
          body: ["The opening slides introduce Chapter 1, its learning objectives, example programs, and checkpoint questions. The chapter moves from problem solving and algorithms to program design, Python basics, style, and debugging; examples include a road analogy, a rectangle-area calculator, a calculator, and a student's final grade.", "تقدم الشرائح الافتتاحية الفصل الأول وأهداف التعلم والبرامج التوضيحية وأسئلة المراجعة. ينتقل الفصل من حل المشكلات والخوارزميات إلى تصميم البرامج وأساسيات بايثون والأسلوب وتصحيح الأخطاء؛ وتشمل الأمثلة تشبيهاً بالطريق، وحساب مساحة مستطيل، وآلة حاسبة، والدرجة النهائية لطالب."]
        },
        {
          slides: "10–18",
          title: ["Computer science and algorithms", "علم الحاسوب والخوارزميات"],
          body: ["Computer science centers on problem solving. An algorithm is a clear, logical, sequential set of steps for a specific problem. A useful solution gathers required inputs before using them, processes them in order, and produces the requested output.", "يركز علم الحاسوب على حل المشكلات. الخوارزمية مجموعة خطوات واضحة ومنطقية ومتسلسلة لحل مشكلة محددة. يجمع الحل الجيد المدخلات اللازمة قبل استخدامها، ويعالجها بالترتيب، ثم ينتج المخرجات المطلوبة."]
        },
        {
          slides: "19–27",
          title: ["Design and development process", "مراحل التصميم والتطوير"],
          body: ["Separate problem solving from implementation. Analyze and specify the problem, design a general solution, and verify it by hand; then translate it into code, run it, test it, and maintain it. Development includes defining inputs, processing, and outputs, outlining and refining a solution, checking correctness, coding, and running the program.", "افصل بين حل المشكلة والتنفيذ. حلل المشكلة وحدد مواصفاتها، وصمم حلاً عاماً، وتحقق منه يدوياً؛ ثم حوّله إلى شيفرة وشغّله واختبره وصنه. يشمل التطوير تحديد المدخلات والمعالجة والمخرجات، ووضع مخطط للحل وتحسينه، وفحص صحته، ثم كتابة البرنامج وتشغيله."]
        },
        {
          slides: "28–48",
          title: ["Calculator example, tracing, and testing", "مثال الآلة الحاسبة وتتبع البرنامج واختباره"],
          body: ["The calculator example turns requirements into specifications and an ordered algorithm before coding. Trace an algorithm with sample values by recording each variable and output after every step. Testing several inputs helps reveal errors before relying on a program.", "يحوّل مثال الآلة الحاسبة المتطلبات إلى مواصفات وخوارزمية مرتبة قبل كتابة الشيفرة. تتبع الخوارزمية بقيم تجريبية عبر تسجيل قيمة كل متغير والمخرجات بعد كل خطوة. يساعد اختبار مدخلات متعددة على اكتشاف الأخطاء."]
        },
        {
          slides: "49–78",
          title: ["Algorithms, pseudocode, and flowcharts", "الخوارزميات والشيفرة الكاذبة ومخططات التدفق"],
          body: ["Pseudocode describes logic in readable, language-independent steps. A flowchart shows the sequence visually: terminators mark start/end, parallelograms represent input/output, rectangles represent processing, and diamonds represent decisions. The grade, length-conversion, and rectangle examples show how to design and verify a solution.", "تصف الشيفرة الكاذبة المنطق بخطوات مقروءة لا ترتبط بلغة برمجة محددة. ويعرض مخطط التدفق التسلسل بصرياً: أشكال البداية والنهاية، ومتوازيات الأضلاع للإدخال والإخراج، والمستطيلات للمعالجة، والمعينات للقرارات. توضح أمثلة الدرجة وتحويل الطول ومساحة المستطيل تصميم الحل والتحقق منه."]
        },
        {
          slides: "79–99",
          title: ["Decisions and relational operators", "التفرعات وعوامل المقارنة"],
          body: ["An if–then–else structure selects one of two paths according to a true/false condition. Relational operators such as >, <, ==, >=, <=, and != compare values. The largest-value example assigns and displays the maximum; trace equality and boundary cases too.", "تختار بنية if–then–else أحد مسارين بحسب تحقق الشرط أو عدمه. تقارن عوامل مثل > و< و== و>= و<= و!= بين القيم. يحدد مثال القيمة الأكبر العدد الأقصى ويعرضه؛ وتتبع أيضاً حالات التساوي والحدود."]
        },
        {
          slides: "100–118",
          title: ["Computers, languages, and Python environments", "الحواسيب واللغات وبيئات بايثون"],
          body: ["A computer combines hardware and software; programs are instructions. Machine language, assembly, and high-level languages differ in abstraction. An interpreter translates and runs statements incrementally; a compiler translates source code into a machine-code file. Python is general-purpose, interpreted, and object-oriented. The slides introduce installing Python and PyCharm, and compare interactive mode with script mode.", "يتكون الحاسوب من العتاد والبرمجيات، والبرنامج مجموعة تعليمات. تختلف لغة الآلة والتجميع واللغات عالية المستوى في درجة التجريد. يترجم المفسر التعليمات وينفذها تدريجياً، بينما يحول المترجم الشيفرة المصدرية إلى ملف لغة آلة. بايثون لغة عامة ومفسرة وكائنية التوجه. وتعرض الشرائح تثبيت Python وPyCharm والفرق بين الوضع التفاعلي ووضع الملف النصي."]
        },
        {
          slides: "119–138",
          title: ["First Python programs and code tracing", "أول برامج بايثون وتتبع الشيفرة"],
          body: ["Build and run simple scripts that print messages and evaluate arithmetic expressions. Trace statements in order and account for operator precedence to predict output. The examples include creating and running a file in PyCharm, along with checkpoint questions about output and correcting code.", "أنشئ وشغّل برامج بسيطة تطبع رسائل وتحسب تعبيرات حسابية. تتبع التعليمات بالترتيب وراعِ أولوية العمليات لتوقع الناتج. تشمل الأمثلة إنشاء ملف وتشغيله في PyCharm وأسئلة تدريبية عن المخرجات وتصحيح الشيفرة."]
        },
        {
          slides: "139–147",
          title: ["Statements, indentation, and comments", "التعليمات والمسافات البادئة والتعليقات"],
          body: ["A statement performs an action. Python uses indentation to define blocks and is case-sensitive; misplaced indentation, extra punctuation, or incorrect capitalization can break a program. Comments document code for people and are ignored by the interpreter; # comments out the rest of a line, while triple-quoted text can span lines. The slides also identify Python's special symbols.", "تنفذ التعليمة إجراءً. تستخدم بايثون المسافة البادئة لتحديد الكتل، وهي حساسة لحالة الأحرف؛ وقد يؤدي سوء المسافة أو علامات الترقيم الزائدة أو اختلاف حالة الأحرف إلى خطأ. توثق التعليقات الشيفرة للقارئ ويتجاهلها المفسر؛ ويعلق الرمز # بقية السطر، ويمكن للنص المحاط بثلاث علامات اقتباس أن يمتد لعدة أسطر. وتعرض الشرائح الرموز الخاصة في بايثون."]
        },
        {
          slides: "148–152",
          title: ["Programming style and documentation", "أسلوب البرمجة والتوثيق"],
          body: ["Readable programs use meaningful names, consistent indentation and spacing, and comments that explain purpose or non-obvious logic. Documentation helps other people understand and maintain a program; style affects readability, debugging, and maintenance.", "تستخدم البرامج المقروءة أسماء ذات معنى ومسافات بادئة وتنسيقاً متسقين وتعليقات تشرح الهدف أو المنطق غير الواضح. يساعد التوثيق الآخرين على فهم البرنامج وصيانته؛ ويؤثر الأسلوب في سهولة القراءة وتصحيح الأخطاء والصيانة."]
        },
        {
          slides: "153–167",
          title: ["Programming errors and debugging", "أخطاء البرمجة وتصحيحها"],
          body: ["Syntax errors violate Python's grammar; runtime errors occur while the program runs, often when an operation or input is invalid; logic errors allow execution but produce the wrong result. Debugging is the process of reproducing the problem, reading the traceback, locating the cause, correcting it, and retesting. The final slides include error-diagnosis checkpoints and chapter practice.", "تخالف أخطاء الصياغة قواعد بايثون؛ وتحدث أخطاء وقت التشغيل أثناء تنفيذ البرنامج، غالباً بسبب عملية أو مدخل غير صالح؛ أما الأخطاء المنطقية فتسمح بالتنفيذ لكنها تنتج نتيجة خاطئة. تصحيح الأخطاء هو إعادة إنتاج المشكلة، وقراءة تتبع الخطأ، وتحديد السبب، وإصلاحه، ثم إعادة الاختبار. تتضمن الشرائح الأخيرة تدريبات على تشخيص الأخطاء ومراجعة الفصل."]
        }
      ],
      versions: [
        {
          id: "general",
          title: ["Gemini's General Version", "النسخة العامة من Gemini"],
          description: ["Broad checks of the chapter's main ideas.", "أسئلة عامة للتحقق من الأفكار الرئيسية للفصل."],
          questions: [
            { q: ["What is the central focus of computer science?", "ما المحور الأساسي لعلم الحاسوب؟"], options: [["Building computer hardware", "تصنيع عتاد الحاسوب"], ["Solving problems", "حل المشكلات"], ["Typing code quickly", "كتابة الشيفرة بسرعة"], ["Connecting printers", "توصيل الطابعات"]], answer: 1, explanation: ["Computer science is fundamentally concerned with problem solving.", "يهتم علم الحاسوب أساساً بحل المشكلات."] },
            { q: ["Which description best defines an algorithm?", "أي وصف يعرّف الخوارزمية بدقة؟"], options: [["A programming language", "لغة برمجة"], ["A computer component", "مكوّن حاسوبي"], ["A clear sequence of steps for solving a problem", "تسلسل واضح من الخطوات لحل مشكلة"], ["A list of unrelated commands", "قائمة تعليمات غير مترابطة"]], answer: 2, explanation: ["An algorithm is an obvious, logical, sequential procedure for a specific problem.", "الخوارزمية إجراء واضح ومنطقي ومتسلسل لحل مشكلة محددة."] },
            { q: ["When should an algorithm be manually verified?", "متى ينبغي التحقق من الخوارزمية يدوياً؟"], options: [["Before implementing it in code", "قبل تنفيذها بالشيفرة"], ["Only after deployment", "بعد النشر فقط"], ["After deleting the test data", "بعد حذف بيانات الاختبار"], ["Only when Python is installed", "فقط بعد تثبيت بايثون"]], answer: 0, explanation: ["Desk-checking verifies the planned logic with sample values before coding.", "يتحقق الفحص اليدوي من منطق الحل باستخدام قيم تجريبية قبل كتابة الشيفرة."] },
            { q: ["Which flowchart shape normally represents a decision?", "أي شكل في مخطط التدفق يمثل القرار عادةً؟"], options: [["Rectangle", "مستطيل"], ["Parallelogram", "متوازي أضلاع"], ["Diamond", "معين"], ["Terminator oval", "شكل بيضاوي للبداية أو النهاية"]], answer: 2, explanation: ["A diamond represents a decision or condition in a flowchart.", "يمثل المعين قراراً أو شرطاً في مخطط التدفق."] },
            { q: ["What does an interpreter generally do?", "ماذا يفعل المفسر عادةً؟"], options: [["Executes source statements incrementally", "ينفذ تعليمات المصدر تدريجياً"], ["Designs the algorithm for the programmer", "يصمم الخوارزمية نيابة عن المبرمج"], ["Repairs every logic error automatically", "يصلح كل خطأ منطقي تلقائياً"], ["Converts hardware into software", "يحول العتاد إلى برمجيات"]], answer: 0, explanation: ["An interpreter reads and translates source statements during execution.", "يقرأ المفسر تعليمات المصدر ويترجمها أثناء التنفيذ."] },
            { q: ["A program runs to completion but calculates the wrong answer. Which error is most likely?", "اكتمل تشغيل البرنامج لكنه حسب إجابة خاطئة. ما نوع الخطأ الأرجح؟"], options: [["Syntax error", "خطأ صياغة"], ["Logic error", "خطأ منطقي"], ["Installation error", "خطأ تثبيت"], ["Indentation style", "أسلوب المسافة البادئة"]], answer: 1, explanation: ["A logic error produces unintended results even though execution continues.", "ينتج الخطأ المنطقي نتيجة غير مقصودة رغم استمرار التنفيذ."] }
          ]
        },
        {
          id: "recommended",
          title: ["Recommended Exam-Style Version", "النسخة الموصى بها بأسلوب الاختبارات"],
          description: ["Four-option questions focused on applying slide ideas and tracing outcomes.", "أسئلة بأربعة خيارات تركز على تطبيق أفكار الشرائح وتتبع النتائج."],
          questions: [
            { q: ["An algorithm calculates area before asking for the rectangle's width and height. Which quality is violated most directly?", "تحسب خوارزمية المساحة قبل طلب عرض المستطيل وارتفاعه. ما الخاصية التي خالفتها مباشرةً؟"], options: [["Sequential order", "التسلسل"], ["Clarity of the output", "وضوح المخرجات"], ["Programming style", "أسلوب البرمجة"], ["Compilation", "الترجمة البرمجية"]], answer: 0, explanation: ["The inputs must be obtained before the processing step that uses them.", "يجب الحصول على المدخلات قبل خطوة المعالجة التي تستخدمها."] },
            { q: ["A student checks a grade algorithm by substituting sample marks and recording each intermediate value before writing Python. What is this?", "يتحقق طالب من خوارزمية الدرجات بإدخال علامات تجريبية وتسجيل القيم الوسيطة قبل كتابة بايثون. ما اسم ذلك؟"], options: [["Compilation", "الترجمة البرمجية"], ["Desk-checking / verification", "الفحص اليدوي / التحقق"], ["Maintenance", "الصيانة"], ["Input validation", "التحقق من المدخلات"]], answer: 1, explanation: ["Manually following an algorithm with sample data is verification (desk-checking).", "اتباع الخوارزمية يدوياً باستخدام بيانات تجريبية هو التحقق أو الفحص اليدوي."] },
            { q: ["A flowchart step asks the user to enter two numbers. Which symbol should represent that step?", "تطلب خطوة في مخطط التدفق من المستخدم إدخال عددين. أي رمز يمثلها؟"], options: [["Diamond", "معين"], ["Rectangle", "مستطيل"], ["Parallelogram", "متوازي أضلاع"], ["Terminator", "رمز البداية أو النهاية"]], answer: 2, explanation: ["Input and output operations are represented by parallelograms.", "تمثل عمليات الإدخال والإخراج بمتوازيات الأضلاع."] },
            { q: ["Given `if score >= 60`, which value makes the condition true?", "في الشرط `if score >= 60`، أي قيمة تجعل الشرط صحيحاً؟"], options: [["59", "59"], ["60", "60"], ["The string \"sixty\"", "النص \"sixty\""], ["A missing value", "قيمة مفقودة"]], answer: 1, explanation: ["The >= operator includes equality, so 60 satisfies the condition.", "يشمل العامل >= المساواة، لذا تحقق القيمة 60 الشرط."] },
            { q: ["A learner types `print(\"Hi\")` at the `>>>` prompt and sees the result immediately. Which Python mode is being used?", "كتب متعلم `print(\"Hi\")` عند المحث `>>>` وظهر الناتج فوراً. أي وضع في بايثون يستخدم؟"], options: [["Script mode", "وضع الملف النصي"], ["Interactive mode", "الوضع التفاعلي"], ["Compiled-only mode", "وضع الترجمة فقط"], ["Debugging mode", "وضع التصحيح"]], answer: 1, explanation: ["The `>>>` prompt is the Python interactive shell.", "المحث `>>>` هو واجهة بايثون التفاعلية."] },
            { q: ["A line is written as `Print(\"Hello\")` with a capital P. Why can it fail in Python?", "كُتب السطر `Print(\"Hello\")` بحرف P كبير. لماذا قد يفشل في بايثون؟"], options: [["Python is case-sensitive", "بايثون حساسة لحالة الأحرف"], ["All print calls need a semicolon", "تحتاج كل دوال الطباعة إلى فاصلة منقوطة"], ["Strings cannot use quotes", "لا يمكن للنصوص استخدام علامات الاقتباس"], ["The interpreter only accepts lowercase strings", "لا يقبل المفسر إلا النصوص الصغيرة"]], answer: 0, explanation: ["Python distinguishes `Print` from the built-in function `print`.", "تميز بايثون بين `Print` والدالة المضمنة `print`."] },
            { q: ["A program prints the wrong temperature because it evaluates `5 / 9 * 35 - 32` instead of `5 / 9 * (35 - 32)`. What kind of error is this?", "طبع البرنامج درجة حرارة خاطئة لأنه حسب `5 / 9 * 35 - 32` بدلاً من `5 / 9 * (35 - 32)`. ما نوع الخطأ؟"], options: [["Syntax error", "خطأ صياغة"], ["Runtime error", "خطأ وقت التشغيل"], ["Logic error", "خطأ منطقي"], ["Installation error", "خطأ تثبيت"]], answer: 2, explanation: ["The expression is syntactically valid but does not implement the intended formula.", "التعبير صحيح صياغياً لكنه لا ينفذ المعادلة المقصودة."] },
            { q: ["A traceback reports a `TypeError` on the line joining a string label with a numeric total. What should be checked first?", "يعرض تتبع الخطأ `TypeError` في سطر يجمع نصاً مع مجموع عددي. ما أول ما ينبغي فحصه؟"], options: [["The error type and reported line", "نوع الخطأ والسطر المحدد"], ["The color of the flowchart", "لون مخطط التدفق"], ["Whether the algorithm has a title", "وجود عنوان للخوارزمية"], ["The computer's brand", "علامة الحاسوب التجارية"]], answer: 0, explanation: ["The traceback identifies the error and line; inspect that operation and the involved types.", "يحدد تتبع الخطأ نوعه والسطر؛ افحص العملية وأنواع القيم المستخدمة فيها."] }
          ]
        }
      ]
    },
    {
      id: "cpit_self_ch2",
      code: "CHAPTER 2",
      title: ["Elementary Programming", "البرمجة الأولية"],
      subtitle: ["Input, variables, assignments, arithmetic, conversions, and expressions", "الإدخال والمتغيرات والإسناد والحساب والتحويلات والتعبيرات"],
      topics: [
        {
          slides: "1–5",
          title: ["Chapter roadmap and objectives", "خريطة الفصل وأهدافه"],
          body: ["The opening slides list the chapter goals, sample programs, and checkpoints. The examples preview computing area, reading console input, calculating averages, and building toward numeric expressions and a distance program.", "تسرد الشرائح الافتتاحية أهداف الفصل والبرامج التوضيحية وأسئلة المراجعة. وتمهد أمثلة حساب المساحة وقراءة إدخال الطرفية وحساب المتوسط للتعبيرات العددية وبرنامج حساب المسافة."]
        },
        {
          slides: "6–31",
          title: ["Simple programs and data types", "البرامج البسيطة وأنواع البيانات"],
          body: ["Programs can compute values such as a circle's area, store results in variables, and display them. A variable names a value in memory; Python's numeric values include integers and floating-point numbers. The slides trace assignments and output and introduce the basic data types.", "تحسب البرامج قيماً مثل مساحة الدائرة، وتخزن النتائج في متغيرات، ثم تعرضها. يسمى المتغير قيمة في الذاكرة؛ وتشمل القيم العددية في بايثون الأعداد الصحيحة والعشرية. تتبع الشرائح الإسناد والمخرجات وتقدم أنواع البيانات الأساسية."]
        },
        {
          slides: "32–48",
          title: ["Console input, eval, and IPO", "إدخال الطرفية وeval ونموذج IPO"],
          body: ["`input(prompt)` displays a prompt and returns the entered text as a string. Convert numeric text before arithmetic; the slides introduce `eval` for evaluating entered numeric expressions. Many beginner programs follow IPO: Input, Processing, Output. Multiple prompts and the line-continuation symbol are also demonstrated.", "تعرض `input(prompt)` رسالة وتعيد ما أدخله المستخدم كنص. حوّل النص العددي قبل إجراء الحساب؛ وتقدم الشرائح `eval` لتقييم التعبيرات العددية المدخلة. تتبع برامج المبتدئين غالباً نموذج IPO: إدخال، معالجة، إخراج. كما تعرض عدة مدخلات ورمز استمرار السطر."]
        },
        {
          slides: "49–53",
          title: ["Identifiers and Python keywords", "المعرّفات والكلمات المحجوزة في بايثون"],
          body: ["Identifiers name variables and other program elements. Use legal names that follow Python's naming rules; keywords such as `if` and `class` are reserved and cannot be used as identifiers. The checkpoint asks you to distinguish valid identifiers from keywords.", "تسمي المعرّفات المتغيرات وعناصر البرنامج الأخرى. استخدم أسماء صالحة تتبع قواعد بايثون؛ فالكلمات المحجوزة مثل `if` و`class` لا يمكن استخدامها كمعرّفات. يطلب التدريب تمييز المعرّفات الصحيحة عن الكلمات المحجوزة."]
        },
        {
          slides: "54–65",
          title: ["Variables, assignments, expressions, and scope", "المتغيرات والإسناد والتعبيرات والنطاق"],
          body: ["An assignment evaluates the right-hand expression and binds its value to the variable on the left; `=` is not a mathematical equality test. Variables can change, and their scope determines where they are available. Assign a value before using a variable; an expression cannot safely refer to an uninitialized name.", "يقيّم الإسناد التعبير على اليمين ويربط قيمته بالمتغير على اليسار؛ ولا يمثل `=` اختبار مساواة رياضياً. يمكن تغيير المتغيرات، ويحدد نطاقها مواضع إتاحتها. أسند قيمة قبل استخدام المتغير؛ فلا يصح الاعتماد على اسم لم يُهيأ."]
        },
        {
          slides: "66–71",
          title: ["Simultaneous assignment", "الإسناد المتزامن"],
          body: ["In `a, b = b, a`, Python evaluates the right-hand values before assigning them, making it a concise way to swap values. Simultaneous assignment can also assign several input values in one statement. Trace the old and new values carefully.", "في `a, b = b, a` تقيّم بايثون القيم على اليمين قبل إسنادها، مما يجعلها طريقة موجزة لتبديل القيم. ويمكن للإسناد المتزامن أيضاً إسناد عدة مدخلات في تعليمة واحدة. تتبع القيم القديمة والجديدة بدقة."]
        },
        {
          slides: "72–79",
          title: ["Named constants and naming conventions", "الثوابت المسماة وقواعد التسمية"],
          body: ["A named constant represents a value intended to remain fixed, such as a mathematical constant. Naming it once avoids repeated literal values and makes updates clearer. Prefer descriptive names; the slides distinguish lowercase variable/function names from uppercase constants, often with underscores.", "يمثل الثابت المسمى قيمة يفترض أن تبقى ثابتة، مثل ثابت رياضي. تسميته مرة واحدة تمنع تكرار القيم الحرفية وتسهل التحديث. اختر أسماء وصفية؛ وتميز الشرائح أسماء المتغيرات والدوال الصغيرة عن الثوابت المكتوبة بأحرف كبيرة وغالباً مع شرطات سفلية."]
        },
        {
          slides: "80–99",
          title: ["Numeric types and arithmetic operators", "الأنواع العددية والعوامل الحسابية"],
          body: ["Review integer and floating-point values and the operators `+`, `-`, `*`, `/`, `//`, `**`, and `%`. `/` performs floating-point division; `//` gives floor division; `**` raises a power; `%` gives a remainder. The time-conversion case study combines quotient and remainder. Floating-point values are approximations; overflow, underflow, and scientific notation are introduced.", "راجع الأعداد الصحيحة والعشرية والعوامل `+` و`-` و`*` و`/` و`//` و`**` و`%`. ينفذ `/` قسمة عشرية، ويعطي `//` القسمة الأرضية، ويرفع `**` للأس، ويحسب `%` الباقي. يجمع مثال تحويل الوقت بين خارج القسمة والباقي. القيم العشرية تقريبية، وتقدم الشرائح تجاوز السعة ونقصها والصيغة العلمية."]
        },
        {
          slides: "100–109",
          title: ["Expressions and operator precedence", "التعبيرات وأولوية العوامل"],
          body: ["Write arithmetic expressions with explicit parentheses when needed to preserve the intended grouping. Python follows operator precedence; multiplication, division, floor division, and remainder are evaluated before addition and subtraction, with parentheses controlling the order. The slides translate mathematical notation into Python expressions and trace evaluation.", "اكتب التعبيرات الحسابية مع أقواس واضحة عند الحاجة للحفاظ على التجميع المقصود. تتبع بايثون أولوية العوامل؛ فتسبق عمليات الضرب والقسمة والقسمة الأرضية والباقي الجمع والطرح، وتتحكم الأقواس في الترتيب. تحول الشرائح الصيغ الرياضية إلى تعبيرات بايثون وتتبع تقييمها."]
        },
        {
          slides: "110–115",
          title: ["Augmented assignment", "الإسناد المعزز"],
          body: ["Augmented operators such as `+=`, `-=`, `*=`, `/=`, `//=`, `**=`, and `%=` update a variable using its current value. They are written without spaces inside the operator and apply after the right-hand expression is evaluated. Do not confuse `a += 1` with a comparison.", "تحدّث عوامل الإسناد المعزز مثل `+=` و`-=` و`*=` و`/=` و`//=` و`**=` و`%=` المتغير باستخدام قيمته الحالية. تكتب هذه العوامل دون مسافات داخلها، وتطبق بعد تقييم التعبير على اليمين. لا تخلط بين `a += 1` والمقارنة."]
        },
        {
          slides: "116–126",
          title: ["Type conversions and rounding", "تحويل أنواع البيانات والتقريب"],
          body: ["Use `int` to convert a value to an integer (discarding the fractional part for a float), `round` to round to a nearby integer, and `str` to make text from a value. Conversion functions return a converted value; they do not change the original variable unless the result is assigned back. Understand the difference between converting text with `int` and evaluating an expression with `eval`.", "استخدم `int` لتحويل القيمة إلى عدد صحيح (بحذف الجزء الكسري من العدد العشري)، و`round` للتقريب إلى عدد صحيح قريب، و`str` لتحويل القيمة إلى نص. تعيد دوال التحويل قيمة محولة ولا تغير المتغير الأصلي إلا إذا أسندت الناتج إليه. افهم الفرق بين تحويل النص باستخدام `int` وتقييم تعبير باستخدام `eval`."]
        },
        {
          slides: "127–134",
          title: ["Distance-computation case study", "دراسة حالة حساب المسافة"],
          body: ["The final case study turns two coordinate inputs into a distance program. Start by specifying the inputs and output, select the distance formula, write the ordered algorithm, implement it, and test the result. The closing slides direct students to chapter test questions and programming exercises.", "تحول دراسة الحالة الأخيرة إحداثيين مدخلين إلى برنامج لحساب المسافة. ابدأ بتحديد المدخلات والمخرجات، واختر معادلة المسافة، واكتب الخوارزمية بالترتيب، ثم نفذها واختبر الناتج. توجه الشرائح الختامية إلى أسئلة الفصل والتمارين البرمجية."]
        }
      ],
      versions: [
        {
          id: "general",
          title: ["Gemini's General Version", "النسخة العامة من Gemini"],
          description: ["Broad checks of the chapter's main ideas.", "أسئلة عامة للتحقق من الأفكار الرئيسية للفصل."],
          questions: [
            { q: ["What does `input()` return?", "ماذا تعيد `input()`؟"], options: [["An integer in every case", "عدداً صحيحاً في كل الحالات"], ["A string containing the entered text", "نصاً يحتوي على ما أدخله المستخدم"], ["A Boolean value", "قيمة منطقية"], ["A flowchart", "مخطط تدفق"]], answer: 1, explanation: ["`input()` returns text; convert it before numeric computation.", "تعيد `input()` نصاً؛ حوّله قبل إجراء العمليات الحسابية."] },
            { q: ["Which statement swaps the values of `a` and `b` simultaneously?", "أي تعليمة تبدل قيمتي `a` و`b` في آن واحد؟"], options: [["a = b; b = a", "a = b; b = a"], ["a, b = b, a", "a, b = b, a"], ["a == b", "a == b"], ["a + b = b + a", "a + b = b + a"]], answer: 1, explanation: ["The right side is evaluated before the simultaneous assignments occur.", "يتم تقييم الطرف الأيمن قبل تنفيذ الإسناد المتزامن."] },
            { q: ["What does the `%` operator produce?", "ماذا ينتج العامل `%`؟"], options: [["A remainder", "باقي القسمة"], ["A power", "أساً"], ["A floating-point quotient", "ناتج قسمة عشري"], ["A text value", "قيمة نصية"]], answer: 0, explanation: ["The remainder operator returns the remainder after division.", "يعيد عامل باقي القسمة الباقي بعد القسمة."] },
            { q: ["Which name is conventionally used for a named constant?", "أي اسم يستخدم عادةً للثابت المسمى؟"], options: [["circle_area", "circle_area"], ["CircleArea", "CircleArea"], ["PI_VALUE", "PI_VALUE"], ["if", "if"]], answer: 2, explanation: ["Constants are conventionally written in uppercase, often with underscores.", "تكتب الثوابت عادةً بأحرف كبيرة، وغالباً مع شرطات سفلية."] },
            { q: ["What does `int(4.9)` return?", "ماذا تعيد `int(4.9)`؟"], options: [["5", "5"], ["4", "4"], ["4.9", "4.9"], ["An error in every Python version", "خطأ في كل إصدارات بايثون"]], answer: 1, explanation: ["Converting a positive float to int discards its fractional part.", "يحذف تحويل العدد العشري الموجب إلى int الجزء الكسري."] },
            { q: ["Which operator performs floor division?", "أي عامل ينفذ القسمة الأرضية؟"], options: [["/", "/"], ["//", "//"], ["%", "%"], ["**", "**"]], answer: 1, explanation: ["`//` is the floor-division operator; `/` produces floating-point division.", "العامل `//` للقسمة الأرضية، بينما ينتج `/` قسمة عشرية."] }
          ]
        },
        {
          id: "recommended",
          title: ["Recommended Exam-Style Version", "النسخة الموصى بها بأسلوب الاختبارات"],
          description: ["Four-option questions focused on applying slide ideas and tracing outcomes.", "أسئلة بأربعة خيارات تركز على تطبيق أفكار الشرائح وتتبع النتائج."],
          questions: [
            { q: ["What is the value of `x` after `x = 7` followed by `x = x + 3`?", "ما قيمة `x` بعد `x = 7` ثم `x = x + 3`؟"], options: [["3", "3"], ["7", "7"], ["10", "10"], ["73", "73"]], answer: 2, explanation: ["The second assignment evaluates the old value 7 plus 3, then stores 10 in x.", "يقيّم الإسناد الثاني القيمة القديمة 7 زائد 3، ثم يخزن 10 في x."] },
            { q: ["A program reads `12` using `input()` and tries to add 5 directly. What is the key issue?", "قرأ برنامج `12` باستخدام `input()` وحاول إضافة 5 مباشرةً. ما المشكلة الأساسية؟"], options: [["The entered value is text unless converted", "القيمة المدخلة نص ما لم تُحوّل"], ["input() always returns a float", "تعيد input() عدداً عشرياً دائماً"], ["Addition is not supported in Python", "الجمع غير مدعوم في بايثون"], ["The value is automatically a constant", "تصبح القيمة ثابتة تلقائياً"]], answer: 0, explanation: ["`input()` returns a string, so convert the numeric text before arithmetic.", "`input()` تعيد نصاً، لذا حوّل النص العددي قبل الحساب."] },
            { q: ["If `a = 1` and `b = 2`, what are the values after `a, b = b, a`?", "إذا كان `a = 1` و`b = 2`، فما القيم بعد `a, b = b, a`؟"], options: [["a = 1, b = 2", "a = 1, b = 2"], ["a = 2, b = 1", "a = 2, b = 1"], ["a = 2, b = 2", "a = 2, b = 2"], ["a = 1, b = 1", "a = 1, b = 1"]], answer: 1, explanation: ["Python evaluates both right-hand values before assigning, so the values swap.", "تقيّم بايثون القيمتين على اليمين قبل الإسناد، فتتبدل القيمتان."] },
            { q: ["What is the result of `17 // 5` and `17 % 5`, respectively?", "ما ناتج `17 // 5` و`17 % 5` على الترتيب؟"], options: [["3 and 2", "3 و2"], ["3.4 and 0", "3.4 و0"], ["2 and 3", "2 و3"], ["12 and 5", "12 و5"]], answer: 0, explanation: ["17 divided by 5 has floor quotient 3 and remainder 2.", "حاصل القسمة الأرضية لـ17 على 5 هو 3 والباقي 2."] },
            { q: ["Evaluate `2 + 3 * 4` using Python's operator precedence.", "احسب `2 + 3 * 4` وفق أولوية العوامل في بايثون."], options: [["20", "20"], ["14", "14"], ["24", "24"], ["9", "9"]], answer: 1, explanation: ["Multiplication occurs before addition: 2 + (3 * 4) = 14.", "يحدث الضرب قبل الجمع: 2 + (3 * 4) = 14."] },
            { q: ["After `count = 8; count += 3`, what is `count`?", "بعد `count = 8; count += 3`، ما قيمة `count`؟"], options: [["3", "3"], ["8", "8"], ["11", "11"], ["83", "83"]], answer: 2, explanation: ["`+=` adds the right-hand value to the current value and stores the result.", "يضيف `+=` القيمة على اليمين إلى القيمة الحالية ثم يخزن الناتج."] },
            { q: ["A programmer wants to round 6.7 to the nearest integer. Which expression is intended?", "يريد مبرمج تقريب 6.7 إلى أقرب عدد صحيح. أي تعبير مناسب؟"], options: [["int(6.7)", "int(6.7)"], ["round(6.7)", "round(6.7)"], ["str(6.7)", "str(6.7)"], ["6.7 // 1", "6.7 // 1"]], answer: 1, explanation: ["`round` rounds to a nearby integer; `int` would discard the fractional part.", "تقرب `round` إلى عدد صحيح قريب؛ أما `int` فتحذف الجزء الكسري."] },
            { q: ["A variable `radius` is used in a calculation before any value is assigned to it. What should be fixed?", "استخدم المتغير `radius` في عملية حسابية قبل إسناد أي قيمة إليه. ما التصحيح المطلوب؟"], options: [["Assign a value before using it", "إسناد قيمة قبل استخدامه"], ["Rename it in uppercase", "إعادة تسميته بأحرف كبيرة"], ["Replace every `=` with `==`", "استبدال كل `=` بـ`==`"], ["Convert it to a keyword", "تحويله إلى كلمة محجوزة"]], answer: 0, explanation: ["A variable must be initialized before it is referenced in an expression.", "يجب تهيئة المتغير قبل الإشارة إليه في تعبير."] }
          ]
        }
      ]
    },
    {
      id: "cpit_self_ch3",
      code: "CHAPTER 3",
      title: ["Mathematical Functions and Strings", "الدوال الرياضية والسلاسل النصية"],
      subtitle: ["Built-in and math functions, strings, escape sequences, and formatting", "الدوال المضمنة ودوال math والسلاسل النصية ومحارف الهروب والتنسيق"],
      topics: [
        {
          slides: "1–5",
          title: ["Chapter roadmap and objectives", "خريطة الفصل وأهدافه"],
          body: ["The opening slides introduce Chapter 3, its objectives, and its checkpoint questions. The chapter applies mathematical functions, works with text, and formats numbers and strings for readable output.", "تقدم الشرائح الافتتاحية الفصل الثالث وأهدافه وأسئلة المراجعة. يطبق الفصل الدوال الرياضية ويتعامل مع النصوص وينسق الأعداد والسلاسل لعرض نتائج مقروءة."]
        },
        {
          slides: "6–15",
          title: ["Built-in functions and the math module", "الدوال المضمنة ووحدة math"],
          body: ["A function performs a defined task and may return a value. Review built-ins such as `abs`, `max`, `min`, `round`, and `pow`, then import the `math` module to use functions and constants such as `sqrt`, `ceil`, `floor`, `log`, `exp`, `pi`, and `e`. Use the module name when calling its members, for example `math.sqrt(25)`.", "تنفذ الدالة مهمة محددة وقد تعيد قيمة. راجع الدوال المضمنة مثل `abs` و`max` و`min` و`round` و`pow`، ثم استورد وحدة `math` لاستخدام دوال وثوابت مثل `sqrt` و`ceil` و`floor` و`log` و`exp` و`pi` و`e`. استخدم اسم الوحدة عند استدعاء عناصرها، مثل `math.sqrt(25)`. "]
        },
        {
          slides: "16–25",
          title: ["Strings, characters, and escape sequences", "السلاسل النصية والمحارف ومحارف الهروب"],
          body: ["A string stores a sequence of characters inside matching quotes. Escape sequences represent special characters: `\\n` starts a new line, `\\t` inserts a tab, and backslash can escape a quote or backslash. Read the literal carefully: `\\n` is a newline, while `\\\\n` displays the two characters backslash and n.", "تخزن السلسلة النصية تسلسلاً من المحارف داخل علامتي اقتباس متطابقتين. تمثل محارف الهروب محارف خاصة: تبدأ `\\n` سطراً جديداً، وتضيف `\\t` جدولة، ويتيح الخط المائل العكسي استخدام علامة اقتباس أو خط عكسي داخل النص. اقرأ النص الحرفي بدقة: `\\n` سطر جديد، بينما تعرض `\\\\n` المحرفين خطاً عكسياً وn."]
        },
        {
          slides: "26–33",
          title: ["Printing, concatenation, and string input", "الطباعة والربط وإدخال النصوص"],
          body: ["`print` normally ends with a newline; set `end` to another value (often an empty string) to control that ending. Convert a number to text with `str` before concatenating it with a string using `+`. `input()` reads a line as text. The checkpoints ask you to combine statements and predict output.", "تنهي `print` الطباعة عادةً بسطر جديد؛ استخدم `end` بقيمة أخرى (غالباً نص فارغ) للتحكم بالنهاية. حوّل العدد إلى نص باستخدام `str` قبل ربطه بسلسلة نصية بواسطة `+`. تقرأ `input()` سطراً كنص. تطلب التدريبات دمج التعليمات وتوقع المخرجات."]
        },
        {
          slides: "34–46",
          title: ["Formatting numbers and strings", "تنسيق الأعداد والنصوص"],
          body: ["Use `format(value, specifier)` to control width, precision, and alignment. For example, `.2f` displays two digits after the decimal point, `%` formats a percentage, `d` formats an integer, and `s` formats a string. Width controls the minimum field width; `<`, `>`, and `^` select left, right, and centered alignment. Floating-point formatting uses rounding, so inspect the displayed value rather than assuming exact decimal storage.", "استخدم `format(value, specifier)` للتحكم بالعرض والدقة والمحاذاة. فمثلاً تعرض `.2f` رقمين بعد الفاصلة، وينسق `%` النسبة المئوية، و`d` العدد الصحيح، و`s` النص. يحدد العرض الحد الأدنى لطول الحقل؛ وتختار `<` و`>` و`^` المحاذاة لليسار واليمين والوسط. يعتمد تنسيق الأعداد العشرية على التقريب، لذا تحقق من القيمة المعروضة."]
        },
        {
          slides: "47–51",
          title: ["Checkpoint review and practice", "مراجعة التدريبات والتمارين"],
          body: ["Use the final checkpoints to predict formatted output, including width, precision, percent conversion, and rounding behavior. Then complete the chapter test questions, programming exercises, and lab listed in the closing slides.", "استخدم التدريبات الختامية لتوقع المخرجات المنسقة، بما فيها العرض والدقة وتحويل النسبة والتقريب. ثم أكمل أسئلة الفصل والتمارين البرمجية والمختبر المذكور في الشرائح الأخيرة."]
        }
      ],
      versions: [
        {
          id: "general",
          title: ["Gemini's General Version", "النسخة العامة من Gemini"],
          description: ["Broad checks of the chapter's main ideas.", "أسئلة عامة للتحقق من الأفكار الرئيسية للفصل."],
          questions: [
            { q: ["Which built-in function returns the absolute value of a number?", "أي دالة مضمنة تعيد القيمة المطلقة لعدد؟"], options: [["abs", "abs"], ["sqrt", "sqrt"], ["format", "format"], ["input", "input"]], answer: 0, explanation: ["`abs(value)` returns the absolute value.", "تعيد `abs(value)` القيمة المطلقة."] },
            { q: ["How do you access `sqrt` from the math module after `import math`?", "كيف تصل إلى `sqrt` في وحدة math بعد `import math`؟"], options: [["sqrt.math(25)", "sqrt.math(25)"], ["math.sqrt(25)", "math.sqrt(25)"], ["math->sqrt(25)", "math->sqrt(25)"], ["import.sqrt(25)", "import.sqrt(25)"]], answer: 1, explanation: ["Module members are accessed using the module name and a dot.", "يتم الوصول إلى عناصر الوحدة باستخدام اسمها ثم نقطة."] },
            { q: ["What does the escape sequence `\\n` represent inside a string?", "إلى ماذا يشير محرف الهروب `\\n` داخل سلسلة نصية؟"], options: [["A new line", "سطر جديد"], ["A tab", "جدولة"], ["A quotation mark", "علامة اقتباس"], ["A numeric conversion", "تحويل عددي"]], answer: 0, explanation: ["`\\n` is the newline character.", "يمثل `\\n` محرف السطر الجديد."] },
            { q: ["What is the default ending behavior of `print()`?", "ما سلوك النهاية الافتراضي للدالة `print()`؟"], options: [["It adds a newline", "تضيف سطراً جديداً"], ["It adds a tab", "تضيف جدولة"], ["It clears the screen", "تمسح الشاشة"], ["It converts all values to integers", "تحول كل القيم إلى أعداد صحيحة"]], answer: 0, explanation: ["By default, print ends with a newline; `end` can change this.", "تنهي print الطباعة بسطر جديد افتراضياً؛ ويمكن تغيير ذلك باستخدام `end`."] },
            { q: ["Which function converts a number such as 12 into text?", "أي دالة تحول عدداً مثل 12 إلى نص؟"], options: [["str", "str"], ["int", "int"], ["max", "max"], ["floor", "floor"]], answer: 0, explanation: ["`str(value)` returns a string representation of a value.", "تعيد `str(value)` تمثيلاً نصياً للقيمة."] },
            { q: ["Which format specifier displays a floating-point value with two digits after the decimal point?", "أي محدد تنسيق يعرض عدداً عشرياً برقمين بعد الفاصلة؟"], options: [[".2f", ".2f"], ["2d", "2d"], ["%s", "%s"], ["^2", "^2"]], answer: 0, explanation: ["The `f` conversion displays a floating-point value and `.2` selects two fractional digits.", "يعرض محدد `f` عدداً عشرياً وتحدد `.2` رقمين كسريين."] }
          ]
        },
        {
          id: "recommended",
          title: ["Recommended Exam-Style Version", "النسخة الموصى بها بأسلوب الاختبارات"],
          description: ["Four-option questions focused on applying slide ideas and tracing outcomes.", "أسئلة بأربعة خيارات تركز على تطبيق أفكار الشرائح وتتبع النتائج."],
          questions: [
            { q: ["What is the result of `max(2, 9, 4)`?", "ما ناتج `max(2, 9, 4)`؟"], options: [["2", "2"], ["4", "4"], ["9", "9"], ["15", "15"]], answer: 2, explanation: ["`max` returns the largest argument, which is 9.", "تعيد `max` أكبر قيمة، وهي 9."] },
            { q: ["After `import math`, what does `math.floor(4.8)` return?", "بعد `import math`، ماذا تعيد `math.floor(4.8)`؟"], options: [["4", "4"], ["5", "5"], ["4.8", "4.8"], ["An error because floor needs a string", "خطأ لأن floor تحتاج إلى نص"]], answer: 0, explanation: ["`floor` returns the greatest integer less than or equal to the value.", "تعيد `floor` أكبر عدد صحيح أقل من القيمة أو مساوٍ لها."] },
            { q: ["Which string contains a newline between `A` and `B`?", "أي سلسلة نصية تحتوي على سطر جديد بين `A` و`B`؟"], options: [["\"A\\\\nB\"", "\"A\\\\nB\""], ["\"A\\nB\"", "\"A\\nB\""], ["\"A\\tB\"", "\"A\\tB\""], ["\"AnB\"", "\"AnB\""]], answer: 1, explanation: ["A single backslash followed by n is interpreted as a newline.", "يفسر الخط العكسي الواحد متبوعاً بـn على أنه سطر جديد."] },
            { q: ["What is displayed by `print(\"Hi\", end=\"\")` followed by `print(\"!\")`?", "ماذا يعرض `print(\"Hi\", end=\"\")` ثم `print(\"!\")`؟"], options: [["Hi on one line and ! on the next", "Hi في سطر و! في السطر التالي"], ["Hi!", "Hi!"], ["Hi ! with a required newline between", "Hi ! مع سطر جديد إلزامي بينهما"], ["Nothing", "لا شيء"]], answer: 1, explanation: ["The empty end value suppresses the first print's newline, so the second output follows it.", "تمنع قيمة end الفارغة إضافة سطر جديد بعد الطباعة الأولى، فيظهر الناتجان متصلين."] },
            { q: ["Why does `\"Total: \" + 12` fail without conversion?", "لماذا يفشل `\"Total: \" + 12` دون تحويل؟"], options: [["The operands are different types", "نوعا القيمتين مختلفان"], ["Strings cannot contain spaces", "لا يمكن للنصوص أن تحتوي مسافات"], ["The plus operator only subtracts", "عامل الجمع ينفذ الطرح فقط"], ["12 is a reserved keyword", "12 كلمة محجوزة"]], answer: 0, explanation: ["Convert the number to a string first, for example `\"Total: \" + str(12)`. ", "حوّل العدد إلى نص أولاً، مثل `\"Total: \" + str(12)`."] },
            { q: ["What is the value of `format(12.345, \".2f\")`?", "ما قيمة `format(12.345, \".2f\")`؟"], options: [["\"12.345\"", "\"12.345\""], ["\"12.35\"", "\"12.35\""], ["\"12\"", "\"12\""], ["\"12.3\"", "\"12.3\""]], answer: 1, explanation: ["The `.2f` specifier formats the value to two fractional digits, rounding the displayed result.", "ينسق المحدد `.2f` القيمة برقمين كسريين مع تقريب الناتج المعروض."] },
            { q: ["Which specifier formats a number as a percentage?", "أي محدد ينسق العدد كنسبة مئوية؟"], options: [["%", "%"], ["d", "d"], ["s", "s"], ["^", "^"]], answer: 0, explanation: ["The percent conversion code displays a value as a percentage.", "يعرض محدد النسبة القيمة كنسبة مئوية."] },
            { q: ["A formatted string should be at least 10 characters wide and centered. Which alignment marker is used?", "يجب أن يكون عرض النص المنسق 10 محارف على الأقل ومحاذاته للوسط. أي رمز محاذاة يستخدم؟"], options: [["<", "<"], [">", ">"], ["^", "^"], ["%", "%"]], answer: 2, explanation: ["The caret `^` centers the value within the specified field width.", "يوسط الرمز `^` القيمة ضمن عرض الحقل المحدد."] }
          ]
        }
      ]
    }
  ]
};
