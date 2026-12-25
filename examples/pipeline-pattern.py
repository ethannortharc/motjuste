from collections.abc import Callable, Iterable
from functools import reduce

# Every stage has the same fitting: samples in, samples out.
Stage = Callable[[Iterable[float]], Iterable[float]]


def hum_out(samples: Iterable[float]) -> Iterable[float]:
    drift = 0.0
    for s in samples:
        drift += 0.05 * (s - drift)
        yield s - drift


def clicks_out(samples: Iterable[float]) -> Iterable[float]:
    a = b = 0.0
    for s in samples:
        yield sorted((a, b, s))[1]
        a, b = b, s


def level(samples: Iterable[float]) -> Iterable[float]:
    peak = 0.1
    for s in samples:
        peak = max(abs(s), peak * 0.999, 0.1)
        yield 0.8 * s / peak


def pipeline(*stages: Stage) -> Stage:
    # Each stage's output becomes the next stage's input.
    return lambda tape: reduce(lambda signal, stage: stage(signal), stages, tape)


# Swap, reorder or add a stage here; the stages themselves stay untouched.
clean = pipeline(hum_out, clicks_out, level)

raw_tape = [0.02, 0.31, 0.98, 0.28, -0.12, 0.05, -0.91, 0.07]
for sample in clean(raw_tape):
    print(f"{sample:+.2f}")
