import { getSession } from "@/lib/auth";
import { fail, failFrom, missingTable, unauthorized } from "@/lib/api";
import { PAPERS, bank } from "@/lib/exam/bank";

export const maxDuration = 60;

/**
 * Starts a practice exam, or hands back the one already running.
 *
 * An attempt with time left is resumed rather than replaced, whichever paper
 * it belongs to: the clock on it is still going, and starting fresh would
 * quietly throw away a paper that was half finished.
 */
export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return unauthorized();
  const { supabase, user } = session;

  const body = (await request.json().catch(() => ({}))) as { examId?: string };
  const paper = bank(body.examId) ?? PAPERS[0];

  if (!paper) return fail("There are no practice exams available.", 500);
  if (paper.retired) {
    return fail(
      "That paper has been retired.",
      409,
      "You have already sat it, so it is kept for reviewing your result rather than for sitting again.",
    );
  }

  try {
    const { data: open } = await supabase
      .from("practice_attempts")
      .select("id, exam_id, started_at, seconds_allowed")
      .is("submitted_at", null)
      .order("started_at", { ascending: false })
      .limit(1);

    const running = open?.[0];
    if (running) {
      const left =
        running.seconds_allowed * 1000 -
        (Date.now() - new Date(running.started_at).getTime());
      if (left > 0) {
        return Response.json({
          id: running.id,
          examId: running.exam_id,
          resumed: true,
        });
      }
    }

    const { data, error } = await supabase
      .from("practice_attempts")
      .insert({
        user_id: user.id,
        exam_id: paper.id,
        seconds_allowed: paper.minutes * 60,
      })
      .select("id")
      .single();

    if (error || !data) {
      if (missingTable(error)) {
        return fail(
          "The practice exam has not been set up on the database yet.",
          503,
          "It needs one table creating. The SQL is in supabase/migrations/20261202000001_add_practice_attempts.sql.",
        );
      }
      return fail(error?.message ?? "Could not start the exam.", 500);
    }

    return Response.json({ id: data.id, examId: paper.id, resumed: false });
  } catch (cause) {
    return failFrom(cause);
  }
}
