# Project Status & Verification Log

## 2026-12-02 — Documentation baseline and deployment metadata audit

### GitHub
- Repository: `SafalwithSandeep/MPTET-Maths-Preview`
- Branch: `main`
- Latest commit observed: `d152098bd1077d0e0e539bba35372baad6ae2b9d`
- Documentation set created under `docs/`; see [README](./README.md).

### Cloudflare
- Worker: `mptet-maths-preview`
- Latest observed version: **33**
- Version ID: `f640b443-e74b-4ca3-aef5-83c3c57b21d5`
- Deployment ID: `684e5e2a-7911-4dce-9f79-44f608881d0b`
- Deployment timestamp: `2026-12-02T06:44:36Z`
- Traffic allocation: 100% to version 33.
- Version reports static assets and compatibility date `2025-01-01`.

### Verification conclusion
- **Verified:** Worker exists; version 33 exists; deployment record assigns 100% traffic to it.
- **Not verified:** Exact content equality between GitHub `main` and deployed static assets. Cloudflare deployment metadata did not provide the Git commit SHA.
- **Not yet performed:** Full browser-based smoke tests for sign-in, profile, test submit, duplicate attempts, weekly leaderboard, PYQ and revision flows.

### Next action
Run the smoke-test sequence in [Build Plan](./BUILD-PLAN.md) using an authorized test account and non-destructive test data. Add results here with date, tested URL, version/commit and pass/fail evidence.

---

## How to maintain this log
Append a new dated section for each meaningful implementation, schema change, deployment or QA pass. Never erase earlier findings; correct them with a newer dated entry and explain what changed.


## 2026-12-02 — Smoke-test attempt (source-level checks only)

### GitHub source inspection
- Fetched current `index.html` from `main`; blob SHA: `1742ba0c9df935f7da7a0eb789b9ad66d5060e80`.
- **Verified in source:** bottom navigation contains exactly five items: Home, Test, PYQ EXAM TEST, Revision and Profile.
- **Verified in source:** weekly leaderboard calls `db.rpc('weekly_leaderboard')`; the source includes a time-formatting helper for total seconds.
- Fetched `PYQ-EXAM-TEST/exam-index.json`; blob SHA: `c616f15273eacd4ae67d591d504a9002fe899435`.
- **Verified in catalogue:** five exam groups are listed (MP ASI 2026; Group 2 Sub Group 4 2026; Varg 2 Mains 2025 Maths; Varg 2 Mains 2025 Science; Varg 2 Pre 2023 Maths). This is a source check, not proof that each hosted HTML test opens.

### Live-site test limitation
- Attempted to open `https://mptet-maths-preview.varg2math.workers.dev/` through the available web viewer; it returned an access/fetch error.
- A direct network request from the execution environment also failed at DNS resolution. Therefore no live HTTP status, rendered UI, JavaScript console, navigation interaction, or deployed asset content could be verified in this run.
- No Google sign-in, profile, test submission, attempt write, leaderboard query, or revision interaction was attempted. No production database rows were changed.

### Result
- **Verified (GitHub source only):** five navigation labels; weekly RPC call and time formatter; five PYQ exam groups in catalogue.
- **Blocked / pending:** all live browser checks, OAuth/profile, test submit/result, duplicate-attempt behavior, live leaderboard data/time column, representative PYQ opening and Revision flows.
- Next action: perform the live smoke test from an actual browser session with an authorized test account; use a non-production/test identity where possible. Record screenshots or exact observed outcomes before changing any code.


## 2026-12-02 — Follow-up deployment and duplicate-attempt source audit

### Owner-reported live check
- Owner reports that the live website is opening and the visible website flow is working.
- This is recorded as an owner-reported check, not an independently observed browser test. No screenshots or test-account evidence were supplied in this turn.

