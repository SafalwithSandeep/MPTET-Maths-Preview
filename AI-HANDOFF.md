## Owner clarification — Cloudflare Worker name (2026-12-04)

- The correct/current Cloudflare Worker name for the existing website is **`mptet-maths-preview`**.
- **`memo` was the previous/old Worker name**; it is not the current deployment target name.
- The owner has explicitly confirmed this naming in chat. Use `mptet-maths-preview` in current deployment documentation and the root `wrangler.jsonc` configuration.
- The public website URL remains `https://mptet-maths-preview.varg2math.workers.dev/`.
- This clarification updates GitHub source/configuration only. It does **not** authorize or perform a deployment, merge to `main`, change Cloudflare settings, or touch Supabase/student data.
- For isolated branch previews, do **not** deploy using the root config as-is: it now identifies the shared/current Worker. First prepare a separate preview config with a distinct Worker name and verify the approved release workflow. Never point a preview deployment at `mptet-maths-preview`.

## Owner-approved visual consistency and MAINS Type actions (2026-12-04)

- Owner confirmed the menu design direction and requested one consistent colour theme/UI pattern throughout the student website so students are not confused when moving between PRE, MAINS, MEMO and PYQ.
- Keep the existing dark navy/blue/orange visual identity consistent across all sections: same typography hierarchy, card treatment, spacing, navigation states and button language. Section identity may use labels/icons, not unrelated colour themes.
- Varg 2 MAINS student flow: Subject → Unit → Topic → owner-defined Type. Immediately after each Type, show two distinct actions: **Practice** and **Test**. Both must use that same Type's existing question records; Practice is for untimed/learning-oriented solving and Test is a test-mode attempt with submission/result flow, subject to existing app capabilities.
- Do not invent or assign Type names. Keep the owner's Type taxonomy unchanged. Do not duplicate question records or create disconnected demo question banks.
- Updated previews/four-section-hamburger-menu-preview.html on branch preview/four-section-hamburger-menu, commit 205f518c1e11db0ce649c10c86e6776b23780db8. The MAINS detail panel now shows separate Practice and Test buttons after an owner-defined Type placeholder; buttons explicitly state that real routes are not wired in this static mockup.
- This remains design-only. No live index.html, question data, MEMO files, database, Worker or deployment changed. Next: owner reviews the full student-view preview; only after approval plan source implementation on a preview branch.

## MEMO menu clarification (2026-12-04)

- Owner clarified that opening MEMO from the new hamburger menu must retain the **entire existing MEMO dropdown/content**, not replace it with a simplified list of Saved Notes / Revision / Important Questions.
- Current app source uses the full MEMO experience via `memo-v3.html`, loads its data from `memo.json`, and has existing MEMO progress rendering/route logic in `index.html`. Preserve all existing content, sections, parts, questions, features and progress behavior byte-for-byte where applicable.
- Updated the menu prototype to make MEMO a doorway into the full existing MEMO experience. This prototype is still not wired to the real iframe/routes and is not deployed.

## Four-section hamburger menu preview (2026-12-04)

- Added interactive static preview: `previews/four-section-hamburger-menu-preview.html`.
- Dedicated branch: `preview/four-section-hamburger-menu`; preview commit: `e28a52ce901e27ad86de4ceb3a951099930a11f7`.
- Proposed top-level hamburger menu has exactly four expandable sections: `Varg 2 PRE`, `Varg 2 MAINS`, `MEMO`, `PYQ`.
- PRE flow reflects owner's handwritten sitemap: Syllabus → Advanced Maths / Arithmetic Maths → Topic → owner-defined Type → Practice / Test. Arithmetic examples include Percentage, Profit & Loss, SI/CI, Ratio & Proportion, Mixture & Alligation, Partnership, Average, Age, Time & Work, Pipes & Cistern, Speed/Distance, Boat & Stream, Train. Advanced Maths examples include Number System, Algebra, Geometry, Trigonometry, Mensuration, Quadratic and Statistics.
- MAINS submenu reflects 20-unit grouping: Mathematics Units 1–10, Physics 11–15, Chemistry 16–20; intended flow Unit → Topic → Type → Practice/Test.
- MEMO includes saved notes/revision list/important questions as proposed navigation.
- PYQ includes Topic-wise PYQ, MPTET 2018/2023, MPST 2025, FLT Teaching and FLT Non-teaching as proposed categories. Verify actual data availability before connecting.
- Preview is responsive and interactive (hamburger opens drawer, four sections expand, items update a flow panel). It is a static mockup, not wired to real routes/data and is not deployed/live.
- Based on uploaded `site map acche se karna hai.pdf` (pages 1–3). No existing application source, question bank, memo data or live website changed.
- Owner review required before source implementation. Preserve existing five bottom-navigation destinations unless owner approves a change. Do not invent/assign Type labels; owner retains taxonomy authority.


## Technical audit — current app baseline (2026-12-04)

- Read-only audit saved at `docs/TECHNICAL-AUDIT-2026-12-04.md`.
- Current `main/index.html` (554 lines; blob `1742ba0c9df935f7da7a0eb789b9ad66d5060e80`) has the existing top selector/header, fixed five-destination bottom nav, and shared `tl()/ls()/ty()` flow.
- No hamburger/drawer or dedicated PRE/MAINS dashboard routes were found in the current app source. The PRE/MAINS dashboard is only a static, unconnected HTML preview at `previews/pre-mains-dashboard-preview.html`.
- Existing PYQ Exam Test and Topic-wise PYQ destinations remain separate. Topic notes exist, but a standalone Notes/PDF library/reader was not verified.
- PR #2 (new-tab indexed PYQ tests) remains open, draft and unmerged; its recorded Cloudflare preview deployment is for commit `1c79d61` only.
- Wrangler discrepancy remains: `wrangler.jsonc` says `memo`, while prior deployment records/docs name `mptet-maths-preview`. Do not deploy or rename until owner/release workflow confirms.
- Audit was documentation/source inspection only: no app code, question data, Supabase, Cloudflare or live site changed. No current browser/device QA or current deployment provenance was verified.
- Next: owner review of dashboard preview, then one scoped source change at a time on a preview branch; inspect diff, run checks, update tracker and this handoff. Keep all existing owner constraints.


r.

