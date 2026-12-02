# Security Audit — Safal with Sandeep

**Audit date:** 2026-12-02  
**Scope:** Read-only source review of `index.html` and `resume.html`; live Supabase RLS, table privileges, Storage policies, RPC metadata and Supabase security issues/advisors.  
**Remediation update:** S-01 partial hardening was applied to live Supabase on 2026-12-02; no code, Storage or deployment changes were performed.

## Executive summary

**Security sign-off: NOT READY.** The current configuration has several permission and data-integrity issues that should be addressed before treating student rankings or unpublished tests as tamper-resistant.

## Findings

### S-01 — Excessive table privileges, including TRUNCATE
**Severity: High (privilege-hardening / potential destructive capability)**

Initial live privilege checks showed both `anon` and `authenticated` had `TRUNCATE`, `REFERENCES` and `TRIGGER` across all 10 public tables. RLS does not govern TRUNCATE. The audit did not demonstrate a direct PostgREST endpoint that lets an anonymous caller execute TRUNCATE; this was a serious over-grant, not a confirmed remote exploit.

**2026-12-02 remediation:** revoked `TRUNCATE`, `REFERENCES` and `TRIGGER` from `anon` and `authenticated` on all existing public tables. Verification now reports zero public relations with any of these three privileges for either API role. The existing SELECT/INSERT/UPDATE/DELETE grants were deliberately left unchanged; they remain broad and still require a separate least-privilege review.

Default privileges for future public tables created by `postgres` were also corrected. An attempt to change defaults for `supabase_admin` returned permission denied, so that owner's default ACL remains unchanged and is a known residual risk for future tables created by that owner. No table data or RLS policies were changed.

Affected existing objects: all 10 current public tables.

### S-02 — Inactive live tests are readable through the Data API
**Severity: High (content confidentiality)**

- RLS policy `read live` on `public.live_tests` is `SELECT USING (true)`.
- `anon` and `authenticated` both have SELECT privilege.
- The table contains the `qs` JSONB question payload.
- Frontend selects `active = true`, but this is only a UI query filter and does not protect direct API reads.

An unauthenticated caller can therefore query inactive live-test records as well. Restrict public SELECT to active rows, or expose active tests through a carefully secured view/RPC while retaining admin access to all records. Test the exact intended public/admin behavior before applying a policy change.

### S-03 — Student-submitted scores are not server-verified
**Severity: High (leaderboard integrity)**

The `students insert own attempts` policy verifies ownership and a few broad bounds (`who` length, `score >= 0`, `total > 0`, `percent` 0–100). It does not establish that `correct`, `wrong`, `score`, `total`, `percent` and `secs` are mutually consistent or derived from a trusted answer key.

The browser calculates the result and submits the values. The weekly leaderboard sums `coalesce(correct, score, 0)`. A signed-in user can bypass the UI and submit fabricated result values directly through the Data API. The unique index prevents duplicate rows for a student/test key, but it does not make the first row trustworthy.

Recommended direction: validate result ranges and consistency in a database function, and for high-integrity ranking calculate marks server-side from trusted question/answer data. For uploaded standalone HTML tests, a client-generated result cannot be considered tamper-proof unless the scoring process is moved to a trusted server. Do not change the ranking rules or stored attempts without owner approval and a migration/test plan.

### S-04 — Supabase Auth leaked-password protection is disabled
**Severity: Medium (Supabase Auth advisory)**

Supabase security checks report `auth_leaked_password_protection` as disabled. The app has a password sign-in path for admin access, so enable the leaked-password check after reviewing Auth settings and testing the intended admin sign-in flow.

### S-05 — SECURITY DEFINER leaderboard RPCs are callable by authenticated users
**Severity: Medium / intentional access requires review**

Supabase reports three warnings for `public.leaderboard(text)`, `public.my_rank(text,text)` and `public.weekly_leaderboard()`. All are SECURITY DEFINER and executable by authenticated users. The live ACL inspection found no anon/PUBLIC execute grant; the functions are currently used by signed-in leaderboard UI.

Their fixed `search_path` and authentication checks reduce risk, but SECURITY DEFINER bypasses caller RLS. Keep only if intentional; inspect and test each function body and returned columns. Prefer SECURITY INVOKER where possible. If definer rights remain necessary, keep strict auth checks, fixed search_path, narrow return data and minimal execute grants.

### S-06 — Public Storage buckets expose object content by URL
**Severity: Medium (depends on content sensitivity)**

