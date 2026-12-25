from pathlib import Path
from socket import create_connection

BOARD = ("board.harbour.internal", 9100)


def post_tide_notice(station):
    # Only named steps here: no parsing, no comparing, no sockets.
    readings = read_gauge(station)
    high = find_high_tide(readings)
    notice = write_notice(high)
    pin_to_board(notice)


# One level down: each helper holds the mechanics of one step.
def read_gauge(station):
    text = Path(f"{station}.csv").read_text()
    rows = [r.split(";") for r in text.split()]
    return [(t, float(m)) for t, m in rows]


def find_high_tide(readings):
    return max(readings, key=lambda r: r[1])


def write_notice(high):
    time, metres = high
    return f"High tide {time}, {metres:.1f} m"


def pin_to_board(notice):
    with create_connection(BOARD) as s:
        s.sendall(notice.encode())
