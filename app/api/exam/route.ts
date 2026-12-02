import { getSession } from "@/lib/auth";
import { fail, failFrom, missingTable, unauthorized } from "@/lib/api";
import { BANK } from "@/lib/exam/bank";

export const maxDuration = 60;

/**
 * Starts the practice exam, or hands back the one already running.
 *
 * An attempt with time left is resumed rather than replaced: the clock on it
 * is still going, and starting fresh would quietly throw away a paper that
 * was half finished.
 */
export async function POST() {
  const session = await getSession();
  if (!session) return unauthorized();
  const { supabase, user } = session;

  try {
    const { data: open } = await supabase
      .from("practice_attempts")
      .select("id, started_at, seconds_allowed")
      .eq("exam_id", BANK.id)
      .is("submitted_at", null)
      .order("started_at", { ascending: false })
      .limit(1);

    const running = open?.[0];
    if (running) {
      const left =
        running.seconds_allowed * 1000 -
        (Date.now() - new Date(running.started_at).getTime());
      if (left > 0) return Response.json({ id: running.id, resumed: true });
    }

    const { data, error } = await supabase
      .from("practice_attempts")
      .insert({
        user_id: user.id,
        exam_id: BANK.id,
        seconds_allowed: BANK.minutes * 60,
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

    return Response.json({ id: data.id, resumed: false });
  } catch (cause) {
    return failFrom(cause);
  }
}
