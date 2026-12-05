from .confirmation import confirmation_text


def entry_email(e):
    return {"to": e["email"], "subject": "Your regatta entry", "body": confirmation_text(e)}
