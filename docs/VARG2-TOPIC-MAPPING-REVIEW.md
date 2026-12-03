# Varg 2 Topic Mapping Review — Planning Only

**Status:** In progress; no implementation approved.
**Last updated:** 2026-12-03
**Scope:** GitHub documentation only. Do not treat this file as permission to change website code, syllabus data, Supabase, or deployment.

## Owner-confirmed decisions

1. **Quadratic Equations** and **Arithmetic Progression** remain separate topics.
   - Do not merge, rename, or remove either topic.
   - Their `syllabus_row` mapping in the current `syllabus.json` was flagged for review because both were reported with the label “क्षेत्रमिति” (Mensuration). This is an audit item only; no correction has been made.

2. **Advance Maths PYQ presentation**
   - Each relevant topic should contain only a link to its PYQ source/library.
   - PYQ questions should be served from the separate PYQ Library, not duplicated as separate question copies inside the topic.
   - The intended outcome is one shared source of PYQ question records, with links/filters providing topic-wise access.

3. **Existing Varg 2 Pre content is already present.**
   - The owner says Pre syllabus, topics, types and questions have already been added.
   - Do not rebuild or replace this content.
   - Arithmetic Maths is the remaining area the owner wants to work through.
   - The owner will later specify which topic belongs where; do not guess or rearrange topics.

4. **Advance Maths topics must remain as currently given.**
   - Preserve all existing Advance Maths topics unless the owner explicitly approves a change.

5. **Arithmetic Maths**
   - Exactly six main topics, as confirmed by the owner:
     1. Ratio & Proportion
     2. Simple & Compound Interest
     3. Percentage
     4. Profit & Loss
     5. Time & Distance
     6. Average, Age & Work (Arithmetic)
   - Profit & Loss Type 1–22 all belong under Profit & Loss.

## Source inspection notes (reported in the 2026-12-02/03 audit conversation)

- The repository `syllabus.json` was reported to contain 12 Varg 2 sections: the first 11 existing Advance Maths/other syllabus sections and Arithmetic Maths as the 12th.
- The reported first 11 labels were: Number System, Algebra, Geometry, Trigonometry, Constructions, Mensuration, Quadratic Equations, Arithmetic Progression, Statistics, Measurement, Mathematics Pedagogy.
- The source audit flagged the `syllabus_row` display label for Quadratic Equations and Arithmetic Progression as “क्षेत्रमिति”. Re-fetch and verify the exact current file before any implementation.
- The audit reported `questions.json` with 992 records: 466 records with `sec: "extra"` and 526 without a `sec` field. This is a classification/mapping question, not proof that questions are missing. Inspect the actual records and their type/topic IDs before proposing corrections.
- The audit reported 158 Profit & Loss question records distributed across Type 1–22. Recount from the latest source before relying on these totals for implementation.

## Pending audit checklist

- [ ] Re-fetch the latest `syllabus.json`, identify every section and verify the exact topic-to-row mappings.
- [ ] Inspect all six Arithmetic Maths topic groups and confirm which question types belong to each; do not assign unconfirmed types.
- [ ] Verify Profit & Loss Type 1–22 against the current question records and check for missing/duplicate IDs without deleting duplicates.
- [ ] Inspect `questions.json` records with missing `sec` or `sec: "extra"`; classify as confirmed, unclear, or legacy rather than guessing.
- [ ] Trace topic-wise PYQ links to the separate PYQ Exam/PYQ Library records and confirm the linking key/metadata. Do not duplicate question bodies.
- [ ] Record any ambiguity as a question for the owner before changing mappings.

## Strict change boundary

Until the owner explicitly approves implementation:
- No changes to `index.html`, `syllabus.json`, `questions.json`, test HTML files, or other application assets.
- No Supabase SQL, table, policy, storage, or student-data changes.
- No Cloudflare configuration or deployment.
- Documentation may be updated to preserve confirmed decisions and audit progress.


