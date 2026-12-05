# Project Continuity & UI Work Tracker

> **Purpose:** Permanent handoff for the owner and any future AI/developer. Read this file first when resuming UI work after a chat or memory reset.
>
> Repository: `SafalwithSandeep/MPTET-Maths-Preview`
> Working branch: `preview/four-section-hamburger-menu`
> Live site: https://mptet-maths-preview.varg2math.workers.dev/
> Last updated: 2026-12-05

## 1. Single active objective

**Only improve/fix the UI of the existing Safal with Sandeep website.** Keep the same established website identity and working behavior. Do not create a replacement website or introduce an unrelated design.

Owner's UI requirements:
- Preserve the familiar existing layout, wording, typography/font hierarchy, theme, colors, cards, navigation and button behavior.
- Use the existing website as the visual source of truth; previews are references, not proof of implementation.
- Keep the same consistent UI across Varg 2 PRE, Varg 2 MAINS, MEMO and PYQ.
- Save each approved UI type/screen as a clearly named `.html` file, using the screen/type name. Keep a clear index/map so another AI can locate each file.
- Keep every meaningful change in this branch with a descriptive Git commit. Update this tracker and the handoff/status notes in the same workstream.
- Do not deploy or merge to `main` without the owner's explicit approval.

## 2. Strict do-not-change boundaries

Unless the owner separately gives explicit approval:
- Do not change Supabase schema, tables, policies, RPCs, student records, attempts or Storage.
- Do not change authentication, login, admin authorization, backend/API contracts or test-scoring logic.
- Do not alter question banks, question IDs, Type taxonomy or existing educational content.
- Do not delete/replace existing MEMO content or features. The full existing MEMO experience is in `memo-v3.html` and its data/route logic also exists in `memo.json` and `index.html`.
- Do not remove or replace existing working navigation or test interactions.
- Do not deploy, change Cloudflare settings, or modify the production Worker as part of UI preview work.
- Never overwrite a file without fetching its latest branch content and blob SHA first.

## 3. Repository facts already observed

- Existing application source: root `index.html` (large single-page application; inspect current branch version before editing).
- Existing full MEMO page: `memo-v3.html`; supporting data: `memo.json`.
- Existing UI/navigation prototypes:
  - `previews/four-section-hamburger-menu-preview.html`
  - `previews/pre-mains-dashboard-preview.html`
  - `previews/pyq-dashboard-preview.html`
  - `previews/varg2-pre-professional-ui-preview.html`
- These files are previews/prototypes. Their existence does **not** mean their screens are connected to the live app.
- Existing source has five bottom-navigation destinations documented in `AGENTS.md` and `docs/MASTER-PROJECT-GUIDE.md`: Home, Test, PYQ EXAM TEST, Revision, Profile. Do not casually replace these with a four-tab navigation. The proposed four-section hamburger is an additional navigation concept that still needs careful integration planning.
- Owner-approved MAINS flow: Subject → Unit → Topic → existing owner-defined Type → two separate actions, Practice and Test. Do not invent Type names or create disconnected question banks.
- Owner-approved MEMO requirement: opening MEMO must preserve the complete existing MEMO dropdown/content and features, not a simplified substitute.
- PYQ dashboard categories requested by owner include Topic-wise Questions, FLT Test Teaching, FLT Test No Teaching and LIVE TEST. Check current catalogue/data before claiming each item is wired.

## 4. Work sequence and current progress

Status labels: **DONE** = evidence exists; **IN PROGRESS** = current active task; **PENDING** = not yet completed; **BLOCKED** = needs owner input or unavailable access.

| Step | Work | Status | Evidence / next action |
|---|---|---|---|
| 0 | Preserve scope and write permanent handoff | DONE | This tracker created on 2026-12-05. |
| 1 | Audit existing app UI and source of truth | DONE | Source inspection map saved in [UI-SOURCE-MAP.md](./UI-SOURCE-MAP.md). `index.html`, `memo-v3.html`, routes, dashboard handlers and existing design tokens inspected. Browser/device QA is still pending. |
| 2 | Establish reference UI and reusable design rules | IN PROGRESS | Existing app tokens/components documented. Next compare each current screen with the owner-approved PRE/MAINS/PYQ/MEMO HTML references and record concrete UI mismatches before edits. |
| 3 | Fix PRE UI | IN PROGRESS | Updated `previews/varg2-pre-professional-ui-preview.html` to match the existing app palette, typography, header/dashboard tabs and five-item bottom-nav labels. Static checks passed; rendered browser QA and route integration remain pending. |
| 4 | Fix MAINS UI | PENDING | Preserve 20-unit/subject structure and existing Types; Practice and Test after each Type. |
| 5 | Fix PYQ UI | PENDING | Topic-wise, FLT Teaching, FLT No Teaching, LIVE TEST; verify real data/routes. |
| 6 | Fix MEMO UI | PENDING | Keep full `memo-v3.html` content and all existing interactions/features. |
| 7 | Mobile and desktop review | PENDING | Inspect narrow Android widths (320/360/390px) and desktop; test Hindi wrapping, overflow, touch targets and button behavior. |
| 8 | Final source integration review | PENDING | Only after owner-approved previews; narrow UI-only changes, no backend/data changes. |
| 9 | Final verification and release decision | PENDING | Record exact tests and evidence. Deployment remains separate and requires explicit owner approval. |

