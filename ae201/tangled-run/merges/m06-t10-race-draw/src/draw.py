from .store import all_entries


def draw_for(race):
    """Lanes for one race, in entry order."""
    return [{"lane": i + 1, "crew": e["crew"]} for i, e in enumerate(e for e in all_entries() if e["race"] == race)]


def draw_all():
    out = {}
    for e in all_entries():
        if e["race"] not in out:
            out[e["race"]] = draw_for(e["race"])
    return out
