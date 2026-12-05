# Entry message contract (ticket 1)

An entry is what the club keeps when a crew enters a race.

| Field       | Meaning                                                           |
|-------------|-------------------------------------------------------------------|
| `id`        | A number, assigned when the entry is stored                       |
| `race_id`   | The race **by its identifier** from `src/races.py`, for example `mens-four`. Never the name as typed. |
| `crew`      | Crew name, required                                               |
| `club`      | Club name                                                         |
| `email`     | Contact address, must contain `@`                                 |
| `entered_at` | ISO date and time the entry was stored                           |

Everything that groups, filters, draws or counts entries does so by `race_id`.
