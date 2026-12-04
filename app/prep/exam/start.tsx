"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Notice } from "@/components/chrome";
import { postJSON, type ApiFailure } from "@/lib/fetch-json";

export function StartExam({
  examId,
  minutes,
}: {
  examId: string;
  minutes: number;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ApiFailure | null>(null);

  return (
    <div className="shrink-0">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError(null);
          const result = await postJSON<{ id: string }>("/api/exam", { examId });
          if (!result.ok) {
            setBusy(false);
            return setError(result.error);
          }
          router.push(`/prep/exam/${result.data.id}`);
        }}
        className="rounded-sm bg-ink px-4 py-2.5 text-[14px] font-medium text-bg disabled:opacity-50"
      >
        {busy ? "Opening…" : `Start · ${minutes} min`}
      </button>
      {error ? (
        <div className="mt-3">
          <Notice title={error.title} hint={error.hint} />
        </div>
      ) : null}
    </div>
  );
}
