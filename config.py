import os

DATABASE = os.environ.get("HL_DATABASE", "harbor_lights.db")
SECRET_KEY = os.environ.get("HL_SECRET_KEY", "dev-only")
