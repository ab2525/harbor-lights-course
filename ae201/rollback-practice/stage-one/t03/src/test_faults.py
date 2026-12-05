from src.faults import all_faults, reset_faults, save_fault

setup_function = lambda _=None: reset_faults()


def test_a_saved_fault_is_open_and_has_an_id():
    f = save_fault({"boat_id": "b1", "text": "loose"})
    assert f["id"] == 1 and f["status"] == "open"
    assert len(all_faults()) == 1
