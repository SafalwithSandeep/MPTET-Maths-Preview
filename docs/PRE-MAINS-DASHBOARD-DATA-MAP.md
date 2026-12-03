# Varg 2 PRE / MAINS Dashboard Data Map

Date: 2026-12-03
Repository: SafalwithSandeep/MPTET-Maths-Preview
Branch: main
Audit type: Read-only source/data inspection

## Owner decisions that remain binding

- Preserve the current Home welcome and quote exactly.
- Preserve `memo-v3.html` byte-for-byte; do not edit, rename, delete, replace, or merge it.
- Keep the existing blue/orange dark visual style.
- PRE and MAINS should have separate dashboard landing pages.
- Preserve the existing Topic → Type → Questions flow and reuse existing data/functions.
- Advance Maths topic pages should show a PYQ link to the separate PYQ Library; do not duplicate question bodies or question records.
- No implementation or deployment is authorized by this audit.

## PRE dashboard source map

### Main syllabus structure
- Source: `syllabus.json` → `varg2.sections`.
- 12 main syllabus sections and 120 types at the time of this source read.
- Section IDs and names:
  1. `varg2-s01` — संख्या पद्धति
  2. `varg2-s02` — बीजगणित
  3. `varg2-s03` — ज्यामिति
  4. `varg2-s04` — क्षेत्रोमिति / त्रिकोणमिति
  5. `varg2-s05` — रचनाएँ
  6. `varg2-s06` — क्षेत्रमिति
  7. `varg2-s07` — द्विघात समीकरण
  8. `varg2-s08` — समांतर श्रेणियाँ
  9. `varg2-s09` — सांख्यिकी
  10. `varg2-s10` — मापन
  11. `varg2-s11` — गणित शिक्षाशास्त्र
  12. `varg2-s12` — Arithmetic Maths

### Question loading
- The existing `loadAll()` loads the core `questions.json`, then merges PRE topic/type questions from additional sources including `book.json`, `pyq.json`, `practice.json`, `ncert.json`, `mapped.json`, `mb1.json`, `mb2.json`, `mb34.json`, `mb5a.json`, `mb5b.json`, `mb6.json`, `mb6b.json`, `g180.json`, and `stat.json`.
- It also loads applicable custom sections/types/questions and notes from Supabase.
- Therefore dashboard question totals must be calculated at runtime from the existing `ids(type)` / section data after `loadAll()` finishes. Do not hardcode totals based on a single JSON file.
- Keep the current section/type records as the source of truth; dashboard cards should link into the existing `tl()` → `ls()` → `ty()` flow.

### Arithmetic Maths / Advance Maths topic map
Existing section: `varg2-s12` — Arithmetic Maths. Six main topics:
1. `varg2-s12-t01` — Ratio & Proportion
2. `varg2-s12-t02` — Simple & Compound Interest
3. `varg2-s12-t03` — Percentage
4. `varg2-s12-t04` — Profit & Loss
5. `varg2-s12-t05` — Time & Distance
6. `varg2-s12-t06` — Average, Age & Work (Arithmetic)

Profit & Loss subtypes `pl-01`–`pl-22` remain grouped under the existing Profit & Loss topic. Do not regroup or rename them in this dashboard task.

### Advance Maths PYQ mapping finding — requires owner review before code changes
- Source: `mapped.json`.
- Current mapped question counts by topic ID:
  - Ratio & Proportion (`varg2-s12-t01`): 13
  - Simple & Compound Interest (`varg2-s12-t02`): no mapping entry found
  - Percentage (`varg2-s12-t03`): 2
  - Profit & Loss (`varg2-s12-t04`): 0
  - Time & Distance (`varg2-s12-t05`): 4
  - Average, Age & Work (`varg2-s12-t06`): 26
