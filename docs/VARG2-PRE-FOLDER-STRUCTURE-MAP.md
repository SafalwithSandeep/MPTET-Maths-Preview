# VARG 2 PRE — Folder Structure Map & AI Handoff

**Repository:** `SafalwithSandeep/MPTET-Maths-Preview`  
**Working branch:** `preview/four-section-hamburger-menu`  
**Purpose:** This document explains the intended PRE dashboard hierarchy, where the existing question files belong, and what the next AI/developer should verify. It is a planning/implementation guide, not proof that the live site has been deployed.

## 1. Dashboard hierarchy

```mermaid
flowchart TD
    A["VARG 2 PRE Dashboard"] --> B["Advance Maths"]
    A --> C["Arithmetic Maths"]
    A --> D["Old PRE Sections (12 existing sections)"]

    B --> G["Geometry"]
    B --> H["Algebra"]
    B --> T["Trigonometry"]
    B --> M2["Mensuration 2D"]
    B --> M3["Mensuration 3D"]
    B --> N["Number System"]

    C --> A1["Boat and Stream"]
    C --> A2["Compound Interest"]
    C --> A3["Time and Work"]
    C --> A4["Train"]
    C --> A5["Problems on Age"]
    C --> A6["Profit and Loss"]
    C --> A7["Simple Interest"]
    C --> A8["Time-Speed-Distance"]
    C --> A9["Percentage"]
    C --> A10["Ratio and Proportion"]
    C --> A11["Average"]
    C --> A12["Mixture and Alligation"]
    C --> A13["Partnership"]

    G --> G1["Type-wise: Original CBT HTML"]
    G --> G2["NCERT: if verified bank exists"]
    G --> G3["PYQ: if verified bank exists"]
    H --> H1["Type-wise / NCERT / PYQ"]
    T --> T1["Type-wise / NCERT / PYQ"]
```

Every subject/topic follows the same three-way content choice:

1. **Type-wise Practice** — opens the matching original standalone CBT HTML page in a new tab.
2. **NCERT Based Questions** — uses only the existing verified NCERT question bank. If no matching bank exists, show **“अभी उपलब्ध नहीं”**.
3. **PYQ** — uses only the existing verified PYQ bank. If no matching bank exists, show **“अभी उपलब्ध नहीं”**.

For an available NCERT/PYQ bank, provide separate **Practice** and **Test** actions. Do not assume the original CBT HTML pages have Practice/Test modes; they are standalone CBT pages and should open directly.

## 2. Existing original HTML inventory (150 files)

| Dashboard group | Subject / topic folder | Original HTML files |
|---|---|---:|
| Advance Maths | Geometry | 17 |
| Advance Maths | Algebra | 15 |
| Advance Maths | Trigonometry | 9 |
| Advance Maths | Mensuration 2D | 11 |
| Advance Maths | Mensuration 3D | 10 |
| Advance Maths | Number System | 12 |
| **Advance Maths subtotal** | **6 subjects** | **74** |
| Arithmetic Maths | Boat and Stream | 4 |
| Arithmetic Maths | Compound Interest | 6 |
| Arithmetic Maths | Time and Work | 6 |
| Arithmetic Maths | Train | 6 |
| Arithmetic Maths | Problems on Age | 5 |
| Arithmetic Maths | Profit and Loss | 7 |
| Arithmetic Maths | Simple Interest | 6 |
| Arithmetic Maths | Time-Speed-Distance | 6 |
| Arithmetic Maths | Percentage | 7 |
| Arithmetic Maths | Ratio and Proportion | 7 |
| Arithmetic Maths | Average | 6 |
| Arithmetic Maths | Mixture and Alligation | 5 |
| Arithmetic Maths | Partnership | 5 |
| **Arithmetic Maths subtotal** | **13 topics** | **76** |
| **Total** | **7 top-level source folders** | **150** |

The authoritative file-by-file path inventory is in [VARG2-PRE-HTML-MANIFEST.md](VARG2-PRE-HTML-MANIFEST.md). Use that manifest and the actual repository tree to map each individual file. Do not rename, delete, overwrite, or edit these original HTML files.

