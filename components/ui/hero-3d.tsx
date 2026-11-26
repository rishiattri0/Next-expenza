"use client";

import { ArrowUpRight, Bot, CheckCircle2, TrendingUp, Wallet } from "lucide-react";

const bars = [
  { height: 38, active: false },
  { height: 62, active: false },
  { height: 46, active: false },
  { height: 78, active: false },
  { height: 55, active: false },
  { height: 96, active: true },
  { height: 64, active: false },
];

/**
 * Decorative 3D dashboard mock: layered panels, floating chips and a slow
 * float animation on a perspective stage.
 */
export default function Hero3D() {
  return (
    <div className="relative mx-auto mt-14 w-full max-w-xl [perspective:1500px]">
      {/* Glow behind the stack */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.35),transparent_68%)] blur-2xl" />

      <div className="animate-float-3d relative [transform-style:preserve-3d]">
        {/* Depth layers */}
        <div className="absolute inset-x-10 -top-5 h-full rounded-[1.7rem] border border-blue-400/12 bg-blue-500/[0.06] [transform:translateZ(-70px)]" />
        <div className="absolute inset-x-5 -top-2.5 h-full rounded-[1.7rem] border border-blue-400/18 bg-blue-500/[0.09] [transform:translateZ(-35px)]" />

        {/* Main panel */}
        <div className="card-3d relative rounded-[1.7rem] p-5 sm:p-6">
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="icon-3d h-9 w-9 rounded-xl">
                <Wallet className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-soft)]">
                  This month
                </p>
                <p className="text-sm font-semibold text-[var(--text-strong)]">
                  Spending overview
                </p>
              </div>
            </div>
            <span className="chip-3d px-2.5 py-1 text-[10px] font-semibold">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
              Live
            </span>
          </div>

          <div className="relative mt-5 flex items-end justify-between">
            <div>
              <p className="text-3xl font-bold tracking-tight text-[var(--text-strong)] tabular-nums sm:text-4xl">
                ₹24,806
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-400">
                <TrendingUp className="h-3.5 w-3.5" />
                12.4% vs last month
              </p>
            </div>
            <span className="hidden text-right text-[10px] uppercase tracking-[0.14em] text-[var(--text-soft)] sm:block">
              avg / day
              <span className="mt-1 block text-sm font-semibold text-[var(--text-strong)] normal-case tracking-normal">
                ₹826.85
              </span>
            </span>
          </div>

          {/* Bars */}
          <div className="relative mt-6 flex h-24 items-end gap-2 sm:h-28">
            {bars.map((bar, index) => (
              <div
                key={index}
                className="relative flex-1 overflow-hidden rounded-md transition-all duration-500"
                style={{ height: `${bar.height}%` }}
              >
                <div
                  className={
                    bar.active
                      ? "h-full w-full rounded-md bg-[linear-gradient(180deg,#93c5fd,#3b82f6_45%,#1d4ed8)] shadow-[0_0_18px_rgba(59,130,246,0.65)]"
                      : "h-full w-full rounded-md bg-[linear-gradient(180deg,rgba(96,165,250,0.55),rgba(37,99,235,0.18))]"
                  }
                />
              </div>
            ))}
          </div>

          <div className="relative mt-4 flex flex-wrap gap-1.5">
            {["Food", "Bills", "Shopping"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--hairline)] bg-[var(--field-bg)] px-2.5 py-1 text-[10px] font-medium text-[var(--text-soft)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Floating chips */}
        <div className="animate-float-chip absolute -left-4 bottom-28 hidden sm:block [transform:translateZ(90px)]">
          <div className="flex items-center gap-2 rounded-xl border border-blue-400/25 bg-[color-mix(in_oklab,var(--panel-top)_92%,transparent)] px-3 py-2 shadow-[0_18px_36px_-18px_rgba(2,8,23,0.9)] backdrop-blur-md">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--text-soft)]">
                Coffee
              </p>
              <p className="text-xs font-semibold text-[var(--text-strong)]">
                -₹180
              </p>
            </div>
          </div>
        </div>

        <div
          className="animate-float-chip absolute -right-2 bottom-10 hidden sm:block"
          style={{ animationDelay: "-3s" }}
        >
          <div className="flex items-center gap-2 rounded-xl border border-blue-400/25 bg-[color-mix(in_oklab,var(--panel-top)_92%,transparent)] px-3 py-2 shadow-[0_18px_36px_-18px_rgba(2,8,23,0.9)] backdrop-blur-md [transform:translateZ(110px)]">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
              <Bot className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--text-soft)]">
                Auto category
              </p>
              <p className="flex items-center gap-1 text-xs font-semibold text-[var(--text-strong)]">
                Food
                <CheckCircle2 className="h-3 w-3 text-emerald-400" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
