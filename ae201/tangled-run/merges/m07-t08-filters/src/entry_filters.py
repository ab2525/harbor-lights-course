def filter_rows(rows, race=None, club=None):
    return [r for r in rows if (not race or r["race"] == race) and (not club or r["club"] == club)]
