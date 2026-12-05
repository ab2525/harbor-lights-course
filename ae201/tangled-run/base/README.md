# Regatta entries: the tangled run (AE201 Lab 8)

A rowing club's online entry system. An overnight run built it with automerge on and no gates. Every pull request merged with green checks, and the main feature does not work.

Your job is a post-mortem: find the first bad ticket.

## Set up

```sh
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
pytest                 # every ticket's own tests: they all pass
python acceptance.py   # the acceptance script: this is the one that fails
```

## What is here

- `docs/plan.md`: the 20-ticket plan.
- `docs/contract.md`: the entry message contract (ticket 1).
- `docs/tickets/`: each coding ticket as the agent received it.
- `docs/run-report.md`: the run's report, as produced.
- `acceptance.py`: enters two crews in "Men's Four" and one in "Women's Four" with different spacing and capitals, then asks how many crews each race has. It expects two and one. It passes (exit 0) while there is nothing to check yet.
- `git log`: one commit per merged pull request, in merge order.

## Steps

Follow the Lab 8 handout. In short: read the report before any code and write your first guess; draw the dependency graph and number tickets in merge order; find the first bad merge by halving (`git checkout <commit>`, `python acceptance.py`, count your checks); name the cause; count the descendants; price fix-forward against rollback; mark where two gates would have caught it.

Go back to the head of `main` with `git checkout main` when you are done. If you damage the repository, ask for a fresh clone.