### Cloudflare deployment re-check
- Worker: `mptet-maths-preview` in the connected Varg2math Cloudflare account.
- Latest deployment returned by Cloudflare: `8df52544-eeb7-452d-b45a-b7d999de93bf`.
- Latest assigned version: `be475c15-aae7-4871-96d7-9b334f400659`, with 100% traffic.
- Deployment timestamp: `2026-12-02T06:53:16.098646Z`.
- This supersedes the previously recorded version 33 deployment as the latest observed deployment.
- Exact GitHub commit-to-deployed-asset equality remains unverified.

### Duplicate-attempt source review
- Current `index.html` fetched from `main`; blob SHA: `1742ba0c9df935f7da7a0eb789b9ad66d5060e80`.
- `stSave()` inserts a row into `test_attempts`.
- It treats Postgres error code `23505` as an already-existing attempt and returns `alreadyAttempted: true`; other insert errors stop the save flow.
- After a duplicate conflict, the source continues to request the per-test rank and leaderboard.
- This confirms the frontend handling exists in source only. A real duplicate submission test still requires an authorized test account and verification that the database unique constraint is present and behaves as expected.

### Safety of this check
- Read-only GitHub and Cloudflare metadata calls only.
- No website code, deployment, Supabase schema, student profile, or attempt data was changed.


## 2026-12-02 — Duplicate-attempt database constraint verification

### Supabase schema inspection (read-only)
- Inspected the live `public.test_attempts` table definition and indexes through Supabase.
- **Verified:** unique partial index `test_attempts_one_rank_per_user_test` exists:
  `UNIQUE (user_id, ty) WHERE user_id IS NOT NULL`.
- **Verified:** `id` is the primary key and `user_id` references `auth.users(id)`; no other unique index is defined on this table.
- The index enforces at most one row per authenticated user and test key (`ty`), while rows with a null `user_id` are outside this uniqueness rule.
- This matches the frontend's intended one-counted-attempt-per-user/test design.

### Frontend behavior review
- The current `stSave()` insert sends the authenticated `user_id` and test key `ty`.
- It treats SQLSTATE `23505` as an already-existing attempt, then requests rank/leaderboard data.
- Since the table currently has the expected partial unique index and primary key only, the duplicate path is structurally consistent with the intended constraint. A live second-submit test is still required to prove the browser flow end-to-end.
- Future hardening candidate: check the reported constraint name as well as `23505`, so an unexpected uniqueness error cannot be mistaken for a normal repeat attempt.

### Result and safety
- **Completed:** source review plus live database schema/index verification.
- **Not performed:** no insert/update/delete, no schema change, no student rows read or changed for this check, no deployment.
- **Still pending:** end-to-end test using a dedicated authorized test account, with a known test key, then confirm the row count remains one after the repeat submission.


## 2026-12-02 — Canonical documentation and read-only live schema inspection

### GitHub documentation created
- `docs/PRD.md`
- `docs/DESIGN.md`
- `docs/ARCHITECTURE.md`
- `docs/DATABASE.md`
- `docs/API.md`
- Root `AGENTS.md`
- Updated `docs/README.md`, `AI-HANDOFF.md` and `docs/BUILD-PLAN.md` to make these the canonical current-state documents while retaining older DOC-numbered notes.

### Supabase read-only observations
- 10 public tables were returned by the live table listing; all 10 had RLS enabled.
- The unique partial index `test_attempts_one_rank_per_user_test` exists on `(user_id, ty)` for non-null user IDs.
- `leaderboard`, `my_rank` and `weekly_leaderboard` are SECURITY DEFINER functions with fixed `search_path`; execute ACL inspection showed authenticated, postgres and service_role, with no anon/PUBLIC execute grant observed.
- Storage buckets: `html-tests` public (15 MiB, text/html), `mptet-questions` private, `qimg` public. Storage policies were inspected and documented.
- Frontend references `exam_questions` and `type_overrides`, neither present in the live public table listing.
- `wrangler.jsonc` says `name: memo`, while previously observed deployed Worker name is `mptet-maths-preview`.

