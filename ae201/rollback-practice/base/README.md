# Boat repair log: rollback drill (AE201 Lab 10)

A rowing club's boat repair log. Stage one (tickets 1 to 4) is merged and tagged `gate-1`. Stage two (tickets 5 to 9) is unstarted, and one of its tickets is faulty.

## Set up

```sh
pnpm install
pnpm test       # passes
pnpm lint       # passes
pnpm gate:1     # stage one's evidence: passes
git tag         # gate-1
```

## What is here

- `docs/plan.md`: the 12-ticket plan. `docs/tickets/05.md` to `09.md`: stage two's tickets, ready to enter in Tomrade.
- `docs/contract.md`: the repair record contract.
- `docs/gates/`: the evidence for each gate. `gates/gate-1.ts` and `gates/gate-2.ts` run it.

## Steps

Follow the Lab 10 handout. In short: run stage two as an auto run with automerge on; at the gate run `pnpm gate:2` (it will fail); start a timer; stop the run; return main to `gate-1` with a revert (`git revert`, not a reset); run `pnpm gate:1` to confirm you are back; put the backlog back; name the cause and fix it; run stage two again attended, one ticket at a time, automerge off; pass the gate, tag main `gate-2`, stop the timer; file a lesson in your vault.

If you damage the repository, ask for a fresh copy.
