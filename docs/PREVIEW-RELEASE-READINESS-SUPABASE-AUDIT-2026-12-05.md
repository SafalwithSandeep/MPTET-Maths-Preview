# Preview Release Readiness & Supabase Read-only Audit (2026-12-05)

## Purpose
Prepare the current four-section Maths Dashboard Preview so the owner can test it on laptop and mobile before any production release.

## Repository and release boundary
- Repository: `SafalwithSandeep/MPTET-Maths-Preview`
- Working branch: `preview/four-section-hamburger-menu`
- Isolated preview Worker configured in `wrangler.preview.jsonc`: `mptet-maths-dashboard-preview`
- Shared/current Worker in root `wrangler.jsonc`: `mptet-maths-preview`
- The preview config is distinct from the shared Worker configuration.
- Deployment was not performed. Cloudflare account discovery showed two separate connected accounts. A read-only Worker listing request required additional approval/login and that request was declined. Per the tool's authorization boundary, no retry was attempted.
- Therefore no preview URL is confirmed, no Worker was created/updated, and the current GitHub Preview branch must not be described as deployed.
- Next release action: owner completes/authorizes the Cloudflare account connection for the intended account, then deploy only with `wrangler.preview.jsonc`. Never use root `wrangler.jsonc` for preview.

## Supabase project identified
- Project name: `mptet-mock`
- Project ref: `bhlipwxfqwpcfcwcfpjz`
- Region: `ap-south-1`
- Status at audit: `ACTIVE_HEALTHY`
- All operations in this audit were read-only.

## Current public schema snapshot
All 10 listed public tables have RLS enabled:
- `custom_questions`: 50 rows
- `live_tests`: 2 rows
- `custom_notes`: 0 rows
- `custom_types`: 3 rows
- `q_overrides`: 0 rows
- `test_attempts`: 23 rows
- `custom_sections`: 0 rows
- `custom_type_defs`: 0 rows
- `profiles`: 22 rows
- `html_tests`: 1 row

The counts are a point-in-time snapshot, not a promise that they remain unchanged. No student row contents were exported into this report.

## Security and performance findings
Supabase issue checks completed for security, performance and health. Warnings observed:
1. Auth leaked-password protection is disabled.
2. RLS policy expressions on 15 policy/table combinations repeatedly evaluate auth functions; Supabase recommends wrapping stable auth calls in scalar SELECTs for performance.
3. Multiple permissive SELECT policies are reported across content tables.
4. Three SECURITY DEFINER RPCs are exposed to authenticated execution:
   - `public.leaderboard(p_ty text)`
   - `public.my_rank(p_ty text, p_did text)`
   - `public.weekly_leaderboard()`

The RPC definitions were inspected read-only. They have fixed search_path values and explicit signed-in checks where relevant. These functions are used by the website's ranking experience; do not revoke access or change SECURITY DEFINER status without a behavior/security review and a test plan. The issue report is a warning, not proof of an exploitable defect.

## Decision: no Supabase change for Preview deployment
- The four-section dashboard/catalog work uses existing tables and existing question banks.
- The public schema already contains the tables used by the current app and RLS is enabled on all listed public tables.
- No new table, column, index, migration or seed data is currently justified just to preview the dashboard.
- Do not change leaderboard RPCs, RLS policies, Auth settings, Storage policies or grants as a side effect of this UI release.
- Keep the 50 `custom_questions` rows intact; the `c1` tag was previously identified as Number System Type VIII, not Profit & Loss.
- Do not delete any student profiles, attempts, custom questions, HTML tests or uploaded assets.

## Browser QA status
Static validation is recorded in the Maths Dashboard status report. Actual desktop/mobile browser QA remains pending because an authorized browser session was not available in this execution.
Once the isolated Preview URL is live, verify:
- Laptop widths: 1280 px and 1440 px.
- Mobile widths: 360 px, 393 px and 430 px.
- Four dashboard switches and Home cards.
- All 150 original HTML paths open in a new tab.
- Empty/unavailable question-bank states do not show false counts.
- Practice, Google login gate, Test, timer, refresh/resume, expiry auto-submit, submit, analysis and first-attempt-only rank behavior.
- PYQ categories and existing MEMO route.
- No console errors, horizontal overflow, clipped Hindi labels or broken bottom navigation.

## Release gates
1. Complete verified question-source mapping; do not fabricate the missing Geometry NCERT (180) or Mensuration NCERT (225) sets.
2. Deploy the isolated preview Worker only after Cloudflare authorization is available.
3. Owner personally checks Preview on laptop and mobile and reports issues.
4. Fix and re-test issues on Preview.
5. Obtain explicit approval before merging to `main` or deploying the shared Worker `mptet-maths-preview`.
6. Run post-release smoke tests after production deployment.

## Audit limitations
- This was not a full penetration test or exhaustive database audit.
- Storage bucket policy/object visibility, grants, indexes, and all function ACL details were not re-audited in this run.
- No live application browser session was completed.
- No Supabase write, migration, student-data mutation, Cloudflare deployment or Main merge occurred.