## 3. Verified question-bank availability

Use the existing JSON data and existing app integration. The following is the verified availability recorded during the previous implementation review; re-check the current JSON files before changing anything.

### NCERT (`ncert.json`)

| Subject | Collection ID | Questions |
|---|---|---:|
| Number System — Real Numbers | `varg2-s01` | 101 |
| Algebra — Polynomials | `varg2-s02` | 133 |
| Geometry — Coordinate Geometry only | `varg2-s03` | 56 |
| Trigonometry | `varg2-s04` | 78 |

**Important:** Geometry's 56-question NCERT bank is Coordinate Geometry, not the complete Geometry syllabus. Do not label it as full Geometry NCERT coverage. No matching NCERT bank was identified for Mensuration 2D, Mensuration 3D, or the 13 topic-specific Arithmetic Maths folders in the previous review.

### PYQ (`pyqtopic.json`)

| Subject | Collection ID | Questions |
|---|---|---:|
| Number System | `pt-s01` | 110 |
| Algebra | `pt-s02` | 219 |
| Geometry | `pt-s03` | 110 |
| Mensuration (combined 2D/3D) | `pt-s06` | 129 |

No separate Trigonometry PYQ bank or topic-specific Arithmetic Maths PYQ banks were identified in the previous review. Mensuration PYQ is combined; do not claim that it is split into 2D and 3D unless the data actually supports that split.

## 4. Expected user journey

```mermaid
flowchart TD
    A["PRE Dashboard"] --> B["Choose Advance Maths or Arithmetic Maths"]
    B --> C["Choose subject / topic"]
    C --> D["Type-wise Practice"]
    C --> E["NCERT Based Questions"]
    C --> F["PYQ"]
    D --> G["Open Original CBT HTML in a new tab"]
    E --> H{"Matching verified bank exists?"}
    F --> I{"Matching verified bank exists?"}
    H -->|Yes| J["Practice or Test"]
    H -->|No| K["Show अभी उपलब्ध नहीं"]
    I -->|Yes| L["Practice or Test"]
    I -->|No| M["Show अभी उपलब्ध नहीं"]
```

## 5. Development rules for the next AI/developer

- Work only on `preview/four-section-hamburger-menu` unless the repository owner explicitly approves otherwise.
- Inspect the current branch, recent commits, `index.html`, `varg2-pre-catalog.json`, `ncert.json`, `pyqtopic.json`, and the HTML manifest before editing.
- Continue the existing implementation; do not recreate the dashboard from scratch.
- Keep existing theme, colors, navigation patterns, IDs, question data, PRE sections, Mains dashboard, and admin functionality intact.
- Keep the old 12 PRE sections accessible.
- Keep the 150 original HTML pages unchanged. Open the selected page directly in a new tab using its repository-relative path; do not invent query-string modes.
- Do not create fake questions, fake question counts, or unsupported subject mappings.
- Do not delete old Type-wise questions; the owner will manage those through the Admin Panel.
- Do not change Supabase schema, tables, data, configuration, authentication, or migrations.
- Do not make unrelated global CSS/JS changes.
- Run syntax checks and verify all links, Practice/Test flows, original HTML links, and responsive layout on mobile and desktop.
- **Do not deploy to the live website, merge to the main branch, or change production hosting without the owner's explicit approval.**
- Report changed files, commits, tests performed, known gaps, and the Preview URL (if an actual preview deployment exists).

## 6. Related project documents

- [Original 150 HTML file manifest](VARG2-PRE-HTML-MANIFEST.md)
- [150 HTML integration plan](VARG2-PRE-150-HTML-INTEGRATION-PLAN.md)
- [AI handoff notes](AI-HANDOFF-2026-12-05.md)
- [Advance Maths ZIP integration requirements](VARG2-PRE-ADVANCE-MATHS-ZIP-INTEGRATION-REQUIREMENTS.md)

---
**Status note:** This file documents the intended folder map and the verified inventory/availability recorded in the previous implementation review. It does not claim that mobile/desktop visual QA or live deployment has been completed.
