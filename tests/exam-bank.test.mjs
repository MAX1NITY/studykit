/**
 * The shipped Core 1 practice exam.
 *
 * This bank is fixed content rather than generated, which means a mistake in
 * it is permanent and silent: a question with its answer index out of range
 * marks every attempt wrong, and nobody finds out except the person
 * revising from it. These checks are the only thing standing in for a second
 * author.
 */
import assert from "node:assert/strict";

const { BANKS } = await import("../lib/exam/bank.ts");
const { DOMAINS, OBJECTIVE_IDS, EXAM, domainQuota } = await import("../lib/exam/core1.ts");

assert.ok(BANKS.length >= 1, "there must be at least one paper");
assert.equal(
  new Set(BANKS.map((b) => b.id)).size,
  BANKS.length,
  "paper ids must be unique",
);

// A stem must not repeat across papers either. Within a paper a repeat is a
// clerical slip; across papers it quietly destroys the point of a second
// paper, because the student is re-sitting a question rather than meeting a
// new one. Compared on the words that carry meaning, so rewording a stem
// slightly does not count as a fresh question.
const meaningful = (stem) =>
  stem
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 3)
    .join(" ");

const stemsSeen = new Map();
for (const b of BANKS) {
  for (const q of b.questions) {
    const key = meaningful(q.stem);
    const earlier = stemsSeen.get(key);
    assert.ok(
      !earlier,
      `${b.id} ${q.id} repeats the stem of ${earlier}: a paper the student ` +
        `has sat teaches nothing when it reappears`,
    );
    stemsSeen.set(key, `${b.id} ${q.id}`);
  }
}

// No question id may repeat across papers: attempts are keyed by question id,
// so a collision would mark one paper's answer against another's question.
const everyId = BANKS.flatMap((b) => b.questions.map((q) => `${b.id}:${q.id}`));
assert.equal(new Set(everyId).size, everyId.length);

for (const exam of BANKS) {
const paper = exam.title;
const qs = exam.questions;

// ------------------------------------------------------- shape of the paper
assert.equal(qs.length, EXAM.questions, `${paper}: a full paper is ${EXAM.questions} questions`);
assert.equal(exam.minutes, EXAM.minutes);

const quota = domainQuota(EXAM.questions);
const byDomain = {};
for (const q of qs) byDomain[q.domain] = (byDomain[q.domain] ?? 0) + 1;
assert.deepEqual(byDomain, quota, `${paper}: domain counts must match the published weights`);

// Performance-based questions: CompTIA says expect two to five.
const pbq = qs.filter((q) => ["ordering", "matching", "diagram"].includes(q.kind));
assert.ok(pbq.length >= 2 && pbq.length <= 5, `${paper}: ${pbq.length} PBQs, expected 2-5`);

assert.equal(new Set(qs.map((q) => q.id)).size, qs.length, `${paper}: ids must be unique`);

// Every objective should be examined at least once, or the paper has a hole.
const covered = new Set(qs.map((q) => q.objective));
assert.equal(covered.size, OBJECTIVE_IDS.size, `${paper}: covers ${covered.size}/${OBJECTIVE_IDS.size} objectives`);

// ------------------------------------------------------- each question
const seenStems = new Set();

for (const q of qs) {
  const where = `${paper} ${q.id} (${q.domain} ${q.objective})`;

  assert.ok(OBJECTIVE_IDS.has(q.objective), `${where}: objective not on the official list`);
  assert.equal(`${q.objective[0]}.0`, q.domain, `${where}: objective does not belong to its domain`);
  assert.ok(DOMAINS.some((d) => d.id === q.domain), `${where}: unknown domain`);

  assert.ok(q.stem && q.stem.length >= 40, `${where}: stem too short`);
  assert.ok(q.explanation && q.explanation.length >= 40, `${where}: explanation too short`);
  assert.ok(
    Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5,
    `${where}: difficulty must be 1-5`,
  );

  // A question that asks about "the text" is a reading test, not an exam question.
  assert.ok(
    !/\b(the (text|passage|material|chapter))\b/i.test(q.stem),
    `${where}: refers to the material`,
  );

  const stem = q.stem.toLowerCase().replace(/[^a-z0-9 ]/g, "");
  assert.ok(!seenStems.has(stem), `${where}: duplicate stem`);
  seenStems.add(stem);

  if (q.kind === "single" || q.kind === "multiple") {
    assert.ok(Array.isArray(q.options) && q.options.length >= 4, `${where}: needs 4+ options`);
    assert.equal(
      new Set(q.options.map((o) => o.trim().toLowerCase())).size,
      q.options.length,
      `${where}: duplicate options`,
    );
    assert.ok(Array.isArray(q.answer_indexes) && q.answer_indexes.length > 0, `${where}: no answer`);
    for (const i of q.answer_indexes) {
      assert.ok(
        Number.isInteger(i) && i >= 0 && i < q.options.length,
        `${where}: answer index ${i} out of range`,
      );
    }
    assert.equal(
      new Set(q.answer_indexes).size,
      q.answer_indexes.length,
      `${where}: repeated answer index`,
    );
    if (q.kind === "single") {
      assert.equal(q.answer_indexes.length, 1, `${where}: single must have exactly one answer`);
    } else {
      assert.ok(q.answer_indexes.length >= 2, `${where}: multiple needs two or more`);
      assert.ok(
        /\(Select (TWO|THREE)\.\)/.test(q.stem),
        `${where}: a multiple-answer question must say how many to select`,
      );
    }
    assert.ok(
      !q.options.some((o) => /\b(all|none) of the above\b/i.test(o)),
      `${where}: uses all/none of the above`,
    );
  }

  if (q.kind === "ordering") {
    assert.ok(Array.isArray(q.steps) && q.steps.length >= 4, `${where}: needs 4+ steps`);
    assert.equal(
      new Set(q.steps.map((s) => s.trim().toLowerCase())).size,
      q.steps.length,
      `${where}: duplicate steps`,
    );
  }

  if (q.kind === "matching" || q.kind === "diagram") {
    assert.ok(Array.isArray(q.pairs) && q.pairs.length >= 4, `${where}: needs 4+ pairs`);
    assert.equal(
      new Set(q.pairs.map((p) => p.left.trim().toLowerCase())).size,
      q.pairs.length,
      `${where}: duplicate left-hand items`,
    );
    for (const p of q.pairs) {
      assert.ok(p.left?.trim() && p.right?.trim(), `${where}: empty pair`);
    }
  }

  if (q.kind === "diagram") {
    assert.ok(q.diagram, `${where}: diagram question names no diagram`);
  }
}

// The correct answer must not sit in the same place every time, or the paper
// can be passed by pattern rather than knowledge.
const firstOption = qs.filter(
  (q) => q.kind === "single" && q.answer_indexes[0] === 0,
).length;
const singles = qs.filter((q) => q.kind === "single").length;
assert.ok(
  firstOption / singles < 0.45,
  `${paper}: ${firstOption}/${singles} single-answer questions have the answer first`,
);

console.log(
  `  ${paper}: ${qs.length} questions, ${pbq.length} performance-based, ` +
    `${covered.size} objectives`,
);
}

console.log(`exam bank: ok - ${BANKS.length} paper(s)`);
