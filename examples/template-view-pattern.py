from html import escape
from string import Template

# The page as a designer writes it: plain HTML, with markers where data goes.
PAGE = Template("""<header>Tarrow Ferries</header>
<main><h2>$title</h2>$content</main>
<footer>Pier office, Quay 3</footer>""")


def fares_page(fares: dict[str, str]) -> str:
    rows = "".join(
        f"<li>{escape(who)}: {escape(price)}</li>"
        for who, price in fares.items()
    )
    return PAGE.substitute(title="Fares", content=f"<ul>{rows}</ul>")


def notice_page(message: str) -> str:  # other content, the same page around it
    return PAGE.substitute(title="Notice", content=f"<p>{escape(message)}</p>")


print(fares_page({"Adult": "9.40", "Child": "4.70", "Dog": "free"}))
print(notice_page("No 16:30 sailing this Sunday."))
