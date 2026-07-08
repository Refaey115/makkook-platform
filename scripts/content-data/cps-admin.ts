// Admin (Administrative Head — HR + Finance) CPS scenarios.
// - EN_OVERLAY: English translations for the two SOURCE scenarios (Arabic comes
//   byte-exact from content/source/makkook_cps_source.json, merged by index).
// - NEW_SCENARIOS: four additional scenarios authored bilingually in the same
//   style (options best→worst here; the runner shuffles per render).
// 8 competencies × 3 stages each across the 6 scenarios → the report radar.

export interface SourceStageEn {
  competencyKey: string;
  competencyAr: string;
  questionEn: string; // ignored for parameterized stages (template overlay below)
  optionsEn: string[]; // by source option order
  rationalesEn: string[];
  /** For PARAMETERIZED_NUMERIC stages: EN question template + unit labels. */
  templateEn?: string;
  unit?: { en: string; ar: string };
}
export interface SourceScenarioEn {
  scenario_id: string;
  titleEn: string;
  introEn: string;
  stages: SourceStageEn[];
}

export interface NewStage {
  competencyKey: string;
  competency: { en: string; ar: string };
  q: { en: string; ar: string };
  options: { en: string; ar: string; score: number; ren: string; rar: string }[];
}
export interface NewScenario {
  scenario_id: string;
  title: { en: string; ar: string };
  intro: { en: string; ar: string };
  stages: NewStage[];
}

export const ADMIN_COMPETENCY_AR: Record<string, string> = {
  prioritization: "ترتيب الأولويات والتفويض",
  financial_accuracy: "الدقة المالية",
  process_thinking: "التفكير في الإجراءات",
  hr_judgment: "حكم الموارد البشرية والسرية",
  vendor_negotiation: "إدارة الموردين والتفاوض",
  financial_red_flags: "إشارات الخطر المالية",
  incident_response: "التعامل مع حوادث السرية",
  policy_prevention: "تصميم السياسات والوقاية",
};

