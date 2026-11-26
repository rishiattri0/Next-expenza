"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { ModernCarousel } from "@/components/ui/modern-carousel";

interface CarouselItem {
  highlight: string;
  title: string;
  description: string;
}

interface CarouselProps {
  items: CarouselItem[];
  autoplayDelay?: number;
  showPagination?: boolean;
  showNavigation?: boolean;
}

export const CardCarousel: React.FC<CarouselProps> = ({
  items,
  autoplayDelay = 4200,
  showPagination = true,
  showNavigation = true,
}) => {
  return (
    <section className="py-10">
      <ModernCarousel
        ariaLabel="Feature highlights"
        autoplayDelay={autoplayDelay}
        showDots={showPagination}
        showArrows={showNavigation}
        className="mx-auto max-w-5xl px-4 sm:px-6"
      >
        {items.map((item) => (
          <article
            key={item.title}
            className="card-3d card-3d-lift group flex h-full min-h-[200px] flex-col justify-between overflow-hidden p-6"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(320px_140px_at_18%_0%,rgba(59,130,246,0.22),transparent_70%)] opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-400">
                <Sparkles className="h-3 w-3" />
                {item.highlight}
              </span>
              <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[var(--text-strong)]">
                {item.title}
              </h3>
            </div>

            <p className="relative mt-3 text-sm leading-relaxed text-[var(--text-soft)]">
              {item.description}
            </p>
          </article>
        ))}
      </ModernCarousel>
    </section>
  );
};
