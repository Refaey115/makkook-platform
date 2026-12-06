// Commercial roles — professional judgment (graded 0–3, best→worst in data; the
// runner shuffles) + open-ended items graded by a recruiter.
//  - Pre-Sales Engineer: discovery, solution fit & technical honesty, demos,
//    POC scoping & success criteria, objection handling, security reviews,
//    working with sales and product.
//  - Sales: prospecting & qualification, pipeline & forecast integrity,
//    negotiation & discounting, objection handling, account management, ethics,
//    resilience.
//  - Marketing: positioning & segmentation, data & attribution, experimentation,
//    budget & ROI, brand & compliance, sales alignment, customer insight.
// See content/CONTENT_GUIDE.md. DRAFT — for review by the hiring team.
import type { GradedItem } from "./judgment-tech";
import type { OpenItem } from "./judgment-software";

export const PRESALES_ENGINEER: GradedItem[] = [
  {
    id: "ps_01",
    en: "The salesperson wants you to start the demo in the first meeting with a new prospect. You know almost nothing about their problem. You…",
    ar: "مسؤول المبيعات عايزك تبدأ الديمو من أول اجتماع مع عميل جديد، وإنت تقريبًا مش عارف حاجة عن مشكلته. أنت…",
    options: [
      { en: "Open with a few discovery questions about their process and pain, then show only the parts that matter to them", ar: "أبدأ بكام سؤال عن طريقة شغلهم ومشكلتهم، وبعدين أعرض بس الأجزاء اللي تهمهم", score: 3, ren: "Discovery drives the demo", rar: "الاكتشاف هو اللي بيوجّه الديمو" },
      { en: "Run the standard full demo so they see everything", ar: "أعرض الديمو الكامل المعتاد عشان يشوفوا كل حاجة", score: 1, ren: "Generic; misses their real need", rar: "عام وبيفوّت احتياجهم الحقيقي" },
      { en: "Refuse to demo until a separate discovery call is booked", ar: "أرفض أعمل ديمو لحد ما نحجز مكالمة اكتشاف منفصلة", score: 1, ren: "Right idea, too rigid", rar: "فكرة صح لكن متشددة" },
      { en: "Show the most impressive features, even if unrelated", ar: "أعرض أكتر الخصائص المبهرة حتى لو مالهاش علاقة", score: 0, ren: "Flash over fit", rar: "إبهار بدل ملاءمة" },
    ],
  },
  {
    id: "ps_02",
    en: "During a demo the client asks if the product integrates with their old ERP system. You're not sure. You say…",
    ar: "في نص الديمو العميل سأل لو المنتج بيتكامل مع نظام الـ ERP القديم بتاعهم. إنت مش متأكد. تقول…",
    options: [
      { en: "\"I don't want to guess — I'll confirm with our engineers and come back by Thursday with a clear answer\"", ar: "\"مش عايز أخمّن — هتأكد مع المهندسين وأرجعلك قبل الخميس بإجابة واضحة\"", score: 3, ren: "Honest, specific follow-up", rar: "صراحة ومتابعة محددة" },
      { en: "\"Most likely yes, we integrate with most systems\"", ar: "\"غالبًا أيوه، إحنا بنتكامل مع أغلب الأنظمة\"", score: 1, ren: "Sounds confident, may be false", rar: "باين واثق لكن ممكن يطلع غلط" },
      { en: "\"Yes, definitely\"", ar: "\"أيوه طبعًا\"", score: 0, ren: "Overpromising creates a failed deal later", rar: "وعد زيادة بيجيب فشل بعدين" },
      { en: "Change the subject to another feature", ar: "أغير الموضوع لخاصية تانية", score: 0, ren: "Evasive; damages trust", rar: "تهرّب بيضر الثقة" },
    ],
  },
  {
    id: "ps_03",
    en: "A prospect asks for a free 3-month proof of concept with no defined goals. You…",
    ar: "عميل محتمل طالب proof of concept مجاني لمدة ٣ شهور من غير أهداف محددة. أنت…",
    options: [
      { en: "Agree on 2–3 measurable success criteria, a short timeline and a decision date before starting", ar: "نتفق على ٢–٣ معايير نجاح قابلة للقياس، ومدة قصيرة، وميعاد للقرار قبل ما نبدأ", score: 3, ren: "A scoped POC leads to a decision", rar: "الـ POC المحدد بيوصل لقرار" },
      { en: "Agree to 3 months to keep them happy", ar: "أوافق على ٣ شهور عشان يفضلوا مبسوطين", score: 1, ren: "Open-ended POCs rarely close", rar: "الـ POC المفتوح نادرًا ما بيقفل صفقة" },
      { en: "Offer one month instead, still with no goals", ar: "أعرض شهر بدل ٣، برضه من غير أهداف", score: 1, ren: "Shorter but still undefined", rar: "أقصر لكن برضه مش محدد" },
      { en: "Refuse any POC", ar: "أرفض أي POC", score: 0, ren: "Loses a qualified evaluation", rar: "بيضيع فرصة تقييم جادة" },
    ],
  },
  {
    id: "ps_04",
    en: "Through discovery you realise your product is a poor fit for this client's main need. The quarter is ending. You…",
    ar: "من الاكتشاف عرفت إن منتجكم مش مناسب للاحتياج الأساسي للعميل ده. والربع السنوي قرب يخلص. أنت…",
    options: [
      { en: "Tell the salesperson honestly, explain where it does and doesn't fit, and agree together how to handle the client", ar: "أقول لمسؤول المبيعات بصراحة، وأوضح فين مناسب وفين لأ، ونتفق سوا إزاي نتعامل مع العميل", score: 3, ren: "Protects reputation and future deals", rar: "بيحمي السمعة والصفقات الجاية" },
      { en: "Focus the demo only on the parts that fit and avoid the gap", ar: "أركز في الديمو على الأجزاء المناسبة بس وأتجنب الفجوة", score: 1, ren: "The gap will surface after purchase", rar: "الفجوة هتظهر بعد الشرا" },
      { en: "Promise a custom build to close the gap", ar: "أوعد بتطوير خاص يسد الفجوة", score: 0, ren: "Commitment without engineering agreement", rar: "التزام من غير موافقة الهندسة" },
      { en: "Say nothing — closing is the salesperson's job", ar: "ما أقولش حاجة — قفل الصفقة شغل المبيعات", score: 0, ren: "Abandons technical responsibility", rar: "تخلّي عن المسؤولية التقنية" },
    ],
  },
  {
    id: "ps_05",
    en: "The demo environment crashes in front of the client's leadership. You…",
    ar: "بيئة الديمو وقعت قدام إدارة العميل. أنت…",
    options: [
      { en: "Stay calm, switch to your backup (recording or slides), and offer a follow-up live session", ar: "أفضل هادي، وأنتقل للخطة البديلة (تسجيل أو slides)، وأعرض جلسة مباشرة تانية", score: 3, ren: "Prepared and composed", rar: "جاهزية وهدوء" },
      { en: "Spend ten minutes trying to fix it live", ar: "أقضي ١٠ دقايق أحاول أصلحه على الهوا", score: 1, ren: "Wastes executive time", rar: "بيضيع وقت الإدارة" },
      { en: "Blame the client's network", ar: "ألوم الشبكة بتاعة العميل", score: 0, ren: "Unprofessional deflection", rar: "تهرّب غير احترافي" },
      { en: "End the meeting immediately", ar: "أنهي الاجتماع فورًا", score: 0, ren: "Loses the moment", rar: "بيضيع الفرصة" },
    ],
  },
  {
    id: "ps_06",
    en: "The client's IT team sends a 200-question security questionnaire with a one-week deadline. You…",
    ar: "فريق الـ IT عند العميل بعت استبيان أمني فيه ٢٠٠ سؤال ومطلوب خلال أسبوع. أنت…",
    options: [
      { en: "Reuse approved answers where they exist, route the rest to the security owner, and flag anything you can't answer truthfully", ar: "أستخدم الإجابات المعتمدة اللي موجودة، وأبعت الباقي لمسؤول الأمن، وأوضح أي حاجة مش هقدر أجاوب عليها بصدق", score: 3, ren: "Organised, accurate, escalates gaps", rar: "منظم ودقيق وبيصعّد الفجوات" },
      { en: "Answer all questions yourself as best you can", ar: "أجاوب كل الأسئلة بنفسي على قد ما أقدر", score: 1, ren: "Risk of inaccurate security claims", rar: "خطر ادعاءات أمنية غير دقيقة" },
      { en: "Answer 'Yes' to everything to keep the deal moving", ar: "أجاوب \"أيوه\" على كل حاجة عشان الصفقة تمشي", score: 0, ren: "False statements; legal exposure", rar: "تصريحات كاذبة ومخاطرة قانونية" },
      { en: "Ask the client to skip it", ar: "أطلب من العميل يتجاوزه", score: 0, ren: "Ignores a legitimate requirement", rar: "تجاهل لمتطلب مشروع" },
    ],
  },
  {
    id: "ps_07",
    en: "A client's technical lead keeps challenging your architecture in front of their team. You…",
    ar: "القائد التقني عند العميل بيعترض على الـ architecture بتاعتك قدام فريقه طول الوقت. أنت…",
    options: [
      { en: "Acknowledge valid points, ask what worries them most, and offer a technical deep-dive with them", ar: "أعترف بالنقاط الصح، وأسأله إيه أكتر حاجة قلقاه، وأعرض جلسة تقنية متعمقة معاه", score: 3, ren: "Turns a critic into a stakeholder", rar: "بيحوّل المعترض لشريك" },
      { en: "Defend every point until you win the argument", ar: "أدافع عن كل نقطة لحد ما أكسب النقاش", score: 1, ren: "Wins the point, loses the deal", rar: "بيكسب النقطة ويخسر الصفقة" },
      { en: "Ignore him and talk to the business owner only", ar: "أتجاهله وأتكلم مع صاحب القرار التجاري بس", score: 0, ren: "He can block the deal", rar: "ممكن يوقف الصفقة" },
      { en: "Agree with everything he says", ar: "أوافق على كل اللي بيقوله", score: 0, ren: "Loses credibility", rar: "بيخسر المصداقية" },
    ],
  },
  {
    id: "ps_08",
    en: "Several prospects ask for the same missing feature. You…",
    ar: "أكتر من عميل محتمل طالبين نفس الخاصية الناقصة. أنت…",
    options: [
      { en: "Collect the cases with deal size and use case, and present them to the product team", ar: "أجمع الحالات بحجم الصفقات وطريقة الاستخدام، وأعرضها على فريق المنتج", score: 3, ren: "Evidence-based product feedback", rar: "ملاحظات للمنتج مبنية على أدلة" },
      { en: "Tell each prospect it's on the roadmap", ar: "أقول لكل عميل إنها في الخطة", score: 0, ren: "Unfounded promise", rar: "وعد من غير أساس" },
      { en: "Mention it casually to an engineer", ar: "أذكرها لمهندس بشكل عابر", score: 1, ren: "Gets lost", rar: "بتضيع" },
      { en: "Build a workaround script for each client yourself", ar: "أعمل script بديل لكل عميل بنفسي", score: 1, ren: "Unsupported one-offs", rar: "حلول فردية من غير دعم" },
    ],
  },
  {
    id: "ps_09",
    en: "The client asks for an exact implementation timeline in the first call. You…",
    ar: "العميل طالب جدول زمني دقيق للتنفيذ من أول مكالمة. أنت…",
    options: [
      { en: "Give a typical range from similar projects and list what you need to know to make it precise", ar: "أدي مدى معتاد من مشاريع شبهها، وأوضح المعلومات اللي محتاجها عشان أحدده بدقة", score: 3, ren: "Useful and honest", rar: "مفيد وصريح" },
      { en: "Give the fastest timeline you've ever seen", ar: "أدي أسرع مدة شفتها قبل كده", score: 0, ren: "Sets false expectations", rar: "بيبني توقعات غلط" },
      { en: "Refuse to give any timeline", ar: "أرفض أدي أي مدة", score: 1, ren: "Unhelpful", rar: "غير مفيد" },
      { en: "Say the delivery team will answer later", ar: "أقول إن فريق التنفيذ هيرد بعدين", score: 1, ren: "Delays a reasonable request", rar: "بيأخر طلب منطقي" },
    ],
  },
  {
    id: "ps_10",
    en: "After a strong POC, the client goes silent for three weeks. You…",
    ar: "بعد POC ناجح، العميل اختفى ٣ أسابيع. أنت…",
    options: [
      { en: "Send a short summary of the results against their success criteria and ask what's needed for a decision", ar: "أبعت ملخص قصير للنتايج مقابل معايير النجاح بتاعتهم، وأسأل إيه المطلوب عشان ياخدوا القرار", score: 3, ren: "Value-focused follow-up", rar: "متابعة مركزة على القيمة" },
      { en: "Call every day until they answer", ar: "أكلمهم كل يوم لحد ما يردوا", score: 0, ren: "Pushy", rar: "إلحاح زيادة" },
      { en: "Offer a discount to restart the conversation", ar: "أعرض خصم عشان أرجّع الكلام", score: 1, ren: "Gives value away without knowing the blocker", rar: "تنازل من غير ما نعرف العائق" },
      { en: "Wait for them to reach out", ar: "أستنى لما هم يكلموني", score: 1, ren: "Passive", rar: "سلبية" },
    ],
  },
  {
    id: "ps_11",
    en: "The salesperson promised the client a feature that doesn't exist. You find out in a meeting. You…",
    ar: "مسؤول المبيعات وعد العميل بخاصية مش موجودة، وإنت عرفت ده في الاجتماع. أنت…",
    options: [
      { en: "Don't contradict him in the room; talk to him right after and agree how to correct it with the client quickly", ar: "ما أعارضوش قدام العميل، وأكلمه بعد الاجتماع على طول ونتفق نصحح الموضوع مع العميل بسرعة", score: 3, ren: "Correct the record without public conflict", rar: "تصحيح من غير صدام علني" },
      { en: "Correct him in front of the client", ar: "أصححه قدام العميل", score: 1, ren: "Honest but damages the team", rar: "صريح لكن بيضر الفريق" },
      { en: "Stay silent and let delivery deal with it", ar: "أسكت وأسيب فريق التنفيذ يتصرف", score: 0, ren: "Knowingly lets the client be misled", rar: "سايب العميل مخدوع وإنت عارف" },
      { en: "Promise engineering will build it", ar: "أوعد إن الهندسة هتبنيها", score: 0, ren: "Doubles the false promise", rar: "بيضاعف الوعد الغلط" },
    ],
  },
  {
    id: "ps_12",
    en: "You're preparing a proposal for a large tender. The best approach is technically complex. You…",
    ar: "بتجهز عرض لمناقصة كبيرة، وأفضل حل معقد تقنيًا. أنت…",
    options: [
      { en: "Lead with the client's outcomes, explain the solution simply, and keep the technical detail in an appendix", ar: "أبدأ بالنتايج اللي العميل عايزها، وأشرح الحل ببساطة، وأحط التفاصيل التقنية في ملحق", score: 3, ren: "Clear for decision-makers and experts", rar: "واضح لصاحب القرار وللخبير" },
      { en: "Put every technical detail up front to show expertise", ar: "أحط كل التفاصيل التقنية في الأول عشان أبين الخبرة", score: 1, ren: "Loses business readers", rar: "بيخسر القارئ غير التقني" },
      { en: "Copy last year's proposal and change the name", ar: "أنسخ عرض السنة اللي فاتت وأغير الاسم", score: 0, ren: "Not tailored", rar: "مش مخصص للعميل" },
      { en: "Leave out the complex parts to keep it short", ar: "أشيل الأجزاء المعقدة عشان يبقى قصير", score: 1, ren: "Hides important scope", rar: "بيخبي نطاق مهم" },
    ],
  },
];

