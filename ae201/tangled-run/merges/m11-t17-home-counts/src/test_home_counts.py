from src.home_counts import home_counts
from src.store import reset_store, save_entry

setup_function = lambda _=None: reset_store()


def test_one_line_per_race():
    save_entry({"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"})
    assert home_counts() == ["Mixed Eight: 1"]