export const ADMIN_EN_OVERLAY: SourceScenarioEn[] = [
  {
    scenario_id: "ADMIN-S1",
    titleEn: "Scenario One — Sunday Morning",
    introEn:
      "It's 9 AM. All at once: (1) the payroll file has errors and the accountant who prepared it is out until 12; (2) a Gulf client arrives at 11 and the meeting-room AC just broke; (3) an operations employee sent an angry message that a colleague is taking credit for her work and wants an urgent meeting; (4) the external tax accountant needs missing documents for tomorrow's filing.",
    stages: [
      {
        competencyKey: "prioritization",
        competencyAr: ADMIN_COMPETENCY_AR.prioritization,
        questionEn: "What is the FIRST practical thing you do?",
        optionsEn: [
          "Delegate in parallel: assign someone to chase the AC fix and prepare a backup room, start on the payroll file myself, and give the upset employee a time slot after noon",
          "Fix the whole payroll file myself right now, then look at everything else",
          "Meet the angry employee first",
          "Prepare the tax documents first",
        ],
        rationalesEn: [
          "Parallel delegation while keeping the highest-risk task",
          "Right priority, but single-threaded execution",
          "Empathy matters, but the sequencing is wrong",
          "It's due tomorrow — mis-prioritization",
        ],
      },
      {
        competencyKey: "financial_accuracy",
        competencyAr: ADMIN_COMPETENCY_AR.financial_accuracy,
        questionEn: "",
        optionsEn: ["", "", "", ""],
        rationalesEn: [
          "Corrects all three errors",
          "Two of three — missed the double-deducted advance",
          "Only one error corrected",
          "Deduction directions reversed",
        ],
        templateEn:
          "The payroll file has 3 errors: (1) an employee's net pay is missing {E1} EGP; (2) a duplicated line worth {DUP} EGP was entered twice; (3) a {ADV} EGP advance was deducted twice. The current file total is {BASE} EGP. What is the correct total?",
        unit: { en: "EGP", ar: "ج" },
      },
      {
        competencyKey: "process_thinking",
        competencyAr: ADMIN_COMPETENCY_AR.process_thinking,
        questionEn:
          "This is the fourth payroll error in six months. The cause: edits are entered manually in Excel, then re-entered manually by a second person for the bank. After fixing today's file, what do you do?",
        optionsEn: [
          "Redesign the process: one source of truth for the data plus an automated pre-export check, and kill the double manual entry",
          "Require every edit to be reviewed by two people before sending",
          "Ask to buy a new HR system immediately",
          "Warn the team firmly and log the incident in their files",
        ],
        rationalesEn: [
          "Root cause — the problem is the process, not the people",
          "Manual fix for a manual process",
          "Jumping to the expensive fix before fixing the process",
          "Blame, not process",
        ],
      },
      {
        competencyKey: "hr_judgment",
        competencyAr: ADMIN_COMPETENCY_AR.hr_judgment,
        questionEn:
          "In the employee meeting: the accused colleague is close to her direct manager, and she says: \"If you don't act, I'll resign — and I know his salary is higher than mine anyway.\" How do you respond?",
        optionsEn: [
          "Separate the threads: open a fact-based review of the credit issue with management above her manager, make clear that salary comparisons are confidential, and that no decisions are made under threat",
          "Accept her resignation on the spot — I don't negotiate under threats — without opening any review",
          "Refer the matter to her direct manager to resolve with the team",
          "Reassure her that her salary will be adjusted so she calms down",
        ],
        rationalesEn: [
          "Separates the issues + salary confidentiality + a credible escalation path",
          "Firm but ignores the underlying complaint",
          "Referring the complaint to a potentially conflicted party",
          "A raise in response to a threat + an implicit promise",
        ],
      },
    ],
  },
  {
    scenario_id: "ADMIN-S2",
    titleEn: "Scenario Two — The Vendor and the Leaked File",
    introEn:
      "The cleaning & hospitality company you've used for two years suddenly raised prices 35% and says \"take the decision within a week\". The same week: you're preparing the quarterly expense review, and you discover a new receptionist found the executive payroll file on the shared printer and photographed it on a colleague's phone.",
    stages: [
      {
        competencyKey: "vendor_negotiation",
        competencyAr: ADMIN_COMPETENCY_AR.vendor_negotiation,
        questionEn: "What is your first step with the vendor?",
        optionsEn: [
          "Request written justification for the increase, and in parallel request quotes from two alternative vendors before the week ends",
          "Ask for a one-month extension to study the situation",
          "Refuse the increase and threaten immediate contract cancellation",
          "Accept the increase — there's no time and the service is sensitive",
        ],
        rationalesEn: [
          "Information + a BATNA before negotiating",
          "Reasonable but passive — no alternatives in parallel",
          "Escalation with no ready alternative",
          "Caving to an artificial deadline",
        ],
      },
      {
        competencyKey: "financial_red_flags",
        competencyAr: ADMIN_COMPETENCY_AR.financial_red_flags,
        questionEn:
          "Reviewing quarterly expenses, you find the \"hospitality & meetings\" line doubled versus last quarter with no increase in meetings — and all its invoices are from one supplier, signed by the same employee. What do you do?",
        optionsEn: [
          "Quietly gather the invoices and facts and review the spending policy, then present the full file to management — without confronting anyone prematurely",
          "Confront the employee directly and ask for an immediate explanation",
          "Announce a freeze on the hospitality line for everyone",
          "Let it go this quarter and monitor the next one",
        ],
        rationalesEn: [
          "Verify before accusing + escalate through proper channels",
          "Confrontation before securing the picture",
          "Collective punishment",
          "Ignoring a clear red flag",
        ],
      },
      {
        competencyKey: "incident_response",
        competencyAr: ADMIN_COMPETENCY_AR.incident_response,
        questionEn: "The photographed payroll file — what is your action in the first 24 hours?",
        optionsEn: [
          "Act immediately: have the employee delete the photo in front of me and document the incident, inform management, and close the printing gap (dedicated printer or PIN printing)",
          "Inform management and await their instructions",
          "Fire the employee immediately and send a warning message to everyone",
          "Quietly have it deleted without documentation — the employee is new",
        ],
        rationalesEn: [
          "Containment + documentation + closing the systemic gap",
          "The photo spreads while you wait",
          "Maximum punishment without investigation, and the gap stays open",
          "A precedent with no record = repetition",
        ],
      },
      {
        competencyKey: "policy_prevention",
        competencyAr: ADMIN_COMPETENCY_AR.policy_prevention,
        questionEn: "After containing the incident, management asks you to propose how to prevent a recurrence. Which is the STRONGEST proposal?",
        optionsEn: [
          "A package: document classification (confidential/internal/public) + printing and handling rules per sensitivity class + everyone signs an updated confidentiality policy + periodic reminders",
          "An email warning to everyone about confidentiality",
          "Permanently ban printing in the office",
          "Install cameras over the printers",
        ],
        rationalesEn: [
          "A complete system: classification + procedure + documented commitment",
          "Awareness without procedures",
          "An extreme fix that breaks daily work",
          "Surveillance after the damage — not prevention",
        ],
      },
    ],
  },
];

