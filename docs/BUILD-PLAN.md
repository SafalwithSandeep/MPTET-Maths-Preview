# Build Plan / Step Sequence

## Status snapshot — 2026-12-02

### Completed / present in current source or database
1. Static single-page website served through Cloudflare assets.
2. Supabase client integration.
3. Google OAuth sign-in flow.
4. Student profile completion and own-profile persistence.
5. Test attempt storage in `test_attempts`.
6. Per-test leaderboard and rank RPC integration.
7. Weekly Top 20 leaderboard RPC integration.
8. Weekly leaderboard Home preview and pre-test popup.
9. Weekly leaderboard Top 3 podium + ranks 4–20 table with total correct and time.
10. PYQ HTML catalogue integration in frontend.
11. HTML test upload and metadata workflow.
12. Revision area and saved/mistake content flows.
13. Standalone Leaderboard navigation item removed; five-item navigation retained.
14. Three bitmap tables removed from Supabase and absence verified.

### Deployment verification — 2026-12-02
- Cloudflare Worker `mptet-maths-preview` exists; latest observed version is 33 (`f640b443-e74b-4ca3-aef5-83c3c57b21d5`).
- Deployment `684e5e2a-7911-4dce-9f79-44f608881d0b` assigns 100% traffic to version 33.
- GitHub latest commit observed during audit: `d152098bd1077d0e0e539bba35372baad6ae2b9d`.
- **Exact GitHub-to-deployed-content match is not proven** because Cloudflare metadata did not expose the source commit SHA. Record this as partially verified, not fully complete.
- Full live browser smoke test has not yet been performed.

### Partially verified
- GitHub source changes are committed, but the latest Cloudflare deployment/live UI must be checked independently.
- Weekly leaderboard query and frontend wiring exist; real student-facing multi-account end-to-end test still required.
- PYQ listing and original HTML test loading need a full regression pass.
- Test result/rank flows need regression tests across native and uploaded HTML tests.

### Pending — recommended sequence
1. **Deployment verification:** confirm Cloudflare is serving the latest `main` commit.
2. **Student smoke test:** Google sign-in → profile → open test → submit → result.
3. **Duplicate-attempt test:** verify same student/test cannot create a second counted attempt.
4. **Weekly leaderboard test:** confirm IST week boundary, aggregate score, total seconds, tie-break and Top 20 using test accounts.
5. **PYQ test:** verify every category, paper/shift and original HTML test open.
6. **Revision test:** verify Daily Mix, Mistake Bank, Saved Hub and Golden Collection.
7. **Admin test:** verify content CRUD and HTML upload under admin identity; confirm student cannot perform admin writes.
8. **Security review:** inspect RLS, Storage policies, RPC grants/function definitions and exposed keys.
9. **Responsive/accessibility QA:** Android phone, tablet, keyboard/focus, contrast, Hindi wrapping.
10. **Backup/restore check:** document recovery procedure before further schema changes.
11. **Monitoring/error handling:** define logging and user-facing failure states.
12. **Release sign-off:** record tested commit, deployment version, test evidence and unresolved issues.

## Change-control rules
- Do not delete existing student attempts or profiles.
- Do not modify unrelated tables while working on UI.
- Do not recreate bitmap tables without explicit instruction.
- Keep the separate Leaderboard navigation item removed; preserve Home weekly leaderboard and per-test leaderboard.
- Make one scoped change at a time, fetch the latest GitHub SHA before editing, and verify after every write.


### Smoke-test progress — 2026-12-02
- **Source-level checks completed:** current GitHub `index.html` confirms the five intended navigation items and contains the weekly leaderboard RPC call/time formatter. PYQ catalogue confirms five exam groups and their shift metadata.
- **Live verification blocked:** available web viewer could not fetch the Worker URL; direct network request failed DNS resolution. This environment therefore could not verify HTTP response/rendered UI or perform interactive tests.
- **No production writes:** no sign-in, test submission, duplicate-attempt test or database mutation was performed.
- Continue with live browser smoke testing when the site is reachable from an authorized browser session. Do not treat source inspection as live deployment verification.


### Follow-up progress — 2026-12-02
- Owner reports the live website is opening and the visible flows are working. Treat this as owner-reported, not independently browser-verified.
- Cloudflare latest deployment re-checked: deployment `8df52544-eeb7-452d-b45a-b7d999de93bf`, version `be475c15-aae7-4871-96d7-9b334f400659`, 100% traffic, created `2026-12-02T06:53:16.098646Z`.
- Current GitHub source review confirms `stSave()` treats Postgres `23505` as an already-attempted test and still requests rank/leaderboard data. This is source-level evidence only.
- **Next required live step:** use an authorized test account to submit a test once, then repeat the same test and verify no second counted attempt is created. Do not use real student accounts or alter/delete existing attempts.
- Exact GitHub-to-deployed-content match and live duplicate-attempt behavior remain pending.


