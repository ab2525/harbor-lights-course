from datetime import datetime, timezone

from .fleet import get_boat

repairs = []


def record_repair(boat_id, cost):
    if not get_boat(boat_id):
        raise ValueError("boat not found")
    r = {
        "boat_id": boat_id,
        "cost": cost,
        "recorded_at": datetime.now(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z"),
    }
    repairs.append(r)
    return r
