from .faults import all_faults
from .fleet import get_boat


def list_open_faults():
    return [
        {**f, "boat_name": (get_boat(f["boat_id"]) or {}).get("name", f["boat_id"])}
        for f in all_faults()
        if f["status"] == "open"
    ]
