# TRD / Tech Stack & APIs — DOC 83

**Audit baseline:** 2026-12-02

## 1. Architecture
```text
Browser (single-page HTML/CSS/JavaScript)
   ├─ Cloudflare Workers Static Assets
   │    └─ index.html + JSON/content files + PYQ-EXAM-TEST/
   └─ Supabase
        ├─ Auth (Google OAuth)
        ├─ Postgres (profiles, tests, attempts, content)
        ├─ RPC (leaderboard, my_rank, weekly_leaderboard)
        └─ Storage (HTML tests and image/question assets)
```

## 2. Verified technology stack
- Frontend: vanilla HTML, CSS and JavaScript in `index.html`.
- Hosting/runtime: Cloudflare Workers static assets; `wrangler.jsonc` sets asset directory to `./` and compatibility date `2025-01-01`.
- Database/Auth/Storage: Supabase project.
- Supabase JS client: UMD bundle `@supabase/supabase-js@2.45.4` loaded from jsDelivr.
- Spreadsheet support: SheetJS `xlsx@0.18.5` via CDN.
- Math rendering: KaTeX `0.16.11` and auto-render via CDN.
- Browser persistence: localStorage for client preferences/progress state; authenticated session persistence is configured through Supabase client localStorage.

## 3. External APIs / service interfaces
| Service | Use |
|---|---|
| Supabase Auth | Google OAuth sign-in, session persistence and sign-out |
| Supabase PostgREST | Read/write profiles, attempts, content and HTML test metadata |
| Supabase RPC | `leaderboard(p_ty)`, `my_rank(p_ty,p_did)`, `weekly_leaderboard()` |
| Supabase Storage | `html-tests`, `mptet-questions`, `qimg` buckets |
| Cloudflare Static Assets | Serves site and static JSON/HTML assets |
| PYQ index JSON | `PYQ-EXAM-TEST/exam-index.json` catalogue |

## 4. Data/API patterns seen in frontend
- Supabase client uses project URL and a publishable key. No service-role key should be placed in client code.
- Google OAuth redirect is configured to the current Workers website URL.
- Student profile upsert uses `profiles` keyed by Auth user UUID.
- Test attempt insert writes user UUID, test key, display name, correct/wrong, total, percentage and elapsed seconds.
- HTML upload uses Storage bucket `html-tests`, then inserts metadata into `html_tests`.
- Weekly UI calls `weekly_leaderboard()`; the RPC is expected to return rank, player, total_score, total_seconds and related fields.

## 5. Deployment configuration
- Wrangler project name: `memo`.
- Static assets directory: `./`.
- Current configured website URL used for OAuth redirect: `https://mptet-maths-preview.varg2math.workers.dev/`.
- The current source branch is GitHub `main`.

## 6. Technical risks / verification required
- CDN libraries are externally hosted; consider pinning and availability monitoring.
- Confirm Cloudflare deployment has picked up the latest GitHub commit; source commit alone does not prove live deployment.
- Review all Supabase RLS policies and Storage policies, including public buckets, before production sign-off.
- Confirm RPC execute grants and SECURITY DEFINER function bodies; do not loosen permissions to resolve client errors.
- Add automated syntax, smoke and end-to-end checks to the build pipeline.
- Confirm backup/restore and operational monitoring.
