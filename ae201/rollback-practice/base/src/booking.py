from .fleet import get_boat


def book_boat(boat_id):
    """Book a boat. A boat that is not on file, or is out of service, cannot be booked."""
    boat = get_boat(boat_id)
    if not boat:
        raise ValueError("boat not found")
    if boat["status"] == "out of service":
        raise ValueError("boat is out of service")
    return f"booked {boat['name']}"
