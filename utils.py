from datetime import date


def format_date(iso):
    """Turn '2026-12-24' into 'Thursday 24 December 2026'."""
    return date.fromisoformat(iso).strftime("%A %d %B %Y")