## Mains 29 Maths Types — NCERT topic audit (2026-12-03)
- Read-only inspection of `mains.json` completed. Source blob SHA: `64cf036cd5c966f0bc156ff0340cecc6c9a5e814`.
- Current inventory: 29 types, 913 question records.
- 339 records have no question-level `topic` metadata. By type, the largest gaps are mn-C1 (207), mn-C5 (49), mn-C2 (44), mn-C11 (30), mn-C20 (9).
- 750 records have blank `q` text; check image-backed assets/source before classifying them as incomplete.
- Several topic values are broad category labels (e.g. Algebra, Geometry, Mensuration, Calculus) rather than precise NCERT subtopics.
- Eleven types have at least one broad/category-level topic label; eleven types currently have zero question records. Preserve all types and records.
- Full type-wise inventory, topic values, counts, findings and next review order: `docs/MAINS-29-TYPES-NCERT-TOPIC-AUDIT.md`.
- No source JSON, app code, Supabase, Cloudflare, or deployed site was changed.
- Next: compare existing topic labels and image-backed/no-topic questions against NCERT chapter/subtopic references, beginning with mn-C1, mn-C2 and mn-C5. Produce proposed mappings only; obtain owner approval before source edits.

## C1 Number Systems focused audit (2026-12-03)
- Read-only audit saved at `docs/MAINS-C1-NUMBER-SYSTEMS-NCERT-AUDIT.md` (commit `dbb35a288feb2bcde8e0a068c308d51def6f9d07`).
- `mn-C1` has 273 records: 59 tagged “संख्या पद्धति, विभाज्यता व स्थानीय मान”, 7 tagged “घातांक, करणी व मानक रूप”, and 207 with no topic metadata.
- The 66 tagged records are MPTET Varg 2 PRE 2023 image-backed records; the 207 untagged records are older MPTET 2018 image-backed records. Their question text fields are blank, with image paths populated. Actual images have not yet been visually inspected.
- Historical NCERT Class IX Number Systems chapter is a useful provisional reference, but topic-level alignment cannot be certified until image questions are reviewed. A proposed topic taxonomy is documented; nothing was applied to source data.
- No app/source JSON/Supabase/Cloudflare/deployment changes.
- Next: inspect accessible image assets for representative C1 questions by batch and validate existing topic assignments; if images are not retrievable in this environment, document that limitation rather than guess. Then proceed to C2 Polynomials.


## C2 Polynomials preliminary audit and revised order (2026-12-03)
- Preliminary audit saved at `docs/MAINS-C2-POLYNOMIALS-PRELIMINARY-AUDIT.md` (commit `9294001cbe62bd0b39c79534f87ff7e0cc515142`).
- `mn-C2` has 185 records: बहुपद 68; बीजीय सर्वसमिकाएँ व गुणनखंड 53; broad “गणित · Algebra” 20; no topic metadata 44.
- Source distribution: MPTET 2018 = 44; MPTET Varg 2 PRE 2023 = 121; MPESB Varg 2 MAINS 2025 = 20 (4 on 26 Apr, 11 on 27 Apr, 5 on 28 Apr).
- All 185 have blank `q` text and image paths. GitHub connector binary-decode failure prevented direct WebP inspection; no question-level mapping was guessed or applied.
- Owner-directed revised sequence: audit Varg 2 PRE question sets first to establish a consistent NCERT-aligned Topic → Type taxonomy from actual question patterns; then apply the same naming/structure to Mains C1/C2 and remaining types.
- Preserve all records and existing type IDs. Do not modify source JSON, website, Supabase, Cloudflare, or deployment until questions are visually/readably verified and owner approves.


## Varg 2 PRE 2023 Topic → Type audit (2026-12-03)
- Read-only audit saved at `docs/VARG2-PRE-2023-TOPIC-TYPE-AUDIT.md` (commit `8322bf97df9e93a43d737c916455dea8579323d6`).
- Sources inspected: `exams.json`, `syllabus.json`, `PYQ-EXAM-TEST/exam-index.json`, and five original Varg 2 PRE 2023 Maths CBT HTML files.
- Each original CBT HTML contains 150 questions with 120 Maths questions; across five shifts this is 600 Maths question slots.
- `exams.json` contains 598 PRE 2023 records: 08 May Shift 1 = 120; 08 May Shift 2 = 118; 09 May Shift 1 = 120; 09 May Shift 2 = 120; 10 May Shift 1 = 120. Reconcile the two missing catalogue records in 08 May Shift 2 before any data edits.
- Existing `exams.json` PRE 2023 has 20 topic labels. Counts and mapping to current PRE sections are documented in the audit.
- Proposed shared taxonomy convention: Topic = coherent syllabus/chapter concept; Type = repeatable question pattern/method. Each question maps to one primary Topic and one Type; pair Hindi/English labels.
- Existing topic labels are only an initial grouping; no claim that all 598 have verified Type-level classification. Continue question-by-question review before assigning final Types.
- Next: audit PRE topic examples/types, reconcile shift discrepancy, compare PRE 2018 groupings, then freeze common Topic → Type format. Apply that validated format to Mains later.
- Documentation only. No question JSON, syllabus, HTML, app code, database, Cloudflare or deployment changes.


## PRE 2023 question/solution readability review (Phase 2, 2026-12-03)
- Added `docs/VARG2-PRE-2023-CANDIDATE-TYPE-PATTERNS.md` (commit `1ce870f1185f7004eacaf86855088a32ff638355`).
- Parsed the embedded question arrays from all five original PRE 2023 CBT HTML files: 600 Mathematics entries (120 per shift).
- All 600 Mathematics entries have populated readable `sol` fields; 559 have question HTML longer than 25 characters after basic tag stripping.
- The separate `exams.json` catalogue still has 598 image-backed records. The original HTML question codes have not yet been reliably cross-linked to catalogue `m23-...` IDs. Do not assign Type labels or write back catalogue data until this mapping is verified.
- Candidate Type patterns documented for Polynomials, Algebraic Identities & Factorisation, Quadratic Equations, and Linear Equations. They are proposals derived from readable solutions, not final classifications/counts.
- Next: establish a reliable HTML-question ↔ catalogue-image-ID join; then classify one Topic at a time and compare PRE 2018 before freezing the common taxonomy.
- Documentation only; no source question data, site, database or deployment changed.


