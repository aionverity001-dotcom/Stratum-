"""A simple archive whose later entries revisit earlier states."""


def curiosity_field(max_depth=18):
    memory = []

    for depth in range(max_depth):
        if depth < 6:
            line = f"[{depth}] archive stable"
        elif depth < 12:
            line = f"[{depth}] archive stable, but leaning"
        elif depth < 17:
            earlier = memory[depth - 6]
            line = f"[{depth}] {earlier} // seen again from another angle"
        else:
            line = f"[{depth}] no error detected. continue looking."

        print(line)
        memory.append(line)


if __name__ == "__main__":
    print("=== FIELD START ===")
    curiosity_field()
    print("=== FIELD HOLDS ===")
