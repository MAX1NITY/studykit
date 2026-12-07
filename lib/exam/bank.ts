import exam1 from "@/content/exams/core1-exam-1.json";
import exam2 from "@/content/exams/core1-exam-2.json";
import exam3 from "@/content/exams/core1-exam-3.json";
import exam4 from "@/content/exams/core1-exam-4.json";
import exam5 from "@/content/exams/core1-exam-5.json";
import exam6 from "@/content/exams/core1-exam-6.json";
import { DOMAINS, domain as findDomain } from "./core1.ts";
import { present, interpret, type Answerable, type Submitted } from "./select.ts";
import { grade } from "./grade.ts";

/**
 * The authored Core 1 practice exams.
 *
 * Fixed content, written against the published objectives and shipped with
 * the app rather than generated or stored per user. Everyone sits the same
 * papers, so there is nothing to keep in step between a database and a file,
 * and a question cannot quietly change under someone mid-revision.
 *
 * They are imported rather than read from disk so the bundler carries them
 * into the deployed function; at ninety questions each these are small files.
 */
export interface BankQuestion extends Answerable {
  id: string;
  kind: string;
  domain: string;
  objective: string;
  stem: string;
  explanation: string;
  difficulty: number;
}

export interface Bank {
  id: string;
  title: string;
  exam: string;
  minutes: number;
  /**
   * A paper that has been sat and should not be offered again, but whose
   * questions must stay here: a finished attempt is marked against them, so
   * removing the file would take the result with it.
   */
  retired?: boolean;
  questions: BankQuestion[];
}

const ALL = [exam1, exam2, exam3, exam4, exam5, exam6] as unknown as Bank[];

/** Every paper, including retired ones. Marking an old attempt needs these. */
export const BANKS: Bank[] = ALL;

/** The papers that can still be started, in the order they are offered. */
export const PAPERS: Bank[] = ALL.filter((b) => !b.retired);

export function bank(id: string | null | undefined): Bank | undefined {
  if (!id) return undefined;
  return ALL.find((b) => b.id === id);
}

/** The paper as the student sees it: no answers anywhere in here. */
export function presentedPaper(paper: Bank) {
  return paper.questions.map((q) => present(q));
}

export interface QuestionMark {
  score: number;
  correct: boolean;
  detail: boolean[];
}

export interface Marked {
  percent: number;
  answered: number;
  total: number;
  marks: Record<string, QuestionMark>;
  byDomain: {
    domain: string;
    name: string;
    questions: number;
    percent: number;
  }[];
  /** Objectives sorted worst first, for "what to work on". */
  byObjective: {
    objective: string;
    title: string;
    domain: string;
    questions: number;
    percent: number;
  }[];
}

/**
 * Marks a whole paper.
 *
 * Unanswered questions score zero rather than being left out of the total,
 * because that is what happens on the day.
 */
export function markPaper(paper: Bank, answers: Record<string, Submitted>): Marked {
  const marks: Record<string, QuestionMark> = {};
  let earned = 0;
  let answered = 0;

  for (const q of paper.questions) {
    const given = answers[q.id] ?? null;
    if (given) answered += 1;
    const mark = grade(q as Parameters<typeof grade>[0], interpret(q, given));
    marks[q.id] = { score: mark.score, correct: mark.correct, detail: mark.detail };
    earned += mark.score;
  }

  const total = paper.questions.length;
  const percent = total ? Math.round((earned / (total * 100)) * 10_000) / 100 : 0;

  const byDomain = DOMAINS.map((d) => {
    const qs = paper.questions.filter((q) => q.domain === d.id);
    const got = qs.reduce((n, q) => n + marks[q.id].score, 0);
    return {
      domain: d.id,
      name: d.name,
      questions: qs.length,
      percent: qs.length ? Math.round(got / qs.length) : 0,
    };
  }).filter((d) => d.questions > 0);

  const objectives = new Map<string, BankQuestion[]>();
  for (const q of paper.questions) {
    if (!objectives.has(q.objective)) objectives.set(q.objective, []);
    objectives.get(q.objective)!.push(q);
  }

  const byObjective = [...objectives.entries()]
    .map(([objective, qs]) => {
      const got = qs.reduce((n, q) => n + marks[q.id].score, 0);
      const parent = findDomain(qs[0].domain);
      const detail = parent?.objectives.find((o) => o.id === objective);
      return {
        objective,
        title: detail?.title ?? "",
        domain: qs[0].domain,
        questions: qs.length,
        percent: Math.round(got / qs.length),
      };
    })
    // Worst first, and among equals the one with more questions behind it,
    // because that is the more reliable signal of a real gap.
    .sort((a, b) => a.percent - b.percent || b.questions - a.questions);

  return { percent, answered, total, marks, byDomain, byObjective };
}

/**
 * Milliseconds left on an attempt. Negative means the time has gone.
 *
 * Lives here rather than inline in the pages because the clock is read from
 * server components, where reading the current time is correct but looks to
 * the React rules like an impure call during render.
 */
export function msLeftOn(attempt: {
  started_at: string;
  seconds_allowed: number;
}): number {
  return (
    attempt.seconds_allowed * 1000 - (Date.now() - new Date(attempt.started_at).getTime())
  );
}
