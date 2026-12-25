import csv
from collections.abc import Iterable
from dataclasses import dataclass
from datetime import date
from typing import TextIO


@dataclass(frozen=True)
class Order:
    customer: str
    item: str
    quantity: int
    pickup: date


# Oda asked for one day's orders as CSV, so that is the whole signature:
# no `format` argument, no Exporter base class, no plugin registry.
def export_orders(orders: Iterable[Order], day: date, out: TextIO) -> None:
    writer = csv.writer(out)
    # Fixed columns: nobody has asked to choose them, so there is no setting.
    writer.writerow(["customer", "item", "quantity"])
    for order in orders:
        if order.pickup == day:
            writer.writerow([order.customer, order.item, order.quantity])


if __name__ == "__main__":
    friday = date(2027, 1, 8)
    orders = [
        Order("Cafe Lumen", "rye loaf", 12, friday),
        Order("Pia", "plum tart", 1, friday),
        Order("Cafe Lumen", "rye loaf", 8, date(2027, 1, 9)),
    ]
    with open("friday.csv", "w", newline="", encoding="utf-8") as out:
        export_orders(orders, friday, out)
