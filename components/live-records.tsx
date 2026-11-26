"use client";

import type { SealedLiveQuery } from "@neon/realtime/client";
import { useLiveQuery } from "@neon/realtime-react";
import { useCallback, useState } from "react";
import { Activity, RefreshCw, Radio } from "lucide-react";

import { formatINR } from "@/lib/currency";
import type { LiveExpenseRow } from "@/types/live";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** UTC-based so server and client render identical markup. */
function formatDay(value: string | Date) {
  const date = new Date(value);
  return `${String(date.getUTCDate()).padStart(2, "0")} ${
    MONTHS[date.getUTCMonth()]
  }`;
}

export default function LiveRecords({
  initialRecords,
  sealedQuery,
  userId,
}: {
  initialRecords: LiveExpenseRow[];
  sealedQuery: SealedLiveQuery<LiveExpenseRow>;
  userId: string;
}) {
  // Keep the first sealed query: every server re-render sends a new object for
  // the same query, and useLiveQuery restarts on a new object.
  const [query] = useState(sealedQuery);

  const refreshQuery = useCallback(async () => {
    const response = await fetch("/api/records/live", {
      method: "POST",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });

    if (!response.ok) {
      throw new Error(`Renewal failed with ${response.status}`);
    }

    return (await response.json()) as SealedLiveQuery<LiveExpenseRow>;
  }, [userId]);

  const { data, status } = useLiveQuery<LiveExpenseRow>(query, {
    initialData: initialRecords,
    refreshQuery,
  });

  const rows = data ?? [];
  const isLive = status === "live";
  const isBroken = status === "error" || status === "closed";

  return (
    <section className="card-3d p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="icon-3d h-10 w-10 shrink-0 rounded-xl">
            <Radio className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[var(--text-strong)] sm:text-xl">
              Live activity
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-soft)]">
              Neon Realtime streams your latest expenses as they are saved
            </p>
          </div>
        </div>

        <span
          className="chip-3d px-2.5 py-1 text-[11px] font-semibold tabular-nums"
          title={`Realtime subscription: ${status}`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isLive
                ? "animate-pulse bg-emerald-400"
                : "bg-amber-400"
            }`}
          />
          {isLive ? "Live" : isBroken ? "Disconnected" : "Connecting…"}
        </span>
      </div>

      <div className="hairline my-5" />

      {isBroken ? (
        <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-4">
          <p className="text-sm font-semibold text-amber-300">
            Live updates stopped
          </p>
          <p className="mt-1 text-xs text-amber-300/80">
            The realtime subscription could not be re-established.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-ghost-3d mt-3 px-3 py-2 text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Reconnect
          </button>
        </div>
      ) : rows.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--panel-border)] py-8 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <Activity className="h-4 w-4" />
          </span>
          <p className="mt-3 text-sm font-semibold text-[var(--text-strong)]">
            Waiting for your first expense
          </p>
          <p className="mt-1 max-w-sm px-4 text-xs leading-relaxed text-[var(--text-soft)]">
            Add an expense and it will appear here instantly, without a refresh.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--hairline)]">
          {rows.map((row) => (
            <li
              key={row.id}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-[var(--text-strong)]">
                  {row.text}
                </p>
                <p className="text-[11px] text-[var(--text-soft)]">
                  {row.category} · {formatDay(row.date)}
                </p>
              </div>
              <span className="shrink-0 text-sm font-semibold text-blue-300 tabular-nums">
                {formatINR(row.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
