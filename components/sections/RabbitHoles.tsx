"use client";

/*
 * Mehadi Hasan — Portfolio -  My personal portfolio
 * Copyright (C) 2026 Md. Mehadi Hasan
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Licensed under the GNU AGPL-3.0-only, with additional terms under
 * Section 7 of the AGPL-3.0. See LICENSE and NOTICE for details.
 *
 * Original Author: Md. Mehadi Hasan
 */

// components/RabbitHoles.tsx
//
// Install first:  npm i embla-carousel-react

import { memo, useCallback, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "../../data/project.data.viz";
import SectionHeader from "@/ui/SectionHeader";

// Override per environment with NEXT_PUBLIC_SPACE_VIZ_URL (falls back to prod).
const SITE =
  process.env.NEXT_PUBLIC_SPACE_VIZ_URL ?? "https://space-viz.netlify.app";

type Project = (typeof PROJECTS)[number];
const N = PROJECTS.length;
const CAROUSEL = N >= 4; // fewer slides → plain grid

// Embla options. Kept outside the component so the object never changes
// identity (a new object every render would make Embla re-initialise).
// duration: 28 -> 22 so the snap after a swipe feels snappier on phones.
const OPTIONS = { loop: true, align: "start", duration: 22 } as const;

/* ---------- reduced-motion helper (SSR-safe) ---------- */

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getReducedMotionServer = () => false;

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
  );
}

// Mobile: 44px touch targets. md and up: 36px.
const iconBtn =
  "grid h-11 w-11 place-items-center rounded-full text-ink outline-none transition-colors hover:bg-line focus-visible:ring-2 focus-visible:ring-ink/40 md:h-9 md:w-9";

/* ---------- Card ---------- */