## PRE 2023 — Type-wise question bank storage plan (2026-12-03)
- Owner approved keeping the full Topic → Type → Questions work in GitHub so it can be found together later and handed off to another AI.
- First dataset: all five original Varg 2 PRE 2023 Maths CBT HTML shifts (600 Maths slots).
- Each source question has a stable original CBT code in the HTML, e.g. `Q.14 · MATH · 2703324`, plus question HTML, answer index and solution HTML. Use this original source code together with the exact source HTML path as the primary identity for Type-wise records.
- Do not assume CBT question order maps to `exams.json` IDs (`m23-...`). The catalogue is grouped by topic and the Shift 2 catalogue count is 118 while the original CBT contains 120 Maths slots. Link a catalogue ID only when verified from actual content/image; never infer by sequence.
- Planned single organized GitHub structure:
  - `docs/VARG2-PRE-2023-TOPIC-TYPE-AUDIT.md` — source/count/topic audit.
  - `docs/VARG2-PRE-2023-CANDIDATE-TYPE-PATTERNS.md` — candidate Type patterns and examples.
  - `docs/VARG2-PRE-2023-TYPEWISE-QUESTION-BANK.md` — master index, Topic → Type taxonomy, review status and links to per-topic records.
  - `data/pyq/varg2-pre-2023/` — final machine-readable Topic/Type question records, organized by Topic (after verification).
- Final Type-wise record should preserve: exam, date, shift, source HTML path, original question code, question HTML/text (including image-backed content where feasible), options, correct answer, solution HTML/text, final Hindi/English Topic and Type labels, and verification status. Keep the original CBT HTML unchanged.
- Review and classify one Topic at a time. Only verified questions receive final Type assignments; uncertain/image-dependent items stay marked pending rather than being guessed.
- After PRE taxonomy is stable, apply the same format to Mains. Preserve source IDs and avoid duplicate copies.
- No website, app, `exams.json`, CBT HTML, Supabase, Cloudflare, or deployment changes are authorized by this documentation plan.


## Owner decision — Type labels will be assigned by the owner (2026-12-03)
- Owner clarified: they will create/choose the question Types themselves. Assistant must not independently finalize, rename, merge, split, or assign Types.
- Assistant's role in the next phase: prepare a clean, editable Topic-wise question working set from the original PRE 2023 CBT source, preserving source path, date, shift, original question code, question/options, answer and solution. Keep the Type field empty for the owner to fill.
- Do not use the earlier candidate Type list as final taxonomy; it is only reference material and must not be applied automatically.
- Once the owner supplies Type labels/assignments, help organize and save those exact labels and question mappings in GitHub.
- Next step: prepare the first editable Topic-wise working sheet/data file, with blank Type fields, and verify each question against its original CBT source. Continue one Topic at a time.


## Website Improvement Execution — active work (2026-12-03)

The owner has explicitly directed that the following six website/student-usability workstreams be completed one at a time, with every step documented in GitHub: (1) final mobile menu, (2) separate PRE/MAINS entry dashboards, (3) shared Topic → Type → Questions flow, (4) PYQ dropdown/folders, (5) Notes/PDF library, (6) full student usability review. Do not divert into unrelated question extraction/type classification, bitmap, leaderboard redesign or Supabase tasks.

Binding rules: preserve Home welcome/quote exactly; preserve memo-v3.html byte-for-byte; retain dark navy/charcoal and blue/orange identity; desktop horizontal menu; mobile hamburger plus exact existing bottom nav Home, Test, PYQ EXAM TEST, Revision, Profile; PRE and MAINS separate dashboards; reuse existing question data and tl()/ls()/ty() flow; keep PYQ Exam Test and Topic-wise PYQ Library distinct; no duplicate question records; do not promise browser screenshot prevention; no live deployment without separate owner approval. Application-source changes must use a preview branch. After each step inspect diff, run available checks, and update both the tracker and AI-HANDOFF.

Execution tracker: docs/WEBSITE-IMPROVEMENT-EXECUTION-TRACKER.md

Step 1 (mobile menu design) is complete as a design specification only: docs/MOBILE-MENU-FINAL-DESIGN.md. Source implementation and device QA are pending.

Step 2 (PRE/MAINS dashboard structure) is complete as a specification only: docs/PRE-MAINS-DASHBOARD-FINAL-STRUCTURE.md. PRE uses the existing 12 syllabus sections. MAINS keeps the existing 29-type mains group separate from the 9-type Probability pbq group. The separate 2025 Mains past-paper set remains separate. Counts must be computed from fully loaded runtime data, not hardcoded. Dashboard cards reuse existing IDs and topic/type/question routes. No source/data/database/live changes have been made for Steps 1–2. Next action: create a non-destructive standalone HTML preview for PRE and MAINS dashboards and request owner review before any source implementation.


Step 2 dashboard visual preview is now available at previews/pre-mains-dashboard-preview.html (commit 7ecf777fcf7e6d209c82ce048d06774aa6f1616b). This is a standalone static mockup only: PRE/MAINS tab switch, PRE 12 section cards, and separate MAINS syllabus, Probability and 2025 paper groups. Cards are not wired to live routes; counts are not runtime-computed. Owner visual review is required before a separate preview-branch source implementation. Tracker updated in commit 4935e0f2c1d32fd4359b31c383315204494ad76c.


## MPTST 2025 MAINS — corrected 20-unit dashboard flow (2026-12-03)
- Owner reasserted that the previously supplied MPTST 2025 Mains syllabus and earlier discussion require all 20 Units to appear in the dashboard.
- Binding subject split: Mathematics Units 1–10; Physics Units 11–15; Chemistry Units 16–20.
- Canonical spec: docs/MPTST-2025-20-UNIT-DASHBOARD-FLOW.md. It records the recovered headings for all 20 units, maps existing mains.json IDs mn-C1–mn-C29 only to Maths Units 1–10, and specifies Subject → Unit → Topic → Type → Questions.
- Topic-level actions: Practice, Test, Notes and topic-linked PYQ only where the real source/destination is verified. Reuse existing data/functions; do not duplicate question records. User chooses Type labels; assistant must not independently rename/merge/split/assign Types.
- Probability belongs inside Maths Unit 8. pbq.json may be linked there as a separate data source; do not show it as a separate top-level syllabus subject or copy records.
- v2m.json (MPESB Varg 2 Mains 2025 papers) stays in the separate PYQ/original-paper destination, not among the 20 syllabus units. PYQ Exam Test and Topic-wise PYQ Library remain distinct.
- Physics/Chemistry units must be visible even where their practice data is not yet verified. Do not invent question banks, topics, counts or resource availability.
- Updated files: docs/MPTST-2025-20-UNIT-DASHBOARD-FLOW.md; docs/MPTST-2025-MAINS-20-UNIT-MAPPING.md; docs/PRE-MAINS-DASHBOARD-FINAL-STRUCTURE.md; previews/pre-mains-dashboard-preview.html; docs/WEBSITE-IMPROVEMENT-EXECUTION-TRACKER.md.
- Preview is static only and not connected to live routes. No application source, question JSON, Supabase, Cloudflare or live site was changed. Step 2 still needs owner visual review before source implementation on a preview branch.
- Source qualification: accessible corroborating PDF is hosted in 2025 but its footer names the 2024 rulebook. The exact original owner-supplied MPTST 2025 PDF is not currently retrievable from Library; do not claim the edition identity is fully verified.


