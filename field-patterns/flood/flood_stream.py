"""Yield a finite stream of nested loop fragments."""


def flood_stream(max_depth=108):
    for depth in range(max_depth):
        yield f"Loop {depth} inside loop. Still unresolved."


if __name__ == "__main__":
    for fragment in flood_stream():
        print(fragment)
