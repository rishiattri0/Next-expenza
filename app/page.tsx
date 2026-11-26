import AddNewRecord from "@/components/AddNewRecord";
import AIInsights from "@/components/AIInsights";
import ExpenseStats from "@/components/ExpenseStats";
import Guest from "@/components/Guest";
import RecordChart from "@/components/RecordChart";
import RecordHistory from "@/components/RecordHistory";
import Image from "next/image";
import { currentUser } from "@clerk/nextjs/server";
import { BadgeCheck, CalendarDays, Sparkles, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";

export default async function HomePage() {
  const user = await currentUser();

  if (!user) {
    return <Guest />;
  }

  const joinedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Unknown";

  const lastSignIn = user.lastSignInAt
    ? new Date(user.lastSignInAt).toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Today";

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* Dashboard hero */}
        <Reveal>
        <TiltCard
          intensity={4}
          lift={0}
          glare={false}
          className="card-3d mb-6 overflow-hidden rounded-[1.35rem] p-6 sm:mb-8 sm:p-8"
        >
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            {/* Avatar */}
            <div className="relative shrink-0 self-start">
              <div className="rounded-[1.6rem] bg-[linear-gradient(160deg,#3b82f6,#1d4ed8_55%,#0b2a6b)] p-[2px] shadow-[0_18px_38px_-18px_rgba(37,99,235,0.9)]">
                <Image
                  src={user.imageUrl}
                  alt={`${user.firstName || "User"}'s profile`}
                  width={80}
                  height={80}
                  className="h-[72px] w-[72px] rounded-[1.45rem] object-cover sm:h-20 sm:w-20"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--background)] bg-blue-500 text-white shadow-[0_0_18px_rgba(59,130,246,0.8)]">
                <BadgeCheck className="h-3.5 w-3.5" />
              </span>
            </div>

            {/* Copy */}
            <div className="min-w-0 flex-1">
              <span className="chip-3d px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
                <Sparkles className="h-3 w-3 text-blue-400" />
                Dashboard
              </span>

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-strong)] sm:text-3xl lg:text-[2.1rem]">
                Welcome back,{" "}
                <span className="text-gradient">
                  {user.firstName || "Friend"}
                </span>
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-soft)] sm:text-base">
                Here is a live overview of your spending. Track expenses,
                analyse patterns and keep every budget under control.
              </p>
            </div>

            {/* Meta */}
            <div className="flex shrink-0 flex-col gap-2 sm:w-48">
              <div className="surface-inset flex items-center gap-3 px-3 py-2.5">
                <span className="icon-3d h-8 w-8 rounded-lg">
                  <CalendarDays className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                    Joined
                  </p>
                  <p className="truncate text-sm font-semibold text-[var(--text-strong)]">
                    {joinedDate}
                  </p>
                </div>
              </div>
              <div className="surface-inset flex items-center gap-3 px-3 py-2.5">
                <span className="icon-3d h-8 w-8 rounded-lg">
                  <Zap className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                    Last sign in
                  </p>
                  <p className="truncate text-sm font-semibold text-[var(--text-strong)]">
                    {lastSignIn}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
        </Reveal>

        {/* Form + chart: narrow form, wide chart, equal card heights */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 [&>section]:h-full">
            <AddNewRecord />
          </div>
          <div className="lg:col-span-8 [&>section]:h-full">
            <RecordChart />
          </div>
        </div>

        {/* Stats + insights: same 4/8 split as the row above, so columns align */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 [&>section]:h-full">
            <ExpenseStats />
          </div>
          <div className="lg:col-span-8 [&>section]:h-full">
            <AIInsights />
          </div>
        </div>

        {/* History: full width band */}
        <div className="mt-6 [&>section]:h-full lg:mt-8">
          <RecordHistory />
        </div>
      </div>
    </main>
  );
}
