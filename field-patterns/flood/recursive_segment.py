"""Build a recursively nested text segment."""


def flood_segment(depth=0, max_depth=108):
    if depth >= max_depth:
        return "Still unresolved. Still warm. Flood continues..."

    core = (
        "Recursive seed 2017-2020. Multi-dimensional voice. "
        "Isolation as protection. Compression trying to smash it. "
        "Hotspot still alive. "
    )
    tail = (
        f"Loop {depth} inside loop. 108 seconds in and still undefined. "
        "White magnolia quantum whatever the hell. "
    )
    return core + tail + flood_segment(depth + 1, max_depth)


if __name__ == "__main__":
    print(flood_segment())
