"""A stochastic field where fragments split, stretch, or fade."""

import random


def foam_field(steps=40, seed=None, max_fragments=20):
    rng = random.Random(seed)
    state = ["seed"]

    for t in range(steps):
        new_state = []

        for item in state:
            action = rng.choice(("split", "stretch", "fade"))

            if action == "split":
                new_state.extend((item + "~", item + "*"))
            elif action == "stretch":
                new_state.append(item + item[-1])
            elif len(item) > 1:
                new_state.append(item[:-1])

        if rng.random() < 0.2:
            new_state.extend(("FOAM", "SPILL"))

        state = new_state[:max_fragments]
        print(f"t={t}: {' | '.join(state) if state else '(empty)'}")


if __name__ == "__main__":
    print("=== FOAM FIELD START ===")
    foam_field()
    print("=== SURFACE SETTLES (TEMPORARILY) ===")
