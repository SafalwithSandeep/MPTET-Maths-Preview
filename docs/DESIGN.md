# Design System — Safal with Sandeep

**Baseline:** 2026-12-02  
**Source:** current `index.html`, existing UI brief and owner-approved decisions.

## 1. Design goals
- Mobile-first exam experience with low distraction during tests.
- Hindi-first labels, familiar exam terminology and clear English where useful.
- Strong information hierarchy: question, options, timer, navigation, result and rank.
- Use color to reinforce meaning, not as the only indicator.

## 2. Current visual language
- Page background: dark navy/charcoal (source baseline `#0F1117`).
- Card surfaces: dark charcoal (source baseline `#161A23`).
- Main text: white; secondary text: muted gray (source baseline `#9CA3AF`).
- Primary accent: indigo/purple; key action buttons use orange/amber treatment.
- Status: green for correct/success, red for incorrect/error, amber for warning/marked.
- Header uses a blue gradient; cards use accent borders/treatments.
- System font stack with Noto Sans Devanagari fallback.
- Base controls target at least 44px touch height.

These are observed source values; do not assume every screen currently uses them consistently.

## 3. Navigation
Keep exactly: Home, Test, PYQ EXAM TEST, Revision, Profile. The standalone Leaderboard tab remains intentionally absent.

## 4. Test-taking components
- Make question text prominent and readable.
- Use full-width, touch-friendly answer options.
- Clearly distinguish selected, correct, incorrect and marked-for-review states with more than color alone.
- Keep timer and question palette easy to reach.
- Confirm before final submission or other irreversible actions.
- Avoid unnecessary decorative icons and dense cards.

## 5. Weekly leaderboard
- Top 3 podium centered, visually distinct with gold/silver/bronze.
- Ranks 4–20 in a high-contrast table.
- Required columns: Rank No., Student Name, Weekly Total Correct, Weekly Total Time in Test.
- Header may use cyan/blue; student names white; correct totals gold/yellow; time must remain legible.
- Keep the explanation/rules below the leaderboard.
- Home preview and pre-test popup use the same data source.
- Maintain the previously agreed popup on every Home visit and before each new test.

## 6. Responsive and accessibility QA
Check at 320px, 360px, 390px and tablet widths. Verify:
- no clipped controls or unintended horizontal page overflow;
- table can scroll horizontally on narrow screens;
- readable contrast in all supported themes;
- keyboard focus and logical tab order;
- accessible labels for icon-only controls;
- Hindi/Devanagari wrapping and mixed Hindi-English labels;
- status is not communicated by color alone.

## 7. Design change rules
- Preserve the five-item navigation and agreed leaderboard placement.
- Keep table headings, time column and student names easy to scan.
- Prefer small scoped UI changes over broad redesigns.
- Do not alter working test interaction patterns without regression testing.
- Compare live UI with the committed source before claiming visual QA is complete.

## 8. Pending
Live screenshots, device-based visual QA, accessibility audit and consistency review across all screens remain pending.