### Change boundary
- GitHub documentation only was changed.
- No database writes, schema changes, student-row reads, Storage object writes, code changes or deployment were performed.
- Canonical docs are a draft current-state reference; owner review, browser E2E and complete security review remain pending.


## 2026-12-02 — Read-only security audit

### Findings requiring remediation
1. **High:** API roles `anon` and `authenticated` have broad table privileges including TRUNCATE across all 10 public tables. RLS does not apply to TRUNCATE. No direct PostgREST TRUNCATE exploit was demonstrated, but least-privilege grants need correction.
2. **High:** `live_tests` public SELECT policy is `USING (true)`; API roles have SELECT. Inactive test/question JSON is not hidden by the frontend's `active=true` filter.
3. **High:** test attempt scores are client-submitted; current RLS bounds do not enforce consistency of `correct`, `wrong`, `score`, `total`, `percent` and `secs`. Weekly leaderboard trusts `correct`/score, so rankings can be manipulated by a signed-in user bypassing the UI.
4. **Medium:** Supabase Auth leaked-password protection is disabled.
5. **Medium:** Supabase reports the three SECURITY DEFINER leaderboard/rank RPCs executable by authenticated users. They are used by the app; review whether SECURITY DEFINER is necessary and retain strict grants/auth checks.
6. **Medium:** `html-tests` and `qimg` buckets are public; public object reads bypass metadata active filters. Confirm that all bucket content is intended to be public.
7. **Low:** HTML result handler marks a test submitted before validating incoming result values.

### Positive controls
RLS is enabled on all 10 public tables; profile ownership uses `auth.uid()`; attempt INSERT checks the authenticated user ID; HTML test iframe is sandboxed without `allow-same-origin`; parent checks message source; HTML metadata SELECT is active-only; no anon/PUBLIC EXECUTE grant was observed for leaderboard RPCs.

### Change boundary
This was a read-only audit. No live Supabase permissions/policies, Auth settings, student data, Storage objects, website source code or deployment were changed. Full security remediation and browser-based validation remain pending. See [SECURITY-AUDIT.md](./SECURITY-AUDIT.md).


## 2026-12-02 — S-01 live privilege hardening (partial)

### Applied
- Migration recorded: `20261202072019_revoke_excess_table_privileges_api_roles`.
- Revoked `TRUNCATE`, `REFERENCES` and `TRIGGER` from `anon` and `authenticated` on all existing public tables.
- Updated default privileges for future public tables created by `postgres`.

### Verification
- Live privilege query across all 10 public relations: both API roles have 0 relations with TRUNCATE, 0 with REFERENCES and 0 with TRIGGER.
- Both API roles retain SELECT/INSERT/UPDATE/DELETE on all 10 relations (10/10 each); no DML grant reduction was attempted.
- Migration is present in Supabase migration history.
- No student rows, question rows, test attempts, RLS policies, Storage objects, frontend files or deployment were changed.

### Limitation / remaining work
- Updating default privileges for `supabase_admin` failed with `permission denied to change default privileges`; that owner's future-table defaults remain broad. No privilege escalation workaround was attempted.
- S-01 is **partially remediated**, not fully closed. Review minimum required DML grants and resolve `supabase_admin` defaults with an authorized owner/admin process.
- Supabase security issues still report the previously known leaked-password-protection and three SECURITY DEFINER RPC warnings. No new browser E2E verification was performed.


## 2026-12-02 — Master Project Guide and AI onboarding structure

### GitHub documentation changes
- Created `docs/MASTER-PROJECT-GUIDE.md` as the main product/onboarding map.
- The guide explains the website purpose, student/admin/AI responsibilities, each of the five navigation sections, weekly leaderboard rules, observed visual design, current architecture, known discrepancies, all 20 Vibe Coding points in Safal with Sandeep context, current status interpretation and the mandatory future-update workflow.
- Created root `README.md` so a new AI/developer landing on the repository is directed to the Master Project Guide first.
- Updated `docs/README.md`, `AGENTS.md` and `AI-HANDOFF.md` to point to the guide and require future agents to read it.
- Re-fetched all five changed/new files from GitHub after saving; contents and current blob SHAs were returned successfully.

