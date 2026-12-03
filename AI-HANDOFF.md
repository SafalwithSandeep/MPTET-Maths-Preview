# AI HANDOFF — Safal with Sandeep

> **Read this file first before changing the project.** This is the project continuity note for ChatGPT and any other AI assistant. Then read the linked documents under `docs/`.

## 1. Project identity
- Project/site: **Safal with Sandeep** (MP exam mock-test and PYQ platform).
- GitHub repository: `SafalwithSandeep/MPTET-Maths-Preview`
- Default branch: `main`
- Main frontend entry: `index.html`
- Live Worker URL: https://mptet-maths-preview.varg2math.workers.dev/
- Architecture: static HTML/CSS/JavaScript frontend served as Cloudflare Worker static assets; Supabase for auth, database, RPC and Storage.

## 2. Start here — documentation map
- `docs/MASTER-PROJECT-GUIDE.md` — **read this first after this handoff**; explains the website, roles, every navigation section, design direction, all 20 Vibe Coding points and how future updates must be recorded.
- `README.md` — repository quick start and onboarding entry point.
- `docs/README.md` — documentation index and audit notes.
- `docs/PRD.md` — canonical current product requirements.
- `docs/PRD-DOC-04.md` — legacy detailed product notes.
- `docs/APP-FLOW-DOC-02.md` — app flow and student journey.
- `docs/ARCHITECTURE.md` — canonical architecture baseline.
- `docs/API.md` — canonical API/service contracts.
- `docs/TRD-DOC-83.md` — legacy technical notes.
- `docs/DESIGN.md` — canonical design system.
- `docs/UI-UX-DOC-85.md` — legacy UI/UX notes.
- `docs/DATABASE.md` — canonical live database reference.
- `docs/DB-SCHEMA-DOC-06.md` — legacy database notes.
- `AGENTS.md` — instructions for coding agents.
- `docs/BUILD-PLAN.md` — completed, partially verified and pending work.
- `docs/PROJECT-STATUS.md` — dated audit / progress log.

## 3. Product and UI decisions — preserve these
- Main navigation is: **Home, Test, PYQ EXAM TEST, Revision, Profile**.
- Do not add a separate Leaderboard navigation item unless the owner explicitly asks.
- Keep the weekly leaderboard preview on Home and the weekly leaderboard popup before a new test.
- Keep per-test leaderboard functionality.
- Weekly leaderboard display: Top 3 podium centered; ranks 4–20 in a readable table. Include rank, student name, weekly total correct and total time spent in tests.
- User prefers strong readable colors, clear time column and a simple step-by-step workflow.
- User expects explanations and progress updates in Hindi/Hinglish.
- Make scoped changes only; avoid unrelated UI/database changes.

## 4. Database / leaderboard facts already established
- Supabase project reference: `bhlipwxfqwpcfcwcfpjz` (region ap-south-1).
- Weekly leaderboard RPC: `public.weekly_leaderboard()`.
- Intended week window: Monday 00:00 IST to next Monday 00:00 IST (end-exclusive).
- Aggregation is per student; score/correct total and total seconds are returned, with Top 20 ranking.
- First attempt per student/test is intended to count; a unique index on `(user_id, ty)` for non-null user IDs was part of the implementation.
- RPC execution is restricted to authenticated users (as previously audited).
- Do not assume these details remain unchanged: inspect the live schema/RPC before any database modification.
- Bitmap tables `public.student_answer_bitmaps`, `public.bitmap_test_questions`, and `public.bitmap_tests` were explicitly dropped on 2026-12-02 and their absence was verified. **Do not recreate them** unless explicitly requested.
- Do not delete student profiles, attempts, test records or unrelated tables.

## 5. Latest deployment audit — 2026-12-02
- GitHub latest commit observed during audit: `d152098bd1077d0e0e539bba35372baad6ae2b9d` (documentation/build-plan commit; 06:42:35 UTC).
- Cloudflare Worker exists as `mptet-maths-preview`.
- Cloudflare reported latest deployed version **33**, version ID `f640b443-e74b-4ca3-aef5-83c3c57b21d5`.
- Deployment record ID: `684e5e2a-7911-4dce-9f79-44f608881d0b`; created 06:44:36 UTC; traffic allocation 100%.
- Version metadata shows static assets and compatibility date `2025-01-01`.
- **Important qualification:** Cloudflare's deployment record did not expose the GitHub commit SHA. Therefore deployment existence and 100% traffic are verified, but an exact source-content match between GitHub `main` and the deployed assets is **not proven**.
- Do not tell the owner that the latest GitHub code is definitely live until content is independently compared or the deployment pipeline proves the commit mapping.

