from src.report_fault import parse_fault_form


def test_trims_the_text_and_checks_the_boat():
    assert parse_fault_form({"boat_id": "b1", "text": " loose "}) == {"boat_id": "b1", "text": "loose"}
    assert parse_fault_form({"boat_id": "zz", "text": "x"}) == {"error": "boat not found"}
    assert parse_fault_form({"boat_id": "b1", "text": " "}) == {"error": "say what is wrong"}