### Duplicate-attempt verification update — 2026-12-02
- **Completed (read-only):** inspected live `test_attempts` schema and confirmed unique partial index `test_attempts_one_rank_per_user_test` on `(user_id, ty)` where `user_id IS NOT NULL`.
- Confirmed the frontend's `stSave()` submits `user_id` and `ty`, and handles SQLSTATE `23505` as a prior attempt.
- **No database writes or code/deployment changes** were made during this verification.
- **Remaining:** browser-level repeat submission using a dedicated authorized test account. Verify exactly one attempt row for that user/test key and that the result screen says the first rank is preserved. Do not use a real student account.


## Documentation baseline update — 2026-12-02
- **Created:** `docs/PRD.md`, `docs/DESIGN.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/API.md`, and root `AGENTS.md`.
- **Updated:** documentation index, AI handoff and this build plan to point to the canonical files.
- **Live schema inspection:** 10 public tables; all 10 report RLS enabled. The `test_attempts_one_rank_per_user_test` unique partial index is present. RPC definitions, grants, public bucket metadata and Storage policies were read-only inspected.
- **Owner clarification (2026-12-04):** current Worker name is `mptet-maths-preview`; `memo` was the old name. Root `wrangler.jsonc` is corrected accordingly. Source references `exam_questions` and `type_overrides` were not found in live public table listing.
- **No production code, schema, student rows, storage objects or deployment were changed by this documentation pass.**
- **Remaining:** owner review of drafts; trace unresolved table references; resolve Wrangler/deployment naming; browser E2E; complete security audit and backup/restore check.


## Security audit findings — 2026-12-02
- Read-only audit completed and recorded in [SECURITY-AUDIT.md](./SECURITY-AUDIT.md).
- Remediation order: least-privilege table grants (remove TRUNCATE), active-only public live-test read, trusted result validation/scoring, leaked-password protection, SECURITY DEFINER review, public bucket content decision, HTML result validation ordering.
- At the time of the initial audit, no production changes had been made. A later S-01 partial privilege-hardening migration is recorded below.
- Do not declare production-ready until high-severity findings are remediated and verified.


### Security remediation progress — 2026-12-02
- **S-01 partial:** revoked API-role TRUNCATE/REFERENCES/TRIGGER on all 10 existing public relations; verified zero remaining for both `anon` and `authenticated`.
- Corrected future public-table defaults for creator role `postgres`.
- **Residual:** `supabase_admin` default privileges could not be changed due permission denied; its future-table defaults still include these privileges. Existing SELECT/INSERT/UPDATE/DELETE grants also remain broad and need separate review.
- No RLS, student data, questions, attempts, Storage or frontend/deployment changes were made.
- **S-02 intentionally deferred by owner.** Do not change `live_tests` policy unless owner explicitly approves.


### Cloudflare Worker name clarification — 2026-12-04
- Owner confirmed the current Worker name is `mptet-maths-preview`; `memo` was its previous/old name.
- Root `wrangler.jsonc` was updated to `name: mptet-maths-preview` on the preview branch.
- This is a GitHub source/configuration correction only. No deployment or `main` merge was performed.
- Root config points at the shared/current Worker. Isolated preview deployment must use a separate config with a distinct Worker name, reviewed before any deployment.


## UI correction workstream — owner direction (2026-12-05)

This is the active workstream. It is deliberately separate from backend/security/deployment work.

1. **DONE — continuity checkpoint:** permanent instructions are in [PROJECT-CONTINUITY-UI-TRACKER.md](./PROJECT-CONTINUITY-UI-TRACKER.md); see also the latest entry in `AI-HANDOFF.md` and `PROJECT-STATUS.md`.
2. **IN PROGRESS — existing UI audit:** inspect root `index.html`, `memo-v3.html`, existing CSS tokens/classes, navigation/routes and button handlers. Compare the current application with the existing preview files and owner decisions. Do not edit app UI until this source-of-truth map is recorded.
3. **PENDING — PRE UI:** correct the existing screen using the established theme and working test flow; save a clearly named HTML preview.
4. **PENDING — MAINS UI:** retain Subject → Unit → Topic → existing Type and separate Practice/Test actions; save a clearly named HTML preview.
5. **PENDING — PYQ UI:** show requested Topic-wise, FLT Teaching, FLT No Teaching and LIVE TEST sections only where their real data/routes are verified.
6. **PENDING — MEMO UI:** preserve the complete existing `memo-v3.html` content and behavior; never replace it with a simplified mock menu.
7. **PENDING — responsive checks:** inspect Android widths 320/360/390px and desktop; verify Hindi wrapping, overflow, touch targets and interactions.
8. **PENDING — source integration:** after preview review, make only narrowly scoped UI changes. Do not alter backend, auth, Supabase, question records or test engine.
9. **PENDING — release:** deployment and merge to `main` are separate actions requiring explicit owner approval.

