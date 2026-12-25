import selectors
import socket

sel = selectors.DefaultSelector()
readings = []

def admit(gate):
    buoy, _ = gate.accept()
    buoy.setblocking(False)
    sel.register(buoy, selectors.EVENT_READ, log)  # new source, paired with its handler

def log(buoy):
    data = buoy.recv(1024)  # already readable, so this returns at once
    if data:
        readings.append(data)
    else:
        sel.unregister(buoy)
        buoy.close()

def answer(radio):
    call, ship = radio.recvfrom(1024)
    radio.sendto(b"heard: " + call, ship)

gate = socket.create_server(("", 7070))
gate.setblocking(False)
sel.register(gate, selectors.EVENT_READ, admit)

for port in (9016, 9072):
    radio = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    radio.bind(("", port))
    radio.setblocking(False)
    sel.register(radio, selectors.EVENT_READ, answer)

while True:
    for key, _ in sel.select():  # the one thread waits here, on every line at once
        key.data(key.fileobj)    # dispatch: run the handler registered for this line