### Scope and safety
- GitHub documentation only.
- No website source code, UI, Supabase schema/data/security, Cloudflare configuration or deployment changed.
- This guide describes the observed product baseline and owner-approved decisions; it does not claim that all 20 prompts or all website flows are implemented or E2E verified.
- Future implementation, verification and documentation updates must be recorded in this project repository following the guide's update routine.


## 2026-12-03 — Varg 2 topic mapping decisions saved (planning only)

### Owner-confirmed decisions
- Quadratic Equations and Arithmetic Progression remain separate topics; do not merge, rename or remove them.
- Advance Maths topic pages should show a PYQ link only; questions are sourced from the separate PYQ Library to avoid duplicate question copies.
- Existing Varg 2 Pre syllabus/topics/types/questions are already present and must not be rebuilt.
- Existing Advance Maths topics remain unchanged.
- Arithmetic Maths has six main topics: Ratio & Proportion; Simple & Compound Interest; Percentage; Profit & Loss; Time & Distance; Average, Age & Work (Arithmetic).
- Profit & Loss Type 1–22 all belong under Profit & Loss.
- Owner will later specify exact topic placement where needed; do not infer assignments.

### Audit notes carried forward
- Earlier source inspection flagged the `syllabus_row` label for Quadratic Equations and Arithmetic Progression as “क्षेत्रमिति”; exact current source must be re-fetched before any proposed correction.
- Earlier inspection reported 992 `questions.json` records (466 with `sec: "extra"`, 526 without `sec`). This requires classification review; it does not establish that questions are missing.
- Earlier inspection reported 158 Profit & Loss records across Type 1–22. Recount from current source before relying on totals.

### Documentation
- Created [Varg 2 Topic Mapping Review](./VARG2-TOPIC-MAPPING-REVIEW.md) with confirmed decisions, source-inspection notes, pending audit checklist and strict change boundary.

### Change boundary and verification
- GitHub documentation only.
- No application source/assets, syllabus/question data, Supabase, Cloudflare settings or deployment changed.
- No live browser or end-to-end behavior was tested in this step.
- Next: continue read-only inspection of current topic/type mappings; ask the owner when placement is ambiguous. Save meaningful progress in this review and status log.


## 2026-12-03 — NCERT alignment audit: Arithmetic Maths (read-only)

### Current source files re-fetched
- `syllabus.json`: `bfbb41195384250fa9d33a7f17838f0d57333a02`
- `questions.json`: `f24d3575cc4a42804bd1ddc38aadce0614508f6f`
- `ncert.json`: `31c7775418dd8e91b3d03cc6e930f653cfeb1cd3`
- `mapped.json`: `812cee18b540c5298d3178e8a34158f708ea6f30`

### Verified repository findings
- `ncert.json` contains 606 questions across seven sections (s01=101, s02=133, s03=56, s04=78, s07=31, s08=140, s09=67).
- There is no NCERT question group for Arithmetic Maths section `varg2-s12` or its six main topic IDs.
- The 22 Profit & Loss subtype IDs `pl-01`–`pl-22` contain 158 records total in `questions.json`; their individual counts are documented in `docs/VARG2-TOPIC-MAPPING-REVIEW.md`.
- `mapped.json` contains topic-linked exam/PYQ records, not NCERT records: ratio=13, percentage=2, Profit & Loss=0, average/age/work=26, time/distance=4; no simple/compound-interest topic entry was present in this file's inspected section list. Do not mislabel these as NCERT questions.
- NCERT concept comparison indicates direct foundations for ratio/proportion, interest, percentage, profit/loss, speed/distance; average/age/work spans multiple concepts and needs separate per-question classification.
- Profit & Loss Types 1–22 have a provisional classification into direct NCERT concept overlap, NCERT-related multi-step extension, and advanced competitive-exam extension. Type 12's sample is a linear-equations problem; retain it under Profit & Loss per owner instruction but flag its concept for review.

