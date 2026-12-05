from src.public_draw import public_draw_text
from src.store import reset_store, save_entry

setup_function = lambda _=None: reset_store()


def test_lists_each_race_with_its_lanes():
    save_entry({"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"})
    assert public_draw_text() == "Mixed Eight\n  lane 1: A"