## 6. Canonical documentation baseline — 2026-12-02
- Created `docs/PRD.md`, `docs/DESIGN.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/API.md` and root `AGENTS.md` from current source and read-only live Supabase inspection.
- `docs/README.md` is the documentation index. Older DOC-numbered files are retained for continuity; canonical docs take precedence when they differ.
- Live public schema currently lists 10 tables. Frontend references `exam_questions` and `type_overrides` that were not found in that listing; treat as unresolved until traced.
- `wrangler.jsonc` currently names the project `memo`, while previously observed deployed Worker is `mptet-maths-preview`; do not deploy or rename until the release workflow is confirmed.
- These documents are a current-state draft baseline, not owner-approved future scope or a production security certification.

## 7. Immediate next work
Follow `docs/BUILD-PLAN.md` in order. Deployment metadata check is complete but exact source match remains partially verified. Next run a safe end-to-end smoke test:
1. Check the live site loads and inspect its current navigation.
2. With an authorized test account, verify Google sign-in and profile.
3. Open a non-destructive test and verify submit/result.
4. Verify attempt count and duplicate-attempt behavior without modifying real student data.
5. Verify Home weekly leaderboard and its time column.
6. Verify PYQ categories and representative test files.
7. Record date, tested URL, commit/version identifiers, results and failures in `docs/PROJECT-STATUS.md`.

Do not use real student accounts for destructive testing. Do not create/delete production records unless explicitly authorized.

## 8. Safe change workflow for every AI
1. Read this handoff and relevant docs before acting.
2. Inspect current GitHub `main` and live Supabase/Cloudflare state; these can change after this note.
3. Fetch the latest file and SHA before editing it. Never overwrite using a stale SHA.
4. For code changes, keep the diff narrow and explain which files will change.
5. For database changes, inspect schema, constraints, RLS, grants and dependencies first. Back up/avoid destructive actions.
6. After changes, verify the file/SQL result and report exact evidence.
7. Update `docs/PROJECT-STATUS.md` and `docs/BUILD-PLAN.md` so the next AI can continue.
8. Never claim deployment, tests, security review or success unless directly verified.

## 9. Security / secrets
- Never commit Supabase service-role keys, OAuth client secrets, Cloudflare API tokens, passwords, private student data or personal access tokens.
- Public frontend configuration may contain a Supabase anon/publishable key, but verify current policy and RLS before exposing or changing it.
- Do not paste credentials into this handoff. Use secure platform secrets/configuration.

## 10. Owner communication
Give concise Hindi/Hinglish updates. Work incrementally: one logical step at a time. Clearly separate **done**, **verified**, **partially verified**, and **pending**. Ask only when a decision or permission is genuinely required.


## Security audit baseline — 2026-12-02
Read [docs/SECURITY-AUDIT.md](./docs/SECURITY-AUDIT.md) before any security or database change. Read-only review found: broad API-role table privileges including TRUNCATE; public SELECT of all live_tests rows including inactive tests; client-submitted scores trusted by weekly leaderboard; leaked-password protection disabled; SECURITY DEFINER RPC advisories; public HTML/question-image buckets. S-01 has since been partially remediated as documented below. S-02 remains owner-deferred. Do not modify additional live grants/RLS/Auth/Storage without the owner's explicit approval. Do not delete student data.


