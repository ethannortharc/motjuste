interface Bell {
  ring(): void;
}

class CopperBell implements Bell {
  constructor(private readonly room: number) {}

  ring(): void {
    console.log(`DING in room ${this.room}`);
  }
}

// Same interface as a real bell, but ringing it does nothing.
class SilentBell implements Bell {
  ring(): void {}
}

const SILENT: Bell = new SilentBell();

const booked = new Map<number, Bell>([
  [1, new CopperBell(1)],
  [2, new CopperBell(2)],
  [4, new CopperBell(4)],
]);

function bellFor(room: number): Bell {
  return booked.get(room) ?? SILENT; // absence is settled here, once
}

const rooms = [1, 2, 3, 4].map((id) => ({ id, bell: bellFor(id) }));

for (const room of rooms) {
  room.bell.ring(); // no check: room 3 simply stays quiet
}
