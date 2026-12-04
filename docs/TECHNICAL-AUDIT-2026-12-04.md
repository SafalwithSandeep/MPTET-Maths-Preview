# Technical Audit — Website Improvement Baseline

Date: 2026-12-04
Repository: `SafalwithSandeep/MPTET-Maths-Preview`
Audited ref: `main`
Audited source: `index.html` (554 lines at audit time; blob `1742ba0c9df935f7da7a0eb789b9ad66d5060e80`)
Audit type: read-only source/documentation inspection. No application, data, database, Cloudflare or live-site changes were made.

## Executive result

The six-workstream plan is documented, but the current `main` application source does **not** yet implement the new mobile hamburger/drawer or separate PRE/MAINS dashboard pages. The PRE/MAINS static HTML mockup exists only under `previews/` and is not wired to application routes. Existing shared Topic → Type → Questions and PYQ flows are present in the single-page app and should be reused rather than rebuilt.

## Verified source findings

| Area | Evidence in current source | Audit conclusion |
|---|---|---|
| App shell | `index.html` contains a top header rendered by `render()` and a fixed bottom `nav#nv`. | Existing app is a compact single-page HTML/CSS/JS app, not a multi-page dashboard architecture. |
| Top header | Header renders logo/title, PRE/MAINS/MEMO selector, language toggle and theme toggle. | No hamburger control or desktop horizontal navigation menu was found in the inspected source. |
| Bottom navigation | Five route entries are rendered: `home`, `te`, `pyqtests`, `rv`, `pf`; labels currently render in Hindi except the PYQ label. | Existing five destinations are present. Preserve their route behavior and the agreed five-item order. |
| Drawer/menu | Search of the full source for hamburger/drawer/menu-toggle patterns returned no matches. | Mobile drawer is not implemented in `main`. |
| PRE/MAINS dashboard | Home currently includes static syllabus summary content; `MAINS_CARD()` renders a summary card that leads to the existing `te` route with a mains filter. | Separate PRE and MAINS entry dashboard routes/pages are not implemented. A syllabus list or summary card is not equivalent to a working dashboard. |
| Shared flow | Functions `tl(m)`, `ls(m)`, and `ty(t,m)` exist (around lines 139, 206, 208). | Existing topic/type/question rendering and Practice/Test actions should be reused by future dashboard entry points. |
| PYQ | `pyqtests()` renders indexed original HTML papers and a separate link to the older Topic-wise PYQ view (`pyqall`). | The two destinations exist separately. PR #2 proposes opening indexed HTML tests in a new tab; it is still a draft and unmerged. |
| Notes | Topic notes are rendered through the existing `nt` route and `NT[t.id]` lookup in `ty()`. | This does not establish a standalone Notes/PDF library or PDF reader. |
| Mobile layout | Bottom nav is fixed; body reserves bottom safe-area space. Main app container is capped at 720px. | Source-level responsive behavior exists, but no real-device/browser QA was performed in this audit. |

## Static preview findings

File: `previews/pre-mains-dashboard-preview.html`

- Contains a PRE/MAINS tab switch, 12 PRE cards, and MAINS Mathematics (Units 1–10), Physics (11–15), Chemistry (16–20).
- Probability is shown inside Maths Unit 8; the separate 2025 original-paper destination is described separately.
- This is a static mockup: cards are not connected to live app routes, counts are illustrative, and it does not prove the app dashboard has been implemented.
- Owner visual review is still required before source implementation.

## Pull request and deployment evidence

- PR #2, “Open indexed PYQ tests in a new browser tab”, is **open, draft, and unmerged**; head branch `fix/pyq-open-new-tab`, head commit `1c79d613811649830373fb766fb9d2702cd21ac2`. It changes the indexed HTML-test launcher and `wrangler.jsonc`; mobile Chrome testing is explicitly requested in the PR.
- The PR conversation records a successful Cloudflare preview deployment for commit `1c79d61` on 2026-11-30. This is evidence for that PR commit only, not proof that current `main` or the current live Worker matches it.
- Current `wrangler.jsonc` declares Worker name `memo`; project docs record a previously observed deployed Worker named `mptet-maths-preview`. Treat this as an unresolved release/configuration discrepancy. Do not deploy or rename.
- No current CI/workflow run, current deployment provenance, live browser test, or Android device test was verified in this audit.

## Recommended next execution order

1. Ask owner to review the static PRE/MAINS preview; record approval or requested corrections.
2. Create/use a dedicated preview branch for the first application-source change. Implement only the approved PRE/MAINS dashboard entry points while reusing existing `tl()/ls()/ty()`, IDs and question data.
3. Separately implement the mobile hamburger/drawer from `docs/MOBILE-MENU-FINAL-DESIGN.md`; retain the five bottom-nav destinations and preserve Home greeting/quote and `memo-v3.html`.
4. After each scoped change, inspect the exact diff, run available static checks, deploy only to an approved preview environment, and record real browser/device evidence. Never describe source inspection as browser QA.
5. Resolve PR #2 and the Wrangler Worker-name discrepancy through the owner/release process before any merge/deployment decision.

## Hard constraints carried forward

- No live deployment or Worker rename without explicit owner approval.
- Do not edit `memo-v3.html`; preserve Home greeting/quote verbatim.
- Do not duplicate question banks or question bodies.
- Do not independently create, rename, merge, split or assign question Types; owner controls Type decisions.
- Do not infer a PRE CBT question order ↔ catalogue ID mapping.
- Do not claim PDF/browser screenshot prevention.
- Keep PRE/MAINS dashboard work separate from unrelated question taxonomy work.
