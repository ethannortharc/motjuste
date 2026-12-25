from collections import OrderedDict
from collections.abc import Callable
from dataclasses import dataclass


@dataclass(frozen=True)
class Tide:
    high_at: str
    metres: float


class TideShelf:
    def __init__(self, run_model: Callable[[str], Tide], capacity: int = 3) -> None:
        self._run_model = run_model
        self._capacity = capacity
        self._shelf: OrderedDict[str, Tide] = OrderedDict()

    def high_tide(self, harbour: str) -> Tide:
        if harbour in self._shelf:
            self._shelf.move_to_end(harbour)  # hit: mark as most recently used
            return self._shelf[harbour]  # same Tide object, model stays idle

        tide = self._run_model(harbour)  # miss: pay the 840 ms once
        self._shelf[harbour] = tide  # keep it close for the next ask
        if len(self._shelf) > self._capacity:
            self._shelf.popitem(last=False)  # full: the longest unused goes out
        return tide
