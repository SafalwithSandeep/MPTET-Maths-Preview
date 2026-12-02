# Safal with Sandeep — Project Documentation

Documentation baseline audited on 2026-12-02 against the current `main` branch and Supabase project.

## Start here for AI continuity
- [AI Handoff — read this first](../AI-HANDOFF.md)
- [Project Status & Verification Log](./PROJECT-STATUS.md)

## Documents
- [PRD / Product Specs — DOC 04](./PRD-DOC-04.md)
- [App Flow / User Journey — DOC 02](./APP-FLOW-DOC-02.md)
- [TRD / Tech Stack & APIs — DOC 83](./TRD-DOC-83.md)
- [UI/UX Brief / Design System — DOC 85](./UI-UX-DOC-85.md)
- [DB Schema / Tables & Auth — DOC 06](./DB-SCHEMA-DOC-06.md)
- [Build Plan / Step Sequence](./BUILD-PLAN.md)

## Status legend
- **Implemented (code/database verified):** visible in the current source or live Supabase schema.
- **Partially verified:** implementation exists but end-to-end/live deployment has not been confirmed.
- **Pending:** needs implementation, test, security review, or owner decision.

## Audit notes
- Frontend is a static single-page HTML application served as Cloudflare static assets.
- Supabase provides Google OAuth, database, RPC functions, and Storage.
- Current navigation: Home, Test, PYQ EXAM TEST, Revision, Profile. The separate Leaderboard navigation item was removed; weekly leaderboard on Home and the pre-test popup remain.
- Weekly leaderboard uses the `weekly_leaderboard()` RPC.
- Bitmap tables were removed from Supabase on 2026-12-02. Do not recreate them unless explicitly requested.
- Documentation describes the current observed implementation; it is not a claim that every planned feature is production-ready.
- Live Cloudflare deployment and full end-to-end QA remain to be confirmed.
