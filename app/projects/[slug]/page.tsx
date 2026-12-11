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
import ThemeToggle from "@/components/layout/ThemeToggle";
import ProjectGallery from "@/components/project/ProjectGallery";
import ReadingProgress from "@/components/project/ReadingProgress";
import TocNav from "@/components/project/TocNav";
import Reveal from "@/components/shared/Reveal";
import RepoLink from "@/components/project/RepoLink";
import fs from "node:fs";
import path from "node:path";
import { getImageSize } from "@/utils/imageSize";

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
      <span className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full bg-ink text-surface text-xs font-semibold tabular-nums">
        {n}
      </span>
      <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink">
        {children}
      </h2>
      <div className="flex-1 h-px bg-line" />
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
  // width/height are read from each file so the gallery can reserve space
  // before the image loads (no layout shift).
  const shots = getShots(slug).map((src, i) => ({
    src,
    alt: `${project.title} screenshot ${i + 1}`,
    ...getImageSize(path.join(process.cwd(), "public", src)),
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
    <main className="min-h-screen bg-surface text-ink relative overflow-x-clip">
      <ReadingProgress />

      {/* Top bar */}
      <header className="relative z-10 border-b border-line bg-surface">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-muted hover:text-ink transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
          >
            <ArrowLeft size={16} strokeWidth={2.25} />
            All projects
          </Link>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-xs text-faint tabular-nums">
              {String(idx + 1).padStart(2, "0")} /{" "}
              {String(cased.length).padStart(2, "0")}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 border-b border-line bg-soft">
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-14">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="chip !bg-ink !border-ink !text-surface">
              Case study
            </span>
            <span className="text-sm text-muted">{d.kind}</span>
          </div>

          <h1 className="font-display font-bold text-[clamp(2.2rem,6vw,4rem)] leading-[1.05] tracking-tight mb-5">
            {project.title}
          </h1>
          <p className="text-lg sm:text-xl text-muted leading-relaxed max-w-2xl mb-8">
            {d.tagline}
          </p>

          <div className="flex flex-wrap gap-3 mb-9">
            {project.live && (
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Live demo
                <ArrowUpRight size={15} strokeWidth={2.25} />
              </Link>
            )}
            <RepoLink
              href={project.github}
              isPrivate={project.private}
              projectTitle={project.title}
              className="btn-ghost"
            >
              <GithubIcon size={15} />
              Source
            </RepoLink>
          </div>

          <div className="flex flex-wrap gap-2 max-w-3xl">
            {project.tags.slice(0, 8).map((t) => (
              <span
                key={t}
                className="chip !bg-surface"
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
            <div className="card p-5">
              <p className="eyebrow mb-4">At a glance</p>
              <dl className="grid gap-3 text-[13px]">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-faint">
                    Type
                  </dt>
                  <dd className="text-ink">{d.kind}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-faint">
                    Status
                  </dt>
                  <dd className="text-ink">
                    {d.status}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-faint">
                    Role
                  </dt>
                  <dd className="text-ink">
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
              <blockquote className="border-l-2 border-ink pl-5 sm:pl-6 text-[17px] sm:text-[19px] leading-relaxed text-ink">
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
                    className="card p-4 flex gap-3"
                  >
                    <span className="text-xs font-semibold leading-[1.9] text-faint tabular-nums flex-shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[14px] leading-relaxed text-muted">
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
                <ol className="relative grid gap-6 before:content-[''] before:absolute before:left-[15px] before:top-3 before:bottom-3 before:w-px before:bg-line">
                  {d.howItWorks.map((s, i) => (
                    <li key={s} className="relative flex gap-5">
                      <span
                        className="relative z-10 w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-full bg-ink text-surface text-xs font-semibold"
                      >
                        {i + 1}
                      </span>
                      <p className="pt-1 text-[15px] leading-relaxed text-muted">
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
                <pre className="card overflow-x-auto p-5 text-[13px] leading-relaxed bg-soft font-mono">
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
                      className="rounded-r-xl border-l-2 border-ink bg-soft pl-5 pr-4 py-3 text-[15px] leading-relaxed text-ink"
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
                    className="card p-4"
                  >
                    <dt className="eyebrow !text-[10px] mb-2">{s.layer}</dt>
                    <dd className="text-[14px] leading-relaxed text-ink">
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
                <ul className="card grid gap-3 p-5">
                  {d.next.items.map((f) => (
                    <li
                      key={f}
                      className="relative pl-5 text-[15px] leading-relaxed text-muted before:content-[''] before:absolute before:left-0 before:top-[0.7em] before:w-1.5 before:h-1.5 before:rounded-full before:bg-faint"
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
        className="relative z-10 border-t border-line bg-soft"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 grid sm:grid-cols-2 gap-5">
          <Link
            href={`/projects/${prev.slug}`}
            className="card card-hover p-5 outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
          >
            <span className="flex items-center gap-2 text-[12px] uppercase tracking-wider text-faint mb-1">
              <ArrowLeft size={13} /> Previous
            </span>
            <span className="font-display font-semibold text-lg">
              {prev.title}
            </span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="card card-hover p-5 sm:text-right outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
          >
            <span className="flex sm:justify-end items-center gap-2 text-[12px] uppercase tracking-wider text-faint mb-1">
              Next <ArrowRight size={13} />
            </span>
            <span className="font-display font-semibold text-lg">
              {next.title}
            </span>
          </Link>
        </div>
      </nav>
    </main>
  );
}
