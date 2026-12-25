import json
from dataclasses import dataclass


@dataclass(frozen=True)
class Species:  # a type is an ordinary object that holds data
    name: str
    height_cm: int
    petals: int
    colour: str


@dataclass
class Plant:
    name: str
    species: Species  # each plant refers to its type, so there are no subclasses
    height_cm: int = 0

    def grow(self, cm: int) -> None:
        self.height_cm = min(self.height_cm + cm, self.species.height_cm)

    def bloom(self) -> str:
        return f"{self.name}: {self.species.petals} {self.species.colour} petals"


ROWS = """[
  {"name": "Duskbell",  "height_cm": 70,  "petals": 5,  "colour": "violet"},
  {"name": "Brassling", "height_cm": 50,  "petals": 12, "colour": "ochre"},
  {"name": "Paperstar", "height_cm": 35,  "petals": 6,  "colour": "white"},
  {"name": "Emberlace", "height_cm": 100, "petals": 8,  "colour": "vermilion"}
]"""

# types are created at runtime: a new species is one more row
species = {row["name"]: Species(**row) for row in json.loads(ROWS)}

juno = Plant("Juno", species["Emberlace"])
juno.grow(120)
print(juno.height_cm, juno.bloom())  # 100 Juno: 8 vermilion petals
