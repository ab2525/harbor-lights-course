# harbor-lights-course

Teaching repositories for the Agentic Engineering courses.

- Root: the Harbor Lights booking app students clone in AE101 (TypeScript, decision 0002), and the midterm's seeded pull request.
- `ae201/`: AE201 practice repositories (Lab 8 tangled run, Lab 10 rollback drill).

The recording demo lives in a separate repository (harbor-lights) and is not changed from here.

## Getting started

Requires Node 26+ and pnpm 12.

```sh
pnpm install
pnpm dev      # open the URL it prints; fill the form and press Book
pnpm test
```

The form is generated from `src/fields.ts`. `docs/seed-prompt.md` holds the demo tickets and `docs/lab-11-collision.md` reproduces the Lab 11 merge collision.

See CLAUDE.md for commands, layout and conventions.
