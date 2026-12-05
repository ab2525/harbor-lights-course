from .store import all_entries


def entry_rows():
    """One row per entry: id, race, crew, club."""
    return [{k: e[k] for k in ("id", "race", "crew", "club")} for e in all_entries()]
