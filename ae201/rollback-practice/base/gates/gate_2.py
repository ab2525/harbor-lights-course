# Gate 2 evidence: mark a boat out of service, record a repair for it, return it to service, then book it.
# Exit 0 passes. On failure it names the step.
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from src.booking import book_boat
from src.fleet import get_boat

step = "start"
try:
    step = "load the stage-two code"
    from src.repairs import record_repair
    from src.service import mark_out_of_service, return_to_service

    step = "mark a boat out of service"
    mark_out_of_service("b2")
    step = "book an out-of-service boat (must be refused)"
    refused = False
    try:
        book_boat("b2")
    except Exception:
        refused = True
    if not refused:
        raise RuntimeError("an out-of-service boat could be booked")
    print("ok: marked out of service, booking refused")

    step = "record a repair"
    record_repair("b2", 80)
    print("ok: repair recorded")

    step = "return it to service"
    return_to_service("b2")
    step = "book it"
    book_boat("b2")
    boat = get_boat("b2")
    if not boat or boat["status"] != "in service":
        raise RuntimeError("boat is not back in service")
    print("PASS: out of service, repaired, back in service, booked")
except Exception as e:
    print(f'FAIL at "{step}": {e}')
    sys.exit(1)
