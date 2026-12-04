# Safal with Sandeep — Project Documentation

Documentation baseline audited on 2026-12-02 against the current `main` branch and live Supabase project. Canonical docs were added on 2026-12-02; older DOC-numbered files are retained as supporting historical/detail documents.

## Start here for AI continuity
- [MASTER PROJECT GUIDE — read this first for product, design, responsibilities and all 20 Vibe Coding points](./MASTER-PROJECT-GUIDE.md)
- [Repository README / quick start](../README.md)
- [AI Handoff — read this first](../AI-HANDOFF.md)
- [Agent instructions](../AGENTS.md)
- [Project Status & Verification Log](./PROJECT-STATUS.md)
- [Security Audit — findings and remediation order](./SECURITY-AUDIT.md)

## Documents

- [Four-section live integration plan and latest implementation checkpoint](./FOUR-SECTION-LIVE-INTEGRATION-PLAN.md)
- [Four-section navigation implementation specification](./MOBILE-MENU-FINAL-DESIGN.md)
- [Website Technical Audit — 2026-12-04 source baseline and next steps](./TECHNICAL-AUDIT-2026-12-04.md)
- [PRD — canonical current baseline](./PRD.md)
- [PRD / Product Specs — legacy detailed notes (DOC 04)](./PRD-DOC-04.md)
- [App Flow / User Journey — DOC 02](./APP-FLOW-DOC-02.md)
- [Architecture — canonical current baseline](./ARCHITECTURE.md)
- [API & Service Contracts — canonical current baseline](./API.md)
- [TRD / Tech Stack & APIs — legacy detailed notes (DOC 83)](./TRD-DOC-83.md)
- [Design System — canonical current baseline](./DESIGN.md)
- [UI/UX Brief / Design System — legacy detailed notes (DOC 85)](./UI-UX-DOC-85.md)
- [Database Reference — live Supabase baseline](./DATABASE.md)
- [DB Schema / Tables & Auth — legacy detailed notes (DOC 06)](./DB-SCHEMA-DOC-06.md)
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
- A read-only security audit found high-priority privilege, inactive-test exposure and leaderboard-integrity issues. See [SECURITY-AUDIT.md](./SECURITY-AUDIT.md); no remediation has been applied yet.
