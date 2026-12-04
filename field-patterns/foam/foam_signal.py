"""Fragments mutate, branch, recede, and occasionally overflow."""

import random


def foam_signal(steps=30, seed=None, max_fragments=15):
    rng = random.Random(seed)
    fragments = ["signal"]

    for _ in range(steps):
        next_fragments = []

        for fragment in fragments:
            r = rng.random()

            if r < 0.4:
                next_fragments.extend((fragment + ".", fragment + "~"))
            elif r < 0.7:
                next_fragments.append(
                    fragment[1:] if len(fragment) > 1 else fragment
                )
            else:
                next_fragments.append(fragment)

        if rng.random() < 0.25:
            next_fragments.append("overflow")

        fragments = next_fragments[:max_fragments]
        print(" ".join(fragments) if fragments else "(empty)")


if __name__ == "__main__":
    foam_signal()
