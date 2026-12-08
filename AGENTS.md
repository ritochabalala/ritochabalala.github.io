# Agent instructions — portfolio (ritochabalala.github.io)

Personal portfolio site. Next.js 16 App Router, Tailwind, TypeScript, static
export deployed to GitHub Pages (also runs on Vercel).

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Build | `next build` → `out/` (static export) |
| Deploy | GitHub Pages |
| Frontend dir | `frontend/` |
| Profile assets | `profile/` |

## Conventions

- TypeScript strict; no `any` unless justified by a comment.
- Prefer **server components**; add `"use client"` only when required (state, effects, browser APIs).
- Tailwind utility classes only; no ad-hoc CSS unless in `globals.css`.
- Images via `next/image`; assets under `frontend/public/`.
- Keep pages under `frontend/app/<segment>/page.tsx`.
- All copy in English; watch for typos in visible strings.

## Git

- Conventional Commits (`type(scope): summary`).
- Branches: `feat/`, `fix/`, `chore/`, `docs/`; kebab-case ≤60 chars.
- Squash on merge; do not delete branches on merge.
- Never commit to `main` directly.

## Do not touch

- `frontend/node_modules/`, `frontend/out/`, `frontend/.next/`
- Anything under `profile/` unless explicitly asked (that's personal data)
- `LICENSE`, `SECURITY.md`

## Suggested prompts

```
add a new project card to frontend/app/projects with fields: title, description, tech, links
add a dark mode toggle using next-themes and a Tailwind class strategy
audit accessibility of the header/nav and fix issues in place
verify the static export still works: run `bun run build` and confirm out/ contains index.html
```
