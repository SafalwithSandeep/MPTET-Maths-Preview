# Varg 2 PRE 2023 — Topic & Type Structure Audit (Phase 1)

Date: 2026-12-03
Scope: Read-only inspection of existing PRE 2023 Maths catalogue, question metadata, syllabus sections and original CBT HTML papers.

## Executive result
PRE 2023 is a useful first reference for establishing the shared Topic → Type format. The repository contains five original CBT HTML shifts and a separate extracted question catalogue in `exams.json`. The original CBT files expose readable question/solution HTML; this is materially better for classification than the image-only records in `mains.json`.

## Sources inspected
- `exams.json` — blob SHA `02200701756b5555d2b91009a0e0e01261607ad3`
- `syllabus.json` — blob SHA `bfbb41195384250fa9d33a7f17838f0d57333a02`
- `PYQ-EXAM-TEST/exam-index.json` — blob SHA `c616f15273eacd4ae67d591d504a9002fe899435`
- Five original files under `PYQ-EXAM-TEST/Varg-2-Pre-2023/Maths/`:
  - 08 May 2023 — Shift 1
  - 08 May 2023 — Shift 2
  - 09 May 2023 — Shift 1
  - 09 May 2023 — Shift 2
  - 10 May 2023 — Shift 1
- The 08 May Shift 1 HTML file was inspected structurally and its embedded 150-question array was parsed. All five HTML files were inspected for their embedded question arrays and subject counts.

## Verified exam structure
Each of the five original CBT HTML files contains 150 questions:
- Mathematics: 120
- General Hindi: 8
- General English: 5
- Pedagogy: 10
- General Knowledge & Current Affairs: 4
- General Reasoning: 3

Thus the five original CBT files contain 600 Mathematics question slots in total.

## Important count discrepancy
The PRE 2023 Maths collection inside `exams.json` contains 598 records, not 600:
| Shift | Records in `exams.json` |
|---|---:|
| 08 May — Shift 1 | 120 |
| 08 May — Shift 2 | 118 |
| 09 May — Shift 1 | 120 |
| 09 May — Shift 2 | 120 |
| 10 May — Shift 1 | 120 |
| **Total** | **598** |

The two-record difference is concentrated in 08 May Shift 2. Do not silently add/remove records or alter the original HTML. Reconcile the two missing catalogue entries against the source HTML before any data change.

## Existing PRE 2023 topic inventory
The 598 records currently have 20 distinct topic labels:

| Existing topic | Questions |
|---|---:|
| संख्या पद्धति, विभाज्यता व स्थानीय मान | 59 |
| भिन्न, दशमलव व सरलीकरण | 25 |
| घातांक, करणी व मानक रूप | 7 |
| अनुपात, समानुपात व प्रतिशत | 56 |
| औसत | 9 |
| आयु | 27 |
| समय, चाल, दूरी व कार्य | 9 |
| इकाई परिवर्तन व माप | 23 |
| रैखिक समीकरण | 54 |
| द्विघात समीकरण | 20 |
| बहुपद | 68 |
| बीजीय सर्वसमिकाएँ व गुणनखंड | 53 |
| आँकड़े व सांख्यिकी | 12 |
| रेखाएँ व कोण | 6 |
| त्रिभुज | 24 |
| चतुर्भुज व बहुभुज | 16 |
| वृत्त | 15 |
| मेन्सुरेशन (क्षेत्रफल, परिमाप व आयतन) | 99 |
| तर्क व पहेलियाँ | 2 |
| अंकगणित व शाब्दिक प्रश्न | 14 |
| **Total** | **598** |

## Existing section mapping in `exams.json`
| PRE syllabus section | Mapped topics |
|---|---|
| `varg2-s01` संख्या पद्धति | संख्या पद्धति (59), घातांक/करणी (7) |
| `varg2-s02` बीजगणित | रैखिक समीकरण (54), बहुपद (68), सर्वसमिकाएँ/गुणनखंड (53) |
| `varg2-s03` ज्यामिति | रेखाएँ/कोण (6), त्रिभुज (24), चतुर्भुज/बहुभुज (16), वृत्त (15) |
| `varg2-s06` क्षेत्रमिति | मेन्सुरेशन (99) |
| `varg2-s07` द्विघात समीकरण | द्विघात समीकरण (20) |
| `varg2-s09` सांख्यिकी | आँकड़े/सांख्यिकी (12) |
| `varg2-s10` मापन | इकाई परिवर्तन/माप (23) |
| `varg2-s12` Arithmetic Maths | भिन्न/दशमलव (25), अनुपात/समानुपात/प्रतिशत (56), औसत (9), आयु (27), समय/चाल/दूरी/कार्य (9), तर्क/पहेलियाँ (2), अंकगणित/शाब्दिक प्रश्न (14) |

## Taxonomy findings — proposed, not applied
1. Existing PRE data already follows a broad Topic grouping, but some topics combine multiple distinct concepts (for example “अनुपात, समानुपात व प्रतिशत”, “समय, चाल, दूरी व कार्य”, and “मेन्सुरेशन…”).
2. “बहुपद” and “बीजीय सर्वसमिकाएँ व गुणनखंड” are separate topic labels; keep them separate unless question-by-question review proves overlap.
3. “रैखिक समीकरण” and “द्विघात समीकरण” are separate topics. Preserve that distinction.
4. “तर्क व पहेलियाँ” and “अंकगणित व शाब्दिक प्रश्न” are broad catch-all labels; review their question content before deciding whether to split or retain.
5. The section mapping is not a perfect NCERT chapter taxonomy. In particular, several arithmetic topics are grouped under the custom Arithmetic Maths section; do not relocate them solely based on textbook chapter names.
6. Proposed common standard for future work:
   - Topic = a coherent syllabus/chapter-level concept.
   - Type = a repeatable question pattern or method within that topic.
   - Each question should map to one primary Topic and one Type; avoid duplicate copies.
   - Keep Hindi and English labels paired and stable.
7. This audit does not certify all 598 question-level assignments. A full Type classification requires examining each Maths question's prompt and solution, not just its existing topic label.

## Next review steps
1. Reconcile the 2-question PRE 2023 Shift 2 mismatch against original HTML.
2. Review each existing topic's 2023 question examples and derive compact Types based on repeated question patterns.
3. Check 2018 PRE records and compare their topic groupings with the 2023 taxonomy.
4. Freeze the common Topic → Type naming rules only after this comparison.
5. Then apply the same format to Mains types, including C1 and C2.

## Change status
Documentation only. No question catalogue, syllabus JSON, HTML paper, app code, Supabase, Cloudflare, or deployed website was modified.
