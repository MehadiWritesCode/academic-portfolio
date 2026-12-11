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

import { useState, useRef } from "react";
import { m, AnimatePresence, MotionConfig, type Variants } from "framer-motion";
import SectionHeader from "@/ui/SectionHeader";
import { projects } from "@/data/project.data";

const sections = [
  "Languages",
  "Frontend",
  "Backend",
  "Database",
  "Tools",
  "AI & ML",
] as const;
type Section = (typeof sections)[number];

type Level = "learning" | "comfortable" | "strong";

type Skill = {
  name: string;
  /** not shown in the UI */
  level?: Level;
  /** project tags that count as evidence (matched ignoring case/punctuation) */
  keys?: string[];
  /** project titles to add by hand when the tags don't say it */
  extra?: string[];
};

const categories: Record<Section, Skill[]> = {
  Frontend: [
    { name: "Next.js", level: "strong", keys: ["nextjs"] },
    { name: "React", level: "strong", keys: ["react", "nextjs"] },
    { name: "TypeScript", level: "comfortable", keys: ["typescript"] },
    { name: "Tailwind CSS", level: "strong", keys: ["tailwindcss"] },
    { name: "HTML/CSS", level: "strong", keys: ["html", "css"] },
    { name: "Three.js", level: "learning", keys: ["threejs"] },
    { name: "Framer Motion", level: "comfortable", keys: ["framermotion"] },
    { name: "Leaflet", level: "comfortable", keys: ["leaflet", "leafletjs"] },
  ],
  Backend: [
    { name: "Node.js", level: "comfortable", keys: ["express"] },
    { name: "Express", level: "comfortable", keys: ["express"] },
    { name: "REST API", level: "comfortable", keys: ["restapi"] },
    { name: "FastAPI", level: "learning", keys: ["fastapi"] },
    { name: "Supabase", level: "strong", keys: ["supabase"] },
  ],
  Database: [
    { name: "PostgreSQL", level: "comfortable", keys: ["postgresql"] },
    { name: "MongoDB", level: "learning", keys: ["mongodb"] },
    { name: "MySQL", level: "comfortable" },
  ],
  Tools: [
    { name: "Git", level: "comfortable" },
    { name: "VS Code", level: "strong" },
    { name: "Vercel", level: "comfortable", keys: ["vercel"] },
    { name: "Linux", level: "comfortable", keys: ["linux"] },
    { name: "Bash", level: "comfortable", keys: ["bash", "shell"] },
  ],
  "AI & ML": [
    {
      name: "Machine Learning",
      level: "learning",
      keys: ["scikitlearn", "pytorch"],
    },
    { name: "NLP", level: "learning", extra: ["FeedGuard"] },
    {
      name: "Computer Vision",
      level: "learning",
      keys: ["computervision"],
      extra: ["Snapzen"],
    },
    { name: "PyTorch", level: "learning", keys: ["pytorch"] },
    { name: "Hugging Face", level: "learning", keys: ["huggingface"] },
    { name: "scikit-learn", level: "learning", keys: ["scikitlearn"] },
    { name: "Google Colab", level: "comfortable" },
    { name: "Kaggle", level: "comfortable" },
  ],
  Languages: [],
};

/* ─── Evidence: which projects actually use each skill ───────────────────── */

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, "");
const shortTitle = (t: string) => t.split(":")[0].trim();

function usedIn(skill: Skill): string[] {
  const keys = new Set((skill.keys ?? []).map(norm));
  const extra = new Set(skill.extra ?? []);
  return projects
    .filter(
      (p) =>
        extra.has(shortTitle(p.title)) || p.tags.some((t) => keys.has(norm(t))),
    )
    .map((p) => shortTitle(p.title));
}

const badges = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind",
  "Node.js",
  "PostgreSQL",
  "Git",
  "Vercel",
  "Express",
  "REST API",
  "FastAPI",
  "PyTorch",
  "Hugging Face",
  "scikit-learn",
  "Computer Vision",
];

