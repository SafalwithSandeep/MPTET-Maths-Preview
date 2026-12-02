# App Flow / User Journey Map — DOC 02

## 1. Main navigation flow
```text
Website Entry
  ├─ Home
  │   ├─ Weekly Leaderboard preview
  │   └─ Weekly Leaderboard popup on Home visit
  ├─ Test
  │   ├─ Practice
  │   ├─ Select test/category
  │   ├─ Test instructions / pre-test popup
  │   ├─ Attempt questions
  │   └─ Submit → Result / Rank / Analysis
  ├─ PYQ EXAM TEST
  │   └─ Exam category → Paper / shift → Original HTML test
  ├─ Revision
  │   ├─ Daily Mix
  │   ├─ Mistake Bank
  │   ├─ Saved Hub
  │   └─ Golden Collection
  └─ Profile
      ├─ Google Login
      ├─ Complete profile
      └─ View profile / Logout
```

## 2. Student journey
| Step | Student action | System response |
|---|---|---|
| 1 | Opens website | Loads Home and primary navigation |
| 2 | Selects Test/PYQ/Revision | Opens the selected content area |
| 3 | Starts a gated test | Checks student login/profile and displays weekly leaderboard gate |
| 4 | Signs in with Google if needed | Supabase Auth establishes session |
| 5 | Completes profile | Saves display name/mobile in `profiles` |
| 6 | Attempts test | Tracks answers, timer and question navigation in the client |
| 7 | Submits | Attempts to insert result into `test_attempts` |
| 8 | Views result | Requests per-test rank/leaderboard RPC |
| 9 | Returns Home | Weekly leaderboard preview is loaded |

## 3. Admin/content journey
- Admin signs in with the configured authorized Google account.
- Admin-facing controls manage content such as live tests, custom questions/sections/types, notes, overrides and HTML test metadata.
- HTML test file is uploaded to the `html-tests` Storage bucket; metadata is stored in `html_tests`.
- Actual admin workflow permissions should be re-tested after any auth or RLS change.

## 4. Important states to test
- Signed out → open public content.
- Signed out → attempt to start a gated test.
- Signed in with no profile → profile completion prompt.
- Signed in with profile → test start.
- First attempt → successful insert.
- Duplicate student/test attempt → unique constraint response handled without adding a second counted attempt.
- Empty weekly leaderboard → friendly empty state.
- Existing weekly leaderboard rows → Top 3 + ranks 4–20 + total time.
- PYQ index unavailable → graceful fallback/error state.
- HTML test upload succeeds / metadata insert fails → uploaded object cleanup path.

## 5. Current navigation decision
The standalone Leaderboard tab is removed. Do not remove the Home weekly leaderboard, pre-test popup, or per-test leaderboard result flow.
