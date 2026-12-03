# Varg 2 PRE & MAINS Dashboard — Final Page Structure

Date: 2026-12-03
Status: Step 2 structure decision recorded; HTML preview, source implementation and responsive QA remain pending.
Source audit: docs/PRE-MAINS-DASHBOARD-DATA-MAP.md

## Purpose

Give students two clearly separate entry points—Varg 2 PRE and Varg 2 MAINS—so they do not have to understand the internal syllabus/data structure before choosing what to study. Keep existing question records and existing topic/type/question functions as the source of truth.

## Shared dashboard layout

Both dashboards use the existing dark navy/charcoal visual identity with blue/orange accents. Each page contains:

1. A clear page title and short one-line explanation.
2. Compact summary cards. All question totals and coverage counts must be calculated from the fully loaded runtime data; never hardcode totals from one JSON file.
3. Large, readable topic/section cards with a concise name and the live available question/type count where that count can be calculated reliably.
4. A clear route back to Home and a clear route to switch to the other Varg 2 dashboard.
5. Loading, empty and error states. A card must not show a misleading zero while data is still loading.

Do not add decorative charts, rankings or extra features to these dashboards.

## Varg 2 PRE dashboard

### Main syllabus cards

Render the 12 existing PRE sections from `syllabus.json` → `varg2.sections`, in their existing source order and with their existing IDs/names:

1. संख्या पद्धति (`varg2-s01`)
2. बीजगणित (`varg2-s02`)
3. ज्यामिति (`varg2-s03`)
4. क्षेत्रोमिति / त्रिकोणमिति (`varg2-s04`)
5. रचनाएँ (`varg2-s05`)
6. क्षेत्रमिति (`varg2-s06`)
7. द्विघात समीकरण (`varg2-s07`)
8. समांतर श्रेणियाँ (`varg2-s08`)
9. सांख्यिकी (`varg2-s09`)
10. मापन (`varg2-s10`)
11. गणित शिक्षाशास्त्र (`varg2-s11`)
12. Arithmetic Maths (`varg2-s12`)

Each card opens the existing PRE section/topic flow and then continues through the existing Topic → Type → Questions flow. Do not create a second copy of the section/type/question hierarchy.

### Arithmetic Maths handling

Keep the six existing child topics and their IDs exactly as audited: Ratio & Proportion, Simple & Compound Interest, Percentage, Profit & Loss, Time & Distance, Average, Age & Work. Keep Profit & Loss subtype IDs pl-01 through pl-22 unchanged and nested under Profit & Loss. Do not regroup or rename these in the dashboard task.

Show a topic-level PYQ shortcut only when its existing mapped records and filtered-library destination are verified. Current audit counts are Ratio 13, Interest no mapping found, Percentage 2, Profit & Loss 0, Time & Distance 4, Average/Age/Work 26. These are audit-time values, not UI constants. Do not claim PYQ availability for topics with no verified records. The mapped.json child-ID loader mismatch is a separately tracked issue and must not be silently patched as part of the dashboard layout.

### Separate PRE resources

Keep the main 12 syllabus sections visually distinct from extra practice resources and original exam papers. Link to existing routes/data only; do not duplicate these materials inside the dashboard.

## Varg 2 MAINS dashboard

### Main syllabus cards

Use the existing `mains` group from `mains.json` as the main syllabus entry. Show its existing 29 types through the existing topic/type flow. Do not split or rename types as part of this dashboard task.

### Probability

Show `pbq` from `pbq.json` as a separate, clearly labelled Probability practice group (9 types in the current audit). Do not merge it into the `mains` group.

### 2025 Mains papers

Keep `v2m.json` (MPESB Varg 2 Mains 2025, 32 types / 400 records at audit time) separate from the 29-type Mains syllabus and from the Probability group. Provide a link to its appropriate existing PYQ/exam-library destination only after route behavior is confirmed. Do not duplicate the paper records into the dashboard or syllabus.

## Navigation and behavior

- PRE dashboard and MAINS dashboard are separate entry pages.
- Existing Home selector and the future Test menu should lead to the corresponding dashboard.
- A visible switch link lets the student move PRE ↔ MAINS without returning to Home.
- Dashboard section cards use the existing `tl()` / `ls()` / `ty()` route flow and existing IDs.
- Existing Practice and Test actions remain unchanged and are not replaced by new dashboard-specific test logic.
- Topic notes continue to use the existing `nt` route; standalone PDF library is a separate workstream.

## Responsive layout

- Desktop: compact summary row followed by a balanced multi-column card grid; avoid excessive page length.
- Mobile: one-column cards or a two-column grid only where labels remain readable; large touch targets and no horizontal overflow.
- Keep the existing five-item bottom navigation unchanged on mobile.
- Dashboard content must leave enough bottom padding so the fixed bottom navigation never hides the last card/action.

## Acceptance checklist

- [ ] PRE and MAINS open distinct dashboard pages.
- [ ] PRE shows all 12 existing sections in source order.
- [ ] MAINS keeps `mains` and `pbq` visibly separate.
- [ ] 2025 Mains paper set is separate from the Mains syllabus and Probability.
- [ ] Summary counts are computed after all current data sources load.
- [ ] Every dashboard card resolves to the correct existing section/type IDs.
- [ ] Existing Topic → Type → Questions, Practice and Test flows still work.
- [ ] No question data is copied or duplicated.
- [ ] Mobile layout has no horizontal overflow and does not hide content behind bottom navigation.
- [ ] Home welcome/quote and memo-v3.html remain unchanged.

## Change boundary

This document finalizes the dashboard page structure only. It does not change application source, question data, Supabase, Cloudflare or the live website. The next task is a separate non-destructive PRE/MAINS dashboard HTML preview for owner review. Source implementation must wait for explicit approval after preview review.
