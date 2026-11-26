"use client";
import { useState } from "react";
import {
  Car,
  Clapperboard,
  HeartPulse,
  Package,
  ShoppingCart,
  Trash2,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import { Record } from "@/types/Record";
import deleteRecord from "@/app/actions/deleteRecord";
import { TiltCard } from "@/components/ui/tilt-card";
import { formatINR } from "@/lib/currency";

const categoryIcon = (category: string) => {
  switch (category) {
    case "Food":
      return UtensilsCrossed;
    case "Transportation":
      return Car;
    case "Shopping":
      return ShoppingCart;
    case "Entertainment":
      return Clapperboard;
    case "Bills":
      return Zap;
    case "Healthcare":
      return HeartPulse;
    default:
      return Package;
  }
};

/** Amount tier drives the accent colour of the card. */
const amountAccent = (amount: number) => {
  if (amount > 100)
    return {
      ring: "border-red-400/30",
      glow: "bg-red-500/15",
      text: "text-red-300",
      bar: "bg-gradient-to-r from-red-500 to-rose-400",
    };
  if (amount > 50)
    return {
      ring: "border-amber-400/30",
      glow: "bg-amber-500/15",
      text: "text-amber-300",
      bar: "bg-gradient-to-r from-amber-400 to-yellow-300",
    };
  return {
    ring: "border-blue-400/30",
    glow: "bg-blue-500/15",
    text: "text-blue-300",
    bar: "bg-gradient-to-r from-blue-500 to-sky-400",
  };
};

const RecordItem = ({ record }: { record: Record }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleDeleteRecord = async (recordId: string) => {
    setIsLoading(true);
    await deleteRecord(recordId);
    setIsLoading(false);
  };

  const accent = amountAccent(record?.amount ?? 0);
  const Icon = categoryIcon(record?.category);

  return (
    <li className="min-w-0">
      <TiltCard
        intensity={7}
        lift={4}
        className={`group h-full overflow-hidden rounded-xl border ${accent.ring} bg-[var(--field-bg)] p-4 shadow-[inset_0_1px_0_var(--panel-highlight),0_14px_28px_-22px_var(--panel-shadow)] transition-[border-color,box-shadow] duration-300 hover:border-blue-400/50 hover:shadow-[0_20px_36px_-24px_rgba(37,99,235,0.85)]`}
      >
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl ${accent.glow}`}
      />

      <button
        type="button"
        onClick={() => handleDeleteRecord(record.id)}
        disabled={isLoading}
        aria-label="Delete expense record"
        title="Delete expense record"
        className="absolute right-2.5 top-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-lg border border-red-400/25 bg-red-500/10 text-red-400 opacity-100 transition-all duration-200 hover:bg-red-500/25 disabled:cursor-not-allowed sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
      >
        {isLoading ? (
          <span className="h-3 w-3 animate-spin rounded-full border border-red-300/30 border-t-red-300" />
        ) : (
          <Trash2 className="h-3.5 w-3.5" />
        )}
      </button>

      <div className="relative">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--panel-border)] bg-[var(--brand-soft)] text-blue-300">
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-[var(--text-strong)]">
              {record?.category}
            </p>
            <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--text-soft)]">
              {new Date(record?.date).toLocaleDateString(undefined, {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </p>
          </div>
        </div>

        <p
          className={`mt-3 text-2xl font-bold tabular-nums ${accent.text}`}
        >
          {formatINR(record?.amount ?? 0)}
        </p>

        <p className="mt-1 line-clamp-2 min-h-[2rem] text-xs leading-relaxed text-[var(--text-soft)]">
          {record?.text}
        </p>

        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-[var(--hairline)]">
          <div
            className={`h-full rounded-full ${accent.bar}`}
            style={{
              width: `${Math.min(100, Math.max(6, (record?.amount ?? 0)))}%`,
            }}
          />
        </div>
      </div>
      </TiltCard>
    </li>
  );
};

export default RecordItem;
