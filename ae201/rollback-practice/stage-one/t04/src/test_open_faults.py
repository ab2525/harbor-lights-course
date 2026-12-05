from src.faults import reset_faults, save_fault
from src.open_faults import list_open_faults

setup_function = lambda _=None: reset_faults()


def test_open_faults_carry_the_boat_name():
    save_fault({"boat_id": "b1", "text": "loose"})
    assert list_open_faults()[0]["boat_name"] == "Kestrel"
