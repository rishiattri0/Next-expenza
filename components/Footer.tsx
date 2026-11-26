import Link from "next/link";
import Image from "next/image";
import { BarChart3, Bot, ShieldCheck, Sparkles } from "lucide-react";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const features = [
  { icon: Bot, label: "AI-powered insights" },
  { icon: Sparkles, label: "Smart categorization" },
  { icon: BarChart3, label: "Live analytics" },
  { icon: ShieldCheck, label: "Bank-grade security" },
];

const Footer = () => {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-[var(--panel-border)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 -bottom-40 h-80 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.18),transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="icon-3d h-10 w-10 rounded-xl">
                <Image src="/logo.svg" alt="" width={22} height={22} className="h-[22px] w-[22px]" />
              </span>
              <div>
                <p className="text-lg font-bold tracking-tight text-[var(--text-strong)]">
                  Expenza
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text-soft)]">
                  AI Finance
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-soft)]">
              Smarter financial management powered by AI. Track expenses,
              control budgets and see exactly where your money goes.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="section-label mb-4">Navigate</h3>
            <ul className="space-y-2.5">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-blue-400"
                  >
                    <span className="h-1 w-1 rounded-full bg-blue-500/40 transition-all duration-200 group-hover:w-3 group-hover:bg-blue-400" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="section-label mb-4">Platform</h3>
            <ul className="space-y-2.5">
              {features.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 text-sm text-[var(--text-soft)]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-500/10 text-blue-400">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hairline my-8" />

        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-[var(--text-soft)]">
            © {new Date().getFullYear()} Expenza. All rights reserved.
          </p>
          <div className="chip-3d px-3 py-1 text-xs font-medium">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400" />
            Built by Rishi
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
