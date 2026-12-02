# API & Service Contracts — Safal with Sandeep

**Baseline:** 2026-12-02  
**Architecture:** browser-side Supabase client; no separately verified custom HTTP API server.

## 1. External services
| Service | Interface | Purpose |
|---|---|---|
| Cloudflare Worker Static Assets | HTTPS static assets | Serves SPA, JSON and original HTML test files |
| Supabase Auth | Supabase JS Auth API | Google OAuth, session restore and sign-out |
| Supabase PostgREST | Supabase JS `.from()` | Read/write permitted profile, attempt and content rows |
| Supabase RPC | Supabase JS `.rpc()` | Per-test and weekly rank/leaderboard queries |
| Supabase Storage | Supabase JS Storage API | Uploaded HTML tests and question images |
| CDN dependencies | jsDelivr / cdnjs | Supabase JS 2.45.4, SheetJS 0.18.5, KaTeX 0.16.11 |

## 2. Authentication calls observed
- `auth.signInWithOAuth` — Google sign-in; redirect points to the deployed Worker URL.
- `auth.getSession` — restore/read current client session.
- `auth.onAuthStateChange` — react to sign-in/session changes.
- `auth.signInWithPassword` — admin/password login path present in source; validate whether it is still intended and protected.
- `auth.signOut` — end the session.

Never move credentials or service-role keys into browser code. Keep the public client key limited to publishable/anon use and rely on RLS.

## 3. Database table interfaces observed in frontend
The current source calls Supabase table APIs for:
`profiles`, `test_attempts`, `html_tests`, `live_tests`, `custom_questions`, `custom_types`, `custom_sections`, `custom_type_defs`, `custom_notes`, `q_overrides`.

Typical operations include:
- profile read/upsert/update for the signed-in user;
- insert test attempt and handle Postgres SQLSTATE `23505` as an existing first attempt;
- read leaderboard/catalogue/content rows;
- admin-managed CRUD for custom content and HTML test metadata;
- read active HTML test records.

The exact allowed operations are governed by live RLS policies, not just frontend visibility.

## 4. RPC contracts
### `leaderboard(p_ty text)`
Returns `player, pts, tm, is_me`. Called for per-test leaderboard data and the special `__catalog__` path. Requires authenticated identity in the function body.

### `my_rank(p_ty text, p_did text)`
Returns `best, rnk, total`. Used to retrieve the signed-in student's best rank for a test key.

### `weekly_leaderboard()`
No arguments. Returns `rank, player, total_score, total_seconds, tests_taken, is_me`; used by Home and the pre-test leaderboard UI.

All three RPCs are SECURITY DEFINER. Execute is granted to authenticated users and service roles, not anon/PUBLIC, according to the live ACL inspection on the baseline date. Recheck grants and function bodies before changes.

## 5. Storage interfaces
- `html-tests`: public bucket, 15 MiB object limit and `text/html` MIME restriction observed. Admin upload/update/delete; public read.
- `qimg`: public bucket; admin upload; public read.
- `mptet-questions`: private bucket; no matching storage policy appeared in the inspected policy list.

HTML upload sequence: upload object → insert `html_tests` metadata. Source includes cleanup of the uploaded object if metadata insertion fails. Student playback fetches the object through its public URL.

## 6. Static catalogue
- PYQ index: `PYQ-EXAM-TEST/exam-index.json`.
- Original HTML papers are stored beneath `PYQ-EXAM-TEST/`.
- Other JSON files in the repository are static content/catalogue inputs; inspect the consuming code before editing their structure.

## 7. Unresolved API references
Frontend source also contains strings referencing `exam_questions` and `type_overrides`, but these tables were absent from the live public schema listing. Trace whether these branches are dead/legacy before treating them as supported APIs.

## 8. Error handling and validation
- Duplicate attempt: handle SQLSTATE `23505` without implying a new counted result.
- Validate result numeric ranges on the client, but treat database constraints/RLS as the enforcement boundary.
- For uploads, enforce MIME and size restrictions in Storage and validate metadata.
- Show clear user-facing errors for auth, network, Storage and RPC failures.
- Never log tokens or private student details.

## 9. Pending contract tests
Browser tests for OAuth, profile ownership, first/duplicate attempt, each RPC, HTML upload failure cleanup, unauthorized admin writes, and private bucket denial remain pending.
