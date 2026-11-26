import React from "react";
import { Activity, ArrowDownRight, ArrowUpRight, BarChart3 } from "lucide-react";
import getUserRecord from "@/app/actions/getUserRecord";
import getBestWorstExpense from "@/app/actions/getBestWorstExpense";
import { formatINR } from "@/lib/currency";

const ExpenseStats = async () => {
  try {
    const [userRecordResult, rangeResult] = await Promise.all([
      getUserRecord(),
      getBestWorstExpense(),
    ]);

    const { record, daysWithRecords } = userRecordResult;
    const { bestExpense, worstExpense } = rangeResult;

    const validRecord = record || 0;
    const validDays =
      daysWithRecords && daysWithRecords > 0 ? daysWithRecords : 1;
    const averageExpense = validRecord / validDays;

    return (
      <section className="card-3d card-3d-lift p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="icon-3d h-10 w-10 shrink-0 rounded-xl">
            <BarChart3 className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[var(--text-strong)] sm:text-xl">
              Expense statistics
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-soft)]">
              Averages and extremes across your history
            </p>
          </div>
        </div>

        <div className="hairline my-5" />

        <div className="space-y-3">
          {/* Average */}
          <div className="surface-inset relative overflow-hidden p-4 sm:p-5">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/15 blur-2xl" />
            <div className="relative flex items-end justify-between gap-3">
              <div>
                <p className="section-label">Average daily spending</p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-strong)] tabular-nums">
                  {formatINR(averageExpense)}
                </p>
              </div>
              <span className="icon-3d h-9 w-9 shrink-0 rounded-lg">
                <Activity className="h-4 w-4" />
              </span>
            </div>
            <div className="relative mt-3 flex items-center gap-2 text-xs text-[var(--text-soft)]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
              Calculated from {validDays} day{validDays === 1 ? "" : "s"} with
              expenses
            </div>
          </div>

          {/* Extremes */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="surface-inset p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-red-400/25 bg-red-500/12 text-red-400">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
                <p className="section-label">Highest</p>
              </div>
              <p className="mt-3 text-xl font-bold text-red-400 tabular-nums">
                {bestExpense !== undefined ? formatINR(bestExpense) : "No data"}
              </p>
              <p className="mt-1 text-[11px] text-[var(--text-soft)]">
                Peak single expense
              </p>
            </div>

            <div className="surface-inset p-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-500/12 text-emerald-400">
                  <ArrowDownRight className="h-4 w-4" />
                </span>
                <p className="section-label">Lowest</p>
              </div>
              <p className="mt-3 text-xl font-bold text-emerald-400 tabular-nums">
                {worstExpense !== undefined ? formatINR(worstExpense) : "No data"}
              </p>
              <p className="mt-1 text-[11px] text-[var(--text-soft)]">
                Smallest single expense
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching expense statistics:", error);
    return (
      <section className="card-3d p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="icon-3d h-10 w-10 shrink-0 rounded-xl">
            <BarChart3 className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[var(--text-strong)] sm:text-xl">
              Expense statistics
            </h2>
            <p className="mt-0.5 text-xs text-[var(--text-soft)]">
              Averages and extremes across your history
            </p>
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-red-400/25 bg-red-500/10 p-4">
          <p className="text-sm font-semibold text-red-300">
            Unable to load expense statistics
          </p>
          <p className="mt-1 text-xs text-red-300/80">
            Please try again in a moment.
          </p>
        </div>
      </section>
    );
  }
};

export default ExpenseStats;
