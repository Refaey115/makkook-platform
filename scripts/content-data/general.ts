// General cognitive bank shared by every role file (each role's JSON stays
// self-contained and hand-editable after generation). One best answer per item
// (score 1); options listed answer-first here — the runner shuffles per render.

export interface MCQOption {
  en: string;
  ar: string;
  score: number;
}
export interface MCQ {
  id: string;
  en: string;
  ar: string;
  options: MCQOption[];
}

export const LOGIC: MCQ[] = [
  {
    id: "lg_01",
    en: "All team leads attend the weekly review. Some engineers are team leads. Which conclusion MUST be true?",
    ar: "كل الـ team leads بيحضروا المراجعة الأسبوعية. بعض المهندسين team leads. إيه الاستنتاج اللي لازم يكون صح؟",
    options: [
      { en: "Some engineers attend the weekly review", ar: "بعض المهندسين بيحضروا المراجعة الأسبوعية", score: 1 },
      { en: "All engineers attend the weekly review", ar: "كل المهندسين بيحضروا المراجعة الأسبوعية", score: 0 },
      { en: "No engineer attends the weekly review", ar: "ولا مهندس بيحضر المراجعة الأسبوعية", score: 0 },
      { en: "Only engineers attend the weekly review", ar: "المهندسين بس اللي بيحضروا المراجعة", score: 0 },
    ],
  },
  {
    id: "lg_02",
    en: "Key is to lock as password is to…?",
    ar: "المفتاح بالنسبة للقفل زي الباسورد بالنسبة لـ…؟",
    options: [
      { en: "Account", ar: "الحساب", score: 1 },
      { en: "Keyboard", ar: "الكيبورد", score: 0 },
      { en: "Computer screen", ar: "شاشة الكمبيوتر", score: 0 },
      { en: "Internet", ar: "الإنترنت", score: 0 },
    ],
  },
  {
    id: "lg_03",
    en: "Every file in the red drawer is signed. This contract is NOT signed. What follows?",
    ar: "كل ملف في الدرج الأحمر موقّع. العقد ده مش موقّع. إيه اللي نستنتجه؟",
    options: [
      { en: "The contract is not in the red drawer", ar: "العقد مش في الدرج الأحمر", score: 1 },
      { en: "The contract is in the red drawer", ar: "العقد في الدرج الأحمر", score: 0 },
      { en: "All signed files are in the red drawer", ar: "كل الملفات الموقّعة في الدرج الأحمر", score: 0 },
      { en: "Nothing can be concluded", ar: "مفيش استنتاج ممكن", score: 0 },
    ],
  },
  {
    id: "lg_04",
    en: "Which one does NOT belong: Circle, Triangle, Square, Cube?",
    ar: "مين اللي مالوش علاقة بالباقي: دايرة، مثلث، مربع، مكعب؟",
    options: [
      { en: "Cube — it is a 3D shape", ar: "المكعب — لأنه شكل مجسّم", score: 1 },
      { en: "Circle — it has no corners", ar: "الدايرة — لأن ملهاش زوايا", score: 0 },
      { en: "Triangle — it has three sides", ar: "المثلث — لأن له ٣ أضلاع", score: 0 },
      { en: "Square — it has equal sides", ar: "المربع — لأن أضلاعه متساوية", score: 0 },
    ],
  },
  {
    id: "lg_05",
    en: "If FISH is written in a code as GJTI (each letter moves one step forward), how is BIRD written?",
    ar: "لو كلمة FISH بتتكتب بالشفرة GJTI (كل حرف بيتحرك خطوة لقدام)، إزاي تتكتب BIRD؟",
    options: [
      { en: "CJSE", ar: "CJSE", score: 1 },
      { en: "CIRE", ar: "CIRE", score: 0 },
      { en: "BJSE", ar: "BJSE", score: 0 },
      { en: "CJRD", ar: "CJRD", score: 0 },
    ],
  },
  {
    id: "lg_06",
    en: "Ali is taller than Omar. Omar is taller than Ziad. Who is the shortest?",
    ar: "علي أطول من عمر. وعمر أطول من زياد. مين الأقصر؟",
    options: [
      { en: "Ziad", ar: "زياد", score: 1 },
      { en: "Omar", ar: "عمر", score: 0 },
      { en: "Ali", ar: "علي", score: 0 },
      { en: "Cannot be determined", ar: "مش ممكن نحدد", score: 0 },
    ],
  },
  {
    id: "lg_07",
    en: "All roses are flowers. No flower is made of metal. Which conclusion MUST be true?",
    ar: "كل الورد زهور. ولا زهرة معمولة من معدن. إيه الاستنتاج اللي لازم يكون صح؟",
    options: [
      { en: "No rose is made of metal", ar: "ولا وردة معمولة من معدن", score: 1 },
      { en: "Some roses are made of metal", ar: "بعض الورد معمول من معدن", score: 0 },
      { en: "All flowers are roses", ar: "كل الزهور ورد", score: 0 },
      { en: "Metal things are sometimes flowers", ar: "الحاجات المعدنية ساعات بتكون زهور", score: 0 },
    ],
  },
  {
    id: "lg_08",
    en: "Doctor is to hospital as teacher is to…?",
    ar: "الدكتور بالنسبة للمستشفى زي المدرّس بالنسبة لـ…؟",
    options: [
      { en: "School", ar: "المدرسة", score: 1 },
      { en: "Book", ar: "الكتاب", score: 0 },
      { en: "Student", ar: "الطالب", score: 0 },
      { en: "Lesson", ar: "الدرس", score: 0 },
    ],
  },
  {
    id: "lg_09",
    en: "Four colleagues sit in a row. Ali sits between Dina and Sara. Dina is not next to Omar. Who sits next to Omar?",
    ar: "أربع زملاء قاعدين في صف. علي قاعد بين دينا وسارة. دينا مش جنب عمر. مين القاعد جنب عمر؟",
    options: [
      { en: "Sara", ar: "سارة", score: 1 },
      { en: "Dina", ar: "دينا", score: 0 },
      { en: "Ali", ar: "علي", score: 0 },
      { en: "Cannot be determined", ar: "مش ممكن نحدد", score: 0 },
    ],
  },
  {
    id: "lg_10",
    en: "If the day before yesterday was Thursday, what day will tomorrow be?",
    ar: "لو أول أمبارح كان الخميس، بكرة هيكون إيه؟",
    options: [
      { en: "Sunday", ar: "الأحد", score: 1 },
      { en: "Saturday", ar: "السبت", score: 0 },
      { en: "Monday", ar: "الاتنين", score: 0 },
      { en: "Friday", ar: "الجمعة", score: 0 },
    ],
  },
  {
    id: "lg_11",
    en: "Mona always arrives before Karim. Karim always arrives before Hala. Today Hala arrived before Mona. What follows?",
    ar: "منى دايمًا بتوصل قبل كريم. وكريم دايمًا بيوصل قبل هالة. النهارده هالة وصلت قبل منى. إيه اللي نستنتجه؟",
    options: [
      { en: "At least one of the usual rules was broken today", ar: "على الأقل قاعدة من القواعد المعتادة اتكسرت النهارده", score: 1 },
      { en: "Karim did not come today", ar: "كريم ما جاش النهارده", score: 0 },
      { en: "Mona was the last to arrive, as usual", ar: "منى وصلت آخر واحدة زي العادة", score: 0 },
      { en: "Hala always arrives first", ar: "هالة دايمًا بتوصل الأول", score: 0 },
    ],
  },
  {
    id: "lg_12",
    en: "Every project with a signed contract gets a kickoff meeting. Project X had a kickoff meeting. Does X necessarily have a signed contract?",
    ar: "كل مشروع بعقد موقّع بياخد اجتماع kickoff. المشروع X خد اجتماع kickoff. هل X أكيد عنده عقد موقّع؟",
    options: [
      { en: "Not necessarily — kickoffs may happen for other reasons too", ar: "مش بالضرورة — الـ kickoff ممكن يحصل لأسباب تانية", score: 1 },
      { en: "Yes — the kickoff proves the contract", ar: "أيوة — الاجتماع بيثبت وجود العقد", score: 0 },
      { en: "No — X definitely has no contract", ar: "لأ — أكيد X من غير عقد", score: 0 },
      { en: "Yes — every meeting requires a contract", ar: "أيوة — أي اجتماع لازمه عقد", score: 0 },
    ],
  },
];

