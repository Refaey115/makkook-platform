// Business Development CPS scenarios — EN overlay for the two source scenarios
// + four new authored scenarios. 8 competencies × 3 stages each.

import type { SourceScenarioEn, NewScenario } from "./cps-admin";

export const BD_COMPETENCY_AR: Record<string, string> = {
  deal_qualification: "تأهيل الصفقات",
  pipeline_prioritization: "ترتيب أولويات الـ pipeline",
  discovery_needs: "الاستكشاف وتحليل الاحتياج",
  objection_handling: "التعامل مع الاعتراضات",
  account_management: "إدارة الحسابات",
  adoption_value: "التبنّي وتحقيق القيمة",
  market_entry: "استراتيجية دخول الأسواق",
  forecasting: "التوقعات والالتزام",
};

export const BD_EN_OVERLAY: SourceScenarioEn[] = [
  {
    scenario_id: "BD-S1",
    titleEn: "Scenario One — The Big Suspicious Deal",
    introEn:
      "A lead arrives from a large Saudi industrial group: their digital transformation manager is very excited about your production-optimization platform, says \"the budget exists\", and wants a quote within 3 days. Meanwhile your pipeline holds two smaller Egyptian clients who have reached final contracting stage, and there's an industry conference this week you've been invited to speak at.",
    stages: [
      {
        competencyKey: "deal_qualification",
        competencyAr: BD_COMPETENCY_AR.deal_qualification,
        questionEn: "Before preparing the quote for the Saudi client, which question MUST you answer first?",
        optionsEn: [
          "Who is the real decision-maker and how does the budget actually move — is the DT manager a sponsor or just an enthusiast?",
          "Who are the competitors they're talking to?",
          "How do I prepare the strongest possible quote in 3 days?",
          "What discount size closes the deal fast?",
        ],
        rationalesEn: [
          "Enthusiasm without decision power = a fake deal",
          "A legitimate question, but not the first",
          "Effort on an unqualified lead — the artificial deadline is itself a red flag",
          "Negotiating with yourself before the deal is qualified",
        ],
      },
      {
        competencyKey: "pipeline_prioritization",
        competencyAr: BD_COMPETENCY_AR.pipeline_prioritization,
        questionEn: "This week's time won't cover everything. Your ordering?",
        optionsEn: [
          "Close the two Egyptian clients first (closest to revenue), send the Saudi lead a discovery call to qualify instead of a rushed quote, and attend the conference only if it doesn't hit the first two",
          "Postpone the conference and split time between the Saudi and Egyptian deals",
          "Focus all the time on the Saudi deal — it's the biggest",
          "Split my time equally across the three",
        ],
        rationalesEn: [
          "Nearest revenue first + qualify before investing time",
          "Partially sound, but the Saudi lead is still unqualified",
          "An unqualified deal just consumed your week",
          "Splitting equally is not a strategy",
        ],
      },
      {
        competencyKey: "discovery_needs",
        competencyAr: BD_COMPETENCY_AR.discovery_needs,
        questionEn:
          "On the discovery call it emerges: the factory loses money from unplanned downtime, but the DT manager has concluded they need \"an AI chatbot so operators can ask about faults\". Your take?",
        optionsEn: [
          "Use his language: the chatbot could be an interface, but steer the discussion to the real problem — cutting downtime with smarter maintenance scheduling — and propose a workshop with the operations team",
          "Sell him both: the chatbot plus an optimization module",
          "Tell him frankly the chatbot won't solve anything and the idea is superficial",
          "Agree to the chatbot — the client wants it",
        ],
        rationalesEn: [
          "Reframes to the real problem without breaking the champion",
          "A middle path that inflates scope and postpones the real conversation",
          "Right content, catastrophic delivery",
          "Selling what doesn't solve the problem = churn",
        ],
      },
      {
        competencyKey: "objection_handling",
        competencyAr: BD_COMPETENCY_AR.objection_handling,
        questionEn:
          "The CFO joins the final meeting and says: \"A big global company offered us a lower price, and you're a small company — why should I take the risk with you?\"",
        optionsEn: [
          "Ask first what exactly the other offer covers, then anchor on outcomes: specialized delivery, speed, direct access to our team — and propose a limited first phase to prove the value",
          "Say big companies send juniors and their projects fail",
          "Ask for time and go back to management",
          "Lower the price to compete",
        ],
        rationalesEn: [
          "Examine the comparison + value-vs-price battle + de-risk via a pilot",
          "Attacking the competitor burns credibility",
          "The decision moment passed — this objection was predictable",
          "Caving to an unverified anchor",
        ],
      },
    ],
  },
  {
    scenario_id: "BD-S2",
    titleEn: "Scenario Two — The At-Risk Account and the Expansion",
    introEn:
      "A current client (a retail chain) renews in two months. Actual platform usage dropped 40% over the last 3 months, and your champion there resigned two weeks ago. At the same time, your management needs to announce Gulf expansion and asked you for a Bahrain market-entry plan.",
    stages: [
      {
        competencyKey: "account_management",
        competencyAr: BD_COMPETENCY_AR.account_management,
        questionEn: "What is your first move with the retail client?",
        optionsEn: [
          "Request a business review meeting with senior management now: present the achieved ROI in their numbers, document why usage dropped, and build a relationship with a new champion before renewal season",
          "Contact the resigned champion to learn what happened inside",
          "Send a satisfaction-survey follow-up email",
          "Wait until close to renewal and offer a discounted price",
        ],
        rationalesEn: [
          "Proactive: value story + diagnosis + rebuilding the champion",
          "A smart information source, but not a substitute for direct action",
          "Weak against three loud risk signals",
          "A discount doesn't fix a usage problem",
        ],
      },
      {
        competencyKey: "adoption_value",
        competencyAr: BD_COMPETENCY_AR.adoption_value,
        questionEn:
          "You discover usage dropped because the new operations manager moved the team back to Excel \"because he's used to it\". Your move?",
        optionsEn: [
          "Meet him on his own ground: acknowledge what Excel gives him, arrange focused training that ties the platform to his personal KPIs — and make his success the success story",
          "Ask your product team to add an Excel-export feature",
          "Escalate to his manager that the team isn't using the platform",
          "Treat it as their internal problem, not yours",
        ],
        rationalesEn: [
          "Personal resistance dissolves via personal benefit",
          "Practical, but entrenches the Excel retreat",
          "You won the point and lost the real decision-maker",
          "Low usage = no renewal = very much your problem",
        ],
      },
      {
        competencyKey: "market_entry",
        competencyAr: BD_COMPETENCY_AR.market_entry,
        questionEn: "The Bahrain entry plan — which path do you start with?",
        optionsEn: [
          "Start with named accounts and relationships: 5–10 targeted accounts in sectors where we hold references (industry/logistics), work through a local partner or chamber of commerce, and approach with our Egyptian references",
          "Attend Bahrain's biggest tech exhibition and gauge reactions",
          "Open an office and hire a local sales team immediately",
          "A paid ads + SEO campaign for the Bahraini market",
        ],
        rationalesEn: [
          "Named accounts + provable references + local access",
          "A data point, not a plan",
          "Fixed cost before any proven demand",
          "Enterprise deals don't come from ads",
        ],
      },
      {
        competencyKey: "forecasting",
        competencyAr: BD_COMPETENCY_AR.forecasting,
        questionEn: "Management asks: \"What can we commit to investors about Bahrain in year one?\" Your answer?",
        optionsEn: [
          "Commit to staged indicators: qualified meetings, signed pilots, and one referenceable paying client — clarify that year-one revenue is modest by the nature of the sales cycle, and give a range built on the actual pipeline",
          "Give the average numbers of similar companies in the region",
          "Refuse to give any numbers because the market is new",
          "Give an ambitious sales number to excite the investors",
        ],
        rationalesEn: [
          "Verifiable indicators + candor + a range",
          "A reasonable reference, but blurry and detached from our capacity",
          "Over-caution erodes confidence",
          "A number without a basis = a debt on the company",
        ],
      },
    ],
  },
];

