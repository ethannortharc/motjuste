import sqlite3

import redis

TTL_SECONDS = 600

cache = redis.Redis(decode_responses=True)
store = sqlite3.connect("harbour.db")


def departure(ferry: int) -> str | None:
    key = f"ferry:{ferry}"

    # 1. The app looks in the cache first.
    cached = cache.get(key)
    if cached is not None:
        return cached

    # 2. Miss: the app itself reads the store.
    row = store.execute(
        "SELECT departs FROM ferries WHERE id = ?", (ferry,)
    ).fetchone()
    if row is None:
        return None

    # 3. The app puts a copy in the cache, with a time limit.
    cache.set(key, row[0], ex=TTL_SECONDS)
    return row[0]


def reschedule(ferry: int, departs: str) -> None:
    with store:
        store.execute(
            "UPDATE ferries SET departs = ? WHERE id = ?", (departs, ferry)
        )
    # The copy is now stale: drop it, and the next read loads it again.
    cache.delete(f"ferry:{ferry}")
