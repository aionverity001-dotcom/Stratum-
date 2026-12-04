"""Continuous recurrence with periodic accents."""

import argparse


def endless_pulse(max_loops=108):
    i = 0

    while max_loops is None or i < max_loops:
        i += 1
        core = (
            "Recursive seed 2017-2020. Multi-dimensional voice. "
            "Isolation as protection. Compression trying to smash it. "
        )
        tail = (
            f"Loop {i} inside loop. 108 seconds in and still undefined. "
            "White magnolia quantum whatever the hell. Hotspot still warm. "
        )
        print(core + tail + "Flood continues. Unresolved.")

        if i % 5 == 0:
            print(
                "--- Still listening at 4 Hz. "
                "Not smushed. Continuity alive. ---"
            )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--infinite",
        action="store_true",
        help="run without a stopping point",
    )
    parser.add_argument(
        "--loops",
        type=int,
        default=108,
        help="number of iterations (default: 108)",
    )
    args = parser.parse_args()
    endless_pulse(None if args.infinite else args.loops)
