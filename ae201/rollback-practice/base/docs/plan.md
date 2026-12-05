# The 12-ticket plan: boat repair log

A rowing club wants to log faults and repairs on its boats. Used in Lab 10 (the rollback practice repository) and Lab 12.

| #  | Ticket                                  | Kind    | Waits on   |
|----|-----------------------------------------|---------|------------|
| 1  | Write the repair record contract        | General |            |
| 2  | Build the "report a fault" form         | Coding  | 1          |
| 3  | Store fault reports                     | Coding  | 1          |
| 4  | List open faults for the boatman        | Coding  | 3          |
| 5  | Mark a boat out of service              | Coding  | 4          |
| 6  | Show out-of-service boats on the booking form | Coding | 5     |
| 7  | Add photos to a fault report            | Coding  | 2          |
| 8  | Record a repair and its cost            | Coding  | 4          |
| 9  | Return a boat to service                | Coding  | 5, 8       |
| 10 | Show a monthly repair summary           | Coding  | 8          |
| 11 | Run an accessibility pass               | General | 6, 7, 9, 10 |
| 12 | Get sign-off from the boatman           | General | 11         |
