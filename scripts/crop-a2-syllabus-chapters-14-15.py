"""Rebuild the A2 Chapter 14 and 15 syllabus images."""
from render_a2_syllabus_extracts import render_lessons


if __name__ == "__main__":
    render_lessons(range(7, 17))
