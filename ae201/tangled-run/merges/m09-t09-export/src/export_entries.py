from .entry_list import entry_rows


def to_csv():
    lines = ["id,race,crew,club", *(",".join(str(r[k]) for k in ("id", "race", "crew", "club")) for r in entry_rows())]
    return "\n".join(lines)
