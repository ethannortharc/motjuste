import asyncio
from dataclasses import dataclass


@dataclass(order=True, frozen=True)
class Sample:
    priority: int  # compared first: 1 is most urgent
    arrival: int   # breaks ties, so equal priorities stay in arrival order


async def ward(queue: asyncio.PriorityQueue[Sample]) -> None:
    for arrival, priority in enumerate([3, 3, 3, 3, 2, 3, 1], start=1):
        # The producer assigns the priority when it sends the sample.
        await queue.put(Sample(priority, arrival))


async def analyser(queue: asyncio.PriorityQueue[Sample]) -> None:
    while True:
        # The consumer gets the most urgent sample, not the oldest one.
        sample = await queue.get()
        await asyncio.sleep(0.05)
        print(f"tested sample {sample.arrival} (P{sample.priority})")
        queue.task_done()


async def main() -> None:
    queue: asyncio.PriorityQueue[Sample] = asyncio.PriorityQueue()
    await ward(queue)
    worker = asyncio.create_task(analyser(queue))
    await queue.join()  # tested in the order 7, 5, 1, 2, 3, 4, 6
    worker.cancel()


asyncio.run(main())
