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

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { projects } from "@/data/project.data";
import { projectDetails } from "@/data/project.details";
import { GithubIcon } from "@/utils/project.utils";
import { pixel, press, clear } from "@/components/shared/pixel-fonts";
import ThemeToggle from "@/components/layout/ThemeToggle";
import ProjectGallery from "@/components/project/ProjectGallery";
import ReadingProgress from "@/components/project/ReadingProgress";
import TocNav from "@/components/project/TocNav";
import Reveal from "@/components/shared/Reveal";
import RepoLink from "@/components/project/RepoLink";
import fs from "node:fs";
import path from "node:path";

type Params = { slug: string };

// Reads public/projects/<slug>/ and returns every numbered image it finds
// (1.png, 2.png, 3.webp, … any count, any order of upload), sorted by number.
function getShots(folder: string): string[] {
  const dir = path.join(process.cwd(), "public", "projects", folder);
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir);
  } catch {
    return []; // folder doesn't exist yet
  }
  return files
    .map((f) => /^(\d+)\.(png|webp|jpe?g|avif|gif)$/i.exec(f))
    .filter((m): m is RegExpExecArray => m !== null)
    .sort((a, b) => Number(a[1]) - Number(b[1]))
    .map((m) => `/projects/${folder}/${m[0]}`);
}

const cased = projects.filter((p) => p.slug && projectDetails[p.slug]);