// memo: the section re-renders on every slide change (dots), but the cards
// never change, so they are skipped instead of re-rendered mid-swipe.
const ProjectCard = memo(function ProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    // Hover only darkens the border: nothing moves, nothing lifts.
    <Link
      href={`${SITE}/viz/${project.id}`}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      className="group card relative flex h-full flex-col p-6 outline-none !border-ink/15 transition-colors duration-200 hover:!border-ink/30 focus-visible:ring-2 focus-visible:ring-ink/40"
    >
      <div className="flex items-center justify-between gap-3">
        <span
          aria-hidden
          className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-soft font-display text-[22px] leading-none text-muted transition-colors group-hover:text-ink md:h-11 md:w-11 md:text-[20px]"
        >
          {project.icon}
        </span>

        <span className="chip min-w-0 gap-2 !text-ink">
          <span
            aria-hidden
            className="h-1.5 w-1.5 flex-shrink-0 rounded-full"
            style={{ backgroundColor: project.color }}
          />
          <span className="truncate">{project.badge}</span>
          <span className="flex-shrink-0 font-normal text-faint">
            {project.year}
          </span>
        </span>
      </div>

      <div className="mt-6">
        <h3 className="font-display text-[24px] font-semibold leading-tight tracking-tight text-ink md:text-[22px]">
          {project.title}
        </h3>
        <p className="mt-1.5 text-[14px] leading-snug text-faint md:text-[13px]">
          {project.subtitle}
        </p>
      </div>

      <p className="mt-4 line-clamp-4 max-w-prose text-[15px] leading-[1.7] text-muted md:line-clamp-3 md:text-[14px]">
        {project.description}
      </p>

      <dl className="mt-auto pt-6">
        {project.details.slice(0, 4).map((d) => (
          <div
            key={d.label}
            className="flex items-baseline justify-between gap-4 border-t border-ink/10 py-3 text-[14px] md:py-2.5 md:text-[13px]"
          >
            <dt className="flex-shrink-0 text-faint">{d.label}</dt>
            <dd
              title={d.value}
              className="min-w-0 truncate text-right font-medium text-ink"
            >
              {d.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex items-center justify-between border-t border-ink/10 pt-4 text-[14px] font-semibold text-ink md:text-[13px]">
        <span>Launch simulation</span>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors duration-200 group-hover:border-ink md:h-8 md:w-8">
          <ArrowUpRight size={14} strokeWidth={2.25} />
        </span>
      </div>
    </Link>
  );
});

/* ---------- Section ---------- */

export default function RabbitHoles() {
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS);
  const reducedMotion = useReducedMotion();

  // Read Embla's state through useSyncExternalStore: no setState in effects,
  // and it re-reads automatically when Embla selects or re-initialises.
  const subscribe = useCallback(
    (cb: () => void) => {
      if (!emblaApi) return () => {};
      emblaApi.on("select", cb);
      emblaApi.on("reInit", cb);
      return () => {
        emblaApi.off("select", cb);
        emblaApi.off("reInit", cb);
      };
    },
    [emblaApi],
  );

  const selected = useSyncExternalStore(
    subscribe,
    () => emblaApi?.selectedScrollSnap() ?? 0,
    () => 0,
  );
  const snapCount = useSyncExternalStore(
    subscribe,
    () => emblaApi?.scrollSnapList().length ?? N,
    () => N,
  );

  // Off-screen slides get `inert` (out of tab order + a11y tree). This is done
  // directly on the DOM nodes, and only once the carousel has settled, so a
  // swipe never triggers React renders or style recalculation mid-gesture.
  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => {
      const visible = new Set(emblaApi.slidesInView());
      emblaApi.slideNodes().forEach((node, i) => {
        node.toggleAttribute("inert", !visible.has(i));
      });
    };
    sync();
    emblaApi.on("settle", sync).on("reInit", sync);
    return () => {
      emblaApi.off("settle", sync).off("reInit", sync);
    };
  }, [emblaApi]);

  // `true` = jump without animation (for people who prefer reduced motion)
  const prev = () => emblaApi?.scrollPrev(reducedMotion);
  const next = () => emblaApi?.scrollNext(reducedMotion);
  const goTo = (i: number) => emblaApi?.scrollTo(i, reducedMotion);

  return (
    <section className="section section-soft">
      <div className="container-x">
        <SectionHeader
          eyebrow="Rabbit holes"
          title={
            <>
              Down the <span className="text-muted">rabbit hole</span>
            </>
          }
          description="Interactive physics simulations and space visualizations built with WebGL & Three.js."
          action={
            <Link
              href={SITE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost hidden md:inline-flex flex-shrink-0 !px-5 !py-2.5"
            >
              Open Space Viz
              <ArrowUpRight size={14} strokeWidth={2.25} />
            </Link>
          }
          className="mb-10"
        />

        {!CAROUSEL ? (
          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Space visualizations"
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                prev();
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                next();
              }
            }}
          >
            {/* Announces slide changes to screen readers. */}
            <div aria-live="polite" aria-atomic="true" className="sr-only">
              Slide {selected + 1} of {snapCount}
            </div>

            {/* Viewport clips the track. Vertical padding keeps focus rings
                from being cut off. Gaps are slide padding + a negative
                container margin, which is what Embla measures reliably. */}
            <div
              ref={emblaRef}
              className="-mx-1 -my-3 overflow-hidden px-1 py-3 md:cursor-grab"
            >
              <div className="-ml-5 flex will-change-transform [touch-action:pan-y_pinch-zoom] sm:-ml-6">
                {PROJECTS.map((project, i) => (
                  <div
                    key={project.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${N}`}
                    className="min-w-0 shrink-0 grow-0 basis-full pl-5 sm:basis-[92%] sm:pl-6 md:basis-1/2"
                  >
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="mt-7 flex items-center justify-between gap-4">
              <div className="inline-flex items-center rounded-full border border-ink/15 p-1">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous"
                  className={iconBtn}
                >
                  <ChevronLeft size={16} strokeWidth={2.25} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next"
                  className={iconBtn}
                >
                  <ChevronRight size={16} strokeWidth={2.25} />
                </button>
              </div>

              <div className="flex items-center">
                {Array.from({ length: snapCount }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Go to slide ${i + 1} of ${snapCount}`}
                    aria-current={i === selected ? "true" : undefined}
                    className="flex h-9 items-center px-[3px] outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-colors duration-300 ${
                        i === selected ? "w-6 bg-ink" : "w-1.5 bg-ink/20"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col items-center gap-5">
          <Link
            href={SITE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost md:hidden !px-5 !py-2.5"
          >
            Open Space Viz
            <ArrowUpRight size={14} strokeWidth={2.25} />
          </Link>
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center text-sm text-faint">
            <span className="chip gap-2 !bg-surface !text-ink">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ok" />
              In Progress
            </span>
            More simulations coming soon — currently building one.
          </p>
        </div>
      </div>
    </section>
  );
}
