"""Render the official syllabus rows used on the AS Chapter 3–12 openers."""

from pathlib import Path
import fitz

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / "Syllabus 2027-2029.pdf"
OUT = ROOT / "public" / "syllabus"

# PDF page, followed by one or more complete vertical intervals in PDF points.
# Joining only the rows taught in the lesson keeps the two printed columns aligned.
LESSONS = {
    11: (17, [(346, 487), (546, 566)]),
    12: (17, [(566, 716)]),
    13: (17, [(487, 546)]),
    14: (17, [(716, 801)]),
    15: (18, [(81, 324)]),
    16: (18, [(323, 536)]),
    17: (19, [(83, 372)]),
    18: (19, [(372, 587)]),
    19: (19, [(587, 750)]),
    20: (20, [(81, 157), (210, 312)]),
    21: (20, [(312, 347)]),
    22: (20, [(157, 190)]),
    23: (20, [(189, 210)]),
    24: (22, [(81, 198)]),
    25: (23, [(83, 226)]),
    26: (23, [(226, 392)]),
    27: (23, [(412, 643)]),
    28: (23, [(643, 783)]),
    29: (24, [(106, 213), (272, 305)]),
    30: (24, [(106, 150), (213, 272), (305, 373)]),
    31: (24, [(394, 546)]),
    32: (24, [(394, 468), (513, 577)]),
    33: (25, [(84, 252)]),
    34: (25, [(106, 150), (252, 331)]),
    35: (25, [(106, 150), (331, 381)]),
    36: (25, [(403, 591)]),
    37: (25, [(425, 469), (532, 670)]),
    38: (25, [(425, 469), (624, 750)]),
    39: (26, [(343, 744)]),
    40: (27, [(84, 201)]),
    41: (27, [(268, 421)]),
    42: (27, [(443, 594)]),
    43: (27, [(443, 485), (594, 773)]),
    44: (28, [(84, 185)]),
    45: (28, [(228, 380)]),
    46: (28, [(400, 551)]),
    47: (28, [(400, 531)]),
    48: (28, [(400, 513)]),
    49: (28, [(572, 668)]),
    50: (29, [(84, 270)]),
    51: (29, [(84, 270)]),
    52: (29, [(315, 565)]),
    53: (29, [(587, 692)]),
    54: (29, [(587, 645), (692, 777)]),
    55: (30, [(84, 177), (226, 333)]),
    56: (30, [(84, 146), (177, 226), (278, 333)]),
    57: (30, [(378, 450), (531, 579)]),
    58: (30, [(378, 531)]),
    59: (30, [(600, 712)]),
    60: (30, [(600, 748)]),
    61: (31, [(84, 275)]),
    62: (31, [(84, 127), (230, 327)]),
    63: (31, [(84, 127), (327, 409)]),
}

# Some objectives span two pages. Preserve each page's own headings and column order.
CONTINUATIONS = {
    38: (26, [(84, 321)]),
    39: (27, [(108, 155)]),
    43: (28, [(84, 106), (151, 186)]),
    54: (30, [(84, 127), (312, 333)]),
}


def render(syllabus, lesson, page, rows):
    # Keep the full objectives column when the guidance column is blank.
    left, right = 53, 298 if lesson in {27, 42, 43, 44, 49, 53, 54, 57} else 542
    with fitz.open() as extract:
        parts = [(page, rows)]
        if lesson in CONTINUATIONS:
            parts.append(CONTINUATIONS[lesson])
        height = sum(bottom - top for _, group in parts for top, bottom in group)
        target = extract.new_page(width=right - left, height=height + 5 * (len(parts) - 1))
        offset = 0
        for number, group in parts:
            for top, bottom in group:
                target.show_pdf_page(
                    fitz.Rect(0, offset, right - left, offset + bottom - top),
                    syllabus, number - 1, clip=fitz.Rect(left, top, right, bottom),
                )
                offset += bottom - top
            offset += 5
        pix = target.get_pixmap(matrix=fitz.Matrix(3, 3))
        pix.save(OUT / f"syllabus-lesson-{lesson}.png")
        print(lesson, pix.width, pix.height)


def render_lessons(numbers):
    with fitz.open(SOURCE) as syllabus:
        for number in numbers:
            render(syllabus, number, *LESSONS[number])


if __name__ == "__main__":
    render_lessons(LESSONS)
