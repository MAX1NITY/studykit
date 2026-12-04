import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { TopBar } from "@/components/chrome";
import { bank, markPaper, msLeftOn } from "@/lib/exam/bank";
import { present, interpret, detailForDisplay, type Submitted } from "@/lib/exam/select";
import { grade } from "@/lib/exam/grade";
import { EXAM } from "@/lib/exam/core1";
import { since } from "@/lib/format";
import { Review, type ReviewItem } from "./review";

export const metadata = { title: "Practice exam result · Core 1" };

/** The right answer, phrased for whichever shape the question is. */
function answerFor(q: {
  kind: string;
  options?: string[] | null;
  answer_indexes?: number[] | null;
  steps?: string[] | null;
  pairs?: { left: string; right: string }[] | null;
}): string[] {
  if (q.kind === "single" || q.kind === "multiple") {
    return (q.answer_indexes ?? [])
      .map((i) => (q.options ?? [])[i])
      .filter((x): x is string => Boolean(x));
  }
  if (q.kind === "ordering") return q.steps ?? [];
  if (q.kind === "matching" || q.kind === "diagram") {
    return (q.pairs ?? []).map((p) => `${p.left} → ${p.right}`);
  }
  return [];
}

export default async function ResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login");
  const { supabase } = session;
  const { id } = await params;

  const { data } = await supabase
    .from("practice_attempts")
    .select("id, exam_id, started_at, submitted_at, seconds_allowed, score_percent, answers")
    .eq("id", id)
    .maybeSingle();

  const attempt = data as {
    id: string;
    exam_id: string;
    started_at: string;
    submitted_at: string | null;
    seconds_allowed: number;
    score_percent: number | null;
    answers: Record<string, Submitted> | null;
  } | null;

  if (!attempt) notFound();
  const paper = bank(attempt.exam_id);
  if (!paper) notFound();

  const answers = attempt.answers ?? {};

  // A paper whose time ran out while the tab was closed is marked here, so
  // the result is the same whoever notices first.
  if (!attempt.submitted_at) {
    if (msLeftOn(attempt) > 0) redirect(`/prep/exam/${id}`);
    const marked = markPaper(paper, answers);
    await supabase
      .from("practice_attempts")
      .update({
        marks: marked.marks,
        score_percent: marked.percent,
        submitted_at: new Date().toISOString(),
      })
      .eq("id", id);
  }

  const result = markPaper(paper, answers);

  const items: ReviewItem[] = paper.questions.map((q, index) => {
    const submitted = answers[q.id] ?? null;
    const mark = grade(q, interpret(q, submitted));
    return {
      index: index + 1,
      question: present(q),
      submitted,
      score: mark.score,
      detail: detailForDisplay(q, mark.detail),
      explanation: q.explanation,
      answer: answerFor(q),
      attempted: submitted != null,
    };
  });

  const right = items.filter((i) => i.score === 100).length;
  const partial = items.filter((i) => i.score > 0 && i.score < 100).length;

  // Weak enough to be worth revising, worst first. A single question at 0%
  // is noise; an objective with several questions mostly wrong is a gap.
  const weak = result.byObjective.filter((o) => o.percent < 70).slice(0, 6);
  const strong = result.byObjective.filter((o) => o.percent === 100);

  return (
    <>
      <TopBar
        breadcrumb={
          <Link href="/prep/exam" className="hover:text-ink">
            {paper.title}
          </Link>
        }
      />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
        <p className="font-mono text-[12px] uppercase tracking-wider text-mute">
          {EXAM.code} {"·"} {since(attempt.started_at)}
        </p>
        <h1 className="read mt-1 text-[34px] leading-none">
          {result.percent}%
          <span className="ml-2 align-middle text-[15px] font-normal text-mute">
            of the marks
          </span>
        </h1>

        <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed text-mute">
          {right} right outright, {partial} part-marked,{" "}
          {items.length - right - partial} wrong or unanswered, out of{" "}
          {items.length}. You answered {result.answered}.
        </p>
        <p className="mt-2 max-w-[60ch] text-[13px] leading-relaxed text-mute">
          CompTIA reports a scaled score out of {EXAM.scaleTo} with{" "}
          {EXAM.passScaled} to pass, and a percentage does not convert into
          that scale. This is the marks you got and nothing more {"—"}
          good for measuring one attempt against the next.
        </p>

        {/* ------------------------------------------- what to work on */}
        <section className="mt-10">
          <h2 className="read text-[20px]">What to work on</h2>
          {weak.length ? (
            <>
              <p className="mt-2 text-[14px] text-mute">
                Weakest objectives first. These are where the marks went.
              </p>
              <ul className="mt-4 border-t border-rule">
                {weak.map((o) => (
                  <li key={o.objective} className="border-b border-rule py-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-[15px]">
                        <span className="font-mono text-[13px] text-mute">
                          {o.objective}
                        </span>{" "}
                        {o.title}
                      </span>
                      <span
                        className={`shrink-0 text-[14px] font-medium ${
                          o.percent >= 50 ? "text-brass" : "text-mark"
                        }`}
                      >
                        {o.percent}%
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] text-mute">
                      {o.questions} question{o.questions === 1 ? "" : "s"} on this
                      paper
                    </p>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="mt-2 text-[15px] text-sure">
              Nothing below 70%. Every objective on this paper came out solid.
            </p>
          )}
          {strong.length ? (
            <p className="mt-4 text-[13px] text-mute">
              Full marks on {strong.length} objective
              {strong.length === 1 ? "" : "s"}:{" "}
              {strong.map((o) => o.objective).join(", ")}.
            </p>
          ) : null}
        </section>

        {/* ----------------------------------------------- by domain */}
        <section className="mt-10">
          <h2 className="read text-[20px]">By domain</h2>
          <ul className="mt-3 border-t border-rule text-[14px]">
            {result.byDomain.map((d) => (
              <li
                key={d.domain}
                className="flex items-baseline justify-between gap-4 border-b border-rule py-2.5"
              >
                <span>
                  <span className="font-mono text-[13px] text-mute">{d.domain}</span>{" "}
                  {d.name}
                  <span className="ml-2 text-[13px] text-mute">
                    {d.questions} question{d.questions === 1 ? "" : "s"}
                  </span>
                </span>
                <span
                  className={`shrink-0 font-medium ${
                    d.percent >= 75
                      ? "text-sure"
                      : d.percent >= 60
                        ? "text-brass"
                        : "text-mark"
                  }`}
                >
                  {d.percent}%
                </span>
              </li>
            ))}
          </ul>
        </section>

        <Review items={items} />

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href="/prep/exam"
            className="rounded-sm border border-ink px-4 py-2 text-[14px] font-medium"
          >
            Sit it again
          </Link>
          <Link
            href="/prep/study"
            className="rounded-sm border border-rule px-4 py-2 text-[14px]"
          >
            Back to study questions
          </Link>
        </div>
      </main>
    </>
  );
}