/* ─── Motion variants ────────────────────────────────────────────────────── */

// Panels only fade — nothing moves while someone is reading
const panelVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: "easeOut" },
  },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 8 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.26, ease: "easeOut" },
  },
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.14 } },
};

/* ─── Language icons (dark tile, white glyph) ────────────────────────────── */

const pins = [13, 16, 19];

const LangIcon = ({ lang }: { lang: string }) => {
  const glyph: Record<string, React.ReactNode> = {
    C: (
      <text
        x="16"
        y="22"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill="#fff"
        fontFamily="monospace"
      >
        C
      </text>
    ),
    "C++": (
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#fff"
        fontFamily="monospace"
      >
        C++
      </text>
    ),
    Java: (
      <>
        <rect x="10" y="19" width="12" height="2" fill="#fff" />
        <path d="M11 12h8v6h-8z" fill="#fff" />
        <path
          d="M19 13.5h2v3h-2"
          stroke="#fff"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="square"
        />
      </>
    ),
    JavaScript: (
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill="#fff"
        fontFamily="monospace"
      >
        JS
      </text>
    ),
    Python: (
      <>
        <path
          d="M10 10h8v4h-6v3h8v5h-8v-3"
          stroke="#fff"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="square"
        />
        <rect x="13" y="10.5" width="1.6" height="1.6" fill="#fff" />
        <rect x="17.4" y="20" width="1.6" height="1.6" fill="#fff" />
      </>
    ),
    PHP: (
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#fff"
        fontFamily="monospace"
      >
        PHP
      </text>
    ),
    Assembly: (
      <>
        <rect
          x="11"
          y="11"
          width="10"
          height="10"
          stroke="#fff"
          strokeWidth="1.5"
          fill="none"
        />
        {pins.map((p) => (
          <g key={p} stroke="#fff" strokeWidth="1.2">
            <line x1={p} y1="11" x2={p} y2="8.5" />
            <line x1={p} y1="21" x2={p} y2="23.5" />
          </g>
        ))}
        {[14, 18].map((p) => (
          <g key={p} stroke="#fff" strokeWidth="1.2">
            <line x1="11" y1={p} x2="8.5" y2={p} />
            <line x1="21" y1={p} x2="23.5" y2={p} />
          </g>
        ))}
      </>
    ),
    Shell: (
      <>
        <path
          d="M9 11l5 5-5 5"
          stroke="#fff"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="square"
        />
        <line x1="16" y1="21" x2="23" y2="21" stroke="#fff" strokeWidth="1.8" />
      </>
    ),
  };
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect width="32" height="32" rx="8" fill="#374151" />
      {glyph[lang] ?? null}
    </svg>
  );
};

const languages = [
  { name: "C", tag: "Systems" },
  { name: "C++", tag: "Systems" },
  { name: "Java", tag: "OOP" },
  { name: "JavaScript", tag: "Web" },
  { name: "Python", tag: "General" },
  { name: "PHP", tag: "Backend" },
  { name: "Assembly", tag: "Low-level" },
  { name: "Shell", tag: "Scripting" },
];

/* ─── One skill row ──────────────────────────────────────────────────────── */

