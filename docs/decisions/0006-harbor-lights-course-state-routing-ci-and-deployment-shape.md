---
title: "harbor-lights-course state, routing, CI and deployment shape"
status: superseded by 0007
date: 2026-12-05
areas: ["state management","routing","CI","deployment","harbor-lights-course stack"]
---

# harbor-lights-course state, routing, CI and deployment shape

## Context

AE-180 bootstraps harbor-lights-course on the stack in decision 0005. State management, routing, CI and deployment were still open.

## Decision

State: React's built-in useState/useReducer, no state library. Routing: none. The app is one booking page; add React Router when a ticket needs a second page. CI: GitHub Actions runs pnpm lint, test and build on pull requests and on main. Deployment: GitHub Pages, deployed from main by the same workflow (Vite base set to /harbor-lights-course/).

## Alternatives considered

Zustand for state; React Router installed up front; no deployment (students only clone).

## Consequences

Repository settings must set Pages source to "GitHub Actions" before the first deploy succeeds. Practice projects under ae201/ follow the same shape unless their ticket says otherwise.
