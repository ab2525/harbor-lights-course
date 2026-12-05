# harbor-lights-course

Teaching repositories for the Agentic Engineering courses. The root holds the Harbor Lights booking app that AE101 students clone, plus the midterm's seeded pull request. `ae201/` holds the AE201 practice repositories. The recording demo is a separate repository (harbor-lights) and is not changed from here.

## Stack (decisions in `docs/decisions/`)

- Python with Flask and SQLite, because it reads most easily for people new to code (0007, supersedes 0002 and 0005).
- Tests: pytest. There is no separate lint step.
- State: the SQLite database. Routing: Flask routes in `app.py`.
- CI: GitHub Actions runs pytest on pull requests and on main.
- No deployment: students run the app locally.

Practice projects under `ae201/` use the same stack, each with its own `requirements.txt` and README.

## Commands

Python 3.14+.

```sh
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
python app.py   # local dev server
pytest
```

## Layout

```
app.py, config.py, db.py, utils.py   the Flask app
templates/, static/                  pages and styles
tests/                               pytest tests (test_*.py)
docs/decisions/                      ADR-style decision notes
.github/workflows/                   ci.yml: pytest
ae201/                               AE201 practice repositories (added by their tickets)
```

## Tomrade conventions

- Every change starts from a Tomrade ticket (for example AE-34).
- Branch name: `<key>/<slug>` in lowercase, for example `ae-34/create-harbor-lights-starter`.
- Every commit message names the ticket key.
- The pull request title starts with the key. Never commit to main. A human merges.
- Configure the `tomrade` MCP server locally in your own agent settings; its URL is machine-specific and not committed.
