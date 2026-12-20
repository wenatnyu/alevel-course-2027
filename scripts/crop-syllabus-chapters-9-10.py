"""Rebuild Chapters 9 and 10 with the same PDF clips as the other AS lessons."""

from render_as_syllabus_extracts import render_lessons


if __name__ == "__main__":
    render_lessons(range(41, 52))