## Latest live security change — 2026-12-02
- Owner approved S-01 only. Migration `20261202072019_revoke_excess_table_privileges_api_roles` revoked TRUNCATE, REFERENCES and TRIGGER from `anon` and `authenticated` on all 10 existing public relations.
- Verified both API roles now have zero existing public relations with those three privileges; SELECT/INSERT/UPDATE/DELETE remain on all 10.
- Default privileges for future public tables created by `postgres` were corrected. Changing `supabase_admin` defaults failed with permission denied; this remains a documented residual risk.
- No student/test/question rows, RLS policies, Storage objects, frontend code or deployment were changed.
- S-01 is partial, not fully closed. S-02 was explicitly deferred by the owner; do not change `live_tests` policy without asking again.
- See `docs/SECURITY-AUDIT.md`, `docs/DATABASE.md`, `docs/PROJECT-STATUS.md` and `docs/BUILD-PLAN.md` for evidence.


## Latest owner decisions — Varg 2 topic mapping (2026-12-03)
Read `docs/VARG2-TOPIC-MAPPING-REVIEW.md` before continuing this work.
- Quadratic Equations and Arithmetic Progression stay separate; no merge/rename/removal.
- Advance Maths topic pages show a PYQ link only; question records come from the separate PYQ Library (avoid duplicated question copies).
- Varg 2 Pre syllabus/topics/types/questions are already present; do not rebuild them.
- Existing Advance Maths topics stay as-is.
- Arithmetic Maths has six main topics: Ratio & Proportion; Simple & Compound Interest; Percentage; Profit & Loss; Time & Distance; Average, Age & Work (Arithmetic).
- Profit & Loss Type 1–22 belong under Profit & Loss.
- Owner will specify exact placement later where needed. Ask rather than infer.
- **No implementation has been approved.** Only documentation updates are permitted at this stage. Do not edit app files, Supabase, Cloudflare or deploy.


## NCERT alignment review update — 2026-12-03
- Read `docs/VARG2-TOPIC-MAPPING-REVIEW.md` for the latest source hashes, NCERT references and provisional type-wise concept classification.
- Current `ncert.json` has 606 records in seven sections; it has no NCERT section/questions for Arithmetic Maths `varg2-s12` or its six main topics.
- Profit & Loss `pl-01`–`pl-22` have 158 source question records in `questions.json`. The current review classifies type titles/sample records provisionally; it does not certify all 158 questions.
- Do not call all 22 types “direct NCERT questions”: separate direct NCERT concept overlap, multi-step extension and advanced competitive-exam extension.
- Official NCERT Class VII/VIII Exemplar references are recorded in the review document.
- Next: inspect every Profit & Loss question record, including bilingual text, answer and solution, then map the remaining five Arithmetic Maths topics. Documentation-only; no source data edits approved.


## Owner-approved Profit & Loss grouping — 2026-12-03

- Owner approved consolidating 22 Profit & Loss display types into **10 groups**, with no group exceeding **25 questions**.
- Total source questions: **158**; proposed group counts: 16, 14, 11, 13, 18, 22, 17, 11, 16, 20 (maximum 22).
- Read `docs/VARG2-TOPIC-MAPPING-REVIEW.md` for the exact group names and old-type membership.
- Keep every question and retain old type IDs internally for traceability.
- This approval covers documentation/planning only. Do not edit `questions.json`, `syllabus.json`, application code/UI, Supabase, Cloudflare or deploy without a separate explicit approval.
- Re-fetch source files and recount before implementing.


## Navigation and dashboard planning update — 2026-12-03
Read these documents before continuing navigation work:
- `docs/NAVIGATION-APPROVED-SPEC.md`
- `docs/NAVIGATION-IMPLEMENTATION-CHECKLIST.md`
- `docs/PRE-MAINS-DASHBOARD-DATA-MAP.md`
- `docs/ADVANCE-MATHS-PYQ-LINK-FIX-PLAN.md`

Owner's approved direction:
- Desktop horizontal top menu; mobile hamburger plus existing five-item bottom navigation.
- Keep Home, Test, PYQ Exam Test, Revision, Profile in the bottom bar; no separate Leaderboard bottom item.
- Separate Varg 2 PRE and MAINS dashboard landing pages.
- Keep current Topic → Type → Questions flow and existing question records.
- Separate Notes/PDF Library is a future design item; browser screenshot prevention cannot be guaranteed.
- Preserve existing Home welcome and quote exactly.
- Preserve `memo-v3.html` byte-for-byte.
- Keep existing dark blue/orange visual identity.
- The owner asked that each completed stage and next step be saved in GitHub docs for future AI handoff.