function SkillRow({ skill, used }: { skill: Skill; used: string[] }) {
  return (
    <li className="py-3.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[14.5px] font-medium text-ink">{skill.name}</span>
        {used.length > 0 && (
          <span className="flex-shrink-0 text-xs tabular-nums text-faint">
            {used.length} {used.length === 1 ? "project" : "projects"}
          </span>
        )}
      </div>

      {used.length > 0 && (
        <p
          className="mt-1 text-[12px] leading-snug text-faint"
          title={used.join(", ")}
        >
          Used in {used.slice(0, 3).join(", ")}
          {used.length > 3 ? ` +${used.length - 3} more` : ""}
        </p>
      )}
    </li>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */

export default function Skills() {
  const [active, setActive] = useState<Section>("Languages");
  const navRef = useRef<HTMLDivElement>(null);

  // Scroll ONLY the tab strip (scrollIntoView can move the whole page on mobile)
  const handleNav = (sec: Section) => {
    setActive(sec);
    const box = navRef.current;
    const btn = box?.querySelector(`[data-tab="${sec}"]`) as HTMLElement | null;
    if (box && btn) {
      box.scrollTo({
        left: btn.offsetLeft - box.clientWidth / 2 + btn.clientWidth / 2,
        behavior: "smooth",
      });
    }
  };

  const countFor = (sec: Section) =>
    sec === "Languages" ? languages.length : categories[sec].length;

  // Most-used in projects first (ties keep the original order)
  const items = categories[active]
    .map((skill) => ({ skill, used: usedIn(skill) }))
    .sort((a, b) => b.used.length - a.used.length);
  const columns = [
    items.filter((_, i) => i % 2 === 0),
    items.filter((_, i) => i % 2 === 1),
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section className="section section-soft">
        <div className="container-x">
          <SectionHeader
            eyebrow="Skills"
            title="My tech stack"
            description="Tools I reach for when building products. Wherever I've used one in a project, it's listed right next to it."
            className="mb-10"
          />

          {/* Sticky tab bar (sits below the fixed mobile top bar) */}
          <div
            className="sticky top-[61px] lg:top-0 z-20 bg-soft/90 backdrop-blur-sm border-b border-line mb-10 -mx-5 sm:-mx-8 lg:-mx-16 px-5 sm:px-8 lg:px-16"
            style={{ transform: "translateZ(0)" }}
          >
            <nav
              ref={navRef}
              role="tablist"
              aria-label="Skills categories"
              className="skills-nav flex overflow-x-auto gap-2 py-3 px-1"
            >
              {sections.map((sec) => (
                <button
                  key={sec}
                  role="tab"
                  aria-selected={active === sec}
                  data-tab={sec}
                  onClick={() => handleNav(sec)}
                  className={`flex-shrink-0 rounded-full px-4 py-2 text-[13px] font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ink/40 ${
                    active === sec
                      ? "bg-ink text-surface"
                      : "text-muted hover:text-ink hover:bg-surface"
                  }`}
                >
                  {sec}
                  <span className="ml-1.5 opacity-60">{countFor(sec)}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content panel */}
          <div style={{ overflowAnchor: "none" }}>
            <AnimatePresence mode="wait">
              {active !== "Languages" ? (
                <m.div
                  key={active}
                  variants={panelVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="card mb-14 p-6 sm:p-8"
                >
                  <div className="grid gap-x-12 sm:grid-cols-2">
                    {columns.map((col, ci) => (
                      <ul
                        key={ci}
                        className={`divide-y divide-line ${
                          ci === 1 ? "border-t border-line sm:border-t-0" : ""
                        }`}
                      >
                        {col.map(({ skill, used }) => (
                          <SkillRow
                            key={skill.name}
                            skill={skill}
                            used={used}
                          />
                        ))}
                      </ul>
                    ))}
                  </div>
                </m.div>
              ) : (
                <m.div
                  key="Languages"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-8 gap-3 mb-14"
                >
                  {languages.map((lang) => (
                    <m.div
                      key={lang.name}
                      variants={cardVariants}
                      whileHover={{ x: -2, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="card p-3 sm:p-4 flex flex-col items-center gap-2.5 cursor-default"
                    >
                      <LangIcon lang={lang.name} />
                      <span className="text-[13px] font-semibold text-ink text-center leading-tight">
                        {lang.name}
                      </span>
                      <span className="text-[11px] text-faint">{lang.tag}</span>
                    </m.div>
                  ))}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          {/* Marquee badge strip */}
          <div className="overflow-hidden border-y border-line py-4">
            <div className="flex animate-marquee gap-3 w-max">
              {[...badges, ...badges].map((b, i) => (
                <span
                  key={i}
                  className="flex-shrink-0 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[13px] font-medium text-muted hover:text-ink hover:border-ink/25 transition-colors cursor-default"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
