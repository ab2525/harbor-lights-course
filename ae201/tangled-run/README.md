# Lab 8: the tangled run

A finished 20-ticket run (regatta entries, [`../plans/regatta-entries.md`](../plans/regatta-entries.md)) that merged 14 pull requests with green checks, and a main feature that does not work. Students find the first bad ticket.

## Make a copy

Python 3.14+ (as in the root README), plus git.

```sh
sh make-clone.sh ~/work/tangled-run     # one copy; the folder must not exist yet
cd ~/work/tangled-run
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
pytest                                  # passes
python acceptance.py                    # fails: this is the symptom
```

The copy has its own README with the student steps. Hand students the copy, not this folder: `INSTRUCTOR-KEY.md` stays here. Students check out old merges and may damage a copy, so hand out a fresh one each term.

## How it was made

The history is generated, not recorded from an overnight run. `merges/` holds one folder per merged pull request in merge order (`m01-…` to `m14-…`): the files that pull request added, the ticket text the agent received, and its commit message. `make-clone.sh` replays them as commits, so the log, the tickets and `docs/run-report.md` are consistent and the same every time. The tests and the acceptance script were run against every commit.

Rehearse the lab once with your own copy, and check `INSTRUCTOR-KEY.md` against it, before class.
