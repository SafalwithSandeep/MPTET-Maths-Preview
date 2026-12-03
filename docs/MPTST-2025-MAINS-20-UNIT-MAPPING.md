# MPTST 2025 — Varg 2 Mains 29-Type to 20-Unit Syllabus Mapping

**Status:** Pending source PDF re-attachment / retrieval. Documentation only; no application or data changes approved.

## Owner's instruction (2026-12-03)
- The Varg 2 Mains dashboard / syllabus mapping work is to be titled **MPTST 2025**.
- Map the existing **29 types** in `mains.json` against the official **20 units** in the MPTST 2025 Varg 2 Mains syllabus PDF previously supplied by the owner.
- Preserve all existing type IDs and question records. Do not merge, rename, delete, or duplicate types/questions as part of this mapping unless separately approved.
- The unit numbers and exact unit titles must come from the PDF, not from assumptions or generic subject grouping.
- First create a source-based mapping table: PDF Unit No. + exact PDF Unit Title + matching existing `mains.json` type IDs/names + match rationale + any ambiguous/unmatched status.
- Do not force a type into a unit if the PDF does not clearly support it. Mark uncertain mappings for owner review.
- This is a syllabus-alignment task, not a request to change the live dashboard or deploy.

## Existing source inventory
Source audit on GitHub `main` found:
- `mains.json`: 29 existing syllabus types, IDs `mn-C1` through `mn-C29`, with 913 question records.
- `pbq.json`: separate Probability practice section, 9 types / 119 question records. Keep separate unless the official PDF explicitly requires it to be represented within a unit; do not duplicate records.
- `v2m.json`: separate 2025 Mains question set, 32 types / 400 records. Keep it distinct from the 29-type syllabus list and route it as a PYQ/paper set, not as additional syllabus types.
- Existing 29 type names and IDs:

| ID | Existing type name |
|---|---|
| mn-C1 | Number Systems |
| mn-C2 | Polynomials |
| mn-C3 | Linear Equations in Two Variables |
| mn-C4 | Quadratic Equations |
| mn-C5 | Lines and Angles |
| mn-C6 | Triangles |
| mn-C7 | Quadrilaterals |
| mn-C8 | Areas of Parallelograms and Triangles |
| mn-C9 | Circles |
| mn-C10 | Heron's Formula |
| mn-C11 | Areas Related to Circles |
| mn-C12 | Surface Areas and Volumes |
| mn-C13 | Introduction to Trigonometry |
| mn-C14 | Inverse Trigonometric Functions |
| mn-C15 | Complex Numbers and Quadratic Equations |
| mn-C16 | Sequences and Series |
| mn-C17 | Coordinate Geometry (2D) |
| mn-C18 | Coordinate Geometry (3D) |
| mn-C19 | Vector Algebra |
| mn-C20 | Statistics |
| mn-C21 | Measures of Dispersion |
| mn-C22 | Probability |
| mn-C23 | Limits and Derivatives |
| mn-C24 | Continuity and Differentiability |
| mn-C25 | Application of Derivatives |
| mn-C26 | Integrals |
| mn-C27 | Application of Integrals |
| mn-C28 | Differential Equations |
| mn-C29 | Vector Analysis and Geometry |

## Required next workflow
1. Retrieve/read the owner's MPTST 2025 PDF and transcribe the official 20 unit numbers and titles exactly.
2. Compare every one of the 29 existing types against those 20 official units.
3. Prepare a complete mapping matrix. One unit may map to multiple existing types; one existing type may require owner review if its scope crosses units.
4. Add source/page reference from the PDF for each mapping.
5. Mark types that are outside the official syllabus or not confidently mappable; do not silently omit them.
6. Present the mapping table to the owner for approval.
7. Only after separate approval, plan any dashboard grouping or code/data change.

## PDF retrieval note
A search of the currently accessible Library did not surface a PDF clearly named **MPTST 2025** or matching the Varg 2 Mains 20-unit syllabus. This does not prove it was never uploaded; the earlier file may be in another conversation or not indexed under that name. At the next session, ask the owner to attach the PDF again if it is still not accessible. Do not invent the 20 unit titles.

## Dashboard preview pause (2026-12-03)
- The existing PRE/MAINS HTML preview was previously created and shared, but its MAINS Unit-wise example groupings need correction against the actual 29 source types and the official 20-unit PDF.
- A requested correction to the local preview file was not completed because Data Analysis was unavailable due to its current usage limit. The interface indicated it may become available in approximately 23 hours 50 minutes; this is only an estimate, not a guarantee.
- Do not claim the preview was edited. Resume by correcting the preview after Data Analysis is available, using the approved official PDF mapping. Do not modify the live website.


## Additional structure recovered from earlier discussion (2026-12-03)
An earlier conversation summary preserves the overall subject split of the uploaded MPTST 2025 Mains syllabus PDF:
- Mathematics: Units 1–10
- Physics: Units 11–15
- Chemistry: Units 16–20

