from .fleet import get_boat


def _need(id):
    b = get_boat(id)
    if not b:
        raise ValueError("boat not found")
    return b


def mark_out_of_service(id):
    _need(id)["status"] = "out of service"


def return_to_service(id):
    _need(id)["status"] = "in service"
