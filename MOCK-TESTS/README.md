# MOCK-TESTS — HTML Mock Test Library

This is the additive home for new standalone HTML mock tests. Every paper remains a complete HTML file; do not convert its questions to JSON or change the question markup.

## Existing CBT interface inspected
Reference: `PYQ-EXAM-TEST/Varg-2-Mains-2025/Maths/Varg2_Mains_2025_Maths_26Apr_Shift2_ESB_CBT.html`.

The reference paper is a self-contained HTML document with inline CSS/JavaScript, exam configuration (`CFG`) and question records (`QUESTIONS`). It provides:
- Candidate/exam header and countdown timer
- Image/HTML question rendering and four options
- Question palette and answered/visited/review states
- Previous/Next, mark-for-review and submit confirmation
- Result summary and question-wise answer review/solutions

For future papers, preserve the existing CBT interface and the question content format: original question HTML/images, option order, correct-answer index, explanations and metadata. Replace only the paper-specific configuration and content. Keep required image assets alongside the HTML paper with working relative paths.

## Folder map
- `Topic-Wise/`: Number-System, Algebra, Geometry and Trigonometry each have `Type-Wise/`, `NCERT/` and `PYQ/`; Mensuration has `2D/`, `3D/`, `NCERT/` and `PYQ/`.
- `Topic-Wise/Arithmetic-Maths/`: 13 agreed topics, each in its own folder.
- `FLT-Test/Teaching/` and `FLT-Test/No-Teaching/`: separate FLT collections.
- `LIVE-TEST/`: standalone HTML papers for live tests.

Suggested filenames: `Number-System_Type-01.html`, `Geometry_NCERT_01.html`, `Arithmetic_Percentage_Type-01.html`, `FLT_Teaching_01.html`, `Live-Test_01.html`. Each paper stays in its own HTML file; keep its assets in a sibling folder named after the paper.

## Scope and safety
This commit adds folder placeholders and this guide only. It does not create/fabricate questions, convert or move any existing papers, or edit the existing website, JSON question banks, Supabase, admin panel or deployment. Existing `PYQ-EXAM-TEST/` papers remain in their current locations unchanged. Empty folders are ready for owner-approved HTML files.