## NCERT alignment audit — 2026-12-03 (read-only)

### Current repository evidence
- Re-fetched current `syllabus.json` (blob SHA `bfbb41195384250fa9d33a7f17838f0d57333a02`), `questions.json` (SHA `f24d3575cc4a42804bd1ddc38aadce0614508f6f`), `ncert.json` (SHA `31c7775418dd8e91b3d03cc6e930f653cfeb1cd3`) and `mapped.json` (SHA `812cee18b540c5298d3178e8a34158f708ea6f30`).
- Current `ncert.json` contains 606 question records across seven sections: Varg2 s01=101, s02=133, s03=56, s04=78, s07=31, s08=140, s09=67.
- **No NCERT question section exists for Arithmetic Maths (varg2-s12) or any of its six main topic IDs** (`varg2-s12-t01` through `t06`).
- Current `questions.json` has no records directly tagged with those six main topic IDs. Profit & Loss subtypes `pl-01` through `pl-22` have 158 records total, distributed as follows:
  `3,4,9,6,8,2,3,6,2,13,5,5,6,12,13,11,1,16,3,10,9,11`.
- These are source counts only. They do not establish NCERT alignment or question quality.

### NCERT curriculum evidence used for concept mapping
Official NCERT references checked:
- Class VII Mathematics Exemplar, Unit 7 “Comparing Quantities”: includes profit/loss percentage, partial sale of goods, interest, percentage and discount examples: https://www.ncert.nic.in/pdf/publication/exemplarproblem/classVII/Mathematics/gemp107.pdf
- Class VIII Mathematics Exemplar, Unit 9 “Comparing Quantities”: includes successive discounts, compound interest and mixed profit/loss examples: https://www.ncert.nic.in/pdf/publication/exemplarproblem/classVIII/mathematics%28hindi%29/hhep209.pdf
- Class VIII Mathematics Exemplar, Unit 10 “Direct and Inverse Proportion”: includes speed/distance, men-work inverse proportion, simple interest proportion and unit-rate applications: https://www.ncert.nic.in/pdf/publication/exemplarproblem/classVIII/mathematics/heep210.pdf
- NCERT Class VIII rationalised-content booklet lists “Comparing Quantities” subtopics including increase/decrease percent, buying/selling, CP/SP, profit/loss and compounded rate: https://www.ncert.nic.in/pdf/BookletClass8.pdf
- NCERT official exemplar index lists Ratio & Proportion and Comparing Quantities units: https://ncert.nic.in/exemplar-problems.php

### Provisional topic-wise alignment (concept mapping, not certification)
| Arithmetic main topic / subtype | NCERT concept connection | Provisional status |
|---|---|---|
| Ratio & Proportion | Ratio, proportion, unitary method; Class VIII proportional reasoning | Direct NCERT foundation |
| Simple & Compound Interest | Class VII Comparing Quantities includes interest; Class VIII includes compounded rate / compound interest | Direct NCERT foundation |
| Percentage | Class VII/VIII Comparing Quantities: percent increase/decrease | Direct NCERT foundation |
| Profit & Loss | Class VII/VIII Comparing Quantities: CP, SP, profit/loss, discount | Direct NCERT foundation |
| Time & Distance | Class VIII Direct & Inverse Proportion includes speed and distance-time relationships | Direct concept connection |
| Average, Age & Work | Work/person-days connects to inverse proportion; age word problems connect to linear equations; average connects to data handling/mean | Mixed: split concepts and verify chapter/class per question |

### Profit & Loss Type 1–22 — provisional NCERT fit
This classification compares the type title and a sample record from the current repository with NCERT exemplar concepts. It is not a question-by-question correctness audit.

