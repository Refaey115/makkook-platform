// Role-flavored professional judgment items (graded 0–3, best→worst order in
// data; the runner shuffles). AI Engineer + Tech Lead.

export interface GradedOption {
  en: string;
  ar: string;
  score: number;
  ren: string; // rationale (interviewer-only)
  rar: string;
}
export interface GradedItem {
  id: string;
  en: string;
  ar: string;
  options: GradedOption[];
}

export const AI_ENGINEER: GradedItem[] = [
  {
    id: "ai_01",
    en: "Your model performs great offline but the business asks for it in production this week. Test coverage of edge cases is thin. What do you do?",
    ar: "الموديل شغال ممتاز offline والإدارة عايزاه production الأسبوع ده. تغطية الحالات الحدّية ضعيفة. تعمل إيه؟",
    options: [
      { en: "Ship behind a limited rollout with monitoring and a fallback, while closing the riskiest gaps", ar: "أطلقه على شريحة محدودة مع مراقبة وخطة بديلة، وأقفل أخطر الثغرات بالتوازي", score: 3, ren: "Risk-managed delivery", rar: "تسليم مُدار المخاطر" },
      { en: "Refuse to ship until every edge case is covered", ar: "أرفض الإطلاق لحد ما كل الحالات تتغطى", score: 1, ren: "Safe but ignores business need", rar: "آمن لكن يتجاهل حاجة البيزنس" },
      { en: "Ship fully to everyone — offline metrics are good enough", ar: "أطلقه للجميع — النتايج الـ offline كفاية", score: 1, ren: "Unmanaged risk", rar: "مخاطرة غير مُدارة" },
      { en: "Ship silently and hope no one hits the edge cases", ar: "أطلقه في هدوء وأتمنى محدش يقع في الحالات الحدية", score: 0, ren: "Hides known risk", rar: "إخفاء خطر معروف" },
    ],
  },
  {
    id: "ai_02",
    en: "Your validation accuracy is suspiciously high (99.8%). First move?",
    ar: "دقة الـ validation عالية بشكل مريب (99.8%). أول خطوة؟",
    options: [
      { en: "Audit for data leakage between train and validation before celebrating", ar: "أراجع احتمال تسريب بيانات بين الـ train والـ validation قبل أي احتفال", score: 3, ren: "Leakage is the classic cause", rar: "التسريب هو السبب الكلاسيكي" },
      { en: "Re-run with a different random seed to confirm", ar: "أعيد التجربة بـ seed مختلف للتأكيد", score: 2, ren: "Some skepticism, misses root check", rar: "شك جزئي لكن مش الفحص الجذري" },
      { en: "Report the great result to stakeholders immediately", ar: "أبلغ النتيجة الممتازة فورًا", score: 1, ren: "No verification", rar: "بدون تحقق" },
      { en: "Deploy — the number speaks for itself", ar: "أنشر الموديل — الرقم بيتكلم عن نفسه", score: 0, ren: "Likely broken in production", rar: "غالبًا هيقع في الإنتاج" },
    ],
  },
  {
    id: "ai_03",
    en: "A stakeholder wants 'an AI chatbot' but their real problem is messy internal documentation. You…",
    ar: "Stakeholder عايز \"AI chatbot\" لكن مشكلته الحقيقية إن الوثائق الداخلية فوضى. أنت…",
    options: [
      { en: "Reframe: show how fixing the docs (and maybe retrieval) solves it, chatbot optional later", ar: "أعيد صياغة المشكلة: أوريه إن ترتيب الوثائق (وربما retrieval) بيحل المشكلة، والشات بوت خطوة لاحقة", score: 3, ren: "Solves the actual problem", rar: "بيحل المشكلة الفعلية" },
      { en: "Build the chatbot on the messy docs as requested", ar: "أبني الشات بوت على الوثائق الفوضوية زي ما طلب", score: 1, ren: "Garbage in, garbage out", rar: "مدخلات سيئة = مخرجات سيئة" },
      { en: "Decline: tell them a chatbot is a bad idea, full stop", ar: "أرفض: أقوله الشات بوت فكرة وحشة وخلاص", score: 1, ren: "Right instinct, kills the relationship", rar: "إحساس صح بأسلوب يقطع العلاقة" },
      { en: "Build it and quietly lower expectations later", ar: "أبنيه وأخفّض التوقعات بعدين في هدوء", score: 0, ren: "Sets up failure", rar: "تجهيز للفشل" },
    ],
  },
  {
    id: "ai_04",
    en: "Your LLM feature sometimes fabricates numbers in client reports. The demo is tomorrow. You…",
    ar: "خاصية الـ LLM ساعات بتألّف أرقام في تقارير العملاء. الديمو بكرة. أنت…",
    options: [
      { en: "Constrain it: ground numbers from the source data and label anything generated; flag the risk in the demo", ar: "أقيّده: الأرقام تيجي من مصدر البيانات فقط مع تمييز أي نص مولّد، وأوضح الخطر في الديمو", score: 3, ren: "Grounding + honesty", rar: "تأصيل الأرقام + شفافية" },
      { en: "Demo only the happy paths you tested", ar: "أعرض في الديمو الحالات المضمونة اللي جربتها بس", score: 2, ren: "Pragmatic but fragile", rar: "عملي لكن هش" },
      { en: "Add a small 'AI can make mistakes' disclaimer and demo everything", ar: "أضيف تنويه صغير \"الذكاء الاصطناعي ممكن يغلط\" وأعرض كل حاجة", score: 1, ren: "Disclaimer ≠ mitigation", rar: "التنويه مش حل" },
      { en: "Hope it behaves during the demo", ar: "أتمنى يتصرف كويس وقت الديمو", score: 0, ren: "No mitigation at all", rar: "بدون أي معالجة" },
    ],
  },
  {
    id: "ai_05",
    en: "You're asked to train on a dataset containing customer personal data with unclear consent. You…",
    ar: "مطلوب تدريب موديل على بيانات فيها معلومات شخصية لعملاء والموافقة غير واضحة. أنت…",
    options: [
      { en: "Pause, confirm the legal basis, and proceed only with approved/anonymized data", ar: "أوقف مؤقتًا، أتأكد من الأساس القانوني، وأكمل ببيانات معتمدة أو مجهولة الهوية فقط", score: 3, ren: "Compliance before convenience", rar: "الالتزام قبل السهولة" },
      { en: "Strip obvious identifiers yourself and continue", ar: "أشيل المعرفات الواضحة بنفسي وأكمل", score: 1, ren: "DIY anonymization is risky", rar: "الإخفاء الذاتي غير كافٍ" },
      { en: "Proceed — data science needs data", ar: "أكمل عادي — الموديل محتاج بيانات", score: 0, ren: "Legal/ethical breach", rar: "مخالفة قانونية وأخلاقية" },
      { en: "Train now, ask legal after launch", ar: "أدرّب دلوقتي وأسأل القانونية بعد الإطلاق", score: 0, ren: "Backwards", rar: "ترتيب معكوس" },
    ],
  },
  {
    id: "ai_06",
    en: "Two weeks before deadline, a new open-source model claims +5% on your task. You…",
    ar: "قبل التسليم بأسبوعين، موديل open-source جديد بيدّعي تحسين +5% في مهمتك. أنت…",
    options: [
      { en: "Time-box a one-day benchmark on your own data; switch only if it clearly wins", ar: "أحدد يوم واحد لتجربته على بياناتنا؛ وأبدّل فقط لو كسب بوضوح", score: 3, ren: "Evidence within a budget", rar: "دليل عملي بوقت محدد" },
      { en: "Ignore it — never change course near a deadline", ar: "أتجاهله — مفيش تغيير قرب التسليم", score: 2, ren: "Stable but may leave value", rar: "استقرار مع ترك قيمة محتملة" },
      { en: "Switch immediately — the paper's numbers are convincing", ar: "أبدّل فورًا — أرقام الورقة مقنعة", score: 1, ren: "Paper metrics rarely transfer", rar: "أرقام الأوراق نادرًا ما تنتقل" },
      { en: "Rebuild the pipeline around it over the two weeks", ar: "أعيد بناء الـ pipeline حواليه في الأسبوعين", score: 0, ren: "Deadline suicide", rar: "انتحار بالمواعيد" },
    ],
  },
  {
    id: "ai_07",
    en: "Product wants a single accuracy number; your model's errors are concentrated in one important customer segment. You report…",
    ar: "البرودكت عايز رقم دقة واحد؛ أخطاء الموديل متركزة في شريحة عملاء مهمة. تبلغ إزاي؟",
    options: [
      { en: "The overall number plus the segment breakdown and its business impact", ar: "الرقم الإجمالي + تفصيل الشريحة المتضررة وتأثيرها على البيزنس", score: 3, ren: "Honest, decision-useful reporting", rar: "تقرير أمين ومفيد للقرار" },
      { en: "The overall number, mentioning 'some variance' verbally", ar: "الرقم الإجمالي مع ذكر \"بعض التفاوت\" شفهيًا", score: 1, ren: "Buries the signal", rar: "بيدفن الإشارة" },
      { en: "Only the overall number — that's what was asked", ar: "الرقم الإجمالي بس — ده المطلوب", score: 1, ren: "Technically compliant, misleading", rar: "ملتزم شكليًا ومضلل" },
      { en: "The segment's best-case number to keep morale up", ar: "أحسن رقم في الشريحة عشان الروح المعنوية", score: 0, ren: "Misrepresentation", rar: "تضليل" },
    ],
  },
  {
    id: "ai_08",
    en: "Your training pipeline fails intermittently. The quickest fix is a retry loop; the real cause is unknown. You…",
    ar: "الـ pipeline بيقع بشكل متقطع. أسرع حل retry loop؛ والسبب الحقيقي مجهول. أنت…",
    options: [
      { en: "Add the retry AND log enough context to diagnose the root cause soon", ar: "أضيف الـ retry وكمان logging كافي لتشخيص السبب الجذري قريبًا", score: 3, ren: "Unblock + pursue root cause", rar: "حل فوري + تتبع جذري" },
      { en: "Spend however long it takes to find the root cause first", ar: "أقضي الوقت اللازم كله في السبب الجذري الأول", score: 2, ren: "Principled but blocks work", rar: "مبدئي لكن معطّل" },
      { en: "Add the retry and move on", ar: "أضيف retry وأكمل حياتي", score: 1, ren: "Debt without a trail", rar: "دين تقني بلا أثر" },
      { en: "Re-run manually whenever it fails", ar: "أعيد التشغيل يدويًا كل ما يقع", score: 0, ren: "Human as cron job", rar: "إنسان بدل الأتمتة" },
    ],
  },
  {
    id: "ai_09",
    en: "Which metric matters most for a fraud-detection model where fraud is 0.5% of transactions?",
    ar: "إيه أهم مقياس لموديل كشف احتيال والاحتيال 0.5% من العمليات؟",
    options: [
      { en: "Precision/recall (or PR-AUC) on the fraud class", ar: "Precision/Recall (أو PR-AUC) على فئة الاحتيال", score: 3, ren: "Handles class imbalance", rar: "مناسب لعدم التوازن" },
      { en: "ROC-AUC", ar: "ROC-AUC", score: 2, ren: "OK but optimistic under imbalance", rar: "مقبول لكنه متفائل مع عدم التوازن" },
      { en: "Overall accuracy", ar: "الدقة الإجمالية", score: 0, ren: "99.5% by predicting 'no fraud'", rar: "99.5% لو قال \"مفيش احتيال\" دايمًا" },
      { en: "Training loss", ar: "خسارة التدريب", score: 0, ren: "Not a business metric", rar: "مش مقياس بيزنس" },
    ],
  },
  {
    id: "ai_10",
    en: "A teammate copies a large block from a GPL-licensed repo into your proprietary codebase. You…",
    ar: "زميل نقل جزء كبير من repo برخصة GPL لكودكم المملوك. أنت…",
    options: [
      { en: "Flag it now: explain the license risk and replace or isolate the code", ar: "أرفع الموضوع فورًا: أشرح خطورة الرخصة ونستبدل الكود أو نعزله", score: 3, ren: "License contamination is serious", rar: "تلوث الرخص خطر حقيقي" },
      { en: "Rewrite it quietly yourself", ar: "أعيد كتابته بنفسي في صمت", score: 2, ren: "Fixes code, skips the learning", rar: "يصلح الكود دون تعلم الفريق" },
      { en: "Ignore it — nobody audits license compliance", ar: "أتجاهل — محدش بيراجع الرخص", score: 0, ren: "Legal time bomb", rar: "قنبلة قانونية" },
      { en: "Report the teammate to management first", ar: "أبلغ الإدارة عن الزميل الأول", score: 1, ren: "Escalation before conversation", rar: "تصعيد قبل الحوار" },
    ],
  },
  {
    id: "ai_11",
    en: "Leadership asks how confident you are the new model will lift conversion by 10%. Honest answer based on your offline tests: unclear. You say…",
    ar: "الإدارة سألت عن ثقتك إن الموديل الجديد هيرفع الـ conversion بنسبة 10%. الإجابة الصادقة من اختباراتك: مش مؤكد. تقول إيه؟",
    options: [
      { en: "Offline signals are positive; the honest test is a controlled A/B — propose one with clear success criteria", ar: "المؤشرات الـ offline إيجابية؛ الاختبار الحقيقي هو A/B مضبوط — أقترحه بمعايير نجاح واضحة", score: 3, ren: "Calibrated confidence + a path", rar: "ثقة محسوبة + خطة قياس" },
      { en: "Probably yes, based on the offline metrics", ar: "غالبًا أيوة، بناءً على النتائج الـ offline", score: 1, ren: "Overclaims", rar: "مبالغة" },
      { en: "It's impossible to know anything before launch", ar: "مستحيل نعرف أي حاجة قبل الإطلاق", score: 1, ren: "Underclaims, unhelpful", rar: "تقليل غير مفيد" },
      { en: "Guarantee the 10% to secure the launch", ar: "أضمن الـ 10% عشان الإطلاق يتوافق عليه", score: 0, ren: "Writes a check you can't cash", rar: "وعد بلا رصيد" },
    ],
  },
  {
    id: "ai_12",
    en: "Mid-sprint, product adds 'also make the model explain its decisions' to your task. You…",
    ar: "في نص السبرنت، البرودكت ضاف \"وكمان خلّي الموديل يشرح قراراته\" لمهمتك. أنت…",
    options: [
      { en: "Clarify the need, size it, and negotiate scope or timing explicitly", ar: "أوضح الاحتياج، أقدّر حجمه، وأتفاوض على النطاق أو التوقيت بشكل صريح", score: 3, ren: "Scope change made visible", rar: "تغيير النطاق بشفافية" },
      { en: "Absorb it silently and work weekends", ar: "أستوعبه في صمت وأشتغل ويك إندات", score: 1, ren: "Hidden cost, burnout", rar: "تكلفة مخفية واحتراق" },
      { en: "Say no — sprint scope is frozen", ar: "أرفض — نطاق السبرنت مقفول", score: 2, ren: "Defensible but inflexible", rar: "مبدئي لكن غير مرن" },
      { en: "Bolt on a quick explanation feature without design", ar: "أضيف شرح سريع من غير تصميم", score: 1, ren: "Explainability theater", rar: "شرح شكلي" },
    ],
  },
];

