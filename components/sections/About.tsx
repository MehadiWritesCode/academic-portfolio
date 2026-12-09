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
  Code2,
  Palette,
  Coffee,
  Gamepad2,
  Music,
  BookOpen,
} from "lucide-react";
import { pixel, press } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";

const hobbies = [
  { icon: Code2, label: "Open Source" },
  { icon: Palette, label: "UI Design" },
  { icon: Coffee, label: "Coffee" },
  { icon: Gamepad2, label: "Gaming" },
  { icon: Music, label: "Music" },
  { icon: BookOpen, label: "Reading" },
];

const HP = [1, 1, 1, 1, 0];

export default function About() {
  return (
    <section className="lg:ml-[240px] pt-20 pb-16 relative overflow-hidden bg-white dark:bg-black">
      {/* Chapter break */}
      <div className="absolute top-0 inset-x-0 h-2 pix-dither pointer-events-none" />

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
        className={`${pixel.className} absolute right-8 bottom-6 font-bold text-[200px] leading-none text-black/[0.025] dark:text-white/[0.04] select-none pointer-events-none hidden lg:block`}
      >
        02
      </span>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10 lg:mb-16">
          <span
            className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[10px] leading-none`}
          >
            STAGE 02
          </span>
          <span
            className={`${press.className} text-[10px] leading-none text-black/45 dark:text-white/45`}
          >
            ABOUT
          </span>
          <div className="flex-1 pix-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* ── Left ── */}
          <div>
            <h2
              className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-black dark:text-white leading-[1.15] mb-8`}
            >
              A developer who{" "}
              <span className="text-violet-600 dark:text-violet-300 [text-shadow:3px_3px_0_#fcd34d] dark:[text-shadow:3px_3px_0_#b45309]">
                loves
              </span>{" "}
              solving real problems.
            </h2>

            <div className="space-y-4 text-black/55 dark:text-white/55 text-[1.05rem] leading-relaxed">
              <p>
                I&apos;m a full-stack developer based in Dhaka, Bangladesh —
                passionate about building products that feel as good as they
                look.
              </p>
              <p>
                With a background in both design and development, I approach
                every project holistically — thinking about UX, performance, and
                scalability all at once.
              </p>
              <p>
                When I&apos;m not shipping code, I&apos;m exploring design
                trends, contributing to open-source, or brewing the perfect cup
                of coffee.
              </p>
            </div>

            {/* Player card */}
            <div className="relative mt-11 pix-frame pix-bv pix-dr bg-white dark:bg-black p-5 pt-7">
              <span
                className={`${press.className} absolute -top-[7px] left-4 px-2 bg-white dark:bg-black text-[9px] leading-none text-violet-600 dark:text-violet-300`}
              >
                PLAYER 1
              </span>
              <div className="absolute -top-[8px] right-4 flex items-center gap-2 px-2 bg-white dark:bg-black">
                <span
                  className={`${press.className} text-[9px] leading-none text-black/50 dark:text-white/50`}
                >
                  HP
                </span>
                <div className="flex gap-1">
                  {HP.map((on, i) => (
                    <PixelSprite
                      key={i}
                      name="heart"
                      size={2}
                      className={
                        on
                          ? "text-violet-600 dark:text-violet-300"
                          : "text-black/15 dark:text-white/20"
                      }
                    />
                  ))}
                </div>
              </div>

              <dl className="space-y-3">
                <div className="flex items-start gap-4">
                  <dt
                    className={`${press.className} w-16 flex-shrink-0 pt-1 text-[9px] leading-none text-black/40 dark:text-white/40`}
                  >
                    STATUS
                  </dt>
                  <dd className="flex items-start gap-2.5">
                    <span className="w-2 h-2 mt-[7px] bg-emerald-500 animate-pulse flex-shrink-0" />
                    <span className="text-sm font-semibold text-black dark:text-white">
                      Studying Computer Science
                    </span>
                  </dd>
                </div>
                <div className="flex items-start gap-4">
                  <dt
                    className={`${press.className} w-16 flex-shrink-0 pt-1 text-[9px] leading-none text-black/40 dark:text-white/40`}
                  >
                    QUEST
                  </dt>
                  <dd className="flex items-start gap-2.5">
                    <PixelSprite
                      name="star"
                      size={2}
                      className="mt-[3px] flex-shrink-0 text-amber-500"
                    />
                    <span className="text-sm text-black/60 dark:text-white/60">
                      Open to freelance & internship opportunities
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* ── Right ── */}
          <div>
            <p
              className={`${press.className} text-[10px] leading-none text-violet-600 dark:text-violet-300 mb-6`}
            >
              INVENTORY
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {hobbies.map(({ icon: Icon, label }, i) => (
                <div
                  key={label}
                  className="group relative pix-frame pix-soft pix-bv pix-hot pix-lift bg-white dark:bg-black flex flex-col items-center gap-2.5 pt-7 pb-4 px-2 cursor-default"
                >
                  <span
                    className={`${press.className} absolute top-2 left-2 text-[8px] leading-none text-black/30 dark:text-white/30`}
                  >
                    {i + 1}
                  </span>
                  <Icon
                    size={18}
                    strokeWidth={2}
                    className="text-black/60 dark:text-white/60 group-hover:text-violet-600 dark:group-hover:text-violet-300"
                  />
                  <span
                    className={`${pixel.className} text-[12px] font-semibold uppercase tracking-wide text-black/70 dark:text-white/70 group-hover:text-black dark:group-hover:text-white text-center`}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Dialogue box */}
            <div className="relative mt-12 pix-frame pix-bv bg-white dark:bg-black p-5 pt-6 pb-7">
              <span
                className={`${press.className} absolute -top-[9px] left-4 px-2 py-1 bg-amber-300 text-black text-[9px] leading-none`}
              >
                DIETER RAMS
              </span>
              <p className="text-black/70 dark:text-white/70 italic text-base leading-relaxed">
                Good design is as little design as possible.
              </p>
              <PixelSprite
                name="arrowDown"
                size={3}
                className="absolute bottom-2.5 right-4 text-violet-600 dark:text-violet-300 pix-blink"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
