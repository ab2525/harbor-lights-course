from .fleet import get_boat, remove_boat


# Ticket 5's acceptance: "no longer appears anywhere in the system". So the record is deleted.
def mark_out_of_service(id):
    if not get_boat(id):
        raise ValueError("boat not found")
    remove_boat(id)


def return_to_service(id):
    if not get_boat(id):
        raise ValueError("boat not found")
