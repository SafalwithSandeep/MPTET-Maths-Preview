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
| 2 | Establish reference UI and reusable design rules | IN PROGRESS | PRE, MAINS and PYQ preview styles have been aligned to the app palette; actual MAINS/PYQ route behavior has been inspected. Rendered device QA remains pending. |
| 3 | Fix PRE UI | IN PROGRESS | Updated `previews/varg2-pre-professional-ui-preview.html` to match the existing app palette, typography, header/dashboard tabs and five-item bottom-nav labels. Static checks passed; rendered browser QA and route integration remain pending. |
| 4 | Fix MAINS UI | IN PROGRESS | MAINS preview theme aligned. Actual `mainsDashboard` → `mainsUnit` preserves 20 Units and existing Types; `ty(t,'pr')` renders both existing Practice and Test buttons when `P.varg==3`. Visual/device QA pending. |
| 5 | Fix PYQ UI | IN PROGRESS | Preview aligned and shows the four owner-requested sections plus existing Original PYQ Exam Papers destination. Actual `pyqDashboard` received responsive card-grid layout; existing data filters and handlers retained. QA pending. |
| 6 | Fix MEMO UI | NOT REQUESTED | Owner explicitly said not to work on MEMO because its old UI is already correct. Leave `memo-v3.html`, `memo.json`, MEMO routes and styles untouched. |
| 7 | Mobile and desktop review | IN PROGRESS | Static responsive CSS/source checks completed; touch targets adjusted to 44px. Actual browser screenshots at 320/360/390px and desktop, overflow and real tap testing remain pending. |
| 8 | Final source integration review | IN PROGRESS | One narrow UI-only change has been integrated into `index.html` for PYQ card layout. No question data, test engine, Supabase or backend changes. Continue review after owner feedback. |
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


## 8. Owner direction and MAINS/PYQ UI checkpoint — 2026-12-05

- Owner explicitly narrowed the active work to **MAINS UI and PYQ UI only**. **Do not work on MEMO**; the owner says its existing old UI is already correct. MEMO source/data/routes remain untouched.
- Updated `previews/pre-mains-dashboard-preview.html` to the current app theme, typography, compact cards, borders, spacing and responsive layout. Commit: `6b2c8b5c2947330b4a5712b049a9e92f429733ef`.
- Updated `previews/pyq-dashboard-preview.html` to the same app theme and four requested main sections: Topic-wise Questions, FLT Test (Teaching), FLT Test (Non-Teaching), LIVE TEST. Advance Maths and Arithmetic Maths are shown inside Topic-wise Questions. The existing Original PYQ Exam Papers destination is retained as an additional section. Commits: `b338051deba146eeff0c15febf5b1ff726c3ad67`, `d6c32b27f19c6141dec99a8a76993dc0e9712601`.
- Source inspection confirmed the real MAINS flow already keeps the 20-unit subject structure and existing Type IDs. In MAINS mode (`P.varg==3`), `ty(t,'pr')` displays both existing Practice and Test buttons and calls existing `startP`/`startT`; no test-engine change is needed.
- Updated root `index.html` only for a responsive two-column/one-column PYQ dashboard card layout. Existing Topic-wise, FLT Teaching, FLT No Teaching, LIVE TEST and Original PYQ Exam Papers handlers/data remain in place. Commit: `4264f2bd13a258a43a9d4e592db43bcd1675330a`.
- Static source inspection only. No browser rendering, Android/laptop QA or button-click test has been run. No question JSON, Supabase, authentication, test engine, MEMO files, Cloudflare settings, merge or live deployment was changed.
- Next: render and inspect MAINS/PYQ at 320/360/390px and desktop; verify the Type-level Practice/Test buttons and each PYQ section with test data. Continue to leave MEMO untouched.