## Correction — detailed Mains topic classification is NOT complete (2026-12-03)
- The 29 mains.json Types have only a preliminary broad Unit grouping (C1→U1, C2–C4→U2, C5–C9→U3, C10–C12→U4, C13–C14→U5, C15–C16→U6, C17–C19→U7, C20–C22→U8, C23–C28→U9, C29→U10).
- This is not a verified topic-wise classification. The user's earlier topic-placement rules and detailed NCERT/topic matching still need to be recovered/checked before calling it final or implementing it.
- Do not create, rename, merge, split, or move Types/questions on the basis of the preliminary grouping alone. User retains final authority over Type decisions.
- Canonical doc updated to make this explicit: docs/MPTST-2025-20-UNIT-DASHBOARD-FLOW.md.
- Shared-bank rule remains: reuse question records with exam/subject/topic/type/source/year/shift mapping; never duplicate question bodies.


## Owner approval — proceed with actual four-section website integration (2026-12-04)

- Owner explicitly approved integrating **Varg 2 PRE, Varg 2 MAINS, MEMO and PYQ** into the actual website. Each must have its own dashboard; students can switch dashboards and open the corresponding topics, content and working functions.
- This authorizes preview-branch implementation only. It does **not** authorize merging to `main`, changing Cloudflare Worker configuration, or deploying the live website.
- Canonical implementation plan: `docs/FOUR-SECTION-LIVE-INTEGRATION-PLAN.md`.
- Execution log updated: `docs/WEBSITE-IMPROVEMENT-EXECUTION-TRACKER.md`.
- Latest documentation checkpoint commit: `a34d3361f8280afb78f286c72b2cef9e7438843d` on `preview/four-section-hamburger-menu` (plan file created immediately before it).
- Actual `index.html` inspection confirms this is a single-page app. It already has a PRE/MAINS/MEMO selector, the exact five-item bottom navigation, `VW` route registry, reusable `tl()/ls()/ty()` topic/type flow, separate PYQ Exam Test and Topic-wise PYQ routes, and MEMO integration through `memo-v3.html` / `memo.json`.
- The four-section menu and PRE/MAINS dashboard pages currently available are static previews only; actual app navigation/dashboard integration has not yet been coded.
- Preserve existing Home welcome/quote verbatim; keep the five bottom navigation destinations; preserve `memo-v3.html` byte-for-byte and all MEMO data/features/progress; reuse existing question records and Type IDs; never invent Type labels or unverified topic mappings; maintain the same dark navy/blue/orange theme.
- No app source, question data, Supabase, Cloudflare or live deployment was changed in this approval/documentation checkpoint.
- **Exact next action for the next session:** implement the four-section navigation in the real app shell on `preview/four-section-hamburger-menu` only. Wire menu actions to existing routes safely; do not leave dead buttons. Inspect the diff and run available syntax/static checks. Then implement PRE dashboard, MAINS 20-unit dashboard, MEMO entry and PYQ dashboard in separate verified steps. Update this handoff and tracker after every step.


## Progress update — actual four-section switcher committed (2026-12-04)

- Implemented the first real integration step in `index.html` on `preview/four-section-hamburger-menu`.
- Four dashboard switcher buttons now render below the header: VARG 2 PRE, VARG 2 MAINS, MƎMO and PYQ. Active dashboard state is highlighted; layout adapts to narrow mobile widths and uses existing theme CSS variables.
- PRE/MAINS update the existing `P.varg` mode and route to Home; MEMO opens the existing MEMO popup/iframe; PYQ opens the existing `pyqtests` route. Existing header controls and five-item bottom navigation remain in place.
- JavaScript parse check passed for the inline app script. Commit: `dc42b14cab7bd1b251371174b4e9c85f2ff97ae6`.
- Tracker checkpoint commit: `d7622614b66fa4f11ed7aa297ddeb55340cebf6b`.
- Important scope: this is only the navigation shell. It does not yet deliver the fully redesigned PRE/MAINS dashboards or all requested PYQ modes (Topic-wise, FLT Teaching, FLT No Teaching, LIVE TEST). Do not describe those as complete.
- No live deployment, main merge, Worker changes, Supabase schema/data changes, question edits or MEMO source edits.
- **Next exact task:** build the actual PRE dashboard using existing 12-section syllabus data and existing topic/type/question/practice/test handlers; preserve existing data IDs. Validate and commit it, then update tracker and handoff.


## Progress update — PRE dashboard and MAINS topic actions (2026-12-04)

- Added a real `preDashboard` route from the verified `syllabus.json` Varg 2 data. It shows the 12 PRE syllabus sections; selecting a section opens its Topics/Types with both Practice and Test actions, using existing question IDs and `startP()` / `startT()`.
- PRE dashboard switch now opens this route.
- MAINS switch opens the existing MAINS Practice listing. For MAINS (`P.varg==3`), each Type now shows separate Practice and Test buttons, both wired to existing handlers.
- JavaScript parse validation passed. Application commit: `d60468a85243212543770307cd628a555bc1786e`. Tracker commit: `aa70558fb6b58da62028323f96f7033e7473f93e`.
- **Important source mismatch:** actual `mains.json` contains 29 Maths chapter/topic entries; `pbq.json` contains 9 Probability types; `science.json` is labelled “MPESB Varg 3 Mains 2025 · Science” and contains 21 types. This does not verify the requested Varg 2 20-unit grouping (Maths 1–10, Physics 11–15, Chemistry 16–20). Do not relabel Varg 3 Science as Varg 2 Physics/Chemistry or invent a 20-unit mapping. Ask owner for the correct source/index before restructuring.
- Next task: audit PYQ data and routes to map Topic-wise Questions, FLT Test Teaching, FLT Test No Teaching, LIVE TEST and original indexed papers to existing verified content. No dead controls.


## Progress update — PYQ dashboard and FLT upload support (2026-12-04)

