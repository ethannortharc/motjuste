import json
import os


class CrateStore:
    def __init__(self, path):
        self.crates = 0
        self.log = open(path, "a+b")
        self._recover()

    def _recover(self):
        self.log.seek(0)
        intact = 0
        for line in self.log:
            if not line.endswith(b"\n"):  # half-written by the crash, never confirmed
                break
            self._apply(json.loads(line))  # replay in the original order
            intact += len(line)
        self.log.truncate(intact)

    def record(self, delta):
        entry = {"delta": delta}
        self.log.write(json.dumps(entry).encode() + b"\n")  # append the intent first
        self.log.flush()
        os.fsync(self.log.fileno())  # wait until it is really on disk
        self._apply(entry)  # only now change the state

    def _apply(self, entry):
        self.crates += entry["delta"]


store = CrateStore("quay9.log")
for delta in (40, -12, +30, -9, +24):
    store.record(delta)

restarted = CrateStore("quay9.log")  # memory is gone, the file is not
print(restarted.crates)  # 73