- `html-tests` is public. Storage policy permits public SELECT for all objects in that bucket.
- `qimg` is public and readable by everyone.
- `mptet-questions` is private and no matching Storage policy was found in the inspected policy list.

Public bucket access is independent of the `html_tests.active` metadata filter. Anyone who knows an object path can retrieve the object even if its metadata is inactive. Confirm that all content in public buckets is intended to be public; use a private bucket and signed URLs if unpublished tests or images must remain private.

### S-07 — Client-side test result bridge is not a trusted scoring authority
**Severity: Medium (integrity / expected client trust limitation)**

The uploaded HTML test is loaded into an iframe with `sandbox="allow-scripts allow-forms allow-modals allow-popups"` and without `allow-same-origin`, which is a useful isolation boundary. The parent accepts messages only from the current iframe's `contentWindow`; this source check is useful, especially because sandboxed frames have an opaque origin.

However, the iframe itself supplies the result fields through `postMessage`. A student controlling their own browser can alter client-side code or messages. The parent performs basic numeric checks but cannot prove that the score came from genuine answers. This reinforces S-03: do not treat client-side marks as verified competition results.

### S-08 — Minor result handling issue
**Severity: Low**

In `receiveHTMLResult`, `t.submitted = true` is set before validating the incoming result values. An invalid first message can mark the current in-memory test as submitted before a valid result is processed. Validate first, then mark submitted, and ensure `correct + wrong` handling matches the test's intended unanswered-question behavior.

## Positive controls observed

- RLS is enabled on all 10 public tables.
- Student profile policies restrict row access to `auth.uid() = id`.
- Student attempt INSERT requires `user_id = auth.uid()`.
- `html_tests` public metadata SELECT policy is restricted to active rows (with admin access).
- Storage upload/update/delete policies for HTML tests are scoped to the configured admin identity and bucket.
- HTML test iframe uses sandbox without `allow-same-origin`.
- Parent message handler checks `ev.source === HTML_FRAME.contentWindow`.
- Leaderboard RPCs use a fixed `search_path`; no anon/PUBLIC EXECUTE grant was observed.

These are source/configuration observations, not penetration-test results.

## Supabase automated checks

The live Supabase security issue check completed and returned:
1. `auth_leaked_password_protection` — warning.
2. `authenticated_security_definer_function_executable` — warning affecting the three leaderboard/rank RPCs.

No critical issue was returned by this check. This does not mean the database is secure; S-01 to S-03 were found by manual policy/privilege/source review.

## Remediation order

1. **Partially complete:** revoke TRUNCATE, REFERENCES and TRIGGER from API roles on existing public tables; `postgres` future-table defaults corrected. Remaining: broad DML grants and `supabase_admin` future-table defaults.
2. **Pending (owner deferred):** restrict `live_tests` SELECT to active rows for public users; retain admin read/write.
3. **Third:** redesign result submission so leaderboard totals are validated and, where required, calculated by trusted server-side logic.
4. Enable leaked-password protection and verify the admin login method.
5. Review SECURITY DEFINER RPC necessity, function bodies and least-privilege grants.
6. Decide whether HTML tests and question images are intended to be public; move sensitive objects to private storage if necessary.
7. Fix HTML result bridge validation ordering.
8. Run Supabase security checks again, then browser tests with dedicated student/admin test identities.

## Important constraints

- Do not delete student attempts, profiles, questions or Storage objects as part of remediation.
- Do not change leaderboard scoring semantics without explicit approval.
- Use a dedicated test account, never a real student's account.
- Prepare a migration and rollback plan before changing live grants or RLS.
- This audit is not a penetration test, formal compliance review or production certification.


## S-01 implementation verification — 2026-12-02

- Migration: `20261202072019_revoke_excess_table_privileges_api_roles`.
- Live verification across 10 public relations: `anon` and `authenticated` each have 0 tables with TRUNCATE, 0 with REFERENCES and 0 with TRIGGER.
- SELECT, INSERT, UPDATE and DELETE remain granted on all 10 public relations to both API roles (10/10 each); these were intentionally not changed in this scoped step.
- `postgres` default privileges for future public tables no longer include TRUNCATE, REFERENCES or TRIGGER.
- `supabase_admin` default privileges could not be changed: Postgres returned `permission denied to change default privileges`. Those defaults still include the three privileges. This limitation is recorded, not bypassed.
- Verification confirms no student/test rows were read or changed by this migration. No RLS policy, function, Storage object, frontend source or deployment was changed.
- S-01 status: **Partially remediated**. Existing tables are hardened for these three privileges; complete future-object hardening and least-privilege DML review remain open.
