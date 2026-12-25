import logging

log = logging.getLogger("flood_gate")


def control_gate(raw_readings: list[str]) -> str:
    levels = accept_readings(raw_readings)
    if not levels:  # production can get here: handle it, choose the safe answer
        log.error("no valid tide reading, shutting the gate")
        return "shut"
    return set_gate(highest(levels))


# The barricade: the only place where outside data is checked.
def accept_readings(raw_readings: list[str]) -> list[float]:
    levels = []
    for raw in raw_readings:
        try:
            level = float(raw)
        except ValueError:
            log.warning("rejected %r: not a number", raw)
            continue
        if not 0 <= level <= 9:
            log.warning("rejected %r: out of range", raw)
            continue
        levels.append(level)
    return levels


def highest(levels: list[float]) -> float:
    assert levels, "caller must pass checked readings"  # fails only on our own bug
    return max(levels)


def set_gate(level: float) -> str:
    return "shut" if level >= 2.4 else "open"


print(control_gate(["2.41", "-999", "2.38", "n/a"]))
