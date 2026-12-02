import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { TopBar } from "@/components/chrome";
import { BANK, msLeftOn } from "@/lib/exam/bank";
import { EXAM, DOMAINS, domainQuota } from "@/lib/exam/core1";
import { since } from "@/lib/format";
import { StartExam } from "./start";

export const metadata = { title: "Practice exam · Core 1" };

export default async function ExamPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const { supabase } = session;

  const { data: attemptRows } = await supabase
    .from("practice_attempts")
    .select("id, started_at, submitted_at, score_percent, seconds_allowed")
    .eq("exam_id", BANK.id)
    .order("started_at", { ascending: false })
    .limit(8);

  const attempts = (attemptRows ?? []) as {
    id: string;
    started_at: string;
    submitted_at: string | null;
    score_percent: number | null;
    seconds_allowed: number;
  }[];

  const open = attempts.find((a) => !a.submitted_at && msLeftOn(a) > 0);

  const quota = domainQuota(EXAM.questions);
  const pbq = BANK.questions.filter((q) =>
    ["ordering", "matching", "diagram"].includes(q.kind),
  ).length;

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
          {EXAM.code} {"·"} practice exam
        </p>
        <h1 className="read mt-1 text-[28px] leading-tight">{BANK.title}</h1>

        <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-mute">
          {BANK.questions.length} questions in {BANK.minutes} minutes, including{" "}
          {pbq} performance-based questions. Weighted exactly like the real
          paper. It runs the way the real one does: no feedback as you go, no
          telling you whether an answer was right, and the clock does not stop.
          You get your score and a breakdown of what to work on at the end.
        </p>

        <ul className="mt-7 border-t border-rule text-[14px]">
          {DOMAINS.map((d) => (
            <li
              key={d.id}
              className="flex items-baseline justify-between gap-4 border-b border-rule py-2.5"
            >
              <span>
                <span className="font-mono text-[13px] text-mute">{d.id}</span>{" "}
                {d.name}
              </span>
              <span className="shrink-0 text-mute">
                {quota[d.id]} question{quota[d.id] === 1 ? "" : "s"} {"·"}{" "}
                {d.weight}%
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-[60ch] text-[13px] leading-relaxed text-mute">
          CompTIA marks the real exam on a scale of {EXAM.scaleFrom} to{" "}
          {EXAM.scaleTo} with {EXAM.passScaled} to pass. That scale is theirs
          and a percentage does not convert into it, so this reports the marks
          you actually got. Treat it as a comparison against your own previous
          attempts, not a prediction of the day.
        </p>

        <StartExam running={open?.id ?? null} minutes={BANK.minutes} />

        {attempts.some((a) => a.submitted_at) ? (
          <section className="mt-12">
            <h2 className="read text-[19px]">Previous attempts</h2>
            <ul className="mt-3 border-t border-rule">
              {attempts
                .filter((a) => a.submitted_at)
                .map((a) => (
                  <li key={a.id} className="border-b border-rule">
                    <Link
                      href={`/prep/exam/${a.id}/result`}
                      className="group flex items-baseline justify-between gap-4 py-3.5"
                    >
                      <span className="text-[15px] group-hover:underline group-hover:underline-offset-4">
                        {since(a.started_at)}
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
                ))}
            </ul>
          </section>
        ) : null}
      </main>
    </>
  );
}
