# Lab 10: the rollback practice repository

A boat repair log with stage one finished and tagged `gate-1`, and a stage two (tickets 5 to 9 of [`../plans/boat-repair.md`](../plans/boat-repair.md)) with one faulty ticket. The same repository serves Lab 12 with ticket 5 restored (see `INSTRUCTOR-KEY.md`).

## Make a copy (one per student)

Python 3.14+ (as in the root README), plus git.

```sh
sh make-repo.sh ~/work/boat-repair     # the folder must not exist yet
cd ~/work/boat-repair
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt
pytest && python gates/gate_1.py        # both pass
git tag                                # gate-1
```

The copy has its own README with the student steps. Hand students the copy, not this folder: `INSTRUCTOR-KEY.md` and `instructor/` stay here. Push each copy to its own GitHub repository and connect it to a Tomrade project, then enter `docs/tickets/05.md` to `09.md` as the stage-two tickets with the links in `docs/plan.md`, and the two gates from `docs/gates/` as general tickets.

## How it was made

`make-repo.sh` creates the repository from `base/` (plan, contract, tickets, gate evidence, the boat register and booking) and replays `stage-one/` as three commits, one per ticket, then tags the last one `gate-1`. It is generated, so every copy is identical.

Rehearse the lab once with your own copy, with the auto run on the pinned Tomrade build, before class.
