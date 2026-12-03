# Navigation Implementation Checklist — Read-only Audit

Date: 2026-12-03
Repository: SafalwithSandeep/MPTET-Maths-Preview
Branch: main
Audited file: index.html
Audited blob SHA: 1742ba0c9df935f7da7a0eb789b9ad66d5060e80

## Owner-approved constraints

- Preserve the existing Home welcome/greeting exactly.
- Preserve the existing Home quote system and its current quote content exactly.
- Preserve memo-v3.html byte-for-byte. Do not edit, rename, delete, replace, or merge it.
- Existing dark visual theme and blue/orange identity should guide any future navigation UI.
- Desktop: horizontal top menu.
- Mobile: hamburger menu plus the existing five-item bottom navigation.
- Bottom navigation must remain exactly: Home, Test, PYQ EXAM TEST, Revision, Profile.
- Varg 2 Pre and Varg 2 Mains should each open a dedicated dashboard.
- Topic → Type → Questions remains one combined flow.
- No separate Leaderboard item in primary navigation.
- No live, GitHub source, Cloudflare, or Supabase implementation is authorized by this audit. This document is a plan only.

## Source facts verified in index.html

### Existing shell and navigation
- The page has a top header container: `#top`.
- The page has a main content container: `#m`.
- The page has a fixed navigation container: `#nv`.
- The top header currently renders logo, site title, a Varg 2 PRE / Varg 2 MAINS / MEMO selector, language toggle, and theme toggle.
- The current bottom navigation is rendered from five entries: Home (`home`), Test (`te`), PYQ EXAM TEST (`pyqtests`), Revision (`rv`), Profile (`pf`).
- The route registry includes: `pyqtests`, `lb`, `login`, `home`, `pr`, `te`, `rv`, `pf`, `pl`, `tt`, `rs`, `ta`, `an`, `sp`, `nt`, `ad`, `wl`, `ed`, `fl`, `st`, `pyqall`, `pyqex`.

### Home
- Home is assembled by `home()` and `homeBase()`, with `HOME_EXTRA` appended.
- `homeBase()` renders the greeting/welcome, the quote selected from `QUOTES`, progress/target information and other home widgets.
- `HOME_EXTRA` currently contains Varg 2 PRE and Varg 2 MAINS syllabus content.
- Keep welcome and quote untouched. Future navigation changes should be limited to the shell/menu and approved dashboard destinations.

### Test and topic flow
- `pr` and `te` both use `tl(mode)`.
- `tl()` provides Practice/Test switching, search, and topic/type listing.
- `ls()` renders section/topic groups; `ty()` renders the Type card and its Practice/Test actions.
- `ty()` also exposes Notes when `NT[typeId]` exists.
- The topic/type/question flow already exists and should be reused, not rebuilt or split into separate duplicate routes.
- Existing Varg selector changes `P.varg`; source-level audit has not established separate Pre and Mains dashboard routes.

### PYQ
- `pyqtests` renders `PYQ-EXAM-TEST/exam-index.json` and linked original HTML test papers, plus legacy HTML tests categorized as PYQ.
- `pyqall` renders the in-memory `EX` exam/topic question library with Practice/Test actions.
- `pyqex` renders topic-wise mock groups for a selected exam.
- These are two distinct existing PYQ entry paths and should both remain accessible.
- Exact Advance Maths PYQ route/target still needs a focused source audit before assigning a menu link. Do not invent a destination or duplicate question data.

### Notes/PDF
- `nt()` displays note title/body content from `NT[typeId]`.
- `loadAll()` reads `custom_notes` from Supabase.
- This is currently topic-linked text notes, not a standalone PDF library or a protected PDF reader.
- A standalone Notes/PDF Library and reader are new work and require a separate design/specification.
- Do not promise that screenshots can be technically prevented in a normal browser.

### Revision and Profile
- `rv()` provides Daily Mix, Mistake Bank, Saved Hub, Golden Collection and recent test history.
- `pf()` renders profile information, login/profile completion and account actions.
- Existing profile and revision functionality should be linked rather than duplicated.

### Leaderboard
- A leaderboard route/function exists (`lb` / `loadLeaderboard()`), but the owner does not want a separate primary-navigation item.
- Keep weekly leaderboard visibility on Home and per-test ranking/result behavior in its existing result flow; do not add a primary menu item.

## Proposed menu-to-route mapping

| Proposed menu destination | Existing route/function | Status | Planned treatment |
|---|---|---|---|
| Home | `home` / `homeBase()` | Exists | Keep welcome and quote exactly; menu shell only |
| Test → Practice | `pr` / `tl('pr')` | Exists | Link existing page |
| Test → Mock/Live/Test | `te` / `tl('te')` | Exists | Link existing page |
| Test → Varg 2 Pre Dashboard | No dedicated dashboard route verified | New | Design a separate dashboard; link to existing topic flow |
| Test → Varg 2 Mains Dashboard | No dedicated dashboard route verified | New | Design a separate dashboard; link to existing topic flow |
| PYQ → Exam Test | `pyqtests` | Exists | Keep original HTML paper catalogue |
| PYQ → Topic-wise Library | `pyqall` and `pyqex` | Exists | Keep current exam/topic flow |
| PYQ → Advance Maths | Exact destination not yet verified | Pending audit | Link only after identifying the existing library target |
| Notes/PDF → Topic Notes | `nt` | Exists, topic-linked | Keep existing notes access |
| Notes/PDF → PDF Library/Reader | No standalone route verified | New | Separate specification and preview required |
| Revision | `rv` | Exists | Link existing page |
| Profile | `pf` | Exists | Link existing page |
| Weekly leaderboard | Home widget/popup | Exists in Home flow | No primary-nav item |
| Per-test leaderboard | Result/rank flow | Exists | Keep with result flow |

## Responsive navigation implementation checklist (future approval required)

### Desktop
- Add a horizontal top-level menu in the existing top shell.
- Keep the logo, Varg selector, language toggle and theme toggle available.
- Group Test, PYQ and Notes/PDF destinations in clear dropdown/submenu structures.
- Keep all existing routes and active-page indication.
- Do not alter Home content, welcome, quote, MEMO, question data, or test logic.

### Mobile
- Add a hamburger control in the existing top shell.
- Open a vertical drawer/menu with expandable groups.
- Preserve the existing five-item bottom navigation exactly.
- Ensure drawer does not cover the bottom nav or obscure active test controls.
- Keep touch targets readable and the menu scrollable on small screens.

## Next work item

1. Audit exact section data and selectors for PRE versus MAINS so the two new dashboards link to the correct existing data without duplicating question banks.
2. Locate the exact Advance Maths PYQ library target.
3. Prepare a separate visual preview/spec for the new Pre Dashboard, Mains Dashboard, and Notes/PDF Library.
4. Only after owner review and explicit approval, prepare a minimal implementation plan. No code or deployment changes before approval.

## Verification limits

- This was a source inspection of the GitHub `main` file only.
- No live browser interaction or mobile device testing was performed.
- No Supabase data/schema was queried or changed during this audit.
- No Cloudflare deployment was inspected or changed during this audit.
- The existing MEMO file was not modified.
