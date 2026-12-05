from .store import crews_per_race


def home_counts():
    return [f"{race}: {n}" for race, n in crews_per_race().items()]