export function generateStaticParams(): Params[] {
  return cased.map((p) => ({ slug: p.slug as string }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = cased.find((p) => p.slug === slug);
  const detail = projectDetails[slug];
  if (!project || !detail) return {};

  const url = `/projects/${slug}`;
  return {
    title: `${project.title} — Case study`,
    description: detail.tagline,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${project.title} — Case study | Mehadi Hasan`,
      description: detail.tagline,
      images: [{ url: "/my_image.jpg", alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case study`,
      description: detail.tagline,
      images: ["/my_image.jpg"],
    },
  };
}

const btnGhost =
  "inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold uppercase tracking-wide pix-frame pix-soft pix-bv pix-hot pix-amber pix-press bg-white dark:bg-black text-black dark:text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500";

function Heading({
  id,
  n,
  children,
}: {
  id: string;
  n: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-24 flex items-center gap-4 mb-7">
      <span
        className={`${press.className} pix-frame pix-fill pix-dr-amber px-2.5 py-2 text-[9px] leading-none`}
      >
        {n}
      </span>
      <h2
        className={`${press.className} text-[10px] leading-none uppercase text-black/60 dark:text-white/60`}
      >
        {children}
      </h2>
      <div className="flex-1 pix-divider" />
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const idx = cased.findIndex((p) => p.slug === slug);
  const project = cased[idx];
  const d = projectDetails[slug];
  if (!project || !d) notFound();

  // Every numbered image in public/projects/<slug>/ (1.png, 2.png, …), no labels
  const shots = getShots(slug).map((src, i) => ({
    src,
    alt: `${project.title} screenshot ${i + 1}`,
  }));

  const prev = cased[(idx - 1 + cased.length) % cased.length];
  const next = cased[(idx + 1) % cased.length];

  // Table of contents is built from the sections that actually exist
  const toc = [
    shots.length ? { id: "screens", label: "Screenshots" } : null,
    { id: "problem", label: "The problem" },
    { id: "features", label: "What it does" },
    d.howItWorks ? { id: "how", label: "How it works" } : null,
    d.diagram
      ? {
          id: "diagram",
          label: slug === "shiftc" ? "ShiftLang" : "Architecture",
        }
      : null,
    d.decisions ? { id: "decisions", label: "Engineering decisions" } : null,
    { id: "stack", label: "Tech stack" },
    d.next ? { id: "next", label: d.next.title } : null,
  ].filter(Boolean) as { id: string; label: string }[];

  const n = (id: string) =>
    String(toc.findIndex((t) => t.id === id) + 1).padStart(2, "0");

  return (
    <main className="min-h-screen bg-white dark:bg-black text-black dark:text-white relative overflow-x-clip">
      <ReadingProgress />

      {/* subtle grid, same as the home page */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top bar */}
      <header className="relative z-10 border-b border-black/10 dark:border-white/10 bg-white/80 dark:bg-black/80 backdrop-blur">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className={`${pixel.className} inline-flex items-center gap-2 text-[14px] font-semibold uppercase tracking-wide text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500`}
          >
            <ArrowLeft size={16} strokeWidth={2.5} />
            All projects
          </Link>
          <div className="flex items-center gap-4">
            <span
              className={`${press.className} hidden sm:inline text-[9px] leading-none text-black/40 dark:text-white/40`}
            >
              {String(idx + 1).padStart(2, "0")} /{" "}
              {String(cased.length).padStart(2, "0")}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 border-b border-black/10 dark:border-white/10">
        <span
          className={`${pixel.className} absolute right-6 top-4 font-bold text-[180px] leading-none text-black/[0.03] dark:text-white/[0.04] select-none pointer-events-none hidden md:block`}
        >
          {project.num}
        </span>
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-14">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span
              className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[9px] leading-none`}
            >
              CASE STUDY
            </span>
            <span
              className={`${press.className} text-[9px] leading-none text-black/50 dark:text-white/50 uppercase`}
            >
              {d.kind}
            </span>
          </div>

          <h1
            className={`${clear.className} font-bold text-[clamp(2.2rem,6vw,4rem)] leading-[1.05] tracking-tight mb-5`}
          >
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-black/65 dark:text-white/65 leading-relaxed max-w-2xl mb-8">
            {d.tagline}
          </p>

          <div className="flex flex-wrap gap-4 mb-9">
            {project.live && (
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className={`${pixel.className} inline-flex items-center gap-2 px-6 py-2.5 text-[14px] font-semibold uppercase tracking-wide pix-frame pix-fill pix-dr-amber pix-press bg-violet-600 text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500`}
              >
                Live demo
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </Link>
            )}
            <RepoLink
              href={project.github}
              isPrivate={project.private}
              projectTitle={project.title}
              className={`${pixel.className} ${btnGhost}`}
            >
              <GithubIcon size={15} />
              Source
            </RepoLink>
          </div>

          <div className="flex flex-wrap gap-2.5 max-w-3xl">
            {project.tags.slice(0, 8).map((t) => (
              <span
                key={t}
                className="pix-frame pix-soft [--pix-b:1px] text-[11px] uppercase tracking-wider px-2.5 py-1 text-black/65 dark:text-white/65 bg-white dark:bg-black"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-14 grid lg:grid-cols-[1fr_250px] gap-12 lg:gap-16">
        {/* Sidebar: quick facts + contents */}
        <aside className="lg:order-2">
          <div className="lg:sticky lg:top-8 grid gap-6">
            <div className="pix-frame pix-soft pix-bv bg-white dark:bg-black p-5">
              <p
                className={`${press.className} text-[8px] leading-none text-violet-600 dark:text-violet-300 mb-4`}
              >
                AT A GLANCE
              </p>
              <dl className="grid gap-3 text-[13px]">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-black/45 dark:text-white/45">
                    Type
                  </dt>
                  <dd className="text-black/80 dark:text-white/80">{d.kind}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-black/45 dark:text-white/45">
                    Status
                  </dt>
                  <dd className="text-black/80 dark:text-white/80">
                    {d.status}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-black/45 dark:text-white/45">
                    Role
                  </dt>
                  <dd className="text-black/80 dark:text-white/80">
                    Solo — design, build, deploy
                  </dd>
                </div>
              </dl>
            </div>

            <div className="hidden lg:block">
              <TocNav items={toc} />
            </div>
          </div>
        </aside>

        {/* Main column */}
        <article className="lg:order-1 min-w-0">
          {/* Screenshots */}
          {shots.length > 0 && (
            <Reveal className="mb-16">
              <section>
                <Heading id="screens" n={n("screens")}>
                  Screenshots
                </Heading>
                <ProjectGallery shots={shots} />
              </section>
            </Reveal>
          )}

          {/* Problem */}
          <Reveal className="mb-16">
            <section>
              <Heading id="problem" n={n("problem")}>
                The problem
              </Heading>
              <blockquote className="border-l-4 border-violet-600 pl-5 sm:pl-6 text-[17px] sm:text-[19px] leading-relaxed text-black/80 dark:text-white/80">
                {d.problem}
              </blockquote>
            </section>
          </Reveal>

          {/* Features */}
          <Reveal className="mb-16">
            <section>
              <Heading id="features" n={n("features")}>
                What it does
              </Heading>
              <ul className="grid sm:grid-cols-2 gap-4">
                {d.features.map((f, i) => (
                  <li
                    key={f}
                    className="pix-frame pix-soft [--pix-b:1px] bg-white dark:bg-black p-4 flex gap-3"
                  >
                    <span
                      className={`${press.className} text-[9px] leading-[1.8] text-violet-600 dark:text-violet-300 flex-shrink-0`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[14px] leading-relaxed text-black/75 dark:text-white/75">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          {/* How it works: vertical stepper */}
          {d.howItWorks && (
            <Reveal className="mb-16">
              <section>
                <Heading id="how" n={n("how")}>
                  How it works
                </Heading>
                <ol className="relative grid gap-6 before:content-[''] before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-black/15 dark:before:bg-white/15">
                  {d.howItWorks.map((s, i) => (
                    <li key={s} className="relative flex gap-5">
                      <span
                        className={`${press.className} relative z-10 w-8 h-8 flex-shrink-0 flex items-center justify-center text-[9px] pix-frame pix-fill bg-violet-600 text-white`}
                      >
                        {i + 1}
                      </span>
                      <p className="pt-1 text-[15px] leading-relaxed text-black/75 dark:text-white/75">
                        {s}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>
          )}

          {d.diagram && (
            <Reveal className="mb-16">
              <section>
                <Heading id="diagram" n={n("diagram")}>
                  {slug === "shiftc" ? "ShiftLang" : "Architecture"}
                </Heading>
                <pre className="pix-frame pix-soft overflow-x-auto p-5 text-[13px] leading-relaxed bg-black/[0.03] dark:bg-white/[0.04]">
                  <code>{d.diagram}</code>
                </pre>
              </section>
            </Reveal>
          )}

          {/* Decisions */}
          {d.decisions && (
            <Reveal className="mb-16">
              <section>
                <Heading id="decisions" n={n("decisions")}>
                  Engineering decisions
                </Heading>
                <ul className="grid gap-4">
                  {d.decisions.map((f) => (
                    <li
                      key={f}
                      className="border-l-4 border-amber-500 bg-amber-500/[0.06] pl-5 pr-4 py-3 text-[15px] leading-relaxed text-black/80 dark:text-white/80"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          {/* Stack */}
          <Reveal className="mb-16">
            <section>
              <Heading id="stack" n={n("stack")}>
                Tech stack
              </Heading>
              <dl className="grid sm:grid-cols-2 gap-4">
                {d.stack.map((s) => (
                  <div
                    key={s.layer}
                    className="pix-frame pix-soft [--pix-b:1px] bg-white dark:bg-black p-4"
                  >
                    <dt
                      className={`${press.className} text-[8px] leading-none text-violet-600 dark:text-violet-300 mb-3 uppercase`}
                    >
                      {s.layer}
                    </dt>
                    <dd className="text-[14px] leading-relaxed text-black/80 dark:text-white/80">
                      {s.tech}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </Reveal>

          {d.next && (
            <Reveal className="mb-4">
              <section>
                <Heading id="next" n={n("next")}>
                  {d.next.title}
                </Heading>
                <ul className="grid gap-3 border border-dashed border-black/25 dark:border-white/25 p-5">
                  {d.next.items.map((f) => (
                    <li
                      key={f}
                      className="relative pl-5 text-[15px] leading-relaxed text-black/70 dark:text-white/70 before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2 before:h-2 before:bg-black/30 dark:before:bg-white/30"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}
        </article>
      </div>

      {/* Prev / next */}
      <nav
        aria-label="More case studies"
        className="relative z-10 border-t border-black/10 dark:border-white/10"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 grid sm:grid-cols-2 gap-5">
          <Link
            href={`/projects/${prev.slug}`}
            className="pix-frame pix-soft pix-bv pix-hot pix-amber bg-white dark:bg-black p-5 outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <span className="flex items-center gap-2 text-[12px] uppercase tracking-wider text-black/50 dark:text-white/50 mb-1">
              <ArrowLeft size={13} /> Previous
            </span>
            <span className={`${clear.className} font-bold text-lg`}>
              {prev.title}
            </span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="pix-frame pix-soft pix-bv pix-hot pix-amber bg-white dark:bg-black p-5 sm:text-right outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <span className="flex sm:justify-end items-center gap-2 text-[12px] uppercase tracking-wider text-black/50 dark:text-white/50 mb-1">
              Next <ArrowRight size={13} />
            </span>
            <span className={`${clear.className} font-bold text-lg`}>
              {next.title}
            </span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
