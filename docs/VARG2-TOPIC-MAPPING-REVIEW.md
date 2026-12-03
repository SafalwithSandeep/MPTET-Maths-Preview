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
