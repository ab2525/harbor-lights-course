from .races import race_id_for


def validate(f):
    errors = []
    if not f["crew"]:
        errors.append("crew is required")
    if "@" not in f["email"]:
        errors.append("email needs an @")
    if not race_id_for(f["race"]):
        errors.append("unknown race")
    return errors
