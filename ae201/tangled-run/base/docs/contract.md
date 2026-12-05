# Entry message contract (ticket 1)

An entry is what the club keeps when a crew enters a race.

| Field       | Meaning                                                           |
|-------------|-------------------------------------------------------------------|
| `id`        | A number, assigned when the entry is stored                       |
| `raceId`    | The race **by its identifier** from `src/races.ts`, for example `mens-four`. Never the name as typed. |
| `crew`      | Crew name, required                                               |
| `club`      | Club name                                                         |
| `email`     | Contact address, must contain `@`                                 |
| `enteredAt` | ISO date and time the entry was stored                            |

Everything that groups, filters, draws or counts entries does so by `raceId`.
