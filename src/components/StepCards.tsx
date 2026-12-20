"use client";

import { useEffect, useState } from "react";

type Step = { title: string; description: string };

const STEP_MS = 3200;

/**
 * Auto-playing step cards: a progress bar runs across the top and each card
 * lights up in turn — finished cards show a tick, the current card is raised
 * and outlined, upcoming cards stay outlined. Hovering or focusing a card
 * holds it; with reduced motion the sequence doesn't autoplay.
 */
export default function StepCards({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const count = steps.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const playing = !held && !reducedMotion && count > 1;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % count), STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, active, count]);

  const progress = ((active + 1) / count) * 100;

  return (
    <div className="mt-6">
      <p className="text-sm text-grey-400">The points play through automatically. Hover or focus any point to hold it.</p>

      {/* Progress track */}
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-grey-200" aria-hidden>
        <div
          className="h-full rounded-full bg-brand-swoosh transition-[width] duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => {
          const state = i < active ? "done" : i === active ? "active" : "upcoming";
          const number = String(i + 1).padStart(2, "0");
          return (
            <li
              key={step.title}
              tabIndex={0}
              aria-current={state === "active" ? "step" : undefined}
              onMouseEnter={() => {
                setActive(i);
                setHeld(true);
              }}
              onMouseLeave={() => setHeld(false)}
              onFocus={() => {
                setActive(i);
                setHeld(true);
              }}
              onBlur={() => setHeld(false)}
              className={`relative flex flex-col gap-5 border bg-white p-6 outline-none transition-[transform,box-shadow,border-color] duration-500 ease-out md:p-7 ${
                state === "active"
                  ? "-translate-y-2 border-accent-blue shadow-[0_24px_50px_-24px_rgba(14,34,56,0.35)]"
                  : "border-grey-200"
              }`}
            >
              {/* Badge + connector line */}
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center font-display text-lg font-extrabold transition-colors duration-500 ${
                    state === "done"
                      ? "bg-accent-green text-white"
                      : state === "active"
                        ? "bg-accent-blue text-white"
                        : "border border-grey-200 text-grey-400"
                  }`}
                >
                  {state === "done" ? (
                    <svg viewBox="0 0 16 16" fill="none" className="h-5 w-5" aria-label="Done">
                      <path d="M3 8.5l3.2 3L13 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    number
                  )}
                </span>
                <span className="relative h-0.5 flex-1 overflow-hidden bg-grey-200" aria-hidden>
                  <span
                    key={state === "active" ? `run-${active}-${playing}` : state}
                    className={`absolute inset-y-0 left-0 ${
                      state === "done"
                        ? "w-full bg-accent-green"
                        : state === "active"
                          ? `bg-accent-blue ${playing ? "w-full origin-left animate-[progress_3.2s_linear]" : "w-full"}`
                          : "w-0"
                    }`}
                  />
                </span>
              </div>

              <h3
                className={`font-display text-xl font-extrabold uppercase leading-tight tracking-wide transition-colors duration-500 ${
                  state === "upcoming" ? "text-ink/60" : "text-ink"
                }`}
              >
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-grey-600 md:text-[15px]">{step.description}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
