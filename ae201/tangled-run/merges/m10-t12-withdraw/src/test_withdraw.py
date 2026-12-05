from src.draw import draw_for
from src.entry_list import entry_rows
from src.store import reset_store, save_entry
from src.withdraw import withdraw

setup_function = lambda _=None: reset_store()


def test_a_withdrawn_entry_leaves_the_list_and_the_draw():
    save_entry({"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"})
    withdraw(1)
    assert entry_rows() == []
    assert draw_for("Mixed Eight") == []
