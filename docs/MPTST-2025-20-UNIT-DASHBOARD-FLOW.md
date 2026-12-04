# MPTST 2025 — 20-Unit Syllabus and 29 Maths-Type Mapping

**Dashboard rule:** MPTST 2025 MAINS is organized by the full syllabus hierarchy: **Subject → Unit (1–20) → Topic → Type → Questions**. All three subjects and all 20 units must be visible. The 29 existing Mains types are Maths-only and belong under Maths Units 1–10.

**Status:** Owner-directed unit-wise grouping of all 29 existing Maths entries is now implemented in the dashboard and source labels. Detailed question-level NCERT subtopic classification is NOT complete or approved. The 29-Type grouping below is a first-pass proposal based on Type titles and broad syllabus headings, pending the user's earlier topic-placement rules and NCERT/topic-level verification. Do not implement this as final classification. No app source, question data, Supabase, Cloudflare, or live deployment changed.

## Owner-confirmed structure

- Mathematics: Units 1–10.
- Physics: Units 11–15.
- Chemistry: Units 16–20.
- The existing 29 mains.json types are mapped only to Mathematics Units 1–10.
- Physics and Chemistry remain part of the 20-unit syllabus even if their practice question bank is not yet populated.
- Probability is not a separate top-level syllabus group: it belongs inside Mathematics Unit 8. Existing pbq.json remains a separate underlying practice source and may be linked within Unit 8 without copying records.
- v2m.json (MPESB Varg 2 Mains 2025 past-paper set) remains in the separate PYQ / original exam-paper destination, not as a 21st unit or syllabus subject.
- Keep PYQ Exam Test (full original papers) and Topic-wise PYQ Library distinct.

## Recovered 20-unit syllabus headings

The publicly retrievable syllabus copy below contains the matching 20-unit sequence and subject split. Its footer names the rulebook as the 2024 Madhyamik/Prathmik Teacher Selection Examination, although the PDF was hosted in January 2025. It is corroborating material, but its identity as the exact PDF the owner originally sent under the name “MPTST 2025” has not been independently confirmed. Preserve this source qualification; do not silently relabel the printed rulebook.

Source: https://mpcareer.in/wp-content/uploads/2025/01/MS_PS_TST_Syllabus.pdf — Mathematics Units 1–10 and Physics/Chemistry Units 11–20, PDF pages 62–67.

### Mathematics — Units 1–10 (preliminary Type grouping; not final topic classification)

| Unit | Syllabus heading / core coverage | Existing mains.json types |
|---:|---|---|
| 1 | Number Systems / Real Numbers | mn-C1 Number Systems |
| 2 | Polynomials; Linear Equations in Two Variables; Quadratic Equations | mn-C2 Polynomials; mn-C3 Linear Equations in Two Variables; mn-C4 Quadratic Equations |
| 3 | Lines and Angles; Triangles; Quadrilaterals; Areas of Parallelograms and Triangles; Circles | mn-C5 Lines and Angles; mn-C6 Triangles; mn-C7 Quadrilaterals; mn-C8 Areas of Parallelograms and Triangles; mn-C9 Circles |
| 4 | Heron's Formula; Areas Related to Circles; Surface Areas and Volumes | mn-C10 Heron's Formula; mn-C11 Areas Related to Circles; mn-C12 Surface Areas and Volumes |
| 5 | Trigonometry; Inverse Trigonometric Functions | mn-C13 Introduction to Trigonometry; mn-C14 Inverse Trigonometric Functions |
| 6 | Complex Numbers and Quadratic Equations; Sequences and Series | mn-C15 Complex Numbers and Quadratic Equations; mn-C16 Sequences and Series |
| 7 | Coordinate Geometry (2D); Coordinate Geometry (3D); Vector Algebra | mn-C17 Coordinate Geometry (2D); mn-C18 Coordinate Geometry (3D); mn-C19 Vector Algebra |
| 8 | Statistics; Probability | mn-C20 Statistics; mn-C21 Measures of Dispersion; mn-C22 Probability; related separate practice source pbq.json |
| 9 | Limits and Derivatives; Continuity and Differentiability; Applications of Derivatives; Integrals; Applications of Integrals | mn-C23 Limits and Derivatives; mn-C24 Continuity and Differentiability; mn-C25 Application of Derivatives; mn-C26 Integrals; mn-C27 Application of Integrals |
| 10 | Differential Equations; Vector Analysis and Geometry | mn-C28 Differential Equations; mn-C29 Vector Analysis and Geometry |

### Physics — Units 11–15

| Unit | Syllabus heading / core coverage |
|---:|---|
| 11 | Force and Mechanics |
| 12 | Properties of Matter |
| 13 | Magnetism and Electricity |
| 14 | Optics and Sound |
| 15 | Dual Nature of Light and Electronics |

