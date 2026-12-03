# Navigation Preview — Approved Review Notes

Date: 2026-12-03
Repository: SafalwithSandeep/MPTET-Maths-Preview
Branch: main

## Owner feedback

- Existing homepage welcome text is already correct and must remain unchanged.
- Existing homepage quote is already correct and must remain unchanged.
- The remaining navigation preview layout and proposed structure are approved to continue to the next planning stage.
- The existing MEMO preview file must be preserved exactly as it is. Do not edit, replace, rename, delete, or merge it as part of navigation work.

## Approved navigation direction

### Desktop
- Use a horizontal menu at the top.
- Keep the existing dark theme and blue/orange visual identity.
- Main menu sections: Home, Test, PYQ, Notes/PDF, Revision, Profile.

### Mobile
- Keep the hamburger menu at the top.
- Keep the existing five-item bottom navigation: Home, Test, PYQ EXAM TEST, Revision, Profile.
- Hamburger menu provides access to the wider set of sections and expandable submenus.

### Test and PYQ flows
- Varg 2 Pre and Varg 2 Mains should each open their own dashboard.
- Preserve the combined Topic → Type → Questions flow.
- PYQ Exam Test and Topic-wise PYQ Library remain separately accessible.
- Advance Maths PYQ should link to the separate PYQ Library rather than duplicating questions.

### Notes/PDF
- A Notes/PDF library and protected-reader experience are proposed as new UI work.
- Do not claim screenshot prevention can be guaranteed in a browser; any protection must be described honestly.

## Scope and safeguards

- This document records navigation review decisions only.
- No changes to `index.html`, live website, Cloudflare deployment, Supabase schema/data, or existing MEMO file are authorized by this note.
- Before implementation, prepare a page-by-page change plan and show a separate preview for approval.
- Preserve existing homepage welcome and quote text verbatim when any future implementation is approved.
- Preserve the existing MEMO file byte-for-byte.

## Next step

Prepare a non-destructive implementation checklist mapping each proposed menu destination to the existing route/function in `index.html`. Identify genuinely new pages separately. Do not implement or deploy until the owner explicitly approves the implementation.
