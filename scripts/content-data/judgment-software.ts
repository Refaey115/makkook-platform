// Software Engineer — professional judgment (graded 0–3, best→worst in data; the
// runner shuffles) + open-ended items graded by a recruiter.
// Competency map (see content/CONTENT_GUIDE.md): debugging & root cause, code
// quality & review, estimation & delivery, production ownership, security &
// privacy, collaboration & technical communication, learning & pragmatism.
// DRAFT — for review by the hiring team.
import type { GradedItem } from "./judgment-tech";

export interface OpenItem {
  id: string;
  en: string;
  ar: string;
  guideEn: string;
  guideAr: string;
}

export const SOFTWARE_ENGINEER: GradedItem[] = [
  {
    id: "se_01",
    en: "A bug only appears in production, never on your machine. You have read access to logs. First step?",
    ar: "فيه bug بيظهر في الـ production بس، ومش بيحصل عندك خالص. عندك صلاحية تقرا الـ logs. أول خطوة؟",
    options: [
      { en: "Collect the failing requests from the logs, find what differs from your setup, and reproduce it locally", ar: "أجمع الطلبات اللي فشلت من الـ logs، وأشوف إيه المختلف عن بيئتي، وأكرر المشكلة عندي", score: 3, ren: "Evidence first, then reproduce", rar: "أدلة الأول وبعدين تكرار المشكلة" },
      { en: "Add more logging around the suspected area and redeploy", ar: "أزود logging حوالين المكان اللي شاكك فيه وأعمل deploy تاني", score: 2, ren: "Reasonable, but skips the data already available", rar: "معقول لكن بيتجاهل البيانات الموجودة" },
      { en: "Wrap the code in a try/catch so the error stops showing", ar: "أحط الكود في try/catch عشان الخطأ يبطل يظهر", score: 0, ren: "Hides the bug", rar: "بيخبي المشكلة" },
      { en: "Close the ticket as 'cannot reproduce'", ar: "أقفل التذكرة على إنها مش قابلة للتكرار", score: 0, ren: "Abandons a real user problem", rar: "بيسيب مشكلة حقيقية عند المستخدم" },
    ],
  },
  {
    id: "se_02",
    en: "You're reviewing a teammate's pull request. It works, but it duplicates logic that already exists elsewhere. You…",
    ar: "بتراجع pull request لزميلك. الكود شغال، لكنه بيكرر logic موجود في مكان تاني. أنت…",
    options: [
      { en: "Point to the existing code, explain why reusing it matters, and suggest the change kindly", ar: "أوريه الكود الموجود، وأشرح ليه إعادة استخدامه مهمة، وأقترح التعديل بلطف", score: 3, ren: "Specific, constructive review", rar: "مراجعة محددة وبنّاءة" },
      { en: "Approve it and open a follow-up ticket to clean it up later", ar: "أوافق عليه وأفتح تذكرة متابعة نظبطه بعدين", score: 2, ren: "Pragmatic, but debt often stays", rar: "عملي لكن الدين التقني غالبًا بيفضل" },
      { en: "Rewrite it yourself without telling them", ar: "أعيد كتابته بنفسي من غير ما أقوله", score: 1, ren: "Fixes code, damages trust and learning", rar: "بيصلح الكود لكن بيضر الثقة والتعلم" },
      { en: "Leave a one-word comment: 'duplicate'", ar: "أكتب تعليق كلمة واحدة: \"مكرر\"", score: 0, ren: "Unhelpful and curt", rar: "غير مفيد وجاف" },
    ],
  },
  {
    id: "se_03",
    en: "Your manager asks how long a feature will take. You've never worked in that part of the codebase. You say…",
    ar: "مديرك سألك الـ feature هتاخد قد إيه. إنت عمرك ما اشتغلت في الجزء ده من الكود. تقول…",
    options: [
      { en: "\"Give me half a day to look at the code, then I'll give you a range and the main risks\"", ar: "\"اديني نص يوم أبص على الكود، وبعدها أديك مدى تقريبي وأهم المخاطر\"", score: 3, ren: "Time-boxed spike, honest range", rar: "استكشاف بوقت محدد وتقدير صريح" },
      { en: "Give a rough range now, clearly labelled as a guess", ar: "أدي مدى تقريبي دلوقتي وأوضح إنه تخمين", score: 2, ren: "Transparent, less reliable", rar: "شفاف لكن أقل دقة" },
      { en: "Give the shortest number so they're happy", ar: "أقول أقل رقم عشان يكون مبسوط", score: 0, ren: "Sets up a missed deadline", rar: "بيجهز لتأخير مؤكد" },
      { en: "Refuse to estimate anything you haven't built before", ar: "أرفض أقدّر أي حاجة ما عملتهاش قبل كده", score: 0, ren: "Unhelpful to planning", rar: "مش بيساعد في التخطيط" },
    ],
  },
  {
    id: "se_04",
    en: "Friday 5 pm. A small change is ready, but the release checklist says no deploys before the weekend. The client wants it now. You…",
    ar: "الجمعة الساعة ٥. فيه تعديل صغير جاهز، لكن قواعد الإصدار بتقول مفيش deploy قبل الويك إند. العميل عايزه دلوقتي. أنت…",
    options: [
      { en: "Follow the rule, tell the client it ships first thing Monday, and get approval if it's truly urgent", ar: "ألتزم بالقاعدة، وأبلغ العميل إنه هينزل أول حاجة يوم الاتنين، ولو الموضوع عاجل فعلًا آخد موافقة", score: 3, ren: "Respects process, escalates properly", rar: "احترام للإجراءات وتصعيد صحيح" },
      { en: "Deploy it, but stay online all weekend just in case", ar: "أعمل deploy وأفضل online طول الويك إند احتياطي", score: 1, ren: "Bypasses agreed safeguards", rar: "بيتخطى ضوابط متفق عليها" },
      { en: "Deploy quietly — it's a small change", ar: "أعمل deploy في هدوء — التعديل صغير", score: 0, ren: "Hidden risk-taking", rar: "مخاطرة في الخفاء" },
      { en: "Ignore the client's message until Monday", ar: "أتجاهل رسالة العميل لحد الاتنين", score: 0, ren: "Poor communication", rar: "تواصل سيئ" },
    ],
  },
  {
    id: "se_05",
    en: "You find API keys committed to the company's Git repository three months ago. You…",
    ar: "لقيت API keys متسجلة في Git repository بتاع الشركة من ٣ شهور. أنت…",
    options: [
      { en: "Report it, get the keys rotated immediately, then remove them from history and add a secret scanner", ar: "أبلغ فورًا، وأتأكد إن المفاتيح اتغيرت، وبعدين أشيلها من الـ history وأضيف أداة تكشف الأسرار", score: 3, ren: "Rotation first — removal alone isn't enough", rar: "تغيير المفاتيح أولًا — الحذف لوحده مش كفاية" },
      { en: "Delete the file in a new commit and move on", ar: "أمسح الملف في commit جديد وأكمل", score: 1, ren: "Keys are still in history and still valid", rar: "المفاتيح لسه في الـ history وصالحة" },
      { en: "Mention it in the next weekly meeting", ar: "أذكرها في الاجتماع الأسبوعي الجاي", score: 1, ren: "Too slow for a live secret", rar: "بطيء جدًا لسر مكشوف" },
      { en: "Leave it — nobody has noticed in three months", ar: "أسيبها — محدش لاحظ من ٣ شهور", score: 0, ren: "Ignores an active security risk", rar: "تجاهل لخطر أمني قائم" },
    ],
  },
  {
    id: "se_06",
    en: "You broke production with your deploy. Customers are affected. What do you do first?",
    ar: "الـ deploy بتاعك وقّع الـ production والعملاء متأثرين. أول حاجة تعملها؟",
    options: [
      { en: "Roll back to restore service, tell the team what happened, then investigate", ar: "أعمل rollback عشان الخدمة ترجع، وأبلغ الفريق باللي حصل، وبعدين أحقق في السبب", score: 3, ren: "Restore, communicate, then learn", rar: "استعادة الخدمة ثم التواصل ثم التعلم" },
      { en: "Try to fix it forward quickly without telling anyone", ar: "أحاول أصلحه بسرعة لقدام من غير ما أقول لحد", score: 1, ren: "Slower recovery, no visibility", rar: "تعافي أبطأ ومن غير شفافية" },
      { en: "Wait to see if it resolves itself", ar: "أستنى أشوف لو هتتحل لوحدها", score: 0, ren: "Customers keep suffering", rar: "العملاء بيتضرروا أكتر" },
      { en: "Find out whose code review missed it", ar: "أدور مين اللي فوّت المشكلة في الـ code review", score: 0, ren: "Blame before recovery", rar: "لوم قبل الإصلاح" },
    ],
  },
  {
    id: "se_07",
    en: "A product manager asks for a 'quick' feature that would require bypassing the permission checks. You…",
    ar: "مدير المنتج طالب feature \"سريعة\" محتاجة نتخطى صلاحيات الوصول. أنت…",
    options: [
      { en: "Explain the security risk in plain words and propose a way to deliver it with the checks in place", ar: "أشرح الخطر الأمني بكلام بسيط وأقترح طريقة نسلمها والصلاحيات شغالة", score: 3, ren: "Protects users, still solves the need", rar: "بيحمي المستخدمين وبيحل الاحتياج" },
      { en: "Build it with a TODO to add checks later", ar: "أبنيها وأكتب TODO نضيف الصلاحيات بعدين", score: 1, ren: "Security debt rarely gets paid", rar: "الدين الأمني نادرًا ما بيتسدد" },
      { en: "Just say no without explanation", ar: "أقول لأ وخلاص من غير شرح", score: 1, ren: "Right outcome, poor collaboration", rar: "نتيجة صح وتعاون ضعيف" },
      { en: "Build exactly what was asked — it's their call", ar: "أبني اللي اتطلب بالظبط — ده قرارهم", score: 0, ren: "Ignores professional responsibility", rar: "تجاهل للمسؤولية المهنية" },
    ],
  },
  {
    id: "se_08",
    en: "The page is slow. Someone suggests rewriting the whole module in a faster language. You…",
    ar: "الصفحة بطيئة. حد اقترح نعيد كتابة الـ module كله بلغة أسرع. أنت…",
    options: [
      { en: "Measure first: profile the page, find the slowest part, and fix that", ar: "أقيس الأول: أعمل profiling للصفحة وألاقي أبطأ جزء وأصلحه", score: 3, ren: "Data-driven optimisation", rar: "تحسين مبني على قياس" },
      { en: "Add caching everywhere", ar: "أضيف caching في كل حتة", score: 1, ren: "May help, but guesses and adds complexity", rar: "ممكن يفيد لكنه تخمين وبيزود التعقيد" },
      { en: "Agree to the rewrite — new code will be faster", ar: "أوافق على إعادة الكتابة — الكود الجديد هيبقى أسرع", score: 0, ren: "Costly guess", rar: "تخمين مكلف" },
      { en: "Tell users to use a faster internet connection", ar: "أقول للمستخدمين يستخدموا إنترنت أسرع", score: 0, ren: "Not engineering ownership", rar: "مش مسؤولية هندسية" },
    ],
  },
  {
    id: "se_09",
    en: "You're halfway through a task and realise the requirement doesn't make sense for real users. You…",
    ar: "إنت في نص المهمة واكتشفت إن المطلوب مش منطقي للمستخدمين الحقيقيين. أنت…",
    options: [
      { en: "Pause, show the product owner a concrete example of the problem, and agree on the change", ar: "أوقف، وأوري صاحب المنتج مثال واضح على المشكلة، ونتفق على التعديل", score: 3, ren: "Raises it early with evidence", rar: "بيطرح الموضوع بدري وبدليل" },
      { en: "Finish as specified and mention your concern in the demo", ar: "أكمل زي المكتوب وأذكر ملاحظتي في الديمو", score: 1, ren: "Wastes work already known to be wrong", rar: "شغل ضايع وإنت عارف إنه غلط" },
      { en: "Quietly build what you think is right instead", ar: "أبني اللي شايفه صح من غير ما أقول", score: 1, ren: "Right instinct, breaks trust", rar: "إحساس صح لكنه بيكسر الثقة" },
      { en: "Stop working on it until someone notices", ar: "أوقف شغل لحد ما حد ياخد باله", score: 0, ren: "Passive", rar: "سلبية" },
    ],
  },
  {
    id: "se_10",
    en: "Your team has no automated tests and keeps shipping regressions. You…",
    ar: "فريقك مفيهوش automated tests ودايمًا بيطلع مشاكل اتصلحت قبل كده. أنت…",
    options: [
      { en: "Start with tests for the most-broken critical paths and add a rule: every bug fix comes with a test", ar: "أبدأ بـ tests لأكتر المسارات المهمة اللي بتقع، وأقترح قاعدة: كل إصلاح bug معاه test", score: 3, ren: "Incremental, high-value habit", rar: "عادة تدريجية وعالية القيمة" },
      { en: "Propose stopping all features for a month to write tests for everything", ar: "أقترح نوقف كل الـ features شهر ونكتب tests لكل حاجة", score: 1, ren: "Rarely approved, poor prioritisation", rar: "نادرًا ما يتوافق عليه وأولويات ضعيفة" },
      { en: "Test more carefully by hand before each release", ar: "أختبر يدويًا بعناية أكتر قبل كل إصدار", score: 1, ren: "Doesn't scale", rar: "مش بيكبر مع الشغل" },
      { en: "Accept it — bugs are normal", ar: "أتقبل الوضع — الـ bugs حاجة عادية", score: 0, ren: "No ownership of quality", rar: "مفيش مسؤولية عن الجودة" },
    ],
  },
  {
    id: "se_11",
    en: "You're stuck on a problem for two hours. A senior colleague is busy but available. You…",
    ar: "إنت واقف في مشكلة بقالك ساعتين. فيه زميل senior مشغول لكنه متاح. أنت…",
    options: [
      { en: "Write down what you tried and the exact error, then ask for 10 minutes", ar: "أكتب اللي جربته والخطأ بالظبط، وبعدين أطلب منه ١٠ دقايق", score: 3, ren: "Respects their time, unblocks fast", rar: "بيحترم وقته وبيحل الوقفة بسرعة" },
      { en: "Keep trying alone for the rest of the day", ar: "أفضل أحاول لوحدي باقي اليوم", score: 1, ren: "Pride over progress", rar: "الكبرياء قبل الإنجاز" },
      { en: "Message them \"it doesn't work, help\"", ar: "أبعتله \"مش شغال، ساعدني\"", score: 1, ren: "Asks, but without context", rar: "بيسأل لكن من غير سياق" },
      { en: "Switch to another task and forget about it", ar: "أروح لمهمة تانية وأنسى الموضوع", score: 0, ren: "Leaves the work blocked", rar: "بيسيب الشغل واقف" },
    ],
  },
  {
    id: "se_12",
    en: "A new library would save your team a week, but it's maintained by one person and hasn't been updated in two years. You…",
    ar: "فيه library جديدة هتوفر على الفريق أسبوع، لكن بيدعمها شخص واحد وما اتحدثتش من سنتين. أنت…",
    options: [
      { en: "Weigh the risk: check licence and open issues, isolate it behind your own interface, and share the trade-off with the team", ar: "أوزن المخاطرة: أراجع الترخيص والمشاكل المفتوحة، وأعزلها ورا interface خاصة بينا، وأعرض الموازنة على الفريق", score: 3, ren: "Pragmatic and reversible", rar: "عملي وقابل للتراجع" },
      { en: "Avoid it and build everything yourself", ar: "أتجنبها وأبني كل حاجة بنفسي", score: 1, ren: "Safe but expensive", rar: "آمن لكن مكلف" },
      { en: "Use it directly everywhere — it saves a week", ar: "أستخدمها مباشرة في كل حتة — بتوفر أسبوع", score: 1, ren: "Hard to replace later", rar: "صعب تغييرها بعدين" },
      { en: "Copy its code into the project without the licence", ar: "أنسخ الكود بتاعها في المشروع من غير الترخيص", score: 0, ren: "Legal and maintenance risk", rar: "مخاطرة قانونية وصيانة" },
    ],
  },
];

