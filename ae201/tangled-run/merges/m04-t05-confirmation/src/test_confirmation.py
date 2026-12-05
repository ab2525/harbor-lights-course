from src.confirmation import confirmation_text


def test_names_crew_club_and_race():
    e = {"id": 7, "race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c", "entered_at": ""}
    assert confirmation_text(e) == "Entry 7: A (C) is entered in Mixed Eight."
