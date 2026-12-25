import sqlite3
from decimal import Decimal


class FareRules:  # changes only when the purser changes prices
    base = Decimal("8.00")
    child_rate = Decimal("0.5")

    def total(self, adults: int, children: int) -> Decimal:
        return self.base * adults + self.base * self.child_rate * children


class TicketPrinter:  # changes only when the paper or layout changes
    width_mm = 58

    def render(self, total: Decimal) -> str:
        columns = self.width_mm // 2
        return "\n".join(["FERRY".center(columns), f"Total {total:.2f}".rjust(columns)])


class TicketStore:  # changes only when the archive rules change
    keep_years = 3

    def __init__(self, db: sqlite3.Connection) -> None:
        self.db = db
        self.db.execute("CREATE TABLE IF NOT EXISTS ticket (total TEXT, keep_until TEXT)")

    def save(self, total: Decimal) -> None:
        with self.db:
            self.db.execute(
                "INSERT INTO ticket VALUES (?, date('now', ?))",
                (str(total), f"+{self.keep_years} years"),
            )


def test_children_ride_half_price() -> None:
    # no printer and no database needed to test a fare
    assert FareRules().total(adults=1, children=1) == Decimal("12.00")
