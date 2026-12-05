from src.entry_email import entry_email


def test_goes_to_the_entry_address_and_names_the_crew():
    m = entry_email({"id": 1, "race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c", "entered_at": ""})
    assert m["to"] == "a@b.c"
    assert "A" in m["body"]
