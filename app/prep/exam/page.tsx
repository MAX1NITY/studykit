import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { TopBar } from "@/components/chrome";
import { PAPERS, BANKS, bank, msLeftOn } from "@/lib/exam/bank";
import { EXAM } from "@/lib/exam/core1";
import { since } from "@/lib/format";
import { StartExam } from "./start";

export const metadata = { title: "Practice exams · Core 1" };

interface AttemptRow {
  id: string;
  exam_id: string;
  started_at: string;
  submitted_at: string | null;
  score_percent: number | null;
  seconds_allowed: number;
}

export default async function ExamPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const { supabase } = session;

  const { data: attemptRows } = await supabase
    .from("practice_attempts")
    .select("id, exam_id, started_at, submitted_at, score_percent, seconds_allowed")
    .order("started_at", { ascending: false })
    .limit(40);

  const attempts = (attemptRows ?? []) as AttemptRow[];
  const open = attempts.find((a) => !a.submitted_at && msLeftOn(a) > 0);
  const done = attempts.filter((a) => a.submitted_at);

  /** The best score on a paper so far, or null if it has not been sat. */
  function best(examId: string) {
    const scores = done
      .filter((a) => a.exam_id === examId)
      .map((a) => Number(a.score_percent ?? 0));
    return scores.length ? Math.max(...scores) : null;
  }

  return (
    <>
      <TopBar
        breadcrumb={
          <Link href="/prep" className="hover:text-ink">
            {EXAM.name}
          </Link>
        }
      />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
        <p className="font-mono text-[12px] uppercase tracking-wider text-mute">
          {EXAM.code} {"·"} practice exams
        </p>
        <h1 className="read mt-1 text-[28px] leading-tight">
          Sit a paper under exam conditions
        </h1>

        <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-mute">
          Each paper is {EXAM.questions} questions in {EXAM.minutes} minutes,
          weighted exactly like the real exam and including performance-based
          questions. No feedback as you go, no telling you whether an answer
          was right, and the clock does not stop. Your score and what to work
          on come at the end.
        </p>

        {open ? (
          <div className="mt-8 border-l-2 border-brass pl-4">
            <p className="text-[15px]">
              You have {bank(open.exam_id)?.title ?? "a paper"} already running.
            </p>
            <p className="mt-1 text-[14px] text-mute">
              The clock on it has not stopped.
            </p>
            <Link
              href={`/prep/exam/${open.id}`}
              className="mt-4 inline-block rounded-sm bg-ink px-4 py-2.5 text-[14px] font-medium text-bg"
            >
              Resume it
            </Link>
          </div>
        ) : null}

        {/* ------------------------------------------------- the papers */}
        <section className="mt-10">
          <h2 className="read text-[20px]">Papers</h2>
          <ul className="mt-4 space-y-3">
            {PAPERS.map((paper) => {
              const score = best(paper.id);
              const pbq = paper.questions.filter((q) =>
                ["ordering", "matching", "diagram"].includes(q.kind),
              ).length;

              return (
                <li
                  key={paper.id}
                  className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-sm border border-rule px-4 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="read text-[17px]">{paper.title}</p>
                    <p className="mt-0.5 text-[13px] text-mute">
                      {paper.questions.length} questions {"·"} {pbq}{" "}
                      performance-based
                      {score != null ? ` · best ${score}%` : " · not sat yet"}
                    </p>
                  </div>
                  {!open ? (
                    <StartExam examId={paper.id} minutes={paper.minutes} />
                  ) : null}
                </li>
              );
            })}
          </ul>

          {PAPERS.length === 0 ? (
            <p className="mt-3 text-[14px] text-mute">
              Every paper has been sat. More are being written.
            </p>
          ) : null}
        </section>

        <p className="mt-8 max-w-[60ch] text-[13px] leading-relaxed text-mute">
          CompTIA marks the real exam on a scale of {EXAM.scaleFrom} to{" "}
          {EXAM.scaleTo} with {EXAM.passScaled} to pass. That scale is theirs
          and a percentage does not convert into it, so these report the marks
          you actually got {"—"} useful for measuring one paper against
          the next, not for predicting the day.
        </p>

        {/* ------------------------------------------------ past results */}
        {done.length ? (
          <section className="mt-12">
            <h2 className="read text-[19px]">Your results</h2>
            <ul className="mt-3 border-t border-rule">
              {done.map((a) => {
                const paper = BANKS.find((b) => b.id === a.exam_id);
                return (
                  <li key={a.id} className="border-b border-rule">
                    <Link
                      href={`/prep/exam/${a.id}/result`}
                      className="group flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5"
                    >
                      <span className="text-[15px] group-hover:underline group-hover:underline-offset-4">
                        {paper?.title ?? a.exam_id}
                        <span className="ml-2 text-[13px] text-mute">
                          {since(a.started_at)}
                        </span>
                      </span>
                      <span
                        className={`shrink-0 text-[15px] font-medium ${
                          (a.score_percent ?? 0) >= 75
                            ? "text-sure"
                            : (a.score_percent ?? 0) >= 60
                              ? "text-brass"
                              : "text-mark"
                        }`}
                      >
                        {a.score_percent}%
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </main>
    </>
  );
}