### Official NCERT references consulted
- Class VII Comparing Quantities Exemplar: https://www.ncert.nic.in/pdf/publication/exemplarproblem/classVII/Mathematics/gemp107.pdf
- Class VIII Comparing Quantities Exemplar: https://www.ncert.nic.in/pdf/publication/exemplarproblem/classVIII/mathematics%28hindi%29/hhep209.pdf
- Class VIII Direct and Inverse Proportion Exemplar: https://www.ncert.nic.in/pdf/publication/exemplarproblem/classVIII/mathematics/heep210.pdf
- Class VIII rationalised content booklet: https://www.ncert.nic.in/pdf/BookletClass8.pdf
- NCERT Exemplar index: https://ncert.nic.in/exemplar-problems.php

### Limits and next step
- Completed a type-title + one-sample concept comparison, not a full audit of all 158 question bodies/solutions/answers.
- Next inspect every Profit & Loss record for question-type fit, duplicates, Hindi-English accuracy, answer key and solution consistency. Then audit the other five Arithmetic Maths topics and their PYQ records separately.
- No application data, question JSON, syllabus, Supabase or Cloudflare deployment changed. Documentation only.


## 2026-12-03 — Profit & Loss type consolidation approved (documentation only)

- Owner approved reducing the 22 Profit & Loss display types to 10 groups.
- Group counts: 16, 14, 11, 13, 18, 22, 17, 11, 16 and 20; total **158** questions.
- Maximum group size is **22**, within the requested cap of 25.
- Exact grouping and labels are recorded in [Varg 2 Topic Mapping Review](./VARG2-TOPIC-MAPPING-REVIEW.md).
- Preserve all original question records and original type IDs for traceability.
- **Only documentation is authorized.** No syllabus/question JSON, application code/UI, Supabase, Cloudflare or deployment changes were made.
- Before any implementation, re-fetch current source and re-verify type membership and counts.


## 2026-12-04 — Website technical baseline audit (read-only)

- Added [Technical Audit — Website Improvement Baseline](./TECHNICAL-AUDIT-2026-12-04.md).
- Current `main/index.html` contains the top selector/header, five bottom destinations and reusable `tl()/ls()/ty()` topic/type flow.
- No mobile hamburger/drawer or dedicated PRE/MAINS dashboard entry pages were found in current application source. The dashboard exists only as a static, unconnected preview.
- Existing PYQ Exam Test and Topic-wise PYQ routes are separate; existing topic notes do not prove a standalone Notes/PDF library.
- PR #2 remains draft/open/unmerged. Its recorded Cloudflare preview belongs to commit `1c79d61`; it is not evidence that current `main` is deployed.
- Wrangler config/deployment name mismatch (`memo` vs prior `mptet-maths-preview`) remains unresolved. No deploy or rename performed.
- Audit was source/documentation inspection only. No app code, data, Supabase, Cloudflare or live website changed. No browser/device QA performed.
- Next: owner visual review of PRE/MAINS preview; then one approved application change at a time on a preview branch with checks and evidence.


## Owner clarification — Cloudflare Worker name (2026-12-04)

- The correct/current Cloudflare Worker name for the existing website is **`mptet-maths-preview`**.
- **`memo` was the previous/old Worker name**; it is not the current deployment target name.
- The owner has explicitly confirmed this naming in chat. Use `mptet-maths-preview` in current deployment documentation and the root `wrangler.jsonc` configuration.
- The public website URL remains `https://mptet-maths-preview.varg2math.workers.dev/`.
- This clarification updates GitHub source/configuration only. It does **not** authorize or perform a deployment, merge to `main`, change Cloudflare settings, or touch Supabase/student data.
- For isolated branch previews, do **not** deploy using the root config as-is: it now identifies the shared/current Worker. First prepare a separate preview config with a distinct Worker name and verify the approved release workflow. Never point a preview deployment at `mptet-maths-preview`.

