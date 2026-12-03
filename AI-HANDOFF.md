r.

## Mains 29 Maths Types — NCERT topic audit (2026-12-03)
- Read-only inspection of `mains.json` completed. Source blob SHA: `64cf036cd5c966f0bc156ff0340cecc6c9a5e814`.
- Current inventory: 29 types, 913 question records.
- 339 records have no question-level `topic` metadata. By type, the largest gaps are mn-C1 (207), mn-C5 (49), mn-C2 (44), mn-C11 (30), mn-C20 (9).
- 750 records have blank `q` text; check image-backed assets/source before classifying them as incomplete.
- Several topic values are broad category labels (e.g. Algebra, Geometry, Mensuration, Calculus) rather than precise NCERT subtopics.
- Eleven types have at least one broad/category-level topic label; eleven types currently have zero question records. Preserve all types and records.
- Full type-wise inventory, topic values, counts, findings and next review order: `docs/MAINS-29-TYPES-NCERT-TOPIC-AUDIT.md`.
- No source JSON, app code, Supabase, Cloudflare, or deployed site was changed.
- Next: compare existing topic labels and image-backed/no-topic questions against NCERT chapter/subtopic references, beginning with mn-C1, mn-C2 and mn-C5. Produce proposed mappings only; obtain owner approval before source edits.

## C1 Number Systems focused audit (2026-12-03)
- Read-only audit saved at `docs/MAINS-C1-NUMBER-SYSTEMS-NCERT-AUDIT.md` (commit `dbb35a288feb2bcde8e0a068c308d51def6f9d07`).
- `mn-C1` has 273 records: 59 tagged “संख्या पद्धति, विभाज्यता व स्थानीय मान”, 7 tagged “घातांक, करणी व मानक रूप”, and 207 with no topic metadata.
- The 66 tagged records are MPTET Varg 2 PRE 2023 image-backed records; the 207 untagged records are older MPTET 2018 image-backed records. Their question text fields are blank, with image paths populated. Actual images have not yet been visually inspected.
- Historical NCERT Class IX Number Systems chapter is a useful provisional reference, but topic-level alignment cannot be certified until image questions are reviewed. A proposed topic taxonomy is documented; nothing was applied to source data.
- No app/source JSON/Supabase/Cloudflare/deployment changes.
- Next: inspect accessible image assets for representative C1 questions by batch and validate existing topic assignments; if images are not retrievable in this environment, document that limitation rather than guess. Then proceed to C2 Polynomials.