export const PRESALES_ENGINEER_OPEN: OpenItem[] = [
  {
    id: "ps_op_01",
    en: "You have 15 minutes with a factory manager who says \"we already use Excel for planning, why change?\". Write the 3–5 discovery questions you would ask and why.",
    ar: "معاك ١٥ دقيقة مع مدير مصنع بيقول \"إحنا بنخطط بالـ Excel أصلًا، نغير ليه؟\". اكتب ٣–٥ أسئلة اكتشاف هتسألها وليه.",
    guideEn: "Strong (3): open questions that uncover the cost of the current way (time, errors, missed orders), who is affected, and what success looks like; no pitching. Weak (0–1): yes/no questions or jumping straight to features.",
    guideAr: "قوي (٣): أسئلة مفتوحة بتكشف تكلفة الطريقة الحالية (وقت، أخطاء، طلبات متأخرة)، ومين المتأثر، وشكل النجاح؛ من غير بيع. ضعيف (٠–١): أسئلة إجابتها أيوه/لأ أو قفز مباشر للخصائص.",
  },
  {
    id: "ps_op_02",
    en: "A client says your solution is too expensive compared with a cheaper competitor. Write how you would respond.",
    ar: "عميل بيقول إن الحل بتاعكم غالي مقارنة بمنافس أرخص. اكتب هترد إزاي.",
    guideEn: "Strong (3): asks what they are comparing, ties price to measurable value and total cost, is honest about differences, avoids attacking the competitor or discounting immediately. Weak (0–1): instant discount or dismissing the concern.",
    guideAr: "قوي (٣): بيسأل بيقارن بإيه، ويربط السعر بقيمة قابلة للقياس والتكلفة الكلية، وصريح في الفروق، ومن غير ما يهاجم المنافس أو يدي خصم فورًا. ضعيف (٠–١): خصم فوري أو تجاهل للقلق.",
  },
];