export const COMMUNICATION: MCQ[] = [
  {
    id: "cm_01",
    en: "You need the CEO's approval on a contract by Thursday. Which email subject line is best?",
    ar: "محتاج موافقة الـ CEO على عقد قبل الخميس. إيه أفضل عنوان للإيميل؟",
    options: [
      { en: "Approval needed by Thu: Vendor contract (2-min read)", ar: "مطلوب موافقة قبل الخميس: عقد المورد (قراءة دقيقتين)", score: 1 },
      { en: "Quick question", ar: "سؤال سريع", score: 0 },
      { en: "Contract", ar: "العقد", score: 0 },
      { en: "URGENT!!! PLEASE READ", ar: "عاجل جدًا!!! أرجو القراءة", score: 0 },
    ],
  },
  {
    id: "cm_02",
    en: "You must tell a client their delivery will slip by a week. What is the best opening?",
    ar: "لازم تبلّغ عميل إن التسليم هيتأخر أسبوع. إيه أفضل افتتاحية؟",
    options: [
      { en: "State the delay plainly, its impact, and your recovery plan", ar: "قول التأخير بوضوح وتأثيره وخطة المعالجة", score: 1 },
      { en: "Start with unrelated good news to soften the mood", ar: "ابدأ بأخبار كويسة ملهاش علاقة لتلطيف الجو", score: 0 },
      { en: "Blame the supplier before explaining anything", ar: "احمّل المورد المسؤولية قبل أي شرح", score: 0 },
      { en: "Mention the delay briefly at the very end", ar: "اذكر التأخير بسرعة في آخر الرسالة", score: 0 },
    ],
  },
  {
    id: "cm_03",
    en: "A long email thread has gone in circles. What is the most effective next message?",
    ar: "سلسلة إيميلات طويلة لفّت في دواير من غير نتيجة. إيه أفضل رسالة جاية؟",
    options: [
      { en: "Summarize the decisions so far, list open points, and propose next steps with owners", ar: "لخّص القرارات، واذكر النقاط المفتوحة، واقترح خطوات جاية بمسؤولين محددين", score: 1 },
      { en: "Reply to every point in every previous email", ar: "رد على كل نقطة في كل إيميل سابق", score: 0 },
      { en: "Start a brand-new thread with the same content", ar: "افتح سلسلة جديدة بنفس المحتوى", score: 0 },
      { en: "Stop replying until someone else concludes", ar: "بطّل رد لحد ما حد تاني يلخص", score: 0 },
    ],
  },
  {
    id: "cm_04",
    en: "In a meeting, a colleague clearly misunderstood your point. What do you do?",
    ar: "في اجتماع، زميل فهم كلامك غلط بشكل واضح. تعمل إيه؟",
    options: [
      { en: "Restate the point briefly in different words with a concrete example", ar: "أعد صياغة النقطة باختصار بكلمات مختلفة مع مثال عملي", score: 1 },
      { en: "Repeat the same sentence louder", ar: "كرر نفس الجملة بصوت أعلى", score: 0 },
      { en: "Let it go and correct the record later by email", ar: "سيبها وصحّح الموضوع بعدين في إيميل", score: 0 },
      { en: "Tell them they didn't understand and move on", ar: "قولهم إنهم مش فاهمين وكمّل", score: 0 },
    ],
  },
  {
    id: "cm_05",
    en: "You're writing to a very busy executive. Where should your main request go?",
    ar: "بتكتب لمدير تنفيذي مشغول جدًا. طلبك الأساسي يتحط فين؟",
    options: [
      { en: "In the first line — bottom line up front, details after", ar: "في أول سطر — الخلاصة الأول والتفاصيل بعدها", score: 1 },
      { en: "At the end after full background", ar: "في الآخر بعد الخلفية الكاملة", score: 0 },
      { en: "In an attachment", ar: "في ملف مرفق", score: 0 },
      { en: "Spread throughout the message", ar: "موزّع على طول الرسالة", score: 0 },
    ],
  },
  {
    id: "cm_06",
    en: "You receive an ambiguous request from your manager. What is the best move?",
    ar: "وصلك طلب مش واضح من مديرك. إيه أفضل تصرف؟",
    options: [
      { en: "Ask one or two targeted clarifying questions before starting", ar: "اسأل سؤال أو اتنين محددين للتوضيح قبل ما تبدأ", score: 1 },
      { en: "Guess the intent and deliver something", ar: "خمّن المقصود وسلّم أي حاجة", score: 0 },
      { en: "Wait — they will probably clarify later", ar: "استنى — غالبًا هيوضحوا بعدين", score: 0 },
      { en: "Forward it to a colleague to interpret", ar: "حوّله لزميل يفسره", score: 0 },
    ],
  },
  {
    id: "cm_07",
    en: "A junior teammate asks for feedback on a weak draft. What's the most useful feedback style?",
    ar: "زميل junior طلب رأيك في مسودة ضعيفة. إيه أفضل أسلوب للملاحظات؟",
    options: [
      { en: "Start with what works, then give specific, actionable fixes", ar: "ابدأ بالنقط الكويسة، وبعدين ملاحظات محددة قابلة للتنفيذ", score: 1 },
      { en: "Rewrite it yourself and send it back silently", ar: "اكتبها بنفسك وابعتها من غير كلام", score: 0 },
      { en: "Say it needs work and leave it at that", ar: "قول إنها محتاجة شغل وخلاص", score: 0 },
      { en: "List every flaw in detail with no positives", ar: "اذكر كل العيوب بالتفصيل من غير أي إيجابيات", score: 0 },
    ],
  },
  {
    id: "cm_08",
    en: "You strongly disagree with a decision announced in a public team channel. What do you do first?",
    ar: "معترض بشدة على قرار اتعلن في قناة عامة للفريق. تعمل إيه الأول؟",
    options: [
      { en: "Raise it privately with the decision-maker, then share the outcome if needed", ar: "اتكلم مع صاحب القرار على انفراد، وبعدين شارك النتيجة لو محتاج", score: 1 },
      { en: "Post a detailed public rebuttal immediately", ar: "انشر رد مفصّل علني فورًا", score: 0 },
      { en: "Stay silent and comply while frustrated", ar: "اسكت ونفّذ وأنت متضايق", score: 0 },
      { en: "Rally colleagues privately against the decision", ar: "حشّد الزملاء سرًا ضد القرار", score: 0 },
    ],
  },
  {
    id: "cm_09",
    en: "What is the best structure for a weekly status update?",
    ar: "إيه أفضل هيكل لتحديث حالة أسبوعي؟",
    options: [
      { en: "Progress, risks/blockers, next steps — in that order", ar: "الإنجاز، المخاطر/المعوقات، الخطوات الجاية — بالترتيب ده", score: 1 },
      { en: "A chronological diary of everything done each day", ar: "يوميات زمنية بكل حاجة اتعملت كل يوم", score: 0 },
      { en: "Only the problems, since good news can wait", ar: "المشاكل بس، الأخبار الكويسة تستنى", score: 0 },
      { en: "A single line saying everything is on track", ar: "سطر واحد يقول كله تمام", score: 0 },
    ],
  },
  {
    id: "cm_10",
    en: "Your mistake caused a client-facing error. What should your message to the client include?",
    ar: "غلطتك سببت مشكلة ظهرت للعميل. رسالتك للعميل المفروض تتضمن إيه؟",
    options: [
      { en: "Ownership of the mistake, its impact, the fix, and prevention steps", ar: "الاعتراف بالغلط، وتأثيره، والحل، وخطوات منع التكرار", score: 1 },
      { en: "A technical explanation of why it wasn't really your fault", ar: "شرح تقني إن الغلط مش غلطك فعلًا", score: 0 },
      { en: "An apology only, with no details", ar: "اعتذار بس من غير تفاصيل", score: 0 },
      { en: "Nothing — wait to see if they notice", ar: "ولا حاجة — استنى تشوف هيلاحظوا ولا لأ", score: 0 },
    ],
  },
  {
    id: "cm_11",
    en: "You're inviting five busy people to a decision meeting. The invite should contain…",
    ar: "بتدعو خمس أشخاص مشغولين لاجتماع قرار. الدعوة لازم تحتوي على…",
    options: [
      { en: "The goal, a short agenda, and any pre-reading — so the meeting starts ready", ar: "الهدف، وأجندة قصيرة، وأي مواد تتقرا قبلها — عشان الاجتماع يبدأ جاهز", score: 1 },
      { en: "Just the time and a video link", ar: "الميعاد ولينك المكالمة وبس", score: 0 },
      { en: "The full history of the project", ar: "التاريخ الكامل للمشروع", score: 0 },
      { en: "A note that the agenda will be set during the meeting", ar: "ملاحظة إن الأجندة هتتحدد أثناء الاجتماع", score: 0 },
    ],
  },
  {
    id: "cm_12",
    en: "You're handing your project to a colleague before a two-week leave. The handover doc should lead with…",
    ar: "بتسلّم مشروعك لزميل قبل إجازة أسبوعين. مستند التسليم يبدأ بإيه؟",
    options: [
      { en: "Current status, urgent next actions with dates, and key contacts", ar: "الوضع الحالي، والخطوات العاجلة بتواريخها، وجهات الاتصال المهمة", score: 1 },
      { en: "The project's full history from day one", ar: "تاريخ المشروع الكامل من أول يوم", score: 0 },
      { en: "A promise to answer messages during leave", ar: "وعد بالرد على الرسائل أثناء الإجازة", score: 0 },
      { en: "Links to every file with no explanation", ar: "لينكات لكل الملفات من غير أي شرح", score: 0 },
    ],
  },
];
