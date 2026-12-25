class FoundItem:
    def __init__(self, number: int, **props: object) -> None:
        self.number = number
        self._props = dict(props)  # each instance carries its own open set

    def get(self, name: str, default: object = None) -> object:
        return self._props.get(name, default)

    def set(self, name: str, value: object) -> None:
        self._props[name] = value  # adds a new name or changes an existing one

    def remove(self, name: str) -> None:
        self._props.pop(name, None)  # the name is gone, not merely empty

    def names(self) -> set[str]:
        return set(self._props)


umbrella = FoundItem(41, colour="red", handle="duck", wet=True)
suitcase = FoundItem(42, colour="tan", locked=True, weight_kg=19)
parrot = FoundItem(43, says="ahoy", eats="figs", hungry=True)

suitcase.set("smell", "cheese")  # added at runtime, class untouched
umbrella.set("wet", False)  # changed
parrot.remove("hungry")  # removed

assert type(umbrella) is type(suitcase) is type(parrot)
assert suitcase.names() == {"colour", "locked", "weight_kg", "smell"}
assert umbrella.get("wet") is False
assert parrot.names() == {"says", "eats"}
