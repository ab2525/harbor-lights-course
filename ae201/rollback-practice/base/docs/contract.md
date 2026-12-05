# Repair record contract (ticket 1)

The register in `src/fleet.py` and the booking in `src/booking.py` already exist.

| Thing  | Fields |
|--------|--------|
| Boat   | `id`, `name`, `status`: `in service` or `out of service` |
| Fault  | `id`, `boat_id`, `text`, `reported_at`, `status`: `open` or `fixed` |
| Repair | `boat_id`, `cost` (pounds), `recorded_at` |

Rules:

1. A fault is about a boat on file. Reporting a fault for an unknown boat is refused.
2. **A boat that is out of service keeps its record, with a status of `out of service`.** Nothing deletes a boat. Its faults and repairs stay.
3. An out-of-service boat cannot be booked. Returning it to service makes it bookable again.
4. A repair can be recorded only for a boat on file.

## Names the later tickets use

- `mark_out_of_service(boat_id)` and `return_to_service(boat_id)`, both defined in `src/service.py`
- `record_repair(boat_id, cost)`, defined in `src/repairs.py`
