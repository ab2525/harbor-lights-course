---
title: "AE101 capstone and Harbor Lights use TypeScript"
status: superseded by 0007
date: 2026-12-04
areas: ["AE101 capstone stack","Harbor Lights starter repository"]
---

# AE101 capstone and Harbor Lights use TypeScript

## Context

AE-27 asked whether the AE101 loop labs and capstone booking page use Python with Flask and SQLite (the draft default) or TypeScript to match the Harbor Lights demo repository. The Harbor Lights demo and the Tomrade series scripts reference TypeScript (src/fields.ts).

## Decision

Use TypeScript for the Harbor Lights starter repository, the loop labs and the capstone booking page.

## Alternatives considered

Python with Flask and SQLite: easier for beginners to read, but would not match the demo repository students watch in the videos.

## Consequences

The starter repository (AE-34), the AE101 syllabus (AE-7) and the capstone spec (AE-16) are written for TypeScript. Package manager and test runner are still to be named in AE-34. The student-facing labs and rubrics must not assume Python.
