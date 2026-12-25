from dataclasses import dataclass
from typing import Protocol

Booking = dict[str, int]

class Expr(Protocol):
    def evaluate(self, booking: Booking) -> int: ...  # every grammar rule answers this call

@dataclass(frozen=True)
class Number:  # terminal: stands for itself
    value: int
    def evaluate(self, booking: Booking) -> int:
        return self.value

@dataclass(frozen=True)
class Name:  # terminal: looked up in the context
    field: str
    def evaluate(self, booking: Booking) -> int:
        return booking[self.field]

@dataclass(frozen=True)
class Multiply:  # non-terminal: expr * expr
    left: Expr
    right: Expr
    def evaluate(self, booking: Booking) -> int:
        return self.left.evaluate(booking) * self.right.evaluate(booking)

@dataclass(frozen=True)
class Add:  # non-terminal: expr + expr
    left: Expr
    right: Expr
    def evaluate(self, booking: Booking) -> int:
        return self.left.evaluate(booking) + self.right.evaluate(booking)

# the sentence "seats * 14 + tax" as a tree of rule objects
fare = Add(Multiply(Name("seats"), Number(14)), Name("tax"))

print(fare.evaluate({"seats": 3, "tax": 5}))  # walks the tree: 47
