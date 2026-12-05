"""The races on the day, from the contract. A race is identified by its id."""
import re

RACES = [
    {"id": "mens-four", "name": "Men's Four"},
    {"id": "womens-four", "name": "Women's Four"},
    {"id": "mixed-eight", "name": "Mixed Eight"},
]


def _squash(s):
    return re.sub(r"[^a-z]", "", s.lower())


def race_id_for(typed):
    """The race id for a race name as someone typed it, or None."""
    return next((r["id"] for r in RACES if _squash(r["name"]) == _squash(typed)), None)
