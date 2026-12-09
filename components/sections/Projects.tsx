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
import { ArrowUpRight, ChevronDown } from "lucide-react";

import { type Tab, TABS, projects } from "../../data/project.data";
import { GithubIcon } from "../../utils/project.utils";
import SectionHeader from "@/ui/SectionHeader";
import RepoLink from "../project/RepoLink";

// Small round icon button (GitHub / live link)
const iconBtn = "icon-btn w-8 h-8";

// Cards stay even in height: show the first few tags, summarise the rest
const MAX_TAGS = 6;

// Show this many projects first; the rest open with "Show all"
const INITIAL_COUNT = 6;

type Project = (typeof projects)[number];

/* ---------- Card ---------- */

function ProjectCard({ p }: { p: Project }) {
  const shownTags = p.tags.slice(0, MAX_TAGS);
  const hiddenTags = p.tags.slice(MAX_TAGS);

  const categories = p.cats
    .map((c) => TABS.find((t) => t.key === c)?.label)
    .filter(Boolean)
    .join(", ");

  return (
    <div className="card flex flex-col">
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Top row */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <span
            aria-hidden
            className="font-display text-sm font-semibold tabular-nums text-faint"
          >
            {p.num}
          </span>

          <div className="flex flex-shrink-0 items-center gap-2.5">
            {p.inProgress && (
              <span className="chip !bg-amber-50 !border-amber-200 !text-amber-700 dark:!bg-amber-400/10 dark:!border-amber-400/30 dark:!text-amber-300">
                In Progress
              </span>
            )}
            {p.featured && !p.inProgress && (
              <span className="chip !border-ink/25 !text-ink">Featured</span>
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

        {/* Title + description */}
        <h3 className="mb-3 font-display text-[22px] font-semibold leading-tight tracking-tight text-ink">
          {p.title}
        </h3>
        <p className="max-w-prose text-[14px] leading-[1.7] text-muted">
          {p.description}
        </p>

        {/* Tags + footer — pinned to the bottom so every card lines up */}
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

          <div className="mt-6 flex min-h-[44px] items-center justify-between gap-4 border-t border-line pt-4">
            <span className="truncate text-xs text-faint">{categories}</span>

            {p.slug && (
              <Link
                href={`/projects/${p.slug}`}
                className="inline-flex flex-shrink-0 items-center gap-2.5 rounded-full text-[13px] font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-ink/40 [&:hover>span]:border-ink"
              >
                Case study
                <span className="grid h-7 w-7 place-items-center rounded-full border border-line transition-colors duration-200">
                  <ArrowUpRight size={13} strokeWidth={2.25} />
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Section ---------- */

export default function Projects() {
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // FIX: scroll ONLY the tab strip horizontally.
  // scrollIntoView() can also scroll the whole page on mobile browsers,
  // which pushed the Projects section out of view (looked "blank").
  const selectTab = (key: Tab) => {
    setActiveTab(key);
    setExpanded(false); // every tab starts with its first few projects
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
  const rank = (p: Project) => p.priority ?? Number.MAX_SAFE_INTEGER;

  const filtered = projects
    .filter((p) => activeTab === "all" || p.cats.includes(activeTab))
    .sort((a, b) => {
      if (rank(a) !== rank(b)) return rank(a) < rank(b) ? -1 : 1;
      // Same priority (or both none): featured first, then original order
      return Number(b.featured) - Number(a.featured);
    });

  const visible = expanded ? filtered : filtered.slice(0, INITIAL_COUNT);
  const hiddenCount = filtered.length - visible.length;
  const canCollapse = expanded && filtered.length > INITIAL_COUNT;

  // After collapsing, bring the section top back into view so nobody is stranded
  const collapse = () => {
    setExpanded(false);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    // FIX: id for anchor links + min-h so the section never collapses on mobile
    <section
      id="projects"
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

        {/* Tabs (snap removed: it fought with the manual scrollTo on mobile) */}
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
                  ? "bg-ink text-surface border-ink"
                  : "bg-surface text-muted border-line hover:text-ink hover:border-ink/25"
              }`}
            >
              {tab.label}
              <span className="ml-1.5 opacity-60">{countFor(tab.key)}</span>
            </button>
          ))}
          {/* Spacer so the last tab never gets clipped at the right edge */}
          <div className="w-4 flex-shrink-0" aria-hidden="true" />
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="card py-14 text-center">
            <p className="text-sm font-medium text-ink">No projects found</p>
            <p className="mt-1 text-sm text-faint">Try another tab.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
              {visible.map((p) => (
                <ProjectCard key={p.num} p={p} />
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
    </section>
  );
}