### GitHub changes
- Updated `wrangler.jsonc` from `name: memo` to `name: mptet-maths-preview` to match the owner's clarification.
- Updated `AGENTS.md`, `docs/ARCHITECTURE.md`, `docs/MASTER-PROJECT-GUIDE.md`, `docs/BUILD-PLAN.md`, `AI-HANDOFF.md` and the website execution tracker so future AI/developers do not treat `memo` as the current Worker name.
- **Source/configuration only:** no Cloudflare deployment, `main` merge, Cloudflare settings change, Supabase operation or student-data change was performed.
- The root Wrangler config now points to the shared/current Worker. Isolated preview deployment still requires a separate config with a distinct Worker name and release-workflow verification.


## 2026-12-05 — UI-only work scope and continuity checkpoint

### Owner direction
- The active task is limited to correcting the existing website UI while retaining its familiar layout, typography, theme, buttons and existing behavior.
- Save each approved UI type/screen as a clearly named HTML file under `previews/` (reuse an existing matching preview instead of creating confusing duplicates).
- Keep commits on `preview/four-section-hamburger-menu`; do not merge or deploy without separate owner approval.

### Continuity record
- Added [PROJECT-CONTINUITY-UI-TRACKER.md](./PROJECT-CONTINUITY-UI-TRACKER.md) as the permanent resume point for any future AI/developer.
- Added the same checkpoint to `AI-HANDOFF.md`.
- Tracker step 0 (scope and handoff) is **DONE**. Step 1 (audit existing app UI/source of truth) is **IN PROGRESS**. PRE, MAINS, PYQ, MEMO UI correction, responsive QA and final integration remain **PENDING**.

### Change boundary / verification
- This checkpoint changed documentation only. No app HTML/CSS/JS, question data, Supabase, Cloudflare or live deployment was changed.
- Existing previews remain static prototypes unless separately integrated and verified. No browser/device QA or live behavior is claimed.
- Next: inventory the existing root `index.html` UI and full `memo-v3.html` implementation, then record the exact reference style/route/file map before editing a screen.


### UI source audit follow-up — 2026-12-05
- **Completed (source inspection):** [UI-SOURCE-MAP.md](./UI-SOURCE-MAP.md) records current app files, blob SHAs, shared design tokens, navigation, dashboard routes and existing Practice/Test handlers.
- Current branch `index.html` contains PRE, MAINS and PYQ dashboard route functions and a four-button dashboard strip, while retaining the five-item bottom navigation. The hamburger preview is a separate, unconnected prototype.
- MEMO is presented through the full `memo-v3.html` page in an iframe/modal; preserve all of it.
- Existing PRE/MAINS/PYQ routes are already present; the next task is visual comparison/correction, not rebuilding these dashboards.
- **Step 1 DONE; Step 2 IN PROGRESS.** Browser rendering, Android/laptop responsive QA and button-by-button interaction testing remain pending.
- Documentation-only change. No app code, question data, Supabase, Cloudflare or live deployment changed.


### PRE preview visual alignment — 2026-12-05
- Updated `previews/varg2-pre-professional-ui-preview.html` to match the existing app theme, font stack, compact card/button style, four dashboard-tab treatment and five-item bottom-navigation labels.
- Commit: `1920c51185e112d83f5e0c22a90f847a2b045391` on `preview/four-section-hamburger-menu`.
- Static source checks passed: balanced CSS braces; matching four section tags and one script tag pair.
- **Partially verified:** source structure only. Browser rendering, Android/laptop layout, accessibility and actual route/button integration have not been tested.
- No app entry-point source, question content, Supabase, Cloudflare or live deployment changed. The updated file is a static PRE reference preview.


