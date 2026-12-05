# Varg 2 PRE — 150 HTML integration execution plan

**Branch:** `preview/four-section-hamburger-menu`  
**Prepared:** 2026-12-05  
**Status:** Owner approved the two-dashboard hierarchy and resource behavior on 2026-12-05. Implemented on the preview branch; live deployment not performed.

## 1. Verified source state

Latest source-upload commit: `0f608058fdf683c4a83c3fa46eaa2e0d8f47391a`  
Manifest commit: `3e3cf9a9819d65d7a6b00d8cc1b69954beb8ca70`

The seven original subject folders contain exactly 150 HTML files:

| Subject group | Files |
|---|---:|
| Geometry | 17 |
| Mensuration 2D | 11 |
| Mensuration 3D | 10 |
| Algebra | 15 |
| Arithmetic Maths (13 topics) | 76 |
| Number System | 12 |
| Trigonometry | 9 |
| **Total** | **150** |

All 150 paths are listed in [VARG2-PRE-HTML-MANIFEST.md](VARG2-PRE-HTML-MANIFEST.md). The Arithmetic group is now verified at 76/76 files. The repository contains additional unrelated HTML files; those are not counted as part of this 150-file source set.

## 2. Existing app behavior observed

- The existing app is a single-page application in `index.html`.
- The PRE dashboard already uses `tl(m)`, `ls(m)`, `ty(t,m)`, `go(...)`, and the existing topic/type data.
- Existing PRE section IDs and Arithmetic Maths JSON IDs must remain unchanged.
- The app already loads verified PYQ and NCERT data from its existing JSON resources. The integration must reuse only those existing verified records.
- Original uploaded HTML pages are standalone CBT pages. They do not implement a query-string Practice/Test mode switch. Both actions must therefore open the same original HTML unchanged unless the owner separately approves a real mode distinction.

## 3. Proposed minimal implementation

1. Add a separate source manifest data file for the 150 uploaded HTML paths and their subject/topic/type labels. Keep the original HTML bytes untouched.
2. Add one small navigation entry point inside the existing Varg 2 PRE → Advance Maths / Arithmetic Maths area. Do not add a top-level Mock Tests menu.
3. Render the requested path: Topic → Type-wise Practice / NCERT Based Questions / PYQ → available Type → Practice / Test.
4. For Type-wise Practice, open the original uploaded HTML file directly.
5. For NCERT Based Questions and PYQ, show only verified existing app resources for that topic. If no matching data exists, show a clear “अभी उपलब्ध नहीं” state. Never duplicate the 150 Type-wise HTML pages into these folders.
6. Preserve the existing theme, responsive layout, login/admin, existing IDs/data, Supabase, and all other dashboards.
7. Do not change `resume.html`, Mains 2025 HTML, or the existing PYQ dashboard.
8. Verify all 150 source links and the affected navigation on desktop and mobile.

## 4. Important source path note

The owner uploaded the seven folders at repository root, not inside `VARG2-PRE-HTML-SOURCE/`. Their actual paths are recorded exactly in the manifest. The implementation will link to those verified paths; it will not move or rename them.

## 5. Explicit exclusions

- No Supabase schema, table, policy, data, key, or configuration changes.
- No live deployment or hosting configuration changes.
- No destructive changes to existing question files or JSON data.
- No rewriting/conversion of original HTML questions.
- No claim that Practice and Test are different modes until separately implemented and verified.

## 6. Implemented preview behavior

- PRE dashboard now presents two sibling entries: **Advance Maths** and **Arithmetic Maths**.
- Advance Maths contains Geometry (17), Algebra (15), Trigonometry (9), Mensuration 2D (11), Mensuration 3D (10), and Number System (12).
- Arithmetic Maths contains the 13 uploaded topics (76 files total).
- Each topic shows Type-wise Practice, NCERT Based Questions, and PYQ sections.
- Type-wise actions open the original uploaded CBT HTML page unchanged in a new tab. The original HTML pages do not expose distinct Practice/Test modes, so the interface labels this action **Original CBT खोलें**.
- NCERT/PYQ question banks use the app's existing verified data and have separate Practice and Test actions.
- Where a precise matching bank is unavailable, the UI shows **अभी उपलब्ध नहीं** rather than borrowing unrelated questions.
- Geometry's NCERT bank is specifically Coordinate Geometry (56 questions); Algebra's is Polynomials (133); Trigonometry has 78; Number System's is Real Numbers (101).
- Topic-wise PYQ banks available: Number System (110), Algebra (219), Geometry (110), and combined Mensuration (129). No separate Trigonometry PYQ bank or topic-specific Arithmetic NCERT/PYQ banks were identified.
- The existing 12-section PRE syllabus remains available under **पुराने PRE Sections**. Existing IDs and question data were not rewritten.