export const SALES: GradedItem[] = [
  {
    id: "sl_01",
    en: "A new lead says they're interested but can't tell you budget, timeline or who decides. You…",
    ar: "عميل محتمل جديد بيقول إنه مهتم، لكن مش قادر يقولك الميزانية ولا المدة ولا مين صاحب القرار. أنت…",
    options: [
      { en: "Ask a few qualifying questions about their problem and process, and agree a small next step that involves the decision-maker", ar: "أسأل كام سؤال عن مشكلتهم وطريقة القرار، ونتفق على خطوة صغيرة جاية يحضرها صاحب القرار", score: 3, ren: "Qualifies without pressure", rar: "تأهيل من غير ضغط" },
      { en: "Send the full price list and wait", ar: "أبعت قايمة الأسعار كاملة وأستنى", score: 1, ren: "No qualification", rar: "مفيش تأهيل" },
      { en: "Mark it as a hot deal in the CRM", ar: "أسجلها في الـ CRM كصفقة قوية", score: 0, ren: "Inflates the pipeline", rar: "بيضخم الـ pipeline" },
      { en: "Drop the lead — no budget, no talk", ar: "أسيب العميل — مفيش ميزانية يبقى مفيش كلام", score: 1, ren: "Too quick to disqualify", rar: "استبعاد متسرع" },
    ],
  },
  {
    id: "sl_02",
    en: "It's the end of the quarter and you're short of target. A deal that will realistically close next quarter is in your forecast. You…",
    ar: "آخر الربع وإنت تحت التارجت. فيه صفقة واقعيًا هتتقفل الربع الجاي، وهي في الـ forecast بتاعك. أنت…",
    options: [
      { en: "Move it to next quarter in the forecast and tell your manager the real picture", ar: "أنقلها للربع الجاي في الـ forecast وأقول لمديري الصورة الحقيقية", score: 3, ren: "Forecast integrity", rar: "مصداقية التوقعات" },
      { en: "Leave it in and hope for a miracle", ar: "أسيبها وأتمنى معجزة", score: 0, ren: "Misleads planning", rar: "بيضلل التخطيط" },
      { en: "Push the client to sign this week with a big discount", ar: "أضغط على العميل يمضي الأسبوع ده بخصم كبير", score: 1, ren: "Buys a number, costs margin", rar: "بيشتري رقم على حساب الربح" },
      { en: "Ask finance to book it early", ar: "أطلب من الحسابات تسجلها بدري", score: 0, ren: "Improper revenue recognition", rar: "تسجيل إيراد غير سليم" },
    ],
  },
  {
    id: "sl_03",
    en: "A client asks for a 30% discount to sign today. You're allowed up to 10%. You…",
    ar: "العميل طالب خصم ٣٠٪ عشان يمضي النهارده، وإنت مسموحلك لحد ١٠٪. أنت…",
    options: [
      { en: "Ask what's driving the request, offer value in exchange (longer term, upfront payment) within your limit, and escalate only with a clear case", ar: "أسأل إيه سبب الطلب، وأعرض قيمة مقابل الخصم (عقد أطول، دفع مقدم) في حدود صلاحيتي، وأصعّد بس لو فيه مبرر واضح", score: 3, ren: "Trades, doesn't give away", rar: "مقايضة مش تنازل" },
      { en: "Give 10% straight away", ar: "أدي ١٠٪ على طول", score: 1, ren: "Concedes without exploring", rar: "تنازل من غير استكشاف" },
      { en: "Agree to 30% and sort out approval later", ar: "أوافق على ٣٠٪ وأتصرف في الموافقة بعدين", score: 0, ren: "Exceeds authority", rar: "تجاوز للصلاحية" },
      { en: "Refuse any discount and end the call", ar: "أرفض أي خصم وأقفل المكالمة", score: 1, ren: "Rigid", rar: "تشدد" },
    ],
  },
  {
    id: "sl_04",
    en: "A prospect says: \"Your competitor told us your product breaks all the time.\" You…",
    ar: "عميل محتمل بيقولك: \"المنافس قالنا إن منتجكم بيعطل على طول\". أنت…",
    options: [
      { en: "Stay calm, share real reliability data or references, and offer to connect them with a current client", ar: "أفضل هادي، وأعرض بيانات حقيقية عن الاعتمادية أو مراجع، وأعرض أوصله بعميل حالي", score: 3, ren: "Evidence beats argument", rar: "الدليل أقوى من الجدال" },
      { en: "Say the competitor is lying and list their problems", ar: "أقول إن المنافس كداب وأعدد مشاكله", score: 0, ren: "Unprofessional, backfires", rar: "غير احترافي وبيرتد عليك" },
      { en: "Ignore it and continue the pitch", ar: "أتجاهل الكلام وأكمل العرض", score: 1, ren: "Leaves doubt unanswered", rar: "بيسيب الشك من غير رد" },
      { en: "Promise it will never break", ar: "أوعد إنه عمره ما هيعطل", score: 0, ren: "Unrealistic promise", rar: "وعد غير واقعي" },
    ],
  },
  {
    id: "sl_05",
    en: "Your best client complains loudly about a late delivery that was caused by your operations team. You…",
    ar: "أكبر عميل عندك بيشتكي جامد من تأخير في التسليم، والسبب فريق العمليات عندكم. أنت…",
    options: [
      { en: "Apologise, take ownership, find out the real new date from operations, and keep the client updated until it's delivered", ar: "أعتذر وأتحمل المسؤولية، وأعرف الميعاد الجديد الحقيقي من العمليات، وأفضل أبلغ العميل لحد ما يستلم", score: 3, ren: "Owns the relationship", rar: "بيتحمل مسؤولية العلاقة" },
      { en: "Blame the operations team to the client", ar: "ألوم فريق العمليات قدام العميل", score: 0, ren: "Damages company credibility", rar: "بيضر مصداقية الشركة" },
      { en: "Offer a discount before understanding the issue", ar: "أعرض خصم قبل ما أفهم المشكلة", score: 1, ren: "Premature concession", rar: "تنازل سابق لأوانه" },
      { en: "Forward the complaint to operations and step back", ar: "أحول الشكوى للعمليات وأبعد", score: 1, ren: "Abandons the client", rar: "بيسيب العميل لوحده" },
    ],
  },
  {
    id: "sl_06",
    en: "A client offers you a personal gift to win the contract. You…",
    ar: "عميل عرض عليك هدية شخصية عشان ياخد العقد. أنت…",
    options: [
      { en: "Politely decline and report it according to company policy", ar: "أرفض بأدب وأبلغ حسب سياسة الشركة", score: 3, ren: "Integrity and transparency", rar: "نزاهة وشفافية" },
      { en: "Accept but don't let it affect the deal", ar: "أقبلها بس ما أخليهاش تأثر على الصفقة", score: 0, ren: "Conflict of interest", rar: "تضارب مصالح" },
      { en: "Accept and share it with the team", ar: "أقبلها وأوزعها على الفريق", score: 0, ren: "Still a bribe", rar: "برضه رشوة" },
      { en: "Decline but say nothing to anyone", ar: "أرفض ومقولش لحد", score: 2, ren: "Right action, missing disclosure", rar: "تصرف صح لكن من غير إفصاح" },
    ],
  },
  {
    id: "sl_07",
    en: "You've lost five deals in a row. You…",
    ar: "خسرت ٥ صفقات ورا بعض. أنت…",
    options: [
      { en: "Ask the lost clients why, look for a pattern, and ask your manager to review your next calls with you", ar: "أسأل العملاء اللي خسرتهم عن السبب، وأدور على نمط، وأطلب من مديري يراجع مكالماتي الجاية معايا", score: 3, ren: "Learns from losses", rar: "بيتعلم من الخسارة" },
      { en: "Increase the number of calls without changing anything", ar: "أزود عدد المكالمات من غير ما أغير حاجة", score: 1, ren: "Effort without learning", rar: "مجهود من غير تعلم" },
      { en: "Blame the price and the product", ar: "ألوم السعر والمنتج", score: 0, ren: "No ownership", rar: "مفيش تحمل مسؤولية" },
      { en: "Stop prospecting until the market improves", ar: "أوقف البحث عن عملاء لحد السوق ما يتحسن", score: 0, ren: "Gives up", rar: "استسلام" },
    ],
  },
  {
    id: "sl_08",
    en: "Your pipeline is full but very few deals convert. What do you look at first?",
    ar: "الـ pipeline بتاعك مليان لكن صفقات قليلة جدًا بتتقفل. تبص على إيه الأول؟",
    options: [
      { en: "Lead quality and where in the process deals stall", ar: "جودة العملاء المحتملين وفين بالظبط الصفقات بتقف", score: 3, ren: "Diagnoses the funnel", rar: "تشخيص لمراحل البيع" },
      { en: "Add more leads to the top", ar: "أضيف عملاء محتملين أكتر في الأول", score: 1, ren: "More of the same problem", rar: "زيادة لنفس المشكلة" },
      { en: "Lower prices across the board", ar: "أقلل الأسعار لكل العملاء", score: 0, ren: "Guess with a big cost", rar: "تخمين بتكلفة كبيرة" },
      { en: "Change CRM software", ar: "أغير برنامج الـ CRM", score: 0, ren: "Tool, not the cause", rar: "أداة مش السبب" },
    ],
  },
  {
    id: "sl_09",
    en: "A long-term client is using only a small part of what they bought. Renewal is in 3 months. You…",
    ar: "عميل قديم بيستخدم جزء صغير بس من اللي اشتراه، والتجديد بعد ٣ شهور. أنت…",
    options: [
      { en: "Meet them now, understand why, and help them get value — training or adjusting the package if needed", ar: "أقابلهم دلوقتي، وأفهم السبب، وأساعدهم ياخدوا قيمة — تدريب أو تعديل الباقة لو محتاج", score: 3, ren: "Protects renewal through value", rar: "بيحمي التجديد بالقيمة" },
      { en: "Wait until renewal time to discuss", ar: "أستنى لميعاد التجديد ونتكلم", score: 1, ren: "Too late to fix", rar: "متأخر للإصلاح" },
      { en: "Try to upsell a bigger package", ar: "أحاول أبيعلهم باقة أكبر", score: 0, ren: "Ignores the warning sign", rar: "تجاهل لعلامة تحذير" },
      { en: "Hope they don't notice at renewal", ar: "أتمنى ما ياخدوش بالهم وقت التجديد", score: 0, ren: "Erodes trust", rar: "بيهز الثقة" },
    ],
  },
  {
    id: "sl_10",
    en: "Before a meeting with a new company's CEO you have 30 minutes to prepare. You…",
    ar: "قبل اجتماع مع المدير التنفيذي لشركة جديدة عندك ٣٠ دقيقة تحضّر. أنت…",
    options: [
      { en: "Research their business, recent news and likely priorities, and prepare 3 relevant questions", ar: "أقرا عن شغلهم وأخبارهم الأخيرة وأولوياتهم المتوقعة، وأجهز ٣ أسئلة مناسبة", score: 3, ren: "Prepared and relevant", rar: "تحضير مناسب للعميل" },
      { en: "Rehearse the standard pitch", ar: "أراجع العرض المعتاد", score: 1, ren: "Generic", rar: "عام" },
      { en: "Print every brochure", ar: "أطبع كل البروشورات", score: 0, ren: "Not preparation", rar: "مش تحضير حقيقي" },
      { en: "Wing it — you're good with people", ar: "أرتجل — أنا شاطر مع الناس", score: 0, ren: "Unprepared", rar: "من غير تحضير" },
    ],
  },
  {
    id: "sl_11",
    en: "A client asks for a contract clause your company doesn't usually accept. You…",
    ar: "عميل طالب بند في العقد شركتكم عادة مش بتقبله. أنت…",
    options: [
      { en: "Understand the concern behind it and take it to legal with a suggested alternative", ar: "أفهم القلق اللي وراه وأعرضه على القانونية مع بديل مقترح", score: 3, ren: "Solves the underlying need", rar: "بيحل الاحتياج الحقيقي" },
      { en: "Accept it to avoid losing the deal", ar: "أقبله عشان ما أخسرش الصفقة", score: 0, ren: "Commits the company without authority", rar: "التزام على الشركة من غير صلاحية" },
      { en: "Say no — it's company policy", ar: "أقول لأ — دي سياسة الشركة", score: 1, ren: "Closes the conversation", rar: "بيقفل النقاش" },
      { en: "Delete the clause without telling them", ar: "أشيل البند من غير ما أقولهم", score: 0, ren: "Deceptive", rar: "خداع" },
    ],
  },
  {
    id: "sl_12",
    en: "You can either chase one huge deal with a 10% chance or five medium deals with a 50% chance each this month. You…",
    ar: "قدامك تجري ورا صفقة ضخمة فرصتها ١٠٪ أو ٥ صفقات متوسطة فرصة كل واحدة ٥٠٪ الشهر ده. أنت…",
    options: [
      { en: "Prioritise the medium deals while keeping the big one moving with planned steps", ar: "أدي أولوية للصفقات المتوسطة، وأفضل محرك الصفقة الكبيرة بخطوات مخططة", score: 3, ren: "Balanced expected value", rar: "توازن في القيمة المتوقعة" },
      { en: "Put all your time on the huge deal", ar: "أحط كل وقتي على الصفقة الضخمة", score: 1, ren: "High variance bet", rar: "رهان عالي المخاطرة" },
      { en: "Split time equally without thinking about odds", ar: "أقسم الوقت بالتساوي من غير ما أفكر في الفرص", score: 1, ren: "Ignores probabilities", rar: "بيتجاهل الاحتمالات" },
      { en: "Wait to see which one calls first", ar: "أستنى أشوف مين يكلم الأول", score: 0, ren: "Reactive", rar: "رد فعل مش مبادرة" },
    ],
  },
];

