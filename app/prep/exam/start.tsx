"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Notice } from "@/components/chrome";
import { postJSON, type ApiFailure } from "@/lib/fetch-json";

export function StartExam({
  running,
  minutes,
}: {
  running: string | null;
  minutes: number;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ApiFailure | null>(null);

  return (
    <div className="mt-9">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError(null);
          const result = await postJSON<{ id: string }>("/api/exam", {});
          if (!result.ok) {
            setBusy(false);
            return setError(result.error);
          }
          router.push(`/prep/exam/${result.data.id}`);
        }}
        className="rounded-sm bg-ink px-5 py-3 text-[15px] font-medium text-bg disabled:opacity-50"
      >
        {busy
          ? "Opening the paper…"
          : running
            ? "Resume your paper"
            : `Start the ${minutes}-minute exam`}
      </button>
      <p className="mt-2 text-[13px] text-mute">
        {running
          ? "You have a paper already running. The clock on it has not stopped."
          : "The clock starts as soon as you press this. Answers save as you go."}
      </p>
      {error ? (
        <div className="mt-5">
          <Notice title={error.title} hint={error.hint} />
        </div>
      ) : null}
    </div>
  );
}
