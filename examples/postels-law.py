import re
from dataclasses import dataclass
from datetime import time

TIME = re.compile(r"\b(\d{1,2})(?:[.:h]?(\d{2})\s*(am|pm)?|\s*(am|pm))\b", re.I)

@dataclass(frozen=True)
class Arrival:
    boat: str
    due: time

def read(note: str) -> Arrival:
    # Liberal in: any order, case or separator; extra words are ignored.
    found = TIME.search(note)
    boat = re.search(r"[^\W\d_]+", TIME.sub(" ", note, count=1))
    # The limit of tolerance: never guess a time that is not there.
    if not found or not boat:
        raise ValueError(f"no boat and time in {note!r}")
    hour, minute = int(found[1]), int(found[2] or 0)
    if half := (found[3] or found[4] or "").lower():
        if not 1 <= hour <= 12:
            raise ValueError(f"unclear hour in {note!r}")
        hour = hour % 12 + (12 if half == "pm" else 0)
    return Arrival(boat[0], time(hour, minute))

def write(arrival: Arrival) -> str:
    # Conservative out: exactly one format, whatever came in.
    return f"{arrival.boat.upper()} {arrival.due:%H:%M}"

for note in ["mira 9.30 am", "OTTO 14h05", "Pelle, 7PM (cook is ill)", "1645 Runa!!", "soonish"]:
    try:
        print(write(read(note)))
    except ValueError as problem:
        print("sent back:", problem)
