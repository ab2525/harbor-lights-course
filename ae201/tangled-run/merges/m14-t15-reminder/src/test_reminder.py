from datetime import datetime, timezone

from src.reminder import due_reminders
from src.store import reset_store, save_entry

setup_function = lambda _=None: reset_store()


def test_two_days_before_only():
    save_entry({"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"})
    day = datetime(2026, 5, 10, 9, tzinfo=timezone.utc)
    assert len(due_reminders(datetime(2026, 5, 8, 9, tzinfo=timezone.utc), day)) == 1
    assert len(due_reminders(datetime(2026, 5, 9, 9, tzinfo=timezone.utc), day)) == 0