export const TECH_LEAD: GradedItem[] = [
  {
    id: "tl_01",
    en: "Production is down. Two seniors argue about the fix in the incident channel. As lead, you…",
    ar: "الـ production واقع. اتنين seniors بيتجادلوا عن الحل في قناة الحادث. كقائد للفريق…",
    options: [
      { en: "Pick one owner, timebox the attempt, and keep a rollback ready — debate later in the postmortem", ar: "أحدد مسؤول واحد بوقت محدد للحل مع rollback جاهز — والنقاش بعدين في الـ postmortem", score: 3, ren: "Command during incident, learn after", rar: "حسم وقت الحادث والتعلم بعده" },
      { en: "Let them debate — the best idea should win", ar: "أسيبهم يتناقشوا — أحسن فكرة تكسب", score: 1, ren: "Downtime is burning", rar: "الوقت بيحترق" },
      { en: "Take over and fix it yourself", ar: "أستلم الموضوع وأصلحه بنفسي", score: 2, ren: "Fast but builds dependence", rar: "سريع لكنه يكرّس الاعتماد عليك" },
      { en: "Escalate to the CTO to decide", ar: "أصعّد للـ CTO يقرر", score: 0, ren: "Abdicates the lead's role", rar: "تخلٍ عن دور القائد" },
    ],
  },
  {
    id: "tl_02",
    en: "A strong engineer consistently ships fast but skips code review. You…",
    ar: "مهندس شاطر بيسلّم بسرعة لكن بيتخطى الـ code review باستمرار. أنت…",
    options: [
      { en: "Talk privately: fast is good, unreviewed is risk — agree on a lightweight path that keeps both", ar: "أتكلم معاه على انفراد: السرعة كويسة والتخطي خطر — نتفق على مسار خفيف يحافظ على الاتنين", score: 3, ren: "Preserves speed and the standard", rar: "يحافظ على السرعة والمعيار" },
      { en: "Block their merges with branch protection and let the tools talk", ar: "أقفل الدمج بـ branch protection وأخلي الأدوات تتكلم", score: 2, ren: "Works but skips the conversation", rar: "فعال لكنه يتجاهل الحوار" },
      { en: "Ignore it — the code is usually fine", ar: "أتجاهل — الكود غالبًا سليم", score: 0, ren: "Standard erodes for everyone", rar: "المعيار بينهار للجميع" },
      { en: "Call it out in the team retro", ar: "أطرحه في الـ retro قدام الفريق", score: 1, ren: "Public shaming backfires", rar: "الإحراج العلني يأتي بعكس النتيجة" },
    ],
  },
  {
    id: "tl_03",
    en: "Sales promised a client a feature in 3 weeks; your honest estimate is 6. You…",
    ar: "المبيعات وعدت عميل بخاصية في 3 أسابيع؛ تقديرك الصادق 6. أنت…",
    options: [
      { en: "Present options with tradeoffs: reduced scope in 3, full in 6, and what each costs", ar: "أعرض بدائل بمقايضات واضحة: نطاق مختصر في 3، كامل في 6، وتكلفة كل خيار", score: 3, ren: "Turns conflict into a decision", rar: "يحوّل الصراع لقرار" },
      { en: "Commit the team to 3 weeks with overtime", ar: "ألزم الفريق بالـ 3 أسابيع بشغل إضافي", score: 1, ren: "Burnout + likely miss anyway", rar: "احتراق وغالبًا هيتأخر برضه" },
      { en: "Refuse: 6 weeks, take it or leave it", ar: "أرفض: 6 أسابيع، يا تقبلوا يا تسيبوا", score: 1, ren: "Honest but zero partnership", rar: "صادق بلا شراكة" },
      { en: "Say yes now and surface the delay in week 2", ar: "أوافق دلوقتي وأطلع التأخير في الأسبوع التاني", score: 0, ren: "Erodes all trust", rar: "يدمر الثقة" },
    ],
  },
  {
    id: "tl_04",
    en: "You have one promotion slot; two engineers expect it. You…",
    ar: "عندك ترقية واحدة؛ اتنين مهندسين متوقعينها. أنت…",
    options: [
      { en: "Decide on documented criteria, then give each a direct conversation — one with the case for the promotion, one with a concrete growth path", ar: "أقرر بمعايير موثقة، وأتكلم مع كل واحد مباشرة — واحد بأسباب الترقية والتاني بخطة نمو ملموسة", score: 3, ren: "Fair, transparent, retains both", rar: "عدالة وشفافية واحتفاظ بالاتنين" },
      { en: "Split the difference: delay the promotion a cycle", ar: "أأجل الترقية دورة كاملة عشان محدش يزعل", score: 1, ren: "Punishes the deserving one", rar: "يعاقب المستحق" },
      { en: "Promote the louder one — retention risk is higher", ar: "أرقّي اللي صوته أعلى — خطر استقالته أكبر", score: 0, ren: "Rewards noise over merit", rar: "يكافئ الصوت لا الاستحقاق" },
      { en: "Let them both present cases to management and stay out of it", ar: "أخليهم يعرضوا على الإدارة وأنا بعيد", score: 1, ren: "Abdicates the call", rar: "تهرّب من القرار" },
    ],
  },
  {
    id: "tl_05",
    en: "A critical service depends on a library only one engineer understands, and they just resigned. First priority?",
    ar: "خدمة حرجة معتمدة على library واحد بس فاهمها، وقدّم استقالته. أول أولوية؟",
    options: [
      { en: "Structured knowledge transfer during notice period: docs, pairing, and a named successor", ar: "نقل معرفة منظم خلال فترة الإخطار: توثيق + pairing + خليفة محدد بالاسم", score: 3, ren: "Converts person-risk to process", rar: "تحويل خطر الشخص لعملية" },
      { en: "Counter-offer to keep them at any cost", ar: "أقدّم counter-offer بأي تكلفة", score: 1, ren: "Delays, doesn't remove, the risk", rar: "تأجيل للخطر لا إزالة" },
      { en: "Plan to replace the library next quarter", ar: "أخطط لاستبدال الـ library الربع الجاي", score: 2, ren: "Right long-term, ignores the window", rar: "صح استراتيجيًا ويتجاهل النافذة الحالية" },
      { en: "Nothing — the code works today", ar: "ولا حاجة — الكود شغال أهو", score: 0, ren: "Bus factor of zero", rar: "خطر مكشوف بالكامل" },
    ],
  },
  {
    id: "tl_06",
    en: "Your team wants to rewrite a messy-but-working module; product wants features. You…",
    ar: "الفريق عايز يعيد كتابة موديول عشوائي لكنه شغال؛ والبرودكت عايز خواص جديدة. أنت…",
    options: [
      { en: "Tie refactoring to the roadmap: refactor the parts the next features touch, measured by defect/velocity data", ar: "أربط إعادة الهيكلة بالخطة: نعيد بناء الأجزاء اللي الخواص الجاية هتلمسها، بقياس عيوب وسرعة الفريق", score: 3, ren: "Refactor where it pays", rar: "إعادة بناء حيث الفائدة" },
      { en: "Green-light the full rewrite — morale matters", ar: "أوافق على إعادة كتابة كاملة — الروح المعنوية مهمة", score: 1, ren: "Classic rewrite trap", rar: "فخ إعادة الكتابة الكلاسيكي" },
      { en: "Refuse any refactoring until the roadmap clears", ar: "أرفض أي refactoring لحد ما الخطة تفضى", score: 1, ren: "Debt compounds", rar: "الدين بيتراكم" },
      { en: "Let engineers refactor secretly between tickets", ar: "أسيبهم يعملوها سرًا بين التذاكر", score: 0, ren: "Invisible, unaccountable work", rar: "شغل خفي بلا محاسبة" },
    ],
  },
  {
    id: "tl_07",
    en: "A junior's PR has a subtle bug that will corrupt data in rare cases. Best review comment style?",
    ar: "PR لمهندس junior فيه bug خفي هيبوّظ بيانات في حالات نادرة. إيه أفضل أسلوب للتعليق؟",
    options: [
      { en: "Explain the failure scenario concretely, suggest a fix direction, and ask them to add a test that catches it", ar: "أشرح سيناريو الفشل بشكل ملموس، أقترح اتجاه الحل، وأطلب اختبار يكشف الحالة", score: 3, ren: "Teaches + prevents recurrence", rar: "تعليم + منع تكرار" },
      { en: "Fix it yourself in a follow-up commit", ar: "أصلحه بنفسي في commit لاحق", score: 1, ren: "Fast, no learning", rar: "سريع بلا تعلم" },
      { en: "Approve with a note to 'watch data handling'", ar: "أوافق مع ملاحظة عامة \"خلي بالك من البيانات\"", score: 0, ren: "Ships the bug", rar: "الـ bug هيتنشر" },
      { en: "Reject with 'has bugs, try again'", ar: "أرفض بـ \"فيه أخطاء، حاول تاني\"", score: 1, ren: "No signal to learn from", rar: "رفض بلا معلومة" },
    ],
  },
  {
    id: "tl_08",
    en: "Two teams blame each other for a broken integration; your team owns one side. You…",
    ar: "فريقين بيتبادلوا اللوم على تكامل واقع؛ فريقك مسؤول عن طرف. أنت…",
    options: [
      { en: "Get both on one call with the logs, reproduce it end-to-end, and agree the contract + a test that locks it", ar: "أجمع الطرفين على مكالمة مع الـ logs، نعيد إنتاج المشكلة end-to-end، ونتفق على العقد + اختبار يثبته", score: 3, ren: "Facts over blame + prevention", rar: "حقائق بدل اللوم + منع تكرار" },
      { en: "Prove your team's side is correct and close it", ar: "أثبت إن طرفنا سليم وأقفل الموضوع", score: 1, ren: "Wins the argument, not the system", rar: "كسب جدال لا إصلاح نظام" },
      { en: "Patch your side to tolerate their bug silently", ar: "أرقّع طرفنا يستحمل غلطهم في صمت", score: 1, ren: "Hides the defect", rar: "إخفاء العيب" },
      { en: "Escalate to management to assign blame", ar: "أصعّد للإدارة تحدد المخطئ", score: 0, ren: "Politics before engineering", rar: "سياسة قبل الهندسة" },
    ],
  },
  {
    id: "tl_09",
    en: "You discover the team has been estimating in 'optimistic days' and missing every sprint. You…",
    ar: "اكتشفت إن الفريق بيقدّر بـ \"أيام متفائلة\" وبيفشل في كل sprint. أنت…",
    options: [
      { en: "Recalibrate with data: compare estimates vs actuals, add buffers per historical ratio, and track it", ar: "أعيد المعايرة بالبيانات: مقارنة التقديرات بالفعلي، وإضافة هوامش بنسبة تاريخية، ومتابعتها", score: 3, ren: "Evidence-based estimation", rar: "تقدير مبني على بيانات" },
      { en: "Double every estimate as a rule", ar: "أضاعف كل تقدير كقاعدة", score: 2, ren: "Crude but improves", rar: "بدائي لكنه يحسّن" },
      { en: "Push the team to work harder to meet estimates", ar: "أضغط على الفريق يشتغل أكتر عشان يلحق", score: 0, ren: "Punishes the wrong problem", rar: "عقاب للمشكلة الغلط" },
      { en: "Stop estimating entirely", ar: "نبطّل تقدير خالص", score: 1, ren: "Throws away planning", rar: "التخلي عن التخطيط" },
    ],
  },
  {
    id: "tl_10",
    en: "During on-call handover you notice alert fatigue: 40 noisy alerts/day, mostly ignorable. You…",
    ar: "أثناء تسليم الـ on-call لاحظت إرهاق تنبيهات: 40 تنبيه يوميًا أغلبها بيتتجاهل. أنت…",
    options: [
      { en: "Run an alert audit: delete/aggregate the noise, set severity levels, and page only on actionable alerts", ar: "أعمل مراجعة للتنبيهات: حذف/تجميع الضوضاء، مستويات خطورة، والإيقاظ فقط للتنبيهات القابلة للتصرف", score: 3, ren: "Noise hides real incidents", rar: "الضوضاء بتخفي الحوادث الحقيقية" },
      { en: "Tell on-call engineers to be more disciplined", ar: "أطلب من مهندسي الـ on-call انضباط أكتر", score: 0, ren: "Humans can't fix noisy systems", rar: "البشر مش حل لنظام مزعج" },
      { en: "Mute the noisiest alerts for now", ar: "أكتم أعلى التنبيهات ضوضاءً مؤقتًا", score: 1, ren: "May mute a real one", rar: "ممكن تكتم تنبيه حقيقي" },
      { en: "Add a dashboard to watch instead of alerts", ar: "أضيف dashboard للمتابعة بدل التنبيهات", score: 1, ren: "Watching ≠ alerting", rar: "المتابعة مش بديل الإنذار" },
    ],
  },
  {
    id: "tl_11",
    en: "An engineer privately tells you they're burning out but asks you not to tell anyone. You…",
    ar: "مهندس قالك على انفراد إنه محترق نفسيًا وطلب منك متقولش لحد. أنت…",
    options: [
      { en: "Respect confidence while acting within your power: rebalance load, offer time off, agree what (if anything) to share and with whom", ar: "أحترم السرية وأتصرف في حدود صلاحيتي: إعادة توزيع الحمل، إجازة، والاتفاق معاه على ما يمكن مشاركته ومع مين", score: 3, ren: "Support without betrayal", rar: "دعم بدون خيانة الثقة" },
      { en: "Tell HR immediately — it's a wellbeing risk", ar: "أبلغ HR فورًا — الموضوع خطر على صحته", score: 1, ren: "Breaks the trust that got you the signal", rar: "كسر الثقة اللي جابت الإشارة" },
      { en: "Keep the secret and change nothing", ar: "أحافظ على السر ومغيّرش حاجة", score: 1, ren: "Loyal and useless", rar: "وفاء بلا فائدة" },
      { en: "Suggest they toughen up — deadlines are near", ar: "أنصحه يستحمل — المواعيد قربت", score: 0, ren: "Guarantees a resignation", rar: "وصفة لاستقالة" },
    ],
  },
  {
    id: "tl_12",
    en: "Your architecture proposal loses; the team picks a design you think is inferior but workable. You…",
    ar: "اقتراحك المعماري خسر؛ الفريق اختار تصميم شايفه أقل لكنه قابل للتنفيذ. أنت…",
    options: [
      { en: "Commit fully to the chosen design and document your concerns as risks to watch", ar: "ألتزم بالكامل بالتصميم المختار وأوثّق مخاوفي كمخاطر نتابعها", score: 3, ren: "Disagree and commit", rar: "اختلف والتزم" },
      { en: "Implement it while telling everyone it will fail", ar: "أنفّذه وأنا بقول للكل إنه هيفشل", score: 0, ren: "Poisons the well", rar: "تسميم الأجواء" },
      { en: "Quietly build your design in parallel as a fallback", ar: "أبني تصميمي بالتوازي في هدوء كخطة بديلة", score: 1, ren: "Shadow work splits the team", rar: "شغل خفي يقسم الفريق" },
      { en: "Re-open the debate every sprint until you win", ar: "أعيد فتح النقاش كل sprint لحد ما أكسب", score: 1, ren: "Decision fatigue", rar: "إنهاك القرارات" },
    ],
  },
];
