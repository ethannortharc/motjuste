from dataclasses import dataclass, fields
from datetime import date, timedelta
from html import escape
from inspect import getmembers, ismethod, signature

@dataclass
class Loan:
    instrument: str
    borrower: str
    due_back: date
    insured: bool

    def renew(self, weeks: int):
        if weeks > 8:  # the rule lives here; the screen only shows its message
            raise ValueError("At most 8 weeks")
        self.due_back += timedelta(weeks=weeks)

    def recall(self):
        self.due_back = date.today()

INPUT = {str: "text", date: "date", bool: "checkbox", int: "number"}

def label(name):
    return name.replace("_", " ").capitalize()

def widget(name, kind, value=""):
    state = "checked" if value is True else f'value="{escape(str(value))}"'
    return f'<label>{label(name)} <input type="{INPUT[kind]}" name="{name}" {state}></label>'

def screen(obj):  # one generic screen for every domain class
    html = [f"<h1>{type(obj).__name__}</h1>"]
    for f in fields(obj):  # each field becomes an input
        html.append(widget(f.name, f.type, getattr(obj, f.name)))
    for name, method in getmembers(obj, ismethod):  # each public method becomes a button
        if not name.startswith("_"):
            asks = "".join(widget(p.name, p.annotation) for p in signature(method).parameters.values())
            html.append(f'<form action="{name}" method="post">{asks}<button>{label(name)}</button></form>')
    return "\n".join(html)

print(screen(Loan("Cello No. 14", "Ilse Marrowby", date(2031, 3, 14), True)))
