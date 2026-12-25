import queue
import threading
import time
from dataclasses import dataclass


@dataclass(frozen=True)
class OrderPlaced:
    number: int
    dish: str


# The rail: the only thing the counter and the cooks share.
rail: queue.Queue[OrderPlaced] = queue.Queue()


def counter(dishes: list[str]) -> None:
    for number, dish in enumerate(dishes, start=41):
        rail.put(OrderPlaced(number, dish))  # returns at once, no cook needed
        print(f"counter: {number} clipped up, next guest?")


def cook(name: str) -> None:
    while True:
        order = rail.get()  # oldest first; only an idle cook waits here
        try:
            time.sleep(0.5)
            print(f"{name}: {order.number} {order.dish} ready")
        finally:
            rail.task_done()


# Two cooks drain the same rail; each order goes to exactly one of them.
for name in ("Cook 1", "Cook 2"):
    threading.Thread(target=cook, args=(name,), daemon=True).start()

counter(["Miso", "Katsu", "Soba", "Tofu", "Ramen", "Gyoza", "Udon", "Curry"])
rail.join()
