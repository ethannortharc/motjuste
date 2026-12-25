import asyncio
import queue
import subprocess
import threading

orders: queue.Queue[bytes] = queue.Queue(maxsize=5)  # all that both layers share


async def accept_upload(reader: asyncio.StreamReader, writer: asyncio.StreamWriter) -> None:
    photo = await reader.read()  # async layer: other uploads proceed meanwhile
    try:
        orders.put_nowait(photo)  # hand over without ever blocking the loop
        writer.write(b"queued\n")
    except queue.Full:
        writer.write(b"lab is busy, try again\n")
    await writer.drain()
    writer.close()
    await writer.wait_closed()


def print_photos() -> None:
    while True:
        photo = orders.get()  # sync layer: sleep until there is work
        try:
            subprocess.run(["lp", "-d", "darkroom", "-"], input=photo)  # block until done
        finally:
            orders.task_done()


async def main() -> None:
    for n in range(1, 4):
        threading.Thread(target=print_photos, name=f"thread-{n}", daemon=True).start()
    server = await asyncio.start_server(accept_upload, "127.0.0.1", 8080)
    async with server:
        await server.serve_forever()


asyncio.run(main())
