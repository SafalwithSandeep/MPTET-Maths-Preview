# AI Handoff — MPTET Maths Website (Conversation decisions, 5 Dec 2026)

**Repository:** `SafalwithSandeep/MPTET-Maths-Preview`  
**Working branch:** `preview/four-section-hamburger-menu`  
**Purpose:** This is the handoff for the next AI/developer. Read this before making any code or content changes. The owner wants today's decisions preserved so another AI can continue without guessing.

## 1. Current status — do not mistake plans for completed work

- The owner has an original ZIP containing 150 HTML CBT question/test files.
- A filtered ZIP containing exactly those 150 original HTML files was prepared for the owner: `Varg2_PRE_150_Original_HTML_Files.zip`. The archive preserves the seven original top-level subject folders.
- The owner was instructed to extract it and upload the seven folders into the repository under `VARG2-PRE-HTML-SOURCE/`, on branch `preview/four-section-hamburger-menu`, with commit message `Add original Varg 2 PRE 150 HTML files`.
- **Do not assume the files have already been uploaded.** First inspect the branch and verify all expected paths. If missing, ask the owner to complete the upload; do not fabricate paths or claim integration is done.
- No application/dashboard implementation, no Supabase changes, and no live deployment have been performed as part of this handoff.
- No mobile or laptop QA has yet been completed for this proposed integration.

## 2. Exact source ZIP inventory

The source collection contains 150 HTML/HTM files across these seven groups:

| Group | HTML files |
|---|---:|
| Number System | 12 |
| Algebra | 15 |
| Geometry | 17 |
| Trigonometry | 9 |
| Mensuration 2D | 11 |
| Mensuration 3D | 10 |
| Arithmetic Maths | 76 |
| **Total** | **150** |

Arithmetic Maths has 13 topic folders and 76 files:

| Topic | Types |
|---|---:|
| Boat and Stream | 4 |
| Compound Interest | 6 |
| Time and Work | 6 |
| Train | 6 |
| Problems on Age | 5 |
| Profit and Loss | 7 |
| Simple Interest | 6 |
| Time-Speed-Distance | 6 |
| Percentage | 7 |
| Ratio and Proportion | 7 |
| Average | 6 |
| Mixture and Alligation | 5 |
| Partnership | 5 |
| **Total** | **76** |

The seven original folder names in the ZIP are:
1. `MPTET_Varg2_Geometry_17_Types_Mock_Tests (1)`
2. `MPTET_Varg2_Mensuration_2D_11_Types_Mock_Tests`
3. `MPTET_Varg2_Mensuration_3D_10_Types_Mock_Tests`
4. `Varg2_Algebra_15_Types_CBT_Mock_Tests`
5. `Varg2_Arithmetic_13_Topics_TypeWise_CBT_Mock_Tests`
6. `Varg2_Number_System_12_Classes_TypeWise_CBT_Mock_Tests`
7. `Varg2_Trigonometry_9_Types_CBT_Mock_Tests`

The original HTML pages contain their own question data and CBT/result flow. Question images are embedded as data URIs; no separate image asset folder was found. Preserve the originals.

## 3. Owner-confirmed student navigation

All these resources must be integrated **inside the existing Varg 2 PRE dashboard**. Do not add a separate top-level Mock Tests destination.

Required hierarchy:

```text
Varg 2 PRE Dashboard
└── Advance Math / Arithmetic Math
    └── Advance Maths
        └── Topic
            ├── Type-wise Practice
            ├── NCERT Based Questions
            └── PYQ
                └── available Types
                    ├── Practice
                    └── Test
```

- The same existing website theme, colours, typography, and interaction patterns must be retained so students do not get confused.
- Under each topic, show the three requested content categories: Type-wise Practice, NCERT Based Questions, and PYQ.
- In the NCERT section, Geometry, Algebra, and Trigonometry must specifically have NCERT-based questions as the owner explicitly confirmed. Other topics should follow the same requested category structure only when actual content exists.
- In PYQ, show available types and then the two actions Practice and Test.
- Do not invent questions or present an empty/missing content collection as if it were populated. If a verified source is not present, keep the section clearly unavailable/empty or ask the owner for its source.

## 4. Practice and Test behavior — important verified limitation

- The 150 source HTML pages currently implement their own CBT page and result/review flow.
- Inspection found no `location.search` or `URLSearchParams` handling to switch a source page between Practice and Test modes.
- Therefore, until a separate mode implementation is designed and tested, both dashboard actions may open the same original HTML page. Do not claim that Practice and Test behave differently merely because there are two buttons.
- Do not alter the source HTML's questions, option order, answer mapping, explanations, timer, navigation, scoring, result, or review behavior.

## 5. Existing website structure that must be preserved

The current PRE syllabus data has 12 sections:
1. संख्या पद्धति (`varg2-s01`)
2. बीजगणित (`varg2-s02`)
3. ज्यामिति (`varg2-s03`)
4. क्षेत्रोमिति / त्रिकोणमिति (`varg2-s04`)
5. रचनाएँ (`varg2-s05`)
6. क्षेत्रमिति (`varg2-s06`)
7. द्विघात समीकरण (`varg2-s07`)
8. समांतर श्रेणियाँ (`varg2-s08`)
9. सांख्यिकी (`varg2-s09`)
10. मापन (`varg2-s10`)
11. गणित शिक्षाशास्त्र (`varg2-s11`)
12. Arithmetic Maths (`varg2-s12`)

