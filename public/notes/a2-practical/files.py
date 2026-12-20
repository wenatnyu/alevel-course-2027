"""Lesson 29. All examples run on new files in a temporary folder."""
from pathlib import Path
from tempfile import TemporaryDirectory


def valid_scores(filename):
    scores = []
    try:
        with open(filename, "r", encoding="utf-8") as source:
            for line in source:
                try:
                    score = int(line)
                except ValueError:
                    print("Invalid integer", line.strip())
                    continue
                if 0 <= score <= 100:
                    scores.append(score)
                else:
                    print("Out of range", score)
    except FileNotFoundError:
        print("Missing file")
    return scores


def write_record(filename, student, mark, mode):
    with open(filename, mode, encoding="utf-8") as target:
        target.write(f"{student},{mark}\n")


def sequential_find(filename, target):
    # Precondition: ascending numeric ID. Stop once we have passed the key.
    with open(filename, "r", encoding="utf-8") as source:
        for line in source:
            student, mark = line.strip().split(",")
            if int(student) == target:
                return int(mark)
            if int(student) > target:
                return None
    return None


# Classroom demonstration. Create a fixed-width file locally.
# Python binary streams use byte offsets. Each record uses 32 ASCII bytes.
WIDTH = 32


def pack(student, mark):
    text = f"{student},{mark}".encode("ascii")
    if len(text) > WIDTH:
        raise ValueError("Record too long")
    return text.ljust(WIDTH, b" ")


def change_mark(filename, index, mark):
    if index < 0 or not 0 <= mark <= 100:
        raise ValueError("Check index and mark")
    offset = index * WIDTH
    with open(filename, "r+b") as records:
        records.seek(offset)
        raw = records.read(WIDTH)
        if len(raw) != WIDTH:
            raise IndexError("No complete record at that position")
        student, old = raw.decode("ascii").strip().split(",")
        records.seek(offset)
        records.write(pack(student, mark))
    return int(old)


if __name__ == "__main__":
    with TemporaryDirectory() as directory:
        folder = Path(directory)
        scores = folder / "scores.txt"
        valid_scores(scores)  # missing
        scores.write_text("85\nabsent\n105\n0\n100\n", encoding="utf-8")
        print("Accepted", valid_scores(scores))

        # Serial log in arrival order.
        log = folder / "log.txt"
        write_record(log, 9, 81, "w")
        write_record(log, 3, 70, "a")
        print("Arrival order", log.read_text(encoding="utf-8").splitlines())

        # Sequential file in ascending key order.
        ordered = folder / "ordered.txt"
        write_record(ordered, 3, 70, "w")
        write_record(ordered, 9, 81, "a")
        print("ID 9", sequential_find(ordered, 9))
        print("ID 6", sequential_find(ordered, 6))

        # Random access. Read back the changed record.
        data = folder / "marks.dat"
        with open(data, "wb") as output:
            for key, mark in [(1, 65), (2, 80), (3, 70), (4, 90)]:
                output.write(pack(key, mark))
        print("Old mark", change_mark(data, 2, 81))
        with open(data, "rb") as source:
            source.seek(2 * WIDTH)
            print("Updated record", source.read(WIDTH).decode("ascii").strip())
