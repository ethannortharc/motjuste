import time
from pathlib import Path

MOISTURE = Path("/dev/fern/moisture")  # a plain number, 0 to 100
TAP = Path("/dev/fern/tap")

DRY_BELOW = 30  # two constants do the work of a config service
POUR_SECONDS = 20


def soil_is_dry() -> bool:
    return int(MOISTURE.read_text()) < DRY_BELOW


def pour() -> None:
    TAP.write_text("open")
    try:
        time.sleep(POUR_SECONDS)
    finally:
        TAP.write_text("closed")


if __name__ == "__main__":
    # The whole job in one readable line. Cron runs it hourly,
    # so a missed pour is retried without any queue.
    if soil_is_dry():
        pour()
