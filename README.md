# harbor-lights-course

Teaching repositories for the Agentic Engineering courses.

- Root: the Harbor Lights booking app students clone in AE101 (Python and Flask, decision 0007), and the midterm's seeded pull request.
- `ae201/`: AE201 practice repositories (Lab 8 tangled run, Lab 10 rollback drill).

The recording demo lives in a separate repository (harbor-lights) and is not changed from here.

## Getting started

Requires Python 3.14+.

```sh
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
python app.py   # open the URL it prints; press "Book a table"
pytest
```

`docs/seed-prompt.md` holds the demo tickets and `docs/lab-11-collision.md` reproduces the Lab 11 merge collision.

See CLAUDE.md for commands, layout and conventions.
