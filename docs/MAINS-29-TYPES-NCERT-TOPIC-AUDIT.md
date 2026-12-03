# Mains 29 Maths Types — NCERT Topic Audit (Inventory Pass)

Date: 2026-12-03
Repository: SafalwithSandeep/MPTET-Maths-Preview
Branch: main
Source inspected: `mains.json` (read-only; blob SHA `64cf036cd5c966f0bc156ff0340cecc6c9a5e814`)

## Scope and safety
- This is an inventory-only audit of existing `section.types` and question-level `topic` values.
- No question, topic, type, JSON, website, Supabase, or deployment data was changed.
- This is not yet an official NCERT syllabus validation. Exact official MPTST PDF unit titles/topics and NCERT chapter/subtopic references must be cross-checked before proposing edits.
- Preserve all 29 type IDs and all question records. Do not delete or merge anything without user approval.

## Snapshot
- Types: 29 (`mn-C1` through `mn-C29`)
- Question records: 913
- Records with blank `q` text: 750. These records may be image-backed; inspect their `img`/source before classifying as missing content.
- Question-level topic is absent on 295 records.
- Some topic labels are broad category labels (e.g. `गणित · Algebra`, `गणित · Geometry`) rather than specific NCERT subtopics.

## Type-wise inventory

| ID | Existing Type | Existing Unit label | Questions | Current distinct topic labels | Records without topic |
|---|---|---:|---:|---|---:|
| mn-C1 | Number Systems | 1 | 273 | संख्या पद्धति, विभाज्यता व स्थानीय मान; घातांक, करणी व मानक रूप | 207 |
| mn-C2 | Polynomials | 2 | 185 | गणित · Algebra; बहुपद; बीजीय सर्वसमिकाएँ व गुणनखंड | 44 |
| mn-C3 | Linear Equations in Two Variables | 2 | 54 | रैखिक समीकरण | 0 |
| mn-C4 | Quadratic Equations | 2 | 20 | द्विघात समीकरण | 0 |
| mn-C5 | Lines and Angles | 3 | 55 | रेखाएँ व कोण | 49 |
| mn-C6 | Triangles | 3 | 33 | गणित · Geometry; त्रिभुज | 0 |
| mn-C7 | Quadrilaterals | 3 | 16 | चतुर्भुज व बहुभुज | 0 |
| mn-C8 | Areas of Parallelograms and Triangles | 3 | 0 | — | 0 |
| mn-C9 | Circles | 3 | 15 | वृत्त | 0 |
| mn-C10 | Heron's Formula | 4 | 0 | — | 0 |
| mn-C11 | Areas Related to Circles | 4 | 30 | कोई topic label नहीं | 30 |
| mn-C12 | Surface Areas and Volumes | 4 | 127 | गणित · Mensuration; मेन्सुरेशन (क्षेत्रफल, परिमाप व आयतन) | 0 |
| mn-C13 | Introduction to Trigonometry | 5 | 12 | गणित · Trigonometry | 0 |
| mn-C14 | Inverse Trigonometric Functions | 5 | 0 | — | 0 |
| mn-C15 | Complex Numbers and Quadratic Equations | 6 | 0 | — | 0 |
| mn-C16 | Sequences and Series | 6 | 5 | गणित · Sequence & Series | 0 |
| mn-C17 | Coordinate Geometry (2D) | 7 | 0 | — | 0 |
| mn-C18 | Coordinate Geometry (3D) | 7 | 0 | — | 0 |
| mn-C19 | Vector Algebra | 7 | 18 | गणित · Vectors | 0 |
| mn-C20 | Statistics | 8 | 33 | गणित · Statistics; आँकड़े व सांख्यिकी | 9 |
| mn-C21 | Measures of Dispersion | 8 | 0 | — | 0 |
| mn-C22 | Probability | 8 | 8 | गणित · Probability | 0 |
| mn-C23 | Limits and Derivatives | 9 | 15 | गणित · Calculus | 0 |
| mn-C24 | Continuity and Differentiability | 9 | 0 | — | 0 |
| mn-C25 | Application of Derivatives | 9 | 0 | — | 0 |
| mn-C26 | Integrals | 9 | 0 | — | 0 |
| mn-C27 | Application of Integrals | 9 | 0 | — | 0 |
| mn-C28 | Differential Equations | 9 | 6 | गणित · Differential Equations | 0 |
| mn-C29 | Vector Analysis and Geometry | 10 | 8 | गणित · Vector Calculus | 0 |

## Findings requiring the next review
1. **Potentially broad labels:** mn-C2, mn-C6, mn-C12, mn-C13, mn-C16, mn-C19, mn-C20, mn-C22, mn-C23, mn-C28, mn-C29 contain at least one broad/category-level label. Determine whether these should be retained as group headings or normalized to specific NCERT subtopics.
2. **Missing topic metadata:** mn-C1 (207), mn-C2 (44), mn-C5 (49), mn-C11 (30), mn-C20 (9). Review image-backed question and source before assigning any topic.
3. **Types with no current question records:** mn-C8, mn-C10, mn-C14, mn-C15, mn-C17, mn-C18, mn-C21, mn-C24, mn-C25, mn-C26, mn-C27. Keep these syllabus types; zero question count is not a reason to remove them.
4. **Potential type-boundary checks:** C4 vs C15 (school-level quadratic equations vs complex-number/advanced quadratic content); C19 vs C29 (vector algebra vs vector analysis/calculus); C20 vs C21 (statistics vs measures of dispersion); C13 vs C14 (trigonometry vs inverse trigonometric functions).
5. **Question text:** 750 records have empty `q`; check whether `img` or scanned question assets contain the question before treating these as incomplete.

## Next planned step
Perform a focused NCERT chapter/subtopic alignment review for existing topic labels and image-backed/no-topic records, starting with mn-C1, mn-C2, and mn-C5 (largest metadata gaps). Prepare proposed mappings only; do not edit source JSON until the user reviews and approves.
