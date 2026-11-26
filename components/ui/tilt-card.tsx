"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Max rotation in degrees on each axis. */
  intensity?: number;
  /** Pointer-following light reflection. */
  glare?: boolean;
  /** Pixels the card rises on hover. */
  lift?: number;
};

/**
 * Wraps content in a pointer-driven 3D tilt with an optional glare highlight.
 * Disabled automatically for users who prefer reduced motion.
 */
export function TiltCard({
  children,
  className,
  intensity = 8,
  glare = true,
  lift = 6,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<string>("");
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    setTransform(
      `perspective(1000px) rotateX(${((0.5 - y) * intensity).toFixed(
        2
      )}deg) rotateY(${((x - 0.5) * intensity).toFixed(
        2
      )}deg) translateY(-${lift}px)`
    );
    setGlow({ x: x * 100, y: y * 100, opacity: glare ? 1 : 0 });
  };

  const reset = () => {
    setTransform("");
    setGlow((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      style={{
        transform,
        transformStyle: "preserve-3d",
        transitionProperty: "transform",
        transitionDuration: "320ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={cn("relative will-change-transform", className)}
    >
      {children}
      {glare && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glow.opacity,
            background: `radial-gradient(340px circle at ${glow.x}% ${glow.y}%, rgba(147,197,253,0.16), transparent 62%)`,
          }}
        />
      )}
    </div>
  );
}

export default TiltCard;
