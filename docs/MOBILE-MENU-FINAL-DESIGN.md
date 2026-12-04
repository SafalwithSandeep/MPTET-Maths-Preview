# Four-Section Navigation — Final Implementation Specification

Date: 2026-12-04
Status: Source implemented on `feature/integrated-four-section-menu`; responsive/browser QA remains pending.

## Owner-approved navigation

The four dashboard destinations are:
1. Varg 2 PRE
2. Varg 2 MAINS
3. MƎMO
4. PYQ

Both navigation presentations coexist:
- **Desktop:** four horizontal dashboard buttons below the top header.
- **Mobile:** a hamburger button opens a side drawer containing the same four expandable sections.

The owner may revise this presentation later. Do not remove either mode without asking.

## Desktop behavior

- Keep the logo, site title, Varg selector, language control and theme control.
- Show four horizontal buttons: VARG 2 PRE, VARG 2 MAINS, MƎMO, PYQ.
- Each button opens its existing dashboard route.
- Preserve the site's dark navy/blue/orange visual identity.

## Mobile behavior

- Hide the horizontal four-button bar and show a labelled hamburger control in the header.
- The drawer contains:
  - PRE Dashboard and the 12 existing PRE syllabus sections.
  - MAINS Dashboard and all 20 units, grouped as Mathematics 1–10, Physics 11–15 and Chemistry 16–20.
  - One entry to the complete existing MEMO experience.
  - PYQ Dashboard, Topic-wise PYQ Library, FLT Teaching, FLT No Teaching, LIVE TEST and original PYQ exam papers.
- Drawer destinations reuse the existing SPA routes and question/test handlers; do not duplicate question records.
- Direct MAINS unit links set the MAINS context before rendering Practice/Test actions.
- Selecting a destination closes the drawer. The backdrop and close button also close it.
- Escape closes the drawer; focus returns to the hamburger after navigation/close.
- Only one expandable group stays open at a time.
- Background scrolling is locked while the drawer is open.
- The drawer/backdrop stop above the fixed bottom navigation so it remains visible and usable.
- The drawer is blocked while a timed test is actively running; the existing timer/test state is not covered or interrupted.

## MAINS syllabus and 29 existing topic records

- Display exactly 20 units in three subject groups.
- Preserve the owner's supplied unit headings and subject split.
- The 29 existing `mains.json` entries are grouped under Mathematics Units 1–10 using their existing `label` values.
- Preserve all 29 IDs, titles and 913 question records; do not rename, merge, split, delete or duplicate them.
- Unit 8 keeps Probability within the unit and links the separate `pbq.json` source without copying records.
- Physics and Chemistry units remain visible; do not relabel the Varg 3 science dataset as Varg 2 content.
- Unit 10's Vector Analysis and Geometry entry remains distinct from Unit 7's Vector Algebra entry.
- Unit-wise display grouping does not claim that every underlying question has completed NCERT subtopic-level classification.

## Existing navigation and preservation

Keep the fixed bottom navigation exactly:
1. Home
2. Test
3. PYQ EXAM TEST
4. Revision
5. Profile

Preserve Home greeting/quote, weekly leaderboard behavior, current login/test/result/revision flows, the complete MEMO iframe/data/progress behavior, original PYQ exam papers, and Topic-wise PYQ as separate destinations. Do not edit `memo-v3.html` or `memo.json`.

## Verification checklist

- [x] Source includes desktop horizontal dashboard navigation.
- [x] Source includes mobile hamburger/drawer, backdrop and close control.
- [x] Drawer destinations point to existing PRE/MAINS/MEMO/PYQ routes.
- [x] PRE section list is built from the existing 12-section syllabus data.
- [x] MAINS menu is built from the 20-unit metadata and existing Maths topic labels.
- [x] PYQ category shortcuts route to existing Topic-wise, FLT, LIVE and original-paper destinations.
- [x] Five bottom navigation destinations remain unchanged in source.
- [x] Main inline JavaScript syntax check passed.
- [ ] Desktop and Android browser/device interaction QA.
- [ ] Full student regression test with an authorized test identity.
- [ ] Live deployment verification.

## Change boundary

Implementation is committed only to `feature/integrated-four-section-menu`. No merge to `main`, Cloudflare deployment, Supabase schema/data change or student-data mutation has been performed. The owner has requested live deployment; complete browser/regression QA and release review are still required before safely changing the shared Worker.
