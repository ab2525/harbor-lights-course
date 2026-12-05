from src.store import all_entries, reset_store, save_entry

setup_function = lambda _=None: reset_store()


def test_an_entry_is_saved():
    saved = save_entry({"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"})
    assert len(all_entries()) == 1
    assert saved["id"] == 1
