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

import {
  useEffect,
  useRef,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { pixel, press } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";

const roles = [
  "Full Stack Developer",
  "CSE Student",
  "UI Enthusiast",
  "Open Source Builder",
];

const stats = [
  { n: "2+", label: "Years exp." },
  { n: "21+", label: "Projects" },
  { n: "8", label: "Simulations" },
];

const stack = ["Next.js", "TypeScript", "Supabase"];

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Collectible-card tilt + foil shine. Writes CSS vars directly (no re-render),
  // mouse only, and skipped when the user prefers reduced motion.
  const onCardMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.style.setProperty("--rx", `${((0.5 - py) * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 10).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };
  const onCardLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    ["--rx", "--ry", "--mx", "--my"].forEach((v) => el.style.removeProperty(v));
  };

  useEffect(() => {
    let i = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const cur = roles[i % roles.length];
      if (roleRef.current) {
        roleRef.current.textContent = cur.substring(0, charIdx);
      }

      let delay = deleting ? 45 : 90;
      if (!deleting) {
        charIdx++;
        if (charIdx > cur.length) {
          deleting = true;
          charIdx = cur.length;
          delay = 1800;
        }
      } else {
        charIdx--;
        if (charIdx < 0) {
          deleting = false;
          charIdx = 0;
          i++;
          delay = 300;
        }
      }
      timer = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="lg:ml-[240px] min-h-[100dvh] flex flex-col justify-center relative overflow-hidden pt-16 lg:pt-0 bg-white dark:bg-black"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Large ghosted number */}
      <span
        className={`${pixel.className} absolute right-8 bottom-10 font-bold text-[200px] leading-none text-black/[0.025] dark:text-white/[0.04] select-none pointer-events-none hidden lg:block`}
      >
        01
      </span>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-16 w-full py-16">
        <div className="grid lg:grid-cols-[1fr_360px] gap-16 items-center">
          {/* ── Text ── */}
          <div>
            {/* Status badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2.5 mx-[2px] mb-10 pix-frame pix-soft bg-white dark:bg-black opacity-0 animate-fadeUp delay-1">
              <span className="w-2 h-2 bg-emerald-500 animate-pulse flex-shrink-0" />
              <span
                className={`${press.className} text-[9px] leading-none text-black/70 dark:text-white/70`}
              >
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            {/* Main headline */}
            <h1 className={`${pixel.className} font-bold leading-[1.12] mb-8`}>
              <span className="block text-[clamp(1.6rem,3.6vw,2.8rem)] text-black/25 dark:text-white/25 opacity-0 animate-fadeUp delay-1">
                Hello, I&apos;m
              </span>
              <span className="block text-[clamp(2.1rem,4.8vw,3.9rem)] text-black dark:text-white opacity-0 animate-fadeUp delay-2 [text-shadow:4px_4px_0_#fcd34d] dark:[text-shadow:4px_4px_0_#b45309]">
                Mehadi Hasan
              </span>
              <span className="block text-[clamp(1.1rem,2.2vw,1.7rem)] text-black/35 dark:text-white/35 opacity-0 animate-fadeUp delay-3 mt-3">
                <span
                  ref={roleRef}
                  className="text-violet-700 dark:text-violet-300"
                />
                {/* blocky pixel cursor */}
                <span className="inline-block w-[0.55em] h-[0.9em] bg-violet-600 dark:bg-violet-400 ml-1.5 align-middle pix-blink" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-black/50 dark:text-white/50 text-lg leading-relaxed max-w-lg mb-11 opacity-0 animate-fadeUp delay-4">
              CSE student from Dhaka, Bangladesh — building clean, fast, and
              user-focused web apps with a deep love for great design.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 sm:gap-6 mb-12 sm:mb-14 opacity-0 animate-fadeUp delay-5">
              <Link
                href="#projects"
                className={`${pixel.className} inline-flex items-center gap-2 mx-[2px] px-6 py-3 text-base font-semibold uppercase tracking-wide pix-frame pix-fill pix-dr-amber pix-lift pix-press bg-violet-600 text-white`}
              >
                View Projects
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </Link>
              <Link
                href="/resume.pdf"
                download="Mehadi-Hasan-CV.pdf"
                className={`${pixel.className} inline-flex items-center gap-2 mx-[2px] px-6 py-3 text-base font-semibold uppercase tracking-wide pix-frame pix-soft pix-bv pix-hot pix-amber pix-press bg-white dark:bg-black text-black dark:text-white`}
              >
                <Download size={16} strokeWidth={2.5} />
                Download CV
              </Link>
            </div>

            {/* Stats HUD */}
            <div className="relative flex w-[calc(100%-4px)] sm:w-auto sm:inline-flex mx-[2px] mt-2 pix-frame pix-soft pix-bv bg-white dark:bg-black opacity-0 animate-fadeUp delay-6">
              <span
                className={`${press.className} absolute -top-[7px] left-3 px-2 bg-white dark:bg-black text-[8px] leading-none text-violet-600 dark:text-violet-300`}
              >
                STATS
              </span>
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex-1 min-w-0 sm:flex-none px-2.5 sm:px-6 py-4 ${
                    i > 0 ? "border-l border-black/10 dark:border-white/10" : ""
                  }`}
                >
                  <p
                    className={`${pixel.className} font-bold text-[1.4rem] sm:text-[1.7rem] leading-none text-black dark:text-white`}
                  >
                    {s.n}
                  </p>
                  <p
                    className={`${press.className} mt-2.5 text-[7px] sm:text-[8px] leading-[1.5] uppercase break-words text-black/45 dark:text-white/45`}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Collectible player card ── */}
          <div
            className="relative hidden lg:flex justify-center opacity-0 animate-fadeUp delay-3"
            style={{ perspective: "900px" }}
            onPointerMove={onCardMove}
            onPointerLeave={onCardLeave}
          >
            <style>{`
              @keyframes hero-sheen {
                0%   { transform: translateX(0) skewX(-18deg); opacity: 0; }
                8%   { opacity: 1; }
                62%  { opacity: 1; }
                75%  { transform: translateX(300%) skewX(-18deg); opacity: 0; }
                100% { transform: translateX(300%) skewX(-18deg); opacity: 0; }
              }
              .hero-sheen {
                background: linear-gradient(
                  90deg,
                  transparent 0%,
                  rgba(139, 92, 246, 0.10) 30%,
                  rgba(255, 255, 255, 0.45) 48%,
                  rgba(252, 211, 77, 0.28) 56%,
                  rgba(139, 92, 246, 0.10) 70%,
                  transparent 100%
                );
                animation: hero-sheen 4.5s ease-in-out 0.8s infinite;
                will-change: transform, opacity;
              }
              @media (prefers-reduced-motion: reduce) {
                .hero-sheen { animation: none; opacity: 0; }
              }
            `}</style>
            <div className="relative w-[300px]">
              {/* Ghost cards behind = a "deck" */}
              <div
                aria-hidden
                className="absolute inset-0 -translate-x-2 translate-y-2 -rotate-[3deg] border border-dashed border-amber-500/50 bg-amber-300/10 pointer-events-none"
              />
              <div
                aria-hidden
                className="absolute inset-0 translate-x-3.5 translate-y-3 rotate-[4deg] border border-dashed border-violet-500/40 bg-violet-500/[0.06] pointer-events-none"
              />

              {/* The card */}
              <div
                ref={cardRef}
                className="group relative pix-frame pix-bv pix-dr bg-white dark:bg-black p-3"
                style={{
                  transform:
                    "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
                  transition: "transform 140ms ease-out",
                  willChange: "transform",
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`${press.className} px-2 py-1.5 bg-amber-300 text-black text-[8px] leading-none`}
                  >
                    PLAYER 1
                  </span>
                  <span
                    className={`${press.className} inline-flex items-center gap-1.5 text-[8px] leading-none text-black/60 dark:text-white/60`}
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
                    ONLINE
                  </span>
                </div>

                {/* Photo window */}
                <div className="relative h-[280px] overflow-hidden border border-black/20 dark:border-white/20">
                  <Image
                    src="/my_image.jpg"
                    alt="Mehadi Hasan"
                    fill
                    sizes="276px"
                    className="object-cover object-top"
                    priority
                  />

                  {/* CRT scanlines */}
                  <div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg, rgba(0,0,0,0.07) 0px, rgba(0,0,0,0.07) 1px, transparent 1px, transparent 3px)",
                    }}
                  />

                  {/* Foil shine follows the cursor */}
                  <div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.28), transparent 50%), linear-gradient(115deg, transparent 35%, rgba(139,92,246,0.16) 48%, rgba(252,211,77,0.2) 56%, transparent 68%)",
                    }}
                  />

                  {/* Viewfinder corners */}
                  <span
                    aria-hidden
                    className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-amber-300"
                  />
                  <span
                    aria-hidden
                    className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-amber-300"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-amber-300"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-amber-300"
                  />
                </div>

                {/* Name plate */}
                <div className="mt-4">
                  <p
                    className={`${pixel.className} text-[22px] font-bold leading-none text-black dark:text-white [text-shadow:3px_3px_0_#fcd34d] dark:[text-shadow:3px_3px_0_#b45309]`}
                  >
                    Mehadi Hasan
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className={`${press.className} text-[8px] leading-none text-violet-600 dark:text-violet-300`}
                    >
                      FULL-STACK DEV
                    </span>
                    <div className="flex-1 pix-divider" />
                    <span
                      className={`${press.className} text-[8px] leading-none text-black/50 dark:text-white/50`}
                    >
                      DHAKA, BD
                    </span>
                  </div>
                </div>

                {/* Stack chips (same style as the project tags) */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {stack.map((t) => (
                    <span
                      key={t}
                      className="pix-frame pix-soft [--pix-b:1px] text-[10px] uppercase tracking-wider px-2 py-1 text-black/65 dark:text-white/65"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Always-on light sweep: slow, left -> right, then rests */}
                <div
                  aria-hidden
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                >
                  <div className="hero-sheen absolute top-0 bottom-0 -left-1/2 w-1/2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-12 flex-col items-center gap-2 opacity-50">
        <span
          className={`${press.className} text-[8px] leading-none text-black dark:text-white`}
        >
          SCROLL
        </span>
        <PixelSprite
          name="arrowDown"
          size={3}
          className="text-black dark:text-white pix-bob"
        />
      </div>
    </section>
  );
}
