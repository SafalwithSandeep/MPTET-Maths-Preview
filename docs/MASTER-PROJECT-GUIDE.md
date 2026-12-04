# Master Project Guide — Safal with Sandeep

> **Primary onboarding document for every AI assistant and developer. Read this before making any change.**
>
> Repository: `SafalwithSandeep/MPTET-Maths-Preview` · Branch: `main`  
> Website: https://mptet-maths-preview.varg2math.workers.dev/  
> Last guide update: 2026-12-04

## Latest navigation implementation checkpoint — 2026-12-04

- Implementation branch: `feature/integrated-four-section-menu` (not yet merged/deployed).
- Desktop has four horizontal dashboard buttons: PRE, MAINS, MƎMO and PYQ. Mobile has a hamburger drawer with the same four groups.
- MAINS uses all 20 units: Mathematics 1–10, Physics 11–15, Chemistry 16–20. The 29 existing `mains.json` Maths entries remain grouped by existing Unit labels; do not change IDs or question records.
- Five fixed bottom-navigation destinations remain Home, Test, PYQ EXAM TEST, Revision and Profile.
- The drawer reuses existing routes and content. Full MEMO and distinct PYQ destinations are preserved.
- Source syntax check passed; real browser/device QA and live deployment remain pending. No Supabase or student data was changed.

## 1. What this website is

**Safal with Sandeep** is a mobile-first, Hindi-first online practice and mock-test platform focused on Madhya Pradesh competitive examinations. Its purpose is to let students practise topic-wise questions, attempt mock tests and previous-year papers, revise content, see their results and compare weekly practice performance.

This is an existing website. Do not rebuild it as a new generic SaaS product, coaching LMS or a different app. Preserve its established content, student records, navigation and workflows unless the owner explicitly approves a change.

## 2. Product goals

1. Give students a simple place to find and attempt tests.
2. Support exam practice, previous-year papers (PYQ) and revision.
3. Make test-taking usable on Android phones and narrow screens.
4. Present questions, options, timer, question navigation and results clearly.
5. Let students use Google sign-in where identity-linked access or saved results are required.
6. Show a motivating weekly leaderboard without adding a separate Leaderboard navigation tab.
7. Give the authorized content administrator a way to manage supported question/test content.
8. Preserve existing student attempts and educational content during maintenance.

## 3. Who does what

### Student
- Opens Home and browses available practice content.
- Uses Test for available practice/mock tests.
- Uses PYQ EXAM TEST to find previous-year exam papers and shifts.
- Uses Revision for Daily Mix, Mistake Bank, Saved Hub and Golden Collection where available.
- Signs in with Google when a flow requires an authenticated identity.
- Completes the student profile when prompted.
- Attempts a test, uses its timer/navigation, submits and views the result/rank where available.
- Sees the weekly leaderboard preview on Home and the agreed motivational popup before a new test.

### Administrator / content manager
- Signs in using the configured authorized admin identity.
- Uses the existing admin-facing content tools for supported content types.
- Manages custom questions, sections/types, notes, overrides and live-test content where those code paths and backend resources are available.
- Uploads supported HTML papers to the `html-tests` Storage bucket and maintains their `html_tests` metadata.
- Must not receive broad access merely because a user is signed in. Admin authorization must remain server/database enforced.

### AI assistant / developer
- Reads the project guide, handoff, agent rules and current status before acting.
- Inspects the existing implementation first.
- Explains a proposed change and its scope before a broad or risky change.
- Makes one small approved change at a time.
- Verifies the result and updates the GitHub documentation in the same workstream.
- Never assumes that a feature works end-to-end just because code exists.

## 4. Website navigation and each section

The agreed primary navigation has **exactly five items**:

| Navigation item | Purpose | Main expected user activity |
|---|---|---|
| **Home** | Main landing/dashboard | See welcome/available content and weekly leaderboard preview |
| **Test** | Practice and mock-test entry | Choose and attempt available tests |
| **PYQ EXAM TEST** | Previous-year examination papers | Browse exam groups/papers/shifts and open the original paper |
| **Revision** | Revision and repeat learning | Use Daily Mix, Mistake Bank, Saved Hub and Golden Collection |
| **Profile** | Student identity/account | Sign in, complete/view profile and account-related information |

**Do not add a standalone Leaderboard tab.** The leaderboard belongs on Home and in the pre-test popup. Preserve the five-item navigation unless the owner explicitly approves a change.

### Home
- Acts as the main starting point.
- Includes the weekly leaderboard preview.
- The owner-approved motivational leaderboard popup appears on every Home visit and before every new test.
- Keep the popup useful and readable; do not block navigation indefinitely or invent extra prompts.

