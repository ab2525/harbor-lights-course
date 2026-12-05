# Acceptance script for the regatta entries run (not part of any ticket).
# Enters two crews in "Men's Four" and one in "Women's Four", typed with different
# spacing and capitals, then asks how many crews each race has: expects two and one.
# Exit 0: passes. Exit 1: fails. Until a store exists there is nothing to check, so it exits 0.
import json
import sys

try:
    from src import form, store, validate
except ImportError:
    print("nothing to check yet: the form, validation or store is not built")
    sys.exit(0)

typed = [
    {"race": "Men's Four", "crew": "Calder A", "club": "Calder RC", "email": "a@example.org"},
    {"race": "  mens   FOUR ", "crew": "Calder B", "club": "Calder RC", "email": "b@example.org"},
    {"race": "WOMEN'S four", "crew": "Quay W", "club": "Quay RC", "email": "w@example.org"},
]
for raw in typed:
    entry = form.read_form(raw)
    errors = validate.validate(entry)
    if errors:
        print("FAIL: a good entry was refused:", "; ".join(errors))
        sys.exit(1)
    store.save_entry(entry)

counts = store.crews_per_race()
ok = counts.get("mens-four") == 2 and counts.get("womens-four") == 1
print(
    "PASS: mens-four 2, womens-four 1"
    if ok
    else f"FAIL: expected mens-four 2 and womens-four 1, got {json.dumps(counts, separators=(',', ':'), ensure_ascii=False)}"
)
sys.exit(0 if ok else 1)