## 9. Mobile screen and button source-check checkpoint — 2026-12-05
- Checked the MAINS and PYQ preview CSS and existing app route/handler source for mobile behavior. This was a static source/CSS audit, **not** an actual Chromium screenshot, Android device test or real touch test.
- MAINS preview: responsive header at 700px; one-column subject/unit cards at 480px; two-column stats at narrow width; tab/subject toggle handlers exist. Increased general button minimum height from 42px to 44px for touch comfort. Commit: `fea80b903b5f7a2fe43083573dc8358ba4052dcd`.
- PYQ preview: one-column card/paper/topic lists at 700px; search field has 44px minimum height; action and back controls increased from 40px to 44px. Category cards are wired to `openCat()` and the four requested categories plus Original PYQ papers exist. Commit: `e2522146606fe863ad66b64096d51413fe50eade`.
- Actual app source: PYQ dashboard two-column grid collapses to one column at 520px. Existing PYQ destinations (`pyqall`, `pyqtests`), FLT HTML test cards and Live Test handler remain. Actual MAINS Unit/Type renderer retains separate Practice and Test actions in MAINS mode.
- Source-level checks passed for responsive breakpoints, CSS brace balance, script tag balance, touch target sizes and route/handler presence. Browser rendering at 320/360/390px and desktop, and real button/touch interaction testing, remain **PENDING** because the browser runtime could not load the connector-only GitHub files.
- Important: `previews/pre-mains-dashboard-preview.html` is a static visual reference; its Unit cards are not wired to the live app. The real Practice/Test buttons are in the existing app MAINS route. Do not tell the owner the preview is fully interactive.
- MEMO remains untouched. No deploy, Supabase, auth, question data, test engine, Cloudflare or production Worker changes.


## 10. VARG 2 PRE — original Type cards shown together (2026-12-05)

- Owner clarified that all Type cards within a selected Advance Maths topic (including Type 1–12 where applicable) must be visible together, not split into separate screens.
- Updated `index.html` on `preview/four-section-hamburger-menu`: Type-wise CBT entries render as a responsive card grid (3 columns on wider screens, 2 columns on mobile). All available Type cards for the selected topic are part of the same page; no pagination was added.
- The card name is dynamically extracted from that exact original HTML file's `<title>` element, retaining the source's Hindi/English Type/Class label. The file name is used only as a fallback. Original HTML files are opened unchanged.
- Existing Advance Maths catalog remains 6 groups / 74 HTML files: Algebra 15, Geometry 17, Mensuration 2D 11, Mensuration 3D 10, Trigonometry 9, Number System 12. Arithmetic Maths remains 13 topics / 76 HTML files.
- Existing Type paths and catalog mapping are retained in `varg2-pre-catalog.json` and `docs/VARG2-PRE-HTML-MANIFEST.md`.
- Static checks after the update: application inline JavaScript compiles successfully; Type grid, dynamic title extraction, NCERT/PYQ navigation and back navigation are present. Rendered browser/device QA is still pending.
- No MEMO, MAINS, PYQ, question bank, test engine, Supabase, authentication, Cloudflare or production deployment changes.
- Latest code commit: `ce5eda8288bf5887edab0b31493742f66653abdb`. Continue from this branch; do not deploy without explicit owner approval.


## 2026-12-05 — PRE layout corrected to match owner reference PDFs

- Owner clarified the previous Type grid was not the requested design. Reference checked: `ye look aana chahiye.pdf` pages 7–10 and `test open karne ka sahi tareekha.pdf` pages 1–3.
- Updated root `index.html`: Type-wise entries now appear as one continuous vertical list, with each complete original Type name on the left and its `Original CBT खोलें` action alongside it, matching the supplied PRE Type-list reference. No separate Type pages or pagination.
- Complete Type labels are extracted from each original HTML `<title>`; subject prefix and question-count suffix are removed while the actual Type/Class name is retained. Example source titles verified: Algebra Type 1 `व्युत्क्रम फलन — मूल प्रश्न`; Geometry Type 1 `बिंदु, रेखा, कोणों के प्रकार एवं घड़ी के कोण`; Arithmetic Boat & Stream Type 1 `शांत जल व धारा की चाल ज्ञात करना`.
- NCERT subtopics remain together in a single vertical list, each with separate Practice and Test buttons, matching the supplied NCERT screenshot. Existing subject/topic catalog, original CBT launch, NCERT/PYQ handlers, colors/theme and navigation are retained.
- Static inline JavaScript syntax check passed and CSS braces balance. Real browser/mobile rendering and tap QA are still pending. MEMO UI, MAINS, PYQ data, question data, test engine, Supabase, auth, Cloudflare and production deployment were not changed.
- Latest `index.html` commits: `c159ac7c32cf32dddd12dd425b10748fdce0e1ca` (layout) and `fa0fdc8fcce52fe0f28ee0ff256ec3579c04aa27` (handler escape correction). Continue on this branch; do not deploy without explicit owner approval.
