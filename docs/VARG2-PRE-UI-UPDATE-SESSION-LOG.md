# VARG 2 PRE UI Update — Persistent Session Log

Last updated: 2026-12-05
Repository: `SafalwithSandeep/MPTET-Maths-Preview`
Working branch: `preview/four-section-hamburger-menu`
Purpose: A new chat or AI assistant must be able to resume this UI work from GitHub without asking the owner to repeat settled requirements.

## How future sessions must use this file

1. Read this file first, then `AI-HANDOFF.md`, `docs/WEBSITE-IMPROVEMENT-EXECUTION-TRACKER.md`, and the linked audit/spec files.
2. Treat owner decisions and preservation rules below as binding. Do not silently reinterpret or replace them.
3. Before every scoped change, inspect the current branch and exact source files; never assume an earlier commit is still the branch head.
4. After every meaningful discussion/decision or implementation checkpoint, append a dated entry here and update both `AI-HANDOFF.md` and the execution tracker. Record exact files, commit SHA, checks, limitations, and next action.
5. Keep a decision history. Correct mistakes with a dated correction; do not erase earlier context.
6. Save decision summaries and actionable requirements, not a claim that the entire chat transcript is mirrored verbatim. If the owner provides a new PDF/image/file, record its exact filename and what was verified from it.
7. Never deploy, merge to `main`, modify the shared Worker, or change Supabase unless the owner separately and explicitly authorizes that exact action.

## Current task — VARG 2 PRE UI consistency and Type names

The owner wants the VARG 2 PRE UI updated while preserving the actual question sources and existing site behavior. The owner also asked that the UI-update file and the decisions from conversations continue to be saved so switching chats/AI does not require repeating instructions.

### Confirmed repository baseline

- Repository: `SafalwithSandeep/MPTET-Maths-Preview`
- Working branch: `preview/four-section-hamburger-menu`
- Current app source: `index.html`
- PRE catalog: `varg2-pre-catalog.json`
- Existing project handoff: `AI-HANDOFF.md`
- Existing execution tracker: `docs/WEBSITE-IMPROVEMENT-EXECUTION-TRACKER.md`
- Existing UI preview files include `previews/pre-mains-dashboard-preview.html` and `previews/four-section-hamburger-menu-preview.html`.
- The branch already has a dedicated PRE dashboard and PRE topic/catalog flow. Do not assume that all requested PRE NCERT/PYQ banks are present merely because a folder or button exists.

### Current read-only PRE catalog findings (2026-12-05)

- Catalog reports 150 original HTML source files.
- Advance Maths: Algebra 15; Geometry 17; Mensuration 21; Trigonometry 9; Coordinate Geometry 0; Other Advance Maths / Number System 12.
- Arithmetic Maths: 13 topics, 76 original CBT files.
- Total: 150 source HTML paths.
- Existing UI currently derives Type display labels from filenames by removing `.html`, replacing underscores with spaces, and normalizing whitespace. This may not match the real Type Name embedded in the original HTML.
- Existing Type-wise rows currently expose an `Original CBT खोलें` action. Do not assume separate Practice and Test actions are correctly implemented for every original HTML Type until the actual source/requirements are checked.
- Existing NCERT/PYQ mappings are partial. The current code returns no verified NCERT/PYQ set for Arithmetic Maths. Do not connect empty or unrelated data to make buttons appear functional.
- A previous source audit found existing NCERT groups and topic mapping limitations. See `docs/PRE-NCERT-BANK-MAPPING-AUDIT-2026-12-05.md`, `docs/PRE-EXISTING-QUESTION-INTEGRATION-2026-12-05.md`, and `docs/FINAL-MATHS-DASHBOARD-PLAN-STATUS-2026-12-05.md`.

### Owner requirements to preserve during this UI task

- Use one consistent existing dark navy/blue theme and visual language across dashboards; do not introduce unrelated themes.
- Keep cards, typography, spacing, navigation states and action styling consistent. The prior requested direction uses orange for Practice/Open actions and teal for Test actions, subject to the supplied UI reference.
- Keep the UI responsive on mobile and desktop.
- Use the actual Type Names from original HTML/CBT source, not invented names or filename slugs. Verify titles from the original files before changing labels.
- Preserve original CBT HTML files, question data, source paths, IDs and mappings. Do not delete source question files.
- Keep NCERT, PYQ and Type-wise sources clearly separated and only show counts/actions backed by verified data.
- Keep VARG 2 PRE separate from VARG 2 MAINS and VARG 3 MAINS.
- Do not modify VARG 2 MAINS or unrelated dashboards as part of this PRE UI task.
- Do not change Supabase schema, auth, policies or student data for a UI-only task.
- Do not duplicate question records.
- Do not merge to `main` or deploy until the owner has reviewed and separately approved the release.

