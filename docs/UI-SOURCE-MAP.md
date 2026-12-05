# Existing UI Source Map — 2026-12-05

> Read before editing any dashboard. This is a source inspection map, not a browser/device QA report.
> Repository: `SafalwithSandeep/MPTET-Maths-Preview`
> Branch inspected: `preview/four-section-hamburger-menu`

## Source files inspected

| File | Current role | Observed blob SHA |
|---|---|---|
| `index.html` | Existing single-page app, shared CSS, routes, dashboard rendering and test engine | `244291d7216dd3fa7adff676bdfa27c71acdd47b` |
| `memo-v3.html` | Full standalone MEMO visual page embedded by the app | `48578ba392b244bfc277334ff37043f25dca7471` |
| `previews/varg2-pre-professional-ui-preview.html` | PRE design reference | `219583a5d65271437f43c78955db170acae1cb98` |
| `previews/pre-mains-dashboard-preview.html` | PRE/MAINS static dashboard reference | `37bc55c21139f0fdfd1cc1cae0b9fd08568f8847` |
| `previews/pyq-dashboard-preview.html` | PYQ static dashboard reference | `09448c171745c7326b20cb973350f83419db941e` |
| `previews/four-section-hamburger-menu-preview.html` | Separate interactive menu prototype; not wired into app routes | `6760d5756b60e61323a08e50e5ab56ed6e37fe86` |

## Existing application shell — `index.html`

- The app is a single-page HTML/CSS/JS application, not a newly scaffolded multi-page app.
- Header is rendered in `#top`: logo, “MPTET Maths”, Varg selector, Hindi/English toggle and dark/light theme toggle.
- A four-destination dashboard strip is rendered in `#dashnav`: VARG 2 PRE, VARG 2 MAINS, MEMO, PYQ.
- The existing five-item fixed bottom navigation is rendered in `#nv`: Home, Test, PYQ EXAM TEST, Revision, Profile. Keep these working destinations intact.
- Main content is rendered inside `#m` using route functions in `VW`.
- Current app shell includes safe-area padding and a 720px maximum content width.

### Existing design tokens and reusable patterns

Source-level values in `index.html`:
- CSS variables: `--bg #0F1117`, `--cd #161A23`, `--tx #fff`, `--mu #9CA3AF`, `--pr #4F46E5`, `--ok #22C55E`, `--bad #EF4444`, `--wn #F59E0B`, `--bd #262c3a`.
- Light theme overrides exist under `:root[data-theme="light"]`.
- Body font stack: `system-ui, "Noto Sans Devanagari", sans-serif`, 16px / 1.55.
- Main content container: max-width 720px; shared card class `.cd` uses 14px radius and 14px padding.
- Shared buttons/selects/inputs have 44px minimum height and 12px radius.
- Shared button variants: `.p` primary, `.g` success/green; muted text `.mu`; two-column grid `.g2`; flex row `.row`.
- Existing later CSS overrides apply gradients to header/cards/buttons. Do not assume the initial variable declarations alone describe the final computed appearance; inspect the complete cascade before changing styles.
- Mobile-specific rules exist for dashboard tabs and home cards at widths up to 380px. Actual device QA has not been run.

## Existing dashboard routes and behavior

| Dashboard | Existing route/function | What source currently renders | Important boundary |
|---|---|---|---|
| Home | `home`, `homeBase`, `homeDashboardCards` | Four dashboard cards, greeting/quote, progress, weekly leaderboard, test history and existing home content | Preserve greeting, quote, leaderboard and other working Home behavior. |
| Varg 2 PRE | `preDashboard`, `preAdvance`, `preArithmetic`, `preCatalogTopic`, `preResource`, `preLegacy`, `preSection` | Advance Maths (6 subjects), Arithmetic Maths (13 topics), catalog/CBT links, available NCERT/PYQ resources, and legacy 12 sections | Keep existing catalog IDs, data and original CBT files. Do not invent missing question banks. |
| Varg 2 MAINS | `mainsDashboard`, `mainsUnit`, shared `ty` | 20 Units grouped as Mathematics 1–10, Physics 11–15, Chemistry 16–20. Mathematics units list existing Types; `ty` renders separate Practice and Test actions for MAINS when question records exist. | Physics/Chemistry currently show syllabus topics and explicitly say verified question bank is not available. Do not imply tests exist there. Preserve Type IDs and questions. |
| PYQ | `pyqDashboard`, `pyqall`, `pyqtests`, `pyqex` | Topic-wise PYQ, FLT Teaching, FLT No Teaching, LIVE TEST and Original PYQ Exam Papers | FLT categories depend on uploaded HTML test metadata; LIVE TEST depends on active published tests. Empty states are intentional. |
| MEMO | `switchDashboard('memo')`, `memoPop`, `memoHome`, `memo-v3.html` | Existing app opens `memo-v3.html` in an iframe/modal; Home also includes MEMO progress/iframe content. | Preserve the complete existing page and its content. Do not replace with a short list or rebuild it from the static menu prototype. |

