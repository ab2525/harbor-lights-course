from src.entry_list import entry_rows
from src.store import reset_store, save_entry

setup_function = lambda _=None: reset_store()


def test_one_row_per_entry():
    save_entry({"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"})
    assert entry_rows() == [{"id": 1, "race": "Mixed Eight", "crew": "A", "club": "C"}]
