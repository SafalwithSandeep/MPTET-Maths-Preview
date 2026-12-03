# Mobile Menu — Final Design Specification

Date: 2026-12-03
Status: Step 1 design decision recorded; preview/source implementation is a later step in the approved execution sequence.

## Design goal

Help students reach the right study area in as few clear taps as possible, without changing the established site identity or removing familiar navigation.

## Desktop navigation

Use a horizontal menu in the existing top header area. Keep the logo/site title, current Varg 2 PRE / Varg 2 MAINS / MEMO selector, language control and theme control available. Menu destinations, in this order:

1. Home — direct route to Home.
2. Test — dropdown with Practice, Test, Varg 2 PRE, Varg 2 MAINS.
3. PYQ — dropdown with PYQ Exam Test, Topic-wise PYQ Library, Advance Maths PYQ.
4. Notes/PDF — standalone Notes/PDF Library entry.
5. Revision — direct route to existing Revision.
6. Profile — direct route to existing Profile.

The Test dropdown must not create duplicate question flows. PRE and MAINS open their own dashboard entry pages; their topic cards continue into the existing Topic → Type → Questions flow. Practice/Test mode remains available through existing topic/type actions.

The PYQ dropdown must keep two distinct experiences visually separate:
- PYQ Exam Test: original exam/shift HTML papers.
- Topic-wise PYQ Library: existing question library and topic/exam grouping.

Advance Maths PYQ is a shortcut into the relevant existing PYQ library records, not a copied question bank. Only show topic links when matching records and a correct filter destination are verified.

## Mobile navigation

Keep the existing five-item fixed bottom navigation exactly as it is:

- Home
- Test
- PYQ EXAM TEST
- Revision
- Profile

Add a hamburger control in the top header. Tapping it opens a vertical drawer from the side, with a dimmed backdrop. The drawer contains the wider navigation structure:

- Home
- Test (expandable): Practice, Test, Varg 2 PRE, Varg 2 MAINS
- PYQ (expandable): PYQ Exam Test, Topic-wise PYQ Library, Advance Maths PYQ
- Notes/PDF
- Revision
- Profile

The hamburger drawer supplements the bottom navigation; it does not replace, reorder, rename or duplicate the five bottom items. The drawer must not cover or block the bottom navigation. Reserve safe spacing for the device bottom inset.

## Interaction rules

- Drawer opens only after an explicit hamburger tap; do not auto-open it.
- Tapping the backdrop or close control closes it.
- Selecting a destination closes the drawer before navigating.
- Expandable groups start collapsed; only one group needs to be expanded at a time to reduce clutter.
- Show a clear active destination and expanded-group state.
- Prevent background page scrolling while the drawer is open.
- Keep drawer content independently scrollable on short screens.
- Use a visible close control and an accessible name for the hamburger.
- Support keyboard focus, Escape-to-close, visible focus indication and logical focus return to the hamburger.
- Use readable Hindi/English labels, adequate contrast and touch targets around 44 CSS px or larger.
- Do not place the drawer over an active test in a way that blocks the question palette, timer or submit controls; if a test is active, navigation away must preserve the existing resume behavior.

## Visual rules

- Preserve the current dark navy/charcoal base and blue/orange identity.
- Use restrained surfaces and clear spacing; avoid adding a new unrelated color system.
- Use simple consistent icons only when they improve recognition; every icon must retain a text label.
- Active states should be clear but not overly bright or visually noisy.
- Keep menu typography and row spacing comfortable on narrow Android screens.

## Acceptance checklist

- [ ] Desktop horizontal menu fits common laptop widths without hiding the logo, selector or utility controls.
- [ ] Test and PYQ dropdowns open, close and navigate correctly.
- [ ] Mobile hamburger opens a vertical drawer and the backdrop closes it.
- [ ] Bottom navigation remains exactly Home, Test, PYQ EXAM TEST, Revision, Profile.
- [ ] Drawer does not obscure bottom navigation or active test controls.
- [ ] PRE and MAINS destinations are separate dashboard entry points.
- [ ] PYQ Exam Test and Topic-wise Library remain distinct.
- [ ] Keyboard, focus, Escape and screen-reader labels work.
- [ ] Home welcome/quote and memo-v3.html remain byte-for-byte unchanged.

## Change boundary

This document finalizes the design decision only. It does not change index.html, application source, live website, Supabase, Cloudflare or deployment. Source implementation must occur in a separate preview branch and be verified before any deployment decision.
