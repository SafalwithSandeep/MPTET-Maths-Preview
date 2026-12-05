# Varg 2 PRE — Advance Maths / Arithmetic Maths Topic-wise HTML Test Requirements

**Status:** Owner-confirmed requirements; this document is the canonical handover note for future AI/developers.
**Branch:** `preview/four-section-hamburger-menu`
**Last confirmed:** 2026-12-05

## 1. Correct location in the website

All the question/test material from the owner's ZIP file must appear **inside the existing Varg 2 PRE dashboard**, in its Advance Maths / Arithmetic Maths area.

Do not create a separate top-level `MOCK-TESTS` menu or dashboard for these materials. The earlier `MOCK-TESTS/` folder scaffold was created in the wrong place conceptually; it is not the student-facing navigation destination and must not be treated as the final integration plan.

The student navigation must follow this hierarchy:

```text
Varg 2 PRE Dashboard
└── Advance Math / Arithmetic Math
    └── Advance Maths
        └── Topic
            ├── Type-wise Practice
            ├── NCERT Based Questions
            └── PYQ
                └── [student selects a folder]
                    └── Type 1 (display the actual type name)
                        ├── Practice
                        └── Test
```

For each topic (including Number System), show the three folders:
1. **Type-wise Practice**
2. **NCERT Based Questions**
3. **PYQ**

When a student opens any one of these folders, show the available Type entries (for example, Type 1 with its real name, Type 2, etc.). Opening a Type must provide two actions: **Practice** and **Test**.

Use the owner's exact topic names/classification and source files. Do not invent or silently rename topic/type labels. If a topic has no source content for a folder, show an honest empty/not-available state; do not fabricate questions.

## 2. Source HTML and test interface — strict requirement

- The ZIP supplied by the owner, **`Varg 2 pre topic all type.zip`**, is the source of the Type-wise HTML tests and their interface.
- Preserve the HTML interface from that ZIP. It is the required reference/implementation, not the Varg 2 Mains 2025 Maths HTML.
- Do **not** use `PYQ-EXAM-TEST/Varg-2-Mains-2025/Maths/Varg2_Mains_2025_Maths_26Apr_Shift2_ESB_CBT.html` as the interface/template for this work.
- Do not redesign, rewrite, convert, or replace the ZIP's HTML interface.
- Keep the ZIP HTML test behavior and markup intact: question rendering, images/HTML, options, option order, answer mapping, explanations/solutions, timer, navigation, and result/review behavior.
- Do not convert these HTML papers to JSON.
- Do not use a different CBT interface just because it exists elsewhere in the repository.

## 3. Folder/content classification

The owner has specified these content groups in the Advance Maths work:
- Number System
- Algebra
- Geometry
- Trigonometry
- Mensuration (2D and 3D)
- Arithmetic Maths and its topic-wise groups

For Number System, Algebra, Geometry, and Trigonometry, retain the three content folders above. Geometry, Algebra, and Trigonometry must include the NCERT-based question folder/content. Mensuration must preserve its 2D and 3D distinction, alongside its applicable NCERT/PYQ material. Arithmetic Maths must retain the owner's topic-wise classification and type-wise practice arrangement.

Previously discussed type counts/classification to preserve as a working reference (verify against the actual ZIP before making or claiming files):
- Number System: 12 types
- Algebra: 15 types
- Geometry: 17 types
- Trigonometry: 9 types
- Arithmetic Maths: 13 topics
- Mensuration: 2D and 3D

The ZIP is the content source of truth. Do not claim a test/type is present until its actual source file has been inspected.

## 4. Existing website behavior and boundaries

- Integrate into the **existing Varg 2 PRE dashboard and its existing topic-wise area**; do not create a parallel student journey.
- Reuse existing website navigation/theme where integration requires it. Keep the existing dark navy/charcoal visual identity and blue/orange accents consistent.
- Keep the existing website's other dashboards, menus, login/admin functions, and unrelated content unchanged.
- Do not edit the Varg 2 Mains 2025 HTML paper or use it as a template.
- Do not delete, overwrite, or silently reclassify existing questions. The owner will remove old type-wise questions from the Admin Panel if needed.
- No Supabase schema/data changes are authorized for this task.
- No deployment/live-site changes are authorized unless the owner explicitly asks.
- Do not edit `index.html`, CSS, JavaScript, dashboard/menu/login/admin, Supabase, or deployment configuration as part of a documentation-only step. Any future application-code changes require a separate explicit approval and a scoped plan.
- Do not move the source ZIP or alter its contents without approval.

