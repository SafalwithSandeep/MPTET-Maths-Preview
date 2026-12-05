# PRE Dashboard Preview Progress — 2026-12-05

## Scope
Work is limited to the existing Preview branch. Do not merge to `main`, deploy Cloudflare, or change Supabase during this phase.

## Completed in this Preview update
- Reorganized `varg2-pre-catalog.json` into six Advance Maths subjects:
  1. Algebra — 15 original HTML files
  2. Geometry — 17 original HTML files
  3. Mensuration — combined 2D + 3D, 21 original HTML files
  4. Trigonometry — 9 original HTML files
  5. Coordinate Geometry — separate subject, currently 0 original HTML files
  6. Other Advance Maths · Number System — 12 original HTML files
- Kept all 13 Arithmetic Maths topics and their 76 original HTML files.
- Preserved all 150 original HTML file paths; no original HTML file was edited.
- Updated PRE resource mapping:
  - Number System → existing NCERT section `varg2-s01`
  - Algebra → existing NCERT section `varg2-s02`
  - Coordinate Geometry → existing NCERT section `varg2-s03` (56 questions), shown separately from Geometry
  - Trigonometry → existing NCERT section `varg2-s04`
  - Geometry and Mensuration are not mapped to unrelated NCERT data.
- Existing PYQ mappings retained where they already existed; Mensuration 2D/3D now uses the combined Mensuration catalog id.
- No new questions or question counts were fabricated.

## Data audit findings
- Existing `ncert.json` contains 606 questions across seven sections:
  - Real Numbers 101
  - Polynomials 133
  - Coordinate Geometry 56
  - Trigonometry 78
  - Quadratic Equations 31
  - AP/GP/HP 140
  - Probability 67
- It does not currently contain the requested 225 Mensuration NCERT questions or the five requested Geometry NCERT topic banks.
- `practice.json` contains 241 practice-sheet questions, including 90 Mensuration and 40 Coordinate Geometry questions. These remain Practice Sheets and must not be mislabeled as the requested NCERT banks.
- Empty/absent topic banks must continue to show a clear unavailable state; do not invent questions or counts.
- Profit & Loss Type 1–22 records have not been deleted. Existing `custom_questions` records must not be assumed to belong to those types without verified IDs/mapping.

## Validation performed
- Parsed the updated catalog JSON successfully.
- Confirmed six Advance Maths subjects and 13 Arithmetic topics.
- Confirmed total original HTML paths remain 150 (74 Advance + 76 Arithmetic).
- Parsed the inline JavaScript successfully with a syntax check.
- No Supabase writes, Main-branch changes, or Live deployment were performed.

## Next required Preview tasks
1. Open and test the actual Preview website on desktop and mobile.
2. Confirm every Original HTML path opens in a new tab and its original file remains unchanged.
3. Test Practice/Test flow for each currently available NCERT/PYQ bank; verify empty banks show unavailable.
4. Inspect the existing Admin controls. The current Admin topic rename/delete controls operate on the legacy syllabus/custom topic tables, not necessarily on the new static PRE catalog. Do not claim catalog topics can be deleted from Admin until a persistent, authorized implementation is verified.
5. If catalog-level Admin add/delete is required, design and review the minimum Supabase schema/RLS change first; do not apply it before the Preview UI and data mapping are approved.
6. Reconcile the missing Geometry/Mensuration NCERT banks only from question data already present in the website/repository. Do not ask for or fabricate external question sets.
7. Keep Profit & Loss Type 1–22 untouched until the exact records are positively identified.
8. Request the user's explicit approval before merging to `main` or deploying.

## Changed files in this update
- `varg2-pre-catalog.json`
- `index.html`
- This progress note