### Test
- Provides access to the site's practice/mock tests.
- The test experience should prioritize question text, answer options, timer, question palette/navigation, marked/review states and a clear submit/result flow.
- Respect existing test types and data sources; do not silently replace test engines or content.

### PYQ EXAM TEST
- Uses the repository catalogue at `PYQ-EXAM-TEST/exam-index.json`.
- Catalogue snapshot previously inspected contains five exam groups: MP ASI 2026; Group 2 Sub Group 4 2026; Varg 2 Mains 2025 Maths; Varg 2 Mains 2025 Science; Varg 2 Pre 2023 Maths.
- Project context records 32 original HTML test files. Re-check the current catalogue/files before claiming this count is still current.
- The catalogue and each original HTML paper must be tested independently; listing an item does not prove the paper opens.

### Revision
- Current documented revision areas: **Daily Mix**, **Mistake Bank**, **Saved Hub** and **Golden Collection**.
- Keep revision focused on helping students revisit practice material and their own learning history.
- Verify each area in the current code before changing its data flow.

### Profile
- Uses Supabase Google OAuth for sign-in.
- Supports student profile completion/persistence.
- Student identity and profile ownership must remain tied to the authenticated account.
- Never use editable profile text/metadata as proof of administrator permission.

## 5. Weekly leaderboard — owner-approved product rules

- It is shown as a Home preview and as a popup on every Home visit and before every new test.
- Do not create a separate Leaderboard tab.
- Week boundary: Monday 00:00 IST inclusive through next Monday 00:00 IST exclusive.
- Aggregate the counted attempts for each authenticated student during that week.
- Sum correct answers (use score fallback only where the documented RPC does so) and total elapsed test seconds.
- Count distinct test keys.
- Return Top 20.
- Sort by total correct descending, total seconds ascending, then latest-attempt timestamp ascending and user UUID ascending.
- Top 3 are centered in a distinct podium treatment (gold/silver/bronze).
- Ranks 4–20 appear in a readable table.
- Required table information: rank number, student name, weekly total correct, and total time in test. The time column must not disappear.
- Keep student names, correct totals and time values easy to scan, with strong contrast and clear column headings.
- The current frontend calls `weekly_leaderboard()`; the current database has a unique partial index on `(user_id, ty)` for non-null user IDs. Treat this as a one-counted-attempt-per-student/test guard, not proof that score values are trustworthy.
- Score integrity is a known security issue: client-submitted score fields are not yet securely recomputed from an answer key on a trusted server.

## 6. Visual design and UX direction

Use [DESIGN.md](./DESIGN.md) as the canonical design reference. The current source baseline records:

- Dark navy/charcoal page background (observed baseline `#0F1117`).
- Dark charcoal card surfaces (observed baseline `#161A23`).
- White primary text and muted gray secondary text (observed baseline `#9CA3AF`).
- Indigo/purple as a primary accent; orange/amber treatment for key actions.
- Green for correct/success, red for incorrect/error and amber for warning/marked states.
- Blue-gradient header and accent card treatments in the observed source.
- System font stack with Noto Sans Devanagari fallback.
- Touch targets intended to be at least 44px high.

These are observed baseline values, not a claim that every page currently applies them consistently. Do not invent a new color system or apply a broad redesign without approval.

### Design rules for all screens
1. Mobile-first, especially common Android screen widths.
2. Hindi-first labels, with familiar English examination terms where useful.
3. Clear visual hierarchy; question and answer choices must be easy to read.
4. Strong contrast and clear selected/correct/incorrect/review states; never rely on color alone.
5. Buttons and answer choices should be easy to tap.
6. Avoid unnecessary decorative icons, crowded cards and generic SaaS styling.
7. Preserve familiar navigation and working test interactions.
8. Handle loading, empty, error and success states.
9. Check Hindi/Devanagari and mixed Hindi-English text wrapping.
10. Test narrow layouts (320, 360, 390 px) and tablet widths; prevent clipped controls and unintended page overflow. Wide tables may scroll horizontally on phones.

## 7. Technical architecture — current observed system

```text
Student / Admin browser
  └── Cloudflare Worker static assets
       ├── index.html (vanilla HTML, CSS, JavaScript)
       ├── JSON catalogues and content
       ├── PYQ-EXAM-TEST/ original HTML papers
       └── image and content assets
             │
             └── Supabase
                  ├── Google OAuth / Auth
                  ├── PostgreSQL database
                  ├── RPC functions (rank and leaderboard)
                  └── Storage (HTML papers and question images)
```

