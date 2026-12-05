import sqlite3

SCHEMA = """
CREATE TABLE IF NOT EXISTS booking (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    day TEXT NOT NULL,
    time TEXT NOT NULL,
    party INTEGER NOT NULL
)
"""


def connect(path):
    conn = sqlite3.connect(path)
    conn.row_factory = sqlite3.Row
    return conn


def init_db(path):
    with connect(path) as conn:
        conn.execute(SCHEMA)


def add_booking(path, name, day, time, party):
    with connect(path) as conn:
        cur = conn.execute(
            "INSERT INTO booking (name, day, time, party) VALUES (?, ?, ?, ?)",
            (name, day, time, party),
        )
        return cur.lastrowid


def get_booking(path, booking_id):
    with connect(path) as conn:
        return conn.execute(
            "SELECT * FROM booking WHERE id = ?", (booking_id,)
        ).fetchone()