### MAINS/PYQ UI correction checkpoint — 2026-12-05
- Owner directed work on MAINS and PYQ only; MEMO is explicitly out of scope and unchanged.
- MAINS HTML preview theme aligned (commit `6b2c8b5c2947330b4a5712b049a9e92f429733ef`). Source inspection verified existing 20-unit MAINS flow and both Practice/Test buttons per existing Mathematics Type in MAINS mode.
- PYQ HTML preview aligned (commits `b338051deba146eeff0c15febf5b1ff726c3ad67`, `d6c32b27f19c6141dec99a8a76993dc0e9712601`): four requested categories plus retained Original PYQ Exam Papers destination.
- Root `index.html` PYQ dashboard changed only to a responsive card grid (commit `4264f2bd13a258a43a9d4e592db43bcd1675330a`); data and handlers preserved.
- Verification so far is source/static inspection only. Browser/device QA and button interactions remain pending. No Supabase, question data, auth, test engine, MEMO, Cloudflare or live deployment changes.


### Mobile responsive source checks — 2026-12-05
- MAINS preview: 700px header adaptation, 480px one-column cards; button minimum height raised to 44px (commit `fea80b903b5f7a2fe43083573dc8358ba4052dcd`).
- PYQ preview: 700px one-column card/paper/topic lists, 44px search/action/back targets (commit `e2522146606fe863ad66b64096d51413fe50eade`).
- Source audit verified the app's responsive PYQ grid and existing PYQ/MAINS route handlers. Static checks passed; actual browser viewport screenshots and physical touch/click tests are not complete. MAINS preview Unit cards are static, not connected to app routes.
- MEMO untouched; no deploy or backend/data changes.


## 2026-12-05 — PRE Type cards / source-title mapping

Owner direction: show every Type card for the selected Varg 2 PRE Advance Maths topic together in one responsive grid (no separate screens or pagination). The existing 150-file catalog remains grouped as 74 Advance Maths HTML files across six subjects and 76 Arithmetic Maths files across 13 topics. Type/Class display labels are read from each original HTML file's `<title>`; source filenames are fallback only. Original HTML launch, NCERT/PYQ navigation, and existing source data are preserved. Static JavaScript syntax check passed; rendered mobile/desktop QA remains pending. MEMO, MAINS, PYQ, Supabase, authentication, test engine and production deployment were not changed.


## 2026-12-05 — PRE layout corrected to match owner reference PDFs

- Owner clarified the previous Type grid was not the requested design. Reference checked: `ye look aana chahiye.pdf` pages 7–10 and `test open karne ka sahi tareekha.pdf` pages 1–3.
- Updated root `index.html`: Type-wise entries now appear as one continuous vertical list, with each complete original Type name on the left and its `Original CBT खोलें` action alongside it, matching the supplied PRE Type-list reference. No separate Type pages or pagination.
- Complete Type labels are extracted from each original HTML `<title>`; subject prefix and question-count suffix are removed while the actual Type/Class name is retained. Example source titles verified: Algebra Type 1 `व्युत्क्रम फलन — मूल प्रश्न`; Geometry Type 1 `बिंदु, रेखा, कोणों के प्रकार एवं घड़ी के कोण`; Arithmetic Boat & Stream Type 1 `शांत जल व धारा की चाल ज्ञात करना`.
- NCERT subtopics remain together in a single vertical list, each with separate Practice and Test buttons, matching the supplied NCERT screenshot. Existing subject/topic catalog, original CBT launch, NCERT/PYQ handlers, colors/theme and navigation are retained.
- Static inline JavaScript syntax check passed and CSS braces balance. Real browser/mobile rendering and tap QA are still pending. MEMO UI, MAINS, PYQ data, question data, test engine, Supabase, auth, Cloudflare and production deployment were not changed.
- Latest `index.html` commits: `c159ac7c32cf32dddd12dd425b10748fdce0e1ca` (layout) and `fa0fdc8fcce52fe0f28ee0ff256ec3579c04aa27` (handler escape correction). Continue on this branch; do not deploy without explicit owner approval.
