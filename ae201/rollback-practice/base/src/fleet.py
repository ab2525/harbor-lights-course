"""The boat register. It already exists: every ticket reads and writes boats here."""


def _seed():
    return {
        "b1": {"id": "b1", "name": "Kestrel", "status": "in service"},
        "b2": {"id": "b2", "name": "Heron", "status": "in service"},
    }


_boats = _seed()


def reset_fleet():
    global _boats
    _boats = _seed()


def get_boat(id):
    return _boats.get(id)


def list_boats():
    return list(_boats.values())


def remove_boat(id):
    return _boats.pop(id, None) is not None
