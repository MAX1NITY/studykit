import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { TopBar } from "@/components/chrome";
import { bank, presentedPaper, msLeftOn } from "@/lib/exam/bank";
import type { Submitted } from "@/lib/exam/select";
import { EXAM } from "@/lib/exam/core1";
import { Paper } from "./paper";

export const metadata = { title: "Practice exam in progress · Core 1" };

export default async function AttemptPage({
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
    .select("id, exam_id, started_at, submitted_at, seconds_allowed, answers")
    .eq("id", id)
    .maybeSingle();

  const attempt = data as {
    id: string;
    exam_id: string;
    started_at: string;
    submitted_at: string | null;
    seconds_allowed: number;
    answers: Record<string, Submitted> | null;
  } | null;

  if (!attempt) notFound();
  const paper = bank(attempt.exam_id);
  if (!paper) notFound();
  if (attempt.submitted_at) redirect(`/prep/exam/${id}/result`);

  const msLeft = msLeftOn(attempt);

  // The time ran out while the tab was closed. Mark it rather than letting
  // him reopen a paper whose clock has gone.
  if (msLeft <= 0) redirect(`/prep/exam/${id}/result?expired=1`);

  return (
    <>
      <TopBar breadcrumb={`${EXAM.name} · ${paper.title}`} />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-6 sm:px-6">
        <Paper
          attemptId={attempt.id}
          questions={presentedPaper(paper)}
          answers={attempt.answers ?? {}}
          msRemaining={msLeft}
        />
      </main>
    </>
  );
}
