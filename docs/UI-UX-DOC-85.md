# UI/UX Brief / Design System — DOC 85

## 1. Experience goals
- Mobile-first exam portal.
- Fast access to Home, Test, PYQ Exam Test, Revision and Profile.
- Reduce distraction during test attempts.
- Make score, rank, timer, answer state and leaderboard information easy to scan.
- Hindi-first language with familiar English exam labels.

## 2. Current visual baseline (from source)
- Main theme: dark navy/charcoal background (`#0F1117`) with dark card surfaces (`#161A23`).
- Text: white; secondary text: muted gray (`#9CA3AF`).
- Primary accent: indigo/purple; prominent action buttons use orange/amber gradient.
- Status colors: green for correct/success, red for incorrect/error, amber for warning/marked.
- Header: blue gradient; card surfaces use accent borders/gradient treatment.
- Typography: system font stack with Noto Sans Devanagari fallback.
- Controls target a minimum 44px touch height in the base styles.

## 3. Navigation
Current five options:
1. Home
2. Test
3. PYQ EXAM TEST
4. Revision
5. Profile

Standalone Leaderboard nav item is intentionally absent.

## 4. Test-taking UI principles
- Keep question text prominent and readable.
- Keep answer options full-width and touch-friendly.
- Distinguish selected, correct, incorrect and marked-for-review states.
- Keep timer and question palette accessible.
- Confirm before destructive/irreversible actions such as final submission.
- Do not overload the screen with decorative icons or dense cards.

## 5. Weekly leaderboard component
- Top 3: centered podium, with gold/silver/bronze visual distinction and prominent rank numbers.
- Ranks 4–20: readable table with columns Rank No., Student Name, Weekly Total Correct, Weekly Total Time in Test.
- Table header uses cyan/blue; names use high-contrast white; correct totals use gold/yellow; time remains clearly legible.
- Rules/explanation appear below the leaderboard.
- The Home preview and popup share the same leaderboard data source.
- This component remains on Home and before tests; it is not a primary navigation destination.

## 6. Responsive/accessibility checks
- Test at 320px, 360px, 390px and tablet widths.
- Check horizontal table scrolling on small screens.
- Ensure color is not the only indicator of correctness/rank.
- Verify readable contrast in dark and light themes.
- Check focus visibility, keyboard navigation and screen-reader labels for icon-only controls.
- Confirm Devanagari line wrapping and mixed Hindi/English labels.

## 7. UI items pending design QA
- Compare live deployed screen with current source after Cloudflare deploy.
- Verify top/bottom navigation spacing on Android browsers.
- Verify podium and four-column weekly table at common phone widths.
- Review all empty/loading/error states for consistent styling.
