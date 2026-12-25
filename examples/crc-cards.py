from dataclasses import dataclass, field


@dataclass
class TideTable:
    safe_from: int
    safe_until: int

    def is_safe(self, hour: int) -> bool:
        return self.safe_from <= hour < self.safe_until


@dataclass
class Boat:
    number: int
    taken: dict[int, str] = field(default_factory=dict)

    def hold(self, hour: int, customer: str) -> bool:
        if hour in self.taken:
            return False
        self.taken[hour] = customer
        return True


@dataclass
class Booking:
    customer: str  # responsibility: knows who and when
    hour: int
    tides: TideTable  # collaborators: the right side of the card
    boat: Boat

    def confirm(self) -> bool:
        if not self.tides.is_safe(self.hour):  # asks TideTable: "Safe at three?"
            return False
        return self.boat.hold(self.hour, self.customer)  # asks Boat: "Free at three?"


booking = Booking("Mira", 15, TideTable(11, 17), Boat(7))
assert booking.confirm()  # the scenario, played through once