export const ADMIN_NEW: NewScenario[] = [
  {
    scenario_id: "ADMIN-S3",
    title: { en: "Scenario Three — The Petty Cash Gap", ar: "السيناريو الثالث — عجز العهدة" },
    intro: {
      en: "Monday. The office petty cash box should hold 8,000 EGP but counts 6,350. Meanwhile: two executives double-booked the only large meeting room for client meetings at 2 PM; the new office boy's first payroll was entered late; and HR's leave tracker says three people are on leave Thursday — the day of the board meeting.",
      ar: "يوم الاتنين. عهدة المكتب المفروض فيها 8,000 ج والعدّ طلع 6,350. وفي نفس الوقت: اتنين مديرين تنفيذيين حجزوا نفس قاعة الاجتماعات الكبيرة الساعة 2 لعملاء مختلفين؛ وأول مرتب للأوفيس بوي الجديد اتسجل متأخر؛ وجدول الإجازات بيقول إن تلاتة ناس أجازة يوم الخميس — يوم اجتماع مجلس الإدارة.",
    },
    stages: [
      {
        competencyKey: "prioritization",
        competency: { en: "Prioritization & Delegation", ar: ADMIN_COMPETENCY_AR.prioritization },
        q: {
          en: "Which do you handle personally FIRST, and which do you delegate?",
          ar: "إيه اللي هتتعامل معاه بنفسك الأول، وإيه اللي هتفوّضه؟",
        },
        options: [
          {
            en: "Handle the cash gap personally now (count witnessed, box sealed), delegate the room clash to the executives' assistants with a clear rule, and fix leave conflicts by Thursday-critical roles first",
            ar: "أتعامل مع عجز العهدة بنفسي فورًا (عدّ بشاهد وقفل العهدة)، وأفوّض تعارض القاعة لمساعدي المديرين بقاعدة واضحة، وأظبط تعارض الإجازات بالأدوار الحرجة ليوم الخميس الأول",
            score: 3,
            ren: "Cash integrity can't wait or be delegated",
            rar: "سلامة العهدة لا تُؤجل ولا تُفوَّض",
          },
          {
            en: "Solve the meeting-room clash first — clients are external image",
            ar: "أحل تعارض القاعة الأول — العملاء صورة خارجية",
            score: 2,
            ren: "Visible but delegable",
            rar: "مهم شكلاً لكنه قابل للتفويض",
          },
          {
            en: "Email everyone about all four issues and wait for responses",
            ar: "أبعت إيميل للجميع عن الأربع مشاكل وأستنى الردود",
            score: 1,
            ren: "Broadcasting isn't managing",
            rar: "الإعلان مش إدارة",
          },
          {
            en: "Start with the late payroll entry — payroll is sacred",
            ar: "أبدأ بالمرتب المتأخر — المرتبات خط أحمر",
            score: 1,
            ren: "Real but smallest and delegable",
            rar: "حقيقي لكنه الأصغر وقابل للتفويض",
          },
        ],
      },
      {
        competencyKey: "financial_accuracy",
        competency: { en: "Financial Accuracy", ar: ADMIN_COMPETENCY_AR.financial_accuracy },
        q: {
          en: "Reconstructing the petty cash: opening balance 8,000. Receipts on file: taxi 420, supplies 1,180, courier 350, kitchen 900 — but the courier receipt is a duplicate of one already reimbursed last month. What is the TRUE missing amount?",
          ar: "إعادة تسوية العهدة: الرصيد الافتتاحي 8,000. الإيصالات الموجودة: تاكسي 420، مستلزمات 1,180، شحن 350، بوفيه 900 — لكن إيصال الشحن مكرر من واحد اتصرف الشهر اللي فات. الموجود فعليًا 6,350. كام المبلغ الناقص الحقيقي؟",
        },
        options: [
          { en: "Missing 850: 8,000 − (420+1,180+900) valid receipts = 5,500 expected minimum vs… counted 6,350 → unexplained gap is 850 after excluding the duplicate 350", ar: "الناقص 850: بعد استبعاد الإيصال المكرر 350، الإيصالات الصحيحة 2,500، فالمفروض يكون موجود 5,500… المعدود 6,350 والفرق غير المبرر 850", score: 3, ren: "Excludes the duplicate correctly (8,000−2,500=5,500; 6,350−5,500=850 over — the box is 850 OVER, which is itself a red flag)", rar: "استبعاد المكرر بشكل صحيح — والفرق زيادة 850 وهي إشارة خطر بذاتها" },
          { en: "Missing 1,200: count all receipts as valid", ar: "الناقص 1,200: باعتبار كل الإيصالات صحيحة", score: 2, ren: "Missed the duplicate", rar: "فات عليه الإيصال المكرر" },
          { en: "Missing 1,650: the difference between 8,000 and 6,350", ar: "الناقص 1,650: الفرق بين 8,000 و6,350", score: 1, ren: "Ignores receipts entirely", rar: "تجاهل الإيصالات تمامًا" },
          { en: "Nothing is missing — receipts cover the difference", ar: "مفيش ناقص — الإيصالات مغطية الفرق", score: 0, ren: "Arithmetic doesn't support it", rar: "الحساب لا يدعمه" },
        ],
      },
      {
        competencyKey: "process_thinking",
        competency: { en: "Process Thinking", ar: ADMIN_COMPETENCY_AR.process_thinking },
        q: {
          en: "This is the third petty-cash discrepancy this year. The box is open to three people with a paper log. Your fix?",
          ar: "دي تالت مشكلة عهدة السنة دي. الصندوق مفتوح لتلات أشخاص بدفتر ورقي. إيه إصلاحك؟",
        },
        options: [
          { en: "One custodian with sole access, digital log with receipt photos, weekly blind count by a second person, and a clear reimbursement cutoff", ar: "أمين عهدة واحد فقط بصلاحية وحيدة، وسجل رقمي بصور الإيصالات، وجرد أسبوعي مفاجئ من شخص تاني، وموعد قطع واضح للصرف", score: 3, ren: "Custody + audit trail + separation of duties", rar: "عهدة واحدة + أثر مراجعة + فصل مهام" },
          { en: "Move everything to a company card and kill petty cash", ar: "أنقل كل حاجة على كارت شركة وألغي العهدة", score: 2, ren: "Clean but breaks small daily needs", rar: "نظيف لكنه يعطل الاحتياجات اليومية الصغيرة" },
          { en: "Make all three sign the log for every withdrawal", ar: "ألزم التلاتة بالتوقيع في الدفتر عند كل صرف", score: 1, ren: "Same paper process, more signatures", rar: "نفس العملية الورقية بتوقيعات أكتر" },
          { en: "Announce that the next discrepancy comes out of salaries", ar: "أعلن إن أي عجز جاي هيتخصم من المرتبات", score: 0, ren: "Threats, no controls", rar: "تهديد بلا ضوابط" },
        ],
      },
      {
        competencyKey: "hr_judgment",
        competency: { en: "HR Judgment & Confidentiality", ar: ADMIN_COMPETENCY_AR.hr_judgment },
        q: {
          en: "One of the three keyholders privately admits she 'borrowed' 850 for a family emergency and returned part of it, begging you not to tell anyone. She's a good performer. You…",
          ar: "واحدة من الثلاثة اعترفت على انفراد إنها \"استلفت\" 850 لظرف عائلي ورجّعت جزء، وبترجوك متقولش لحد. أداؤها كويس. أنت…",
        },
        options: [
          { en: "Explain it must be documented and reported: agree a repayment plan, present the facts with her cooperation as mitigation — sympathy can't erase an integrity breach", ar: "أوضح إن الموضوع لازم يتوثق ويتبلغ: نتفق على خطة سداد، وأعرض الوقائع مع تعاونها كعامل مخفف — التعاطف لا يمحو مخالفة نزاهة", score: 3, ren: "Compassion within accountability", rar: "تعاطف داخل إطار المحاسبة" },
          { en: "Let her repay quietly and close the matter", ar: "أخليها ترجّع المبلغ في هدوء وأقفل الموضوع", score: 1, ren: "You now co-own the secret", rar: "بقيت شريك في السر" },
          { en: "Report her for immediate termination — theft is theft", ar: "أبلغ لفصلها فورًا — السرقة سرقة", score: 1, ren: "Skips context and due process", rar: "تجاهل السياق والإجراءات العادلة" },
          { en: "Lend her the difference personally to square the box", ar: "أسلّفها الفرق من جيبي عشان العهدة تظبط", score: 0, ren: "Falsifying the reconciliation", rar: "تزوير التسوية" },
        ],
      },
    ],
  },
  {
    scenario_id: "ADMIN-S4",
    title: { en: "Scenario Four — The Office Move", ar: "السيناريو الرابع — نقل المكتب" },
    intro: {
      en: "The company is moving offices in six weeks. The moving vendor you verbally agreed with at 45,000 EGP sends a contract at 61,000 'due to fuel'. The new landlord asks for the security deposit in cash to his personal account. And during packing, a box of signed HR contracts (with a salary annex) is found open in the shared corridor.",
      ar: "الشركة بتنقل مكتبها خلال 6 أسابيع. شركة النقل اللي اتفقتوا معاها شفهيًا على 45,000 ج بعتت عقد بـ 61,000 \"بسبب الوقود\". صاحب المكتب الجديد طالب التأمين كاش على حسابه الشخصي. وأثناء التغليف، كرتونة عقود HR موقّعة (وفيها ملحق مرتبات) اتلقت مفتوحة في الطرقة المشتركة.",
    },
    stages: [
      {
        competencyKey: "vendor_negotiation",
        competency: { en: "Vendor Management & Negotiation", ar: ADMIN_COMPETENCY_AR.vendor_negotiation },
        q: { en: "How do you respond to the mover's 36% jump?", ar: "ترد إزاي على زيادة شركة النقل المفاجئة (36%)؟" },
        options: [
          { en: "Reply in writing referencing the agreed 45,000, ask for an itemized justification, and get two comparable quotes this week before renegotiating", ar: "أرد كتابيًا بالإشارة للاتفاق على 45,000، وأطلب تبرير مفصل بالبنود، وأجيب عرضين مماثلين خلال الأسبوع قبل إعادة التفاوض", score: 3, ren: "Paper trail + BATNA before pressure builds", rar: "توثيق + بدائل قبل ما الضغط يزيد" },
          { en: "Split the difference at 53,000 to save time", ar: "أقسم الفرق على 53,000 لتوفير الوقت", score: 1, ren: "Rewards the ambush", rar: "مكافأة الكمين" },
          { en: "Cancel and find another mover immediately", ar: "ألغي فورًا وأدور على شركة تانية", score: 2, ren: "Decisive but risks the timeline without a fallback ready", rar: "حاسم لكنه يهدد الجدول بلا بديل جاهز" },
          { en: "Accept — six weeks is too tight to argue", ar: "أقبل — الستة أسابيع وقت ضيق للجدال", score: 0, ren: "Caving teaches vendors to ambush", rar: "الاستسلام يعلّم الموردين الكمائن" },
        ],
      },
      {
        competencyKey: "financial_red_flags",
        competency: { en: "Financial Red Flags", ar: ADMIN_COMPETENCY_AR.financial_red_flags },
        q: { en: "The landlord's 'cash to my personal account' deposit request — your move?", ar: "طلب صاحب المكتب دفع التأمين كاش على حسابه الشخصي — تتصرف إزاي؟" },
        options: [
          { en: "Decline politely: payment must be traceable, to the entity named in the lease, with an official receipt — or the terms get renegotiated", ar: "أرفض بأدب: الدفع لازم يكون موثّق وباسم الكيان المذكور في العقد وبإيصال رسمي — أو نعيد التفاوض على الشروط", score: 3, ren: "Traceability protects the company legally", rar: "التتبع يحمي الشركة قانونيًا" },
          { en: "Pay but keep an internal memo of the payment", ar: "أدفع مع مذكرة داخلية بالدفع", score: 1, ren: "A memo isn't a receipt from him", rar: "المذكرة مش إيصال منه" },
          { en: "Pay half now cash, half later by transfer", ar: "أدفع نص كاش دلوقتي ونص تحويل بعدين", score: 0, ren: "Half-compliant is non-compliant", rar: "نص التزام يعني لا التزام" },
          { en: "Ask legal to review the lease clause first", ar: "أطلب من القانونية مراجعة بند التأمين الأول", score: 2, ren: "Sensible but slower than a clear refusal", rar: "منطقي لكنه أبطأ من رفض واضح" },
        ],
      },
      {
        competencyKey: "incident_response",
        competency: { en: "Confidentiality Incident Response", ar: ADMIN_COMPETENCY_AR.incident_response },
        q: { en: "The open box of signed contracts in the corridor — first hour actions?", ar: "كرتونة العقود المفتوحة في الطرقة — إيه تصرفك في أول ساعة؟" },
        options: [
          { en: "Secure the box immediately, inventory contents against the HR register, determine exposure window and who passed by, document, inform management — then set a sealed chain-of-custody rule for all sensitive boxes in the move", ar: "أأمّن الكرتونة فورًا، وأجرد محتوياتها على سجل HR، وأحدد فترة الانكشاف ومين مرّ، وأوثّق وأبلغ الإدارة — وبعدها قاعدة تغليف مختوم وتسليم موثق لكل الصناديق الحساسة في النقل", score: 3, ren: "Contain, assess, document, prevent", rar: "احتواء وتقييم وتوثيق ومنع" },
          { en: "Seal it and move it to your office — done", ar: "أقفلها وأنقلها لمكتبي وخلاص", score: 1, ren: "Contained but unassessed and undocumented", rar: "احتواء بلا تقييم ولا توثيق" },
          { en: "Ask who left it open and discipline them", ar: "أدور مين سابها مفتوحة وأجازيه", score: 1, ren: "Blame before containment", rar: "لوم قبل الاحتواء" },
          { en: "Say nothing — probably no one looked inside", ar: "مقولش حاجة — غالبًا محدش بص جواها", score: 0, ren: "Hope is not incident response", rar: "التمني مش خطة حوادث" },
        ],
      },
      {
        competencyKey: "policy_prevention",
        competency: { en: "Policy Design & Prevention", ar: ADMIN_COMPETENCY_AR.policy_prevention },
        q: { en: "Management asks for a policy so the move never creates these problems again. The strongest proposal?", ar: "الإدارة طلبت سياسة تمنع تكرار مشاكل النقل دي. إيه أقوى اقتراح؟" },
        options: [
          { en: "A move playbook: written quotes only with change-order rules, payments only to contracted entities, sensitive documents sealed + tracked custody, and a single accountable move coordinator", ar: "دليل نقل: عروض مكتوبة فقط مع قواعد لأي تعديل سعر، ومدفوعات للكيانات المتعاقدة فقط، ومستندات حساسة مختومة بعهدة متتبعة، ومنسق نقل واحد مسؤول", score: 3, ren: "Codifies all three failure modes", rar: "يقنّن أنماط الفشل الثلاثة" },
          { en: "Require director sign-off on every move expense", ar: "توقيع مدير على كل مصروف نقل", score: 1, ren: "Approval ≠ process", rar: "الموافقة مش إجراء" },
          { en: "Outsource the whole move to one big firm next time", ar: "إسناد النقل كله لشركة كبيرة المرة الجاية", score: 1, ren: "Transfers, doesn't fix, the gaps", rar: "نقل الفجوات لا سدّها" },
          { en: "A memo telling staff to be careful with boxes", ar: "تعميم يطلب من الموظفين الحرص على الكراتين", score: 0, ren: "Awareness without procedure", rar: "توعية بلا إجراء" },
        ],
      },
    ],
  },
  {
    scenario_id: "ADMIN-S5",
    title: { en: "Scenario Five — Ramadan Hours & the Bank Error", ar: "السيناريو الخامس — مواعيد رمضان وخطأ البنك" },
    intro: {
      en: "First week of Ramadan: working hours drop to 6/day but the month-end close can't move. The bank bounced 4 salary transfers for IBAN errors; those employees are asking where their pay is. A department manager privately asks you what his colleague earns 'to calibrate a raise request'. And overtime claims for the inventory team just arrived.",
      ar: "أول أسبوع في رمضان: ساعات العمل بقت 6 والساعة النهائية لإقفال الشهر ثابتة. البنك رجّع 4 تحويلات مرتبات بسبب أخطاء IBAN؛ والموظفين دول بيسألوا فين مرتباتهم. مدير قسم سألك على انفراد زميله بياخد كام \"عشان يظبط طلب زيادة\". ومطالبات الأوفرتايم بتاعة فريق الجرد وصلت.",
    },
    stages: [
      {
        competencyKey: "prioritization",
        competency: { en: "Prioritization & Delegation", ar: ADMIN_COMPETENCY_AR.prioritization },
        q: { en: "With 6-hour days, what happens first today?", ar: "بيوم شغل 6 ساعات، إيه اللي يحصل الأول النهارده؟" },
        options: [
          { en: "Fix and resubmit the 4 bounced salaries this morning with direct updates to the affected employees — pay in hand beats everything; delegate overtime intake to a template", ar: "أصلّح الـ 4 تحويلات المرتجعة وأعيد إرسالها الصبح مع تحديث مباشر للموظفين المتأثرين — المرتب في الإيد قبل أي حاجة؛ وأفوّض استلام الأوفرتايم بنموذج جاهز", score: 3, ren: "People's salaries are the hard deadline", rar: "مرتبات الناس هي الموعد الحرج الحقيقي" },
          { en: "Start with month-end close — it has a fixed deadline", ar: "أبدأ بإقفال الشهر — ميعاده ثابت", score: 2, ren: "Important, but 4 families are unpaid today", rar: "مهم لكن 4 بيوت من غير مرتب النهارده" },
          { en: "Handle the manager's salary question first — he's senior", ar: "أرد على سؤال المدير الأول — منصبه أعلى", score: 0, ren: "Seniority isn't urgency", rar: "الأقدمية مش أولوية" },
          { en: "Process overtime claims first — they're time-stamped", ar: "أظبط الأوفرتايم الأول — عليه توقيتات", score: 1, ren: "Delegable paperwork", rar: "أوراق قابلة للتفويض" },
        ],
      },
      {
        competencyKey: "financial_accuracy",
        competency: { en: "Financial Accuracy", ar: ADMIN_COMPETENCY_AR.financial_accuracy },
        q: {
          en: "Inventory overtime: 6 staff worked 3 extra hours each for 4 nights. Ramadan policy pays overtime at 1.5× on a base of 40 EGP/hour, but one of the four nights was a public holiday paid at 2×. What is the total?",
          ar: "أوفرتايم الجرد: 6 موظفين اشتغلوا 3 ساعات إضافية لمدة 4 ليالي. سياسة رمضان بتدفع 1.5× على أساس 40 ج/ساعة، لكن ليلة من الأربعة كانت إجازة رسمية بتتدفع 2×. الإجمالي كام؟",
        },
        options: [
          { en: "4,680 EGP — 3 nights × (6×3×40×1.5=1,080) + 1 night × (6×3×40×2=1,440)", ar: "4,680 ج — 3 ليالي × 1,080 + ليلة × 1,440", score: 3, ren: "Correct split of rates", rar: "فصل صحيح للمعدلات" },
          { en: "4,320 EGP — all four nights at 1.5×", ar: "4,320 ج — الأربع ليالي كلها بـ 1.5×", score: 2, ren: "Missed the holiday night", rar: "فاتت ليلة الإجازة" },
          { en: "5,760 EGP — all four nights at 2×", ar: "5,760 ج — الأربع ليالي بـ 2×", score: 1, ren: "Overpays three nights", rar: "دفع زائد لتلات ليالي" },
          { en: "2,880 EGP — no multiplier, base rate", ar: "2,880 ج — بالسعر الأساسي من غير معامل", score: 0, ren: "Ignores the policy entirely", rar: "تجاهل السياسة كلها" },
        ],
      },
      {
        competencyKey: "process_thinking",
        competency: { en: "Process Thinking", ar: ADMIN_COMPETENCY_AR.process_thinking },
        q: { en: "IBAN errors bounced salaries twice this year already. Root fix?", ar: "أخطاء الـ IBAN رجّعت مرتبات مرتين قبل كده السنة دي. إيه الحل الجذري؟" },
        options: [
          { en: "Validate at the source: IBAN checksum validation on entry, a pre-transfer bank file validation step, and employees confirm their own details in a self-service portal annually", ar: "تحقق من المصدر: فحص صحة الـ IBAN عند الإدخال، وخطوة تحقق من ملف البنك قبل الإرسال، وتأكيد سنوي من الموظف نفسه على بياناته", score: 3, ren: "Validation at entry beats correction after bounce", rar: "التحقق عند الإدخال أوفر من التصحيح بعد الارتجاع" },
          { en: "Send the whole file to the bank a day earlier", ar: "أبعت الملف للبنك بدري بيوم", score: 1, ren: "Earlier failure isn't fewer failures", rar: "الفشل بدري مش فشل أقل" },
          { en: "Have two people re-key all IBANs each month", ar: "اتنين يعيدوا إدخال كل الـ IBANات شهريًا", score: 1, ren: "More manual work, same error class", rar: "شغل يدوي أكتر بنفس نوع الخطأ" },
          { en: "Ask the bank to fix obvious typos on their side", ar: "أطلب من البنك يصحح الأخطاء الواضحة عندهم", score: 0, ren: "Outsourcing your data quality", rar: "تصدير جودة بياناتك للغير" },
        ],
      },
      {
        competencyKey: "hr_judgment",
        competency: { en: "HR Judgment & Confidentiality", ar: ADMIN_COMPETENCY_AR.hr_judgment },
        q: { en: "The manager pressing you for his colleague's salary 'just as a range' — your answer?", ar: "المدير اللي بيلح يعرف مرتب زميله \"حتى كنطاق\" — ردك إيه؟" },
        options: [
          { en: "Decline clearly: individual salaries are confidential — offer what IS shareable: the salary band for the role and the criteria a raise request is judged on", ar: "أرفض بوضوح: المرتبات الفردية سرية — وأقدّم المتاح مشاركته: نطاق الوظيفة والمعايير اللي طلب الزيادة بيتقيّم بيها", score: 3, ren: "Holds the line while staying helpful", rar: "حماية السرية مع تقديم بديل مفيد" },
          { en: "Give a vague hint ('a bit higher than yours')", ar: "أدي تلميح مبهم (\"أعلى منك شوية\")", score: 0, ren: "A hint IS a disclosure", rar: "التلميح إفصاح" },
          { en: "Refuse and report his request to his director", ar: "أرفض وأبلغ مديره بالطلب", score: 1, ren: "Escalating a question as if it were a violation", rar: "تصعيد سؤال كأنه مخالفة" },
          { en: "Share it — managers need context for raises", ar: "أقوله — المديرين محتاجين سياق للزيادات", score: 0, ren: "Breaches confidentiality policy outright", rar: "خرق مباشر لسياسة السرية" },
        ],
      },
    ],
  },
  {
    scenario_id: "ADMIN-S6",
    title: { en: "Scenario Six — Audit Week", ar: "السيناريو السادس — أسبوع المراجعة" },
    intro: {
      en: "External auditors arrive Sunday. Thursday afternoon you discover: a supplier file where three invoices are photocopies with sequential numbers dated weeks apart; the catering contract renewal (expiring during audit week) landed on your desk with a 20% increase; and the fixed-asset register hasn't been updated since the office move.",
      ar: "المراجعين الخارجيين جايين الأحد. الخميس بعد الضهر اكتشفت: ملف مورد فيه 3 فواتير صور ضوئية بأرقام متسلسلة رغم إن تواريخها بأسابيع متباعدة؛ وعقد الكاترينج (اللي بينتهي أثناء أسبوع المراجعة) على مكتبك بزيادة 20%؛ وسجل الأصول الثابتة ما اتحدثش من بعد نقل المكتب.",
    },
    stages: [
      {
        competencyKey: "financial_red_flags",
        competency: { en: "Financial Red Flags", ar: ADMIN_COMPETENCY_AR.financial_red_flags },
        q: { en: "The sequential photocopied invoices — what do they suggest and what do you do before Sunday?", ar: "الفواتير المتسلسلة المصورة — بتقول إيه وتتصرف إزاي قبل الأحد؟" },
        options: [
          { en: "Classic fabrication pattern: pull the originals and payment records, verify the supplier's registration, quietly document, and brief management + the auditors proactively — hiding it from an audit compounds it", ar: "نمط تزوير كلاسيكي: أطلب الأصول وسجلات الدفع، وأتحقق من قيد المورد، وأوثّق في هدوء، وأصارح الإدارة والمراجعين استباقيًا — إخفاؤه عن مراجعة بيضاعفه", score: 3, ren: "Sequential+photocopied+spread dates = red flag; disclose, don't bury", rar: "تسلسل + صور + تواريخ متباعدة = إنذار؛ الإفصاح لا الدفن" },
          { en: "Ask the supplier to resend originals and file them", ar: "أطلب من المورد الأصول وأحفظها", score: 1, ren: "Cures the paperwork, not the pattern", rar: "علاج الورق لا النمط" },
          { en: "Remove the file from the audit sample", ar: "أشيل الملف من عينة المراجعة", score: 0, ren: "Obstruction", rar: "عرقلة مراجعة" },
          { en: "Confront the employee who filed them today", ar: "أواجه الموظف اللي قيّدها النهارده", score: 1, ren: "Tips off before facts are secured", rar: "تنبيه قبل تأمين الحقائق" },
        ],
      },
      {
        competencyKey: "vendor_negotiation",
        competency: { en: "Vendor Management & Negotiation", ar: ADMIN_COMPETENCY_AR.vendor_negotiation },
        q: { en: "The catering renewal (+20%) expires mid-audit. You…", ar: "تجديد الكاترينج (+20%) بينتهي في نص أسبوع المراجعة. أنت…" },
        options: [
          { en: "Negotiate a short bridge extension at current rates through audit week, then run a proper renewal with justification and alternatives after", ar: "أتفاوض على مدّ قصير بالأسعار الحالية لتغطية أسبوع المراجعة، وبعدها تجديد أصولي بمبررات وبدائل", score: 3, ren: "Decouple the urgent from the negotiable", rar: "فصل العاجل عن القابل للتفاوض" },
          { en: "Sign the renewal now — no time for interruptions this week", ar: "أوقّع التجديد فورًا — مفيش وقت لانقطاع الأسبوع ده", score: 1, ren: "Deadline pressure priced at 20%", rar: "ضغط الوقت اتسعّر بـ 20%" },
          { en: "Let it lapse and order meals ad hoc during the audit", ar: "أسيبه ينتهي ونطلب أكل يوم بيوم وقت المراجعة", score: 1, ren: "Operational chaos during your most visible week", rar: "فوضى تشغيلية في أكثر أسبوع مكشوف" },
          { en: "Demand a 20% decrease as a counter-anchor", ar: "أطلب خصم 20% كرد على طلبهم", score: 2, ren: "Aggressive anchor without alternatives ready", rar: "تفاوض حاد بلا بدائل جاهزة" },
        ],
      },
      {
        competencyKey: "incident_response",
        competency: { en: "Incident Response", ar: ADMIN_COMPETENCY_AR.incident_response },
        q: { en: "The fixed-asset register is stale and the audit starts in 3 days. You…", ar: "سجل الأصول مش محدث والمراجعة بعد 3 أيام. أنت…" },
        options: [
          { en: "Run a rapid physical verification of high-value items now, update what's verifiable, and disclose the register's status honestly with a completion plan — auditors punish concealment, not work-in-progress", ar: "أعمل جرد سريع للأصول عالية القيمة فورًا، وأحدّث اللي اتحقق منه، وأفصح بصدق عن حالة السجل مع خطة استكمال — المراجعين بيحاسبوا على الإخفاء مش على الشغل الجاري", score: 3, ren: "Honest partial beats fabricated complete", rar: "الجزئي الصادق أفضل من الكامل المفبرك" },
          { en: "Update the register from the move contractor's box list", ar: "أحدّث السجل من قوائم كراتين شركة النقل", score: 1, ren: "Paper matching isn't verification", rar: "مطابقة ورق مش تحقق فعلي" },
          { en: "Mark last year's register 'current' and hope", ar: "أعلّم على سجل السنة اللي فاتت \"محدث\" وأتمنى", score: 0, ren: "Misrepresentation to auditors", rar: "تضليل للمراجعين" },
          { en: "Ask to postpone the audit two weeks", ar: "أطلب تأجيل المراجعة أسبوعين", score: 1, ren: "Signals disorder; rarely granted", rar: "إشارة فوضى ونادراً ما يُقبل" },
        ],
      },
      {
        competencyKey: "policy_prevention",
        competency: { en: "Policy Design & Prevention", ar: ADMIN_COMPETENCY_AR.policy_prevention },
        q: { en: "Post-audit, you're asked for one change that prevents all three findings. Best answer?", ar: "بعد المراجعة، مطلوب منك تغيير واحد يمنع الملاحظات التلاتة. أفضل إجابة؟" },
        options: [
          { en: "A monthly close checklist with owners: supplier-document verification, contract-expiry radar (90/60/30 days), and rolling asset spot-checks — reviewed in a 30-minute monthly ops meeting", ar: "قائمة إقفال شهرية بمسؤولين: تحقق من مستندات الموردين، ورادار انتهاء العقود (90/60/30 يوم)، وجرد عينات دوري للأصول — تتراجع في اجتماع شهري 30 دقيقة", score: 3, ren: "One cadence catches all three classes early", rar: "إيقاع واحد يلتقط الأنواع الثلاثة مبكرًا" },
          { en: "Hire an internal auditor", ar: "تعيين مراجع داخلي", score: 2, ren: "Helps, but role ≠ process; costlier", rar: "يساعد لكنه وظيفة لا إجراء وأغلى" },
          { en: "Move everything to a new ERP next quarter", ar: "نقل كل حاجة لـ ERP جديد الربع الجاي", score: 1, ren: "Tool-first thinking again", rar: "التفكير بالأداة قبل الإجراء" },
          { en: "Quarterly all-staff compliance training", ar: "تدريب التزام ربع سنوي لكل الموظفين", score: 1, ren: "Training without checkpoints fades", rar: "تدريب بلا نقاط فحص بيتبخر" },
        ],
      },
    ],
  },
];
