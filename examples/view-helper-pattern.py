from datetime import date
from jinja2 import DictLoader, Environment


class TicketHelpers:
    """Display formatting only: no pricing, no booking rules."""

    def when(self, d: date) -> str:
        return f"{d:%a} {d.day} {d:%B}"

    def seats(self, n: int) -> str:
        return f"Only {n} left" if n < 5 else "Seats free"  # conditional display lives here

    def money(self, cents: int) -> str:
        return f"€{cents / 100:.2f}"


templates = {
    # The templates only call helpers; money() serves both of them.
    "ticket.html": """<h1>Orvessa – Tulm</h1>
<p>{{ when(departs) }}</p>
<p>{{ seats(left) }}</p>
<b>{{ money(fare) }}</b>""",
    "receipt.html": "<b>{{ money(total) }}</b>",
}

env = Environment(loader=DictLoader(templates), autoescape=True)
helpers = TicketHelpers()
# Registered once, available in every template.
env.globals.update(when=helpers.when, seats=helpers.seats, money=helpers.money)

print(env.get_template("ticket.html").render(departs=date(2026, 3, 14), left=3, fare=4250))
print(env.get_template("receipt.html").render(total=4850))
