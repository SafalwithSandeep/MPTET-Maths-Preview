# C2 Polynomials — preliminary audit and revised review order

Date: 2026-12-03

## Scope and source
- Repository file: `mains.json`
- Source blob inspected: `64cf036cd5c966f0bc156ff0340cecc6c9a5e814`
- Type: `mn-C2` — Polynomials
- Total records: 185
- This is a metadata-only audit. The question text fields are blank and question content is image-backed.

## Current topic inventory

| Current topic value | Count |
|---|---:|
| बहुपद | 68 |
| बीजीय सर्वसमिकाएँ व गुणनखंड | 53 |
| गणित · Algebra | 20 |
| No topic metadata | 44 |
| **Total** | **185** |

## Source distribution
- MPTET 2018: 44
- MPTET Varg 2 PRE 2023: 121
- MPESB Varg 2 MAINS 2025 (26 Apr): 4
- MPESB Varg 2 MAINS 2025 (27 Apr): 11
- MPESB Varg 2 MAINS 2025 (28 Apr): 5

All 185 C2 records have blank `q` fields; image paths are populated. A direct GitHub fetch of a WebP asset returned binary decoding failure in the available connector. Therefore the images have not been visually inspected and no question-level classification has been guessed.

## Preliminary findings
1. “गणित · Algebra” is too broad to be a final question-level topic.
2. Existing labels “बहुपद” and “बीजीय सर्वसमिकाएँ व गुणनखंड” may be useful parent/topic groupings, but their exact subtopic and type assignments require reading the image question.
3. The 44 untagged records must not be assigned by assumption.
4. Preserve all 185 records, IDs, answers, options, image references and source metadata.

## Revised review sequence — owner direction
Start with the **Varg 2 PRE question sets** before continuing the Mains type-by-type audit. PRE questions will help establish a consistent NCERT-aligned Topic → Type taxonomy from actual question patterns. Once the taxonomy is validated on PRE, apply the same format consistently to the Mains question bank, including C1 and C2.

## Next actions
1. Audit Varg 2 PRE source question sets and identify actual recurring NCERT topics and question types.
2. Record a stable Topic → Type naming convention with Hindi/English labels and examples.
3. Only after image/question content is readable, map each question to a verified topic and type.
4. Then return to Mains C1/C2 and apply the validated format.
5. Do not modify `mains.json`, app code, Supabase, Cloudflare or the live site until the question mappings are verified and the owner explicitly approves the data update.

## Change status
Documentation only. No question data, source JSON, website, database, or deployment was changed.
