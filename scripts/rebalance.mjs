/**
 * Applies a rewritten set of options to questions in a shipped paper.
 *
 * The papers had a tell: the correct answer was the single longest option
 * about half the time, because a correct answer tends to get written with
 * its justification attached while the distractors stay bare noun phrases.
 * That is guessable without knowing anything, which makes a score meaningless.
 *
 * The patch gives every option for a question, with "*" marking the correct
 * ones, and this rewrites the stored options and answer indexes together so
 * the two cannot drift apart. Options are then shuffled with a fixed seed so
 * the correct one does not sit first just because it was written first.
 *
 *   node scripts/rebalance.mjs content/exams/core1-exam-4.json /tmp/patch4.json
 */
import fs from "node:fs";

const [, , examPath, patchPath] = process.argv;
const exam = JSON.parse(fs.readFileSync(examPath, "utf8"));
const patch = JSON.parse(fs.readFileSync(patchPath, "utf8"));

// An attempt stores its answers as option indexes, not option text. Reordering
// or rewording the options of a paper someone has already sat leaves those
// indexes pointing at different options, so the review screen silently marks
// the wrong rows while the stored score still looks right. A sat paper is
// therefore immutable: write a new paper instead.
if (exam.frozen) {
  throw new Error(
    `${exam.id} is frozen because it has been sat. Rewriting its options ` +
      `would misread the stored answers of every past attempt. Author a new ` +
      `paper instead.`,
  );
}

// Deterministic, so running this twice produces the same paper.
let seed = 0;
for (const c of exam.id) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
const rand = () => ((seed = (Math.imul(seed, 48271) + 11) >>> 0) / 4294967296);

let changed = 0;
for (const q of exam.questions) {
  const replacement = patch[q.id];
  if (!replacement) continue;

  const cleaned = replacement.map((o) => ({
    text: o.replace(/^\*/, "").trim(),
    correct: o.startsWith("*"),
  }));

  if (!cleaned.some((o) => o.correct)) {
    throw new Error(`${q.id}: patch marks no correct option`);
  }
  if (q.kind === "single" && cleaned.filter((o) => o.correct).length !== 1) {
    throw new Error(`${q.id}: a single-answer question needs exactly one correct option`);
  }
  if (new Set(cleaned.map((o) => o.text.toLowerCase())).size !== cleaned.length) {
    throw new Error(`${q.id}: patch repeats an option`);
  }

  for (let i = cleaned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [cleaned[i], cleaned[j]] = [cleaned[j], cleaned[i]];
  }

  q.options = cleaned.map((o) => o.text);
  q.answer_indexes = cleaned
    .map((o, i) => (o.correct ? i : -1))
    .filter((i) => i >= 0);
  changed += 1;
}

fs.writeFileSync(examPath, JSON.stringify(exam, null, 1));
console.log(`${exam.id}: rebalanced ${changed} question(s)`);