export const SOFTWARE_ENGINEER_OPEN: OpenItem[] = [
  {
    id: "se_op_01",
    en: "Describe a difficult bug you fixed. How did you find the root cause, and what did you change so it wouldn't happen again?",
    ar: "احكي عن bug صعب صلحته. إزاي وصلت للسبب الحقيقي، وإيه اللي غيرته عشان ما يتكررش؟",
    guideEn: "Strong (3): clear steps from symptom to root cause using evidence (logs, reproduction, bisecting), a real fix, and a prevention step (test, monitoring, process). Weak (0–1): vague story, guesswork, or only a workaround.",
    guideAr: "قوي (٣): خطوات واضحة من العَرَض للسبب الحقيقي بأدلة (logs، تكرار المشكلة)، وإصلاح حقيقي، وخطوة تمنع التكرار (test، مراقبة). ضعيف (٠–١): قصة مبهمة أو تخمين أو حل مؤقت بس.",
  },
  {
    id: "se_op_02",
    en: "You have to explain to a non-technical manager why a release must be delayed by a week. Write the message you would send.",
    ar: "محتاج تشرح لمدير مش تقني ليه الإصدار لازم يتأجل أسبوع. اكتب الرسالة اللي هتبعتها.",
    guideEn: "Strong (3): plain language, the business impact of shipping now vs. later, what is being done, a new date and what could change it. Weak (0–1): jargon, blame, or no clear new plan.",
    guideAr: "قوي (٣): لغة بسيطة، أثر الإطلاق دلوقتي مقابل بعدين على البيزنس، اللي بيتعمل، وميعاد جديد وإيه اللي ممكن يغيره. ضعيف (٠–١): مصطلحات تقنية أو لوم أو مفيش خطة واضحة.",
  },
];
