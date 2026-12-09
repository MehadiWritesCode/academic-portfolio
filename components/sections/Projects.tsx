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

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { type Tab, TABS, projects } from "../../data/project.data";
import { GithubIcon } from "../../utils/project.utils";
import { pixel, press, clear } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";
import RepoLink from "../project/RepoLink";

// Small square icon button (GitHub / live link): amber fill on hover
const iconBtn =
  "w-8 h-8 flex items-center justify-center pix-frame pix-soft pix-hover-line pix-amber pix-press bg-white dark:bg-black text-black/60 dark:text-white/60 outline-none focus-visible:ring-2 focus-visible:ring-violet-500";

export default function Projects() {
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // FIX: scroll ONLY the tab strip horizontally.
  // scrollIntoView() can also scroll the whole page on mobile browsers,
  // which pushed the Projects section out of view (looked "blank").
  const selectTab = (key: Tab) => {
    setActiveTab(key);
    const btn = tabRefs.current[key];
    const box = btn?.parentElement;
    if (btn && box) {
      box.scrollTo({
        left: btn.offsetLeft - box.clientWidth / 2 + btn.clientWidth / 2,
        behavior: "smooth",
      });
    }
  };

  const countFor = (tab: Tab) =>
    tab === "all"
      ? projects.length
      : projects.filter((p) => p.cats.includes(tab)).length;

  // Lower priority number first (1, 2, 3...). No priority -> very bottom.
  const rank = (p: (typeof projects)[number]) =>
    p.priority ?? Number.MAX_SAFE_INTEGER;

  const filtered = projects
    .filter((p) => activeTab === "all" || p.cats.includes(activeTab))
    .sort((a, b) => {
      if (rank(a) !== rank(b)) return rank(a) < rank(b) ? -1 : 1;
      // Same priority (or both none): featured first, then original order
      return Number(b.featured) - Number(a.featured);
    });

  return (
    // FIX: id for anchor links + min-h so the section never collapses on mobile
    <section
      id="projects"
      className="lg:ml-[240px] pt-20 pb-16 relative overflow-hidden bg-white dark:bg-black min-h-[320px]"
    >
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
        05
      </span>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10 lg:mb-16">
          <span
            className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[10px] leading-none`}
          >
            STAGE 05
          </span>
          <span
            className={`${press.className} text-[10px] leading-none text-black/45 dark:text-white/45`}
          >
            PROJECTS
          </span>
          <div className="flex-1 pix-divider" />
        </div>

        {/* Heading */}
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <h2
              className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-black dark:text-white leading-[1.15]`}
            >
              Small but mine.
            </h2>
            <p className="text-black/50 dark:text-white/50 mt-3 text-[14px] leading-relaxed max-w-sm">
              Not a lot — but every line is something I actually cared about
              building.
            </p>
          </div>
          <Link
            href="https://github.com/MehadiWritesCode"
            target="_blank"
            rel="noopener noreferrer"
            className={`${pixel.className} hidden md:inline-flex items-center gap-2 px-3.5 py-2 mr-1 text-[13px] font-semibold uppercase tracking-wide pix-frame pix-bv pix-dr pix-amber pix-press bg-white dark:bg-black text-black dark:text-white flex-shrink-0`}
          >
            <GithubIcon size={14} />
            All on GitHub
          </Link>
        </div>

        {/* Tabs (snap removed: it fought with the manual scrollTo on mobile) */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex gap-2 sm:gap-3 mb-8 sm:mb-10 overflow-x-auto max-w-full py-2 px-1"
          style={{ scrollbarWidth: "none" }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.key}
              ref={(el) => {
                tabRefs.current[tab.key] = el;
              }}
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => selectTab(tab.key)}
              className={`${press.className} flex-shrink-0 mx-[2px] px-2.5 py-2.5 sm:px-3.5 sm:py-3 text-[8px] sm:text-[10px] leading-none uppercase whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-black ${
                activeTab === tab.key
                  ? "pix-frame pix-fill"
                  : "pix-frame pix-hover-line [--pix-c:transparent] text-black/55 dark:text-white/55 hover:text-black dark:hover:text-white hover:bg-violet-50 dark:hover:bg-violet-950/60"
              }`}
            >
              {activeTab === tab.key && (
                <PixelSprite
                  name="arrow"
                  size={2}
                  className="inline-block mr-1.5 sm:mr-2 -mt-[2px] pix-blink"
                />
              )}
              {tab.label}
              <span className="ml-1.5 sm:ml-2 opacity-60">
                ({countFor(tab.key)})
              </span>
            </button>
          ))}
          {/* Spacer so the last tab never gets clipped at the right edge */}
          <div className="flex-shrink-0 w-4" aria-hidden="true" />
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="pix-frame pix-soft py-14 text-center mx-[2px]">
            <p
              className={`${press.className} text-[10px] leading-none text-black/50 dark:text-white/50`}
            >
              NO PROJECTS FOUND
            </p>
            <p
              className={`${press.className} mt-5 text-[8px] leading-none text-violet-600 dark:text-violet-300 pix-blink`}
            >
              TRY ANOTHER TAB
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {filtered.map((p) => (
              <div
                key={p.num}
                className="group relative pix-frame pix-soft pix-bv pix-hot pix-lift bg-white dark:bg-black p-5 sm:p-7"
              >
                {/* Top row */}
                <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`${press.className} text-[10px] leading-none text-violet-600 dark:text-violet-300`}
                    >
                      {p.num}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 flex-shrink-0">
                    {p.inProgress && (
                      <span className="pix-frame pix-c-amber [--pix-b:1px] text-[11px] font-medium text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-400/10 px-2 py-0.5">
                        In Progress
                      </span>
                    )}
                    {p.featured && !p.inProgress && (
                      <span className="pix-frame [--pix-b:1px] inline-flex items-center gap-1.5 text-[11px] font-medium text-white bg-violet-600 px-2 py-0.5">
                        <PixelSprite
                          name="star"
                          size={2}
                          className="text-amber-300"
                        />
                        Featured
                      </span>
                    )}
                    <RepoLink
                      href={p.github}
                      isPrivate={p.private}
                      projectTitle={p.title}
                      ariaLabel={`${p.title} on GitHub`}
                      className={iconBtn}
                    >
                      <GithubIcon size={14} />
                    </RepoLink>
                    {p.live && (
                      <Link
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.title} live demo`}
                        className={iconBtn}
                      >
                        <ArrowUpRight size={14} strokeWidth={2} />
                      </Link>
                    )}
                  </div>
                </div>

                <h3
                  className={`${clear.className} font-bold text-lg sm:text-xl tracking-tight text-black dark:text-white mb-2.5 leading-tight`}
                >
                  {p.title}
                </h3>
                <p className="text-black/55 dark:text-white/55 text-[14px] leading-relaxed mb-5 sm:mb-6">
                  {p.description}
                </p>

                {p.slug && (
                  <Link
                    href={`/projects/${p.slug}`}
                    className={`${press.className} inline-flex items-center gap-2 mb-5 sm:mb-6 text-[9px] leading-none uppercase text-violet-600 dark:text-violet-300 hover:underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-violet-500`}
                  >
                    Case study <ArrowUpRight size={12} strokeWidth={2} />
                  </Link>
                )}

                <div className="flex flex-wrap gap-2.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="pix-frame pix-soft [--pix-b:1px] text-[11px] uppercase tracking-wider px-2.5 py-1 text-black/65 dark:text-white/65"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
