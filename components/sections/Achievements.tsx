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

import { Award } from "lucide-react";
import { pixel, press, clear } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";
import { achievements } from "@/data/profile.data";

export default function Achievements() {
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
        className={`${pixel.className} absolute right-8 top-10 font-bold text-[200px] leading-none text-black/[0.025] dark:text-white/[0.04] select-none pointer-events-none hidden lg:block`}
      >
        06
      </span>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10 lg:mb-16">
          <span
            className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[10px] leading-none`}
          >
            STAGE 06
          </span>
          <span
            className={`${press.className} text-[10px] leading-none text-black/45 dark:text-white/45`}
          >
            ACHIEVEMENTS
          </span>
          <div className="flex-1 pix-divider" />
        </div>

        <h2
          className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-black dark:text-white leading-[1.15] mb-3`}
        >
          Trophies{" "}
          <span className="text-violet-600 dark:text-violet-300 [text-shadow:3px_3px_0_#fcd34d] dark:[text-shadow:3px_3px_0_#b45309]">
            unlocked
          </span>
        </h2>
        <p className="text-black/50 dark:text-white/50 mb-10 text-base">
          Recognition I&apos;ve earned along the way.
        </p>

        <ul className="grid sm:grid-cols-2 gap-6">
          {achievements.map((a, i) => (
            <li
              key={a.title}
              className="group relative pix-frame pix-bv pix-hot pix-lift bg-white dark:bg-black p-5 pt-8"
            >
              <span
                className={`${press.className} absolute -top-[7px] left-4 px-2 bg-white dark:bg-black text-[9px] leading-none text-violet-600 dark:text-violet-300`}
              >
                {`TROPHY ${i + 1}`}
              </span>
              <PixelSprite
                name="star"
                size={2}
                className="absolute top-3 right-4 text-amber-500"
              />

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 mx-[2px] flex items-center justify-center flex-shrink-0 pix-frame pix-soft pix-bv bg-white dark:bg-black text-black/60 dark:text-white/60 group-hover:text-violet-600 dark:group-hover:text-violet-300">
                  <Award size={22} strokeWidth={2} />
                </div>

                <div className="min-w-0">
                  <h3
                    className={`${clear.className} font-bold text-lg sm:text-xl tracking-tight text-black dark:text-white leading-tight`}
                  >
                    {a.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-black/55 dark:text-white/55">
                    {a.issuer}
                  </p>
                  {a.year && (
                    <span
                      className={`${press.className} mt-3 block text-[9px] leading-none text-black/40 dark:text-white/40`}
                    >
                      {a.year}
                    </span>
                  )}
                  {a.description && (
                    <p className="mt-3 text-[14px] leading-relaxed text-black/55 dark:text-white/55">
                      {a.description}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
