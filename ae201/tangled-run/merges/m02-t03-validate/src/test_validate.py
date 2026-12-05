from src.validate import validate

good = {"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"}


def test_a_good_entry_has_no_errors():
    assert validate(good) == []


def test_refuses_missing_crew_bad_email_unknown_race():
    assert len(validate({**good, "crew": ""})) == 1
    assert len(validate({**good, "email": "nope"})) == 1
    assert len(validate({**good, "race": "Single Scull"})) == 1