- These mapped records should be linked from the relevant topic to the separate PYQ Library, not copied into the topic question bank.
- **Potential loader mismatch found:** `loadAll()` loops over `mapped.json.sections` keys but searches only for a PRE section whose `id` exactly equals each key. The five Arithmetic Maths mappings are keyed by type/topic IDs (for example `varg2-s12-t01`), while the section ID is `varg2-s12`. Those keys do not match the section ID in the current lookup. As written, these topic-keyed mapped groups appear not to be attached by that loop. This should be confirmed in a browser after an approved fix; do not silently change it during the dashboard design.
- The separate PYQ library route exists (`pyqall` / `pyqex`), but no exact Advance Maths-specific menu route is named in `index.html`. A link destination and topic filter need to be defined using the existing PYQ records before implementation.
- No PYQ mapping entry was found for Simple & Compound Interest; do not create a link that implies questions exist until verified.
- No Profit & Loss mapped PYQ records are present in `mapped.json`; keep the topic link hidden or show an honest “not available yet” state until data is added with approval.

## MAINS dashboard source map

### Syllabus and question sets
- Main syllabus source: `mains.json`.
- Main syllabus group: `mains`, with 29 types and 913 question records.
- Probability source: `pbq.json`, group `pbq`, with 9 types and 119 question records.
- The existing MAINS route selection in `secs()` includes exactly the `mains` and `pbq` sections when `P.varg == 3`.
- Combined current static source total: 1,032 question records (913 + 119). Calculate live counts from loaded data rather than hardcoding this number.
- The existing type flow is reused through `tl()`, `ls()`, and `ty()`.

### Separate past-paper set
- `v2m.json` contains a separate `MPESB Varg 2 Mains 2025` set with 32 types and 400 questions.
- This is a separate past-paper/practice set, not the 29-type `mains.json` syllabus group.
- Do not merge the 400 records into the 913 syllabus records or duplicate them in the MAINS dashboard. Provide access through the appropriate existing PYQ / exam-test library after confirming the intended route.

## Dashboard structure recommendation (planning only)

### PRE Dashboard
- Header: Varg 2 PRE.
- Summary cards: total available questions and syllabus coverage, calculated after data loading.
- Main content: the 12 existing syllabus sections as cards.
- Each section opens the existing Topic → Type → Questions flow.
- Arithmetic Maths appears as its existing section with six main topics; Profit & Loss subtypes remain nested under it.
- PYQ links appear at topic level only where mapped records and a verified library destination exist.
- Extra Practice and exam papers should be clearly separated from the 12 syllabus sections.

### MAINS Dashboard
- Header: Varg 2 MAINS.
- Summary cards: loaded syllabus question count and coverage, calculated at runtime.
- Main syllabus: the existing `mains` section with 29 types.
- Probability: a separate card for the existing `pbq` section with 9 types.
- The 2025 Mains past-paper set remains separate from syllabus topic cards.

## Route/function reuse

| Destination | Existing route/function | Treatment |
|---|---|---|
| PRE topic list | `pr` / `te` → `tl()` | Reuse |
| PRE section/topic expansion | `ls()` | Reuse |
| Type card | `ty()` | Reuse |
| Practice | `startP()` / `startPL()` | Reuse |
| Test | `startT()` / `startTest()` | Reuse |
| Topic notes | `nt` | Reuse |
| MAINS syllabus | `mains` section under `P.varg == 3` | Reuse |
| MAINS Probability | `pbq` section under `P.varg == 3` | Reuse |
| PYQ Exam Test | `pyqtests` | Reuse |
| Topic-wise PYQ library | `pyqall` / `pyqex` | Reuse after confirming topic-filter link behavior |

## Next steps (still no implementation)

1. Confirm the correct existing PYQ library filter/route for each mapped Arithmetic Maths topic.
2. Record the mapped.json type-ID loader mismatch as a separately approved bug fix, if the owner wants those topic PYQs visible.
3. Prepare the separate PRE and MAINS dashboard preview using these exact source groups and existing topic flow.
4. Keep Notes/PDF Library as a separate future design item.
5. Wait for explicit approval before changing `index.html`, data files, Supabase, or deployment.

## Verification limits

- Source files and the `index.html` loader were inspected on GitHub `main`.
- Supabase custom sections/types/questions were not queried in this audit; their runtime additions may change totals.
- No live browser/device testing was performed.
- No source code, question data, Supabase data, Cloudflare configuration, or deployment was changed.
- `memo-v3.html` was not opened for editing and was not changed.
