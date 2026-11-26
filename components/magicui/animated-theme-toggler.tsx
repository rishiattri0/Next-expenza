"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import { useTheme } from "@/contexts/ThemeContext";

type Props = {
  className?: string;
};

export const AnimatedThemeToggler = ({ className }: Props) => {
  const { theme, setTheme } = useTheme();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
  }, []);

  const isDarkMode = theme === "dark";

  const changeTheme = () => {
    const button = buttonRef.current;
    const nextTheme = isDarkMode ? "light" : "dark";

    // View Transitions are progressive enhancement: fall back gracefully.
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!button || typeof doc.startViewTransition !== "function") {
      setTheme(nextTheme);
      return;
    }

    const { top, left, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const right = window.innerWidth - left;
    const bottom = window.innerHeight - top;
    const maxRadius = Math.hypot(Math.max(left, right), Math.max(top, bottom));

    try {
      const transition = doc.startViewTransition(() => {
        flushSync(() => setTheme(nextTheme));
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 620,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {
          /* animation is cosmetic – theme already switched */
        });
    } catch {
      setTheme(nextTheme);
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={changeTheme}
      aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
      title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
      className={cn(
        "relative h-9 w-9 rounded-xl border border-[var(--panel-border)] bg-[linear-gradient(180deg,var(--panel-top),var(--panel-bottom))] text-[var(--text-soft)] shadow-[inset_0_1px_0_var(--panel-highlight),0_8px_18px_-14px_var(--panel-shadow)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:text-blue-400 active:translate-y-0 sm:h-10 sm:w-10",
        className
      )}
    >
      <span className="pointer-events-none absolute inset-0 rounded-xl bg-blue-500/0 transition-colors duration-300 hover:bg-blue-500/5" />
      <span className="relative flex h-full w-full items-center justify-center">
        {isDarkMode ? (
          <Sun className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2} />
        ) : (
          <Moon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" strokeWidth={2} />
        )}
      </span>
    </button>
  );
};