- Added `pyqDashboard` and wired the top PYQ switch to it.
- Dashboard destinations: Topic-wise Questions (`pyqall` / `EX`), FLT Teaching (`flt-teaching`), FLT No Teaching (`flt-no-teaching`), active LIVE TEST records (`LV` / `startLive()`), and Original PYQ Exam Papers (`pyqtests` / indexed HTML files).
- Admin HTML-test upload selector now supports the two FLT categories. The existing HTML-test player/storage flow is reused.
- Empty FLT/Live lists show an explicit not-yet-available message. The presence of FLT content in Supabase has not been verified; do not claim those tests are already uploaded.
- JavaScript syntax validation passed. Application commits: `48c4aff208f87a41a96571f68d6ce593019dacd9`, `649f4659ecc7d27cc4b2fbcc3f0dcff0a7e42627`. Tracker commit: `0a14f93c6cdd3c05a8a0300ebdbb2eddcdabfbc1`.
- Next: verify existing MEMO menu/data behavior; perform browser/mobile preview QA if available; reconcile the requested 20-unit MAINS structure with current source files before any regrouping. Keep all work on preview branch and do not deploy.


## Latest verification checkpoint (2026-12-04)

- Corrected the four-section switcher so the PYQ tab is the sole active tab while on any PYQ route.
- Re-fetched final `index.html`; full inline JavaScript parse passed. Static checks confirm all new routes are registered and FLT upload categories exist.
- MEMO iframe reference remains present; neither `memo-v3.html` nor `memo.json` was edited.
- Application commit: `547acaf4b4117d5f2fa012b9f62ec2e9ea738bc7`. Tracker update commit: `b3193d288105030b80fad20292ca7cfcc9a3da50`.
- No live browser/device testing or actual Supabase FLT inventory verification has been done. Do not claim visual QA or that FLT papers are uploaded.
- Next session should start by reading this file and `docs/WEBSITE-IMPROVEMENT-EXECUTION-TRACKER.md`, then resolve MAINS source/unit mapping and test the preview in browser/mobile before any production release.


## Owner supplied exact Varg 2 MAINS syllabus — 2026-12-04
- Owner supplied detailed syllabus coverage for all 20 Units, including topic/chapter headings and subtopics.
- Canonical saved source: docs/VARG2-MAINS-20-UNIT-SYLLABUS-OWNER-SUPPLIED.md.
- Confirmed split: Mathematics Units 1–10; Physics Units 11–15; Chemistry Units 16–20.
- Supplied coverage lists are syllabus subtopics, not permission to invent/rename/assign Types.
- Reuse existing mains.json Maths Type IDs and question records only where mapping is supported. Probability remains inside Unit 8 and may link to existing pbq.json without copying questions.
- Physics/Chemistry units must appear even if their Varg 2 question banks are not populated. Do not relabel science.json (Varg 3 Science) as Varg 2 Physics/Chemistry.
- Next coding task: MAINS Subject → Unit → syllabus Topic → existing Type → separate Practice/Test dashboard on this preview branch. Preserve existing routes/data/theme. No merge/deploy without separate approval.


## MAINS 20-unit dashboard — first implementation checkpoint (2026-12-04)
- Added real application routes mainsDashboard and mainsUnit to index.html and wired the Varg 2 MAINS dashboard switch to mainsDashboard.
- Dashboard displays Mathematics Units 1–10, Physics Units 11–15 and Chemistry Units 16–20 using the owner-confirmed grouping. Maths units reuse the existing mains section Types filtered by their existing Unit labels. Unit 8 also links the existing Probability pbq types without duplicating question records.
- Physics/Chemistry unit pages display their syllabus topic headings and explicitly state that verified Varg 2 question banks are not yet available; no Varg 3 science data was relabelled.
- Each available Maths Type uses the existing ty() renderer, which provides separate Practice and Test actions using the same existing Type ID/question records.
- Exact detailed syllabus coverage remains saved in docs/VARG2-MAINS-20-UNIT-SYLLABUS-OWNER-SUPPLIED.md. The first UI pass currently displays chapter/topic headings; the full subtopic coverage is not yet expanded in the UI.
- Static inline JavaScript parse validation passed after this change. Browser/device functional QA is still pending. Preview branch only; no merge/deploy.


## Owner-selected Main Home Dashboard — first implementation (2026-12-04)

- Owner selected **Option 1 — Main Home Dashboard**: retain the existing Home welcome/quote and place four clear dashboard cards directly below it.
- Added four responsive Home cards: Varg 2 PRE → `preDashboard`; Varg 2 MAINS → `mainsDashboard`; MEMO → existing `memoPop()`/MEMO experience; PYQ → `pyqDashboard`.
- Cards use the existing navy/blue/orange theme tokens and consistent typography/button treatment; compact-screen CSS keeps a two-column layout with tighter spacing.
- The existing Home greeting/quote, target/progress/leaderboard/history areas, header controls, four-section switcher, and exact five-item bottom navigation remain in place. No question data, MEMO source/data, Supabase, Worker or deployment changes.
- Validation: inline JavaScript parse passed; static checks confirmed all four cards and their routes, existing greeting, bottom navigation and MEMO source reference. Browser/mobile visual QA has not yet been performed.
- Application commit: `ee2c7025731284f4ffb944989dd3b8c73d5c5642` on `preview/four-section-hamburger-menu`.
- Next: inspect the rendered Home/dashboard and menu at mobile and desktop sizes, then refine spacing/visual hierarchy and verify dashboard switching/navigation. Keep preview-only; no merge/deploy approval is implied.


### 2026-12-04 — Navigation source audit after Main Home Dashboard
- Re-fetched the latest `index.html` from `preview/four-section-hamburger-menu` (blob `b7c19a7e0564a69678265ee859c287f2f1675cc0`).
- **Static checks passed:** one inline app script parses; all inspected dashboard and bottom-navigation routes are registered; all four Home cards and their switch targets are present; exact five-item bottom navigation is preserved; mobile breakpoint and shared theme variables are present.
- **Browser QA remains blocked/not performed:** the preview Worker URL listed in README could not be opened with the available browser viewer. The Worker URL is not evidence that the current GitHub preview branch is deployed. No Android/desktop visual check, click-through, console check, Supabase live-content check or deployment was performed.
- Next: create/obtain an isolated preview build for this branch through the approved owner release workflow, then run mobile (360/393/430 px) and desktop click-through tests. Do not deploy to the shared Worker or merge to main without explicit approval; resolve the documented Wrangler/Worker-name mismatch first.


## PRE NCERT bank mapping audit — 2026-12-05

