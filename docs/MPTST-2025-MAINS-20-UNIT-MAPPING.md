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
