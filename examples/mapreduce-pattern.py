from collections import Counter, defaultdict
from concurrent.futures import ProcessPoolExecutor

SHEETS = [
    ["ember", "lantern", "ember", "pondwing", "ember", "lantern"],
    ["pondwing", "pondwing", "lantern", "pondwing", "ember", "pondwing"],
    ["lantern", "ember", "pondwing", "lantern", "pondwing", "lantern", "ember"],
    ["ember", "lantern", "ember", "ember", "pondwing", "ember"],
]


def count_sheet(sheet: list[str]) -> Counter[str]:
    return Counter(sheet)


def add_up(group: tuple[str, list[int]]) -> tuple[str, int]:
    moth, counts = group
    return moth, sum(counts)


def main() -> None:
    with ProcessPoolExecutor() as nodes:
        # Map: each sheet is counted on its own, in parallel
        partials = nodes.map(count_sheet, SHEETS)

        # Shuffle: bring the partial counts for the same moth together
        groups: defaultdict[str, list[int]] = defaultdict(list)
        for partial in partials:
            for moth, count in partial.items():
                groups[moth].append(count)

        # Reduce: each moth is added up on its own, in parallel
        totals = dict(nodes.map(add_up, groups.items()))

    print(totals)


if __name__ == "__main__":
    main()
