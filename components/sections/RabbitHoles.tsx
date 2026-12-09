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

import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/project.data.viz";
import { pixel, press } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";

const SITE = "https://space-viz.netlify.app";

export default function RabbitHoles() {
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
            RABBIT HOLES
          </span>
          <div className="flex-1 pix-divider" />
        </div>

        {/* Heading */}
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <h2
              className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-black dark:text-white leading-[1.15]`}
            >
              Down the{" "}
              <span className="text-violet-600 dark:text-violet-300 [text-shadow:3px_3px_0_#fcd34d] dark:[text-shadow:3px_3px_0_#b45309]">
                rabbit hole
              </span>
            </h2>
            <p className="text-black/50 dark:text-white/50 mt-3 text-[14px] leading-relaxed max-w-md">
              Interactive physics simulations and space visualizations built
              with WebGL &amp; Three.js.
            </p>
          </div>
          <Link
            href={SITE}
            target="_blank"
            rel="noopener noreferrer"
            className={`${pixel.className} hidden md:inline-flex items-center gap-2 px-3.5 py-2 mr-1 text-[13px] font-semibold uppercase tracking-wide pix-frame pix-bv pix-dr pix-amber pix-press bg-white dark:bg-black text-black dark:text-white flex-shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-violet-500`}
          >
            Open Space Viz
            <ArrowUpRight size={14} strokeWidth={2.5} />
          </Link>
        </div>

        {/* Cards grid */}
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={`${SITE}/viz/${project.id}`}
              target="_blank"
              rel="noopener noreferrer"
              // each card's hard drop block takes the simulation's own colour
              style={{ "--pix-drop": project.color } as CSSProperties}
              className="group flex flex-col mx-[2px] pix-frame pix-soft pix-bv pix-hot pix-lift pix-press bg-white dark:bg-black outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-black"
            >
              {/* Colour strip */}
              <div
                className="flex items-center justify-between gap-3 px-4 py-3 text-white"
                style={{ backgroundColor: project.color }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`${pixel.className} text-[18px] leading-none flex-shrink-0`}
                    aria-hidden
                  >
                    {project.icon}
                  </span>
                  <span
                    className={`${press.className} text-[8px] leading-none uppercase truncate`}
                  >
                    {project.badge}
                  </span>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span
                    className={`${press.className} text-[8px] leading-none text-white/80`}
                  >
                    {project.year}
                  </span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={2.5}
                    className="group-hover:translate-x-px group-hover:-translate-y-px"
                  />
                </div>
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 gap-4 p-5">
                <div>
                  <h3
                    className={`${pixel.className} text-[19px] font-bold leading-tight text-black dark:text-white`}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-violet-600 dark:text-violet-300 leading-snug">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-[13px] text-black/55 dark:text-white/55 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="border-t border-dashed border-black/20 dark:border-white/20" />

                {/* Stats — 2 × 2 */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-4 mt-auto">
                  {project.details.slice(0, 4).map((d) => (
                    <div key={d.label} className="min-w-0">
                      <p
                        className={`${press.className} text-[7px] leading-none uppercase text-black/40 dark:text-white/40 mb-2 truncate`}
                      >
                        {d.label}
                      </p>
                      <p
                        title={d.value}
                        className="text-[12.5px] font-semibold text-black/80 dark:text-white/85 leading-tight truncate"
                      >
                        {d.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Next-level hint */}
        <div className="relative mt-12 mx-[2px] pix-frame pix-soft pix-bv bg-white dark:bg-black px-5 pt-7 pb-5 flex items-center gap-3">
          <span
            className={`${press.className} absolute -top-[9px] left-4 px-2 py-1 bg-amber-300 text-black text-[9px] leading-none`}
          >
            NEXT LEVEL
          </span>
          <PixelSprite
            name="star"
            size={2}
            className="flex-shrink-0 text-amber-500"
          />
          <p className="text-[13px] text-black/55 dark:text-white/55">
            More simulations coming soon — currently building one.
          </p>
          <PixelSprite
            name="arrow"
            size={2}
            className="ml-auto flex-shrink-0 text-violet-600 dark:text-violet-300 pix-blink"
          />
        </div>
      </div>
    </section>
  );
}
