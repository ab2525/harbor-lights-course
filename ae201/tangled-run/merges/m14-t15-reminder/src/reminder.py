from datetime import timedelta, timezone

from .entry_email import entry_email
from .store import all_entries


def _day(d):
    return d.astimezone(timezone.utc).date()


def due_reminders(today, regatta_day):
    """today and regatta_day are timezone-aware datetimes."""
    two_before = regatta_day - timedelta(days=2)
    return [entry_email(e) for e in all_entries()] if _day(today) == _day(two_before) else []
