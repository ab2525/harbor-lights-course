# AE201 practice repositories

Teaching material for AE201, Efficiency Techniques for Prolific Conductors. The course sources are the instructor package (Labs and rubrics, and Prepared materials). The stack is Python with pytest (decision 0007, which supersedes 0002 and 0005); each project has its own `requirements.txt` and README and is not part of the root app's tests.

| Folder | For | What it is |
|--------|-----|-----------|
| [`tangled-run/`](tangled-run/) | Lab 8 | A finished 20-ticket autorun with one first bad ticket to find. |
| [`rollback-practice/`](rollback-practice/) | Lab 10 (and Lab 12) | A project with stage one tagged `gate-1` and a faulty stage two to roll back from. |
| [`plans/`](plans/) | Labs 8 to 12 | The 20-ticket regatta plan and the 12-ticket boat repair plan. |
| [`lab-plans/`](lab-plans/) | Labs 9, 11, 12 | What each lab needs and how to prepare it. |

`tangled-run/` and `rollback-practice/` are generators: run their `make-clone.sh` / `make-repo.sh` to get a fresh student copy. Answer keys are `INSTRUCTOR-KEY.md` files (and `instructor/` in the rollback project), and `lab-plans/lab-09.md` holds a staging answer. They are for the instructor: hand students a generated copy, not these folders.
