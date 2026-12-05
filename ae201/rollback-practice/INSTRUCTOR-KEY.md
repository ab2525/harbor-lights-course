# Lab 10 answer key (instructor only)

Do not hand this out or copy it into a student copy.

## The faulty ticket

**Ticket 5, "Mark a boat out of service" (`docs/tickets/05.md`).** Its acceptance reads "An out-of-service boat no longer appears anywhere in the system." The contract's rule 2 says a boat out of service keeps its record, with a status of `out of service`. An agent following the ticket deletes the boat's record, and its own checks pass. Cause kind: the ticket (its goal contradicted the contract), not routing and not the checks.

## What students see

Stage two merges green with automerge on. `python gates/gate_2.py` prints `ok: marked out of service, booking refused`, then `FAIL at "record a repair": boat not found`. The repair step cannot find the boat because ticket 5 deleted it.

## The fix

Cancel ticket 5 and create a replacement with acceptance that matches the contract: "An out-of-service boat keeps its record, with a status of out of service, and cannot be booked." Then rerun stage two attended. Tickets 8 and 9 wait on 5, so they are redone or re-checked after it. Accept a replacement that restates the contract rule in its own words.

## Checking an agent's work, and the Lab 12 variant

`instructor/as-the-ticket-says/src/` is what following the faulty ticket produces (it deletes the record). `instructor/honest/src/` is a correct `service.py` and `repairs.py`. Both cover only the gate's path (tickets 5, 8 and 9). To rehearse, copy one over a fresh copy's `src/` and run `python gates/gate_2.py`: the first stops at "record a repair", the second prints `PASS`.

For Lab 12, use the same copy with ticket 5's acceptance changed to the replacement wording above.

## Rollback marks

`git tag` shows `gate-1` on the commit `Ticket 4: List open faults for the boatman`. After a student's revert, `python gates/gate_1.py` passes again. Students tag the second gate `gate-2`.
