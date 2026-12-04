# Four-Section Live Website Integration — Implementation Plan

Date: 2026-12-04
Repository: SafalwithSandeep/MPTET-Maths-Preview
Working branch: preview/four-section-hamburger-menu
Status: Source implementation committed to `feature/integrated-four-section-menu`. Owner explicitly requested live deployment on 2026-12-04; release remains gated on full browser/regression QA and final diff review.

## Owner's confirmed target

Integrate these four destinations into one student website, each with its own dashboard and working navigation/content:
1. Varg 2 PRE
2. Varg 2 MAINS
3. MEMO
4. PYQ

Keep the same dark navy/blue/orange visual identity, typography, cards, buttons and navigation behavior across all four sections. A student must be able to switch between dashboards and then open the relevant content.

## Existing application facts verified on 2026-12-04

- The application is a single-page HTML/CSS/JavaScript app in `index.html`.
- Current header is rendered inside `render()`; it contains logo/title, a PRE/MAINS/MEMO selector, language toggle and theme toggle.
- Existing bottom navigation has five destinations and must remain unchanged: Home, Test, PYQ EXAM TEST, Revision, Profile.
- Existing route registry is `VW`; current routes include `home`, `pr`, `te`, `pyqtests`, `pyqall`, `pyqex`, `rv`, `pf`, `nt`, etc.
- Existing shared Topic → Type → Questions flow is implemented through `tl()`, `ls()`, and `ty()`; use these and existing IDs/data rather than creating a duplicate question bank.
- Existing PYQ original HTML papers and Topic-wise PYQ Library are distinct. Keep them distinct.
- Existing MEMO uses `memo-v3.html`, `memo.json`, and existing progress/route behavior. Preserve the full existing MEMO experience; do not edit or replace `memo-v3.html`.
- Existing Home welcome/quote is rendered in `homeBase()`; preserve it verbatim.
- PRE/MAINS and four-section menu previews are static prototypes only. They are not live route integration.
- `AI-HANDOFF.md` and `docs/WEBSITE-IMPROVEMENT-EXECUTION-TRACKER.md` are the durable project handoff sources.

## Dashboard and content behavior required

### Varg 2 PRE
- Preserve all 12 existing syllabus sections.
- Student path: Syllabus → Advanced Maths / Arithmetic Maths → Topic → owner-defined Type → Practice / Test.
- Use the existing PRE question records and current practice/test handlers.

### Varg 2 MAINS
- Show all 20 syllabus units: Mathematics 1–10, Physics 11–15, Chemistry 16–20.
- Student path: Subject → Unit → Topic → owner-defined Type → Practice / Test.
- After every Type, show separate Practice and Test actions using that Type's existing questions.
- Probability remains within Mathematics Unit 8; the separate 2025 Mains paper set remains in PYQ.
- Do not invent, rename, merge, split or assign Type labels. The owner controls Type taxonomy.
- Do not present the preliminary broad 29-Type-to-Unit grouping as verified topic mapping.

### MEMO
- Menu entry must open the complete current MEMO experience, not a reduced replacement.
- Preserve all sections, parts, questions, features, progress behavior and data.
- Keep `memo-v3.html` byte-for-byte unchanged.

### PYQ
- Keep these as distinct working destinations:
  - Topic-wise Questions / PYQ Library
  - FLT Test Teaching
  - FLT Test No Teaching
  - LIVE TEST
  - PYQ Exam Test / original indexed papers
- Include the PDF-provided content only after matching it to the existing source/index; do not invent missing questions or paper links.
- Reuse existing question records; do not duplicate question bodies.

## Safe implementation sequence

1. **Integration shell/navigation:** add the four-section switch/menu to the actual app shell on this preview branch. Preserve the five-item bottom nav, Home quote, language/theme controls and current routes. Menu actions must point to existing routes or explicitly marked not-yet-wired destinations; no dead buttons.
2. **PRE dashboard route:** wire the 12 sections to existing syllabus/topic/type/question routes and verify practice/test behavior.
3. **MAINS dashboard route:** wire all 20 units and subject grouping; connect only verified existing question sources; keep Practice and Test separate after each Type.
4. **MEMO entry:** connect the new menu to the complete existing MEMO route/iframe without changing its source or behavior.
5. **PYQ dashboard:** connect Topic-wise, Teaching FLT, Non-teaching FLT, LIVE TEST and original-paper routes to existing data/functions. Verify PDF/index contents before adding any missing items.
6. **Verification:** inspect each diff, run HTML/JS syntax checks available, test all navigation and existing flows, and record limitations. Do not claim browser/device QA unless actually performed.
7. **Release:** do not merge to main, change Cloudflare Worker configuration, or deploy live until the owner separately approves.

## Explicit preservation rules

- No live deployment or Worker rename without separate approval.
- Preserve Home greeting/quote verbatim.
- Preserve `memo-v3.html` byte-for-byte and keep `memo.json` intact.
- Preserve existing bottom navigation order and routes.
- Keep one consistent theme and UI language.
- No duplicate question bank or question bodies.
- No invented Type labels, unit/topic mappings, question counts or unavailable resources.
- No changes to Supabase schema/data unless a documented requirement is approved.
- Keep the implementation on `feature/integrated-four-section-menu` until its PR/diff and regression checks are reviewed.

## Current checkpoint

- Owner has now explicitly confirmed that all four sections must be integrated into the live website and their topics/content/functions must work from their respective dashboards.
- Implemented in `index.html` on `feature/integrated-four-section-menu`: desktop four-button horizontal navigation; mobile hamburger drawer; route links for PRE, MAINS, complete MEMO, Topic-wise PYQ, FLT Teaching/No Teaching, LIVE TEST and original PYQ papers.
- PRE drawer entries are generated from the existing 12-section syllabus. MAINS drawer entries are generated from the 20-unit metadata and existing `mains.json` Unit labels.
- The existing 29 Maths entries remain under Mathematics Units 1–10. All 29 IDs and 913 question records are preserved. The user-directed display grouping is structural; it does not claim question-level NCERT classification is complete.
- MAINS direct drawer navigation sets `P.varg=3`; PRE navigation sets `P.varg=2`, so existing Practice/Test handlers retain the correct mode.
- PYQ drawer shortcuts use existing routes and category filters; original papers and Topic-wise PYQ remain separate.
- Source-level JavaScript syntax check passed. Source checks confirm 20 unit metadata entries (10 Maths, 5 Physics, 5 Chemistry), 29 unique Maths topic/type IDs and the 913 existing question records.
- No Supabase schema/data, student records, `memo-v3.html`, `memo.json`, root Worker config or Cloudflare deployment was changed.
- Not yet verified: actual browser rendering, Android widths, keyboard/focus behavior, live OAuth, test submission, PYQ file opening and full student regression.
- Next: review the complete branch diff, run browser/device regression from an authorized browser, then merge/deploy only if all checks pass. The owner has requested deployment, but do not describe it as complete until Cloudflare confirms the new version and live smoke tests pass.
