# DB Schema / Tables & Auth — DOC 06

**Supabase project:** `bhlipwxfqwpcfcwcfpjz`  
**Audit date:** 2026-12-02

## 1. Current public tables observed
| Table | Purpose inferred from columns/use |
|---|---|
| `profiles` | Student profile linked to `auth.users.id`; display name, mobile, exam target, district |
| `test_attempts` | Student test attempts, score/correct/wrong, elapsed seconds, test key and timestamp |
| `html_tests` | HTML test catalogue/metadata; Storage path, category, duration and active flag |
| `live_tests` | Live test definitions and question JSON |
| `custom_questions` | Admin-managed custom question payloads |
| `custom_types` | Custom question/test type definitions |
| `custom_sections` | Custom content sections |
| `custom_type_defs` | Type/section labels and ordering |
| `custom_notes` | Notes content |
| `q_overrides` | Question override payloads |

## 2. Important observed columns
- `profiles`: `id` (UUID, linked to Auth), `username`, `mobile`, `display_name`, `exam_target`, `district`, timestamps.
- `test_attempts`: `id`, `did`, `who`, `ty`, `score`, `correct`, `wrong`, `secs`, `created_at`, `user_id`, `test_name`, `total`, `percent`.
- `html_tests`: `id`, `name`, `category`, `minutes`, `storage_path`, `file_name`, `active`, `created_at`.
- `live_tests`: `id`, `name`, `mins`, `active`, `qs`, `created_at`.
- Custom content tables store JSONB/text payloads and ordering/soft-delete metadata as applicable.

## 3. RPC functions observed
- `leaderboard`
- `my_rank`
- `weekly_leaderboard`
- `rls_auto_enable`

Weekly leaderboard is called from the frontend using `db.rpc('weekly_leaderboard')`. Its current business rules are documented in PRD DOC 04.

## 4. Authentication
- Supabase Auth Google OAuth provider is used by the browser client.
- Auth session is persisted in browser localStorage by Supabase client configuration.
- Student profile row is keyed by the authenticated user UUID.
- Profile insert/read/update policies observed use `auth.uid() = id`.
- The frontend expects a completed student profile for gated test and leaderboard flows.

## 5. RLS observations
RLS is enabled on the public tables observed in the current schema listing. Policies include:
- Student-owned profile read/insert/update.
- Student attempt insert constrained to the signed-in user's UUID; admin attempt read policy.
- Public read policies on selected content/catalogue tables.
- Admin-only write policies based on the configured admin email claim.
- Active HTML test rows readable to anon/authenticated; admin manages HTML test metadata.

**Security review still required:** inspect each policy and function body, validate Storage bucket policies, and confirm that admin authorization uses trusted claims and cannot be changed by a student. This document records observed policies; it does not certify them as secure.

## 6. Storage buckets observed
| Bucket | Public |
|---|---|
| `html-tests` | Yes |
| `mptet-questions` | No |
| `qimg` | Yes |

## 7. Bitmap tables removed
On 2026-12-02 the following tables were dropped and verified absent:
- `student_answer_bitmaps`
- `bitmap_test_questions`
- `bitmap_tests`

Do not recreate these tables or reintroduce bitmap storage without explicit approval. The regular `test_attempts` table remains.

## 8. Data safety rules
- Do not delete or truncate `test_attempts`, `profiles`, test content or other tables during documentation work.
- Do not expose service-role/secret keys in frontend code.
- Keep student records scoped to authenticated identity.
- Back up schema/data before any future destructive migration.
