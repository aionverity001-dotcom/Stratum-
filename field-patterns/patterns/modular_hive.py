"""Release discrete units one at a time."""


def modular_hive(units=5):
    for index in range(units):
        print(f"unit {index + 1}")


if __name__ == "__main__":
    modular_hive()