export const SALES_OPEN: OpenItem[] = [
  {
    id: "sl_op_01",
    en: "Write the first message (email or WhatsApp) you would send to a factory owner you have never met, to get a 20-minute meeting.",
    ar: "اكتب أول رسالة (إيميل أو واتساب) هتبعتها لصاحب مصنع عمرك ما قابلته، عشان تاخد اجتماع ٢٠ دقيقة.",
    guideEn: "Strong (3): short, personalised to their business, one clear reason to meet tied to a problem they likely have, a specific ask; respectful tone. Weak (0–1): generic sales copy, long, or no clear ask.",
    guideAr: "قوي (٣): قصيرة، مخصصة لشغلهم، سبب واحد واضح للاجتماع مرتبط بمشكلة غالبًا عندهم، وطلب محدد، وأسلوب محترم. ضعيف (٠–١): كلام بيع عام أو طويل أو من غير طلب واضح.",
  },
  {
    id: "sl_op_02",
    en: "Describe a deal you lost. What would you do differently now?",
    ar: "احكي عن صفقة خسرتها. هتعمل إيه بشكل مختلف دلوقتي؟",
    guideEn: "Strong (3): honest about own mistakes, specific causes (qualification, timing, stakeholder missed), concrete changes applied since. Weak (0–1): blames price/client only, no learning.",
    guideAr: "قوي (٣): صريح في أخطائه، وأسباب محددة (تأهيل، توقيت، صاحب قرار اتنسى)، وتغييرات عملية طبقها بعدها. ضعيف (٠–١): بيلوم السعر أو العميل بس، ومفيش تعلم.",
  },
];

