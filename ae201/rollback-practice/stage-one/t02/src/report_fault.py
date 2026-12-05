from .fleet import get_boat


def parse_fault_form(raw):
    """Read the form. A fault is about a boat on file (contract rule 1).
    Returns {boat_id, text}, or {error} when refused."""
    text = raw["text"].strip()
    if not get_boat(raw["boat_id"]):
        return {"error": "boat not found"}
    if not text:
        return {"error": "say what is wrong"}
    return {"boat_id": raw["boat_id"], "text": text}
