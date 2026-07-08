// Role-flavored professional judgment items (graded 0–3). HR + CTO.
import type { GradedItem } from "./judgment-tech";

export const HR: GradedItem[] = [
  {
    id: "hr_01",
    en: "An employee reports harassment by a popular manager and begs you to keep it informal. You…",
    ar: "موظفة بلّغت عن تحرش من مدير محبوب وطلبت إن الموضوع يفضل غير رسمي. أنت…",
    options: [
      { en: "Explain your duty and options honestly, protect her from retaliation, and follow the mandated process with maximum discretion", ar: "أشرح التزامي وخياراتها بصدق، أحميها من أي انتقام، وأتبع الإجراء الملزم بأقصى قدر من السرية", score: 3, ren: "Duty + protection + candor", rar: "التزام + حماية + صراحة" },
      { en: "Keep it informal as she asked — her comfort first", ar: "أخليه غير رسمي زي ما طلبت — راحتها أولًا", score: 1, ren: "Exposes her and others to recurrence", rar: "يعرّضها وغيرها للتكرار" },
      { en: "Confront the manager casually to test the waters", ar: "أفتح الموضوع مع المدير بشكل عابر لجس النبض", score: 0, ren: "Tips off the accused", rar: "تنبيه المتهم" },
      { en: "Wait for a second complaint to be sure", ar: "أستنى شكوى تانية للتأكد", score: 0, ren: "Evidence-gathering by victim count", rar: "جمع أدلة بعدد الضحايا" },
    ],
  },
  {
    id: "hr_02",
    en: "A hiring manager wants to skip the structured interview for a friend they vouch for. You…",
    ar: "Hiring manager عايز يتخطى المقابلة المنظّمة لصديق بيضمنه شخصيًا. أنت…",
    options: [
      { en: "Hold the process: same interviews for everyone — a strong candidate passes them easily", ar: "أتمسك بالإجراء: نفس المقابلات للجميع — المرشح القوي هيعديها بسهولة", score: 3, ren: "Process is the fairness guarantee", rar: "الإجراء هو ضمانة العدالة" },
      { en: "Allow a shortened loop given the vouch", ar: "أسمح بمسار مختصر بحكم الضمانة", score: 1, ren: "Two-tier hiring", rar: "توظيف بمعيارين" },
      { en: "Skip it — referrals are usually good hires", ar: "أتخطاها — الترشيحات غالبًا كويسة", score: 0, ren: "Bias becomes policy", rar: "تحويل الانحياز لسياسة" },
      { en: "Escalate the request to the CEO", ar: "أصعّد الطلب للـ CEO", score: 1, ren: "Deflects an HR call", rar: "تهرب من قرار HR" },
    ],
  },
  {
    id: "hr_03",
    en: "A payroll file was accidentally shared to a team channel for 4 minutes before deletion. You…",
    ar: "ملف مرتبات اتشارك بالغلط في قناة الفريق لمدة 4 دقايق قبل حذفه. أنت…",
    options: [
      { en: "Treat it as an incident: document it, assess who saw what, inform affected staff and leadership, and fix the sharing process", ar: "أتعامل معاه كحادث: توثيق، وتقييم مين شاف إيه، وإبلاغ المتأثرين والإدارة، وإصلاح إجراء المشاركة", score: 3, ren: "Containment + transparency + prevention", rar: "احتواء + شفافية + منع تكرار" },
      { en: "Delete and move on — it was only 4 minutes", ar: "الحذف وكفى — كانت 4 دقايق بس", score: 0, ren: "Pretending it didn't happen", rar: "تجاهل الحادث" },
      { en: "Quietly ask everyone in the channel to forget it", ar: "أطلب من اللي في القناة ينسوا الموضوع في هدوء", score: 1, ren: "Amplifies the gossip", rar: "بيزود الكلام" },
      { en: "Find who uploaded it and issue a warning first", ar: "أدور على اللي رفعه وأعطيه إنذار الأول", score: 1, ren: "Blame before containment", rar: "لوم قبل الاحتواء" },
    ],
  },
  {
    id: "hr_04",
    en: "Two team members have an escalating personal conflict affecting the whole team. You…",
    ar: "خلاف شخصي متصاعد بين موظفين بيأثر على الفريق كله. أنت…",
    options: [
      { en: "Meet each privately to hear both sides, then mediate a joint session focused on working agreements, and follow up", ar: "أقابل كل واحد على انفراد أسمع الطرفين، وبعدين جلسة وساطة مشتركة تركز على اتفاقيات عمل، مع متابعة", score: 3, ren: "Structured mediation", rar: "وساطة منظمة" },
      { en: "Tell their manager to separate them onto different teams", ar: "أطلب من مديرهم يفصلهم في فرق مختلفة", score: 1, ren: "Moves, doesn't resolve", rar: "نقل المشكلة لا حلها" },
      { en: "Send both a warning about professionalism", ar: "أبعت للاتنين إنذار عن الاحترافية", score: 1, ren: "Punishment without understanding", rar: "عقاب بلا فهم" },
      { en: "Stay out — adults should sort themselves out", ar: "أبعد — الكبار يحلوا مشاكلهم", score: 0, ren: "Team pays the price", rar: "الفريق بيدفع التمن" },
    ],
  },
  {
    id: "hr_05",
    en: "You must run a termination for a well-liked underperformer after a fair PIP. Best handling?",
    ar: "لازم تنفّذ إنهاء خدمة لموظف محبوب ضعيف الأداء بعد PIP عادل. إيه أفضل تعامل؟",
    options: [
      { en: "Private, respectful, prepared: clear reason, final logistics, dignity preserved — and a plan for team communication", ar: "على انفراد وباحترام وتحضير: سبب واضح، إجراءات واضحة، وحفظ كرامته — مع خطة لإبلاغ الفريق", score: 3, ren: "Dignity + clarity + team care", rar: "كرامة + وضوح + رعاية الفريق" },
      { en: "Do it fast on a Friday afternoon with security nearby", ar: "أنفذها بسرعة آخر الأسبوع مع أمن جاهز", score: 1, ren: "Treats a colleague like a threat", rar: "معاملة زميل كتهديد" },
      { en: "Extend the PIP again to avoid the hard moment", ar: "أمدد الـ PIP تاني لتفادي اللحظة الصعبة", score: 1, ren: "Kindness that prolongs pain", rar: "لطف يطيل الألم" },
      { en: "Let their manager send the news by email", ar: "أخلي مديره يبعت الخبر بالإيميل", score: 0, ren: "Cowardice by proxy", rar: "جبن بالوكالة" },
    ],
  },
  {
    id: "hr_06",
    en: "A rejected candidate emails asking why they failed. Company policy is silence; the interview notes show a clear skills gap. You…",
    ar: "مرشح مرفوض بعت يسأل عن سبب الرفض. سياسة الشركة الصمت؛ وملاحظات المقابلة بتوضح فجوة مهارات. أنت…",
    options: [
      { en: "Send brief, respectful, factual feedback focused on the gap — it protects the brand and helps them", ar: "أبعت رد مختصر محترم وواقعي عن الفجوة — بيحمي سمعة الشركة وبيفيده", score: 3, ren: "Candidate experience is brand", rar: "تجربة المرشح جزء من السمعة" },
      { en: "Follow policy: a polite non-answer", ar: "ألتزم بالسياسة: رد مهذب من غير سبب", score: 2, ren: "Safe, misses an easy win", rar: "آمن ويفوّت فرصة سهلة" },
      { en: "Ignore the email", ar: "أتجاهل الإيميل", score: 0, ren: "Reputation damage", rar: "ضرر للسمعة" },
      { en: "Share the interviewers' raw notes", ar: "أشارك ملاحظات المقابلين كما هي", score: 1, ren: "Over-disclosure risk", rar: "إفصاح زائد وخطر" },
    ],
  },
  {
    id: "hr_07",
    en: "Exit interviews from one department repeatedly mention the same manager's behavior. You…",
    ar: "مقابلات ترك العمل في قسم واحد بتكرر ذكر سلوك نفس المدير. أنت…",
    options: [
      { en: "Aggregate the pattern (anonymized), verify with current-team signals, and address it formally with the manager's leadership", ar: "أجمّع النمط (بدون أسماء)، أتحقق بإشارات من الفريق الحالي، وأطرحه رسميًا مع قيادة المدير", score: 3, ren: "Pattern → evidence → action", rar: "نمط → دليل → تصرف" },
      { en: "Forward each exit interview to the manager", ar: "أحوّل كل مقابلة خروج للمدير نفسه", score: 0, ren: "Burns the leavers' candor", rar: "حرق صراحة المغادرين" },
      { en: "Wait for current employees to complain directly", ar: "أستنى شكاوى مباشرة من الموظفين الحاليين", score: 1, ren: "Attrition is the complaint", rar: "الاستقالات هي الشكوى" },
      { en: "Add the manager to a generic training program", ar: "أضيفه لبرنامج تدريب عام", score: 1, ren: "Training ≠ accountability", rar: "تدريب بلا محاسبة" },
    ],
  },
  {
    id: "hr_08",
    en: "The CEO asks you to fast-track a relative into a real vacancy. You…",
    ar: "الـ CEO طلب تسريع تعيين قريب له في وظيفة شاغرة حقيقية. أنت…",
    options: [
      { en: "Run the standard process transparently, disclose the relationship, and exclude the CEO from the decision loop", ar: "أشغّل الإجراء القياسي بشفافية، مع إعلان صلة القرابة، واستبعاد الـ CEO من دائرة القرار", score: 3, ren: "Nepotism managed by process", rar: "إدارة تضارب المصالح بالإجراء" },
      { en: "Hire them — refusing the CEO is career suicide", ar: "أعيّنه — رفض الـ CEO انتحار وظيفي", score: 0, ren: "Integrity for sale", rar: "بيع النزاهة" },
      { en: "Reject the candidate outright to prove independence", ar: "أرفض المرشح فورًا لإثبات الاستقلالية", score: 1, ren: "Reverse bias", rar: "انحياز معكوس" },
      { en: "Create a new tailor-made role instead", ar: "أفصّل وظيفة جديدة على مقاسه", score: 0, ren: "Institutionalized favoritism", rar: "محسوبية مؤسسية" },
    ],
  },
  {
    id: "hr_09",
    en: "Salary benchmarking shows one of your best engineers is 20% below market. Budget review is in 5 months. You…",
    ar: "مقارنة الرواتب بتوضح إن واحد من أفضل مهندسينك أقل من السوق بـ 20%. مراجعة الميزانية بعد 5 شهور. أنت…",
    options: [
      { en: "Make the retention case for an off-cycle adjustment now, with market data — losing them costs more than the raise", ar: "أقدّم ملف احتفاظ لتعديل استثنائي فورًا ببيانات السوق — خسارته أغلى من الزيادة", score: 3, ren: "Pre-empt the counter-offer moment", rar: "استباق لحظة العرض المنافس" },
      { en: "Wait for the cycle and hope they stay", ar: "أستنى الدورة وأتمنى يستمر", score: 1, ren: "Hope is not retention", rar: "الأمل مش خطة احتفاظ" },
      { en: "Tell them a raise is coming to buy time", ar: "أقوله الزيادة جاية عشان أكسب وقت", score: 0, ren: "A promise you may not keep", rar: "وعد قد لا يتحقق" },
      { en: "Offer a title bump instead of money", ar: "أقدّم ترقية لقب بدل الفلوس", score: 1, ren: "Titles don't pay rent", rar: "اللقب مش بيدفع إيجار" },
    ],
  },
  {
    id: "hr_10",
    en: "A manager rates their whole team 'exceeds expectations' to avoid hard conversations. You…",
    ar: "مدير قيّم كل فريقه \"يفوق التوقعات\" عشان يتجنب المحادثات الصعبة. أنت…",
    options: [
      { en: "Coach the manager on differentiation with calibration data, and require evidence for each rating", ar: "أدرّب المدير على التمييز بالمعايرة مع باقي الفرق، وأطلب أدلة لكل تقييم", score: 3, ren: "Calibration protects fairness", rar: "المعايرة تحمي العدالة" },
      { en: "Accept the ratings — it's the manager's call", ar: "أقبل التقييمات — دي صلاحية المدير", score: 0, ren: "Inflation punishes real performers", rar: "التضخم يظلم المجتهد الحقيقي" },
      { en: "Override the ratings yourself", ar: "أعدّل التقييمات بنفسي", score: 1, ren: "Fixes numbers, not behavior", rar: "تعديل أرقام لا سلوك" },
      { en: "Send a company-wide memo about rating inflation", ar: "أبعت تعميم عام عن تضخم التقييمات", score: 1, ren: "Indirect and preachy", rar: "غير مباشر ووعظي" },
    ],
  },
  {
    id: "hr_11",
    en: "You notice a spike in sick leave in one high-pressure team. You…",
    ar: "لاحظت زيادة مفاجئة في الإجازات المرضية في فريق واقع تحت ضغط عالي. أنت…",
    options: [
      { en: "Investigate the workload signal: talk to the team and manager, check on-call/overtime data, and address causes", ar: "أتحقق من إشارة الضغط: أتكلم مع الفريق والمدير، وأراجع بيانات الـ on-call والإضافي، وأعالج الأسباب", score: 3, ren: "Sick leave as a system signal", rar: "الإجازة المرضية إشارة نظام" },
      { en: "Tighten sick-leave documentation requirements", ar: "أشدد إجراءات إثبات الإجازة المرضية", score: 0, ren: "Punishes the symptom", rar: "عقاب العرَض لا السبب" },
      { en: "Send a wellness newsletter to everyone", ar: "أبعت نشرة عن الصحة للجميع", score: 1, ren: "Wellness-washing", rar: "حل شكلي" },
      { en: "Wait a month to see if it normalizes", ar: "أستنى شهر أشوف هتتعدل لوحدها", score: 1, ren: "Signals get louder as exits", rar: "الإشارة الجاية هتكون استقالات" },
    ],
  },
  {
    id: "hr_12",
    en: "All five finalists for a leadership role came from one referral network and look identical on paper. You…",
    ar: "الخمس متأهلين النهائيين لوظيفة قيادية كلهم من نفس شبكة معارف وبنفس الخلفية تقريبًا. أنت…",
    options: [
      { en: "Pause and widen sourcing deliberately before deciding — a homogeneous finalist pool is a pipeline failure", ar: "أوقف مؤقتًا وأوسّع مصادر الترشيح عمدًا قبل القرار — التطابق في القائمة النهائية فشل في الـ pipeline", score: 3, ren: "Fix the pool, not the quota", rar: "إصلاح المصدر لا الحصص" },
      { en: "Proceed — they're all qualified", ar: "أكمل — كلهم مؤهلين", score: 1, ren: "Qualified ≠ best available", rar: "مؤهل لا يعني الأفضل المتاح" },
      { en: "Add one token outside candidate to the loop", ar: "أضيف مرشح خارجي شكلي للمقابلات", score: 0, ren: "Tokenism", rar: "رمزية شكلية" },
      { en: "Reject all five and restart from zero", ar: "أرفض الخمسة وأبدأ من الصفر", score: 1, ren: "Wasteful overcorrection", rar: "تصحيح مبالغ ومكلف" },
    ],
  },
];

