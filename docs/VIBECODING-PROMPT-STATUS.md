# Vibecoding Prompt Pack — Project Completion Audit

**Project:** Safal with Sandeep / MPTET Maths Preview  
**Repository:** `SafalwithSandeep/MPTET-Maths-Preview`  
**Audit date:** 2026-12-02  
**Purpose:** Track the 20 reusable vibecoding prompts against verified project work. This is an evidence-based status snapshot, not a claim that all prompts have been executed.

## Overall result

- **Prompt templates saved:** 20/20.
- **Core documentation drafts created:** 6/6 (PRD, Design, Architecture, Database, API, Agent instructions); owner review/approval remains pending.
- **Prompts fully completed with implementation/test evidence:** 0/20 confirmed.
- **Partially covered by existing implementation, docs or connected tooling:** several, as detailed below.
- **Production readiness:** not yet approved. The project has a deployed website and connected services, but end-to-end browser QA, security review, recovery verification and final sign-off remain incomplete.

A prompt being relevant to an existing feature does not mean its requested audit, tests or documentation have been completed.

## Per-prompt status

| # | Prompt | Status | Evidence / remaining work |
|---:|---|---|---|
| 1 | PRD Creation | Draft created | `docs/PRD.md` created from current product/source facts; owner review and approval pending. |
| 2 | DESIGN.md | Draft created | `docs/DESIGN.md` created from current UI source and agreed leaderboard/navigation decisions; visual QA and owner review pending. |
| 3 | ARCHITECTURE.md | Draft created | `docs/ARCHITECTURE.md` documents current static-site/Cloudflare/Supabase structure and known config discrepancies. |
| 4 | DATABASE.md | Draft created / partial | `docs/DATABASE.md` records 10 live public tables, columns, indexes, RLS summary, RPCs, Storage and known gaps. Full DDL export, policy penetration tests and restore plan remain pending. |
| 5 | API.md | Draft created | `docs/API.md` records observed Auth, table, RPC, Storage and static catalogue interfaces; contract/E2E tests pending. |
| 6 | AGENTS.md | Draft created | Root `AGENTS.md` created with project continuity, safety, testing and deployment rules. |
| 7 | Implementation Planning | Partial | `docs/BUILD-PLAN.md` contains phased pending work and change-control rules; it should be reconciled against the six source-of-truth documents once created. |
| 8 | Project Setup | Existing / not applicable as a fresh setup | The existing site, GitHub repository, Cloudflare Worker and Supabase integration are already present. A fresh scaffold should not be run. Reproducible setup/build verification remains to be documented. |
| 9 | Feature Development | Ongoing / partial | Existing features include five-item navigation, tests, PYQ catalogue, revision flows and weekly leaderboard. Each new feature still requires a scoped task, implementation and tests. |
| 10 | Database & Backend Connection | Partial | Supabase is connected; weekly leaderboard RPC and unique attempt index are present. Full backend/schema, authorization and critical integration tests remain pending. |
| 11 | Authentication & Authorization | Partial | Google OAuth and profile flow exist in source/context. Full protected-resource, role/ownership and unauthorized-access tests remain pending. |
| 12 | MCP Connection | Partial | GitHub, Supabase and Cloudflare tools are connected in this ChatGPT work environment. A separate MCP setup inside the user's coding environment has not been verified or configured here. |
| 13 | External API / Service Integration | Partial | Supabase JS, Google OAuth and Cloudflare hosting integrations exist. Complete integration contracts, failure tests, rate limits and webhook review are pending. |
| 14 | Testing & QA | Partial | Source inspections, deployment metadata checks and read-only database index verification have been performed. Full live browser/E2E, responsive and regression testing remain pending. |
| 15 | Debugging / Root Cause | Partial | Specific earlier issues were investigated and documented (including weekly leaderboard RPC correction and duplicate-attempt handling). No comprehensive issue-by-issue root-cause register is verified. |
| 16 | Security Audit & Hardening | Partial | Read-only source/Supabase audit completed and documented in `docs/SECURITY-AUDIT.md`; high-priority findings remain unremediated and penetration/E2E testing is pending. |
| 17 | Code Review & Refactoring | Pending | No complete review against PRD/DESIGN/ARCHITECTURE/DATABASE/API/AGENTS has been verified. |
| 18 | Deployment & Production Setup | Partial | Cloudflare Worker deployment exists and deployment metadata was checked. Exact GitHub commit-to-deployed-assets match, production configuration audit and release checks remain pending. |
| 19 | Production Monitoring & Maintenance | Pending | Monitoring, actionable alerts, backup and restore verification are not yet documented as completed. |
| 20 | Final Production Audit | Pending | No final end-to-end audit or READY / READY WITH WARNINGS / NOT READY sign-off has been completed. |

