# PRE Existing Question Integration — 2026-12-05

## Scope
- Preview branch only: `preview/four-section-hamburger-menu`.
- Reuse only question records already present in the repository.
- No Supabase writes, Main merge, Worker change, or Live deployment.

## Repository audit findings
- `ncert.json`: 606 existing NCERT records across seven sections:
  - Real Numbers 101
  - Polynomials + Linear Equations 133
  - Coordinate Geometry 56
  - Trigonometry 78
  - Quadratic Equations 31
  - AP/GP/HP 140
  - Probability 67
- The requested Geometry NCERT groups (236 total) and Mensuration NCERT groups (225 total) are not present as verified NCERT question arrays in the current repository.
- `practice.json` has 241 Practice Sheet records. Its 90 Mensuration and 40 Coordinate Geometry questions remain Practice Sheet data and must not be relabelled as NCERT.
- `pyqtopic.json` has 1,000 existing topic-wise PYQ records. The explicit topic labels include:
  - Geometry: Lines & Angles 6, Triangles 24, Quadrilaterals & Polygons 16, Circles 15 = 61.
  - Mensuration: Area/Perimeter/Volume group = 99.
- These topic-wise PYQ records are distinct from the 913 records in `mains.json`; do not relabel the Mains bank as PRE NCERT.

## Preview integration completed
- Updated `preResourceData()` in `index.html`.
- Geometry → PYQ now gathers only the four explicitly tagged Geometry topics from existing Varg 2 PRE PYQ records, de-duplicates by question ID, and uses the existing Practice and Test handlers.
- Mensuration → PYQ now gathers the explicitly tagged combined Mensuration topic from existing Varg 2 PRE PYQ records, de-duplicates by question ID, and uses the existing Practice and Test handlers.
- The UI explains that Mensuration PYQs are combined; it does not claim a verified 2D/3D split.
- Existing mappings for other subjects are preserved.

## Not done / safety checks
- No missing Geometry/Mensuration NCERT questions were invented or copied from unrelated Practice Sheet/PYQ/Mains banks.
- No source question JSON or original HTML file was modified.
- No Supabase schema/data or student results were changed.
- No Main merge or Live deployment.
- Browser click-through and timer/result QA are still required before approval.

## Next
1. Verify Preview browser flow for Geometry and Mensuration PYQ Practice and Test.
2. Keep requested NCERT groups clearly unavailable until matching source records already in the repo can be verified.
3. Continue mapping other existing PRE PYQ topic records only when their explicit topic labels support the mapping.
4. Obtain owner approval before Main merge or Live deployment.
