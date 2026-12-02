/**
 * Marking the authored paper, through the same path the app uses.
 *
 * The harness is gone, so this stands in for it: it presents all 90
 * questions exactly as the browser receives them, answers them in the terms
 * the browser would send back, and checks the marks. If presentation and
 * interpretation ever drift apart, a correct answer silently starts marking
 * wrong, which is the one failure nobody would report as a bug.
 */
import assert from "node:assert/strict";

const { BANK, markPaper, presentedPaper } = await import("../lib/exam/bank.ts");
const { present, interpret } = await import("../lib/exam/select.ts");
const { DIAGRAMS } = await import("../lib/exam/diagrams.ts");

// ------------------------------------------------- nothing leaks to the client
const shown = presentedPaper();
assert.equal(shown.length, 90);
const wire = JSON.stringify(shown);
assert.ok(!wire.includes("answer_indexes"), "the paper must not carry answer indexes");
assert.ok(!wire.includes("explanation"), "the paper must not carry explanations");
for (const q of shown) {
  assert.ok(!("pairs" in q), `${q.id}: the pairing leaked`);
  assert.ok(!("steps" in q) || Array.isArray(q.steps), `${q.id}: bad steps`);
}

// Diagram questions must carry a drawing the client can actually render.
const diagrams = shown.filter((q) => q.kind === "diagram");
assert.ok(diagrams.length >= 1, "the paper should have at least one diagram question");
for (const q of diagrams) {
  assert.ok(DIAGRAMS[q.diagram], `${q.id}: names a diagram that does not exist`);
  assert.ok(Array.isArray(q.lefts) && q.lefts.length >= 4, `${q.id}: no lettered points`);
  assert.ok(Array.isArray(q.rights), `${q.id}: no labels to assign`);
}

/** Answers one question the way somebody who knew the answer would. */
function perfectAnswer(q) {
  const view = present(q);
  if (q.kind === "single" || q.kind === "multiple") {
    const right = q.answer_indexes.map((i) => q.options[i]);
    return { picked: view.options.map((t, i) => (right.includes(t) ? i : -1)).filter((i) => i >= 0) };
  }
  if (q.kind === "ordering") {
    return { arranged: q.steps.map((text) => view.steps.indexOf(text)) };
  }
  return { chose: q.pairs.map((p) => view.rights.indexOf(p.right)) };
}

// ------------------------------------------------------------- a perfect paper
const perfect = {};
for (const q of BANK.questions) perfect[q.id] = perfectAnswer(q);

const full = markPaper(perfect);
assert.equal(full.percent, 100, "answering every question correctly must score 100");
assert.equal(full.answered, 90);
for (const q of BANK.questions) {
  assert.equal(full.marks[q.id].score, 100, `${q.id} (${q.kind}) did not mark full`);
}
assert.ok(full.byDomain.every((d) => d.percent === 100));
assert.ok(full.byObjective.every((o) => o.percent === 100));

// ------------------------------------------------------------- a blank paper
const blank = markPaper({});
assert.equal(blank.percent, 0, "an unanswered paper scores zero");
assert.equal(blank.answered, 0);
assert.equal(blank.byDomain.length, 5, "every domain still reports");
assert.equal(blank.byObjective.length, 27, "every objective still reports");
assert.ok(blank.byObjective.every((o) => o.percent === 0));

// Domain question counts must match the real weighting.
assert.deepEqual(
  Object.fromEntries(blank.byDomain.map((d) => [d.domain, d.questions])),
  { "1.0": 12, "2.0": 21, "3.0": 22, "4.0": 10, "5.0": 25 },
);

// -------------------------------------------------------- a wrong-everywhere paper
const wrong = {};
for (const q of BANK.questions) {
  const view = present(q);
  if (q.kind === "single" || q.kind === "multiple") {
    const right = q.answer_indexes.map((i) => q.options[i]);
    const bad = view.options.map((t, i) => (right.includes(t) ? -1 : i)).filter((i) => i >= 0);
    wrong[q.id] = { picked: [bad[0]] };
  } else if (q.kind === "ordering") {
    wrong[q.id] = { arranged: q.steps.map((t) => view.steps.indexOf(t)).reverse() };
  } else {
    // Rotate every label by one, so nothing lands on its own point.
    const correct = q.pairs.map((p) => view.rights.indexOf(p.right));
    wrong[q.id] = { chose: correct.map((_, i) => correct[(i + 1) % correct.length]) };
  }
}
const bad = markPaper(wrong);
assert.ok(bad.percent < 20, `a wrong paper should score low, got ${bad.percent}%`);

// ------------------------------------------- "what to work on" actually ranks
// Answer domain 2.0 perfectly and 5.0 wrongly; 5.0 objectives must rank worse.
const mixed = {};
for (const q of BANK.questions) {
  mixed[q.id] = q.domain === "5.0" ? wrong[q.id] : perfect[q.id];
}
const partial = markPaper(mixed);
const net = partial.byDomain.find((d) => d.domain === "2.0");
const trouble = partial.byDomain.find((d) => d.domain === "5.0");
assert.equal(net.percent, 100);
assert.ok(trouble.percent < 30, `troubleshooting should be weak, got ${trouble.percent}%`);
assert.ok(
  partial.byObjective[0].domain === "5.0",
  "the worst objective should come from the domain that went badly",
);
assert.ok(
  partial.byObjective.at(-1).percent === 100,
  "the strongest objective should be at the end",
);
// Every objective carries the title the student needs to look it up.
assert.ok(partial.byObjective.every((o) => o.title.length > 10), "objectives need titles");

console.log(
  `exam marking: ok - perfect ${full.percent}%, blank ${blank.percent}%, ` +
    `wrong ${bad.percent}%, mixed ${partial.percent}%`,
);
