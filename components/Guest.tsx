"use client";

import { SignInButton } from "@clerk/nextjs";
import { CardCarousel } from "@/components/ui/card-carousel";
import { ModernCarousel } from "@/components/ui/modern-carousel";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";
import Hero3D from "@/components/ui/hero-3d";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Wallet,
} from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI insights",
    text: "Get a plain-English read on where your money actually goes.",
  },
  {
    icon: Sparkles,
    title: "Auto categories",
    text: "Type a description and let AI classify the expense instantly.",
  },
  {
    icon: BarChart3,
    title: "Live dashboard",
    text: "Daily totals, averages and extremes in one clean view.",
  },
];

const stats = [
  { value: "500K+", label: "Transactions" },
  { value: "10K+", label: "Active users" },
  { value: "₹2Cr+", label: "Money tracked" },
  { value: "99%", label: "Satisfaction" },
];

const faqs = [
  {
    q: "What is Expenza AI?",
    a: "Expenza AI is an intelligent financial management tool that uses artificial intelligence to help you monitor your spending patterns, get smart category suggestions, and receive personalized insights.",
  },
  {
    q: "How does the AI work?",
    a: "Our AI analyzes your spending data to automatically categorize expenses, detect patterns, and provide personalized recommendations.",
  },
  {
    q: "Is Expenza AI free?",
    a: "Yes, Expenza AI offers a free plan with essential features. Premium plans unlock advanced analytics and unlimited AI insights.",
  },
];

const testimonials = [
  {
    name: "Sarah L.",
    initial: "S",
    text: "Expenza AI has completely transformed my budgeting. The AI insights are incredibly helpful and I now have full control over my finances!",
  },
  {
    name: "John D.",
    initial: "J",
    text: "The AI-powered insights from Expenza helped me reduce unnecessary spending. The smart categorization is amazing!",
  },
  {
    name: "Emily R.",
    initial: "E",
    text: "Expenza AI is so intelligent and easy to use. The AI recommendations are spot-on and have genuinely improved my financial habits!",
  },
  {
    name: "Marco T.",
    initial: "M",
    text: "I used to dread month-end reviews. Now the dashboard tells me exactly what changed and why in seconds.",
  },
  {
    name: "Priya K.",
    initial: "P",
    text: "Logging an expense takes ten seconds and the category is already filled in. That difference is why I actually stick with it.",
  },
];