## 5. Workflow for future work

1. Locate and inspect the actual ZIP contents. Inventory all HTML files and their topic/type labels; do not rely only on previously discussed counts.
2. Identify the ZIP's own HTML interface and verify how Practice and Test should launch while preserving the original behavior.
3. Map each source HTML to the correct topic and one of the three folders (Type-wise Practice / NCERT Based Questions / PYQ).
4. Prepare the student navigation inside Varg 2 PRE → Advance Math / Arithmetic Math → Advance Maths → Topic → folder → Type → Practice/Test.
5. Keep source HTML intact. If a wrapper/link/manifest is needed, it must launch the original HTML rather than convert its questions or replace its UI.
6. Before implementation, report the file-to-topic mapping and any missing/ambiguous classification to the owner.
7. Make only the approved changes on the preview branch. Verify desktop and mobile behavior. Do not deploy.

## 6. Handover rule for any future AI

Read this document before touching the Advance Maths / Arithmetic Maths work. Treat the hierarchy, ZIP-interface preservation, and no-unapproved-changes boundaries above as owner-confirmed requirements. Do not ask the owner to repeat these decisions. If a necessary source ZIP/file is not accessible in the current session, state that plainly and request that exact file; never guess its contents or substitute the Mains 2025 HTML.

## 7. Current progress / correction

- A previous commit created a `MOCK-TESTS/` folder scaffold, but it was based on a mistaken interpretation of the destination.
- That scaffold does **not** change the correct student-facing requirement: the content belongs inside the existing Varg 2 PRE dashboard's Advance Maths / Arithmetic Maths topic-wise flow.
- The actual ZIP contents have not yet been imported/mapped into the website. No question content has been added by that scaffold.
- This document records the corrected owner instruction so the mistake is not repeated.


## 8. ZIP inspection completed — 2026-12-05

The exact conversation upload `Varg 2 pre  topic all type.zip` was recovered from the upload made at the start of this conversation. It was inspected read-only. The archive contains 170 entries: 150 HTML files and 20 directory entries; no separate image/asset files were found. The HTML papers are self-contained for question images (data URIs); each of the 150 HTML files contains its own `QUESTIONS` array and submit flow. The only repeated external links found were the Safal with Sandeep Telegram link. The source files were not edited.

### Verified HTML inventory by group

| ZIP group | HTML files | Website destination |
|---|---:|---|
| Number System | 12 | Varg 2 PRE → Advance Maths → Number System → Type-wise Practice |
| Algebra | 15 | Varg 2 PRE → Advance Maths → Algebra → Type-wise Practice |
| Geometry | 17 | Varg 2 PRE → Advance Maths → Geometry → Type-wise Practice |
| Trigonometry | 9 | Varg 2 PRE → Advance Maths → Trigonometry → Type-wise Practice |
| Mensuration 2D | 11 | Varg 2 PRE → Advance Maths → Mensuration → 2D |
| Mensuration 3D | 10 | Varg 2 PRE → Advance Maths → Mensuration → 3D |
| Arithmetic Maths | 76 | Varg 2 PRE → Arithmetic Maths → its 13 topic folders → Type-wise Practice |
| **Total** | **150** | |

### Arithmetic Maths — exact ZIP topic folders and Type counts

| ZIP topic folder | Type HTML files |
|---|---:|
| 01 Boat and Stream | 4 |
| 02 Compound Interest | 6 |
| 03 Time and Work | 6 |
| 04 Train | 6 |
| 05 Problems on Age | 5 |
| 06 Profit and Loss | 7 |
| 07 Simple Interest | 6 |
| 08 Time Speed Distance | 6 |
| 09 Percentage | 7 |
| 10 Ratio and Proportion | 7 |
| 11 Average | 6 |
| 12 Mixture and Alligation | 5 |
| 13 Partnership | 5 |
| **Total** | **76** |

