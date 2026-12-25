from queue import Queue
from threading import Thread

NO_MORE_ORDERS = object()  # the known message: no real order can ever equal it


def order_desk(belt: Queue) -> None:
    for order in (41, 42, 43):
        belt.put(order)
    belt.put(NO_MORE_ORDERS)  # sent through the same queue, behind the last order


def packer(belt: Queue, packed: list[int]) -> None:
    while True:
        item = belt.get()
        if item is NO_MORE_ORDERS:  # every earlier order is already packed
            return  # the consumer ends itself
        packed.append(item)


belt: Queue = Queue()
packed: list[int] = []

worker = Thread(target=packer, args=(belt, packed))
worker.start()
order_desk(belt)
worker.join()

print(packed)
