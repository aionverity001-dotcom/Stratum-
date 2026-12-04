"""Represent compression as nested containment."""


def reliquary(layers=5):
    if layers < 1:
        return "empty"

    return "(" * layers + "core" + ")" * layers


if __name__ == "__main__":
    print(reliquary())
