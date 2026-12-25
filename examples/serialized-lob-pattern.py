import json
import sqlite3
from dataclasses import asdict, dataclass

@dataclass
class Crop:
    crop: str

@dataclass
class Bed:
    bed: str
    crops: list[Crop]

@dataclass
class Plan:
    beds: list[Bed]

def save(db: sqlite3.Connection, garden_id: int, gardener: str, plan: Plan) -> None:
    value = json.dumps(asdict(plan), separators=(",", ":"))  # whole graph -> one string
    with db:  # gardener and plan commit together, or not at all
        db.execute(
            "INSERT INTO gardens (id, gardener, plan) VALUES (?, ?, ?)",
            (garden_id, gardener, value),
        )

def load(db: sqlite3.Connection, garden_id: int) -> Plan:
    (value,) = db.execute("SELECT plan FROM gardens WHERE id = ?", (garden_id,)).fetchone()
    data = json.loads(value)  # the whole value is parsed, even to find one crop
    return Plan([Bed(b["bed"], [Crop(**c) for c in b["crops"]]) for b in data["beds"]])

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE gardens (id INTEGER PRIMARY KEY, gardener TEXT, plan CLOB)")  # one column holds the graph
save(db, 7, "Ines", Plan([
    Bed("A", [Crop("tomato"), Crop("basil")]),
    Bed("B", [Crop("squash")]),
]))
print(load(db, 7).beds[0].crops[1].crop)