const Guest = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <span className="chip-3d px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
              AI-powered financial management
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-[var(--text-strong)] sm:text-5xl md:text-6xl">
              Take control of money with
              <br className="hidden sm:block" />{" "}
              <span className="text-gradient">intelligent clarity</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-soft)] sm:text-lg">
              Expenza tracks your expenses, categorises them automatically and
              turns raw spending into decisions you can act on.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <SignInButton>
                <button className="btn-3d w-full overflow-hidden px-7 py-3.5 text-sm sm:w-auto sm:text-base">
                  <span className="pointer-events-none absolute inset-0 sheen" />
                  <span className="relative flex items-center gap-2">
                    Get started free
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              </SignInButton>
              <Link
                href="/about"
                className="btn-ghost-3d w-full px-7 py-3.5 text-sm sm:w-auto sm:text-base"
              >
                Learn more
              </Link>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--text-soft)]">
              {["No credit card", "Bank-grade security", "Cancel anytime"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" />
                    {item}
                  </span>
                )
              )}
            </div>
          </Reveal>

          <Reveal delay={380} distance={40}>
            <Hero3D />
          </Reveal>
        </div>

        {/* Stat strip */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 90}>
              <TiltCard
                intensity={10}
                lift={5}
                className="card-3d h-full rounded-[1.35rem] px-4 py-5 text-center"
              >
                <p className="text-xl font-bold text-[var(--text-strong)] sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[var(--text-soft)]">
                  {stat.label}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-strong)] sm:text-3xl">
                Built to make budgeting effortless
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-soft)]">
                Three things that make Expenza different from a spreadsheet.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {features.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 110}>
                <TiltCard
                  intensity={9}
                  className="card-3d h-full rounded-[1.35rem] p-6"
                >
                  <span className="icon-3d h-11 w-11 rounded-xl [transform:translateZ(30px)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-[var(--text-strong)]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                    {text}
                  </p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Feature carousel */}
      <Reveal>
        <CardCarousel
          items={[
            {
              highlight: "AI Insights",
              title: "Smarter decisions",
              description:
                "Our AI analyzes your spending patterns and gives you personalized recommendations.",
            },
            {
              highlight: "Seamless Sync",
              title: "Real-time tracking",
              description:
                "Stay updated with automatic syncing across your bank accounts.",
            },
            {
              highlight: "Smart Categories",
              title: "Zero manual work",
              description:
                "Transactions are categorized instantly with near-perfect accuracy.",
            },
            {
              highlight: "Goal Tracking",
              title: "Stay motivated",
              description:
                "Visualize your financial journey and crush your savings goals.",
            },
            {
              highlight: "Global Reach",
              title: "Worldwide support",
              description:
                "Track money in multiple currencies and regions effortlessly.",
            },
            {
              highlight: "Alerts",
              title: "Stay informed",
              description:
                "Get instant notifications for unusual activity or overspending.",
            },
            {
              highlight: "Security",
              title: "Bank-grade protection",
              description:
                "Your financial data is encrypted and safeguarded at every step.",
            },
          ]}
        />
      </Reveal>

      {/* Testimonials carousel */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-strong)] sm:text-3xl">
                What our users say
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--text-soft)]">
                Join thousands of people who changed how they spend with
                Expenza.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="mt-10">
            <ModernCarousel ariaLabel="Testimonials" autoplayDelay={5200}>
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="card-3d flex h-full min-h-[220px] flex-col p-6"
                >
                  <Quote className="h-5 w-5 text-blue-400/60" />
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-[var(--text-strong)]/90">
                    {t.text}
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(160deg,#3b82f6,#1d4ed8)] text-sm font-bold text-white shadow-[0_10px_20px_-12px_rgba(37,99,235,0.9)]">
                      {t.initial}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-strong)]">
                        {t.name}
                      </p>
                      <div className="mt-0.5 flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3 w-3 fill-blue-400 text-blue-400"
                          />
                        ))}
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </ModernCarousel>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="text-center">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-strong)] sm:text-3xl">
                Frequently asked questions
              </h2>
            </div>
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map((faq, index) => (
              <Reveal key={faq.q} delay={index * 90}>
                <details className="card-3d group p-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[var(--text-strong)] sm:text-base">
                    {faq.q}
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-blue-300 transition-transform duration-200 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
                    {faq.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-6 sm:px-6 lg:px-8">
        <Reveal>
          <TiltCard
            intensity={4}
            lift={0}
            glare={false}
            className="card-3d mx-auto max-w-4xl overflow-hidden rounded-[1.35rem] p-8 text-center sm:p-12"
          >
            <div className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.28),transparent_70%)]" />
            <span className="icon-3d mx-auto h-12 w-12 rounded-2xl">
              <Wallet className="h-5 w-5" />
            </span>
            <h2 className="relative mt-5 text-2xl font-bold tracking-tight text-[var(--text-strong)] sm:text-3xl">
              Start tracking in under a minute
            </h2>
            <p className="relative mx-auto mt-3 max-w-lg text-sm text-[var(--text-soft)]">
              Create your account, add one expense, and watch the dashboard come
              to life.
            </p>
            <div className="relative mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <SignInButton>
                <button className="btn-3d w-full px-6 py-3 text-sm sm:w-auto">
                  Create free account
                  <TrendingUp className="h-4 w-4" />
                </button>
              </SignInButton>
              <span className="flex items-center gap-1.5 text-xs text-[var(--text-soft)]">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
                Your data stays private
              </span>
            </div>
          </TiltCard>
        </Reveal>
      </section>
    </div>
  );
};

export default Guest;
