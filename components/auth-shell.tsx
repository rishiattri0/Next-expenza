"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Lock, Sparkles, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

const highlights = [
  "AI categorises every expense for you",
  "Live dashboard with INR totals",
  "Your data stays private, always",
];

export default function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
}: AuthShellProps) {
  return (
    <main className="relative min-h-screen px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Brand column */}
        <section className="hidden lg:block">
          <Reveal>
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="icon-3d h-10 w-10 rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-3">
                <Image
                  src="/logo.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px]"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight text-[var(--text-strong)]">
                  Expenza
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text-soft)]">
                  AI Finance
                </span>
              </span>
            </Link>

            <h1 className="mt-9 text-4xl font-extrabold leading-[1.08] tracking-tight text-[var(--text-strong)]">
              Your money, finally{" "}
              <span className="text-gradient">in focus</span>.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-soft)]">
              Track spending in rupees, let AI name the category, and see exactly
              where your budget is going — all in one clean dashboard.
            </p>

            <ul className="mt-7 space-y-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-[var(--text-soft)]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />
                  {item}
                </li>
              ))}
            </ul>

            {/* Decorative 3D panel */}
            <div className="mt-10 max-w-sm [perspective:1200px]">
              <div className="animate-float-3d relative [transform-style:preserve-3d]">
                <div className="absolute inset-x-6 -top-2.5 h-full rounded-2xl border border-blue-400/15 bg-blue-500/[0.07] [transform:translateZ(-40px)]" />
                <div className="card-3d relative rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-soft)]">
                      This month
                    </p>
                    <span className="chip-3d px-2 py-0.5 text-[10px] font-semibold">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
                      Live
                    </span>
                  </div>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-strong)] tabular-nums">
                    ₹24,806.00
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-emerald-400">
                    <TrendingUp className="h-3 w-3" />
                    12.4% vs last month
                  </p>
                  <div className="mt-3 flex h-12 items-end gap-1.5">
                    {[38, 64, 46, 82, 58, 96, 70].map((height, index) => (
                      <span
                        key={index}
                        className={
                          height > 90
                            ? "flex-1 rounded-sm bg-[linear-gradient(180deg,#93c5fd,#3b82f6_50%,#1d4ed8)]"
                            : "flex-1 rounded-sm bg-[linear-gradient(180deg,rgba(96,165,250,0.5),rgba(37,99,235,0.18))]"
                        }
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div
                  className="animate-float-chip absolute -right-3 -bottom-4 hidden [transform:translateZ(70px)] sm:block"
                  style={{ animationDelay: "-2.5s" }}
                >
                  <span className="flex items-center gap-1.5 rounded-lg border border-blue-400/25 bg-[color-mix(in_oklab,var(--panel-top)_92%,transparent)] px-2.5 py-1.5 text-[10px] font-semibold text-[var(--text-strong)] shadow-[0_16px_30px_-18px_rgba(2,8,23,0.9)] backdrop-blur-md">
                    <Sparkles className="h-3 w-3 text-blue-400" />
                    AI tagged: Food
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Form column */}
        <section>
          <div className="relative mx-auto w-full max-w-md [perspective:1400px] lg:max-w-none">
              <div className="pointer-events-none absolute inset-x-8 -top-4 h-full rounded-[1.7rem] border border-blue-400/12 bg-blue-500/[0.05] [transform:translateZ(-50px)]" />

              <div className="card-3d relative overflow-hidden rounded-[1.7rem] p-5 sm:p-7">
                {/* Mobile brand */}
                <Link
                  href="/"
                  className="mb-6 flex items-center gap-2.5 lg:hidden"
                >
                  <span className="icon-3d h-8 w-8 rounded-lg">
                    <Image
                      src="/logo.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px]"
                    />
                  </span>
                  <span className="text-base font-bold tracking-tight text-[var(--text-strong)]">
                    Expenza
                  </span>
                </Link>

                <div className="mb-6">
                  <span className="chip-3d px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]">
                    <Sparkles className="h-3 w-3 text-blue-400" />
                    {eyebrow}
                  </span>
                  <h2 className="mt-4 text-2xl font-bold tracking-tight text-[var(--text-strong)]">
                    {title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[var(--text-soft)]">
                    {subtitle}
                  </p>
                </div>

                <div>{children}</div>

                <div className="hairline my-5" />

                <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[var(--text-soft)]">
                  <Lock className="h-3 w-3 text-blue-400" />
                  Encrypted, private and never sold.
                </p>
              </div>
          </div>
        </section>
      </div>
    </main>
  );
}