## 5. Required file naming and organization

- Keep the existing app entry point `index.html` intact unless a scoped, owner-approved UI integration requires changing it.
- Save separate screen/type previews under `previews/` with descriptive names, for example:
  - `previews/varg2-pre-dashboard-preview.html`
  - `previews/varg2-mains-dashboard-preview.html`
  - `previews/pyq-dashboard-preview.html`
  - `previews/memo-dashboard-preview.html`
- Reuse/update an existing preview when it is already the correct screen; avoid duplicate files with confusing names.
- Maintain a file map in this tracker. A preview file is not a live route until explicitly integrated and verified.

## 6. Commit and continuity rules

For every meaningful work step:
1. Read `AGENTS.md`, this tracker, `AI-HANDOFF.md`, `docs/PROJECT-STATUS.md`, `docs/BUILD-PLAN.md`, and relevant design/source files.
2. Confirm current branch is `preview/four-section-hamburger-menu`.
3. Fetch the latest version and blob SHA of every file to be edited.
4. Make one small, UI-only change at a time.
5. Inspect the diff/source and run available checks; state clearly what was and was not tested.
6. Commit to this preview branch with a descriptive message.
7. Update this tracker, `AI-HANDOFF.md`, `docs/PROJECT-STATUS.md`, and `docs/BUILD-PLAN.md` so the next AI can resume without relying on chat memory.

Never claim a change is committed, tested, responsive, connected or live unless there is evidence.

## 7. Current session checkpoint — 2026-12-05

- Owner reconfirmed the scope: **UI correction only**, save each UI type as a named HTML file, keep work committed in GitHub.
- The repository and working branch were inspected. Existing previews and app files are present.
- Source audit completed and saved in [UI-SOURCE-MAP.md](./UI-SOURCE-MAP.md); `index.html` and `memo-v3.html` blob SHAs and route/component map are recorded there.
- Confirmed current app already has four dashboard routes/components; the separate hamburger preview is not wired to app routes. Do not recreate existing dashboards.
- No UI source file has been modified in this checkpoint. No Supabase, backend, question data, Cloudflare or live deployment changes were made.
- Next immediate action: compare the current app screens with owner-approved reference HTML previews, record specific mismatches, then fix one screen at a time.


## 2026-12-05 — Source audit completed

- Step 1 marked DONE. Detailed source map: [UI-SOURCE-MAP.md](./UI-SOURCE-MAP.md).
- Step 2 is now IN PROGRESS: compare current screens with approved preview references and identify exact UI mismatches. No speculative redesign.
- Existing app shell has a four-button dashboard strip plus the preserved five-item bottom navigation. The separate hamburger prototype is not integrated.
- Existing PRE, MAINS and PYQ routes are present in `index.html`; MEMO uses the full `memo-v3.html` page in an iframe/modal. Existing Practice/Test engine and question IDs must be reused.
- Source-only audit; no browser/device testing or app source change in this checkpoint.


## 2026-12-05 — PRE preview visual alignment checkpoint

- Updated `previews/varg2-pre-professional-ui-preview.html` in commit `1920c51185e112d83f5e0c22a90f847a2b045391`.
- Aligned the preview with the existing app's dark charcoal/purple/orange/green design tokens, system/Noto Devanagari typography, compact card/button treatment, four dashboard tabs and five bottom-navigation labels.
- Preserved the existing PRE preview content and its local section navigation. Added links between existing dashboard preview files; the preview remains a static reference and is not wired to the app's live route handlers.
- Static source checks: CSS braces balanced; four section open/close tags matched; one script open/close matched; required app theme/nav markers present.
- No browser screenshot/device interaction test was run. No root `index.html`, question data, Supabase, Cloudflare or live deployment was changed.
- PRE UI remains IN PROGRESS pending rendered visual review and verified interaction/route parity.
