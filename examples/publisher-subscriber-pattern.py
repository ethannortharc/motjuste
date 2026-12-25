import asyncio
from collections import defaultdict


class Broker:
    def __init__(self):
        self._inboxes = defaultdict(list)

    def subscribe(self, topic):
        inbox = asyncio.Queue()
        self._inboxes[topic].append(inbox)  # register interest with the broker only
        return inbox

    def publish(self, topic, event):
        for inbox in self._inboxes[topic]:
            inbox.put_nowait(event)  # one copy per subscriber, without waiting


def tide_gauge(broker):
    broker.publish("tide.high", "06:40")  # knows the topic, not who listens


async def listen(inbox, react):
    while True:
        react(await inbox.get())  # each subscriber reads at its own pace
        inbox.task_done()


async def main():
    broker = Broker()
    reactions = [
        lambda at: print(f"Lock gate: open at {at}"),
        lambda at: print(f"Ferry desk: move the 7:00 boat, tide at {at}"),
        lambda at: print(f"Mussel farm: haul ropes after {at}"),
    ]
    inboxes = [broker.subscribe("tide.high") for _ in reactions]
    tasks = [asyncio.create_task(listen(i, r)) for i, r in zip(inboxes, reactions)]
    swim_club = broker.subscribe("tide.high")  # closed: its copy waits in the inbox

    tide_gauge(broker)
    await asyncio.gather(*(inbox.join() for inbox in inboxes))
    print(f"Swim club: {swim_club.qsize()} waiting")


asyncio.run(main())
