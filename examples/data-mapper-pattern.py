import sqlite3
from dataclasses import dataclass


@dataclass
class Boat:  # plain object: no SQL, no column names
    id: int
    name: str
    length_m: float
    pier: str
    slot: int

    def move_to(self, pier: str, slot: int) -> None:
        self.pier, self.slot = pier, slot


class BoatMapper:  # the only place that knows both Boat and the boats table
    def __init__(self, db: sqlite3.Connection) -> None:
        self.db = db

    def find(self, boat_id: int) -> Boat | None:
        row = self.db.execute(
            "SELECT id, nm, len_cm, berth_cd FROM boats WHERE id = ?", (boat_id,)
        ).fetchone()
        if row is None:
            return None
        id_, nm, len_cm, berth_cd = row
        pier, slot = berth_cd.split("-")
        return Boat(id_, nm, len_cm / 100, pier, int(slot))  # row -> object

    def update(self, boat: Boat) -> None:
        self.db.execute(
            "UPDATE boats SET nm = ?, len_cm = ?, berth_cd = ? WHERE id = ?",
            # object -> row
            (boat.name, round(boat.length_m * 100), f"{boat.pier}-{boat.slot:02}", boat.id),
        )
