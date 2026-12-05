def read_form(raw):
    """raw and the result: dicts with race (as typed), crew, club, email."""
    return {k: raw[k].strip() for k in ("race", "crew", "club", "email")}