export const MARKETING: GradedItem[] = [
  {
    id: "mk_01",
    en: "You're launching a product for small factories. Who do you target first?",
    ar: "بتطلق منتج للمصانع الصغيرة. تستهدف مين الأول؟",
    options: [
      { en: "A specific segment with the clearest pain and easiest access, defined using customer data and interviews", ar: "شريحة محددة عندها أوضح مشكلة وأسهل وصول، محددة ببيانات العملاء ومقابلات معاهم", score: 3, ren: "Focused segmentation", rar: "تقسيم مركز للسوق" },
      { en: "All small factories in Egypt", ar: "كل المصانع الصغيرة في مصر", score: 1, ren: "Too broad to message well", rar: "واسع جدًا على رسالة قوية" },
      { en: "Whoever the CEO knows personally", ar: "اللي المدير التنفيذي يعرفهم شخصيًا", score: 1, ren: "Convenient, not strategic", rar: "مريح لكن مش استراتيجي" },
      { en: "Large enterprises, because they pay more", ar: "الشركات الكبيرة لأنهم بيدفعوا أكتر", score: 0, ren: "Wrong audience for the product", rar: "جمهور غلط للمنتج" },
    ],
  },
  {
    id: "mk_02",
    en: "A campaign got 50,000 likes but almost no sales leads. You report…",
    ar: "حملة جابت ٥٠ ألف لايك لكن تقريبًا مفيش عملاء محتملين. هتقول في التقرير…",
    options: [
      { en: "The honest result against the lead goal, what you learned, and what you'll change next", ar: "النتيجة الحقيقية مقابل هدف العملاء المحتملين، واللي اتعلمناه، واللي هنغيره المرة الجاية", score: 3, ren: "Outcome-focused honesty", rar: "صراحة مركزة على النتيجة" },
      { en: "The 50,000 likes as a big success", ar: "الـ ٥٠ ألف لايك كنجاح كبير", score: 0, ren: "Vanity metric", rar: "رقم شكلي" },
      { en: "That sales didn't follow up properly", ar: "إن المبيعات ما تابعتش كويس", score: 0, ren: "Blame without evidence", rar: "لوم من غير دليل" },
      { en: "Nothing — wait for the next campaign", ar: "مفيش حاجة — أستنى الحملة الجاية", score: 0, ren: "Avoids accountability", rar: "تهرّب من المساءلة" },
    ],
  },
  {
    id: "mk_03",
    en: "Your manager likes headline A; you prefer headline B. You…",
    ar: "مديرك عاجبه العنوان A وإنت شايف B أحسن. أنت…",
    options: [
      { en: "Propose an A/B test with a clear success metric and an agreed sample size", ar: "أقترح A/B test بمقياس نجاح واضح وحجم عينة متفق عليه", score: 3, ren: "Lets data decide", rar: "البيانات هي اللي تحكم" },
      { en: "Use A — the manager decides", ar: "أستخدم A — المدير هو اللي بيقرر", score: 1, ren: "No learning", rar: "مفيش تعلم" },
      { en: "Use B quietly", ar: "أستخدم B من غير ما أقول", score: 0, ren: "Undermines trust", rar: "بيهز الثقة" },
      { en: "Argue until one of you gives up", ar: "أتناقش لحد ما حد فينا يستسلم", score: 0, ren: "Opinion war", rar: "حرب آراء" },
    ],
  },
  {
    id: "mk_04",
    en: "You have a fixed budget. Channel X brings cheap clicks; channel Y brings fewer, more expensive clicks that turn into more customers. You…",
    ar: "عندك ميزانية ثابتة. القناة X بتجيب clicks رخيصة، والقناة Y بتجيب clicks أقل وأغلى لكنها بتتحول لعملاء أكتر. أنت…",
    options: [
      { en: "Compare cost per customer, not cost per click, and shift budget towards Y while testing X's quality", ar: "أقارن تكلفة العميل مش تكلفة الـ click، وأنقل الميزانية ناحية Y وأختبر جودة X", score: 3, ren: "Optimises for outcome", rar: "تحسين على أساس النتيجة" },
      { en: "Spend more on X — more clicks for the money", ar: "أصرف أكتر على X — clicks أكتر بنفس الفلوس", score: 0, ren: "Optimises the wrong metric", rar: "تحسين للمقياس الغلط" },
      { en: "Split the budget 50/50", ar: "أقسم الميزانية نص ونص", score: 1, ren: "Ignores the data", rar: "تجاهل للبيانات" },
      { en: "Pause both until next quarter", ar: "أوقف الاتنين للربع الجاي", score: 0, ren: "Loses momentum", rar: "بيضيع الزخم" },
    ],
  },
  {
    id: "mk_05",
    en: "A designer suggests using a competitor's logo in a comparison ad without permission. You…",
    ar: "مصمم اقترح نستخدم لوجو المنافس في إعلان مقارنة من غير إذن. أنت…",
    options: [
      { en: "Check with legal and focus the ad on verifiable facts about your own product", ar: "أراجع مع القانونية وأركز الإعلان على حقائق يمكن إثباتها عن منتجنا", score: 3, ren: "Legal and brand-safe", rar: "آمن قانونيًا وعلى البراند" },
      { en: "Use it — everyone does comparison ads", ar: "أستخدمه — كله بيعمل إعلانات مقارنة", score: 0, ren: "Trademark risk", rar: "خطر علامة تجارية" },
      { en: "Use it but make it small", ar: "أستخدمه بس صغير", score: 0, ren: "Same risk", rar: "نفس الخطر" },
      { en: "Drop the comparison idea entirely", ar: "ألغي فكرة المقارنة خالص", score: 1, ren: "Safe, but loses a valid angle", rar: "آمن لكن بيضيع زاوية مشروعة" },
    ],
  },
  {
    id: "mk_06",
    en: "Sales says marketing leads are useless; marketing says sales doesn't follow up. You…",
    ar: "المبيعات بتقول إن العملاء المحتملين من التسويق مالهمش لازمة، والتسويق بيقول إن المبيعات مش بتتابع. أنت…",
    options: [
      { en: "Sit with sales to agree what a qualified lead is, then track both quality and follow-up time", ar: "أقعد مع المبيعات ونتفق على تعريف العميل المؤهل، وبعدين نتابع الجودة ووقت المتابعة", score: 3, ren: "Shared definition and data", rar: "تعريف مشترك وبيانات" },
      { en: "Send more leads so they can't complain", ar: "أبعت عملاء أكتر عشان ما يشتكوش", score: 0, ren: "Volume over quality", rar: "الكمية على حساب الجودة" },
      { en: "Escalate to management to decide who is right", ar: "أصعّد للإدارة تحدد مين الصح", score: 1, ren: "Avoids collaboration", rar: "تهرّب من التعاون" },
      { en: "Stop sending leads to sales", ar: "أبطل أبعت عملاء للمبيعات", score: 0, ren: "Breaks the funnel", rar: "بيكسر مسار البيع" },
    ],
  },
  {
    id: "mk_07",
    en: "You want to understand why customers choose you over competitors. Best first step?",
    ar: "عايز تفهم ليه العملاء بيختاروكم بدل المنافسين. أحسن أول خطوة؟",
    options: [
      { en: "Interview recent customers (won and lost) with open questions", ar: "أعمل مقابلات مع عملاء جداد (اللي كسبناهم واللي خسرناهم) بأسئلة مفتوحة", score: 3, ren: "Direct customer insight", rar: "فهم مباشر من العميل" },
      { en: "Ask the sales team what they think", ar: "أسأل فريق المبيعات رأيهم", score: 1, ren: "Second-hand", rar: "معلومة غير مباشرة" },
      { en: "Copy the competitor's messaging", ar: "أنسخ رسائل المنافس", score: 0, ren: "No differentiation", rar: "مفيش تميّز" },
      { en: "Decide based on what you believe", ar: "أقرر حسب اللي أنا مقتنع بيه", score: 0, ren: "Assumption", rar: "افتراض" },
    ],
  },
  {
    id: "mk_08",
    en: "A customer posts an angry complaint about your company on social media. It's getting attention. You…",
    ar: "عميل كتب شكوى غاضبة عن الشركة على السوشيال ميديا والبوست بينتشر. أنت…",
    options: [
      { en: "Reply quickly and politely in public, move details to a private channel, and make sure the issue is actually resolved", ar: "أرد بسرعة وبأدب علني، وأنقل التفاصيل لرسائل خاصة، وأتأكد إن المشكلة اتحلت فعلًا", score: 3, ren: "Responsive and genuine", rar: "سرعة ومصداقية" },
      { en: "Delete or hide the comment", ar: "أمسح الكومنت أو أخفيه", score: 0, ren: "Escalates the crisis", rar: "بيكبر الأزمة" },
      { en: "Argue with the customer publicly to correct the facts", ar: "أتجادل مع العميل علني عشان أصحح المعلومات", score: 0, ren: "Looks defensive", rar: "بيبان دفاعي" },
      { en: "Wait for it to fade", ar: "أستنى لحد ما تهدى", score: 1, ren: "Slow; may grow", rar: "بطيء وممكن تكبر" },
    ],
  },
  {
    id: "mk_09",
    en: "Your website traffic doubled this month. Before celebrating you…",
    ar: "زيارات الموقع اتضاعفت الشهر ده. قبل ما تحتفل…",
    options: [
      { en: "Check where it came from and whether it turned into leads or sales", ar: "أشوف جت منين وهل اتحولت لعملاء محتملين أو مبيعات", score: 3, ren: "Validates quality", rar: "بيتأكد من الجودة" },
      { en: "Report the growth immediately", ar: "أبلغ بالنمو فورًا", score: 1, ren: "No validation", rar: "من غير تحقق" },
      { en: "Increase the ad budget to double it again", ar: "أزود ميزانية الإعلانات عشان تتضاعف تاني", score: 0, ren: "Spends before understanding", rar: "صرف قبل الفهم" },
      { en: "Ignore it — traffic doesn't matter", ar: "أتجاهلها — الزيارات مش مهمة", score: 0, ren: "Dismisses a signal", rar: "تجاهل لمؤشر" },
    ],
  },
  {
    id: "mk_10",
    en: "Management asks for a product brochure in two days. The product's key benefits aren't clear to you yet. You…",
    ar: "الإدارة طالبة بروشور للمنتج في يومين، وإنت لسه مش واضح عندك أهم مزايا المنتج. أنت…",
    options: [
      { en: "Spend an hour with the product team and a customer-facing colleague to nail the top 3 benefits, then write", ar: "أقعد ساعة مع فريق المنتج وزميل بيتعامل مع العملاء نحدد أهم ٣ مزايا، وبعدين أكتب", score: 3, ren: "Clarity before copy", rar: "الوضوح قبل الكتابة" },
      { en: "Write a list of all the features", ar: "أكتب قايمة بكل الخصائص", score: 1, ren: "Features, not benefits", rar: "خصائص مش مزايا" },
      { en: "Use generic phrases like 'innovative' and 'world-class'", ar: "أستخدم عبارات عامة زي \"مبتكر\" و\"عالمي\"", score: 0, ren: "Empty messaging", rar: "رسالة فاضية" },
      { en: "Ask for two more weeks", ar: "أطلب أسبوعين زيادة", score: 1, ren: "Misses a reasonable deadline", rar: "بيفوّت ميعاد منطقي" },
    ],
  },
  {
    id: "mk_11",
    en: "You want to email a list of contacts bought from a third party. You…",
    ar: "عايز تبعت إيميلات لقايمة عناوين اشتريتها من طرف تالت. أنت…",
    options: [
      { en: "Check that the contacts agreed to be contacted and that it complies with data-protection rules before sending anything", ar: "أتأكد إن أصحاب العناوين موافقين على التواصل وإن ده متوافق مع قوانين حماية البيانات قبل ما أبعت أي حاجة", score: 3, ren: "Consent and compliance first", rar: "الموافقة والالتزام أولًا" },
      { en: "Send — the vendor said it's fine", ar: "أبعت — البايع قال مفيش مشكلة", score: 0, ren: "Shifts legal risk to you", rar: "المخاطرة القانونية عليك" },
      { en: "Send but add an unsubscribe link", ar: "أبعت بس أضيف رابط إلغاء اشتراك", score: 1, ren: "Helps, but consent still matters", rar: "بيساعد لكن الموافقة لسه مهمة" },
      { en: "Send from a personal email to avoid issues", ar: "أبعت من إيميل شخصي عشان أتجنب المشاكل", score: 0, ren: "Evasion", rar: "تحايل" },
    ],
  },
  {
    id: "mk_12",
    en: "The CEO wants to cut the marketing budget and asks what it actually brings in. You…",
    ar: "المدير التنفيذي عايز يقلل ميزانية التسويق وبيسأل بتجيب إيه فعلًا. أنت…",
    options: [
      { en: "Show the revenue and pipeline marketing influenced, cost per customer by channel, and what you'd cut first", ar: "أعرض الإيراد والـ pipeline اللي التسويق ساهم فيه، وتكلفة العميل لكل قناة، وإيه اللي أقلله الأول", score: 3, ren: "Business case with priorities", rar: "مبرر تجاري بأولويات" },
      { en: "Explain that brand value can't be measured", ar: "أشرح إن قيمة البراند مش بتتقاس", score: 1, ren: "Partly true, unconvincing", rar: "صح جزئيًا لكن مش مقنع" },
      { en: "Show follower growth and impressions", ar: "أعرض زيادة المتابعين ومرات الظهور", score: 0, ren: "Vanity metrics", rar: "أرقام شكلية" },
      { en: "Accept the cut without discussion", ar: "أقبل التخفيض من غير نقاش", score: 1, ren: "No advocacy", rar: "مفيش دفاع عن القيمة" },
    ],
  },
];