### Chemistry — Units 16–20

| Unit | Syllabus heading / core coverage |
|---:|---|
| 16 | States of Matter and Chemical Kinetics / Thermodynamics |
| 17 | Periodicity and Classification of Elements; Chemical Bonding; Molecular Structure |
| 18 | Solutions and Equilibrium |
| 19 | Organic Chemistry |
| 20 | Environmental and Daily Life Chemistry |

## Detailed topic classification — pending

The table above only groups existing Type IDs under broad Units. It does **not** prove that every Type or question has been classified to the correct syllabus Topic. The earlier conversation indicates that the owner had already explained topic-placement rules, but the exact topic-by-topic decisions are not available in the retrieved context. Therefore:

- Do not claim that topic-wise classification is complete.
- Do not create, rename, merge, split, or move Types/questions based only on the preliminary table.
- Before implementation, compare each existing Type and its questions against the exact MPTST 2025 unit/topic syllabus and the owner's previously specified rules.
- Keep the shared question-bank approach: one question record can be associated with relevant exam/subject/topic/type/source/year/shift metadata and reused in PRE/MAINS/PYQ views; do not duplicate question bodies.
- The owner retains final say on Type creation/selection and any topic placement that was previously explained.

## How the dashboard must work

1. Open Varg 2 MAINS / MPTST 2025.
2. Show three subject sections: Mathematics (Units 1–10), Physics (Units 11–15), Chemistry (Units 16–20).
3. Open a subject, then choose one of its numbered syllabus units.
4. Inside a unit, show only the topics belonging to that unit.
5. Open a topic to reach its existing Types and Questions. Do not create duplicate Topic/Type/Question records.
6. Keep Practice and Test actions distinct, reusing existing test/practice functions and question IDs.
7. Show Notes and topic-linked PYQ shortcuts only when a real destination/data source is verified. Missing content must be labelled clearly, not shown as a misleading empty or zero-count item.
8. Unit 8 includes Probability in the syllabus. Existing pbq.json can supply its separate practice content through a linked route; do not create a second copy or a separate top-level Probability syllabus section.
9. Full original Mains papers (v2m.json) remain in PYQ Exam Test / original-paper navigation, separate from the unit syllabus. Topic-wise PYQ remains a separate library, linked contextually only where mapping is verified.

## Mapping rules and safeguards

- Preserve all 29 existing mains.json type IDs and question records. No rename, merge, deletion, or duplication.
- mn-C4 belongs to Unit 2 (school-level Quadratic Equations). mn-C15 belongs to Unit 6 (Complex Numbers and Quadratic Equations); keep both distinct.
- mn-C19 Vector Algebra belongs to Unit 7; mn-C28 Differential Equations and mn-C29 Vector Analysis and Geometry belong to Unit 10; do not merge.
- mn-C20 Statistics and mn-C21 Measures of Dispersion both belong to Unit 8.
- The 29 Maths types do not map to Physics or Chemistry.
- Do not invent Physics/Chemistry question banks or claim those units are populated unless actual data is verified.
- All counts must be computed after relevant data has loaded; no hardcoded runtime totals.
- User owns final Type creation/selection. Assistant must not independently rename, merge, split, or assign new Types.

## Source inventory (audit-time values; not UI constants)

- mains.json: 29 Maths types, 913 question records.
- pbq.json: separate Probability practice source, 9 types / 119 records at the prior audit; contextually linked under Unit 8 without duplication.
- v2m.json: separate MPESB Varg 2 Mains 2025 PYQ set, 32 types / 400 records at the prior audit; remains in PYQ paper navigation.

## Approval and implementation boundary

This mapping and the updated static preview document the intended structure. They do not authorize editing application source, source JSON, database, Cloudflare, or the live website. First owner reviews the corrected 20-unit dashboard preview. Only after approval should implementation be planned on a separate preview branch, with diff review and available checks. Deployment requires separate explicit approval.


## Owner clarification — unit-wise display of the 29 existing Maths entries (2026-12-04)

The owner explicitly instructed that the 29 existing MAINS Maths topic names be arranged according to the 20-unit syllabus. The application now displays them under Mathematics Units 1–10 using the existing `mains.json` `label` values. The current distribution is:

| Unit | Existing entries |
|---:|---:|
| 1 | 1 |
| 2 | 3 |
| 3 | 5 |
| 4 | 3 |
| 5 | 2 |
| 6 | 2 |
| 7 | 3 |
| 8 | 3 |
| 9 | 5 |
| 10 | 2 |
| **Total** | **29** |

This is the owner-directed dashboard arrangement of the existing entries. It does not change any Type ID/title/question record and does not claim that every question has undergone detailed NCERT subtopic-level classification. Preserve the 29 entries and their 913 question records. The remaining Physics and Chemistry units stay visible but must not use unrelated Varg 3 question data.
