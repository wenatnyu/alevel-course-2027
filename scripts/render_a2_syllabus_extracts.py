"""Render A2 lesson objectives and matching guidance from the supplied syllabus."""
from pathlib import Path

import fitz

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / "Syllabus 2027-2029.pdf"
OUT = ROOT / "public" / "syllabus"

# Printed page and vertical intervals in PDF points. Keep both columns together,
# including the section title and the column headings for non-adjacent rows.
LESSONS = {
    1: (32, [(258, 411)]),
    2: (32, [(433, 571)]),
    3: (32, [(433, 475), (571, 605)]),
    4: (33, [(84, 218)]),
    5: (33, [(84, 238)]),
    6: (33, [(84, 126), (238, 318)]),
    7: (33, [(364, 547)]),
    8: (33, [(364, 406), (547, 581)]),
    9: (33, [(605, 682)]),
    10: (33, [(605, 647), (665, 743)]),
    11: (34, [(106, 228)]),
    12: (34, [(106, 149), (228, 294)]),
    13: (34, [(106, 149), (294, 343)]),
    14: (34, [(367, 409), (501, 566)]),
    15: (34, [(367, 501)]),
    16: (34, [(367, 409), (566, 604)]),
    17: (35, [(106, 247)]),
    18: (35, [(106, 149), (214, 345)]),
    19: (35, [(106, 149), (345, 427)]),
    20: (35, [(448, 662)]),
    21: (36, [(106, 291)]),
    22: (36, [(106, 149), (291, 435)]),
    23: (36, [(481, 599)]),
    24: (36, [(481, 523), (599, 712)]),
    25: (37, [(106, 318), (522, 585)]),
    26: (37, [(106, 149), (318, 522)]),
    27: (37, [(604, 763)]),
    28: (38, [(106, 623)]),
    29: (38, [(639, 795)]),
}


# Keep a complete, zoomable original plus two readable views of the long 20.1 table.
PARADIGMS = {"methods": [(106, 376)], "objects": [(106, 181), (376, 623)]}


def render_lessons(numbers):
    OUT.mkdir(parents=True, exist_ok=True)
    with fitz.open(SOURCE) as syllabus:
        for lesson in numbers:
            page, rows = LESSONS[lesson]
            render_extract(syllabus, page, rows, f"syllabus-a2-lesson-{lesson:02}")
            if lesson == 28:
                for name, part in PARADIGMS.items():
                    render_extract(syllabus, page, part, f"syllabus-a2-lesson-28-{name}")


def render_extract(syllabus, page, rows, stem):
    height = sum(bottom - top for top, bottom in rows)
    with fitz.open() as extract:
        target = extract.new_page(width=489, height=height)
        offset = 0
        for top, bottom in rows:
            target.show_pdf_page(
                fitz.Rect(0, offset, 489, offset + bottom - top),
                syllabus, page - 1, clip=fitz.Rect(53, top, 542, bottom),
            )
            offset += bottom - top
        pix = target.get_pixmap(matrix=fitz.Matrix(3, 3))
        pix.save(OUT / f"{stem}.png")
        print(stem, pix.width, pix.height)


if __name__ == "__main__":
    render_lessons(LESSONS)
