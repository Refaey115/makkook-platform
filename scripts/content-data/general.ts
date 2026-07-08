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
    en: "Which number continues the sequence: 3, 6, 12, 24, …?",
    ar: "إيه الرقم اللي يكمّل المتتالية: 3، 6، 12، 24، …؟",
    options: [
      { en: "48", ar: "48", score: 1 },
      { en: "36", ar: "36", score: 0 },
      { en: "30", ar: "30", score: 0 },
      { en: "40", ar: "40", score: 0 },
    ],
  },
  {
    id: "lg_03",
    en: "Which number continues the sequence: 2, 3, 5, 8, 12, …?",
    ar: "إيه الرقم اللي يكمّل المتتالية: 2، 3، 5، 8، 12، …؟",
    options: [
      { en: "17", ar: "17", score: 1 },
      { en: "16", ar: "16", score: 0 },
      { en: "15", ar: "15", score: 0 },
      { en: "18", ar: "18", score: 0 },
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
    en: "In a team of 20 people, 12 know Excel, 9 know SQL, and 4 know both. How many know neither?",
    ar: "في فريق من 20 شخص: 12 بيعرفوا Excel و9 بيعرفوا SQL و4 بيعرفوا الاتنين. كام واحد مايعرفش ولا واحدة؟",
    options: [
      { en: "3", ar: "3", score: 1 },
      { en: "1", ar: "1", score: 0 },
      { en: "5", ar: "5", score: 0 },
      { en: "0", ar: "0", score: 0 },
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

export const NUMERICAL: MCQ[] = [
  {
    id: "nm_01",
    en: "What is 15% of 240?",
    ar: "كام 15% من 240؟",
    options: [
      { en: "36", ar: "36", score: 1 },
      { en: "32", ar: "32", score: 0 },
      { en: "38", ar: "38", score: 0 },
      { en: "24", ar: "24", score: 0 },
    ],
  },
  {
    id: "nm_02",
    en: "A laptop costs 3,600 after a 25% discount. What was the original price?",
    ar: "لابتوب بقى سعره 3,600 بعد خصم 25%. كان سعره الأصلي كام؟",
    options: [
      { en: "4,800", ar: "4,800", score: 1 },
      { en: "4,500", ar: "4,500", score: 0 },
      { en: "4,200", ar: "4,200", score: 0 },
      { en: "5,000", ar: "5,000", score: 0 },
    ],
  },
  {
    id: "nm_03",
    en: "A budget of 45,000 is split 3:2 between marketing and operations. How much does operations get?",
    ar: "ميزانية 45,000 متقسمة 3:2 بين التسويق والعمليات. العمليات هتاخد كام؟",
    options: [
      { en: "18,000", ar: "18,000", score: 1 },
      { en: "27,000", ar: "27,000", score: 0 },
      { en: "22,500", ar: "22,500", score: 0 },
      { en: "15,000", ar: "15,000", score: 0 },
    ],
  },
  {
    id: "nm_04",
    en: "6 workers finish a job in 12 days. At the same rate, how many days would 9 workers need?",
    ar: "6 عمال بيخلّصوا شغلانة في 12 يوم. بنفس المعدل، 9 عمال هيخلّصوها في كام يوم؟",
    options: [
      { en: "8", ar: "8", score: 1 },
      { en: "9", ar: "9", score: 0 },
      { en: "10", ar: "10", score: 0 },
      { en: "6", ar: "6", score: 0 },
    ],
  },
  {
    id: "nm_05",
    en: "The average of four numbers is 25. Three of them are 20, 30, and 22. What is the fourth?",
    ar: "متوسط أربع أرقام هو 25. تلاتة منهم 20 و30 و22. الرقم الرابع كام؟",
    options: [
      { en: "28", ar: "28", score: 1 },
      { en: "25", ar: "25", score: 0 },
      { en: "30", ar: "30", score: 0 },
      { en: "26", ar: "26", score: 0 },
    ],
  },
  {
    id: "nm_06",
    en: "An item costs 80 to buy and sells for 100. What is the gross margin as a percentage of the selling price?",
    ar: "منتج بيتشرى بـ 80 ويتباع بـ 100. الهامش الإجمالي كنسبة من سعر البيع كام؟",
    options: [
      { en: "20%", ar: "20%", score: 1 },
      { en: "25%", ar: "25%", score: 0 },
      { en: "80%", ar: "80%", score: 0 },
      { en: "15%", ar: "15%", score: 0 },
    ],
  },
  {
    id: "nm_07",
    en: "Revenue grew from 200,000 to 260,000. What is the growth percentage?",
    ar: "الإيراد زاد من 200,000 لـ 260,000. نسبة النمو كام؟",
    options: [
      { en: "30%", ar: "30%", score: 1 },
      { en: "26%", ar: "26%", score: 0 },
      { en: "60%", ar: "60%", score: 0 },
      { en: "23%", ar: "23%", score: 0 },
    ],
  },
  {
    id: "nm_08",
    en: "Fixed costs are 30,000 per month and each unit contributes 150. How many units are needed to break even?",
    ar: "التكاليف الثابتة 30,000 شهريًا وكل وحدة بتساهم بـ 150. محتاجين كام وحدة عشان نوصل لنقطة التعادل؟",
    options: [
      { en: "200", ar: "200", score: 1 },
      { en: "150", ar: "150", score: 0 },
      { en: "300", ar: "300", score: 0 },
      { en: "20", ar: "20", score: 0 },
    ],
  },
  {
    id: "nm_09",
    en: "A price increases by 10% and then decreases by 10%. What is the net change?",
    ar: "سعر زاد 10% وبعدين قل 10%. صافي التغيير إيه؟",
    options: [
      { en: "1% decrease", ar: "نقص 1%", score: 1 },
      { en: "No change", ar: "مفيش تغيير", score: 0 },
      { en: "1% increase", ar: "زيادة 1%", score: 0 },
      { en: "2% decrease", ar: "نقص 2%", score: 0 },
    ],
  },
  {
    id: "nm_10",
    en: "A pack of 12 units costs 90. Buying single units costs 9 each. How much do you save per unit by buying the pack?",
    ar: "كرتونة فيها 12 وحدة بـ 90. الوحدة لوحدها بـ 9. بتوفر كام في الوحدة لما تشتري الكرتونة؟",
    options: [
      { en: "1.50", ar: "1.50", score: 1 },
      { en: "0.75", ar: "0.75", score: 0 },
      { en: "2.00", ar: "2.00", score: 0 },
      { en: "1.00", ar: "1.00", score: 0 },
    ],
  },
  {
    id: "nm_11",
    en: "A machine produces 40 units per hour. How many units does it produce in a 7.5-hour shift?",
    ar: "ماكينة بتنتج 40 وحدة في الساعة. هتنتج كام وحدة في وردية 7.5 ساعة؟",
    options: [
      { en: "300", ar: "300", score: 1 },
      { en: "280", ar: "280", score: 0 },
      { en: "320", ar: "320", score: 0 },
      { en: "260", ar: "260", score: 0 },
    ],
  },
  {
    id: "nm_12",
    en: "An invoice totals 1,140 including 14% VAT. What is the net amount before VAT?",
    ar: "فاتورة إجماليها 1,140 شامل 14% ضريبة قيمة مضافة. المبلغ الصافي قبل الضريبة كام؟",
    options: [
      { en: "1,000", ar: "1,000", score: 1 },
      { en: "980", ar: "980", score: 0 },
      { en: "1,026", ar: "1,026", score: 0 },
      { en: "960", ar: "960", score: 0 },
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