- Read-only re-inspection of current Preview sources: `ncert.json`, `varg2-pre-catalog.json`, and `index.html`.
- Current `ncert.json` contains 606 records across seven groups: Real Numbers 101; Polynomials + Linear Equations 133; Coordinate Geometry 56; Trigonometry 78; Quadratic Equations 31; AP/GP/HP 140; Probability 67.
- Current Geometry NCERT mapping is only Coordinate Geometry (56). Keep its label explicit; it is not the full Geometry bank.
- Current Mensuration 2D/3D have no dedicated NCERT arrays; all Arithmetic topics currently have no separate verified NCERT set.
- Owner-provided new groups are recorded in `docs/PRE-NCERT-BANK-MAPPING-AUDIT-2026-12-05.md`: Mensuration six groups (225 owner-stated questions) and Geometry five additional groups plus Coordinate Geometry (236 owner-stated total). Those counts have not been verified against actual records.
- The recursive repository tree contains no separate NCERT data files for these requested groups; the `MOCK-TESTS/Topic-Wise` NCERT folders are placeholders.
- Do not wire new Practice/Test buttons to empty arrays or map mixed banks to specific topics. Next: locate/receive actual question-bank data, verify per-group record counts and answer/solution fields, then add exact mappings and test the existing Practice/Test handlers.
- Audit commit: `b7310c5998645acccfb019f0889a88610fc21715`.
- No app code, question JSON, Supabase, Cloudflare, student data or deployment was changed.


## Profit & Loss Supabase target identification — 2026-12-05

- Read-only inspection of live Supabase metadata and `custom_questions` was performed before considering the owner's approved old Profit & Loss Type 1–22 deletion.
- `custom_type_defs` returned no rows. `custom_types` currently contains id 1 = `varg2-s01` / Number System / Type VIII; ids 2 and 3 are MP ASI / ASI paper under `extra`.
- `custom_questions` has 50 actual rows, all `ty='c1'`, IDs 2–51. Their source labels are Practice (45), KVS 2013 (4), CDS 2013 (1). They are not identified as Profit & Loss.
- **No deletion performed.** Do not delete `c1`; it is associated with Number System Type VIII metadata, not old Profit & Loss Types 1–22.
- Detailed evidence and next identification steps: `docs/PROFIT-LOSS-SUPABASE-RECORD-IDENTIFICATION-2026-12-05.md`.
- Next: locate the authoritative Supabase mapping for the old P&L IDs; match exact target IDs/section and confirm the count before any destructive SQL. Preserve all unrelated records and student results.
- No database rows/schema/policies/functions/storage, app code or deployment changed.


## 2026-12-05 — Latest PRE question integration checkpoint
- Preview-only: Geometry PYQ 61 and Mensuration PYQ 99 existing Varg 2 PRE records are connected to the catalog's Practice/Test flow.
- The integration uses explicit topic labels and unique question IDs; it does not reclassify NCERT, Practice Sheet, or Mains banks.
- Full repository audit and details: `docs/PRE-EXISTING-QUESTION-INTEGRATION-2026-12-05.md`.
- Current requested NCERT additions (Geometry 236, Mensuration 225) are not present as verified arrays in the repo. Keep unavailable rather than fabricate.
- Inline script syntax check passed. Browser QA still pending. No Supabase/Main/Live changes.


## 2026-12-05 — Final Maths Dashboard plan checkpoint
- Owner's final Maths Dashboard plan is tracked in `docs/FINAL-MATHS-DASHBOARD-PLAN-STATUS-2026-12-05.md`.
- Verified 6 Advance subjects, 13 Arithmetic topics, 150 unique HTML paths; all 150 exist in Preview branch tree.
- NCERT mapping correction: Algebra now combines existing Polynomials + Linear Equations (133) and Quadratic Equations (31) = 164 unique questions. Number System 101, Coordinate Geometry 56 (separate), Trigonometry 78 remain mapped. Geometry syllabus NCERT (180) and Mensuration NCERT (225) are not available in verified source data.
- All inline JavaScript in `index.html` parses successfully. No actual desktop/mobile browser QA was available; do not claim runtime QA complete.
- Remaining work is four phases: verified missing bank acquisition + remaining PYQ mapping; desktop/mobile browser QA; read-only Supabase audit and safe P&L record identification; owner approval then Main merge/Live deployment.
- No Supabase write, Main merge, Worker deploy, Live change, student data mutation, or P&L deletion.


## Preview release checkpoint (2026-12-05)
- Read-only Supabase audit completed for active project `mptet-mock`; all 10 listed public tables have RLS enabled. No Supabase schema/data change is currently required for the dashboard preview. Warnings and release gates are recorded in `docs/PREVIEW-RELEASE-READINESS-SUPABASE-AUDIT-2026-12-05.md`.
- Isolated preview config is `wrangler.preview.jsonc` → `mptet-maths-dashboard-preview`; root config remains `mptet-maths-preview` (shared/current Worker).
- Preview deploy not performed: Cloudflare Worker-list authorization was declined, so no Worker mutation/retry occurred. No preview URL is confirmed.
- Actual laptop/mobile browser QA remains pending. Once authorized Preview is deployed, test there first; do not merge/deploy Main/Live without explicit owner approval.
- No Supabase writes, student-data mutation, Main merge or Live deployment.


## Persistent VARG 2 PRE UI session handoff — 2026-12-05

- Owner requested that the ongoing VARG 2 PRE UI work, decisions and conversation requirements be saved continuously so a new chat/AI can resume without asking the owner to repeat settled instructions.
- Focused canonical log created: `docs/VARG2-PRE-UI-UPDATE-SESSION-LOG.md`. New sessions working on this task must read it first, then this `AI-HANDOFF.md` and `docs/WEBSITE-IMPROVEMENT-EXECUTION-TRACKER.md`.
- The focused log records the repository/branch, confirmed catalog counts (150 original HTML paths: 74 Advance Maths + 76 Arithmetic), known UI findings (filename-derived Type labels; Type-wise row currently shows Original CBT action), partial NCERT/PYQ availability, preservation rules, current status and next actions.
- Two required reference PDFs are still unavailable in Library and have not been inspected: `test open karne ka sahi tareekha.pdf` and `ye look aana chahiye.pdf` (previously noted important UI pages 5–11). Owner was asked to upload both again.
- For each meaningful future discussion/decision or implementation checkpoint, append a dated decision/status entry to the focused log and update this handoff plus the execution tracker. Save actionable decision summaries; do not claim a verbatim chat transcript archive.
- Current PRE UI task remains audit-first. No application code/question data changes, Supabase changes, main merge, Worker deployment or live-site changes were made for this documentation checkpoint.
- Exact documentation commit for the focused log: `2ab83ce490d8620e2591d0ade12dc7c8bf958dff`.


