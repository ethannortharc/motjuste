from dataclasses import dataclass


@dataclass(frozen=True)
class Artifact:
    name: str
    signature_valid: bool
    malware_found: bool
    critical_flaws: int
    licence: str


CHECKS = {
    "signature": lambda a: a.signature_valid,
    "malware": lambda a: not a.malware_found,
    "flaws": lambda a: a.critical_flaws == 0,
    "licence": lambda a: a.licence in {"MIT", "Apache-2.0"},
}


class TrustedStore:
    def __init__(self) -> None:
        self._sealed: dict[str, Artifact] = {}

    def admit(self, artifact: Artifact) -> list[str]:
        failed = [name for name, passes in CHECKS.items() if not passes(artifact)]
        if not failed:  # only a full pass marks the artifact as trusted
            self._sealed[artifact.name] = artifact
        return failed

    def pull(self, name: str) -> Artifact:
        return self._sealed[name]  # unverified names raise KeyError


store = TrustedStore()
store.admit(Artifact("tern-base:3.2", True, False, 0, "MIT"))
failed = store.admit(Artifact("quillpdf:1.9", True, False, 1, "MIT"))
print("quillpdf:1.9 rejected:", failed)  # ['flaws']

base_image = store.pull("tern-base:3.2")  # the workload never pulls from outside