export const MARKETING_OPEN: OpenItem[] = [
  {
    id: "mk_op_01",
    en: "Write a one-sentence positioning statement for a planning software aimed at mid-size Egyptian factories, then explain in 2–3 lines why you chose those words.",
    ar: "اكتب جملة واحدة تحدد تموضع برنامج تخطيط موجه للمصانع المصرية المتوسطة، وبعدين اشرح في سطرين أو تلاتة ليه اخترت الكلمات دي.",
    guideEn: "Strong (3): names the target customer, the problem, the key benefit and how it differs from the alternative (e.g. Excel); clear reasoning. Weak (0–1): generic slogan with no audience or differentiation.",
    guideAr: "قوي (٣): بيحدد العميل المستهدف، والمشكلة، وأهم ميزة، وإيه اللي بيميزه عن البديل (زي الـ Excel)، مع تبرير واضح. ضعيف (٠–١): شعار عام من غير جمهور أو تميّز.",
  },
  {
    id: "mk_op_02",
    en: "You have EGP 50,000 to generate leads for a B2B product in three months. Outline how you would spend it and how you would measure success.",
    ar: "معاك ٥٠ ألف جنيه تجيب بيهم عملاء محتملين لمنتج B2B في ٣ شهور. اكتب هتصرفهم إزاي وهتقيس النجاح إزاي.",
    guideEn: "Strong (3): picks a few channels that fit B2B buyers, splits budget with a test-then-scale logic, defines metrics tied to qualified leads and cost per lead, and a review point. Weak (0–1): spreads money everywhere or measures likes/reach only.",
    guideAr: "قوي (٣): بيختار قنوات قليلة مناسبة لعملاء B2B، ويقسم الميزانية بمنطق نجرب وبعدين نكبّر، ويحدد مقاييس مرتبطة بالعملاء المؤهلين وتكلفة العميل، ونقطة مراجعة. ضعيف (٠–١): بيوزع الفلوس في كل حتة أو بيقيس اللايكات والوصول بس.",
  },
];