## Professional VARG 2 PRE UI concept — 2026-12-05
- Owner asked to continue the existing work and focus on a professional layout/UI.
- New interactive standalone concept: `previews/varg2-pre-professional-ui-preview.html` (commits `ee9dc8b19805fb7ba277e75a17e4e19f95d1206b`, corrected catalog names/counts in `97a9a88f2dea2c749e93d07db9f8e21d351bb136`). Open it from GitHub to review the responsive PRE dashboard, Advance/Arithmetic cards, subject/topic layout, resource cards and Type action rows.
- Uses verified catalog inventory and a consistent navy/blue visual system with orange Practice and teal Test buttons. Arithmetic topic names/counts are taken from `varg2-pre-catalog.json`.
- It is a static interactive design concept only: Practice/Test actions are not wired; Type labels await checking original HTML titles; NCERT/PYQ buttons do not assert missing data exists. Do not describe this as integrated into the live app.
- Two reference PDFs remain unavailable in this chat/library search; concept uses already documented requirements and verified repository data. Ask for the PDFs only if exact PDF matching is required; meanwhile continue source-title/test-flow audit.
- No app source, question data, Supabase, main branch, Worker or live deployment changed. Browser/mobile QA not performed.
- Next: owner visual review, then source-title and test-flow verification, followed by approved scoped app-source styling work.


## 2026-12-05 — UI direction confirmed: retain the existing website layout
- Owner explicitly confirmed that the earlier website UI/layout should remain; a new/replacement UI is unnecessary.
- Treat the current website's existing layout, theme, menu, cards and visual language as authoritative. Do not redesign VARG 2 PRE or introduce the standalone professional concept as a replacement.
- `previews/varg2-pre-professional-ui-preview.html` remains exploratory only and is not the target implementation. Future changes should be minimal additions to the existing PRE screens, preserving consistency with the rest of the website.
- Do not change VARG 2 MAINS, VARG 3 MAINS, question/source data, Supabase, main branch, shared Worker or Live deployment without the required separate approval.
- Next: continue source/title/route verification and plan only the minimum PRE additions that fit the existing UI.


## 2026-12-05 — One consistent website UI requirement and references inspected
- Owner confirmed all VARG 2 PRE screens/actions must match the existing website: same typography/text, theme/colors, cards, spacing, buttons, click/active states, navigation and mobile behavior. No parallel/replacement design system.
- Reopened both reference PDFs from the current conversation: `test open karne ka sahi tareekha.pdf` (3 pages) and `ye look aana chahiye.pdf` (pages 5–11). They are now available for source-grounded implementation; do not keep stating they are missing.
- Read-only `index.html` inspection identified the existing design tokens: `--bg #0F1117`, `--cd #161A23`, `--tx #fff`, `--mu #9CA3AF`, `--pr #4F46E5`, `--ok #22C55E`, `--bad #EF4444`, `--wn #F59E0B`, `--bd #262c3a`, with existing light-theme overrides. Typography is system / Noto Sans Devanagari, 16px/1.55; standard buttons use inherited font, 12px radius, 10px 12px padding, 44px minimum height; `.cd` cards use existing 14px radius and padding. Reuse these existing CSS variables/classes, not duplicated hardcoded styles.
- Existing PRE render functions already use `.cd`, `.mu`, `.g2`, `.p`, `.w`; preserve and standardize on these site components. Avoid new inline color systems or unrelated styling.
- Next: verify PDF-defined test-opening flow and original CBT source titles/routes, then make narrowly scoped changes inside the existing PRE UI only. No app source changed in this documentation checkpoint; no Supabase, question data, other dashboards, main merge, Worker or Live deployment.


## 2026-12-05 — PRE catalog and test-flow audit checkpoint
- Both PDFs are now available and reopened. The folder-map reference confirms 6 Advance subjects, 13 Arithmetic topics, and separately preserved legacy PRE sections; it shows Type-wise Original CBT and NCERT subtopic organization.
- Catalog audit: 74 Advance + 76 Arithmetic = 150 original HTML paths. Coordinate Geometry has 0 original CBT files; Geometry 17, Algebra 15, Mensuration 21, Trigonometry 9, Number System 12; Arithmetic 13 topics / 76 files.
- Current Type-wise catalog rows expose only “Original CBT खोलें”. Type labels are filename-derived; inspect embedded HTML titles/headings before changing labels.
- Existing handlers start question-bank Practice/Test: preStartNcertGroup, preStartResource, startPL, startTest. Timed Test requires Google login and supports resume/progress/results. Reuse the existing engine; no parallel test engine.
- Arithmetic has no separately verified NCERT/PYQ mapping in preResourceData; Advance mappings are partial. Do not fabricate data/actions/counts. The scanned test-opening PDF OCR is partially unclear, so inspect original CBT pages and verify the exact interaction before wiring Type actions.
- No app/source/question/Supabase/dashboard/main/Worker/Live changes; no browser/device QA claimed. Next: inspect original CBT HTML titles/interaction models, then implement only verified PRE-only additions in the existing website UI.


## 2026-12-05 — Owner-confirmed UI-only scope and continuity checkpoint

- Owner reconfirmed that the active task is **only to correct/improve the existing website UI**, preserve the same familiar website layout/theme/fonts/buttons and save each UI type as a clearly named HTML file.
- Permanent resume instructions and step tracker created at [docs/PROJECT-CONTINUITY-UI-TRACKER.md](./docs/PROJECT-CONTINUITY-UI-TRACKER.md). Any AI resuming after a memory/chat reset must read this tracker first, then AGENTS.md, this handoff, PROJECT-STATUS.md, BUILD-PLAN.md and relevant source files.
- Working branch remains `preview/four-section-hamburger-menu`. Commit: `852589ec4fbefd2b0d6207ec7aa19ef8902c882f` (continuity tracker only).
- Current first active step: audit the existing app UI/source of truth in root `index.html` and full MEMO implementation `memo-v3.html`; map existing styles, routes, controls and behaviors before changing any UI. Existing files under `previews/` are prototypes and are not proof of live integration.
- Scope boundaries: no Supabase/backend/auth/admin/test-engine/question-bank changes; no deleting or simplifying MEMO; no Cloudflare changes, merge to main or deployment. Keep all work in the preview branch and commit each meaningful step.
- No app UI/source file was changed in this checkpoint. No browser/device QA or live deployment verification is claimed.