- Frontend entry point: root `index.html`.
- Frontend: vanilla HTML/CSS/JavaScript; this is not currently documented as a React/Next.js app.
- Hosting: Cloudflare Worker static assets.
- Backend services: Supabase Auth, Postgres, RPC and Storage; no separate independently verified application API server is documented.
- PYQ catalogue: `PYQ-EXAM-TEST/exam-index.json`.
- Current documented RPCs: `leaderboard`, `my_rank`, `weekly_leaderboard`.
- Storage buckets observed: `html-tests` (public), `mptet-questions` (private), `qimg` (public).
- Supabase project reference and internal service details are documented in [ARCHITECTURE.md](./ARCHITECTURE.md) and [DATABASE.md](./DATABASE.md). Do not copy credentials or secret keys into GitHub.

### Important discrepancies to remember
- Owner confirmed on 2026-12-04: current Cloudflare Worker name is `mptet-maths-preview`; `memo` was the previous/old name. Root `wrangler.jsonc` targets the current/shared Worker. For branch previews, use a separately reviewed config with a different Worker name; never deploy preview code to the shared Worker.
- Source references `exam_questions` and `type_overrides`, but these were not present in the public table listing during the recorded schema audit. Trace these code paths; do not create tables automatically.
- Exact GitHub commit-to-Cloudflare deployed-asset equality has not been proven.
- Public Storage buckets expose object reads independently of metadata active flags; verify content is intended to be public.

## 8. The 20 Vibe Coding points — what each means for this website

The reusable prompt templates are stored in [VIBECODING-PROMPTS.md](./VIBECODING-PROMPTS.md). This section translates every prompt into the Safal with Sandeep project context. Status is maintained separately in [VIBECODING-PROMPT-STATUS.md](./VIBECODING-PROMPT-STATUS.md).

| # | Point | Project-specific responsibility / expected output |
|---:|---|---|
| 1 | PRD Creation | Describe the actual student/admin journeys, five navigation items, tests, PYQ, revision, profile and weekly leaderboard. Do not design a different product. |
| 2 | DESIGN.md | Define the dark mobile-first Hindi UI, typography, colors, test controls, leaderboard podium/table, responsive rules and accessibility. |
| 3 | ARCHITECTURE.md | Explain the existing vanilla frontend, Cloudflare static hosting and Supabase Auth/DB/RPC/Storage data flows. |
| 4 | DATABASE.md | Document actual tables, columns, relationships, indexes, RLS, grants, RPCs and Storage policies from inspection. Never guess or create missing tables. |
| 5 | API.md | Document actual Google OAuth, Supabase JS table operations, RPC calls, Storage uploads/reads and static catalogue contracts. |
| 6 | AGENTS.md | Give every AI strict rules: read docs first, inspect current code, narrow changes, protect student data, no secrets, test and update docs. |
| 7 | Implementation Planning | Order work by dependencies: product/design baseline, existing flows, security, QA, deployment verification and production readiness. |
| 8 | Project Setup | Do not scaffold a new project. Preserve the existing repository and document reproducible local setup/build/test steps. |
| 9 | Feature Development | Implement only one owner-approved feature in the existing site; preserve other navigation, tests and student records; add tests and update docs. |
| 10 | Database & Backend Connection | Maintain Supabase integration, safe schema/migrations, RLS, indexes and RPC behavior; verify every database change. |
| 11 | Authentication & Authorization | Maintain Google sign-in, student profile ownership and server/database-enforced admin access; test denied student/admin paths. |
| 12 | MCP Connection | Document tools connected to the AI development environment only when verified; do not confuse ChatGPT's connected tools with a separately configured MCP in the owner's editor. |
| 13 | External API / Service Integration | Safely maintain Supabase, Google OAuth and Cloudflare integrations; document configuration, failure handling and secrets without exposing them. |
| 14 | Testing & QA | Test sign-in, profile, tests, submit/result, duplicate attempt, leaderboard, PYQ papers, revision, admin access and mobile layouts. Distinguish source checks from real browser tests. |
| 15 | Debugging / Root Cause | Reproduce a reported site issue, trace the actual source/database cause, make the smallest approved fix, test regressions and log evidence. |
| 16 | Security Audit & Hardening | Review Auth, RLS, grants, score trust, RPCs, Storage, HTML/iframe boundaries and secrets; prioritize findings and only apply owner-approved fixes. |
| 17 | Code Review & Refactoring | Compare existing code to PRD/design/architecture; find bugs, duplication, dead code and maintainability risks without unnecessary rewrites. |
| 18 | Deployment & Production Setup | Verify Cloudflare configuration, assets, secrets, domain/HTTPS, deployment provenance and release process; do not deploy without approval. |
| 19 | Production Monitoring & Maintenance | Define useful uptime/error/performance monitoring, safe logs, alerts, backup and restore verification appropriate to this site's scale. |
| 20 | Final Production Audit | Verify real student/admin journeys, data integrity, security, mobile UX, accessibility, deployment and recovery; issue READY / READY WITH WARNINGS / NOT READY only with evidence. |

