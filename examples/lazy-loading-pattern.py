from functools import cached_property
from pathlib import Path


class Tile:
    def __init__(self, ref: str) -> None:
        self.ref = ref  # only the name is stored; no image is read here

    @cached_property
    def image(self) -> bytes:
        # runs on the first access only; the result is then kept on the tile
        print(f"fetching {self.ref}")
        return Path("skerrow", f"{self.ref}.png").read_bytes()


class WalkingMap:
    def __init__(self) -> None:
        refs = [f"{col}{row}" for row in range(1, 5) for col in "ABCDE"]
        self.tiles = {ref: Tile(ref) for ref in refs}

    def look_at(self, ref: str) -> bytes:
        return self.tiles[ref].image


skerrow = WalkingMap()  # app opens: 20 tiles known, 0 fetched

for ref in ["B3", "C3", "C2", "D2"]:
    skerrow.look_at(ref)  # first look: each tile is fetched now

for ref in ["C2", "C3", "B3"]:
    skerrow.look_at(ref)  # look again: the kept image, nothing is fetched
