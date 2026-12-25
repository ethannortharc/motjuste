from dataclasses import dataclass, field


class LoomStopped(Exception):
    """The loom has halted and needs a person."""


@dataclass
class Loom:
    name: str
    fallen_pins: set[int] = field(default_factory=set)
    stopped: bool = False
    picks_woven: int = 0
    causes: list[str] = field(default_factory=list)

    def weave_pick(self) -> None:
        if self.fallen_pins:  # detect: checked before every pick, not after the roll
            self.stopped = True  # stop: the loom brakes itself, nobody has to be watching
        if self.stopped:
            raise LoomStopped(f"{self.name}: threads down {sorted(self.fallen_pins)}")
        self.picks_woven += 1

    def restart(self, *, tied: set[int], cause: str) -> None:
        if not cause.strip():  # no restart until the root cause is named
            raise ValueError("Name the root cause before restarting")
        self.fallen_pins -= tied
        self.causes.append(cause)
        self.stopped = False


loom = Loom("Loom 7")
loom.weave_pick()
loom.fallen_pins.add(12)

try:
    loom.weave_pick()
except LoomStopped as stop:  # the flawed pick is never woven
    print(stop)
    loom.restart(tied={12}, cause="Rough guide eye, replaced")

loom.weave_pick()