export const BD_NEW: NewScenario[] = [
  {
    scenario_id: "BD-S3",
    title: { en: "Scenario Three — The Free Pilot Trap", ar: "السيناريو الثالث — فخ البايلوت المجاني" },
    intro: {
      en: "A well-known logistics company asks for a 3-month free pilot 'to evaluate before purchasing', involving real integration work from your side. Your team can only run one pilot at a time; a smaller paying client also wants a paid proof-of-concept this quarter. The logistics contact is a mid-level innovation officer.",
      ar: "شركة لوجستيات معروفة طلبت بايلوت مجاني 3 شهور \"للتقييم قبل الشراء\"، وفيه شغل تكامل حقيقي من فريقك. فريقك يقدر يشغّل بايلوت واحد بس في نفس الوقت؛ وعميل أصغر دافع عايز POC مدفوع نفس الربع. جهة الاتصال في شركة اللوجستيات موظف ابتكار في منتصف السلم الإداري.",
    },
    stages: [
      {
        competencyKey: "deal_qualification",
        competency: { en: "Deal Qualification", ar: BD_COMPETENCY_AR.deal_qualification },
        q: { en: "Before agreeing to any free pilot, what do you need to establish?", ar: "قبل الموافقة على أي بايلوت مجاني، لازم تتأكد من إيه؟" },
        options: [
          { en: "Exit criteria and sponsorship: who signs the purchase if the pilot succeeds, what measurable success looks like, and a pre-agreed commercial path — otherwise it's free consulting", ar: "معايير الخروج والرعاية: مين بيوقّع الشراء لو البايلوت نجح، وإيه النجاح القابل للقياس، ومسار تجاري متفق عليه مسبقًا — غير كده فهو استشارة مجانية", score: 3, ren: "Pilot-to-purchase must be pre-wired", rar: "البايلوت لازم يكون موصول بالشراء مسبقًا" },
          { en: "How much the integration will cost your team", ar: "تكلفة التكامل على فريقك", score: 2, ren: "Necessary but secondary to sponsorship", rar: "مهم لكنه تالي للرعاية" },
          { en: "Whether the logo is worth it for marketing", ar: "هل اللوجو يستاهل تسويقيًا", score: 1, ren: "Logo-chasing is how pilots die", rar: "الجري ورا اللوجو بيقتل البايلوتات" },
          { en: "How fast you can start to show flexibility", ar: "أسرع بداية ممكنة لإظهار المرونة", score: 0, ren: "Speed into an unqualified pilot", rar: "سرعة نحو بايلوت غير مؤهل" },
        ],
      },
      {
        competencyKey: "pipeline_prioritization",
        competency: { en: "Pipeline Prioritization", ar: BD_COMPETENCY_AR.pipeline_prioritization },
        q: { en: "One pilot slot, two candidates: the free big-logo pilot vs the smaller paid POC. You…", ar: "مكان واحد للبايلوت وقدامك اتنين: المجاني بتاع اللوجو الكبير ولا الـ POC المدفوع الأصغر. أنت…" },
        options: [
          { en: "Run the paid POC now (committed buyer, revenue, reference), and give the logistics company a scoped paid-pilot offer with clear success criteria — if they're serious, they'll engage", ar: "أشغّل الـ POC المدفوع دلوقتي (مشترٍ ملتزم وإيراد ومرجع)، وأقدّم لشركة اللوجستيات عرض بايلوت مدفوع محدود بمعايير نجاح — لو جادين هيتجاوبوا", score: 3, ren: "Payment is the strongest qualification signal", rar: "الدفع أقوى إشارة جدية" },
          { en: "Run the free pilot — the big logo unlocks the market", ar: "أشغّل المجاني — اللوجو الكبير بيفتح السوق", score: 1, ren: "Maybe, but at the cost of real revenue", rar: "ممكن، لكن على حساب إيراد حقيقي" },
          { en: "Try to run both with a stretched team", ar: "أحاول أشغّل الاتنين بفريق مشدود", score: 1, ren: "Two mediocre pilots < one great one", rar: "بايلوتين نص نص أسوأ من واحد ممتاز" },
          { en: "Delay both until next quarter to decide calmly", ar: "أأجل الاتنين للربع الجاي عشان أقرر بهدوء", score: 0, ren: "Deciding slowly loses both", rar: "التأجيل بيخسر الاتنين" },
        ],
      },
      {
        competencyKey: "discovery_needs",
        competency: { en: "Discovery & Needs Analysis", ar: BD_COMPETENCY_AR.discovery_needs },
        q: { en: "In discovery, the innovation officer can't name a metric the pilot should move. What do you do?", ar: "في الاستكشاف، موظف الابتكار مش قادر يسمّي مقياس واحد المفروض البايلوت يحركه. تعمل إيه؟" },
        options: [
          { en: "Facilitate: ask what leadership complains about most, translate it into 2–3 measurable outcomes, and validate them with the operations owner before any pilot", ar: "أسهّل الوصول: أسأل إيه أكتر حاجة الإدارة بتشتكي منها، وأترجمها لـ 2–3 نتائج قابلة للقياس، وأتحقق منها مع مسؤول التشغيل قبل أي بايلوت", score: 3, ren: "No metric, no pilot — help them find it", rar: "مفيش مقياس مفيش بايلوت — ساعدهم يلاقوه" },
          { en: "Propose your standard KPIs from other clients", ar: "أقترح KPIs القياسية من عملاء تانيين", score: 2, ren: "A starting point, but unvalidated locally", rar: "بداية لكن غير متحقق منها محليًا" },
          { en: "Proceed anyway — metrics can come later", ar: "أكمل عادي — المقاييس تيجي بعدين", score: 0, ren: "Unmeasurable pilots never convert", rar: "بايلوت بلا قياس لا يتحول لصفقة" },
          { en: "End the conversation — he's not a serious buyer", ar: "أنهي الحوار — ده مش مشترٍ جاد", score: 1, ren: "He may still open the door; guide, don't dump", rar: "ممكن يفتح الباب؛ وجّهه بدل ما ترميه" },
        ],
      },
      {
        competencyKey: "objection_handling",
        competency: { en: "Objection Handling", ar: BD_COMPETENCY_AR.objection_handling },
        q: { en: "'Your competitor offered the pilot completely free. Why should we pay you?'", ar: "\"منافسكم عرض البايلوت ببلاش خالص. ليه ندفعلكم؟\"" },
        options: [
          { en: "Reframe: a paid pilot buys committed resources, an executive review cadence, and contractual success criteria — free pilots get free attention; then hold the line on structure while flexing on size", ar: "أعيد التأطير: البايلوت المدفوع بيشتري موارد ملتزمة وإيقاع مراجعة تنفيذي ومعايير نجاح تعاقدية — المجاني بياخد اهتمام مجاني؛ وأثبت على الهيكل مع مرونة في الحجم", score: 3, ren: "Sell the commitment, not the hours", rar: "بيع الالتزام لا الساعات" },
          { en: "Match the competitor: free, to stay in the race", ar: "أساوي المنافس: ببلاش عشان نفضل في السباق", score: 1, ren: "Race to the bottom", rar: "سباق نحو القاع" },
          { en: "Warn them the competitor's free pilot will fail", ar: "أحذرهم إن بايلوت المنافس المجاني هيفشل", score: 0, ren: "Attacking competitors reads as fear", rar: "مهاجمة المنافس تُقرأ خوفًا" },
          { en: "Offer 50% off the pilot as a compromise", ar: "أقدّم خصم 50% على البايلوت كحل وسط", score: 2, ren: "Preserves paid principle, discounts too fast", rar: "يحافظ على مبدأ الدفع لكن الخصم متسرع" },
        ],
      },
    ],
  },
  {
    scenario_id: "BD-S4",
    title: { en: "Scenario Four — The Sleeping Channel Partner", ar: "السيناريو الرابع — الشريك النايم" },
    intro: {
      en: "Eight months ago you signed a reseller partner in the UAE with exclusivity for 12 months. They've delivered one small deal and sat on six inbound leads you forwarded. Their CEO is personally close to your CEO. A direct enterprise prospect from Dubai just contacted you asking to buy without the partner.",
      ar: "من 8 شهور وقّعتوا مع شريك إعادة بيع في الإمارات بحصرية 12 شهر. جاب صفقة واحدة صغيرة وركن على 6 leads واردة حوّلتها له. رئيسه التنفيذي قريب شخصيًا من رئيسك التنفيذي. ودلوقتي عميل enterprise مباشر من دبي اتواصل معاك عايز يشتري من غير الشريك.",
    },
    stages: [
      {
        competencyKey: "account_management",
        competency: { en: "Partner/Account Management", ar: BD_COMPETENCY_AR.account_management },
        q: { en: "Your first structural move with the partner?", ar: "أول تحرك هيكلي مع الشريك؟" },
        options: [
          { en: "A formal QBR with data: lead-by-lead disposition, pipeline commitments per quarter, and agreed consequences (loss of exclusivity) if targets are missed — documented", ar: "مراجعة أعمال ربع سنوية رسمية بالبيانات: مصير كل lead، والتزامات pipeline لكل ربع، وعواقب متفق عليها (فقدان الحصرية) عند الإخفاق — موثقة", score: 3, ren: "Performance conversation with teeth", rar: "حوار أداء بعواقب حقيقية" },
          { en: "Ask your CEO to raise it casually with their CEO", ar: "أطلب من رئيسك يفتحها ودّيًا مع رئيسهم", score: 1, ren: "Relationship channel before the data channel", rar: "قناة العلاقات قبل قناة البيانات" },
          { en: "Quietly stop forwarding new leads to them", ar: "أبطّل أحوّلهم leads جديدة في صمت", score: 1, ren: "Silent breach of your own deal", rar: "إخلال صامت باتفاقك أنت" },
          { en: "Terminate the partnership for non-performance now", ar: "أنهي الشراكة فورًا لعدم الأداء", score: 0, ren: "Check the contract and politics first", rar: "راجع العقد والسياسة الأول" },
        ],
      },
      {
        competencyKey: "adoption_value",
        competency: { en: "Partner Enablement & Value", ar: BD_COMPETENCY_AR.adoption_value },
        q: { en: "Digging in, the partner's salespeople don't understand your product enough to pitch it. You…", ar: "بالبحث، مندوبي الشريك مش فاهمين المنتج كفاية يبيعوه. أنت…" },
        options: [
          { en: "Run enablement tied to money: certification training, co-selling on the next two deals, ready-made pitch assets — and make partner margin conditional on certified reps", ar: "أعمل تمكين مربوط بالفلوس: تدريب معتمد، وبيع مشترك في أول صفقتين، ومواد بيع جاهزة — وهامش الشريك مشروط بمندوبين معتمدين", score: 3, ren: "Enable + incentivize, not just train", rar: "تمكين وتحفيز مش تدريب وبس" },
          { en: "Send them the product documentation again", ar: "أبعتلهم وثائق المنتج تاني", score: 0, ren: "Documents don't sell", rar: "الوثائق مش بتبيع" },
          { en: "Sell directly yourself in the UAE from now on", ar: "أبيع مباشرة بنفسي في الإمارات من دلوقتي", score: 1, ren: "May violate exclusivity; fixes nothing", rar: "قد يخالف الحصرية ولا يصلح شيئًا" },
          { en: "Offer a one-off webinar for their team", ar: "أعمل ويبينار واحد لفريقهم", score: 1, ren: "One touch doesn't build capability", rar: "لمسة واحدة لا تبني قدرة" },
        ],
      },
      {
        competencyKey: "market_entry",
        competency: { en: "Market Entry Strategy", ar: BD_COMPETENCY_AR.market_entry },
        q: { en: "The direct Dubai enterprise prospect wants to buy without the partner. Under exclusivity, you…", ar: "عميل دبي المباشر عايز يشتري من غير الشريك. في ظل الحصرية، أنت…" },
        options: [
          { en: "Check the exclusivity terms, then structure it inside the agreement: you lead the deal with the partner in a defined fulfillment role — protecting the relationship AND the revenue", ar: "أراجع بنود الحصرية، وبعدين أهيكل الصفقة داخل الاتفاق: أنا أقود الصفقة والشريك في دور تنفيذ محدد — حماية للعلاقة والإيراد معًا", score: 3, ren: "Deal inside the contract, not around it", rar: "صفقة داخل العقد لا حوله" },
          { en: "Take the deal directly and quietly", ar: "آخد الصفقة مباشرة وفي هدوء", score: 0, ren: "Contract breach with a friendly CEO watching", rar: "خرق عقد ورئيسهم قريب من رئيسك" },
          { en: "Hand the lead to the sleeping partner as-is", ar: "أسلّم الـ lead للشريك النايم زي ما هو", score: 1, ren: "Feeding a proven bottleneck", rar: "تغذية عنق زجاجة مثبت" },
          { en: "Ask the client to wait until exclusivity expires", ar: "أطلب من العميل يستنى انتهاء الحصرية", score: 0, ren: "Clients don't wait four months", rar: "العملاء لا ينتظرون 4 شهور" },
        ],
      },
      {
        competencyKey: "forecasting",
        competency: { en: "Forecasting & Commitment", ar: BD_COMPETENCY_AR.forecasting },
        q: { en: "Your CEO asks whether to renew the partner's exclusivity in 4 months. Your recommendation?", ar: "رئيسك بيسأل: نجدد حصرية الشريك بعد 4 شهور؟ توصيتك؟" },
        options: [
          { en: "Make it conditional and data-driven: renewal only if the agreed QBR targets are hit; otherwise convert to non-exclusive — and present the lead-disposition data, not opinions", ar: "أخليها مشروطة وقائمة على البيانات: التجديد فقط لو أهداف المراجعة الربع سنوية اتحققت؛ وإلا نحوّل لغير حصري — وأعرض بيانات مصير الـ leads مش آراء", score: 3, ren: "Contracts follow evidence", rar: "العقود تتبع الدليل" },
          { en: "Renew — the CEOs' relationship matters more", ar: "نجدد — علاقة الرؤساء أهم", score: 0, ren: "Friendship as a business model", rar: "الصداقة كنموذج عمل" },
          { en: "Don't renew, regardless of the next 4 months", ar: "منجددش مهما حصل في الـ 4 شهور", score: 1, ren: "Pre-judging ignores possible recovery", rar: "حكم مسبق يتجاهل احتمال التحسن" },
          { en: "Defer the decision to the partner's plans", ar: "أسيب القرار على خطط الشريك", score: 1, ren: "Plans aren't performance", rar: "الخطط مش أداء" },
        ],
      },
    ],
  },
  {
    scenario_id: "BD-S5",
    title: { en: "Scenario Five — The Rigged RFP", ar: "السيناريو الخامس — المناقصة المفصّلة" },
    intro: {
      en: "A government-affiliated company issues an RFP that fits your platform — but three requirements read as copied from a competitor's brochure, the timeline is 10 days, and the evaluation weights price at 60%. Your team estimates 80 hours to respond properly. Procurement refuses calls and accepts only written questions.",
      ar: "شركة تابعة لجهة حكومية طرحت مناقصة مناسبة لمنصتك — لكن 3 اشتراطات شكلها منقول من بروشور منافس، والمهلة 10 أيام، وتقييم السعر وزنه 60%. فريقك قدّر الرد المحترم بـ 80 ساعة شغل. والمشتريات رافضة المكالمات وبتقبل أسئلة مكتوبة فقط.",
    },
    stages: [
      {
        competencyKey: "deal_qualification",
        competency: { en: "Deal Qualification", ar: BD_COMPETENCY_AR.deal_qualification },
        q: { en: "Bid or no-bid — what drives the decision?", ar: "نشارك ولا لأ — إيه اللي يحسم القرار؟" },
        options: [
          { en: "Test winnability: submit written questions probing the copied requirements; if they won't budge or clarify, it's likely wired — no-bid and save the 80 hours", ar: "أختبر قابلية الفوز: أقدّم أسئلة مكتوبة تفحص الاشتراطات المنقولة؛ لو مفيش تعديل أو توضيح فهي غالبًا مفصّلة — ننسحب ونوفر الـ 80 ساعة", score: 3, ren: "Qualify the RFP itself before investing", rar: "أهّل المناقصة نفسها قبل الاستثمار" },
          { en: "Bid anyway — government logos open doors", ar: "نشارك في كل الأحوال — اللوجو الحكومي بيفتح أبواب", score: 1, ren: "80 hours to be column fodder", rar: "80 ساعة عشان تكون رقم في المقارنة" },
          { en: "No-bid immediately — it smells rigged", ar: "ننسحب فورًا — ريحتها مفصّلة", score: 2, ren: "Probably right, but test before walking", rar: "غالبًا صح لكن اختبر قبل الانسحاب" },
          { en: "Bid at a loss-making price to win at 60% weight", ar: "نسعّر بخسارة عشان نكسب وزن الـ 60%", score: 0, ren: "Winning unprofitably is losing", rar: "الفوز الخاسر خسارة" },
        ],
      },
      {
        competencyKey: "pipeline_prioritization",
        competency: { en: "Pipeline Prioritization", ar: BD_COMPETENCY_AR.pipeline_prioritization },
        q: { en: "If you bid, the 80 hours comes out of active deals. How do you decide?", ar: "لو شاركتوا، الـ 80 ساعة هتيجي من صفقات نشطة. تقرر إزاي؟" },
        options: [
          { en: "Expected value: probability-weight the RFP against the revenue at risk in current deals; only bid if EV clearly wins, and cap the response effort with reusable content", ar: "بالقيمة المتوقعة: أوزن احتمالية المناقصة مقابل الإيراد المهدد في الصفقات الحالية؛ نشارك فقط لو القيمة المتوقعة كاسبة بوضوح، مع سقف مجهود ومحتوى قابل لإعادة الاستخدام", score: 3, ren: "EV math beats excitement", rar: "حساب القيمة المتوقعة يغلب الحماس" },
          { en: "Pull the whole team onto the RFP for 10 days", ar: "أسحب الفريق كله على المناقصة 10 أيام", score: 0, ren: "Current customers fund the company", rar: "العملاء الحاليون هم اللي بيموّلوا الشركة" },
          { en: "Respond with a thin, templated proposal", ar: "أرد بعرض شكلي من قوالب جاهزة", score: 1, ren: "Reputation cost with a government body", rar: "تكلفة سمعة مع جهة حكومية" },
          { en: "Outsource the RFP writing to a freelancer", ar: "أسند كتابة المناقصة لمستقل خارجي", score: 1, ren: "Domain knowledge doesn't outsource in 10 days", rar: "المعرفة بالمنتج لا تُسند في 10 أيام" },
        ],
      },
      {
        competencyKey: "discovery_needs",
        competency: { en: "Discovery & Needs Analysis", ar: BD_COMPETENCY_AR.discovery_needs },
        q: { en: "Written questions only. Which single question yields the most signal?", ar: "أسئلة مكتوبة فقط. إيه أكتر سؤال واحد يجيب معلومة حاسمة؟" },
        options: [
          { en: "'Would the buyer accept functionally equivalent approaches to requirements 4/7/9, evaluated on outcomes?' — the answer reveals whether the spec is negotiable or wired", ar: "\"هل تقبل الجهة حلولًا مكافئة وظيفيًا للاشتراطات 4/7/9 على أساس النتائج؟\" — الرد بيكشف هل الكراسة قابلة للنقاش ولا مفصّلة", score: 3, ren: "One question, maximum signal", rar: "سؤال واحد بأقصى معلومة" },
          { en: "'Can the deadline be extended two weeks?'", ar: "\"هل يمكن مد المهلة أسبوعين؟\"", score: 2, ren: "Useful but doesn't test the wiring", rar: "مفيد لكنه لا يختبر التفصيل" },
          { en: "'What budget is allocated to this project?'", ar: "\"إيه الميزانية المخصصة للمشروع؟\"", score: 1, ren: "Rarely answered in public RFPs", rar: "نادرًا ما يُجاب في المناقصات" },
          { en: "'Which competitors are participating?'", ar: "\"مين المنافسين المشاركين؟\"", score: 0, ren: "Will never be answered", rar: "مش هيتجاوب أبدًا" },
        ],
      },
      {
        competencyKey: "objection_handling",
        competency: { en: "Objection Handling", ar: BD_COMPETENCY_AR.objection_handling },
        q: { en: "You reach the final round. Procurement demands a 30% discount 'to match budget'. You…", ar: "وصلتوا للمرحلة النهائية. المشتريات طلبت خصم 30% \"عشان الميزانية\". أنت…" },
        options: [
          { en: "Trade, don't give: reduce scope (phases, fewer sites, shorter SLA) to meet their number, or hold price with added payment-term flexibility — a naked 30% resets your price floor forever", ar: "أقايض ولا أمنح: تقليل النطاق (مراحل، مواقع أقل، SLA أقصر) للوصول لرقمهم، أو تثبيت السعر بمرونة في شروط السداد — خصم 30% مجاني بيكسر أرضية سعرك للأبد", score: 3, ren: "Concessions must buy something", rar: "التنازل لازم يشتري مقابل" },
          { en: "Give 30% — government references are priceless", ar: "أمنح الـ 30% — المرجع الحكومي لا يقدر بثمن", score: 1, ren: "Priceless things shouldn't cost 30%", rar: "اللي لا يقدر بثمن مش المفروض يكلف 30%" },
          { en: "Walk away on principle", ar: "أنسحب من حيث المبدأ", score: 1, ren: "Trading was still possible", rar: "كانت لسه فيه مساحة مقايضة" },
          { en: "Give 15% now and hide 15% in year-2 fees", ar: "أمنح 15% وأخبي 15% في رسوم السنة التانية", score: 0, ren: "Hidden pricing detonates at renewal", rar: "التسعير المخفي بينفجر عند التجديد" },
        ],
      },
    ],
  },
  {
    scenario_id: "BD-S6",
    title: { en: "Scenario Six — The Renewal Cliff", ar: "السيناريو السادس — جرف التجديدات" },
    intro: {
      en: "Three of your top five accounts renew in the same month (35% of annual revenue). Account A's usage is healthy but they were acquired by a group with its own preferred vendor. Account B is healthy and expanding. Account C's new CFO ordered a cost review of all software. You also owe the board a next-year revenue commitment this week.",
      ar: "تلاتة من أكبر خمس حسابات عندك بيجددوا في نفس الشهر (35% من إيراد السنة). الحساب A استخدامه ممتاز لكن الشركة اتشترت من مجموعة عندها مورد مفضّل. الحساب B سليم وبيتوسع. الحساب C فيه CFO جديد أمر بمراجعة تكلفة كل السوفتوير. ومطلوب منك التزام إيراد السنة الجاية للمجلس الأسبوع ده.",
    },
    stages: [
      {
        competencyKey: "account_management",
        competency: { en: "Account Management", ar: BD_COMPETENCY_AR.account_management },
        q: { en: "Where does your personal time go first this month?", ar: "وقتك الشخصي يروح فين الأول الشهر ده؟" },
        options: [
          { en: "Account A: the acquisition is the biggest single risk — map the new group's decision-makers, quantify switching costs, and get an executive meeting with the acquirer's IT leadership", ar: "الحساب A: الاستحواذ هو أكبر خطر منفرد — أرسم خريطة صنّاع القرار في المجموعة الجديدة، وأحسب تكلفة التبديل بأرقامهم، وأجيب اجتماع تنفيذي مع قيادة الـ IT عند المستحوِذ", score: 3, ren: "Highest-risk, highest-revenue first", rar: "الأعلى خطرًا وإيرادًا أولًا" },
          { en: "Account B: strengthen the healthy one and upsell", ar: "الحساب B: أقوّي السليم وأزود البيع", score: 1, ren: "Comfortable, not critical", rar: "مريح لكنه مش الحرج" },
          { en: "Account C: CFOs kill deals fastest", ar: "الحساب C: الـ CFO بيقتل الصفقات أسرع", score: 2, ren: "Real risk, but a cost review is fightable with ROI", rar: "خطر حقيقي لكن مراجعة التكلفة تُقاوم بالـ ROI" },
          { en: "Split time equally across the three", ar: "أقسم الوقت بالتساوي على التلاتة", score: 1, ren: "Equal effort ≠ equal risk", rar: "الجهد المتساوي لا يساوي الخطر المتساوي" },
        ],
      },
      {
        competencyKey: "adoption_value",
        competency: { en: "Value Realization", ar: BD_COMPETENCY_AR.adoption_value },
        q: { en: "For Account C's cost review, your strongest artifact is…", ar: "لمراجعة تكلفة الحساب C، أقوى ورقة في إيدك هي…" },
        options: [
          { en: "A one-page ROI statement in THEIR numbers: hours saved, error reduction, revenue enabled — co-signed by their operations lead who uses the platform daily", ar: "صفحة ROI واحدة بأرقامهم هم: ساعات موفّرة، وأخطاء اتقللت، وإيراد اتفتح — بتوقيع مشترك من مسؤول التشغيل عندهم اللي بيستخدم المنصة يوميًا", score: 3, ren: "Internal champion + their data beats any deck", rar: "بطل داخلي + بياناتهم أقوى من أي عرض" },
          { en: "Your standard case-study deck", ar: "عرض دراسات الحالة القياسي بتاعك", score: 1, ren: "Other people's ROI is not their ROI", rar: "عائد غيرهم مش عائدهم" },
          { en: "A preemptive 20% renewal discount", ar: "خصم استباقي 20% على التجديد", score: 1, ren: "Concedes before the review even asks", rar: "تنازل قبل ما المراجعة تطلب" },
          { en: "A letter from your CEO about partnership", ar: "خطاب من رئيسك التنفيذي عن الشراكة", score: 0, ren: "Sentiment doesn't survive cost reviews", rar: "المشاعر لا تصمد أمام مراجعات التكلفة" },
        ],
      },
      {
        competencyKey: "market_entry",
        competency: { en: "Expansion Strategy", ar: BD_COMPETENCY_AR.market_entry },
        q: { en: "Account B's parent company has 4 sister companies in KSA. Best expansion motion?", ar: "الشركة الأم للحساب B عندها 4 شركات شقيقة في السعودية. إيه أفضل حركة توسع؟" },
        options: [
          { en: "Engineer an internal referral: have B's sponsor present their results at the group level, then request warm introductions with a group-wide framework offer", ar: "أهندس ترشيح داخلي: أخلي راعي الحساب B يعرض نتايجهم على مستوى المجموعة، وبعدين أطلب تعريفات دافئة بعرض إطاري على مستوى المجموعة", score: 3, ren: "Internal proof travels better than sales calls", rar: "الدليل الداخلي بينتقل أفضل من مكالمات البيع" },
          { en: "Cold-email the 4 sister companies directly", ar: "أبعت إيميلات باردة للـ 4 شركات مباشرة", score: 1, ren: "Ignores the warm asset you own", rar: "تجاهل الأصل الدافئ اللي عندك" },
          { en: "Wait until B's renewal closes to avoid risk", ar: "أستنى تجديد B يقفل الأول لتجنب الخطر", score: 2, ren: "Cautious; loses a quarter of momentum", rar: "حذر لكنه يخسر ربع سنة زخم" },
          { en: "Hire a KSA salesperson to chase them", ar: "أعين مندوب في السعودية يجري وراهم", score: 1, ren: "Headcount before motion is backwards", rar: "توظيف قبل إثبات الحركة معكوس" },
        ],
      },
      {
        competencyKey: "forecasting",
        competency: { en: "Forecasting & Commitment", ar: BD_COMPETENCY_AR.forecasting },
        q: { en: "The board wants one number for next year. With 35% of revenue renewing in one month, you present…", ar: "المجلس عايز رقم واحد للسنة الجاية. ومع 35% من الإيراد بيتجدد في شهر واحد، تعرض إيه؟" },
        options: [
          { en: "A probability-weighted range with the renewal cliff explicit: base/likely/best cases per account with mitigation actions — and commit to the base case only", ar: "نطاق مرجّح بالاحتمالات مع إظهار جرف التجديدات: سيناريو أساسي/مرجّح/أفضل لكل حساب مع إجراءات تخفيف — والتزامي يكون بالسيناريو الأساسي فقط", score: 3, ren: "Commit to what survives the worst month", rar: "التزم بما يصمد في أسوأ شهر" },
          { en: "Last year's number plus 30% growth", ar: "رقم السنة اللي فاتت + نمو 30%", score: 0, ren: "Growth theater over a cliff", rar: "مسرحية نمو فوق جرف" },
          { en: "The best case — boards reward ambition", ar: "أفضل سيناريو — المجالس بتكافئ الطموح", score: 0, ren: "Ambition unpaid becomes a credibility debt", rar: "الطموح غير المسدد دين مصداقية" },
          { en: "Refuse to commit until the renewals close", ar: "أرفض الالتزام لحد ما التجديدات تقفل", score: 1, ren: "Boards need planning numbers now", rar: "المجلس محتاج رقم تخطيط دلوقتي" },
        ],
      },
    ],
  },
];
