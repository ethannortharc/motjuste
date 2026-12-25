from bisect import bisect_left

import psycopg

# The rule: the last letter each database is responsible for.
LAST_LETTER = ["F", "M", "S", "Z"]
DATABASES = [
    "host=borrowers-a-f dbname=library",
    "host=borrowers-g-m dbname=library",
    "host=borrowers-n-s dbname=library",
    "host=borrowers-t-z dbname=library",
]


def database_for(surname: str) -> str:
    # The key alone decides where a row lives, so no lookup is needed.
    return DATABASES[bisect_left(LAST_LETTER, surname[0].upper())]


def save_loans(surname: str, loans: int) -> None:
    # A write touches one database; if N-S is down, only N-S writes fail.
    with psycopg.connect(database_for(surname)) as conn:
        conn.execute(
            "INSERT INTO borrowers (surname, loans) VALUES (%s, %s) "
            "ON CONFLICT (surname) DO UPDATE SET loans = EXCLUDED.loans",
            (surname, loans),
        )


def find_loans(surname: str) -> int | None:
    # A read applies the same rule, so it finds the row where it was written.
    with psycopg.connect(database_for(surname)) as conn:
        row = conn.execute(
            "SELECT loans FROM borrowers WHERE surname = %s", (surname,)
        ).fetchone()
    return row[0] if row else None
