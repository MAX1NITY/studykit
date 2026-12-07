"""
Assembles an authored paper from a compact source file into the bank's JSON.

The papers are written by hand, not generated, and the risk in writing ninety
questions by hand is clerical rather than intellectual: an answer index that
points at the wrong option marks every attempt wrong and nobody finds out.

So the source never names an index. A correct option is written with a leading
"*", and this works out the indexes after shuffling, which means the two cannot
disagree. Shuffling is seeded from the paper id so the file is reproducible.

The fairness rule that the papers failed on their first pass is enforced here
rather than discovered later: a correct option may not run far longer than its
distractors, because "pick the longest" should not beat knowing the material.

    python3 scripts/build-paper.py content/exams/core1-exam-5.src.py
"""

import json
import random
import re
import sys
from pathlib import Path


def words(text):
    return len(text.strip().split())


SKEW_RATIO = 1.4
SKEW_WORDS = 4


def build(src_path):
    src = {}
    code = compile(Path(src_path).read_text(), str(src_path), "exec")
    exec(code, src)

    paper_id = src["PAPER_ID"]
    questions = src["QUESTIONS"]

    rng = random.Random(src.get("SEED", abs(hash(paper_id)) % (2**31)))

    out = []
    problems = []

    for q in questions:
        item = {
            "id": q["id"],
            "kind": q["kind"],
            "domain": q["objective"][0] + ".0",
            "objective": q["objective"],
            "difficulty": q["difficulty"],
            "stem": q["stem"],
        }

        if q["kind"] in ("single", "multiple"):
            marked = [
                {"text": o.lstrip("*").strip(), "correct": o.startswith("*")}
                for o in q["options"]
            ]

            right = [o for o in marked if o["correct"]]
            if not right:
                problems.append(f"{q['id']}: no option marked correct")
                continue
            if q["kind"] == "single" and len(right) != 1:
                problems.append(f"{q['id']}: single needs exactly one correct option")
            if q["kind"] == "multiple" and len(right) < 2:
                problems.append(f"{q['id']}: multiple needs two or more")

            # Fairness, before the options are committed to the file.
            lengths = [words(o["text"]) for o in marked]
            r = max(words(o["text"]) for o in marked if o["correct"])
            wrong = [words(o["text"]) for o in marked if not o["correct"]]
            mean = sum(wrong) / len(wrong)
            if r > mean * SKEW_RATIO and r >= mean + SKEW_WORDS:
                problems.append(
                    f"{q['id']}: correct option is {r} words against a "
                    f"{mean:.1f}-word distractor average"
                )

            rng.shuffle(marked)
            item["options"] = [o["text"] for o in marked]
            item["answer_indexes"] = [
                i for i, o in enumerate(marked) if o["correct"]
            ]

        elif q["kind"] == "ordering":
            item["steps"] = q["steps"]

        elif q["kind"] in ("matching", "diagram"):
            item["pairs"] = [{"left": l, "right": r} for l, r in q["pairs"]]
            if q["kind"] == "diagram":
                item["diagram"] = q["diagram"]

        item["explanation"] = q["explanation"]
        out.append(item)

    if problems:
        print(f"{len(problems)} problem(s):", file=sys.stderr)
        for p in problems:
            print("  " + p, file=sys.stderr)
        sys.exit(1)

    paper = {
        "id": paper_id,
        "title": src["TITLE"],
        "exam": src.get("EXAM", "220-1201"),
        "minutes": src.get("MINUTES", 90),
        "questions": out,
    }

    dest = Path(src_path).with_suffix("").with_suffix(".json")
    dest.write_text(json.dumps(paper, indent=1) + "\n")
    print(f"{paper_id}: {len(out)} questions -> {dest}")


if __name__ == "__main__":
    build(sys.argv[1])
