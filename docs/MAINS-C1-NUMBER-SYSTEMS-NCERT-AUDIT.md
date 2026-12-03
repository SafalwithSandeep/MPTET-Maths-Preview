# C1 Number Systems — Focused Topic Audit

Date: 2026-12-03
Source: `mains.json`, read-only snapshot SHA `64cf036cd5c966f0bc156ff0340cecc6c9a5e814`.

## Inventory
- Type ID: `mn-C1`; displayed name: Number Systems; unit label: Unit 1.
- Total records: 273.
- Existing topic metadata:
  - `संख्या पद्धति, विभाज्यता व स्थानीय मान`: 59 records.
  - `घातांक, करणी व मानक रूप`: 7 records.
  - No topic value: 207 records.
- The 66 records with topic values belong to the MPTET Varg 2 PRE 2023 source set (May 2023 shifts) and their `q` field is empty while `img`/ `simg` paths are populated.
- The 207 records without topic values are older MPTET 2018 source records; their `q` field is also empty and image paths are populated.
- This strongly suggests the question content is image-backed. The actual image assets have not yet been visually inspected, so no topic may be assigned to those 207 records from the source label alone.

## NCERT concept alignment (provisional)
The historical NCERT Class IX chapter “Number Systems” covers real-number classification, rational/irrational numbers, decimal expansions, number-line representation, radicals/rationalisation, and laws of exponents. See NCERT textbook portal and NCERT-aligned Class IX chapter material:
- https://ncert.nic.in/textbook.php?jemh1=0-9
- https://ncert-class-9.github.io/Pdf/pdfs/Maths/Maths.pdf#page=36

The current broad topic labels are compatible at a high level, but too broad to confirm question-by-question alignment. “Divisibility and place value” may include elementary number properties outside the core focus of the historical Class IX chapter; classify only after viewing the question.

## Proposed topic taxonomy for future review (not implemented)
1. Number sets and classification: natural, whole, integer, rational, irrational, real.
2. Divisibility, factors and multiples: divisibility tests, prime factorisation, HCF/LCM, remainders (confirm syllabus level per question).
3. Decimal representation: terminating/repeating decimals and conversion between fractions and decimals.
4. Exponents and powers: laws of integral/rational exponents, standard form/scientific notation.
5. Surds and radicals: simplification, operations, comparison, rationalisation.
6. Number line and intervals: representation/order/density where present.
7. Mixed properties and applications: only where a question combines multiple concepts; avoid using this as a default bucket.

## Decisions / cautions
- Do not rename or split `mn-C1` yet.
- Do not bulk-assign all 207 older image-backed records to a topic.
- Existing 59 + 7 topic assignments are provisional labels, not verified per-question NCERT classifications.
- Preserve question IDs, answers, images, source strings, and all records.
- Next inspection should be image-based for a representative sample from each source batch; then classify in small batches with confidence and source/page traceability.
- No website, JSON, database, or deployment changes were made.