Latest read-only findings:
- PRE main syllabus is `syllabus.json` → `varg2.sections`; 12 sections and 120 base types in the inspected source.
- MAINS syllabus is `mains.json`: 29 types, 913 source question records.
- Probability is separate in `pbq.json`: 9 types, 119 records.
- `v2m.json` is a separate Varg 2 Mains 2025 paper/practice set: 32 types, 400 questions; do not merge into syllabus.
- Arithmetic Maths has six existing child topic IDs under `varg2-s12`. `mapped.json` has a source-level key mismatch: mapped topic IDs are looked up as if they were section IDs. See the PYQ fix plan.
- Existing topic-wise PYQ pages are `pyqall` / `pyqex`; they group by exam/topic text and do not currently expose a verified child-topic-ID filter.

Important workflow:
- Continue read-only audits and documentation only until the owner explicitly approves app changes.
- After each completed stage, save a concise GitHub doc and update this handoff with commit SHA and next step.
- Do not edit app code, question data, Supabase, Cloudflare, or deploy without explicit approval.
- Do not claim browser testing unless it was actually performed.


## MPTST 2025 Varg 2 Mains mapping — next session (2026-12-03)
- Owner's next requested task: map all 29 existing `mains.json` types to the official 20 units in the Varg 2 Mains syllabus PDF, under the dashboard/work label **MPTST 2025**.
- Exact PDF unit names and numbering must be transcribed from the owner's PDF. Do not infer units from generic subject headings or force uncertain mappings.
- Preserve existing type IDs and question data; no merge, rename, deletion, duplication, live code edit, or deployment is authorized by this mapping request.
- Detailed task, the 29 existing type IDs/names, source inventory, mapping workflow, and PDF retrieval note: `docs/MPTST-2025-MAINS-20-UNIT-MAPPING.md`.
- A Library search did not locate the PDF under MPTST 2025 / Varg 2 Mains syllabus terms. It may have been uploaded in a different conversation or indexed under another title. If still unavailable next session, ask owner to attach it again; do not invent the 20 units.
- The local PRE/MAINS HTML preview was **not** updated on 2026-12-03 because Data Analysis was unavailable due to its usage limit. The UI estimated approximately 23 hours 50 minutes until availability may return; this is not guaranteed. Resume preview correction only when available and use the official PDF mapping. Do not claim the file was edited.
- User plans to resume from tomorrow; no automatic continuation or notification is scheduled.


## MPTST 2025 PDF structure clarification (2026-12-03)
- Prior conversation context confirms the uploaded 20-unit MPTST 2025 Mains syllabus was divided as: Mathematics Units 1–10, Physics Units 11–15, Chemistry Units 16–20.
- The 29 types in `mains.json` are Maths; map them only to Maths Units 1–10. Do not map Maths types to Physics/Chemistry Units 11–20.
- Exact unit titles/subtopics/page references were not preserved, and the PDF was not found in current Library search. Ask owner to attach the PDF again before detailed mapping; do not invent unit titles.
- Details are recorded in `docs/MPTST-2025-MAINS-20-UNIT-MAPPING.md`.


## Maths unit mapping progress (2026-12-03)
- Found a publicly indexed “Madhyamik Shikshak – Teacher Selection Test” syllabus PDF at https://mpcareer.in/wp-content/uploads/2025/01/MS_PS_TST_Syllabus.pdf. Its footer says Madhyamik/Prathmik Teacher Selection Exam 2024, despite the PDF being hosted in Jan 2025. It contains Maths Units 1–10; the overall 20-unit split matches remembered context, but confirm it is the same source the owner calls MPTST 2025 before implementation.
- A candidate mapping for all 29 `mains.json` types to Maths Units 1–10 is documented in `docs/MPTST-2025-MAINS-20-UNIT-MAPPING.md`. Key distinctions: mn-C4 stays Unit 2, mn-C15 Unit 6; mn-C19 Unit 7, mn-C29 Unit 10; Statistics and Measures of Dispersion both Unit 8.
- No code, source JSON, database, or live website was changed. Keep `pbq.json` and `v2m.json` separate. Next: present mapping for owner review and confirm source version before any dashboard implementation.
