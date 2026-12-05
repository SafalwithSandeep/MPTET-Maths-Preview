# PRE NCERT Bank Mapping Audit — 2026-12-05

## Scope
Read-only inspection of the current Preview branch to determine whether the owner-provided Geometry and Mensuration NCERT topic groups can safely be wired into the PRE dashboard.

## Source files inspected
- `ncert.json` — blob `31c7775418dd8e91b3d03cc6e930f653cfeb1cd3`
- `varg2-pre-catalog.json` — blob `98721e02558788183cbaee95c587389bf351b467`
- `index.html` — blob `415f1ca76e8bdeb04b14d22bc54eea026eb7585f`

## Verified current NCERT data
| Existing section key | Actual source group | Question records |
|---|---|---:|
| `varg2-s01` | Real Numbers | 101 |
| `varg2-s02` | Polynomials + Linear Equations | 133 |
| `varg2-s03` | Coordinate Geometry | 56 |
| `varg2-s04` | Trigonometry | 78 |
| `varg2-s07` | Quadratic Equations | 31 |
| `varg2-s08` | AP / GP / HP | 140 |
| `varg2-s09` | Probability | 67 |
| **Total** | **7 existing NCERT groups** | **606** |

The Geometry entry is specifically Coordinate Geometry (56); it is not the full Geometry syllabus. The current PRE resource handler correctly warns about this limitation.

## Owner-provided NCERT groups to add
### Mensuration — 225 questions (owner-provided counts; not found as separate arrays in current `ncert.json`)
- Area of Parallelogram and Triangles — 26
- Area of Triangle and Quadrilateral — 16
- Perimeter and Area of Plane Figures — 20
- Area of Circle, Sector and Segments — 26
- Volume and Surface Area of Solids-I — 73
- Volume and Surface Area of Solids-II — 64

### Geometry — 236 questions (owner-provided counts; not found as separate arrays in current `ncert.json`)
- Lines & Angles — 28
- Congruency of Triangles — 20
- Quadrilateral — 39
- Circle - Part I — 42
- Circle - Part II (Tangents & Incircle) — 51
- Coordinate Geometry / existing NCERT Based Questions — 56

## Current UI mapping
- PRE catalog has 6 Advance Maths groups and 13 Arithmetic Maths groups.
- Geometry currently maps NCERT to `varg2-s03`, which contains only the 56 Coordinate Geometry records.
- Mensuration 2D and Mensuration 3D currently have no dedicated NCERT mapping.
- Arithmetic topics currently show no separate verified NCERT set.
- The existing NCERT groups and PYQ groups use the shared Practice/Test handlers. Do not route a new topic to these handlers until its actual question array and IDs are verified.
- The current repository tree contains no additional NCERT question JSON or dedicated topic data files for the 12 owner-provided Geometry/Mensuration groups; the two folder structures under `MOCK-TESTS/Topic-Wise` are placeholders only.

## Safe next action
1. Locate or receive the actual question-bank source for the 6 Mensuration and 5 new Geometry groups. Preserve question text, options, answer, solution, Hindi/English fields and stable IDs.
2. Validate each group's actual record count against the owner's supplied counts.
3. Add topic-specific data mappings only after the arrays are present and verified.
4. Keep the 56 Coordinate Geometry records separately labelled and do not count them as a substitute for the other Geometry groups.
5. Run Practice/Test smoke checks on the new NCERT groups and verify the existing 606 NCERT records remain unchanged.

## Change boundary
This was a read-only source audit. No app code, JSON question data, Supabase, Cloudflare, student records, or deployment was changed. The owner-provided topic names/counts are recorded as supplied, not independently verified against question records.
