from collections.abc import Iterator
from dataclasses import dataclass


@dataclass
class _Jar:
    name: str
    left: "_Jar | None" = None
    right: "_Jar | None" = None


class PigmentStore:
    def __init__(self, *names: str) -> None:
        self._root: _Jar | None = None
        for name in names:
            self._root = self._insert(self._root, name)

    def _insert(self, jar: _Jar | None, name: str) -> _Jar:
        if jar is None:
            return _Jar(name)
        if name < jar.name:
            jar.left = self._insert(jar.left, name)
        else:
            jar.right = self._insert(jar.right, name)
        return jar

    def __iter__(self) -> Iterator[str]:
        return _walk(self._root)  # a new, separate walk for every caller


def _walk(jar: _Jar | None) -> Iterator[str]:
    if jar is not None:
        yield from _walk(jar.left)
        yield jar.name  # hands out one name, then pauses and keeps its place
        yield from _walk(jar.right)


store = PigmentStore("Ochre", "Azure", "Umber", "Jade", "Rose", "Violet", "Coral")
mira, jon = iter(store), iter(store)  # two independent walks, one store

print([next(mira) for _ in range(5)])  # ['Azure', 'Coral', 'Jade', 'Ochre', 'Rose']
print([next(jon) for _ in range(2)])  # ['Azure', 'Coral'], unmoved by Mira