- **Strong/direct concept overlap:** Type 1 (CP/SP/profit-loss basics), Type 2 (profit/loss percent), Type 15 (discount + profit), Type 18 (successive discounts).
- **Related NCERT concept but competitive-exam extension / multi-step:** Type 3 (CP/SP ratio), Type 5 (partial quantity sale), Type 6 (buy/sell rate and unitary method), Type 7 (equal quantities at different rates), Type 10 (combined articles/overall profit), Type 14 (items per rupee), Type 16 (markup then discount), Type 19 (free-article offers), Type 20 (partial loss and remaining quantity).
- **Advanced extension; not established as a direct NCERT exemplar pattern from the sources checked:** Type 4 (multiple linked conditions), Type 8 (gain/loss difference), Type 9 (changed CP and SP conditions), Type 11 (two items at same SP with opposite profit/loss), Type 12 (simultaneous equations in purchase-cost context), Type 13 (chain transactions), Type 17 (extra cost/discount scenario), Type 21 (adulteration), Type 22 (false weight with discount).
- **Important:** “Advanced extension” does not mean remove these types. They remain under Profit & Loss as the owner explicitly directed. Label them as competitive-exam/advanced practice rather than claiming every type is directly NCERT-based.
- Type 12's sample question is primarily a pair of linear equations involving books and pens, not a conventional profit/loss question. Keep it under Profit & Loss per owner instruction, but flag its underlying concept as algebraic equations for later owner review.

### Audit limits / next checks
- The above is a concept-level comparison based on official NCERT exemplar examples and a sample question per subtype. It does not yet validate all 158 individual Profit & Loss records, solutions, answer keys or translations.
- Next inspect every record in Type 1–22 for duplicate IDs, missing/incorrect Hindi-English text, correct answer/solution consistency, and whether the actual problem matches its type title.
- For the remaining five Arithmetic Maths topics, inspect each existing subtype/question set and map it to a specific NCERT class/chapter/concept. Do not create new NCERT questions or alter existing data until the owner approves.
- Keep a separate label for “NCERT concept-based” versus “NCERT textbook/exemplar question” versus “competitive-exam extension”; do not call an original/rewritten question an exact NCERT question.

### Change boundary
Read-only source inspection and documentation only. No application files, question records, syllabus data, Supabase or deployment were changed.


## Owner-approved Profit & Loss type consolidation — 2026-12-03 (documentation only)

The owner approved consolidating the 22 existing Profit & Loss types into 10 display groups. The current source count is 158 questions. Preserve every question; this is a grouping proposal for later implementation, not permission to edit application data.

| New display group | Existing type IDs/numbers | Question count |
|---|---|---:|
| 1. CP, SP एवं लाभ-हानि की मूल गणना | 1, 2, 3 | 16 |
| 2. शर्त आधारित लाभ-हानि | 4, 8, 9 | 14 |
| 3. क्रय-विक्रय की संयुक्त गणना | 12, 13 | 11 |
| 4. मात्रा एवं दर आधारित प्रश्न | 5, 6, 7 | 13 |
| 5. एक से अधिक वस्तुओं पर लाभ-हानि | 10, 11 | 18 |
| 6. प्रति रुपये एवं मिश्रित मात्रा वाले प्रश्न | 14, 20 | 22 |
| 7. छूट, अतिरिक्त खर्च एवं ऑफर | 15, 17, 19 | 17 |
| 8. अंकित मूल्य एवं छूट | 16 | 11 |
| 9. क्रमिक छूट (Successive Discount) | 18 | 16 |
| 10. मिलावट एवं गलत माप | 21, 22 | 20 |
| **Total** | **1–22** | **158** |

Validation: counts sum to 158; largest group has 22 questions, within the owner's maximum of 25. Keep original type IDs as internal provenance so questions can be traced and no records are lost. Do not infer new question assignments.

**Boundary:** Owner approved the 10-group documentation structure only. No changes to `syllabus.json`, `questions.json`, app code, UI, Supabase, Cloudflare or deployment. Before implementation, re-fetch source files and validate type IDs/counts again.