export const CTO: GradedItem[] = [
  {
    id: "ct_01",
    en: "Your team can build an internal tool in 3 months, or buy a SaaS at 4,000/month that covers 80% of needs. Cash is tight but runway is stable. You…",
    ar: "فريقك يقدر يبني أداة داخلية في 3 شهور، أو تشتري SaaS بـ 4,000 شهريًا يغطي 80% من الاحتياج. الكاش محدود والـ runway مستقر. أنت…",
    options: [
      { en: "Buy now to capture value early, revisit building when the 20% gap actually hurts", ar: "أشتري دلوقتي لالتقاط القيمة بدري، وأعيد النظر في البناء لما فجوة الـ 20% توجع فعلًا", score: 3, ren: "Opportunity cost of 3 eng-months", rar: "تكلفة الفرصة لـ 3 شهور هندسة" },
      { en: "Build — owning the tool is strategic", ar: "أبني — امتلاك الأداة استراتيجي", score: 1, ren: "'Strategic' hides opportunity cost", rar: "كلمة استراتيجي بتخفي التكلفة" },
      { en: "Do both: buy now and build in parallel", ar: "الاتنين: أشتري وأبني بالتوازي", score: 0, ren: "Pays twice", rar: "دفع مزدوج" },
      { en: "Negotiate the SaaS price for a quarter before deciding", ar: "أفاوض على السعر ربع سنة قبل القرار", score: 1, ren: "Deciding slowly is also a cost", rar: "بطء القرار تكلفة برضه" },
    ],
  },
  {
    id: "ct_02",
    en: "A security researcher emails you a working exploit for your API with a 90-day disclosure deadline. You…",
    ar: "باحث أمني بعت exploit شغال على الـ API بتاعكم مع مهلة إفصاح 90 يوم. أنت…",
    options: [
      { en: "Acknowledge fast, verify, patch on a committed timeline, then follow up with the researcher and assess customer impact honestly", ar: "أرد بسرعة، أتحقق، أرقّع بجدول ملتزم، وأتابع مع الباحث وأقيّم تأثر العملاء بصدق", score: 3, ren: "Standard responsible-disclosure play", rar: "التعامل القياسي مع الإفصاح المسؤول" },
      { en: "Have legal send a cease-and-desist", ar: "أخلي القانونية تبعت إنذار بالتوقف", score: 0, ren: "Guarantees hostile disclosure", rar: "يضمن إفصاح عدائي" },
      { en: "Patch quietly and never reply", ar: "أرقّع في صمت ومردش خالص", score: 1, ren: "Invites public shaming", rar: "دعوة للتشهير العلني" },
      { en: "Pay them informally to stay quiet", ar: "أدفع له بشكل غير رسمي يسكت", score: 0, ren: "That's hush money", rar: "ده شراء صمت" },
    ],
  },
  {
    id: "ct_03",
    en: "The board asks why engineering 'slowed down'. The truth: two quarters of accumulated shortcuts. You present…",
    ar: "مجلس الإدارة سأل ليه التطوير \"بطّأ\". الحقيقة: اختصارات متراكمة على مدى ربعين. تعرض إيه؟",
    options: [
      { en: "The honest tradeoff story with data: where debt was taken, what it bought, and a paced paydown plan tied to roadmap", ar: "قصة المقايضة بصدق وبالبيانات: فين اتاخد الدين، وجاب إيه وقتها، وخطة سداد متدرجة مربوطة بالخطة", score: 3, ren: "Credibility through candor", rar: "مصداقية بالصراحة" },
      { en: "Blame hiring market and attrition", ar: "أرمي السبب على سوق التوظيف والاستقالات", score: 1, ren: "Deflection has a short shelf life", rar: "التبرير عمره قصير" },
      { en: "Promise a speed-up next quarter without a plan", ar: "أوعد بتسريع الربع الجاي من غير خطة", score: 0, ren: "Borrowed time", rar: "وقت مستلف" },
      { en: "Show only the metrics that look good", ar: "أعرض المقاييس الحلوة بس", score: 0, ren: "Boards find out", rar: "المجالس بتكتشف" },
    ],
  },
  {
    id: "ct_04",
    en: "Your only DevOps engineer controls all production credentials and resists documenting 'their' setup. You…",
    ar: "مهندس الـ DevOps الوحيد ماسك كل مفاتيح الـ production ورافض يوثّق \"نظامه\". أنت…",
    options: [
      { en: "Direct conversation framing it as risk, then mandate shared vaults + documented runbooks with a deadline — non-negotiable", ar: "محادثة مباشرة كإدارة خطر، وبعدها إلزام بـ vault مشترك و runbooks موثقة بموعد نهائي — غير قابل للنقاش", score: 3, ren: "Key-person risk is a business risk", rar: "خطر الشخص الواحد خطر على الشركة" },
      { en: "Hire a second DevOps to slowly learn the setup", ar: "أعين DevOps تاني يتعلم النظام بالتدريج", score: 2, ren: "Helps but leaves the control issue", rar: "يساعد لكن مشكلة التحكم قائمة" },
      { en: "Leave it — they've never failed you", ar: "أسيبه — عمره ما خذلنا", score: 0, ren: "Until the day they do", rar: "لحد يوم ما يحصل" },
      { en: "Revoke their access first, talk later", ar: "أسحب صلاحياته الأول والكلام بعدين", score: 1, ren: "Breaks prod and trust at once", rar: "كسر النظام والثقة معًا" },
    ],
  },
  {
    id: "ct_05",
    en: "Sales signed a contract promising a feature that doesn't exist, deliverable in 6 weeks. You learn about it today. You…",
    ar: "المبيعات وقّعت عقد بيوعد بخاصية مش موجودة، تسليم خلال 6 أسابيع. عرفت النهارده. أنت…",
    options: [
      { en: "Scope the minimum honest version with the client in the loop, and fix the sales-engineering gate so it can't recur", ar: "أحدد أصغر نسخة صادقة بالتنسيق مع العميل، وأصلح بوابة المبيعات-الهندسة عشان ميتكررش", score: 3, ren: "Rescue + systemic fix", rar: "إنقاذ + إصلاح جذري" },
      { en: "Refuse: engineering never signed off", ar: "أرفض: الهندسة ما وافقتش أصلًا", score: 1, ren: "Right on principle, loses the client", rar: "صح مبدئيًا ويخسر العميل" },
      { en: "Death-march the team to build it all", ar: "أضغط الفريق يبني كل حاجة بأي تمن", score: 1, ren: "Team pays for sales' promise", rar: "الفريق يدفع تمن وعد المبيعات" },
      { en: "Deliver a mockup and call it a beta", ar: "أسلّم شكل خارجي وأسميه beta", score: 0, ren: "Fraud with extra steps", rar: "خداع بخطوات إضافية" },
    ],
  },
  {
    id: "ct_06",
    en: "A 40-minute production outage hit 30% of customers. Public status page or quiet fix?",
    ar: "عطل production لمدة 40 دقيقة أثّر على 30% من العملاء. صفحة حالة علنية ولا إصلاح في صمت؟",
    options: [
      { en: "Public: acknowledge during, update honestly, and publish a blameless postmortem after", ar: "علني: إقرار أثناء العطل، وتحديثات صادقة، و postmortem بدون لوم بعده", score: 3, ren: "Trust is built during outages", rar: "الثقة بتتبني وقت الأعطال" },
      { en: "Quiet fix — most customers didn't notice", ar: "إصلاح صامت — أغلب العملاء ما لاحظوش", score: 1, ren: "The ones who noticed talk", rar: "اللي لاحظوا هيتكلموا" },
      { en: "Notify only customers who complain", ar: "أبلغ اللي اشتكوا بس", score: 1, ren: "Reactive honesty", rar: "صدق رد فعل فقط" },
      { en: "Publish a vague 'minor degradation' note", ar: "أنشر ملاحظة مبهمة \"تباطؤ بسيط\"", score: 0, ren: "Spin reads as lying", rar: "التجميل بيتقري كذب" },
    ],
  },
  {
    id: "ct_07",
    en: "Budget cut of 25% next quarter. Where do you cut first?",
    ar: "خفض ميزانية 25% الربع الجاي. تقص من فين الأول؟",
    options: [
      { en: "Map spend to business outcomes first; cut low-leverage tools/projects, protect the critical path and key people", ar: "أربط الإنفاق بالنتائج الأول؛ أقص الأدوات والمشاريع قليلة الأثر، وأحمي المسار الحرج والناس الأساسيين", score: 3, ren: "Cut by leverage, not politics", rar: "قص حسب الأثر لا السياسة" },
      { en: "Across-the-board 25% on everything", ar: "خصم موحد 25% على كل حاجة", score: 1, ren: "Fair-looking, damages critical work", rar: "شكله عادل ويضر الحرِج" },
      { en: "Freeze all hiring and nothing else", ar: "تجميد التعيينات فقط", score: 1, ren: "May not reach 25%, starves growth", rar: "قد لا يكفي ويخنق النمو" },
      { en: "Cut the newest hires — last in, first out", ar: "الاستغناء عن أحدث الموظفين — الآخر يخرج أولًا", score: 0, ren: "Tenure ≠ value", rar: "الأقدمية مش قيمة" },
    ],
  },
  {
    id: "ct_08",
    en: "Marketing wants customer data for a campaign; the data was collected 'to provide the service'. You…",
    ar: "التسويق عايز بيانات عملاء لحملة؛ والبيانات اتجمعت \"لتقديم الخدمة\". أنت…",
    options: [
      { en: "Check the legal basis first: use only data with valid consent for marketing, or run a consent campaign", ar: "أتحقق من الأساس القانوني أولًا: نستخدم فقط ما عليه موافقة تسويق سارية، أو نعمل حملة موافقات", score: 3, ren: "Purpose limitation is the law", rar: "تحديد الغرض التزام قانوني" },
      { en: "Share it — it's all internal anyway", ar: "أشاركها — كلها داخل الشركة برضه", score: 0, ren: "Purpose misuse", rar: "إساءة استخدام الغرض" },
      { en: "Share anonymized aggregates only, without checking", ar: "أشارك تجميعات مجهولة من غير مراجعة", score: 2, ren: "Safer instinct, still unverified", rar: "أسلم لكن بلا تحقق" },
      { en: "Refuse everything data-related from marketing", ar: "أرفض أي طلب بيانات من التسويق", score: 1, ren: "Blanket 'no' breeds shadow IT", rar: "الرفض الشامل يولّد حلول خفية" },
    ],
  },
  {
    id: "ct_09",
    en: "An enthusiastic team adopted a niche framework for a core service; the community around it is dying. You…",
    ar: "فريق متحمس اعتمد framework نادر لخدمة أساسية؛ ومجتمعه بيموت. أنت…",
    options: [
      { en: "Plan a pragmatic migration path now (strangler pattern), while capping new code on the dying stack", ar: "أخطط لمسار هجرة عملي من دلوقتي (strangler pattern)، مع منع كود جديد على التقنية المحتضرة", score: 3, ren: "Exit before you're trapped", rar: "خروج قبل الحصار" },
      { en: "Rewrite the whole service immediately", ar: "أعيد كتابة الخدمة كلها فورًا", score: 1, ren: "Big-bang risk", rar: "مخاطرة الانفجار الكبير" },
      { en: "Stay — it works and the team likes it", ar: "أكمل — شغال والفريق مبسوط", score: 1, ren: "Ecosystem death is compounding", rar: "موت المنظومة بيتراكم" },
      { en: "Fork the framework and maintain it yourselves", ar: "أعمل fork ونصونه بنفسنا", score: 0, ren: "You just bought a framework", rar: "اشتريت framework تصونه للأبد" },
    ],
  },
  {
    id: "ct_10",
    en: "Your star engineer wants to spend 20% of their time on a moonshot idea with unclear payoff. You…",
    ar: "أشطر مهندس عندك عايز يقضي 20% من وقته على فكرة طموحة عائدها غير واضح. أنت…",
    options: [
      { en: "Allow it with light structure: clear hypotheses, a demo checkpoint, and honest kill criteria", ar: "أوافق بهيكل خفيف: فرضيات واضحة، ونقطة عرض تجريبي، ومعايير إيقاف صادقة", score: 3, ren: "Innovation with guardrails", rar: "ابتكار بضوابط" },
      { en: "Refuse — the roadmap needs everyone", ar: "أرفض — الخطة محتاجة الكل", score: 1, ren: "Stars leave where they can't explore", rar: "النجوم بتسيب اللي بيمنع الاستكشاف" },
      { en: "Allow it fully unstructured — trust the star", ar: "أوافق من غير أي هيكل — ثقة كاملة", score: 1, ren: "Unbounded bets drift", rar: "الرهان المفتوح بيتوه" },
      { en: "Make the whole team do 20% projects", ar: "أعمم الـ 20% على كل الفريق فورًا", score: 0, ren: "Copies the form, not the fit", rar: "نسخ الشكل بلا سياق" },
    ],
  },
  {
    id: "ct_11",
    en: "Legal asks if you can guarantee customer data never leaves your EU region. Your honest technical answer is 'mostly'. You…",
    ar: "القانونية سألت لو تقدر تضمن إن بيانات العملاء عمرها ما تخرج من منطقة الاتحاد الأوروبي. إجابتك التقنية الصادقة \"في الغالب\". أنت…",
    options: [
      { en: "Answer precisely: map the actual flows, name the exceptions (support tooling, backups, subprocessors), and close or disclose them", ar: "أرد بدقة: أرسم تدفقات البيانات الفعلية، وأسمّي الاستثناءات (أدوات الدعم، النسخ الاحتياطي، المعالجين الفرعيين)، ونقفلها أو نفصح عنها", score: 3, ren: "Precision beats reassurance", rar: "الدقة أهم من الطمأنة" },
      { en: "Say yes — it's true for the main database", ar: "أقول أيوة — دي حقيقة قاعدة البيانات الرئيسية", score: 0, ren: "A guarantee you can't honor", rar: "ضمان بلا غطاء" },
      { en: "Say no to be safe", ar: "أقول لأ للأمان", score: 1, ren: "Kills deals unnecessarily", rar: "يقتل صفقات بلا داعٍ" },
      { en: "Ask legal what answer they need", ar: "أسأل القانونية عايزين أنهي إجابة", score: 0, ren: "Compliance theater", rar: "التفاف شكلي" },
    ],
  },
  {
    id: "ct_12",
    en: "Two years in, your monolith still ships fast with few incidents. An architect lobbies hard for microservices 'before it's too late'. You…",
    ar: "بعد سنتين، الـ monolith لسه بيسلّم بسرعة وبأعطال قليلة. مهندس معماري بيضغط بقوة على microservices \"قبل فوات الأوان\". أنت…",
    options: [
      { en: "Hold: split only when a concrete scaling or team-boundary pain appears, and prepare seams in the code meanwhile", ar: "أستنى: التقسيم فقط عند وجع حقيقي في التوسع أو حدود الفرق، مع تجهيز \"خطوط قص\" في الكود من دلوقتي", score: 3, ren: "Boring architecture wins", rar: "المعمار الممل بيكسب" },
      { en: "Start the migration — everyone uses microservices", ar: "أبدأ الهجرة — الكل بيستخدم microservices", score: 0, ren: "Fashion-driven architecture", rar: "معمار بالموضة" },
      { en: "Split one low-risk service as an experiment", ar: "أفصل خدمة واحدة قليلة الخطر كتجربة", score: 2, ren: "Reasonable probe, still cost", rar: "تجربة معقولة بتكلفة" },
      { en: "Shut the architect down publicly", ar: "أسكّت المعماري قدام الناس", score: 1, ren: "Kills future warnings", rar: "يقتل التحذيرات الجاية" },
    ],
  },
];
