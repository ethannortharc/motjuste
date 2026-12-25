from dataclasses import dataclass
from itertools import islice

@dataclass(frozen=True)
class Boat:
    draught: float

@dataclass(frozen=True)
class Sandbar:
    height: float

@dataclass(frozen=True)
class Tide:
    time: str
    level: float

    def depth(self, bar):
        return self.level - bar.height

def crossings(tides, boat, bar):  # Unix philosophy: picks passable tides, nothing else
    """No tides in, empty list out."""  # Predictable: always a list, no side effects
    return [tide for tide in tides  # Idiomatic: a comprehension, not an index loop
            if tide.depth(bar) > boat.draught]  # Domain-based: the harbour's own words

def first(n, items):
    return list(islice(items, n))

def show(tides):
    for tide in tides:
        print(f"{tide.time}  ferry sails")

tides = [Tide("06:40", 4.1), Tide("12:55", 1.8), Tide("19:05", 4.4)]
boat, bar = Boat(draught=1.6), Sandbar(height=1.2)

show(first(3, crossings(tides, boat, bar)))  # Composable: plain values in, a plain list out
