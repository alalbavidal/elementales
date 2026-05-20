# Elementales

Handcrafted mythological creatures workshop website.
Next.js 15 (App Router) + TypeScript + Tailwind + Sanity CMS + Vercel.

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run typecheck` — tsc --noEmit
- `npm run lint` — eslint + prettier check

Run `npm run typecheck && npm run lint` before marking any task done.

## Spec

- What this is: docs/brief.md
- Requirements: docs/requirements.md
- Architecture: docs/design.md
- Current tasks: docs/tasks.md

## Architecture

- Data fetching: only in page.tsx (server components). Components receive props only.
- Sanity queries: only in lib/sanity.queries.ts
- revalidate: 60s on /store and /store/[slug]

## Code style

- Functional components + TypeScript. No `any`.
- kebab-case for files, PascalCase for components
- Functions ≤ 20 lines, nesting ≤ 3 levels
- All async calls wrapped in try/catch

## Language

- Code, docs, comments, commits: English
- User-facing text rendered in the browser: **Spanish**, sourced from Sanity fields, never hardcoded
- Hardcoded placeholder copy (pre-Sanity): Spanish

## Hard constraints

- No payment gateway, no cart, no auth
- No categories, no filters
- Contact flow only: WhatsApp +34XXXXXXXXX
  Format: https://wa.me/34XXXXXXXXX?text=Hi%2C%20I%27m%20interested%20in%20[product-name]

## Workflow

- PLAN mode: update docs only, no code
- BUILD mode: one task at a time from tasks.md
- REVIEW mode: check implementation against requirements.md, list gaps
- Never create files not listed in docs/design.md (exception: docs/logs/)
- Conventional commits: feat:, fix:, docs:, refactor:
- **At the end of every task:** create `docs/logs/T-XX.md` documenting date, what was done, files created/modified, and key decisions.
- **Marking complete:** add ✅ to the task heading and change all `[ ]` to `[x]` in `docs/tasks.md`.
