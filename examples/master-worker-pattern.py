from concurrent.futures import ProcessPoolExecutor, as_completed

import numpy as np
from PIL import Image
from scipy.ndimage import label


def count_seals(tile: np.ndarray) -> int:
    _, seals = label(tile < 60)
    return seals


def survey(path: str) -> int:
    photo = np.asarray(Image.open(path).convert("L"))

    # Split: the desk cuts one photo into 12 independent tiles.
    tiles = [
        tile
        for band in np.array_split(photo, 4, axis=0)
        for tile in np.array_split(band, 3, axis=1)
    ]

    total = 0
    with ProcessPoolExecutor(max_workers=4) as counters:
        # Hand out: each free counter process takes the next tile.
        jobs = [counters.submit(count_seals, tile) for tile in tiles]

        # Gather: counts are added in whatever order they come back.
        for job in as_completed(jobs):
            total += job.result()
            print(f"{total} seals so far")
    return total


if __name__ == "__main__":
    survey("tarrow-bank.png")
