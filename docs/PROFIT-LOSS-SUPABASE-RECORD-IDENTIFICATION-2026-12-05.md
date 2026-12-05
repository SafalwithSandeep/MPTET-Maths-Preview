# Profit & Loss Supabase Record Identification — 2026-12-05

## Purpose
Identify the exact Supabase question records before carrying out the owner's previously approved deletion of the old Profit & Loss Type 1–22 Question Data.

## Read-only schema inspection
Project: `bhlipwxfqwpcfcwcfpjz`

Relevant columns:
- `public.custom_questions`: `id`, `ty`, `data`, `created_at`
- `public.custom_types`: `id`, `sec`, `name`, `created_at`
- `public.custom_type_defs`: `id`, `section_id`, `name_hi`, `name_en`, `position`, `deleted`, `created_at`

## Verified metadata
- `custom_type_defs` returned no rows in the inspected query.
- `custom_types` contains:
  - id `1`, section `varg2-s01`, name `Type VIII`
  - id `2`, section `extra`, name `MP ASI 2026`
  - id `3`, section `extra`, name `ASI Question paper`
- `custom_questions` has 50 actual rows, all with `ty = 'c1'` (IDs 2–51).
- The 50 rows' source labels: Practice = 45, KVS 2013 = 4, CDS 2013 = 1.
- The question JSON fields include `q`, `o`, `a`, `e`, `h`, `f`, and `src`.

Note: a preliminary aggregate query that unnested the seven JSON keys multiplied rows and displayed 350. A corrected grouping by source confirms 50 actual rows; use the corrected count.

## Deletion decision
**Do not delete these records.** The only custom type metadata row is Number System (`varg2-s01`) Type VIII, and the 50 `c1` questions include Practice/KVS/CDS source labels. They are not identified as Profit & Loss Type 1–22. Deleting them would risk removing unrelated Number System content.

## Remaining identification work
- Locate the authoritative Supabase/source mapping for the old Profit & Loss Type 1–22 records.
- Match each target by exact type ID and section before preparing any DELETE.
- Confirm the exact target count and preserve all unrelated question IDs, student attempts, profiles and other banks.
- Only then ask the owner to confirm the exact deletion scope immediately before any destructive SQL.

## Change boundary
Read-only database queries only. No rows were inserted, updated or deleted; no schema, policy, function, Storage object, student record, app code or deployment was changed.
