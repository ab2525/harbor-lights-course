from src.form import read_form


def test_trims_what_was_typed():
    f = read_form({"race": " Mixed Eight ", "crew": " A ", "club": " C ", "email": " a@b.c "})
    assert f == {"race": "Mixed Eight", "crew": "A", "club": "C", "email": "a@b.c"}
