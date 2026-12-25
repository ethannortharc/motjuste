from dataclasses import dataclass

@dataclass
class Boat:
    id: int
    name: str
    berth: int
    owner: str

# The only place that knows both the class and the table.
MAPPINGS = {
    Boat: {
        "table": "VESSEL_REG",
        "key": "ID",
        "fields": {"id": "ID", "name": "VSL_NM", "berth": "BRTH_NO", "owner": "OWNR"},
    },
}

class Mapper:
    def __init__(self, db):  # an open sqlite3.Connection
        self.db = db

    def load(self, cls, key):
        meta = MAPPINGS[cls]  # generic code: every name comes from the metadata
        fields = meta["fields"]
        columns = ", ".join(fields.values())
        sql = f"SELECT {columns} FROM {meta['table']} WHERE {meta['key']} = ?"
        row = self.db.execute(sql, (key,)).fetchone()
        return cls(**dict(zip(fields, row))) if row else None

    def save(self, obj):
        meta = MAPPINGS[type(obj)]  # same metadata, read in the other direction
        fields = meta["fields"]
        columns = ", ".join(fields.values())
        marks = ", ".join("?" for _ in fields)
        sql = f"INSERT OR REPLACE INTO {meta['table']} ({columns}) VALUES ({marks})"
        with self.db:
            self.db.execute(sql, [getattr(obj, name) for name in fields])
