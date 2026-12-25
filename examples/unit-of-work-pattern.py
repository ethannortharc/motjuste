import sqlite3
from dataclasses import dataclass

@dataclass
class Room:
    number: int
    guest: str | None

@dataclass
class Key:
    code: str
    room: int

class UnitOfWork:
    def __init__(self, conn: sqlite3.Connection) -> None:
        self.conn = conn
        self.new: dict[str, Key] = {}
        self.dirty: dict[int, Room] = {}
        self.removed: dict[str, Key] = {}

    def commit(self) -> None:
        with self.conn:  # one transaction: every write lands, or all roll back
            self.conn.executemany("UPDATE rooms SET guest = ? WHERE number = ?",
                                  [(r.guest, r.number) for r in self.dirty.values()])
            self.conn.executemany("DELETE FROM room_keys WHERE code = ?",
                                  [(k.code,) for k in self.removed.values()])
            self.conn.executemany("INSERT INTO room_keys (code, room) VALUES (?, ?)",
                                  [(k.code, k.room) for k in self.new.values()])
        for tracked in (self.new, self.dirty, self.removed):
            tracked.clear()

def move_guest(uow: UnitOfWork, old: Room, new: Room, old_key: Key, new_key: Key) -> None:
    new.guest, old.guest = old.guest, None
    uow.dirty[old.number] = old          # only noted, no SQL yet
    uow.dirty[new.number] = new
    uow.removed[old_key.code] = old_key
    uow.new[new_key.code] = new_key
    uow.commit()                         # all four changes written together
