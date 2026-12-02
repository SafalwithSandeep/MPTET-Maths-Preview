# PRD / Product Specs — DOC 04

**Product:** Safal with Sandeep  
**Type:** Competitive-exam practice and mock-test portal  
**Baseline date:** 2026-12-02

## 1. Product purpose
Provide students with a mobile-friendly place to practise exam questions, attempt mock tests and previous-year exam papers, review learning material, and track test performance.

## 2. Primary users
- **Student:** browses practice/test material, signs in with Google, completes a profile, attempts tests, and views results/ranks.
- **Administrator/content manager:** manages test content and uploaded HTML tests using the admin-authorized account configured in the application/database.

## 3. Main navigation
1. Home
2. Test
3. PYQ EXAM TEST
4. Revision
5. Profile

The standalone Leaderboard navigation item has been removed. Weekly leaderboard remains available on Home and as a pre-test information popup. Existing per-test leaderboard functionality remains in test results.

## 4. Core product capabilities

| Capability | Current status |
|---|---|
| Home screen and navigation | Implemented in `index.html` |
| Test/practice flows and question navigation | Implemented in source; full regression QA pending |
| Google sign-in | Supabase Google OAuth flow present |
| Student profile | Profile completion and own-profile read/update present |
| Test result submission | Inserts into `test_attempts`; duplicate first-attempt key is handled |
| Per-test rank/leaderboard | Uses `leaderboard` and `my_rank` RPCs |
| Weekly Top 20 leaderboard | Home preview and popup use `weekly_leaderboard` RPC |
| PYQ HTML test catalogue | Reads `PYQ-EXAM-TEST/exam-index.json` and active HTML test records |
| HTML test uploads | Uses Supabase Storage bucket `html-tests` and `html_tests` metadata |
| Revision content | Revision screen includes Daily Mix, Mistake Bank, Saved Hub and Golden Collection |
| Separate leaderboard menu item | Removed |
| Bitmap answer storage | Bitmap tables removed; feature is not part of the current DB baseline |

## 5. Student-facing journey
- Open the website.
- Browse Home, Test, PYQ Exam Test, or Revision.
- Google sign-in is required for student identity and saved test records.
- Complete the profile when prompted.
- Select a test and attempt it using the on-screen timer/navigation.
- Submit the test and save the first attempt record.
- Review result/rank and available analysis.
- View weekly leaderboard from Home or the pre-test popup.

## 6. Weekly leaderboard rules (current implementation contract)
- Week is calculated Monday 00:00 IST through the following Monday 00:00 IST (end-exclusive).
- Scores from distinct tests in the week are aggregated per student.
- First attempt per student/test is the counted attempt (database uniqueness is relied upon).
- Higher cumulative correct score ranks first.
- If scores tie, lower cumulative test time ranks first; remaining deterministic tie-breakers are applied in the RPC.
- Top 20 are returned.
- The UI shows Top 3 podium, ranks 4–20 table, correct total, total test time, and explanatory rules.

## 7. Non-functional expectations
- Mobile-first responsive layout.
- Hindi-first interface with English labels where useful.
- Clear timer, question palette, result and navigation states.
- Student records must be scoped to the signed-in identity.
- Do not expose service-role credentials in the browser; the current frontend uses a Supabase publishable key.

## 8. Out of scope / not confirmed
- Native Android/iOS applications.
- Payment/subscription workflows.
- Push notifications.
- Offline-first test synchronization.
- Any claim of full production security/compliance until the pending security and QA reviews are completed.

## 9. Acceptance criteria
- Navigation contains exactly the five agreed items.
- Google login/profile flow works end-to-end.
- A test can be opened, attempted, submitted and recorded once per student/test.
- Weekly leaderboard shows the correct Top 20 and total time.
- Existing test data and content remain intact during documentation/build work.
