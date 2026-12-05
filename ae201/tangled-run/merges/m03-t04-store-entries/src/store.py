from datetime import datetime, timezone

# Each stored entry: id, race (the race name, as typed), crew, club, email, entered_at.
_entries = []


def reset_store():
    global _entries
    _entries = []


def save_entry(f, now=None):
    now = now or datetime.now(timezone.utc)
    entered_at = now.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")
    entry = {
        "id": len(_entries) + 1,
        "race": f["race"],
        "crew": f["crew"],
        "club": f["club"],
        "email": f["email"],
        "entered_at": entered_at,
    }
    _entries.append(entry)
    return entry


def all_entries():
    return list(_entries)


def remove_entry(id):
    global _entries
    _entries = [e for e in _entries if e["id"] != id]


def crews_per_race():
    """How many crews each race has."""
    counts = {}
    for e in _entries:
        counts[e["race"]] = counts.get(e["race"], 0) + 1
    return counts
