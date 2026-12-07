/**
 * A score only means something if the paper cannot be beaten without knowing
 * the material. The first drafts of these papers could be: the correct option
 * was the single longest one about half the time, because a correct answer
 * gets written with its reasoning attached while the distractors stay bare
 * noun phrases. Guessing "the long one" scored well above chance.
 *
 * These checks are what a real exam does implicitly by writing every option
 * to one house style. They are deliberately a little loose: forcing all four
 * options to an identical length would make the papers read oddly, and some
 * correct answers are legitimately a word or two longer.
 *
 * Papers marked `frozen` are skipped. Those have been sat, and an attempt
 * stores its answers as option indexes, so their option text can no longer be
 * touched without misreading every past review. They are left as the student
 * sat them and the standard applies to every paper written from here on.
 */
import assert from "node:assert/strict";
import { BANKS } from "../lib/exam/bank.ts";

const words = (s) => s.trim().split(/\s+/).length;

/**
 * Share of questions whose correct option may be the longest, or the
 * shortest. Both are guarded, because over-correcting the original fault
 * just inverts it: a paper where the correct answer is reliably the
 * shortest is exactly as guessable as one where it is reliably the
 * longest. With four options, chance puts each at roughly a quarter.
 */
const LONGEST_SHARE = 0.42;
const SHORTEST_SHARE = 0.42;
/** A correct option this much longer than the distractor mean is a tell. */
const SKEW_RATIO = 1.4;
const SKEW_WORDS = 4;

const papers = BANKS.filter((b) => !b.frozen);

for (const exam of papers) {
  const mcqs = exam.questions.filter((q) => q.options && q.answer_indexes);
  let longest = 0;
  let shortest = 0;

  for (const q of mcqs) {
    const lengths = q.options.map(words);
    const right = Math.max(...q.answer_indexes.map((i) => lengths[i]));
    const wrong = lengths.filter((_, i) => !q.answer_indexes.includes(i));

    if (right > Math.max(...wrong)) longest += 1;
    if (right < Math.min(...wrong)) shortest += 1;

    const mean = wrong.reduce((a, b) => a + b, 0) / wrong.length;
    assert.ok(
      !(right > mean * SKEW_RATIO && right >= mean + SKEW_WORDS),
      `${exam.id} ${q.id}: the correct option is ${right} words against a ` +
        `${mean.toFixed(1)}-word average for the distractors. Move the ` +
        `justification into the explanation, or give the distractors ` +
        `comparable detail.`,
    );
  }

  const share = longest / mcqs.length;
  assert.ok(
    share <= LONGEST_SHARE,
    `${exam.id}: the correct option is the longest in ${longest}/${mcqs.length} ` +
      `questions (${Math.round(share * 100)}%), above the ` +
      `${Math.round(LONGEST_SHARE * 100)}% limit. Picking the longest option ` +
      `should not beat guessing.`,
  );

  const shortShare = shortest / mcqs.length;
  assert.ok(
    shortShare <= SHORTEST_SHARE,
    `${exam.id}: the correct option is the shortest in ${shortest}/` +
      `${mcqs.length} questions (${Math.round(shortShare * 100)}%), above ` +
      `the ${Math.round(SHORTEST_SHARE * 100)}% limit. Trimming the correct ` +
      `answer too hard just inverts the tell.`,
  );

  console.log(
    `  ${exam.id}: longest ${Math.round(share * 100)}%, ` +
      `shortest ${Math.round(shortShare * 100)}%, ` +
      `neither ${Math.round((1 - share - shortShare) * 100)}%`,
  );
}

const frozen = BANKS.length - papers.length;
console.log(
  `exam fairness: ok - ${papers.length} paper(s)` +
    (frozen ? `, ${frozen} frozen as sat and skipped` : ""),
);
