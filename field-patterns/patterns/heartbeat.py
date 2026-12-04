"""A steady five-part pulse with a recurring accent."""


def heartbeat(cycles=3):
    for _ in range(cycles):
        for beat in ("pulse", "pulse", "pulse", "pulse", "accent"):
            print(beat)


if __name__ == "__main__":
    heartbeat()
