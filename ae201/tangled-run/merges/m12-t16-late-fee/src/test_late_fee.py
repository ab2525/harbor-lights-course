from src.late_fee import late_fee


def test_no_fee_on_the_deadline_15_after_it():
    assert late_fee("2026-05-01T00:00:00.000Z", "2026-05-01T00:00:00.000Z") == 0
    assert late_fee("2026-05-02T00:00:00.000Z", "2026-05-01T00:00:00.000Z") == 15
