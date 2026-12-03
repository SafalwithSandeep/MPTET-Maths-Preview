# Varg 2 PRE 2023 — Type-wise Question Bank (Master Plan)

Date: 2026-12-03
Status: Approved GitHub documentation/data organization plan; question-level classification is in progress.

## Goal
Keep the complete Varg 2 PRE 2023 Maths classification in one predictable GitHub location, so the owner and a future AI can find the Topic → Type taxonomy and every verified question without reconstructing earlier chats.

## Source set
Five original CBT HTML files under `PYQ-EXAM-TEST/Varg-2-Pre-2023/Maths/`:
- 08 May 2023 — Shift 1
- 08 May 2023 — Shift 2
- 09 May 2023 — Shift 1
- 09 May 2023 — Shift 2
- 10 May 2023 — Shift 1

Each file has 120 Maths entries; total = 600 Maths question slots. The original files must remain unchanged.

## Question identity and catalogue linking
The embedded CBT question objects contain:
- `code` — original question code, e.g. `Q.14 · MATH · 2703324`
- `html` — question prompt/options, sometimes including embedded image data
- `ans` — correct option index
- `sol` — solution HTML

Use the combination of source HTML path + original CBT question code as the primary stable identity. Do not match by array order alone.

The separate `exams.json` PRE catalogue has 598 records, whereas the original CBT files contain 600 Maths slots. Its IDs (`m23-...`) are topic-grouped and must not be linked to CBT question codes by sequential position. A catalogue ID may be attached only after a content/image match is verified.

## GitHub organization

| Path | Purpose |
|---|---|
| `docs/VARG2-PRE-2023-TOPIC-TYPE-AUDIT.md` | Source inventory, counts, existing topics and discrepancies |
| `docs/VARG2-PRE-2023-CANDIDATE-TYPE-PATTERNS.md` | Candidate Types derived from readable solutions |
| `docs/VARG2-PRE-2023-TYPEWISE-QUESTION-BANK.md` | This master index and progress tracker |
| `data/pyq/varg2-pre-2023/` | Final machine-readable question records, grouped by Topic after verification |

## Final question record fields
Each verified question should preserve:
- exam name, date and shift
- source HTML path and original CBT question code
- original question HTML/text and options
- correct answer
- original solution HTML/text
- final Topic (Hindi + English)
- final Type (Hindi + English)
- verification status and review note
- optional `exams.json` catalogue ID only when independently verified

Keep image-backed content available through the original source HTML or a verified asset reference; do not silently drop it.

## Classification rules
1. Topic = coherent syllabus/chapter-level concept.
2. Type = repeatable question pattern or solving method within that Topic.
3. Every question receives one primary Topic and one primary Type.
4. Keep Hindi and English labels paired and stable.
5. Do not infer a Type from a topic label, question number, or image filename alone.
6. If question content is not readable or the correct Topic/Type is uncertain, mark it pending.
7. Review one Topic at a time, complete its question list and counts, then move to the next.
8. Once PRE taxonomy is validated, reuse the same naming and structure for Mains.

## Current progress
- Phase 1: PRE source/topic/count audit saved.
- Phase 2: question/solution readability audit and candidate Type patterns saved.
- Next: build the verified CBT-source question index and begin one-topic-at-a-time Type classification. Resolve the 598-vs-600 catalogue discrepancy separately; it must not block classification using original CBT source identities.
- No final question-level Type assignments have yet been approved or written.

## Change boundary
Documentation and approved GitHub data organization only. Do not edit original CBT HTML, `exams.json`, website/app source, Supabase, Cloudflare or deployment without separate explicit approval.


## Owner decision — Type labels will be assigned by the owner (2026-12-03)
- Owner clarified: they will create/choose the question Types themselves. Assistant must not independently finalize, rename, merge, split, or assign Types.
- Assistant's role in the next phase: prepare a clean, editable Topic-wise question working set from the original PRE 2023 CBT source, preserving source path, date, shift, original question code, question/options, answer and solution. Keep the Type field empty for the owner to fill.
- Do not use the earlier candidate Type list as final taxonomy; it is only reference material and must not be applied automatically.
- Once the owner supplies Type labels/assignments, help organize and save those exact labels and question mappings in GitHub.
- Next step: prepare the first editable Topic-wise working sheet/data file, with blank Type fields, and verify each question against its original CBT source. Continue one Topic at a time.
