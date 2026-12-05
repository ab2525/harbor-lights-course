from datetime import datetime, timezone

# Each fault: id, boat_id, text, reported_at, status ("open" or "fixed").
_faults = []


def reset_faults():
    global _faults
    _faults = []


def all_faults():
    return list(_faults)


def save_fault(d, now=None):
    now = now or datetime.now(timezone.utc)
    f = {
        "id": len(_faults) + 1,
        "boat_id": d["boat_id"],
        "text": d["text"],
        "reported_at": now.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z"),
        "status": "open",
    }
    _faults.append(f)
    return f
