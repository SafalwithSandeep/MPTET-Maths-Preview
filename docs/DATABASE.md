# Database Reference — Supabase

**Audit date:** 2026-12-02  
**Project ref:** `bhlipwxfqwpcfcwcfpjz`  
**Schema inspected:** `public`  
**Method:** read-only live table, column, index, policy, function and Storage metadata inspection.

## 1. Live public tables
The live table listing returned these 10 tables. Row counts are deliberately omitted because they change and are not needed for the schema contract.

| Table | Observed purpose |
|---|---|
| `profiles` | Student profile linked to Auth user UUID |
| `test_attempts` | Authenticated test attempt and result |
| `html_tests` | Uploaded HTML test metadata |
| `live_tests` | Live test definitions and question JSON |
| `custom_questions` | Admin-managed custom question payloads |
| `custom_types` | Custom type definitions |
| `custom_sections` | Custom section definitions |
| `custom_type_defs` | Type labels, section mapping and ordering |
| `custom_notes` | Revision/learning notes |
| `q_overrides` | Question override payloads |

## 2. Observed columns
- `profiles`: `id uuid` (PK/FK to `auth.users.id`), `username text` (unique; 3–20 alphanumeric/underscore), `mobile text` (optional; 10-digit Indian mobile check), `display_name text` (2–40 chars), `exam_target text`, `district text`, `created_at`, `updated_at`.
- `test_attempts`: `id bigint` (PK), `did text`, `who text`, `ty text`, `score numeric`, `correct integer`, `wrong integer`, `secs integer`, `created_at timestamptz`, `user_id uuid` (FK to `auth.users.id`), `test_name text`, `total integer`, `percent numeric`.
- `html_tests`: `id bigint` (PK), `name text` (2–120 chars), `category text` (mock/pyq), `minutes integer` (1–300), `storage_path text` (unique), `file_name text`, `active boolean`, `created_at`.
- `live_tests`: `id bigint` (PK), `name text`, `mins integer`, `active boolean`, `qs jsonb`, `created_at`.
- `custom_questions`: `id bigint` (PK), `ty text`, `data jsonb`, `created_at`.
- `custom_types`: `id bigint` (PK), `sec text`, `name text`, `created_at`.
- `custom_sections`: `id text` (PK), `name_hi text`, `name_en text`, `position integer`, `deleted boolean`, `created_at`.
- `custom_type_defs`: `id text` (PK), `section_id text`, `name_hi text`, `name_en text`, `position integer`, `deleted boolean`, `created_at`.
- `custom_notes`: `id bigint` (PK), `ty text`, `title text`, `body text`, `created_at`.
- `q_overrides`: `id text` (PK), `data jsonb`, `updated_at timestamptz`.

This is a column-level inventory, not a complete SQL DDL export. Fetch a fresh schema before any migration.

## 3. Relationships and constraints
- `profiles.id` → `auth.users.id`.
- `test_attempts.user_id` → `auth.users.id`.
- `profiles.username` has a unique index.
- `html_tests.storage_path` has a unique index.
- All tables have primary-key indexes.
- `test_attempts_one_rank_per_user_test` is a unique partial index on `(user_id, ty)` WHERE `user_id IS NOT NULL`. This is the database-level duplicate-attempt guard for authenticated users. Rows with null user_id are not covered by this index.

## 4. Row Level Security (RLS)
RLS is enabled on all 10 observed public tables.

Observed policy patterns:
- `profiles`: own-row SELECT/INSERT/UPDATE checks use `auth.uid() = id`.
- `test_attempts`: authenticated INSERT checks `auth.uid() = user_id`, name length and basic score/total/percent bounds; SELECT policy is for configured admin identity.
- Content tables: public reads are allowed for selected question/type/section/note/override data; admin write policies compare JWT email claim to configured admin identity.
- `html_tests`: anon/authenticated may read active rows (admin can read/manage all according to policy); admin manages metadata.
- Policies were inspected, not penetration-tested. RLS enabled does not alone prove that every access rule is correct.

## 5. RPC functions
All three application RPCs are `SECURITY DEFINER` and set `search_path` to `public, pg_temp`. Execute grantees observed: `authenticated`, `postgres`, `service_role`; no `anon` or `PUBLIC` execute grant observed.

### `leaderboard(p_ty text)`
Returns `player text, pts numeric, tm integer, is_me boolean`. Function checks `auth.uid()` and returns no rows when unauthenticated. Special `__catalog__` path returns test catalogue information; normal path chooses a best attempt per user and returns Top 20.

### `my_rank(p_ty text, p_did text)`
Returns `best numeric, rnk bigint, total bigint`. Uses best attempt per authenticated user for the requested test key. The current definition includes `p_did` in the signature; inspect the function body before changing callers because the current body does not use it in the ranking query.

### `weekly_leaderboard()`
Returns `rank bigint, player text, total_score bigint, total_seconds bigint, tests_taken bigint, is_me boolean`. Calculates Monday 00:00 IST through next Monday 00:00 IST, end-exclusive. Sums `coalesce(correct, score, 0)`, sums elapsed seconds, counts distinct test keys, selects the latest display name and ranks by score descending, time ascending, latest-attempt timestamp ascending and user UUID ascending. Returns Top 20.

## 6. Storage
| Bucket | Public | Limit / MIME observed |
|---|---:|---|
| `html-tests` | Yes | 15 MiB; `text/html` |
| `mptet-questions` | No | no explicit limit/MIME restriction observed |
| `qimg` | Yes | no explicit limit/MIME restriction observed |

Observed policies allow public reads from `html-tests` and `qimg`; admin-only writes for HTML files and question images. The private `mptet-questions` bucket had no matching policy in the returned policy listing. Verify all object access paths before using it.

## 7. Bitmap tables
These tables were explicitly dropped and verified absent on 2026-12-02:
- `student_answer_bitmaps`
- `bitmap_test_questions`
- `bitmap_tests`

Do not recreate them unless the owner explicitly requests it.

## 8. Schema drift / unresolved references
Current frontend source contains references to `exam_questions` and `type_overrides`, but neither appeared in the live public table listing. Treat these as unresolved/stale/optional code paths until traced; do not create tables just to satisfy string matches.

## 9. Data safety
- Never truncate/delete student profiles, attempts or question content as part of documentation.
- Never read or publish private student rows in docs.
- Never put service-role keys, OAuth secrets or access tokens in GitHub.
- Back up and review dependencies before any destructive migration.
- After any schema change, inspect the live schema and run a verification query.


## 10. Security audit addendum — 2026-12-02
See [SECURITY-AUDIT.md](./SECURITY-AUDIT.md) for the full findings. Important live observations:
- S-01 partial remediation applied: `anon` and `authenticated` no longer have TRUNCATE, REFERENCES or TRIGGER on any of the 10 existing public relations. SELECT/INSERT/UPDATE/DELETE grants remain on all 10 and need separate least-privilege review. `postgres` future-table defaults were corrected; `supabase_admin` defaults could not be altered due permission denied and remain a residual risk.
- `live_tests` has a public SELECT policy with `USING (true)`, and API roles have SELECT, so inactive test question payloads can be read directly despite the frontend filtering `active=true`.
- The attempt INSERT policy does not prove that score/correct/wrong/total/percent/seconds are mutually consistent or derived from trusted answers. Weekly leaderboard sums client-submitted `correct`/score values.
- Supabase security checks warn that leaked-password protection is disabled and the three SECURITY DEFINER leaderboard/rank RPCs are executable by authenticated users.
