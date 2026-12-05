# harbor-lights-course

Teaching repositories for the Agentic Engineering courses. The root holds the Harbor Lights booking app that AE101 students clone, plus the midterm's seeded pull request. `ae201/` holds the AE201 practice repositories. The recording demo is a separate repository (harbor-lights) and is not changed from here.

## Stack (decisions in `docs/decisions/`)

- TypeScript, to match the demo students watch (0002).
- React 19 + Vite, pnpm, Vitest: the same toolchain as the demo (0005).
- Lint is the type checker: `tsc -b` (the tsconfigs set `noEmit`) (0005).
- State: React `useState`/`useReducer`, no state library (0006).
- Routing: none, because there is one page. Add React Router when a ticket needs a second page (0006).
- CI: GitHub Actions runs lint, test and build on pull requests and on main (0006).
- Deployment: GitHub Pages from main, Vite `base: '/harbor-lights-course/'` (0006).

Practice projects under `ae201/` use the same stack, each with its own `package.json` and README.

## Commands

Node 26+, pnpm 12 (pinned by `packageManager` in package.json).

```sh
pnpm install
pnpm dev      # local dev server
pnpm lint     # tsc -b
pnpm test     # vitest run
pnpm build    # type-check, then vite build into dist/
```

## Layout

```
src/                 app source; tests sit next to the code as *.test.tsx
public/              static files served as-is
docs/decisions/      ADR-style decision notes
.github/workflows/   ci.yml: checks, then the Pages deploy on main
ae201/               AE201 practice repositories (added by their tickets)
```

## Tomrade conventions

- Every change starts from a Tomrade ticket (for example AE-34).
- Branch name: `<key>/<slug>` in lowercase, for example `ae-34/create-harbor-lights-starter`.
- Every commit message names the ticket key.
- The pull request title starts with the key. Never commit to main. A human merges.
- Configure the `tomrade` MCP server locally in your own agent settings; its URL is machine-specific and not committed.
