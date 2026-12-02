# Product Requirements Document — Safal with Sandeep

**Baseline:** 2026-12-02  
**Repository:** `SafalwithSandeep/MPTET-Maths-Preview`  
**Status:** Current-state product baseline; owner approval of future scope remains separate.

## 1. Product vision
A mobile-friendly Hindi-first practice and mock-test platform for Madhya Pradesh competitive-exam preparation. Students can practise questions, take mock tests and previous-year papers, revise material, and review their performance.

## 2. User roles
- **Student:** browses public content, signs in with Google when identity or saved results are required, completes a profile, takes tests and reviews results.
- **Administrator/content manager:** uses the configured authorized account to manage question content, notes, test definitions and uploaded HTML papers.

## 3. Agreed primary navigation
Exactly five destinations:
1. Home
2. Test
3. PYQ EXAM TEST
4. Revision
5. Profile

Do not add a standalone Leaderboard tab without explicit owner approval.

## 4. Current capabilities (source/schema evidence)
- Home screen and five-item navigation.
- Test/practice flows, question navigation, timer and result submission.
- Supabase Google OAuth and student profile flow.
- Per-test leaderboard/rank via `leaderboard(p_ty)` and `my_rank(p_ty,p_did)`.
- Weekly Top 20 leaderboard via `weekly_leaderboard()`, shown on Home and before a new test.
- PYQ HTML catalogue sourced from `PYQ-EXAM-TEST/exam-index.json`.
- Uploaded HTML test metadata in `html_tests` and files in the `html-tests` Storage bucket.
- Revision areas including Daily Mix, Mistake Bank, Saved Hub and Golden Collection.
- Admin-facing content management for custom questions, sections/types, notes, overrides and live tests.

This is a current implementation inventory, not proof of complete end-to-end quality or production readiness.

## 5. Weekly leaderboard product rules
- Week window: Monday 00:00 IST inclusive to following Monday 00:00 IST exclusive.
- Aggregate each authenticated student’s counted attempts within that window.
- Sum correct answers (fallback to score where correct is null) and elapsed seconds.
- Count distinct test keys.
- Sort by total correct descending, total seconds ascending, then latest-attempt timestamp ascending and user UUID ascending.
- Return Top 20.
- UI requirement: centered Top 3 podium; ranks 4–20 in a readable table with rank, student name, weekly total correct and total test time.
- Show the preview on Home and the motivational leaderboard popup on each Home visit and before each new test, as previously agreed.
- The unique partial index on `(user_id, ty)` for non-null user IDs is the database guard for one counted row per student/test key. Confirm this assumption in E2E testing.

## 6. Student journey
1. Open the site and browse Home, Test, PYQ EXAM TEST or Revision.
2. Sign in with Google when a gated test or identity-linked record requires it.
3. Complete the student profile when prompted.
4. Select and attempt a test.
5. Submit and view the result/rank where available.
6. Return to Home to see weekly leaderboard information.

## 7. Admin journey
- Sign in using the configured authorized identity.
- Manage supported content from the admin interface.
- For HTML papers, upload the HTML file to Storage and create its `html_tests` metadata row.
- Validate the admin workflow and unauthorized student denial after any auth, policy or upload change.

## 8. Non-functional requirements
- Mobile-first responsive layout; test common Android widths.
- Hindi-first copy with familiar English exam terms.
- Readable typography, clear timer/question states, touch-friendly controls and accessible focus states.
- Keep student records tied to authenticated identity.
- Never expose service-role keys, secrets or private student data in browser code or public GitHub.
- Preserve existing student data and question content during routine development.

## 9. Out of scope / not confirmed
Native mobile apps, payments/subscriptions, push notifications, offline-first synchronization and production compliance certification are not established requirements or verified capabilities.

## 10. Acceptance criteria
- Five agreed navigation items remain intact.
- Google sign-in and profile flow pass in a real browser test.
- A student can attempt and submit a test.
- Repeat submission for the same authenticated student/test does not create a second counted row.
- Weekly leaderboard follows the documented IST window and ordering, and displays the required Top 20 data.
- PYQ catalogue and representative original HTML papers open correctly.
- No student records or content are lost during changes.

## 11. Known validation gaps
Live browser E2E, responsive/accessibility regression, full RLS/Storage/RPC security audit, restore drill and exact GitHub-to-Cloudflare asset parity remain pending. See [BUILD-PLAN.md](./BUILD-PLAN.md) and [PROJECT-STATUS.md](./PROJECT-STATUS.md).
