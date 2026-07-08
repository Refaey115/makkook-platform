# Content guide — editing the assessments

Each role has **one editable file**: `content/assessments/{role}.json`
(`admin`, `business_development`, `ai_engineer`, `tech_lead`, `hr`, `cto`).
The app reads these files **on every request** — edits apply live, no rebuild or
restart. After editing, run:

```bash
npm run validate:content
```

## File shape

```jsonc
{
  "role_key": "admin",
  "languages": ["en", "ar"],
  "default_language": "en",          // candidates can toggle EN/AR in the test
  "sections": [ ... ]
}
```

Every text is bilingual: `{ "en": "...", "ar": "..." }`.

## Section

```jsonc
{
  "section_id": "logic",             // unique key
  "title": { "en": "...", "ar": "..." },
  "time_limit_seconds": 600,          // server-enforced; the client timer is display-only
  "scored": false,                    // OPTIONAL — big_five only: shown but not in the 0–100 composite
  "weight_group": "role_specific",   // OPTIONAL — sections sharing a group are scored together
                                      // (all CPS stages → one "role_specific" score). Weights per
                                      // group live in config/scoring_weights.yaml.
  // CPS-only metadata (optional): scenario_id, scenario_title, intro (stays visible),
  // competency (drives the report radar), stage
  "items": [ ... ]
}
```

One section = one screen. CPS stages are one-question sections with
`time_limit_seconds: 120`.

## Items

**MCQ** (graded — scores can be 0/1 or partial credit 0–3):
```jsonc
{
  "item_id": "lg_01",                 // unique across the whole file
  "type": "mcq",
  "prompt": { "en": "...", "ar": "..." },
  "options": [
    { "id": "A", "text": {...}, "score": 3, "rationale": {...} },  // rationale = interviewer-only
    { "id": "B", "text": {...}, "score": 1 }
  ]
}
```
Option order in the file does NOT matter — the runner shuffles per render, and
candidates never see scores or rationale.

**Likert** (Big Five work-style): `"type": "likert"`, plus `"domain": "O|C|E|A|N"`.
Scores 1–5 (reverse-keyed items: 5–1).

**Parameterized numeric** (fresh values per candidate):
```jsonc
{
  "item_id": "admin_s1_st2_q",
  "type": "parameterized_numeric",
  "prompt": { "en": "", "ar": "" },   // filled at session start
  "options": [],
  "generator": {
    "variables": { "BASE": "randint(460,520) * 1000", "CORRECT": "BASE + E1" },
    "question_template": { "en": "... {BASE} ...", "ar": "..." },
    "options_template": [ { "value": "CORRECT", "score": 3, "rationale": {...} } ],
    "unit": { "en": "EGP", "ar": "ج" }
  }
}
```
Variables evaluate in order (`randint(a,b)` + arithmetic). The exact values each
candidate saw are stored with their session and shown in the interviewer report.

## Adding questions

1. Copy an existing item in the right section, give it a **new unique `item_id`**.
2. Fill both `en` and `ar`.
3. `npm run validate:content` → fix anything it flags.
4. Done — the next candidate session picks it up automatically.

To add a whole new CPS scenario: copy a block of 4 stage-sections, rename
`scenario_id`/`section_id`s/`item_id`s, keep `weight_group: "role_specific"`.

## Scoring knobs (no code deploy)

- `config/scoring_weights.yaml` — per-role weights over weight-groups + the band
  thresholds (Exceptional ≥80 · Strong ≥60 · Threshold ≥45 · Below).
- Strength/development sentences per (group, band) are seeded in the DB
  (`StrengthTemplate`) and editable there.
