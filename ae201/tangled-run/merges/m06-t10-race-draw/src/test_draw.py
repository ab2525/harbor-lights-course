from src.draw import draw_for
from src.store import reset_store, save_entry

setup_function = lambda _=None: reset_store()


def test_lanes_run_from_1_in_entry_order():
    save_entry({"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"})
    save_entry({"race": "Mixed Eight", "crew": "B", "club": "C", "email": "b@b.c"})
    assert draw_for("Mixed Eight") == [{"lane": 1, "crew": "A"}, {"lane": 2, "crew": "B"}]
