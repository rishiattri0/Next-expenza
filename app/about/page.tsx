"use client";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  BarChart3,
  Bot,
  Globe2,
  Lock,
  Rocket,
  ScanLine,
  Smartphone,
  Sparkles,
  Target,
  Wand2,
  Zap,
} from "lucide-react";
import { ModernCarousel } from "@/components/ui/modern-carousel";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";

const stats = [
  { label: "Transactions", value: "500K+" },
  { label: "Active users", value: "10K+" },
  { label: "Money tracked", value: "₹2Cr+" },
  { label: "Satisfaction", value: "99%" },
  { label: "Countries served", value: "25+" },
  { label: "Budgets created", value: "100K+" },
  { label: "AI insights delivered", value: "1M+" },
  { label: "Support availability", value: "24/7" },
];

const features = [
  {
    icon: Bot,
    title: "AI-powered insights",
    body: "Automated categorisation and personalised recommendations that learn from you.",
  },
  {
    icon: Wand2,
    title: "Smart categorisation",
    body: "Near-perfect accuracy without manual tagging. Just spend, we do the rest.",
  },
  {
    icon: BarChart3,
    title: "Minimalist dashboard",
    body: "Crystal-clear charts and zero clutter, designed for daily use.",
  },
  {
    icon: Lock,
    title: "Secure data",
    body: "Bank-level encryption keeps your financial data safe at all times.",
  },
  {
    icon: Zap,
    title: "Instant sync",
    body: "Seamlessly connects with your bank and updates your expenses in real time.",
  },
  {
    icon: Globe2,
    title: "Global support",
    body: "Track and manage your finances in multiple currencies with ease.",
  },
  {
    icon: Smartphone,
    title: "Mobile friendly",
    body: "Optimized for mobile so you can track expenses anywhere, anytime.",
  },
  {
    icon: Target,
    title: "Goal tracking",
    body: "Set financial goals and track your progress with motivating visuals.",
  },
  {
    icon: Bell,
    title: "Smart alerts",
    body: "Get notified about overspending, unusual activity, or bill reminders instantly.",
  },
  {
    icon: ScanLine,
    title: "Receipt scanning",
    body: "Upload or scan receipts and let AI automatically extract details.",
  },
];

const AboutPage = () => {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-14 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="chip-3d px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
              AI-powered
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-[var(--text-strong)] sm:text-5xl md:text-6xl">
              About <span className="text-gradient">Expenza AI</span>
            </h1>
          </Reveal>

          <Reveal delay={150}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-soft)] sm:text-lg">
              Your intelligent companion for tracking expenses and managing your
              finances with cutting-edge AI-powered insights.
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="btn-3d w-full px-6 py-3 text-sm sm:w-auto"
              >
                Get started
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="btn-ghost-3d w-full px-6 py-3 text-sm sm:w-auto"
              >
                Talk to us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Impact carousel */}
      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-strong)] sm:text-3xl">
                Transforming financial management with{" "}
                <span className="text-blue-400">AI</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-soft)]">
                We combine finance expertise with advanced AI to deliver
                personalised recommendations, making budgeting effortless and
                effective.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="mt-10">
            <ModernCarousel
              ariaLabel="Impact statistics"
              autoplayDelay={3600}
              slideClassName="flex-[0_0_50%] sm:flex-[0_0_33.333%] lg:flex-[0_0_25%]"
            >
              {stats.map((stat) => (
                <TiltCard
                  key={stat.label}
                  intensity={9}
                  lift={5}
                  className="card-3d flex h-full flex-col items-center justify-center rounded-[1.35rem] px-4 py-7 text-center"
                >
                  <p className="text-2xl font-extrabold tracking-tight text-blue-400 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.12em] text-[var(--text-soft)]">
                    {stat.label}
                  </p>
                </TiltCard>
              ))}
            </ModernCarousel>
          </Reveal>
        </div>
      </section>

      {/* Features carousel */}
      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <span className="section-label">Platform</span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-strong)] sm:text-3xl">
                Why choose Expenza AI?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-soft)]">
                We built the features we wished existed — clean, smart, and
                effortless. Drag or let it play.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="mt-10">
            <ModernCarousel
              ariaLabel="Product features"
              autoplayDelay={4600}
            >
              {features.map(({ icon: Icon, title, body }) => (
                <TiltCard
                  key={title}
                  intensity={8}
                  className="card-3d group flex h-full min-h-[210px] flex-col rounded-[1.35rem] p-6"
                >
                  <span className="icon-3d h-11 w-11 rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-3 [transform:translateZ(24px)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-[var(--text-strong)]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                    {body}
                  </p>
                </TiltCard>
              ))}
            </ModernCarousel>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <TiltCard
            intensity={4}
            lift={0}
            glare={false}
            className="card-3d mx-auto max-w-4xl rounded-[1.35rem] px-6 py-10 text-center sm:px-10 sm:py-12"
          >
            <span className="icon-3d mx-auto h-12 w-12 rounded-2xl">
              <Rocket className="h-5 w-5" />
            </span>
            <h2 className="relative mt-5 text-2xl font-bold tracking-tight text-[var(--text-strong)] sm:text-3xl">
              Ready to see your money clearly?
            </h2>
            <p className="relative mx-auto mt-3 max-w-lg text-sm text-[var(--text-soft)]">
              Set up your dashboard in a minute and let AI do the categorising.
            </p>
            <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="btn-3d w-full px-6 py-3 text-sm sm:w-auto"
              >
                Create free account
                <Sparkles className="h-4 w-4" />
              </Link>
              <span className="chip-3d px-3 py-1.5 text-xs">
                Free plan available
              </span>
            </div>
          </TiltCard>
        </Reveal>
      </section>
    </main>
  );
};

export default AboutPage;
