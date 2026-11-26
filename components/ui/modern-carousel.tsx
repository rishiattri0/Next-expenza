"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type ModernCarouselProps = {
  children: React.ReactNode;
  ariaLabel?: string;
  autoplayDelay?: number;
  /** Per-slide width classes; the parent adds spacing. */
  slideClassName?: string;
  showDots?: boolean;
  showArrows?: boolean;
  className?: string;
};

/**
 * Embla-powered carousel: drag, wheel-free snapping, autoplay, arrows and
 * animated dots. Slides pop in 3D on hover (perspective + translateZ).
 */
export function ModernCarousel({
  children,
  ariaLabel = "Carousel",
  autoplayDelay = 4200,
  slideClassName = "flex-[0_0_85%] sm:flex-[0_0_48%] lg:flex-[0_0_33.333%]",
  showDots = true,
  showArrows = true,
  className,
}: ModernCarouselProps) {
  const autoplay = useRef(
    Autoplay({ delay: autoplayDelay, stopOnInteraction: false })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", containScroll: "trimSnaps" },
    [autoplay.current]
  );

  const [snaps, setSnaps] = useState<number[]>([]);
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setSnaps(emblaApi.scrollSnapList());
    setSelected(emblaApi.selectedScrollSnap());
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on("select", sync);
    emblaApi.on("reInit", sync);
    return () => {
      emblaApi.off("select", sync);
      emblaApi.off("reInit", sync);
    };
  }, [emblaApi, sync]);

  const slides = Array.isArray(children) ? children : [children];

  return (
    <div className={cn("relative", className)} aria-label={ariaLabel}>
      <div
        className="overflow-hidden px-1 py-2 [perspective:1200px]"
        ref={emblaRef}
      >
        <div className="-ml-4 flex touch-pan-y [transform-style:preserve-3d]">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={cn("min-w-0 pl-4", slideClassName)}
              role="group"
              aria-roledescription="slide"
            >
              <div className="h-full transition-transform duration-500 ease-out hover:[transform:translateZ(28px)]">
                {slide}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-12 bg-gradient-to-r from-[var(--background)] to-transparent sm:block" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-12 bg-gradient-to-l from-[var(--background)] to-transparent sm:block" />

      {(showArrows || showDots) && (
        <div className="mt-6 flex items-center justify-center gap-4">
          {showArrows && (
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Previous slide"
              className="btn-ghost-3d h-9 w-9 rounded-full disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}

          {showDots && (
            <div className="flex items-center gap-1.5">
              {snaps.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={selected === index}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    selected === index
                      ? "w-6 bg-gradient-to-r from-blue-500 to-sky-400 shadow-[0_0_12px_rgba(59,130,246,0.7)]"
                      : "w-1.5 bg-[var(--panel-border)] hover:bg-blue-400/60"
                  )}
                />
              ))}
            </div>
          )}

          {showArrows && (
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canNext}
              aria-label="Next slide"
              className="btn-ghost-3d h-9 w-9 rounded-full disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default ModernCarousel;