Use the ZIP's exact folder and HTML `<title>` labels for displayed topic/type names. Do not silently change the owner's existing six-topic Arithmetic Maths JSON structure or IDs; this ZIP's 13-topic Type-wise HTML collection is an additional, separate student-facing folder collection within the PRE dashboard's Arithmetic Maths area. In particular, do not merge the 13 ZIP topics into the existing six data topics or alter Profit & Loss subtype IDs.

### Original HTML behavior inspection

- All 150 files are complete HTML exam/test pages; they are not JSON question exports.
- Every HTML has its own embedded question data, question images and submit/result behavior.
- No external image assets or sibling asset files are required by the inspected HTML pages.
- No HTML file uses `location.search` or `URLSearchParams` for a Practice/Test mode switch. Therefore do not claim that changing a URL parameter changes the original test behavior. Until a separate owner-approved mode design exists, both dashboard actions must open the original HTML unchanged and must not pretend to provide different modes.

### Classification limitation found in the ZIP

The ZIP supplies Type-wise HTML groups only. It does not contain separate NCERT Based Questions or PYQ HTML collections. Those two folders must remain visible as requested, but their contents must be linked only to already-existing verified website resources; otherwise show an honest empty/not-available state. Do not duplicate the Type-wise HTML papers into NCERT or PYQ.

### Implementation and QA status

- ZIP file recovery and read-only inspection: complete.
- Group-level mapping and all 13 Arithmetic Maths topic/type counts: verified.
- Full file-to-type manifest, including each original filename and HTML title: must be retained/generated as part of the implementation handover before linking files.
- Original HTML upload into this GitHub branch: not yet done.
- Student dashboard folders and working Practice/Test links to these original files: not yet implemented.
- Mobile browser/device QA: not yet performed.
- Supabase and live deployment: unchanged; no changes authorized.

### Mandatory next implementation sequence

1. Place the 150 original HTML files into a dedicated static directory under the existing Varg 2 PRE dashboard content path, preserving each file's bytes and relative path.
2. Generate a manifest mapping each exact original file path to subject/topic/type and its displayed HTML title. Do not infer type labels from numeric order alone where the source title gives a more precise name.
3. Wire the existing PRE dashboard to the new hierarchy and manifest; preserve existing question JSON, section/type IDs, theme and other dashboards.
4. Render Type-wise Practice / NCERT Based Questions / PYQ folders for each requested topic. For NCERT/PYQ, use existing verified sources only; otherwise show unavailable.
5. Link both Practice and Test actions to the original HTML file without rewriting it. Since the source HTML does not expose separate query-string modes, both actions currently launch the same original CBT page.
6. Verify all 150 links resolve, the original HTML opens, and the app has no mobile horizontal overflow or obscured controls. Record desktop/mobile QA evidence.
7. Do not modify Supabase or deploy live unless the owner separately asks.


## 9. Execution handoff — transfer blocker and next action (2026-12-05)

The original ZIP is present in the ChatGPT conversation file store and was inspected locally. The current GitHub connector supports creating/updating UTF-8 text files, but it does not provide a way to upload the locally materialized binary ZIP or its 150 original HTML files into the repository. The GitHub fetch connector is read-only and rejects binary repository downloads. Therefore, do not claim that the HTML files have been committed or that dashboard links are live.

### Current confirmed state
- Original ZIP recovered and inspected: complete.
- Archive inventory: 150 HTML files across the seven groups recorded above.
- Topic-level and Type-count mapping: verified.
- Full source-file transfer to GitHub: blocked pending a binary-capable transfer path.
- Per-file repository manifest: pending source files being transferred; it must use exact ZIP paths and HTML titles, not guessed filenames.
- Dashboard integration, working file links, and mobile/desktop QA: pending; no code changes or deployment made.

### Required next action to unblock implementation
Transfer the already-inspected original ZIP (or extract its original HTML files while preserving paths) into the repository using GitHub's web upload or GitHub Desktop. This is a transfer of the existing archive, not a request to recreate or resend its contents in ChatGPT. Once the files exist in the preview branch, continue immediately:
1. Verify all 150 repository paths against the ZIP inventory.
2. Generate and commit the exact per-file manifest (repository path, group, topic, type number, source HTML title).
3. Add the dashboard folders and links in the existing Varg 2 PRE flow.
4. Verify every source HTML link and run desktop/mobile checks.
5. Record each implementation and QA commit here. Do not touch Supabase or live deployment.
