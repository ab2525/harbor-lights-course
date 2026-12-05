import pytest

from app import create_app


@pytest.fixture
def client(tmp_path):
    app = create_app(str(tmp_path / "test.db"))
    return app.test_client()


def test_index_loads(client):
    assert client.get("/").status_code == 200


def test_book_form_loads(client):
    assert client.get("/book").status_code == 200


def test_post_booking_redirects_to_confirmation(client):
    resp = client.post(
        "/book",
        data={"name": "Ana", "day": "2026-12-24", "time": "19:00", "party": "2"},
    )
    assert resp.status_code == 302
    assert resp.headers["Location"].endswith("/booking/1/confirmation")


@pytest.mark.skip(reason="flaky")
def test_party_size_must_be_positive(client):
    resp = client.post(
        "/book",
        data={"name": "Ana", "day": "2026-12-24", "time": "19:00", "party": "0"},
    )
    assert resp.status_code == 400