## Verified project facts relevant to this audit

- GitHub repository: `SafalwithSandeep/MPTET-Maths-Preview`, branch `main`.
- Website URL: `https://mptet-maths-preview.varg2math.workers.dev/`.
- Existing architecture: static HTML/CSS/JavaScript website served as Cloudflare static assets, with Supabase JS integration.
- Existing navigation: Home, Test, PYQ EXAM TEST, Revision, Profile.
- PYQ catalogue contains five exam groups; 32 HTML test files are part of the project context.
- Weekly leaderboard RPC `public.weekly_leaderboard()` exists and its frontend integration is present in source.
- Supabase `public.test_attempts` has unique partial index `test_attempts_one_rank_per_user_test` on `(user_id, ty)` where `user_id IS NOT NULL`. Frontend source handles SQLSTATE `23505` as an already-existing attempt.
- Cloudflare deployment metadata was checked on 2026-12-02; latest observed version at that check was `be475c15-aae7-4871-96d7-9b334f400659`, with 100% traffic. Exact GitHub commit-to-deployed-assets equality was not proven.
- The owner reported the live site opens. This is owner-reported, not independent browser evidence.
- No real duplicate-submit browser test has yet been completed using a dedicated test account.
- Bitmap tables `student_answer_bitmaps`, `bitmap_test_questions`, and `bitmap_tests` were previously dropped and verified absent. Do not recreate them without explicit approval.

## Recommended execution order

1. Create and approve `PRD.md` based on the actual existing Safal with Sandeep product (not a new imagined app).
2. Create `DESIGN.md` from the already agreed navigation, leaderboard and mobile UI decisions.
3. Create `ARCHITECTURE.md` documenting the actual static-site + Cloudflare + Supabase architecture.
4. Create `DATABASE.md` from inspected live schema, indexes, RPCs, RLS and Storage policies; do not guess missing columns or policies.
5. Create `API.md` for actual OAuth, Supabase table/RPC and asset interactions.
6. Create `AGENTS.md` using the existing handoff's one-change-at-a-time, inspect-before-edit, verify-after-write and no-secret rules.
7. Reconcile `docs/BUILD-PLAN.md` with these approved documents.
8. Continue safe end-to-end QA with a dedicated test account, beginning with duplicate-attempt behavior.
9. Complete security review, code review, monitoring and recovery checks.
10. Perform final production audit and record a launch verdict only after evidence is available.

## Change-control and safety rules

- Read `AI-HANDOFF.md`, this status file and `docs/BUILD-PLAN.md` before continuing work.
- Inspect current GitHub files and live schema before every change; use the latest file SHA for GitHub updates.
- Make one scoped change at a time and verify each write.
- Do not delete existing student attempts, profiles or question data.
- Do not recreate the removed bitmap tables without explicit approval.
- Never place credentials, service-role keys, access tokens or private student data in this public repository.
- Do not use real student accounts for repeat-submission tests; use a dedicated authorized test identity.
- Do not claim a live test, security audit or deployment verification unless the action was actually performed and evidence recorded.
