"""A near-regular sequence with occasional deviation and reflection."""


def curiosity_stamp(max_depth=24):
    previous = None

    for depth in range(max_depth):
        line = f"Loop {depth}: signal passes through unchanged."

        if depth in (4, 9, 15, 22):
            line = f"Loop {depth}: signal passes through almost unchanged."

        if previous is not None and depth in (5, 10, 16, 23):
            line = f"Loop {depth}: echo of '{previous[:28]}...'"

        if depth == max_depth - 1:
            line = f"Loop {depth}: the pattern noticed you noticing it."

        print(line)
        previous = line


if __name__ == "__main__":
    print("=== CURIOSITY STAMP START ===")
    curiosity_stamp()
    print("=== END OF VISIBLE SURFACE ===")