This establishes the scope: the 29 types in `mains.json` are Mathematics types and should be mapped against **Maths Units 1–10 only**. Units 11–20 belong to Physics/Chemistry and must not be used to force-fit Mathematics types. Exact unit titles, subtopics, and PDF page references were not retained, and the actual PDF was not found in the currently accessible Library search. Detailed mapping remains blocked until the PDF is attached again. Do not guess Maths unit titles.


## Provisional Maths mapping recovered from a public syllabus copy (2026-12-03)

A publicly indexed PDF copy titled **“Madhyamik Shikshak – Teacher Selection Test”** was found. Its footer identifies the rulebook as **Madhyamik/Prathmik (Vishay, Khel, Gayan Vadan, Nritya) Shikshak Chayan Pariksha - 2024**, while the PDF file was hosted/uploaded in January 2025. It contains Mathematics Units 1–10 followed by Physics Unit 11 onward. This matches the remembered 20-unit subject split, but the document's printed 2024 designation means its identity as the exact MPTST 2025 PDF still needs confirmation against the user's original copy. Do not silently relabel the source as 2025.

Source: https://mpcareer.in/wp-content/uploads/2025/01/MS_PS_TST_Syllabus.pdf (Mathematics syllabus around PDF pages 60–61; extracted lines 930–1012 in the opened copy). A second indexed copy is https://naukritips.com/wp-content/uploads/2025/01/MPESB-Primary-and-Secondary-Teacher-Recruitment-2025.pdf (around page 61). The second copy also presents the same Maths Units 1–7 and indicates the subsequent higher units.

### Unit headings recovered

| Maths Unit | Official heading / main scope in the recovered copy |
|---|---|
| 1 | Number Systems / Real Numbers |
| 2 | Polynomials; Linear Equations in Two Variables; Quadratic Equations |
| 3 | Lines and Angles; Triangles; Quadrilaterals; Areas of Parallelograms and Triangles; Circle |
| 4 | Heron's Formula; Areas Related to Circles; Surface Areas and Volumes |
| 5 | Trigonometry; Inverse Trigonometric Functions |
| 6 | Complex Numbers and Quadratic Equations; Sequences and Series |
| 7 | Coordinate Geometry (Two Dimensional); Coordinate Geometry (Three Dimensional); Vector Algebra |
| 8 | Statistics; Probability |
| 9 | Limits and Derivatives; Continuity and Differentiability; Application of Derivatives; Integrals; Application of Integrals; Differential Equations |
| 10 | Vector Analysis and Geometry |

### Candidate mapping of all 29 existing Maths types

This is a source-based candidate mapping, not a code/data change. IDs and question records remain untouched.

| Maths Unit | Existing `mains.json` type IDs and names |
|---|---|
| 1 | `mn-C1` Number Systems |
| 2 | `mn-C2` Polynomials; `mn-C3` Linear Equations in Two Variables; `mn-C4` Quadratic Equations |
| 3 | `mn-C5` Lines and Angles; `mn-C6` Triangles; `mn-C7` Quadrilaterals; `mn-C8` Areas of Parallelograms and Triangles; `mn-C9` Circles |
| 4 | `mn-C10` Heron's Formula; `mn-C11` Areas Related to Circles; `mn-C12` Surface Areas and Volumes |
| 5 | `mn-C13` Introduction to Trigonometry; `mn-C14` Inverse Trigonometric Functions |
| 6 | `mn-C15` Complex Numbers and Quadratic Equations; `mn-C16` Sequences and Series |
| 7 | `mn-C17` Coordinate Geometry (2D); `mn-C18` Coordinate Geometry (3D); `mn-C19` Vector Algebra |
| 8 | `mn-C20` Statistics; `mn-C21` Measures of Dispersion; `mn-C22` Probability |
| 9 | `mn-C23` Limits and Derivatives; `mn-C24` Continuity and Differentiability; `mn-C25` Application of Derivatives; `mn-C26` Integrals; `mn-C27` Application of Integrals; `mn-C28` Differential Equations |
| 10 | `mn-C29` Vector Analysis and Geometry |

### Mapping notes / review flags

- All 29 current type IDs have a candidate home across Maths Units 1–10; no type has been discarded.
- `mn-C4` (Quadratic Equations) maps to Unit 2's school-level Quadratic Equations section. `mn-C15` maps to Unit 6 because its distinctive advanced scope is Complex Numbers, even though the official Unit 6 heading also includes Quadratic Equations. Keep the two existing types separate.
- `mn-C19` Vector Algebra maps to Unit 7; `mn-C29` Vector Analysis and Geometry maps to Unit 10. Do not merge them.
- `mn-C20` Statistics and `mn-C21` Measures of Dispersion both map to Unit 8.
- The separate `pbq.json` practice group remains separate pending owner decision; Unit 8 includes Probability in the syllabus, but do not duplicate its 119 questions into `mains.json`.
- `v2m.json` remains a separate 2025 Mains PYQ/paper set, not an additional syllabus type group.
- Before implementing dashboard labels/grouping, confirm that this recovered 2024-designated rulebook is the same syllabus PDF the owner referred to as MPTST 2025. No application code, JSON, Supabase, or live site was changed.