## Shared test behavior that dashboard UI must reuse

- Existing routes and handlers include `startPL`, `startTest`, `startP`, `startT`, `startLive`, result and analysis routes.
- Test mode checks Google login, supports timer/question navigation, saves resumable progress locally and submits through the existing result flow.
- PRE NCERT/PYQ resources call the existing Practice/Test engine when verified questions are present.
- MAINS Type cards use the existing Type IDs and shared Practice/Test handlers.
- Do not create a second test engine or duplicate question data for a visual change.

## Current preview-vs-app distinction

- The four-section hamburger HTML is a standalone prototype; it is **not** the same as the app's current four-button `#dashnav` strip and is not connected to app routes.
- PRE/MAINS and PYQ preview files are design references. Their presence does not prove every card is wired to real app data.
- The existing app already has PRE, MAINS, PYQ and MEMO route code on this inspected branch. The work ahead is to review/correct those existing screens and their visual consistency, not to recreate them.
- The `memo-v3.html` file contains comments marking it as a preview/copy-reference page. Its current use from the app is via iframe; do not copy its CSS wholesale into the main stylesheet without a scoped review.

## Audit result and next action

**Source audit: DONE.** This map is based on GitHub file inspection only. No app source was edited during this audit. No rendered browser, Android phone or laptop QA is claimed.

**Next: establish the exact reference UI comparison** by comparing the current app screens with the existing PRE/MAINS/PYQ/MEMO reference HTML files and identifying only specific mismatches. Then fix one screen at a time, save/update its named preview HTML, inspect the diff, run static checks and commit to the same preview branch.


## PRE preview alignment update — 2026-12-05
- Updated `previews/varg2-pre-professional-ui-preview.html` (commit `1920c51185e112d83f5e0c22a90f847a2b045391`) to use the app's existing palette, typography, compact cards/buttons, dashboard-tab treatment and exact five bottom-nav labels.
- Static source checks passed for balanced CSS braces and matching section/script tags. No rendered browser/device test was performed.
- This is still a standalone preview; its Practice/Test placeholders and section navigation are not connected to the live app's route handlers. Do not claim otherwise.


## MAINS/PYQ UI review — 2026-12-05
- Actual MAINS route: `mainsDashboard()` groups the 20 units into Mathematics 1–10, Physics 11–15 and Chemistry 16–20. `mainsUnit()` uses the existing Mathematics Type IDs. `switchDashboard('mains')` sets `P.varg=3`; under this mode `ty(t,'pr')` renders both Practice and Test buttons through existing `startP` and `startT` handlers. Physics/Chemistry question banks remain unverified; do not imply their tests are available.
- Actual PYQ route: `pyqDashboard()` sources Teaching and Non-Teaching FLTs from existing `HTMLT` categories and Live Test from `LV`. Original PYQ Exam Papers remains a separate existing destination.
- UI-only integration: `index.html` now wraps the five existing PYQ destinations in `.pyq-dashboard-grid` (2 columns, collapsing to 1 column at 520px). All data filters, test cards, routes and click handlers were preserved. Commit `4264f2bd13a258a43a9d4e592db43bcd1675330a`.
- Preview files updated: MAINS `6b2c8b5c2947330b4a5712b049a9e92f429733ef`; PYQ `b338051deba146eeff0c15febf5b1ff726c3ad67` and `d6c32b27f19c6141dec99a8a76993dc0e9712601`.
- Owner explicitly excluded MEMO from current work; no MEMO source/data/style touched. No browser/device QA or live deployment is claimed.


### Current app source after PYQ UI-only layout update — 2026-12-05
- Latest `index.html` blob SHA after the responsive PYQ dashboard card-grid change: `42947dcffd28e7572f58b18a3b0925dac2dd76cf`.
- The only app-source UI addition in this checkpoint is `.pyq-dashboard-grid` styling and a wrapper around the existing PYQ dashboard cards. It collapses from two columns to one at 520px. The existing category filters, HTML test cards, Live Test handlers, Original PYQ Exam Papers link and route functions are retained.
- The earlier source audit blob SHA `244291d7216dd3fa7adff676bdfa27c71acdd47b` remains the pre-edit baseline, not the latest file revision.


### Responsive UI source-check update — 2026-12-05
- MAINS preview responsive CSS: header adapts at 700px; subject/unit grid stacks at 480px; buttons use 44px minimum height. Commit `fea80b903b5f7a2fe43083573dc8358ba4052dcd`.
- PYQ preview responsive CSS: category, paper and topic lists stack at 700px; search, action and back controls use 44px minimum height. Commit `e2522146606fe863ad66b64096d51413fe50eade`.
- Static code checks confirmed actual app MAINS Type Practice/Test handlers and PYQ route handlers remain present. Browser-rendered screenshots and actual touch testing remain pending. MAINS standalone preview cards are not wired to the app routes.
