import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { TopBar } from "@/components/chrome";
import { CRAM, FINAL_PASS } from "@/lib/exam/cram";
import { BANKS, bank, markPaper } from "@/lib/exam/bank";

export const metadata = { title: "Cram sheet · Core 1" };

interface AttemptRow {
  exam_id: string;
  submitted_at: string | null;
  answers: Record<string, unknown> | null;
}

export default async function CramPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const { supabase } = session;

  // The sheet is reference content and stands on its own, so a database that
  // is unreachable or has no attempts in it costs the ordering, not the page.
  const { data: attemptRows } = await supabase
    .from("practice_attempts")
    .select("exam_id, submitted_at, answers")
    .not("submitted_at", "is", null)
    .limit(40);

  const attempts = (attemptRows ?? []) as AttemptRow[];

  // Marks per objective across every paper sat. byObjective reports a percent
  // and a question count per paper, so the papers are combined by weighting
  // each percent by the questions behind it rather than averaging percents,
  // which would let a one-question objective outweigh an eleven-question one.
  const byObjective = new Map<
    string,
    { title: string; earned: number; questions: number }
  >();

  for (const attempt of attempts) {
    const paper = bank(attempt.exam_id);
    if (!paper || !attempt.answers) continue;

    const marked = markPaper(paper, attempt.answers as never);
    for (const row of marked.byObjective) {
      const running =
        byObjective.get(row.objective) ??
        { title: row.title, earned: 0, questions: 0 };
      running.earned += (row.percent / 100) * row.questions;
      running.questions += row.questions;
      byObjective.set(row.objective, running);
    }
  }

  const weakest = [...byObjective.entries()]
    .filter(([, m]) => m.questions > 0)
    .map(([objective, m]) => ({
      objective,
      title: m.title,
      percent: (m.earned / m.questions) * 100,
    }))
    .filter((r) => r.percent < 80)
    .sort((a, b) => a.percent - b.percent)
    .slice(0, 5);

  const weakIds = new Set(weakest.map((r) => r.objective));

  // Sections for a weak objective come first: the top of a cram sheet is the
  // part that actually gets read.
  const ordered = [
    ...CRAM.filter((s) => weakIds.has(s.objective)),
    ...CRAM.filter((s) => !weakIds.has(s.objective)),
  ];

  return (
    <>
      <TopBar
        breadcrumb={
          <Link href="/prep" className="hover:text-ink">
            Core 1
          </Link>
        }
      />

      <main className="mx-auto max-w-3xl px-4 pb-24 pt-8 sm:px-6">
        <h1 className="read text-[26px]">Last-night recall</h1>
        <p className="read mt-2 text-[15px] text-mute">
          The facts that are worth marks for knowing and cost time for working
          out. Everything here is on the 220-1201 objectives.
        </p>

        {weakest.length > 0 ? (
          <section className="mt-8 border-l-2 border-ink pl-4">
            <h2 className="text-[15px] font-medium">
              Weakest from the papers you have sat
            </h2>
            <ul className="mt-2 space-y-1">
              {weakest.map((row) => (
                <li key={row.objective} className="text-[14px] text-mute">
                  <span className="text-ink">{Math.round(row.percent)}%</span>{" "}
                  &middot; {row.objective} {row.title}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-[13px] text-mute">
              Sections covering these are first below.
            </p>
          </section>
        ) : null}

        {/* ------------------------------------------------------ the contents */}
        <nav className="mt-10 flex flex-wrap gap-x-4 gap-y-1.5">
          {ordered.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-[13px] text-mute underline decoration-rule underline-offset-4"
            >
              {s.title}
            </a>
          ))}
        </nav>

        {/* ------------------------------------------------- the car-park list */}
        <section id="final" className="mt-12 scroll-mt-20">
          <h2 className="read text-[20px]">The last twenty minutes</h2>
          <p className="read mt-1 text-[14px] text-mute">
            Numbers only, all of it repeated from below. If you read one thing
            before going in, read this.
          </p>
          <dl className="mt-4 divide-y divide-rule/50">
            {FINAL_PASS.map((row) => (
              <div
                key={row.fact}
                className="flex flex-col gap-0.5 py-1.5 sm:flex-row sm:gap-4"
              >
                <dt className="text-[14px] font-medium sm:w-56 sm:shrink-0">
                  {row.fact}
                </dt>
                <dd className="text-[14px] text-mute">{row.recall}</dd>
              </div>
            ))}
          </dl>
        </section>

        {ordered.map((section) => (
          <section key={section.id} id={section.id} className="mt-12 scroll-mt-20">
            <div className="flex items-baseline gap-2">
              <h2 className="read text-[20px]">{section.title}</h2>
              {weakIds.has(section.objective) ? (
                <span className="rounded-sm bg-ink px-1.5 py-0.5 text-[11px] font-medium text-bg">
                  weak
                </span>
              ) : null}
              <span className="text-[12px] text-mute">{section.objective}</span>
            </div>
            <p className="read mt-1 text-[14px] text-mute">{section.why}</p>

            {section.table ? (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-[14px]">
                  <thead>
                    <tr className="border-b border-rule text-left">
                      {section.table.head.map((h, i) => (
                        <th
                          key={i}
                          className="py-1.5 pr-4 font-medium text-mute"
                          scope="col"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, i) => (
                      <tr key={i} className="border-b border-rule/50 align-top">
                        {row.map((cell, j) => (
                          <td
                            key={j}
                            className={`py-1.5 pr-4 ${
                              j === 0 ? "whitespace-nowrap font-medium" : ""
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}

            {section.notes ? (
              <ul className="mt-4 space-y-2">
                {section.notes.map((note, i) => (
                  <li key={i} className="read flex gap-2.5 text-[14px]">
                    <span aria-hidden className="text-mute">
                      &mdash;
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <div className="mt-16 flex flex-wrap gap-3 border-t border-rule pt-8">
          <Link
            href="/prep/exam"
            className="rounded-sm border border-ink px-4 py-2.5 text-[14px] font-medium"
          >
            Sit a practice exam
          </Link>
          <Link
            href="/prep"
            className="rounded-sm border border-rule px-4 py-2.5 text-[14px] font-medium text-mute"
          >
            Back to Core 1
          </Link>
        </div>

        <p className="mt-8 text-[13px] text-mute">
          {BANKS.length} paper{BANKS.length === 1 ? "" : "s"} written. The sheet
          is recall only: judgement questions are the other 60% of the exam and
          they come from the papers, not from here.
        </p>
      </main>
    </>
  );
}
