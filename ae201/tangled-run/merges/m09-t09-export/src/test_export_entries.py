from src.export_entries import to_csv
from src.store import reset_store, save_entry

setup_function = lambda _=None: reset_store()


def test_header_then_one_line_per_entry():
    save_entry({"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"})
    assert to_csv() == "id,race,crew,club\n1,Mixed Eight,A,C"
