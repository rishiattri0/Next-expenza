"use client";

import { SignInButton, Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Home, Info, Mail, Menu, X } from "lucide-react";
import { AnimatedThemeToggler } from "@/components/magicui/animated-theme-toggler";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: Info },
  { href: "/contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-[var(--panel-border)] bg-[color-mix(in_oklab,var(--background)_82%,transparent)] backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="group flex items-center gap-3"
            aria-label="Expenza home"
          >
            <span className="icon-3d h-9 w-9 rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-3 sm:h-10 sm:w-10">
              <Image
                src="/logo.svg"
                alt=""
                width={22}
                height={22}
                className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
                priority
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight text-[var(--text-strong)] sm:text-xl">
                Expenza
              </span>
              <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--text-soft)] sm:block">
                AI Finance
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {links.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "relative rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-200",
                    active
                      ? "bg-blue-500/12 text-blue-300 shadow-[inset_0_1px_0_rgba(147,197,253,0.25)] dark:text-blue-300"
                      : "text-[var(--text-soft)] hover:bg-blue-500/8 hover:text-[var(--text-strong)]"
                  )}
                >
                  {label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-blue-400/80 to-transparent" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <AnimatedThemeToggler />

            <div className="hidden sm:block">
              <Show when="signed-out">
                <SignInButton>
                  <button className="btn-3d px-4 py-2 text-sm">
                    Sign in
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </SignInButton>
              </Show>

              <Show when="signed-in">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--panel-border)] bg-[linear-gradient(180deg,var(--panel-top),var(--panel-bottom))] shadow-[inset_0_1px_0_var(--panel-highlight)] transition-transform duration-200 hover:-translate-y-0.5">
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "h-7 w-7",
                        userButtonBox: "flex items-center justify-center",
                      },
                    }}
                  />
                </div>
              </Show>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--panel-border)] bg-[linear-gradient(180deg,var(--panel-top),var(--panel-bottom))] text-[var(--text-soft)] transition-colors hover:text-blue-400 md:hidden sm:h-10 sm:w-10"
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={2.2} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2.2} />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile panel */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-out md:hidden",
            isMobileMenuOpen
              ? "max-h-96 opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          )}
        >
          <div className="mx-4 mb-4 space-y-1 rounded-2xl border border-[var(--panel-border)] bg-[linear-gradient(180deg,var(--panel-top),var(--panel-bottom))] p-2 shadow-[0_24px_48px_-28px_var(--panel-shadow)]">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMobileMenu}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-blue-500/12 text-blue-300"
                      : "text-[var(--text-soft)] hover:bg-blue-500/8 hover:text-[var(--text-strong)]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}

            <div className="mt-2 border-t border-[var(--panel-border)] pt-2">
              <Show when="signed-out">
                <SignInButton>
                  <button
                    onClick={closeMobileMenu}
                    className="btn-3d w-full px-4 py-2.5 text-sm"
                  >
                    Sign in
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </SignInButton>
              </Show>

              <Show when="signed-in">
                <div className="flex items-center justify-center rounded-xl border border-[var(--panel-border)] bg-[var(--field-bg)] p-3">
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "h-8 w-8",
                        userButtonBox: "flex items-center justify-center",
                      },
                    }}
                  />
                </div>
              </Show>
            </div>
          </div>
        </div>
      </div>
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
    </header>
  );
}