### Commit discipline
- Work only on `preview/four-section-hamburger-menu` for this workstream.
- Fetch latest file content and blob SHA before each edit; commit each meaningful logical step.
- After each step update the continuity tracker, AI handoff and dated project status. Record evidence and limitations; never mark a preview as live or tested without proof.
- No app source, database, Cloudflare or live deployment change was made in the 2026-12-05 continuity checkpoint.


### UI source audit follow-up — 2026-12-05
- **Step 1 DONE:** current app UI/source map is committed at [UI-SOURCE-MAP.md](./UI-SOURCE-MAP.md). Inspected current `index.html` and `memo-v3.html`, existing route functions, navigation, theme tokens, and reusable Practice/Test handlers.
- Existing PRE, MAINS and PYQ routes already exist on the working branch; MEMO is the full `memo-v3.html` page in an iframe/modal. Do not scaffold/rebuild them.
- The four-section hamburger HTML remains a separate prototype; current app uses a four-button dashboard strip and preserves five bottom-navigation destinations.
- **Step 2 IN PROGRESS:** compare each app screen with the existing owner-approved HTML references, record concrete mismatches, and only then edit one screen at a time.
- No app source changes or browser/device QA in this audit. Backend, Supabase, Cloudflare and live deployment remain untouched.


### PRE preview visual alignment — 2026-12-05
- **Partially completed:** `previews/varg2-pre-professional-ui-preview.html` now follows the existing app palette, font stack, compact cards/buttons, dashboard tabs and bottom-nav labels. Commit `1920c51185e112d83f5e0c22a90f847a2b045391`.
- Static structure checks passed; browser/device QA and real route wiring remain pending. Do not call this a live app change.
- Next: compare/align the MAINS preview to the same source UI, then PYQ and MEMO; maintain one preview per screen/type and preserve existing app/test behavior.


### MAINS/PYQ UI work — 2026-12-05
- MAINS preview theme alignment committed: `6b2c8b5c2947330b4a5712b049a9e92f429733ef`. Existing app MAINS route was inspected: Subject → Unit → existing Types; MAINS mode already renders both Practice and Test actions per Type.
- PYQ preview theme/sections aligned: `b338051deba146eeff0c15febf5b1ff726c3ad67` and `d6c32b27f19c6141dec99a8a76993dc0e9712601`. Four requested main sections remain; Original PYQ Exam Papers remains as an additional existing destination.
- Actual PYQ dashboard layout in `index.html` now uses a responsive grid (commit `4264f2bd13a258a43a9d4e592db43bcd1675330a`). Existing handlers and data sources were retained.
- Owner explicitly said not to touch MEMO; no MEMO files/routes changed. No browser QA, Supabase/backend/data/test-engine or deployment changes. Next: Android/desktop visual and click-path testing.


### Mobile QA checkpoint — 2026-12-05
- Static responsive CSS/source checks completed for MAINS and PYQ. MAINS button targets raised to 44px (commit `fea80b903b5f7a2fe43083573dc8358ba4052dcd`); PYQ action/back targets raised to 44px and mobile lists stack at 700px (commit `e2522146606fe863ad66b64096d51413fe50eade`).
- Existing app MAINS Practice/Test and PYQ category/test routes were found in source and retained. No actual browser screenshots or device tap tests were possible in this pass. Next: test 320/360/390px and desktop in a real browser; verify all buttons and empty/data states.
- MAINS preview is a static reference, not a fully wired route. MEMO excluded and unchanged.


## 2026-12-05 — PRE Type cards / source-title mapping

Owner direction: show every Type card for the selected Varg 2 PRE Advance Maths topic together in one responsive grid (no separate screens or pagination). The existing 150-file catalog remains grouped as 74 Advance Maths HTML files across six subjects and 76 Arithmetic Maths files across 13 topics. Type/Class display labels are read from each original HTML file's `<title>`; source filenames are fallback only. Original HTML launch, NCERT/PYQ navigation, and existing source data are preserved. Static JavaScript syntax check passed; rendered mobile/desktop QA remains pending. MEMO, MAINS, PYQ, Supabase, authentication, test engine and production deployment were not changed.
