"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Container from "./Container";

const INTERVAL_MS = 5000;

export type HomeHeroSlide = {
  id: string;
  titleLines: string[];
  description: string;
  image: { src: string; alt: string };
  position: string;
  tone?: "light" | "dark";
};

export type FinderRange = {
  slug: string;
  name: string;
  models: { slug: string; name: string; href: string }[];
};

type HomeHeroProps = {
  eyebrow: string;
  slides: HomeHeroSlide[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  finder: FinderRange[];
  chips: { label: string; href: string }[];
};

/**
 * Split hero: copy, CTAs and a product finder on a solid navy panel, with a
 * rotating image panel that fades in from the right. Autoplays every 5s,
 * pauses on hover/focus, stops after manual navigation and never autoplays
 * for visitors who prefer reduced motion.
 */
export default function HomeHero({ eyebrow, slides, primaryCta, secondaryCta, finder, chips }: HomeHeroProps) {
  const [index, setIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userStopped, setUserStopped] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const playing = count > 1 && !hoverPaused && !userStopped && !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      if (document.visibilityState === "visible") setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [playing, count, index]);

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
      setUserStopped(true);
    },
    [count],
  );

  const slide = slides[index];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="BANFF highlights"
      className="relative isolate flex flex-col overflow-hidden bg-navy-900 pt-header lg:block"
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).closest("select, input")) return;
        if (e.key === "ArrowRight") goTo(index + 1);
        if (e.key === "ArrowLeft") goTo(index - 1);
      }}
    >
      <h1 className="sr-only">BANFF Tyres — the BANFF tyre range</h1>

      <Container className="relative z-10 -mt-16 sm:-mt-20 lg:mt-0">
        <div className="grid lg:grid-cols-12">
          <div
            className="flex flex-col pb-10 pt-10 sm:pt-14 lg:col-span-6 lg:pb-24 lg:pt-14 xl:col-span-5"
            onMouseEnter={() => setHoverPaused(true)}
            onMouseLeave={() => setHoverPaused(false)}
            onFocus={() => setHoverPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setHoverPaused(false);
            }}
          >
            {/* Eyebrow */}
            <p className="flex items-center gap-3 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-white sm:text-xs">
              <span aria-hidden className="h-0.5 w-8 rounded-full bg-accent-green" />
              {eyebrow}
            </p>

            {/* Slide copy */}
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              aria-live={userStopped ? "polite" : "off"}
              className="mt-5 min-h-[12.5rem] sm:min-h-[14rem] lg:min-h-[15rem]"
            >
              <h2 className="animate-fade-up font-display text-[2.6rem] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-white sm:text-6xl lg:text-[3.6rem] xl:text-[4.1rem]">
                {slide.titleLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                    <span className="text-accent-green">.</span>
                  </span>
                ))}
              </h2>
              <p className="animate-fade-up mt-5 max-w-md text-base leading-relaxed text-white/75 [animation-delay:100ms] md:text-[17px]">
                {slide.description}
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-2 flex flex-wrap gap-3">
              <Link
                href={primaryCta.href}
                className="group inline-flex h-12 items-center gap-2 rounded-[10px] bg-white px-6 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-navy-900 transition-colors hover:bg-grey-100"
              >
                {primaryCta.label}
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href={secondaryCta.href}
                className="inline-flex h-12 items-center rounded-[10px] border border-white/40 px-6 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                {secondaryCta.label}
              </Link>
            </div>

            {/* Finder */}
            <TyreFinder ranges={finder} />

            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Quick links to BANFF tyres">
              {chips.map((chip) => (
                <li key={chip.href}>
                  <Link
                    href={chip.href}
                    className="inline-flex h-8 items-center rounded-full border border-white/15 px-3 text-xs font-medium text-white/80 transition-colors hover:border-white/60 hover:text-white"
                  >
                    {chip.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Slide controls */}
            {count > 1 && (
              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
                <div className="flex items-center gap-1" role="tablist" aria-label="Choose slide">
                  {slides.map((s, i) => {
                    const active = i === index;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Show slide ${i + 1}`}
                        onClick={() => goTo(i)}
                        className="group flex h-10 items-center gap-2 pr-3 font-display text-xs font-bold tabular-nums"
                      >
                        <span className={active ? "text-white" : "text-white/45 group-hover:text-white/80"}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          aria-hidden
                          className={`relative block h-0.5 overflow-hidden rounded-full bg-white/20 transition-all duration-300 ${
                            active ? "w-12" : "w-5"
                          }`}
                        >
                          {active && (
                            <span
                              key={`${index}-${playing}`}
                              className={`absolute inset-0 origin-left bg-accent-green ${
                                playing ? "animate-[progress_5s_linear]" : ""
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex gap-2">
                  <HeroArrow direction="prev" onClick={() => goTo(index - 1)} />
                  <HeroArrow direction="next" onClick={() => goTo(index + 1)} />
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>

      {/* Image panel — 16:9 strip above the copy on mobile; on desktop the full
          16:9 frame floats in the right-hand panel with feathered edges, so wide
          shots (vehicles, tyre line-ups) are never cropped. */}
      <div
        className="relative order-first aspect-[16/9] max-h-[460px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:max-h-none lg:w-[56%] xl:w-[60%]"
        onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 50) goTo(index + (dx < 0 ? 1 : -1));
          touchStartX.current = null;
        }}
      >
        <div className="absolute inset-0 [mask-image:linear-gradient(to_top,transparent,black_38%)] lg:[mask-image:linear-gradient(to_right,transparent,black_26%)]">
          {slides.map((s, i) => (
            <div
              key={s.id}
              aria-hidden={i !== index}
              className={`absolute inset-0 overflow-hidden transition-opacity duration-[1000ms] ease-out lg:inset-x-0 lg:bottom-auto lg:top-1/2 lg:aspect-[16/9] lg:-translate-y-1/2 lg:[mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={s.image.src}
                alt={s.image.alt}
                fill
                preload={i === 0}
                sizes="(min-width: 1280px) 60vw, (min-width: 1024px) 56vw, 100vw"
                quality={85}
                className={`object-cover transition-transform duration-[6000ms] ease-out ${
                  s.tone === "light" ? "brightness-[.7] saturate-[.9]" : ""
                } ${i === index ? "scale-[1.03]" : "scale-100"}`}
                style={{ objectPosition: s.position }}
              />
              {/* Soft vignette blends the frame edges into the navy panel */}
              <div
                aria-hidden
                className={`absolute inset-0 ${
                  s.tone === "light"
                    ? "bg-[radial-gradient(ellipse_at_60%_55%,transparent_35%,rgba(8,22,39,0.75)_100%)]"
                    : "bg-[radial-gradient(ellipse_at_55%_50%,transparent_55%,rgba(14,34,56,0.55)_100%)]"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Accent rule along the bottom edge of the image panel */}
      <div aria-hidden className="absolute bottom-0 right-0 z-10 hidden h-[3px] bg-brand-swoosh lg:block lg:w-[56%] xl:w-[60%]" />
    </section>
  );
}

function HeroArrow({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white/10"
    >
      <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`h-3.5 w-3.5 ${direction === "prev" ? "rotate-180" : ""}`}>
        <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function TyreFinder({ ranges }: { ranges: FinderRange[] }) {
  const router = useRouter();
  const id = useId();
  const [rangeSlug, setRangeSlug] = useState(ranges[0]?.slug ?? "");
  const models = useMemo(() => ranges.find((r) => r.slug === rangeSlug)?.models ?? [], [ranges, rangeSlug]);
  const [modelSlug, setModelSlug] = useState(models[0]?.slug ?? "");
  const selected = models.find((m) => m.slug === modelSlug) ?? models[0];

  if (ranges.length === 0) return null;

  const selectClass =
    "h-12 w-full min-w-0 appearance-none bg-transparent pl-4 pr-9 text-sm font-semibold text-white outline-none [&>option]:text-ink";

  return (
    <form
      className="mt-7"
      onSubmit={(e) => {
        e.preventDefault();
        if (selected) router.push(selected.href);
      }}
    >
      <p id={`${id}-label`} className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
        Find your BANFF tyre
      </p>
      <div
        role="group"
        aria-labelledby={`${id}-label`}
        className="mt-3 flex flex-col overflow-hidden rounded-[10px] border border-white/10 bg-navy-950/70 sm:flex-row"
      >
        <label className="relative flex-1 border-b border-white/10 sm:border-b-0 sm:border-r">
          <span className="sr-only">Range</span>
          <select
            className={selectClass}
            value={rangeSlug}
            onChange={(e) => {
              const next = e.target.value;
              setRangeSlug(next);
              setModelSlug(ranges.find((r) => r.slug === next)?.models[0]?.slug ?? "");
            }}
          >
            {ranges.map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.name}
              </option>
            ))}
          </select>
          <Chevron />
        </label>
        <label className="relative flex-1">
          <span className="sr-only">Model</span>
          <select className={selectClass} value={selected?.slug ?? ""} onChange={(e) => setModelSlug(e.target.value)}>
            {models.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.name.replace(/^BANFF\s+/, "")}
              </option>
            ))}
          </select>
          <Chevron />
        </label>
        <button
          type="submit"
          className="h-12 bg-accent-blue px-6 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent-blue-dark"
        >
          View tyre
        </button>
      </div>
    </form>
  );
}

function Chevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/60"
    >
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
