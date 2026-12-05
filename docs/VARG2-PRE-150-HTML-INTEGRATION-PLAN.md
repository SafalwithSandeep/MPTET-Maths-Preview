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
