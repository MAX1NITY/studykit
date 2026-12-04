import type { SupabaseClient } from "@supabase/supabase-js";
import { getSession } from "@/lib/auth";
import { fail, failFrom, unauthorized } from "@/lib/api";
import type { Submitted } from "@/lib/exam/select";
import { bank, markPaper, type Bank } from "@/lib/exam/bank";

export const maxDuration = 60;

type Answers = Record<string, Submitted>;

export interface AttemptRow {
  id: string;
  exam_id: string;
  seconds_allowed: number;
  started_at: string;
  submitted_at: string | null;
  score_percent: number | null;
  answers: Answers | null;
  marks: Record<string, { score: number; correct: boolean }> | null;
}

export const ATTEMPT_COLUMNS =
  "id, exam_id, seconds_allowed, started_at, submitted_at, score_percent, answers, marks";

async function load(supabase: SupabaseClient, id: string) {
  const { data } = await supabase
    .from("practice_attempts")
    .select(ATTEMPT_COLUMNS)
    .eq("id", id)
    .maybeSingle();
  return (data as AttemptRow | null) ?? null;
}

/** Only ids that are actually on this paper, so a tampered client cannot grow it. */
function clean(paper: Bank, answers: Answers | undefined): Answers {
  const allowed = new Set(paper.questions.map((q) => q.id));
  const out: Answers = {};
  for (const [id, answer] of Object.entries(answers ?? {})) {
    if (allowed.has(id)) out[id] = answer;
  }
  return out;
}

/**
 * Saves answers as they are given, without marking any of them.
 *
 * Nothing is scored here. A paper in progress carries no marks at all, so
 * there is no way for a half-finished attempt to show up as a result.
 */
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) return unauthorized();
  const { id } = await params;

  const body = (await request.json().catch(() => ({}))) as { answers?: Answers };

  try {
    const attempt = await load(session.supabase, id);
    if (!attempt) return fail("That attempt was not found.", 404);
    if (attempt.submitted_at) return fail("That paper is already marked.", 409);

    const paper = bank(attempt.exam_id);
    if (!paper) return fail("That paper is no longer available.", 410);

    const answers = clean(paper, body.answers);
    const { error } = await session.supabase
      .from("practice_attempts")
      .update({ answers, answers_saved_at: new Date().toISOString() })
      .eq("id", id);

    if (error) return fail(error.message, 500);

    const left =
      attempt.seconds_allowed * 1000 -
      (Date.now() - new Date(attempt.started_at).getTime());

    return Response.json({
      saved: Object.keys(answers).length,
      msRemaining: Math.max(0, left),
    });
  } catch (cause) {
    return failFrom(cause);
  }
}

/**
 * Marks the paper.
 *
 * Called when he finishes and when the clock runs out, which is why a final
 * set of answers comes with the request: whatever was on screen the moment
 * time expired still counts. Marking twice returns the marks already given,
 * because a timeout and a last-second press can both arrive.
 */
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session) return unauthorized();
  const { id } = await params;

  const body = (await request.json().catch(() => ({}))) as { answers?: Answers };

  try {
    const attempt = await load(session.supabase, id);
    if (!attempt) return fail("That attempt was not found.", 404);
    if (attempt.submitted_at) {
      return Response.json({ id, alreadyMarked: true, percent: attempt.score_percent });
    }

    const paper = bank(attempt.exam_id);
    if (!paper) return fail("That paper is no longer available.", 410);

    const answers = {
      ...clean(paper, attempt.answers ?? {}),
      ...clean(paper, body.answers),
    };
    const result = markPaper(paper, answers);

    const { error } = await session.supabase
      .from("practice_attempts")
      .update({
        answers,
        marks: result.marks,
        score_percent: result.percent,
        submitted_at: new Date().toISOString(),
      })
      .eq("id", id);

    if (error) return fail(error.message, 500);

    return Response.json({ id, percent: result.percent, answered: result.answered });
  } catch (cause) {
    return failFrom(cause);
  }
}
