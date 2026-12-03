# MPTST 2025 — 29 Maths Types to 20-Unit Syllabus Mapping

**Superseded by:** docs/MPTST-2025-20-UNIT-DASHBOARD-FLOW.md

The corrected canonical specification is now in the linked document. It records all 20 syllabus units, the Mathematics / Physics / Chemistry split, the existing 29 Maths-type mapping to Maths Units 1–10, the student click-flow, and the separation of Probability practice and full PYQ papers.

## Binding correction

- The MAINS dashboard must represent the complete 20-unit syllabus, not just a single Maths card plus standalone Probability and PYQ cards.
- Mathematics = Units 1–10; Physics = Units 11–15; Chemistry = Units 16–20.
- Existing mains.json types mn-C1 through mn-C29 belong only under Maths Units 1–10, using the exact unit mapping in the canonical document.
- Probability is part of Maths Unit 8. Keep pbq.json as a separate underlying data source linked contextually within Unit 8; do not display it as a separate top-level syllabus subject or duplicate records.
- v2m.json remains a separate previous-paper/PYQ destination, not a syllabus unit.
- Student flow: Subject → Unit → Topic → Type → Questions. Practice, Test, Notes and verified topic-PYQ actions appear at the relevant topic level.
- Preserve existing IDs and question records. No automatic Type renaming, merging, splitting, or question reassignment.
- Do not imply Physics/Chemistry question banks exist until source data is verified.
- The public corroborating PDF copy has a 2024 rulebook footer despite being hosted in 2025. The original owner-supplied PDF's exact identity remains to be confirmed; see source qualification in the canonical document.

This file is retained as a compatibility pointer for existing references. The earlier provisional layout that showed Probability as a separate top-level group is no longer the approved MAINS dashboard structure.

No application source, question JSON, Supabase, Cloudflare, or live website was changed by this documentation correction.
