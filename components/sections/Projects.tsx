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
import { useDeferredValue, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

import { type Tab, TABS, projects } from "../../data/project.data";
import { GithubIcon } from "../../utils/project.utils";
import SectionHeader from "@/ui/SectionHeader";
import RepoLink from "../project/RepoLink";
import { warmImages } from "../../utils/warmImages";

// Small round icon button (GitHub / live link). `relative z-10` keeps it
// clickable above the card's stretched case-study link.
const iconBtn = "icon-btn relative z-10 h-8 w-8";

// Fewer chips = calmer card. The rest are summarised as "+N".
const MAX_TAGS = 4;

// Show this many projects first; the rest open with "Show all"
const INITIAL_COUNT = 6;

type Project = (typeof projects)[number];

// Lower priority number first (1, 2, 3...). No priority -> very bottom.
const rank = (p: Project) => p.priority ?? Number.MAX_SAFE_INTEGER;

// Sorting never changes, so do it once at module load, not on every render.
const sorted = [...projects].sort((a, b) => {
  if (rank(a) !== rank(b)) return rank(a) < rank(b) ? -1 : 1;
  return Number(b.featured) - Number(a.featured);
});

/* ---------- Card ---------- */

// `shots` = the first screenshots of this project's case study. They start
// downloading when the visitor hovers / focuses / touches the card, so the case
// study page opens with its images already in the browser cache.
function ProjectCard({ p, shots }: { p: Project; shots?: string[] }) {
  const shownTags = p.tags.slice(0, MAX_TAGS);
  const hiddenTags = p.tags.slice(MAX_TAGS);

  const categories = p.cats
    .map((c) => TABS.find((t) => t.key === c)?.label)
    .filter(Boolean)
    .join(", ");

  return (
    // Only the border colour changes on hover: no lift, no shadow, no
    // movement, so nothing pulls the eye while scrolling or reading.
    <article className="card group relative flex flex-col !border-ink/15 transition-colors duration-200 hover:!border-ink/30">
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Top row: status on the left, links on the right */}
        <div className="mb-5 flex min-h-8 items-center justify-between gap-3">
          <div>
            {p.inProgress ? (
              <span className="chip gap-2 !text-ink">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ok" />
                In Progress
              </span>
            ) : p.featured ? (
              <span className="chip !border-ink/25 !text-ink">Featured</span>
            ) : null}
          </div>

          <div className="flex flex-shrink-0 items-center gap-2">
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

        {/* Title (the whole card is clickable through this link) */}
        <h3 className="mb-2.5 font-display text-[21px] font-semibold leading-tight tracking-tight text-ink">
          {p.slug ? (
            <Link
              href={`/projects/${p.slug}`}
              onPointerEnter={() => warmImages(shots)}
              onFocus={() => warmImages(shots)}
              onTouchStart={() => warmImages(shots)}
              className="outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:ring-2 focus-visible:after:ring-ink/40"
            >
              {p.title}
            </Link>
          ) : (
            p.title
          )}
        </h3>

        {/* Three lines max, so every card has the same rhythm */}
        <p className="line-clamp-3 max-w-prose text-[14px] leading-[1.7] text-muted">
          {p.description}
        </p>

        {/* Tags + footer pinned to the bottom so cards line up */}
        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-2">
            {shownTags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
            {hiddenTags.length > 0 && (
              <span className="chip !text-faint" title={hiddenTags.join(", ")}>
                +{hiddenTags.length}
              </span>
            )}
          </div>

          <div className="mt-5 flex min-h-[44px] items-center justify-between gap-4 border-t border-ink/10 pt-4">
            <span className="truncate text-xs text-faint">{categories}</span>

            {p.slug && (
              <span
                aria-hidden
                className="inline-flex flex-shrink-0 items-center gap-2.5 text-[13px] font-semibold text-ink"
              >
                Case study
                <span className="grid h-7 w-7 place-items-center rounded-full border border-line transition-colors duration-200 group-hover:border-ink">
                  <ArrowUpRight size={13} strokeWidth={2.25} />
                </span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- Section ---------- */

// `shots`: slug -> URLs of that case study's first screenshots (built on the
// server in app/page.tsx).
export default function Projects({
  shots = {},
}: {
  shots?: Record<string, string[]>;
}) {
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // The tab pill updates instantly; the grid follows a moment later, so
  // switching tabs never feels stuck even on a slow phone.
  const deferredTab = useDeferredValue(activeTab);

  // Scroll ONLY the tab strip horizontally (scrollIntoView can move the page)
  const selectTab = (key: Tab) => {
    setActiveTab(key);
    setExpanded(false);
    const btn = tabRefs.current[key];
    const box = btn?.parentElement;
    if (btn && box) {
      box.scrollTo({
        left: btn.offsetLeft - box.clientWidth / 2 + btn.clientWidth / 2,
        behavior: "smooth",
      });
    }
  };

  const counts = useMemo(() => {
    const out: Record<string, number> = { all: projects.length };
    for (const { key } of TABS) {
      if (key !== "all") {
        out[key] = projects.filter((p) => p.cats.includes(key)).length;
      }
    }
    return out;
  }, []);

  const filtered = useMemo(
    () =>
      deferredTab === "all"
        ? sorted
        : sorted.filter((p) => p.cats.includes(deferredTab)),
    [deferredTab],
  );

  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);
  const hiddenCount = filtered.length - visible.length;
  const canCollapse = expanded && filtered.length > INITIAL_COUNT;

  // After collapsing, bring the section top back into view
  const collapse = () => {
    setExpanded(false);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      ref={sectionRef}
      className="section min-h-[320px] scroll-mt-[61px] lg:scroll-mt-0"
    >
      <div className="container-x relative z-10">
        <SectionHeader
          eyebrow="Projects"
          title="Small but mine."
          description="Not a lot — but every line is something I actually cared about building."
          action={
            <Link
              href="https://github.com/MehadiWritesCode"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost hidden md:inline-flex flex-shrink-0 !px-5 !py-2.5"
            >
              <GithubIcon size={14} />
              All on GitHub
            </Link>
          }
          className="mb-10"
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="mb-8 flex max-w-full gap-2 overflow-x-auto py-1 sm:mb-10"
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
              className={`flex-shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ink/40 ${
                activeTab === tab.key
                  ? "border-ink bg-ink text-surface"
                  : "border-ink/15 bg-surface text-muted hover:border-ink/30 hover:text-ink"
              }`}
            >
              {tab.label}
              <span className="ml-1.5 opacity-60">{counts[tab.key]}</span>
            </button>
          ))}
          {/* Spacer so the last tab never gets clipped */}
          <div className="w-4 flex-shrink-0" aria-hidden="true" />
        </div>

        {/* Grid */}
        <div role="tabpanel" aria-label={`${deferredTab} projects`}>
          {filtered.length === 0 ? (
            <div className="card py-14 text-center">
              <p className="text-sm font-medium text-ink">No projects found</p>
              <p className="mt-1 text-sm text-faint">Try another tab.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
                {visible.map((p) => (
                  <ProjectCard
                    key={p.num}
                    p={p}
                    shots={p.slug ? shots[p.slug] : undefined}
                  />
                ))}
              </div>

              {(hiddenCount > 0 || canCollapse) && (
                <div className="mt-10 flex justify-center">
                  {hiddenCount > 0 ? (
                    <button
                      type="button"
                      onClick={() => setExpanded(true)}
                      className="btn-ghost !px-5 !py-2.5"
                    >
                      Show all {filtered.length} projects
                      <ChevronDown size={14} strokeWidth={2.25} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={collapse}
                      className="btn-ghost !px-5 !py-2.5"
                    >
                      Show less
                      <ChevronDown
                        size={14}
                        strokeWidth={2.25}
                        className="rotate-180"
                      />
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
