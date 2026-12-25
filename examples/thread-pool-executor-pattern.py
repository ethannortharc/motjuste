from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from threading import current_thread

from PIL import Image, ImageOps

RAW = Path("moths/june-14/raw")
DONE = Path("moths/june-14/developed")


def develop(photo: Path) -> str:
    with Image.open(photo) as image:
        ImageOps.autocontrast(image.convert("RGB")).save(DONE / photo.name)
    return current_thread().name


def main() -> None:
    DONE.mkdir(parents=True, exist_ok=True)
    photos = sorted(RAW.glob("*.jpg"))

    # At most three threads exist, however many photos there are.
    with ThreadPoolExecutor(max_workers=3, thread_name_prefix="thread") as pool:
        # submit() only queues the photo; a free thread picks it up later.
        jobs = {pool.submit(develop, photo): photo for photo in photos}

        for job in as_completed(jobs):
            # The same three thread names come back again and again.
            print(f"{jobs[job].name} developed by {job.result()}")
    # Leaving the block waits for the queue to empty, then ends the threads.


if __name__ == "__main__":
    main()
