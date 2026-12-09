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

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type {
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { PROJECTS } from "../../data/project.data.viz";
import SectionHeader from "@/ui/SectionHeader";

const SITE = "https://space-viz.netlify.app";
const AUTO_MS = 8000; // time each slide stays; the active dot fills over this duration
const SLIDE_MS = 650; // slide transition
const EASE = "cubic-bezier(0.22, 0.9, 0.24, 1)";

type Project = (typeof PROJECTS)[number];
const N = PROJECTS.length;
const LOOP = N >= 4; // infinite loop needs a few slides; fewer → plain grid

/* ---------- media-query helpers (SSR-safe, no setState in effects) ---------- */

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// Mobile: 44px touch targets. md and up: original 36px.
const iconBtn =
  "grid h-11 w-11 place-items-center rounded-full text-ink outline-none transition-colors hover:bg-line focus-visible:ring-2 focus-visible:ring-ink/40 md:h-9 md:w-9";

/* ---------- Card ---------- */

function ProjectCard({
  project,
  interactive,
}: {
  project: Project;
  interactive: boolean;
}) {
  return (
    <Link
      href={`${SITE}/viz/${project.id}`}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={interactive ? 0 : -1}
      aria-hidden={interactive ? undefined : true}
      className="group card card-hover relative flex h-full flex-col overflow-hidden p-6 outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
    >
      {/* Neutral icon tile (same as Education / Achievements) + chip.
          The project colour is the only accent: the badge dot. */}
      <div className="relative flex items-center justify-between gap-3">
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

      {/* Title */}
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

      {/* Details — ruled rows, like the Books list */}
      <dl className="mt-auto pt-6">
        {project.details.slice(0, 4).map((d) => (
          <div
            key={d.label}
            className="flex items-baseline justify-between gap-4 border-t border-line py-3 text-[14px] md:py-2.5 md:text-[13px]"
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

      {/* Footer action */}
      <div className="flex items-center justify-between border-t border-line pt-4 text-[14px] font-semibold text-ink md:text-[13px]">
        <span>Launch simulation</span>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors duration-200 group-hover:border-ink md:h-8 md:w-8">
          <ArrowUpRight
            size={14}
            strokeWidth={2.25}
            className="transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
          />
        </span>
      </div>
    </Link>
  );
}

/* ---------- Section ---------- */

export default function RabbitHoles() {
  const regionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Carousel position. Slides are rendered 3× ([clones][real][clones]);
  // `p` is the index of the left-most slide, resting in the middle copy.
  const [p, setP] = useState(LOOP ? N : 0);
  const [offset, setOffset] = useState(0); // live drag offset in px
  const [animating, setAnimating] = useState(false);
  const [step, setStep] = useState(0); // slide width + gap in px
  const [cycle, setCycle] = useState(0); // restarts the autoplay progress

  const [dragging, setDragging] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [inView, setInView] = useState(true);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);

  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const twoUp = useMedia("(min-width: 768px)");
  const perView = twoUp ? 2 : 1;

  const manualPaused = userPaused ?? reducedMotion;
  const paused = manualPaused || hovering || dragging || !inView;

  const index = ((p % N) + N) % N; // which project is first in view

  /* ----- movement ----- */

  const goBy = useCallback((delta: number) => {
    if (!delta) return;
    setAnimating(true);
    setP((v) => v + delta);
    setCycle((c) => c + 1);
  }, []);

  // Any manual navigation stops autoplay so nothing moves while someone is reading
  const manualBy = useCallback(
    (delta: number) => {
      setUserPaused(true);
      goBy(delta);
    },
    [goBy],
  );

  const goTo = (i: number) => {
    let delta = i - index;
    if (delta > N / 2) delta -= N;
    if (delta < -N / 2) delta += N;
    manualBy(delta);
  };

  // After a slide finishes, silently hop back to the middle copy (looks identical)
  const settle = useCallback(() => {
    setAnimating(false);
    setP((v) => (v < N ? v + N : v >= 2 * N ? v - N : v));
  }, []);

  useEffect(() => {
    if (!animating) return;
    const id = window.setTimeout(settle, SLIDE_MS + 150); // fallback if transitionend never fires
    return () => window.clearTimeout(id);
  }, [animating, p, settle]);

  /* ----- measure slide width ----- */

  useEffect(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return;
    const ro = new ResizeObserver(() => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      setStep(first.getBoundingClientRect().width + gap);
    });
    ro.observe(first); // fires once immediately
    return () => ro.disconnect();
  }, []);

  /* ----- pause autoplay while off-screen ----- */

  useEffect(() => {
    const el = regionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* ----- trackpad horizontal swipe ----- */

  const goByRef = useRef(manualBy);
  useEffect(() => {
    goByRef.current = manualBy;
  });

  useEffect(() => {
    const el = viewportRef.current;
    if (!el || !LOOP) return;
    let lastEvt = 0;
    let lastFire = 0;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 6)
        return;
      e.preventDefault(); // also blocks the browser's back/forward swipe
      const now = performance.now();
      const gestureStart = now - lastEvt > 120; // inertia events keep coming; ignore them
      lastEvt = now;
      if (!gestureStart || now - lastFire < 350) return;
      lastFire = now;
      goByRef.current(e.deltaX > 0 ? 1 : -1);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  /* ----- drag / swipe (mouse, touch, pen) ----- */

  const drag = useRef({
    active: false,
    moved: false,
    startX: 0,
    lastX: 0,
    lastT: 0,
    v: 0,
  });

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!step || animating || (e.pointerType === "mouse" && e.button !== 0))
      return;
    drag.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      lastX: e.clientX,
      lastT: performance.now(),
      v: 0,
    };
  };

  const finishDrag = () => {
    const d = drag.current;
    if (!d.active) return;
    d.active = false;
    if (!d.moved) return;

    const dx = d.lastX - d.startX;
    const v = performance.now() - d.lastT > 100 ? 0 : d.v; // px/ms, 0 if the pointer rested
    const units = (dx + v * 220) / step; // projected distance in cards
    let delta = -Math.sign(units) * Math.floor(Math.abs(units) + 0.65);
    delta = Math.max(-2, Math.min(2, delta));

    setDragging(false);
    setOffset(0);
    setAnimating(true);
    setUserPaused(true);
    if (delta) {
      setP((x) => x + delta);
      setCycle((c) => c + 1);
    }
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    if (e.pointerType === "mouse" && e.buttons === 0) {
      finishDrag(); // button was released outside the window
      return;
    }
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    if (!d.moved) return;
    const now = performance.now();
    if (now > d.lastT) d.v = (e.clientX - d.lastX) / (now - d.lastT);
    d.lastX = e.clientX;
    d.lastT = now;
    setOffset(dx);
  };

  // Don't follow the card link if the user was dragging
  const onClickCapture = (e: ReactMouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  /* ----- render ----- */

  const slides = LOOP ? [...PROJECTS, ...PROJECTS, ...PROJECTS] : PROJECTS;
  const tx = -p * step + offset;

  return (
    <section className="section section-soft">
      {/* Autoplay progress: the active dot fills; the slide advances when it completes */}
      <style>{`@keyframes rh-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>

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

        {!LOOP ? (
          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} interactive />
            ))}
          </div>
        ) : (
          <div
            ref={regionRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Space visualizations"
            onPointerEnter={(e) =>
              e.pointerType === "mouse" && setHovering(true)
            }
            onPointerLeave={(e) =>
              e.pointerType === "mouse" && setHovering(false)
            }
            onFocus={(e) => {
              // Only keyboard focus pauses; a mouse click on a button must not freeze autoplay
              if (e.target.matches(":focus-visible")) setHovering(true);
            }}
            onBlur={() => setHovering(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") manualBy(-1);
              if (e.key === "ArrowRight") manualBy(1);
            }}
          >
            {/* Viewport — clips the track; vertical padding keeps hover lift unclipped */}
            <div
              ref={viewportRef}
              className="-my-3 overflow-hidden px-1 py-3 -mx-1"
            >
              <div
                ref={trackRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={finishDrag}
                onPointerCancel={finishDrag}
                onPointerLeave={() => {
                  if (!drag.current.moved) drag.current.active = false;
                }}
                onClickCapture={onClickCapture}
                onDragStart={(e) => e.preventDefault()}
                onTransitionEnd={(e) => {
                  if (
                    e.target === e.currentTarget &&
                    e.propertyName === "transform"
                  ) {
                    settle();
                  }
                }}
                aria-live={paused ? "polite" : "off"}
                className={`flex touch-pan-y select-none gap-5 sm:gap-6 ${
                  dragging ? "cursor-grabbing" : "md:cursor-grab"
                }`}
                style={{
                  transform: `translate3d(${tx}px,0,0)`,
                  transition:
                    animating && !reducedMotion
                      ? `transform ${SLIDE_MS}ms ${EASE}`
                      : "none",
                  willChange: "transform",
                }}
              >
                {slides.map((project, pos) => (
                  <div
                    key={`${pos}-${project.id}`}
                    className="min-w-0 shrink-0 basis-full sm:basis-[92%] md:basis-[calc(50%-12px)]"
                  >
                    <ProjectCard
                      project={project}
                      interactive={pos >= p && pos < p + perView}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="mt-7 flex items-center justify-between gap-4">
              <div className="inline-flex items-center rounded-full border border-line p-1">
                <button
                  type="button"
                  onClick={() => manualBy(-1)}
                  aria-label="Previous slide"
                  className={iconBtn}
                >
                  <ChevronLeft size={16} strokeWidth={2.25} />
                </button>
                <button
                  type="button"
                  onClick={() => setUserPaused(!manualPaused)}
                  aria-label={
                    manualPaused ? "Play auto-slide" : "Pause auto-slide"
                  }
                  aria-pressed={manualPaused}
                  className={iconBtn}
                >
                  {manualPaused ? (
                    <Play size={15} strokeWidth={2.25} />
                  ) : (
                    <Pause size={15} strokeWidth={2.25} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => manualBy(1)}
                  aria-label="Next slide"
                  className={iconBtn}
                >
                  <ChevronRight size={16} strokeWidth={2.25} />
                </button>
              </div>

              <div className="flex items-center">
                {PROJECTS.map((project, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      aria-current={active}
                      className="flex h-9 items-center px-[3px] outline-none"
                    >
                      <span
                        className={`block h-1.5 overflow-hidden rounded-full bg-line transition-[width] duration-300 ${
                          active ? "w-10" : "w-1.5"
                        }`}
                      >
                        {active && (
                          <span
                            key={cycle}
                            onAnimationEnd={() => goBy(1)}
                            className="block h-full w-full origin-left rounded-full bg-ink"
                            style={{
                              animation: `rh-fill ${AUTO_MS}ms linear forwards`,
                              animationPlayState: paused ? "paused" : "running",
                            }}
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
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
