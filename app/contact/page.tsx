// app/contact/page.tsx
"use client";

import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { TiltCard } from "@/components/ui/tilt-card";

const channels = [
  {
    icon: Mail,
    title: "Email support",
    detail: "support@expensetracker-ai.com",
    note: "We respond within 24 hours.",
    href: "mailto:support@expensetracker-ai.com",
    cta: "Send an email",
  },
  {
    icon: Phone,
    title: "Phone support",
    detail: "+1 (123) 456-7890",
    note: "Immediate assistance, Mon–Fri.",
    href: "tel:+11234567890",
    cta: "Call now",
  },
  {
    icon: MapPin,
    title: "Office",
    detail: "123 AI Innovation St, Tech City, USA",
    note: "Visits by appointment only.",
    href: undefined,
    cta: undefined,
  },
];

const ContactPage = () => (
  <main className="min-h-screen">
    {/* Hero */}
    <section className="relative overflow-hidden px-4 pb-14 pt-16 sm:px-6 sm:pt-24 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="chip-3d px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
          Get in touch
        </span>

        <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-[var(--text-strong)] sm:text-5xl md:text-6xl">
          Contact <span className="text-gradient">Expenza AI</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-soft)] sm:text-lg">
          Questions about AI-powered expense tracking or need a hand? Our team
          is here to help you get the most out of your finances.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="mailto:support@expensetracker-ai.com"
            className="btn-3d w-full px-6 py-3 text-sm sm:w-auto"
          >
            <Mail className="h-4 w-4" />
            Send us an email
          </a>
          <a
            href="tel:+11234567890"
            className="btn-ghost-3d w-full px-6 py-3 text-sm sm:w-auto"
          >
            <Phone className="h-4 w-4" />
            Call us
          </a>
        </div>

        <div className="mt-6 inline-flex items-center gap-2 text-xs text-[var(--text-soft)]">
          <Clock3 className="h-3.5 w-3.5 text-blue-400" />
          Average first response: under 24 hours
        </div>
      </div>
    </section>

    {/* Channels */}
    <section className="px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="section-label">Contact information</span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-strong)] sm:text-3xl">
            Multiple ways to connect
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-soft)]">
            Choose the most convenient way to reach our AI support team.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ icon: Icon, title, detail, note, href, cta }, index) => (
            <Reveal key={title} delay={index * 110}>
              <TiltCard
                intensity={9}
                className="card-3d group flex h-full flex-col rounded-[1.35rem] p-6"
              >
                <span className="icon-3d h-11 w-11 rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-3 [transform:translateZ(26px)]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-[var(--text-strong)]">
                  {title}
                </h3>
                <p className="mt-2 break-words text-sm text-[var(--text-strong)]/90">
                  {detail}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-soft)]">
                  {note}
                </p>

                {href && cta && (
                  <a
                    href={href}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition-colors hover:text-blue-300"
                  >
                    {cta}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Support banner */}
        <Reveal className="mt-6">
        <div className="card-3d flex flex-col items-start gap-4 rounded-[1.35rem] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="icon-3d h-10 w-10 shrink-0 rounded-xl">
              <MessageSquare className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-strong)] sm:text-base">
                Need help with your account?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-soft)] sm:text-sm">
                Include the email you signed up with and a screenshot if
                possible — it speeds things up considerably.
              </p>
            </div>
          </div>
          <a
            href="mailto:support@expensetracker-ai.com"
            className="btn-ghost-3d shrink-0 px-4 py-2.5 text-xs"
          >
            Start a conversation
          </a>
        </div>
        </Reveal>
      </div>
    </section>
  </main>
);

export default ContactPage;