### Required reference files — not yet available to inspect in this session

The owner previously referenced these two PDFs and they are required to finish the exact visual/functional comparison:

1. `test open karne ka sahi tareekha.pdf` — expected test-opening/interaction behavior.
2. `ye look aana chahiye.pdf` — expected UI appearance; pages 5–11 were previously identified as important.

A Library search did not locate these PDFs. The owner was asked to upload both again. Do not claim their contents have been inspected. Once uploaded, inspect the actual PDFs and record page-specific requirements here.

## Current status

<badge>Audit in progress</badge> (status text for humans; not a live system indicator)

- Repository and current PRE source have been inspected read-only.
- A preliminary audit found filename-derived Type labels and a single Original CBT action in the current Type-wise UI.
- NCERT/PYQ availability and route behavior still need source-by-source verification against the two PDFs.
- No application code or question data has been changed for this UI task.
- No Supabase change, main merge, Worker deployment or live-site change has been made for this UI task.
- Browser/mobile QA is not complete and must not be claimed.

## Required next actions

1. Owner uploads the two reference PDFs again.
2. Inspect both PDFs page by page, especially UI reference pages 5–11, and add exact page-based findings to this log.
3. Audit all 150 original HTML files for their actual embedded Type Names/titles and confirm each path remains intact.
4. Build a source-to-UI mapping audit for every PRE subject/topic: Type Name, original HTML path, question count if verified, Practice/Test route, NCERT mapping, PYQ mapping, and verification status.
5. Present the audit and proposed UI changes to the owner before implementation.
6. After owner approval, make one scoped change on this preview branch, inspect the diff, run static/syntax checks, and update this log + AI-HANDOFF + tracker.
7. Arrange isolated preview/browser QA only through the approved preview process. Never point preview deployment at the shared Worker.

## Dated conversation and decision log

### 2026-12-05 — Owner requests persistent cross-chat handoff

- Owner requested that the UI update file and the decisions/instructions from the ongoing conversation be saved continuously, so changing chats or AI assistants does not require repeating instructions or redoing changes.
- Decision: this file is the focused VARG 2 PRE UI session log. `AI-HANDOFF.md` remains the overall project handoff, and `docs/WEBSITE-IMPROVEMENT-EXECUTION-TRACKER.md` remains the overall work tracker.
- For every meaningful checkpoint, update all three documents with the same current status and exact commit reference.
- This stores durable decision summaries and work state; it is not a verbatim archive of every chat message.
- No application source, question data, Supabase, Cloudflare, main branch or live deployment was changed by this documentation checkpoint.


### 2026-12-05 — Professional PRE UI concept created
- Owner instructed to resume the existing PRE work and focus on a professional, polished layout/UI.
- Re-inspected the current branch `index.html`, `varg2-pre-catalog.json`, and final Maths dashboard audit. Existing app PRE views are functional source-level routes but use basic card/row presentation; Type labels are still filename-derived and Type-wise rows expose Original CBT rather than verified Practice/Test app actions.
- Created standalone interactive responsive UI concept: `previews/varg2-pre-professional-ui-preview.html`. It demonstrates the PRE dashboard, Advance/Arithmetic selection, subject/topic cards, resource choices and Type action layout, using the existing dark navy/blue identity with orange Practice and teal Test styling.
- Preview uses verified inventory counts: 6 Advance subjects, 13 Arithmetic topics, 150 original HTML paths, 76 Arithmetic HTML files. Arithmetic names/counts were copied from the current catalog (Boat and Stream 4; Compound Interest 6; Time and Work 6; Train 6; Problems on Age 5; Profit and Loss 7; Simple Interest 6; Time-Speed-Distance 6; Percentage 7; Ratio and Proportion 7; Average 6; Mixture and Alligation 5; Partnership 5).
- The preview deliberately labels Type names as pending source-title verification and clearly marks Practice/Test actions as illustrative/not wired. It does not invent the original Type names, fabricate question-bank availability, or claim integration with the live app.
- The two previously referenced PDFs are still not found in the available conversation/Library search. The current design concept therefore uses the already-recorded owner requirements and verified repository data, not a claim of PDF-based visual matching.
- Preview commit: `ee9dc8b19805fb7ba277e75a17e4e19f95d1206b`; arithmetic catalog correction commit: `97a9a88f2dea2c749e93d07db9f8e21d351bb136`.
- No application `index.html`, question data, original CBT file, Supabase, main branch, Cloudflare Worker or live deployment was changed. Browser/device QA is not complete.
- Next: owner reviews this UI concept; then verify original embedded Type titles and test-opening behavior, and only then implement the approved visual layer in app source on this preview branch.


