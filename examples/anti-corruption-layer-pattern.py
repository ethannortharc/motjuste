from dataclasses import dataclass
from datetime import date, datetime
from enum import Enum
from typing import Protocol

Cabin = Enum("Cabin", ["INSIDE", "WINDOW"])
Status = Enum("Status", ["CANCELLED", "CONFIRMED"])

@dataclass(frozen=True)
class Booking:
    passenger: str
    departs: date
    cabin: Cabin
    status: Status

class HafenClient(Protocol):
    def fetch(self, ref: str) -> dict[str, str]: ...

class HafenBookings:
    # Legacy codes are known here and nowhere else.
    _CABINS = {"01": Cabin.INSIDE, "03": Cabin.WINDOW}
    _STATUSES = {"X0": Status.CANCELLED, "X7": Status.CONFIRMED}

    def __init__(self, client: HafenClient) -> None:
        self._client = client

    def find(self, ref: str) -> Booking:
        raw = self._client.fetch(ref)
        last, initial = raw["PASNM1"].split("/")
        # A Booking leaves; the raw record never does.
        return Booking(
            passenger=f"{initial}. {last.title()}",
            departs=datetime.strptime(raw["ABFDT"], "%y%m%d").date(),
            cabin=self._CABINS[raw["KLS_CD"]],  # was "KL": the rename stops here
            status=self._STATUSES[raw["ST"]],
        )

def can_board(booking: Booking, today: date) -> bool:
    return booking.status is Status.CONFIRMED and booking.departs == today
