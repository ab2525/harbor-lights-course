# Gate 1 evidence: report a fault, find it in the boatman's list. Exit 0 passes.
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from src.faults import reset_faults, save_fault
from src.open_faults import list_open_faults
from src.report_fault import parse_fault_form

reset_faults()
form = parse_fault_form({"boat_id": "b1", "text": "  Loose gate on rigger  "})
if "boat_id" not in form:
    print("FAIL: a good fault report was refused:", form["error"])
    sys.exit(1)
save_fault(form)
found = next((f for f in list_open_faults() if f["text"] == "Loose gate on rigger"), None)
refused = "error" in parse_fault_form({"boat_id": "nope", "text": "x"})
ok = found is not None and found["boat_name"] == "Kestrel" and refused
print(
    "PASS: fault is in the boatman's list with the boat name; unknown boat refused"
    if ok
    else "FAIL: fault not in the list, or unknown boat accepted"
)
sys.exit(0 if ok else 1)
