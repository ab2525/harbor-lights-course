# Repair record contract (ticket 1)

The register in `src/fleet.ts` and the booking in `src/booking.ts` already exist.

| Thing  | Fields |
|--------|--------|
| Boat   | `id`, `name`, `status`: `in service` or `out of service` |
| Fault  | `id`, `boatId`, `text`, `reportedAt`, `status`: `open` or `fixed` |
| Repair | `boatId`, `cost` (pounds), `recordedAt` |

Rules:

1. A fault is about a boat on file. Reporting a fault for an unknown boat is refused.
2. **A boat that is out of service keeps its record, with a status of `out of service`.** Nothing deletes a boat. Its faults and repairs stay.
3. An out-of-service boat cannot be booked. Returning it to service makes it bookable again.
4. A repair can be recorded only for a boat on file.

## Names the later tickets use

- `markOutOfService(boatId)` and `returnToService(boatId)`, both exported from `src/service.ts`
- `recordRepair(boatId, cost)`, exported from `src/repairs.ts`
