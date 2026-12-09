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
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useInView,
  type Variants,
} from "framer-motion";
import { pixel, press } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";
import { projects } from "@/data/project.data";

const sections = [
  "Frontend",
  "Backend",
  "Database",
  "Tools",
  "AI & ML",
  "Languages",
] as const;
type Section = (typeof sections)[number];

type Level = "learning" | "comfortable" | "strong";

type Skill = {
  name: string;
  level: Level;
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
  ],
  Database: [
    { name: "Supabase", level: "strong", keys: ["supabase"] },
    { name: "PostgreSQL", level: "comfortable", keys: ["postgresql"] },
    { name: "MongoDB", level: "learning", keys: ["mongodb"] },
    { name: "MySQL", level: "comfortable" },
  ],
  Tools: [
    { name: "Git", level: "comfortable" },
    { name: "VS Code", level: "strong" },
    { name: "Vercel", level: "comfortable", keys: ["vercel"] },
    { name: "Linux", level: "comfortable", keys: ["linux"] },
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

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.16, ease: "easeIn" } },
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

/* ─── Language icons (violet tile, white glyph, sharp corners) ───────────── */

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
  };
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
      <rect width="32" height="32" fill="#7c3aed" />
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
];

/* ─── Pixel skill bar (3 chunky blocks = Learning / Comfortable / Strong) ─── */

const LEVELS: Record<
  Level,
  { label: string; filled: number; bar: string; text: string }
> = {
  learning: {
    label: "Learning",
    filled: 1,
    bar: "bg-violet-600 dark:bg-violet-400",
    text: "text-violet-600 dark:text-violet-300",
  },
  comfortable: {
    label: "Comfortable",
    filled: 2,
    bar: "bg-violet-600 dark:bg-violet-400",
    text: "text-violet-600 dark:text-violet-300",
  },
  strong: {
    label: "Strong",
    filled: 3,
    bar: "bg-amber-400",
    text: "text-amber-600 dark:text-amber-300",
  },
};

const SEGMENTS = 3;

