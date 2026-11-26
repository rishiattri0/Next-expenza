import { History } from "lucide-react";
import getRecords from "@/app/actions/getRecords";
import RecordItem from "./RecordItem";
import { Record } from "@/types/Record";

const RecordHistory = async () => {
  const { records, error } = await getRecords();

  const header = (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span className="icon-3d h-10 w-10 shrink-0 rounded-xl">
          <History className="h-5 w-5" />
        </span>
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[var(--text-strong)] sm:text-xl">
            Expense history
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-soft)]">
            Every transaction, newest first
          </p>
        </div>
      </div>
      {records && records.length > 0 && (
        <span className="chip-3d shrink-0 px-2.5 py-1 text-[11px] font-semibold tabular-nums">
          {records.length} record{records.length === 1 ? "" : "s"}
        </span>
      )}
    </div>
  );

  if (error) {
    return (
      <section className="card-3d p-5 sm:p-6">
        {header}
        <div className="mt-5 rounded-xl border border-red-400/25 bg-red-500/10 p-4">
          <p className="text-sm font-semibold text-red-300">
            Error loading expense history
          </p>
          <p className="mt-1 text-xs text-red-300/80">{error}</p>
        </div>
      </section>
    );
  }

  if (!records || records.length === 0) {
    return (
      <section className="card-3d p-5 sm:p-6">
        {header}
        <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--panel-border)] py-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
            <History className="h-5 w-5" />
          </span>
          <h3 className="mt-3 text-sm font-semibold text-[var(--text-strong)]">
            No expense records yet
          </h3>
          <p className="mt-1 max-w-sm px-4 text-xs leading-relaxed text-[var(--text-soft)]">
            Start tracking your expenses to build a timeline of your spending.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="card-3d p-5 sm:p-6">
      {header}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {records.map((record: Record) => (
          <RecordItem key={record.id} record={record} />
        ))}
      </div>
    </section>
  );
};

export default RecordHistory;
