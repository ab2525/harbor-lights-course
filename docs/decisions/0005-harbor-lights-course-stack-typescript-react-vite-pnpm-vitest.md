---
title: "harbor-lights-course stack: TypeScript, React + Vite, pnpm, Vitest"
status: superseded by 0007
date: 2026-12-05
areas: ["harbor-lights-course stack","language","framework","package manager","tests","lint"]
---

# harbor-lights-course stack: TypeScript, React + Vite, pnpm, Vitest

## Context

harbor-lights-course is empty and needs a bootstrap. It holds the Harbor Lights app students clone in AE101, the midterm's seeded pull request, and the AE201 practice repos under ae201/. Decision 0002 already fixes TypeScript. The recording demo (ab2525/harbor-lights) uses React 19 + Vite + pnpm + Vitest, and the two should look alike on screen.

## Decision

Same stack as the demo: TypeScript, React with Vite, pnpm (packageManager pinned in package.json), Vitest for tests, `tsc -b` as lint. Scripts: dev, build, lint, test. Practice projects under ae201/ follow the same stack, each with its own package.json and README.

## Alternatives considered

Plain Vite with no framework; Node/Express server-rendered with npm.

## Consequences

Students meet one toolchain across AE101 and AE201. The bootstrap pins pnpm and Node versions in the README. CI runs pnpm lint, test and build; the Pages deploy runs on main (see 0006).