### 2026-12-05 — Owner confirms existing website UI should be retained
- Owner clarified that a new/replacement UI is not required. Continue with the existing website's established layout, navigation, visual language, theme, spacing and component patterns.
- Do not treat `previews/varg2-pre-professional-ui-preview.html` as the target design or integrate it as a replacement. Keep it only as a non-authoritative exploratory reference; the existing live-site UI is the source of truth.
- Future VARG 2 PRE work should make only the minimum necessary additions/adjustments inside the existing PRE screens so new functions fit naturally into the old website layout. No redesign, no new visual system, and no changes to other dashboards.
- Preserve all prior restrictions: source HTML/question data, Supabase, other dashboards and live deployment remain protected; no production deploy without separate explicit approval.
- Next: inspect the existing `index.html` PRE screens and map verified Practice/Test/NCERT/PYQ behavior onto those existing components; validate source Type Names and routes before changing app code.


### 2026-12-05 — UI consistency confirmed; reference PDFs now inspected
- Owner confirmed the target is one consistent UI matching the existing website: same text/font, theme, colors, buttons, click/active behavior, cards, spacing, menu and responsive layout.
- Both previously referenced PDFs are now present in the current conversation and were reopened: `test open karne ka sahi tareekha.pdf` (3 pages; inspected as page images) and `ye look aana chahiye.pdf` (pages 5–11 inspected as page images). Treat them as additional owner references, while the existing website's own styles/components remain the primary design source of truth.
- Read-only inspection of current `index.html` confirms the established tokens/components: dark background `#0F1117`, card `#161A23`, text `#fff`, muted text `#9CA3AF`, primary `#4F46E5`, success `#22C55E`, danger `#EF4444`, warning `#F59E0B`, border `#262c3a`; light theme overrides already exist. Body uses system / Noto Sans Devanagari, 16px/1.55; buttons use inherited font, 12px radius, 10px 12px padding and 44px minimum height; cards use existing `.cd` styling, 14px radius and 14px padding. Preserve the actual stylesheet/classes rather than hardcoding a parallel design system.
- Existing PRE functions (`preDashboard`, `preAdvance`, `preArithmetic`, `preCatalogTopic`) already render with site classes such as `.cd`, `.mu`, `.g2`, `.p`, `.w`; future changes should reuse these conventions and remove one-off inline colors/styles where they conflict with the global theme.
- No app source changed in this checkpoint. Next: extract/verify the exact interaction flow shown in the test-opening PDF and reference pages, then audit the original HTML title/route mappings; make only minimal changes in existing PRE screens. No other dashboards, question data, Supabase, main, Worker or Live changes.


### 2026-12-05 — PRE catalog and test-flow audit checkpoint
- Reopened both owner PDFs from this conversation. The folder-map reference confirms VARG 2 PRE Dashboard; Advance Maths with 6 subjects (Geometry, Algebra, Trigonometry, Mensuration 2D, Mensuration 3D, Number System); Arithmetic Maths with 13 topics; and legacy PRE syllabus sections kept separately. It illustrates the Type-wise Original CBT list and NCERT subtopic question-bank view.
- Catalog audit confirms 74 Advance + 76 Arithmetic = 150 original HTML paths. Coordinate Geometry currently has 0 original CBT files; Geometry 17, Algebra 15, Mensuration 21, Trigonometry 9, Number System 12. Arithmetic has 13 topics / 76 files.
- Existing app already has question-bank Practice/Test handlers: preStartNcertGroup, preStartResource, startPL and startTest. The existing timed Test engine requires Google login and supports resume/progress/results. Reuse it; do not create another engine.
- Current PRE catalog Type-wise rows expose only “Original CBT खोलें”, which opens the original HTML in a new tab. The scanned 3-page “test open karne ka sahi tareekha.pdf” has partially unclear text; do not invent Type-specific question-bank mappings or wire unsupported actions until the original HTML files and exact PDF interaction are verified.
- preResourceData currently returns no separately verified NCERT/PYQ data for Arithmetic. Advance mappings are partial. Keep honest availability messaging; verify each mapping before showing counts/actions.
- Type labels still come from filenames via preFileTitle; embedded HTML titles/headings remain to be checked. No source HTML was changed.
- Read-only audit only: no app source, catalog, question data, Supabase, other dashboards, main, Worker or Live deployment changed. No browser/device QA claimed.
- Next: inspect representative original CBT HTML title and interaction model across the catalog; then propose minimal PRE-only changes using existing UI and test engine.
