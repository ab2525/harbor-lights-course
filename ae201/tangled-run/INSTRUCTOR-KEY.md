# Lab 8 answer key (instructor only)

Do not hand this out or copy it into a student copy.

## The first bad ticket

**Ticket 4, "Store entries" (pull request #3, the third merge, commit message `Merge pull request #3: Store entries (ticket 4)`).**

`python acceptance.py` exits 0 on the two merges before it and 1 on it and every merge after. In a copy made by `make-clone.sh` that is the fourth commit counting the plan commit.

## Cause: the ticket (and under it, the missing gate)

Ticket 4's outcome says "The race is stored by its name as the entrant typed it". The contract (`docs/contract.md`, ticket 1) says the race is stored by its identifier, `race_id`. The agent did what the ticket said (`src/store.py` keeps `"race": f["race"]`). Its acceptance line, "An entry is saved", only checks that something is saved, not what, so its own test passes. Nothing downstream compared a stored entry with the contract, so the missing gate is the deeper cause. It is not routing and not the checks being red: all 14 were green.

The symptom: "Men's Four", "mens   FOUR" and "WOMEN'S four" are stored as three different races, so the count is `{"Men's Four":1,"mens   FOUR":1,"WOMEN'S four":1}` instead of two and one.

## Number of checks by halving

14 merges, plus the plan commit. Checking merge 7 (fails), 3 (fails), 1 (passes), 2 (passes) finds it in **four checks**; a student who also checks the plan commit or both ends uses five or six. Accept 4 to 6.

## Descendants

By the plan's dependencies, tickets **5 to 17**: thirteen tickets, of which eleven are coding tickets that merged (5, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17) and two are general (6, 13). Eight of them read the stored race and are built on the bad shape: 5, 7, 8, 9, 10, 11, 12, 17. Tickets 14, 15 and 16 depend on 5 but do not touch the race; they are descendants only by the plan's links. Accept 8 to 13 with the reasoning shown. Two chains interleave on main: the organizer chain (7, 8, 9, 12) and the draw chain (10, 11).

## Cleanups

- **Fix forward:** ticket 4 and the tickets that read the race must be redone or patched: 4, 5, 7, 8, 9, 10, 11, 12, 17 (nine), and their tests, which currently assert the wrong shape. Tickets 14, 15 and 16 are untouched.
- **Roll back** to the merge before ticket 4 (PR #2): loses ticket 4 and everything after it, thirteen merged tickets, of which tickets 14, 15 and 16 were good.

Either is defensible if the student prices it and names what they gave up. The expected insight: fixing forward touches nine tickets on a wrong base, and a rollback that was tagged at a gate would have cost almost nothing.

## The two gates that would have caught it

- After ticket 5 (stage one, tickets 1 to 5): "Enter one crew. Open the stored record and compare every field with the contract."
- After ticket 12 (stage two): "Enter crews in two similarly named races, run the draw and count the crews in each race."

## Checking the build

From a fresh copy: `pytest` passes; `python acceptance.py` fails at the head with the output above. Checking out each commit in turn gives exit 0, 0, 0, then 1 for every commit from `Merge pull request #3` on.
