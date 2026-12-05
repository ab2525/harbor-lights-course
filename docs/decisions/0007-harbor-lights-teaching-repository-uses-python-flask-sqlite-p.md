---
title: "Harbor Lights teaching repository uses Python (Flask + SQLite + pytest), superseding TypeScript"
status: accepted
date: 2026-12-05
areas: ["AE101 capstone stack","Harbor Lights starter repository","harbor-lights-course stack","language","framework","tests","lint"]
---

# Harbor Lights teaching repository uses Python (Flask + SQLite + pytest), superseding TypeScript

## Context

Decisions 0002 and 0005 chose TypeScript to match the recording demo. The AE101 audience includes people who have never read code, and the lead judges Python more readable for them. The midterm answer key and printed pack and the capstone specification already assume Python, Flask and SQLite.

## Decision

The Harbor Lights teaching repository uses Python with Flask, SQLite and pytest. This supersedes 0002 and the language and tooling parts of 0005; 0006's state and routing parts no longer apply. The midterm's seeded pull request is built on a Flask base as the key describes. Lead's decision, 2026-12-05.

## Alternatives considered

—

## Consequences

—
