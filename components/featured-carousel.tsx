"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const ROTATION_MS = 6000;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const controlClass = "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border/75 bg-card text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION).matches;
}

function scrollToSlide(viewport: HTMLDivElement, from: number, to: number) {
  const smooth = !prefersReducedMotion() && Math.abs(from - to) === 1;
  viewport.scrollTo({ left: viewport.clientWidth * to, behavior: smooth ? "smooth" : "instant" });
}

export function FeaturedCarousel({ slides }: { slides: { name: string; content: ReactNode }[] }) {
  const t = useTranslations("appPreview");
  const viewportId = useId();
  const viewportRef = useRef<HTMLDivElement>(null);
  const rotationButtonRef = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState(0);
  const [rotation, setRotation] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, () => false);
  const playing = rotation ?? !reducedMotion;
  const count = slides.length;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || count < 2 || !playing || hovered) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.intersectionRatio < 0.5) return;

      timer = window.setInterval(() => {
        if (!document.hidden) scrollToSlide(viewport, current, (current + 1) % count);
      }, ROTATION_MS);
    }, { threshold: 0.5 });

    observer.observe(viewport);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [count, current, hovered, playing]);

  function chooseSlide(index: number) {
    setRotation(false);
    const viewport = viewportRef.current;
    if (viewport) scrollToSlide(viewport, current, (index + count) % count);
  }

  if (count < 2) return slides[0]?.content ?? null;

  return (
    <section
      aria-label={t("label")}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (event.target !== rotationButtonRef.current) setRotation(false);
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.target instanceof HTMLAnchorElement) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        chooseSlide(current + (event.key === "ArrowLeft" ? -1 : 1));
      }}
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 sm:mb-8">
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label={t("choose")}>
          {slides.map(({ name }, index) => (
            <button
              key={name}
              type="button"
              className={cn(
                "min-h-10 rounded-full px-2.5 text-sm leading-none font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-4",
                current === index ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
              aria-controls={viewportId}
              aria-label={t("show", { name })}
              aria-current={current === index ? "true" : undefined}
              onClick={() => chooseSlide(index)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <button
            ref={rotationButtonRef}
            type="button"
            className={controlClass}
            aria-controls={viewportId}
            aria-label={playing ? t("pause") : t("play")}
            onClick={() => setRotation(!playing)}
          >
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
          <button type="button" className={controlClass} aria-controls={viewportId} aria-label={t("previous")} onClick={() => chooseSlide(current - 1)}>
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button type="button" className={controlClass} aria-controls={viewportId} aria-label={t("next")} onClick={() => chooseSlide(current + 1)}>
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        id={viewportId}
        className="grid w-full snap-x snap-mandatory auto-cols-[100%] grid-flow-col overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
        onPointerDown={() => setRotation(false)}
        onScroll={(event) => {
          const { clientWidth, scrollLeft } = event.currentTarget;
          if (!clientWidth) return;
          setCurrent(Math.min(count - 1, Math.max(0, Math.round(scrollLeft / clientWidth))));
        }}
      >
        {slides.map(({ name, content }, index) => (
          <div key={name} className="grid min-w-0 snap-start" inert={index !== current}>
            {content}
          </div>
        ))}
      </div>
      <span className="sr-only" aria-live={playing ? "off" : "polite"}>{slides[current]?.name}</span>
    </section>
  );
}
