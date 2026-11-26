import { BarChart3 } from "lucide-react";
import getRecords from "@/app/actions/getRecords";
import BarChart from "./BarChart";

const RecordChart = async () => {
  const { records, error } = await getRecords();

  const header = (
    <div className="flex items-start gap-3">
      <span className="icon-3d h-10 w-10 shrink-0 rounded-xl">
        <BarChart3 className="h-5 w-5" />
      </span>
      <div>
        <h2 className="text-lg font-bold tracking-tight text-[var(--text-strong)] sm:text-xl">
          Spending chart
        </h2>
        <p className="mt-0.5 text-xs text-[var(--text-soft)]">
          Daily totals for your recent expenses
        </p>
      </div>
    </div>
  );

  if (error) {
    return (
      <section className="card-3d p-5 sm:p-6">
        {header}
        <div className="mt-5 rounded-xl border border-red-400/25 bg-red-500/10 p-4">
          <p className="text-sm font-semibold text-red-300">
            Error loading chart data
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
            <BarChart3 className="h-5 w-5" />
          </span>
          <h3 className="mt-3 text-sm font-semibold text-[var(--text-strong)]">
            No data to display
          </h3>
          <p className="mt-1 max-w-sm px-4 text-xs leading-relaxed text-[var(--text-soft)]">
            Add your first expense and your spending pattern will appear here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="card-3d card-3d-lift p-5 sm:p-6">
      {header}
      <div className="mt-5 overflow-x-auto">
        <BarChart
          records={records.map((record) => ({
            ...record,
            date: String(record.date),
          }))}
        />
      </div>
    </section>
  );
};

export default RecordChart;
