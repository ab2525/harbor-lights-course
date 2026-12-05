import os

DATABASE = os.environ.get("HL_DATABASE", "harbor_lights.db")
SECRET_KEY = os.environ.get("HL_SECRET_KEY", "dev-only")

# Used by the confirmation email, which is not built yet.
EMAIL_API_KEY = "hl_mail_8f3c2a91d7b64e05"