## 7. Preview verification and exclusions

- `varg2-pre-catalog.json` contains exactly 150 source entries: 74 Advance Maths + 76 Arithmetic Maths.
- All 150 source paths are taken from the verified manifest.
- The `index.html` inline JavaScript passed a syntax compilation check after integration.
- No changes were made to Supabase schema/data/policies, authentication, Mains dashboards, original HTML source files, or hosting configuration.
- No live deployment was performed. Desktop/mobile visual interaction testing remains to be completed against the preview website before any deployment.


## 8. Continuation verification update — 2026-12-05

This section supersedes any earlier status wording above where it conflicts.

**Working branch:** `preview/four-section-hamburger-menu`  
**Latest verified code commit at this update:** `3189148ae407961aacbbde4e3bfe9e64515b01f9`

### Code fixes made during continuation
- Removed forced Weekly Leaderboard popup/gates from Home visits and PRE/PYQ test launch paths. The leaderboard remains accessible from the Home dashboard.
- Made the hosted HTML test launcher an async function so its `await fetch(...)` calls are valid JavaScript.
- Made the hosted HTML gate removal preserve the existing student-profile requirement.
- The inline application JavaScript was recompiled with JavaScript's Function parser after the final fix: all 5 script tags were syntactically valid (4 empty script tags and the main 131,250-character application script).

### Source integrity and catalog verification
- The current catalog contains 150 unique paths: 74 Advance Maths + 76 Arithmetic Maths.
- The manifest contains the same 150 unique paths; catalog and manifest match exactly.
- All 150 catalog paths exist in the current Preview branch.
- Compared with the source-upload commit `0f608058fdf683c4a83c3fa46eaa2e0d8f47391a`, all 150 original HTML files have identical Git blob SHAs: no source file is missing, modified, or extra.

### Verified question-bank availability used by the new PRE dashboard
**NCERT**
- Number System / Real Numbers: 101 questions.
- Algebra / Polynomials: 133 questions.
- Geometry / Coordinate Geometry: 56 questions only; this is not a complete Geometry-syllabus bank.
- Trigonometry: 78 questions.
- Mensuration 2D, Mensuration 3D, and all 13 Arithmetic topics: no dedicated matching bank is wired; show unavailable.

**PYQ**
- Number System: 110 questions.
- Algebra: 219 questions.
- Geometry: 110 questions.
- Mensuration 2D + 3D: one combined 129-question bank; it is not split by dimension.
- Trigonometry and the 13 Arithmetic topics: no dedicated matching bank is wired; show unavailable. The mixed `pt-other` bank is not presented as a topic-specific Arithmetic bank.

### Practice/Test behavior and remaining verification
- Available NCERT/PYQ collections use the existing `startPL` Practice and `startTest` Test flows; both require Google login, consistent with the existing app.
- Type-wise links open the original HTML files directly in a new tab. The source files remain unchanged and do not provide distinct Practice/Test modes.
- Desktop/mobile browser interaction and visual QA are **not yet performed**. The Cloudflare account currently lists only the existing `mptet-maths-preview` Worker; no separate `mptet-maths-dashboard-preview` Worker/Preview URL exists. No Worker was created because hosting changes are outside this task's authorization.
- No Supabase, authentication, admin, Mains, original question-bank, or hosting configuration changes were made in this continuation.


## 9. Owner-requested Type card layout update — 2026-12-05

- Owner asked that Type cards (including Type 1–12 where a topic has them) appear together, not as separate sequential screens.
- Updated the existing PRE topic page in `index.html`: all original CBT HTML entries now render together in a responsive card grid (three columns on wider screens, two columns on narrow/mobile screens). No pagination or separate Type pages are introduced.
- Card display names are fetched from each original HTML file's actual `<title>` element. The subject prefix, trailing question count, and site branding are removed; the original Type/Class number and Hindi/English topic label remain. Filename is only a fallback if a title cannot be loaded.
- Original CBT launch behavior, source HTML bytes, NCERT/PYQ navigation, and existing topic mapping are preserved.
- Static verification: inline JavaScript syntax compilation passed; checks confirmed Type grid, dynamic title fetch, NCERT/PYQ buttons and back navigation are present. Real browser screenshots and mobile tap QA remain pending.
- No MEMO, MAINS, PYQ, Supabase, authentication, question data, Cloudflare, or live deployment changes were made in this checkpoint.
