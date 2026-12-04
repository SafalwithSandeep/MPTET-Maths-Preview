# Application Architecture — Safal with Sandeep

**Baseline:** 2026-12-02  
**Repository:** `SafalwithSandeep/MPTET-Maths-Preview`

## 1. System overview
```text
Student/Admin browser
  ├─ Cloudflare Worker Static Assets
  │    ├─ index.html (vanilla HTML/CSS/JavaScript SPA)
  │    ├─ JSON catalogues/content
  │    ├─ PYQ-EXAM-TEST/ (original HTML papers)
  │    └─ image/content assets
  └─ Supabase
       ├─ Auth (Google OAuth)
       ├─ Postgres (profiles, attempts, test/content records)
       ├─ RPC (per-test and weekly leaderboard)
       └─ Storage (HTML papers and question images)
```

There is no separately verified application server/API backend in the current source baseline; the browser calls Supabase services directly using the Supabase JS client.

## 2. Frontend
- Entry point: repository root `index.html`.
- Stack: vanilla HTML, CSS and JavaScript.
- Client libraries loaded from CDNs: Supabase JS UMD 2.45.4, SheetJS 0.18.5, KaTeX 0.16.11 and KaTeX auto-render.
- Static content includes exam/question JSON, PYQ index and original HTML files.
- Browser localStorage is used for selected local preferences/progress and Supabase client session persistence.
- PYQ catalogue: `PYQ-EXAM-TEST/exam-index.json`.

## 3. Hosting/runtime
- Config file: `wrangler.jsonc`.
- Current config content: `name: mptet-maths-preview`, compatibility date `2025-01-01`, assets directory `./`.
- Owner confirmed that `mptet-maths-preview` is the current Worker name and `memo` was its previous/old name (2026-12-04).
- Root `wrangler.jsonc` therefore targets the existing/shared Worker. Do not use it for preview-branch deployment; create and verify a separate config with a distinct Worker name and approved release workflow.
- Root asset directory means deployment inclusion/exclusion rules must be reviewed; `.assetsignore` is present.
- Deployment metadata previously showed a live Worker, but exact GitHub commit-to-deployed-asset equality has not been proven.

## 4. Supabase integration
- Project ref: `bhlipwxfqwpcfcwcfpjz`; region previously recorded as `ap-south-1`.
- Browser client uses project URL and a publishable/anon client key; never add service-role or secret keys to source.
- Auth: Google OAuth, session restore and sign-out.
- Database: public tables listed in [DATABASE.md](./DATABASE.md).
- RPC: `leaderboard`, `my_rank`, `weekly_leaderboard`.
- Storage buckets: `html-tests`, `mptet-questions`, `qimg`.

## 5. Request/data flows
### Student sign-in
Browser → Supabase Auth Google OAuth → session → profile row in `profiles`.

### Test attempt
Browser test engine → result validation in client → insert into `test_attempts` with authenticated `user_id` and test key `ty` → unique partial index prevents a second row for the same non-null user/test pair → rank RPC.

### Weekly leaderboard
Home/pre-test UI → `weekly_leaderboard()` RPC → aggregate authenticated attempts within Monday-to-Monday IST window → sorted Top 20 → podium/table UI.

### Uploaded HTML test
Admin browser → upload file to `html-tests` Storage bucket → insert metadata in `html_tests` → student reads active metadata and retrieves public object URL.

## 6. Security boundaries
- Supabase Auth identifies the user; RLS controls table row access.
- Admin policies compare the JWT email claim to a configured admin identity.
- Student profile access is scoped to `auth.uid() = id`.
- Student attempt insert requires `user_id = auth.uid()` and basic value checks.
- Storage access is controlled by bucket policies; two buckets are public and one private.
- Leaderboard RPCs are SECURITY DEFINER and have a fixed `search_path`; their function bodies and grants are documented in [DATABASE.md](./DATABASE.md).
- Full security certification is not complete. Review upload validation, XSS boundaries, RPC grants/function bodies, RLS policies, Storage policies and abuse controls before production sign-off.

## 7. Known inconsistencies / risks
- Wrangler config `name=memo` differs from the observed deployed Worker name `mptet-maths-preview`.
- Source contains references to `exam_questions` and `type_overrides`, but those tables were not present in the live public table listing on this audit. Trace these code paths before relying on them.
- The configured asset directory is the repository root; review what gets published.
- External CDN availability is a runtime dependency.
- No verified CI/CD commit mapping or full restore drill is documented.

## 8. Change protocol
Read [AGENTS.md](../AGENTS.md), [AI-HANDOFF.md](../AI-HANDOFF.md) and the relevant docs before changes. Inspect live state, make one scoped change, verify, then update the status log. Never claim deployment or E2E success without direct evidence.
