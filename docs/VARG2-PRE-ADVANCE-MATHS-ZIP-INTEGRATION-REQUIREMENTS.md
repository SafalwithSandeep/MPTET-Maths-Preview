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
