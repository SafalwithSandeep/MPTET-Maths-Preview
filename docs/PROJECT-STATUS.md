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
