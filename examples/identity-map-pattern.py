import sqlite3
from dataclasses import dataclass


@dataclass
class Boat:
    id: int
    name: str


class BoatRepository:
    def __init__(self, db: sqlite3.Connection) -> None:
        self._db = db
        self._loaded: dict[int, Boat] = {}  # one entry per boat id

    def find(self, boat_id: int) -> Boat:
        if boat_id in self._loaded:
            return self._loaded[boat_id]  # already loaded: same object, no query

        row = self._db.execute(
            "SELECT id, name FROM boats WHERE id = ?", (boat_id,)
        ).fetchone()
        if row is None:
            raise LookupError(f"no boat {boat_id}")

        boat = Boat(*row)
        self._loaded[boat_id] = boat  # remember it for every later caller
        return boat


db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE boats (id INTEGER PRIMARY KEY, name TEXT NOT NULL)")
db.execute("INSERT INTO boats VALUES (7, 'Pipit')")

boats = BoatRepository(db)
for_bookings = boats.find(7)  # the only read
for_fuel_dock = boats.find(7)
for_repairs = boats.find(7)

assert for_bookings is for_fuel_dock is for_repairs
