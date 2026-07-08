// Big Five work-style section — 25 public-domain IPIP items (5 per OCEAN
// domain, mixed keying) with Egyptian-Arabic translations. Likert 1–5;
// minus-keyed items score reversed. Reported as a personality PROFILE — the
// section is scored:false (excluded from the 0–100 composite).

export interface B5Item {
  id: string;
  domain: "O" | "C" | "E" | "A" | "N";
  keyed: "plus" | "minus";
  en: string;
  ar: string;
}

export const LIKERT_LABELS = [
  { en: "Very inaccurate", ar: "مش دقيق خالص" },
  { en: "Moderately inaccurate", ar: "مش دقيق نوعًا ما" },
  { en: "Neither accurate nor inaccurate", ar: "محايد" },
  { en: "Moderately accurate", ar: "دقيق نوعًا ما" },
  { en: "Very accurate", ar: "دقيق جدًا" },
];

export const B5_ITEMS: B5Item[] = [
  // Openness
  { id: "b5_o1", domain: "O", keyed: "plus", en: "Have a vivid imagination", ar: "عندي خيال واسع" },
  { id: "b5_o2", domain: "O", keyed: "plus", en: "Believe in the importance of art", ar: "مؤمن بأهمية الفن" },
  { id: "b5_o3", domain: "O", keyed: "plus", en: "Experience my emotions intensely", ar: "بعيش مشاعري بعمق" },
  { id: "b5_o4", domain: "O", keyed: "plus", en: "Prefer variety to routine", ar: "بفضّل التنوع على الروتين" },
  { id: "b5_o5", domain: "O", keyed: "minus", en: "Prefer to stick with things that I know", ar: "بفضّل ألتزم بالحاجات اللي أعرفها" },
  // Conscientiousness
  { id: "b5_c1", domain: "C", keyed: "plus", en: "Complete tasks successfully", ar: "بخلّص المهام بنجاح" },
  { id: "b5_c2", domain: "C", keyed: "plus", en: "Like to tidy up", ar: "بحب الترتيب والتنظيم" },
  { id: "b5_c3", domain: "C", keyed: "plus", en: "Keep my promises", ar: "بحافظ على وعودي" },
  { id: "b5_c4", domain: "C", keyed: "plus", en: "Work hard", ar: "بشتغل بجد" },
  { id: "b5_c5", domain: "C", keyed: "minus", en: "Jump into things without thinking", ar: "بدخل في الحاجات من غير تفكير" },
  // Extraversion
  { id: "b5_e1", domain: "E", keyed: "plus", en: "Make friends easily", ar: "بكوّن صداقات بسهولة" },
  { id: "b5_e2", domain: "E", keyed: "plus", en: "Love large parties", ar: "بحب التجمعات الكبيرة" },
  { id: "b5_e3", domain: "E", keyed: "plus", en: "Take charge", ar: "بحب أمسك زمام المبادرة" },
  { id: "b5_e4", domain: "E", keyed: "plus", en: "Am always busy", ar: "دايمًا مشغول ونشيط" },
  { id: "b5_e5", domain: "E", keyed: "minus", en: "Avoid contacts with others", ar: "بتجنب التواصل مع الناس" },
  // Agreeableness
  { id: "b5_a1", domain: "A", keyed: "plus", en: "Trust others", ar: "بثق في الناس" },
  { id: "b5_a2", domain: "A", keyed: "plus", en: "Love to help others", ar: "بحب أساعد غيري" },
  { id: "b5_a3", domain: "A", keyed: "plus", en: "Sympathize with the homeless", ar: "بتعاطف مع المحتاجين" },
  { id: "b5_a4", domain: "A", keyed: "plus", en: "Believe that others have good intentions", ar: "بفترض حسن النية في الآخرين" },
  { id: "b5_a5", domain: "A", keyed: "minus", en: "Use others for my own ends", ar: "بستغل الآخرين لمصلحتي" },
  // Neuroticism
  { id: "b5_n1", domain: "N", keyed: "plus", en: "Worry about things", ar: "بقلق من الحاجات" },
  { id: "b5_n2", domain: "N", keyed: "plus", en: "Get angry easily", ar: "بتعصب بسرعة" },
  { id: "b5_n3", domain: "N", keyed: "plus", en: "Often feel blue", ar: "كتير بحس بالضيق" },
  { id: "b5_n4", domain: "N", keyed: "plus", en: "Find it difficult to approach others", ar: "بلاقي صعوبة في التقرب من الناس" },
  { id: "b5_n5", domain: "N", keyed: "minus", en: "Rarely overindulge", ar: "نادرًا ما أبالغ في أي حاجة" },
];