## 9. Current status — do not misread

- All 20 reusable prompt templates are saved in `docs/VIBECODING-PROMPTS.md`.
- The six core documentation drafts exist: PRD, DESIGN, ARCHITECTURE, DATABASE, API and AGENTS.
- The status snapshot in [VIBECODING-PROMPT-STATUS.md](./VIBECODING-PROMPT-STATUS.md) records **0/20 fully completed with implementation/test evidence** at its last audit. Several are drafts or partial; this does not mean the website has no working features.
- The existing website, five navigation items, weekly leaderboard integration, PYQ catalogue and revision areas are present in source/documentation. End-to-end verification remains incomplete.
- S-01 database privilege hardening was only partially remediated. S-02 (inactive live-test exposure) was explicitly deferred by the owner. S-03 (client-trusted score values) remains a high-priority issue.
- Do not call the site production-ready until required tests and security items have evidence and a final audit has been recorded.
- For exact current findings, read [PROJECT-STATUS.md](./PROJECT-STATUS.md), [BUILD-PLAN.md](./BUILD-PLAN.md) and [SECURITY-AUDIT.md](./SECURITY-AUDIT.md).

## 10. How future updates must be recorded

GitHub is the **single source of truth for project continuity**. Update documentation in the same task as the implementation or verification it describes.

### Required update routine
1. Before work, read this guide, [AI-HANDOFF.md](../AI-HANDOFF.md), [AGENTS.md](../AGENTS.md), [PROJECT-STATUS.md](./PROJECT-STATUS.md), [BUILD-PLAN.md](./BUILD-PLAN.md) and the relevant technical document.
2. Inspect the current GitHub `main` source and relevant connected service state. Do not assume this guide is newer than the code.
3. Before editing a GitHub file, fetch its latest content and blob SHA. Never update with an old SHA.
4. Make only the owner-approved scope. Ask before code, database, security, deployment or destructive changes when approval is not explicit.
5. After a successful change, verify it. Record exact files, commit/migration/deployment identifiers and test evidence where available.
6. Append a dated entry to `docs/PROJECT-STATUS.md`; do not erase historical entries.
7. Update the relevant canonical document (PRD, DESIGN, ARCHITECTURE, DATABASE or API) if its facts/requirements changed.
8. Update `docs/BUILD-PLAN.md` and `docs/VIBECODING-PROMPT-STATUS.md` when task status changes.
9. Update this Master Guide only when product behavior, navigation, responsibilities, design decisions, architecture or the 20-point interpretation changes.
10. Update `AI-HANDOFF.md`, `AGENTS.md` and the documentation index when onboarding instructions or important project structure changes.
11. Re-fetch modified files and verify their saved contents/SHAs. Report what was actually saved.

### Status vocabulary
- **Done + verified:** change is present and the stated verification was actually run.
- **Implemented, not E2E verified:** code exists but a real browser/user journey was not tested.
- **Partially complete:** some parts are done; remaining gaps are listed.
- **Pending:** not done or not verified.
- **Owner decision required:** do not proceed until the owner decides.

### Non-negotiable owner protections
- Never delete student profiles, attempts, question banks, test content or Storage objects unless the owner explicitly requests the exact destructive action and confirms scope.
- Do not recreate removed bitmap tables without explicit approval.
- Never change Supabase RLS, grants, Auth settings, RPCs or Storage policies as a side effect of UI/documentation work.
- Never deploy or rename the Cloudflare Worker without explicit release approval.
- Never commit secrets, private student records or personal access tokens.
- Never claim browser QA, E2E, production deployment, monitoring, backup/restore or security completion without direct evidence.
- If the owner says “next”, clarify the next proposed step before making a risky or broad change.

## 11. Canonical document map

- [Project documentation index](./README.md)
- [Project requirements (PRD)](./PRD.md)
- [Design system](./DESIGN.md)
- [Architecture](./ARCHITECTURE.md)
- [Database reference](./DATABASE.md)
- [API/service contracts](./API.md)
- [20 reusable Vibe Coding prompts](./VIBECODING-PROMPTS.md)
- [20-point completion status](./VIBECODING-PROMPT-STATUS.md)
- [Build plan](./BUILD-PLAN.md)
- [Project status and verification log](./PROJECT-STATUS.md)
- [Security audit](./SECURITY-AUDIT.md)
- [AI handoff](../AI-HANDOFF.md)
- [AI coding rules](../AGENTS.md)
