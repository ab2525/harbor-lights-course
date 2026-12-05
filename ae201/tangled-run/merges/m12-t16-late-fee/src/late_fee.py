LATE_FEE = 15


def late_fee(entered_at, deadline):
    """Both are ISO date-time strings."""
    return LATE_FEE if entered_at > deadline else 0
