from src.entry_filters import filter_rows

rows = [
    {"id": 1, "race": "Mixed Eight", "crew": "A", "club": "X"},
    {"id": 2, "race": "Mens Four", "crew": "B", "club": "Y"},
]


def test_filters_by_race_and_by_club():
    assert len(filter_rows(rows, race="Mixed Eight")) == 1
    assert filter_rows(rows, club="Y") == [rows[1]]