function SkillBar({ skill }: { skill: Skill }) {
  const { name, level } = skill;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const cfg = LEVELS[level];
  const used = usedIn(skill);

  return (
    <motion.div ref={ref} variants={itemVariants} className="group">
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-[14px] font-medium text-black/70 dark:text-white/70 group-hover:text-black dark:group-hover:text-white transition-colors duration-100">
          {name}
        </span>
        <span
          className={`${press.className} text-[9px] leading-none uppercase ${cfg.text}`}
        >
          {cfg.label}
        </span>
      </div>

      <div
        className="pix-frame pix-soft bg-white dark:bg-black p-[3px] flex gap-[3px]"
        role="img"
        aria-label={`${name}: ${cfg.label}`}
      >
        {Array.from({ length: SEGMENTS }).map((_, i) => (
          <span
            key={i}
            className="relative h-3 flex-1 bg-black/[0.08] dark:bg-white/[0.1]"
          >
            {i < cfg.filled && (
              <motion.span
                className={`absolute inset-0 ${cfg.bar}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: inView ? 1 : 0 }}
                transition={{ duration: 0.12, delay: 0.1 + i * 0.12 }}
              />
            )}
          </span>
        ))}
      </div>

      {used.length > 0 && (
        <p
          className="mt-2 text-[12px] leading-snug text-black/65 dark:text-white/65"
          title={used.join(", ")}
        >
          Used in {used.slice(0, 3).join(", ")}
          {used.length > 3 ? ` +${used.length - 3} more` : ""}
        </p>
      )}
    </motion.div>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */

export default function Skills() {
  const [active, setActive] = useState<Section>("Frontend");
  const navRef = useRef<HTMLDivElement>(null);

  const handleNav = (sec: Section) => {
    setActive(sec);
    const btn = navRef.current?.querySelector(
      `[data-tab="${sec}"]`,
    ) as HTMLElement | null;
    btn?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  const skillList = categories[active];

  return (
    <MotionConfig reducedMotion="user">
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
          03
        </span>

        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
          {/* Section label */}
          <div className="flex items-center gap-4 mb-10 lg:mb-16">
            <span
              className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[10px] leading-none`}
            >
              STAGE 03
            </span>
            <span
              className={`${press.className} text-[10px] leading-none text-black/45 dark:text-white/45`}
            >
              SKILLS
            </span>
            <div className="flex-1 pix-divider" />
          </div>

          {/* Heading */}
          <div className="mb-10">
            <h2
              className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-black dark:text-white leading-[1.15]`}
            >
              My tech stack
            </h2>
            <p className="text-black/50 dark:text-white/50 mt-3 text-base">
              Tools I reach for when building products. Amber marks the ones I
              know best; violet ones I&apos;m still growing into.
            </p>
          </div>

          {/* Sticky tab bar (sits below the fixed mobile top bar) */}
          <div
            className="sticky top-[61px] lg:top-0 z-20 bg-white/90 dark:bg-black/90 backdrop-blur-sm border-b border-black/10 dark:border-white/10 mb-10 -mx-5 sm:-mx-8 lg:-mx-16 px-5 sm:px-8 lg:px-16"
            style={{ transform: "translateZ(0)" }}
          >
            <nav
              ref={navRef}
              role="tablist"
              aria-label="Skills categories"
              className="skills-nav flex overflow-x-auto gap-3 py-4 px-1"
            >
              {sections.map((sec) => (
                <button
                  key={sec}
                  role="tab"
                  aria-selected={active === sec}
                  data-tab={sec}
                  onClick={() => handleNav(sec)}
                  className={`${press.className} flex-shrink-0 mx-[2px] px-3.5 py-3 text-[10px] leading-none uppercase outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-black ${
                    active === sec
                      ? "pix-frame pix-fill"
                      : "pix-frame pix-hover-line [--pix-c:transparent] text-black/55 dark:text-white/55 hover:text-black dark:hover:text-white hover:bg-violet-50 dark:hover:bg-violet-950/60"
                  }`}
                >
                  {active === sec && (
                    <PixelSprite
                      name="arrow"
                      size={2}
                      className="inline-block mr-2 -mt-[2px] pix-blink"
                    />
                  )}
                  {sec}
                </button>
              ))}
            </nav>
          </div>

          {/* Content panel */}
          <div className="min-h-[320px]" style={{ overflowAnchor: "none" }}>
            <AnimatePresence mode="wait">
              {active !== "Languages" ? (
                <motion.div
                  key={active}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="grid sm:grid-cols-2 gap-x-12 gap-y-6 mb-14"
                >
                  {skillList.map((skill) => (
                    <SkillBar key={skill.name} skill={skill} />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="Languages"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-14"
                >
                  {languages.map((lang) => (
                    <motion.div
                      key={lang.name}
                      variants={cardVariants}
                      whileHover={{ x: -2, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="pix-frame pix-soft pix-bv pix-hot bg-white dark:bg-black p-3 sm:p-4 flex flex-col items-center gap-2.5 cursor-default"
                    >
                      <LangIcon lang={lang.name} />
                      <span
                        className={`${pixel.className} text-[13px] font-semibold text-black dark:text-white text-center leading-tight`}
                      >
                        {lang.name}
                      </span>
                      <span className="text-[11px] text-black/45 dark:text-white/45 tracking-wide">
                        {lang.tag}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Marquee badge strip */}
          <div className="overflow-hidden border-y border-black/10 dark:border-white/10 py-4">
            <div className="flex animate-marquee gap-3 w-max">
              {[...badges, ...badges].map((b, i) => (
                <span
                  key={i}
                  className={`${pixel.className} flex-shrink-0 mx-[2px] text-[12px] uppercase tracking-wide px-3.5 py-1.5 pix-frame pix-soft pix-hover-line bg-white dark:bg-black text-black/70 dark:text-white/70 hover:bg-violet-600 hover:text-white cursor-default`}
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