Existing Arithmetic Maths JSON contains six data topics with IDs `varg2-s12-t01` through `varg2-s12-t06`. Profit & Loss subtype IDs include `pl-01` through `pl-22`.

**Do not silently change these IDs, overwrite the existing six-topic data, or merge the 13 ZIP topic folders into those six JSON topics.** Treat the 13 ZIP topic folders as an additional, separate collection within the owner-approved dashboard area. Preserve existing data and routes.

The existing app flow includes `tl()` → `ls()` → `ty()`, `pr`/`te` routes, `ids(type)`, and `loadAll()` which merges multiple JSON sources and Supabase data. Inspect current source code and reuse the established flow where appropriate; do not create duplicate routing or data systems.

## 6. Strict do-not-change list

Unless the owner separately approves a specific change:

- Do not modify Supabase schema, tables, policies, data, keys, or configuration.
- Do not deploy to the live website or change hosting/deployment settings.
- Do not redesign the site or change its existing theme/colours.
- Do not modify login, admin panel, menu, dashboard core, global CSS/JS, or `index.html` unnecessarily. Make the smallest scoped changes needed for the approved dashboard integration.
- Do not edit Mains 2025 HTML.
- Do not delete, rename, replace, or overwrite existing question files or data.
- Do not convert the original HTML questions to JSON.
- Do not use the old `MOCK-TESTS/` scaffold as the final student-facing navigation destination.
- Do not duplicate Type-wise HTML files into NCERT or PYQ folders.
- Do not claim any feature, upload, test, or deployment is complete unless it has actually been performed and verified.

## 7. Required next steps for the next AI

1. Read this handoff and `docs/VARG2-PRE-ADVANCE-MATHS-ZIP-INTEGRATION-REQUIREMENTS.md`.
2. Inspect the latest HEAD of `preview/four-section-hamburger-menu`; never rely on an old checkout or stale commit.
3. Check whether `VARG2-PRE-HTML-SOURCE/` and all 150 expected HTML files have actually been uploaded. Compare paths against the inventory above. If the files are not present, tell the owner exactly what is missing and wait for the upload.
4. Once present, build a manifest of all 150 files with exact repository path, HTML title, subject group, topic, and type number/name. Do not infer a type name if the HTML does not confirm it.
5. Map the files into the approved Varg 2 PRE dashboard hierarchy without disturbing existing syllabus IDs or data.
6. Verify all 150 destination links. Check Practice and Test button behavior honestly against the source-page capability described in section 4.
7. Test the affected dashboard on mobile and laptop/desktop, checking layout, navigation, and browser console/network errors where available.
8. Record every code change, verification result, and remaining limitation in GitHub documentation/commits.
9. Stop before Supabase or live deployment. Ask the owner separately before any such action.

## 8. Completion checklist

- [ ] All 150 original HTML files verified in the repository.
- [ ] Complete file-to-topic/type manifest committed.
- [ ] Correct placement inside existing Varg 2 PRE dashboard.
- [ ] Three topic categories displayed as requested, with only verified content linked.
- [ ] Geometry, Algebra, and Trigonometry NCERT-based content verified before linking.
- [ ] Practice/Test behavior tested and accurately described.
- [ ] Existing IDs, JSON data, routes, theme, admin/login, and Supabase untouched unless explicitly approved.
- [ ] All 150 links checked.
- [ ] Mobile and laptop/desktop checks recorded.
- [ ] No live deployment performed without separate owner approval.

**Owner's priority:** Preserve the existing website and student experience. Make only the agreed Varg 2 PRE dashboard additions, keep all original question content intact, and leave Supabase/live deployment alone.


---

## Current continuation status — 2026-12-05 (supersedes stale status above)

The earlier handoff text describing the 150 HTML upload and dashboard implementation as not yet completed is historical and is superseded by the current repository state.

- Work is on `preview/four-section-hamburger-menu` only.
- PRE Advance Maths + Arithmetic Maths dashboard integration and the 150-entry catalog are implemented.
- The catalog and manifest each contain 150 unique paths and match exactly. All 150 paths exist in the branch.
- All 150 original HTML files retain identical Git blob SHAs to source-upload commit `0f608058fdf683c4a83c3fa46eaa2e0d8f47391a`; none were modified.
- Latest continuation code commit: `3189148ae407961aacbbde4e3bfe9e64515b01f9`.
- The app's main inline JavaScript passes syntax compilation after fixing the hosted HTML test launcher declaration.
- Forced Weekly Leaderboard popups/gates were removed; leaderboard remains available on Home.
- NCERT/PYQ counts and unavailable cases are documented in `VARG2-PRE-150-HTML-INTEGRATION-PLAN.md`.
- NCERT/PYQ Practice and Test reuse existing app flows and require Google login. Original Type-wise HTML opens unchanged in a new tab; it has no separate Practice/Test mode.
- No Preview Worker currently exists in Cloudflare. Only `mptet-maths-preview` is listed. Do not create or deploy a Worker without separate owner approval.
- Mobile and desktop browser interaction/visual QA remain pending because there is no Preview deployment URL.
- No changes to `main`, live hosting, Supabase, authentication, admin, Mains, or original question files were made during this continuation.