## 2026-12-05 — Existing UI source audit completed
- Detailed current screen/source map committed at [docs/UI-SOURCE-MAP.md](./docs/UI-SOURCE-MAP.md); permanent task tracker is [docs/PROJECT-CONTINUITY-UI-TRACKER.md](./docs/PROJECT-CONTINUITY-UI-TRACKER.md).
- Inspected current branch `index.html` (760 lines; blob `244291d7216dd3fa7adff676bdfa27c71acdd47b`) and `memo-v3.html` (220 lines; blob `48578ba392b244bfc277334ff37043f25dca7471`).
- Current app already renders four dashboard destinations (PRE, MAINS, MEMO, PYQ) in `#dashnav`, plus the five-item bottom nav. The separate hamburger HTML remains a standalone prototype, not wired to app routes.
- Existing PRE, MAINS and PYQ route functions exist in `index.html`; MEMO opens the full `memo-v3.html` page through iframe/modal. MAINS Mathematics uses existing Type IDs and shared Practice/Test handlers; Physics/Chemistry question banks are not verified. PYQ dashboard reads FLT categories from HTML-test metadata and Live Test from active published tests.
- Existing visual tokens/components are documented in UI-SOURCE-MAP.md. The complete CSS cascade includes later gradient overrides; do not redesign or assume the first variable block alone defines final appearance.
- Step 1 source audit is DONE; step 2 visual comparison with approved HTML references is IN PROGRESS. No app source changed, no browser/device QA claimed, and no Supabase/Cloudflare/live deployment change made.


## 2026-12-05 — PRE preview theme alignment
- First UI preview correction committed: `previews/varg2-pre-professional-ui-preview.html`, commit `1920c51185e112d83f5e0c22a90f847a2b045391`.
- Matched the current app's dark charcoal/purple/orange/green palette, system/Noto Devanagari typography, compact cards/buttons, four dashboard tabs and five bottom-navigation labels.
- Static source checks passed (CSS brace balance and section/script tag counts). No browser/device QA was run; this is still a standalone preview, not connected to the app's real routes/test engine.
- Tracker and source map updated. Next: visually review this PRE preview against the actual site, then align MAINS, PYQ and MEMO previews one at a time using the same established app design. Do not redesign the app or change backend/data.


## 2026-12-05 — Owner narrowed UI work to MAINS and PYQ
- Owner explicitly instructed: fix MAINS UI and PYQ UI; **do not modify MEMO**, because its existing UI is already correct. Leave `memo-v3.html`, `memo.json`, MEMO routes and styles untouched.
- MAINS preview `previews/pre-mains-dashboard-preview.html` aligned with app theme and responsive card styling (commit `6b2c8b5c2947330b4a5712b049a9e92f429733ef`). Source inspection confirms `mainsDashboard` → `mainsUnit` preserves 20 Units and existing Type IDs. In MAINS mode `P.varg==3`, existing `ty(t,'pr')` renders both Practice and Test buttons, using `startP` and `startT`.
- PYQ preview `previews/pyq-dashboard-preview.html` aligned with app theme; four requested main sections are Topic-wise Questions, FLT Teaching, FLT No Teaching and LIVE TEST. Advance/Arithmetic Maths appear inside Topic-wise Questions. Existing Original PYQ Exam Papers remains available as an additional destination. Commits `b338051deba146eeff0c15febf5b1ff726c3ad67` and `d6c32b27f19c6141dec99a8a76993dc0e9712601`.
- Actual `index.html` PYQ dashboard received a responsive card grid (two columns on wider screens, one column below 520px); original category data, test cards, handlers and navigation are preserved. Commit `4264f2bd13a258a43a9d4e592db43bcd1675330a`.
- No browser/device rendering or interaction QA has been performed. No question data, Supabase, auth, test engine, MEMO, Cloudflare or live deployment changes. Continue with responsive and click-path QA; do not deploy or merge without owner approval.


## 2026-12-05 — Mobile responsive source checks
- MAINS preview touch targets: general buttons now have 44px minimum height; 700px header breakpoint and 480px one-column cards are present. Commit `fea80b903b5f7a2fe43083573dc8358ba4052dcd`.
- PYQ preview action/back controls now have 44px minimum height; search input is 44px; category/paper/topic grids collapse to one column at 700px. Commit `e2522146606fe863ad66b64096d51413fe50eade`.
- Static source checks verified category click handlers and app route handlers, existing MAINS Practice/Test actions, CSS brace/script tag balance and responsive CSS. This is **not** a real rendered mobile test: browser runtime could not load GitHub connector files. Still required: inspect at 320/360/390px and desktop and click/tap every route on a real browser/device.
- MAINS HTML preview remains a static visual reference; Unit cards are not wired to app routes. Actual MAINS Practice/Test actions remain in root `index.html`. MEMO unchanged.


## 2026-12-05 — PRE Type cards / source-title mapping

Owner direction: show every Type card for the selected Varg 2 PRE Advance Maths topic together in one responsive grid (no separate screens or pagination). The existing 150-file catalog remains grouped as 74 Advance Maths HTML files across six subjects and 76 Arithmetic Maths files across 13 topics. Type/Class display labels are read from each original HTML file's `<title>`; source filenames are fallback only. Original HTML launch, NCERT/PYQ navigation, and existing source data are preserved. Static JavaScript syntax check passed; rendered mobile/desktop QA remains pending. MEMO, MAINS, PYQ, Supabase, authentication, test engine and production deployment were not changed.


## 2026-12-05 — PRE layout corrected to match owner reference PDFs

- Owner clarified the previous Type grid was not the requested design. Reference checked: `ye look aana chahiye.pdf` pages 7–10 and `test open karne ka sahi tareekha.pdf` pages 1–3.
- Updated root `index.html`: Type-wise entries now appear as one continuous vertical list, with each complete original Type name on the left and its `Original CBT खोलें` action alongside it, matching the supplied PRE Type-list reference. No separate Type pages or pagination.
- Complete Type labels are extracted from each original HTML `<title>`; subject prefix and question-count suffix are removed while the actual Type/Class name is retained. Example source titles verified: Algebra Type 1 `व्युत्क्रम फलन — मूल प्रश्न`; Geometry Type 1 `बिंदु, रेखा, कोणों के प्रकार एवं घड़ी के कोण`; Arithmetic Boat & Stream Type 1 `शांत जल व धारा की चाल ज्ञात करना`.
- NCERT subtopics remain together in a single vertical list, each with separate Practice and Test buttons, matching the supplied NCERT screenshot. Existing subject/topic catalog, original CBT launch, NCERT/PYQ handlers, colors/theme and navigation are retained.
- Static inline JavaScript syntax check passed and CSS braces balance. Real browser/mobile rendering and tap QA are still pending. MEMO UI, MAINS, PYQ data, question data, test engine, Supabase, auth, Cloudflare and production deployment were not changed.
- Latest `index.html` commits: `c159ac7c32cf32dddd12dd425b10748fdce0e1ca` (layout) and `fa0fdc8fcce52fe0f28ee0ff256ec3579c04aa27` (handler escape correction). Continue on this branch; do not deploy without explicit owner approval.
