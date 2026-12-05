# Final Maths Dashboard Plan — Preview Execution Status (2026-12-05)

## Owner's approved target
- Maths Dashboard → Advance Maths (6 subjects) and Arithmetic Maths (13 topics).
- Each subject/topic offers Type-wise Original HTML, NCERT Questions, and PYQ.
- Mensuration NCERT target: six groups, 225 questions.
- Geometry NCERT target: five Geometry groups, 180 questions, plus Coordinate Geometry separately with 56 questions (236 combined requested inventory).
- Preserve all 150 original HTML files unchanged; open each in a new browser tab.
- Keep all 13 Arithmetic topics visible, including zero-question topics.
- Practice and Test must use existing app engine. Test requires Google login.
- Keep missing banks visibly unavailable; never invent questions/counts.
- No Supabase/Main/Live changes until Preview QA and owner approval.

## Verified Preview implementation
- Catalog: 6 Advance subjects + 13 Arithmetic topics.
- Original HTML: 150 unique paths; all 150 currently resolve to paths in the Preview branch tree. No source HTML path or blob was modified by this integration.
- Student navigation: Maths Dashboard → category → subject/topic → three resource options. Original HTML opens via a new tab handler.
- Existing Practice/Test handlers are used for question-bank resources. Existing startTest() enforces Google login; startPL() currently also enforces Google login. Do not loosen authentication without owner review.
- Existing test timer, resume storage and submit/result handlers remain the shared engine; full browser behavior still needs QA.

## Existing question-bank audit
- ncert.json contains 606 verified questions in seven sections:
  - Number System 101
  - Polynomials + Linear Equations 133
  - Coordinate Geometry 56
  - Trigonometry 78
  - Quadratic Equations 31
  - AP/GP/HP 140
  - Probability 67
- Preview integration now maps:
  - Other Advance Maths / Number System: 101
  - Algebra: 164 (Polynomials + Linear Equations + Quadratic Equations), deduplicated by question ID
  - Coordinate Geometry: 56 (kept separate from Geometry)
  - Trigonometry: 78
- Requested Geometry NCERT groups (Lines & Angles 28, Congruency 20, Quadrilateral 39, Circle-I 42, Circle-II 51) are not present as a verified question bank in the repository.
- Requested Mensuration NCERT groups (26+16+20+26+73+64 = 225) are not present as a verified NCERT bank in the repository.
- Do not use Practice Sheet (241 records), Mains (913 records), or PYQ records as substitutes for these missing NCERT sets.
- PYQ connected:
  - Geometry: 61 explicit Varg 2 PRE topic-tagged records (6 Lines & Angles, 24 Triangles, 16 Quadrilaterals & Polygons, 15 Circles).
  - Mensuration: 99 explicit Varg 2 PRE Mensuration records; combined, not 2D/3D-split.
- Other PRE subjects/topics only show a PYQ bank when a verified topic mapping exists; otherwise show unavailable.
- Arithmetic topics remain visible; no unsupported NCERT/PYQ mapping is fabricated.

## Arithmetic and deletion safeguards
- All 13 Arithmetic catalog topics are present, with 76 Original HTML type files in total.
- The current 50 custom_questions rows tagged c1 are not proven to be Profit & Loss Type 1–22. No deletion has been performed.
- Exact Profit & Loss Type 1–22 records must be identified by source IDs and reviewed before any delete.

## Validation performed
- All 150 catalog paths are unique and exist in the Preview branch tree.
- All inline JavaScript in the updated index.html passes syntax parsing.
- Question-bank counts verified against source JSON; Geometry/Mensuration PYQ IDs are unique.
- Static source checks only. No real desktop/mobile browser session was available in this execution, so buttons, popup behavior, authentication, timer, resume, auto-submit, analysis, and Supabase result persistence are not certified yet.

## Remaining work — 4 phases
1. **Question-bank completion:** locate/add only verified source files for the missing 180 Geometry NCERT + 225 Mensuration NCERT questions; audit remaining topic-wise PYQ mappings and preserve unique IDs.
2. **Browser QA:** desktop and mobile: dashboard navigation, all 150 new-tab HTML paths, resource empty states, Practice, Google-login gate, Test timer, resume/expiry auto-submit, submit, analysis, and no duplicate rank on reattempt.
3. **Supabase audit:** read-only first; confirm current schema and student data, then propose only necessary changes. Verify profiles/results preserved and identify Profit & Loss Type 1–22 records before any deletion.
4. **Release:** owner reviews Preview and explicitly approves; only then merge to Main, deploy Worker, and run Live smoke tests.

## Latest commits
- Geometry/Mensuration PRE PYQ Practice/Test integration: 3aeceb2445edf27eea214892ca87b458a9c1d27c
- Integration audit note: 96b7df3c8c3861619e0e5a723bccd57b4fce13e2
- Tracker and AI handoff checkpoint: 6f1739cfd3f0f2ee186d3bf07880f068b3a97c93, c983c61b543612777560740f22cb9438b7e8896f
- Algebra NCERT mapping correction: 55008c9198392db308262024505e539eb399af2b

## Protected areas
No Supabase write, Main merge, Cloudflare Worker deployment, Live site change, student-data mutation, or Profit & Loss deletion has been performed.


## 2026-12-05 — Preview release and Supabase audit checkpoint
- Read-only Supabase project audit completed for `mptet-mock` (ap-south-1). All 10 listed public tables have RLS enabled; no new table/schema change is required for the dashboard preview.
- Supabase security/performance warnings are documented separately. No policy, RPC, Auth, Storage, schema or student-data changes were made.
- Isolated Worker config exists as `wrangler.preview.jsonc` and targets `mptet-maths-dashboard-preview`; root config remains the shared Worker `mptet-maths-preview`.
- Preview deployment is still pending: Cloudflare Worker-list access required additional authorization and the request was declined. No retry, deployment or Worker mutation was performed.
- Actual laptop/mobile browser QA remains pending until an authorized preview URL/browser session exists. See [Preview Release Readiness & Supabase Audit](./PREVIEW-RELEASE-READINESS-SUPABASE-AUDIT-2026-12-05.md).
- No Main merge, Live deployment, Supabase write or student-data mutation.
