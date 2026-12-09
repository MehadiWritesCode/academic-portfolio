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

// components/Hobbies.tsx

import { useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Film, Gamepad2, Compass, BookOpen } from "lucide-react";
import { itemVariants } from "@/ui/animation";
import { pixel, press } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";

/* ── Data (edit freely) ─────────────────────────────────────────────────── */
type Item = { label: string; sub?: string };

const MOVIES: Item[] = [
  { label: "Fantasy", sub: "Favourite genre" },
  { label: "Gothic Horror", sub: "Dark atmosphere" },
  { label: "Sci-Fi", sub: "Mind-bending" },
  { label: "Animated", sub: "Art direction" },
  { label: "Web Series", sub: "Binge-worthy" },
];

const GAMES: Item[] = [
  { label: "Call of Duty: Mobile", sub: "FPS" },
  { label: "MLBB", sub: "MOBA" },
  { label: "Clash of Clans", sub: "Strategy" },
  { label: "Clash Royale", sub: "Card Battler" },
  { label: "FC Mobile", sub: "Football" },
  { label: "eFootball", sub: "Football" },
  { label: "Free Fire", sub: "Battle Royale" },
];

// Placeholder tour themes — replace with real places you've been.
const TOURS: Item[] = [
  { label: "Hills & Forests", sub: "Nature" },
  { label: "Rivers & Sea", sub: "Water" },
  { label: "Old Cities", sub: "History" },
];

const PSYCHOLOGY: Item[] = [
  { label: "The Laws of Human Nature", sub: "Psychology" },
  { label: "Influence", sub: "Persuasion" },
  { label: "The 48 Laws of Power", sub: "Dark psychology" },
  { label: "The Gift of Fear", sub: "Intuition" },
  { label: "Thinking, Fast and Slow", sub: "Cognitive science" },
];

const UNIVERSAL: Item[] = [
  { label: "A Brief History of Time", sub: "Cosmology" },
  { label: "Manufacturing Consent", sub: "Media & power" },
  { label: "The Dictator's Handbook", sub: "Political science" },
];

/* ── Motion ─────────────────────────────────────────────────────────────── */
const reducedItem: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
};

/* ── Small pieces ───────────────────────────────────────────────────────── */
function IconBox({
  children,
  featured = false,
}: {
  children: ReactNode;
  featured?: boolean;
}) {
  return (
    <div
      className={`w-10 h-10 mx-[2px] flex items-center justify-center flex-shrink-0 pix-frame ${
        featured
          ? "bg-white/15 text-white [--pix-c:rgb(255_255_255/0.5)]"
          : "pix-soft pix-bv bg-white dark:bg-black text-black/60 dark:text-white/60 group-hover:text-violet-600 dark:group-hover:text-violet-300 group-hover:[--pix-c:var(--pix-line)]"
      }`}
    >
      {children}
    </div>
  );
}

function CardHeader({
  icon,
  title,
  tag,
  index,
  featured = false,
}: {
  icon: ReactNode;
  title: string;
  tag: string;
  index: string;
  featured?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-center gap-4">
        <IconBox featured={featured}>{icon}</IconBox>
        <div>
          <h3
            className={`${pixel.className} text-[18px] font-bold leading-none ${
              featured ? "text-white" : "text-black dark:text-white"
            }`}
          >
            {title}
          </h3>
          <span
            className={`${press.className} text-[8px] leading-none uppercase mt-2.5 block ${
              featured
                ? "text-amber-300"
                : "text-violet-600 dark:text-violet-300"
            }`}
          >
            {tag}
          </span>
        </div>
      </div>
      <span
        className={`${press.className} text-[9px] leading-none ${
          featured ? "text-white/50" : "text-black/30 dark:text-white/30"
        }`}
      >
        {index}
      </span>
    </div>
  );
}

function ItemRow({
  item,
  featured = false,
  n,
}: {
  item: Item;
  featured?: boolean;
  n?: number;
}) {
  return (
    <li
      className={`flex items-center justify-between gap-3 py-2.5 border-b border-dashed last:border-b-0 ${
        featured ? "border-white/20" : "border-black/15 dark:border-white/15"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {n !== undefined ? (
          <span
            className={`${press.className} text-[8px] leading-none w-5 flex-shrink-0 ${
              featured ? "text-white/50" : "text-black/35 dark:text-white/35"
            }`}
          >
            {String(n).padStart(2, "0")}
          </span>
        ) : (
          <span
            className={`w-1.5 h-1.5 flex-shrink-0 ${
              featured ? "bg-amber-300" : "bg-violet-600 dark:bg-violet-400"
            }`}
          />
        )}
        <span
          className={`text-[14px] font-medium truncate ${
            featured ? "text-white" : "text-black/80 dark:text-white/85"
          }`}
        >
          {item.label}
        </span>
      </div>
      {item.sub && (
        <span
          className={`${pixel.className} text-[11px] uppercase tracking-wide flex-shrink-0 ${
            featured ? "text-white/65" : "text-black/45 dark:text-white/45"
          }`}
        >
          {item.sub}
        </span>
      )}
    </li>
  );
}

/* motion wrapper handles the entrance; the inner div handles hover/lift so
   framer's inline transform never fights the CSS :hover transform. */
function Card({
  children,
  variants,
  className = "",
  featured = false,
}: {
  children: ReactNode;
  variants: Variants;
  className?: string;
  featured?: boolean;
}) {
  return (
    <motion.div variants={variants} className={`h-full ${className}`}>
      <div
        className={`group h-full mx-[2px] p-5 sm:p-7 flex flex-col gap-5 pix-frame pix-lift ${
          featured
            ? "pix-fill pix-dr-amber"
            : "pix-soft pix-bv pix-hot bg-white dark:bg-black"
        }`}
      >
        {children}
      </div>
    </motion.div>
  );
}

/* ── Section ────────────────────────────────────────────────────────────── */
export default function Hobbies() {
  const prefersReduced = useReducedMotion();
  // false on server and on the first client render, true afterwards —
  // keeps the initial markup identical so hydration doesn't mismatch.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const item = mounted && prefersReduced ? reducedItem : itemVariants;

  return (
    <section
      id="hobbies-content"
      className="lg:ml-[240px] pt-20 pb-16 relative overflow-hidden bg-white dark:bg-black"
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

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Section label */}
        <motion.div
          variants={item}
          className="flex items-center gap-4 mb-10 lg:mb-16"
        >
          <span
            className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[10px] leading-none`}
          >
            STAGE 05
          </span>
          <span
            className={`${press.className} text-[10px] leading-none text-black/45 dark:text-white/45`}
          >
            HOBBIES
          </span>
          <div className="flex-1 pix-divider" />
        </motion.div>

        {/* Heading */}
        <motion.div variants={item} className="mb-12">
          <h2
            className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-black dark:text-white leading-[1.15]`}
          >
            When I&apos;m{" "}
            <span className="text-violet-600 dark:text-violet-300 [text-shadow:3px_3px_0_#fcd34d] dark:[text-shadow:3px_3px_0_#b45309]">
              not
            </span>{" "}
            coding
          </h2>
          <p className="text-black/50 dark:text-white/50 mt-3 text-base max-w-lg leading-relaxed">
            A developer is more than their stack. Stories, games, new places and
            big ideas — this is what keeps me curious outside the editor.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6">
          {/* Row 1 — Movies + Games */}
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-6">
            <Card variants={item}>
              <CardHeader
                icon={<Film size={18} strokeWidth={2} />}
                title="Movies & Series"
                tag="Cinephile"
                index="01"
              />
              <p className="text-[13px] text-black/55 dark:text-white/55 leading-relaxed">
                I go for worlds with their own rules — fantasy first, then
                gothic dread, mind-bending sci-fi and animation with real art
                direction.
              </p>
              <ul>
                {MOVIES.map((m) => (
                  <ItemRow key={m.label} item={m} />
                ))}
              </ul>
            </Card>

            <Card variants={item} featured>
              <CardHeader
                icon={<Gamepad2 size={18} strokeWidth={2} />}
                title="Video Games"
                tag="Gamer"
                index="02"
                featured
              />
              <p className="text-[13px] text-white/75 leading-relaxed">
                Fast decisions, team calls and clutch moments — competitive
                games are my way to train focus under pressure.
              </p>
              <ul>
                {GAMES.map((g) => (
                  <ItemRow key={g.label} item={g} featured />
                ))}
              </ul>
            </Card>
          </div>

          {/* Row 2 — Tours */}
          <Card variants={item}>
            <CardHeader
              icon={<Compass size={18} strokeWidth={2} />}
              title="Tours & Travel"
              tag="Explorer"
              index="03"
            />
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-5 items-start">
              <p className="text-[13px] text-black/55 dark:text-white/55 leading-relaxed">
                Nothing resets my head like a new place. Roads, rivers, hills
                and street food — travelling gives me stories no screen can.
              </p>
              <div className="flex flex-wrap gap-3">
                {TOURS.map((t) => (
                  <span
                    key={t.label}
                    className="inline-flex items-center gap-2 mx-[1px] px-3 py-1.5 pix-frame pix-soft pix-hover-line [--pix-b:1px] bg-white dark:bg-black text-[12px] font-medium text-black/75 dark:text-white/75 hover:text-black dark:hover:text-white"
                  >
                    {t.label}
                    <span
                      className={`${pixel.className} text-[10px] uppercase tracking-wide text-violet-600 dark:text-violet-300`}
                    >
                      {t.sub}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </Card>

          {/* Row 3 — Books */}
          <Card variants={item}>
            <CardHeader
              icon={<BookOpen size={18} strokeWidth={2} />}
              title="Books & Reading"
              tag="Reader"
              index="04"
            />
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-7">
              <div>
                <p
                  className={`${press.className} text-[8px] leading-none uppercase text-violet-600 dark:text-violet-300 mb-2`}
                >
                  Psychology
                </p>
                <ul>
                  {PSYCHOLOGY.map((b, i) => (
                    <ItemRow key={b.label} item={b} n={i + 1} />
                  ))}
                </ul>
              </div>
              <div>
                <p
                  className={`${press.className} text-[8px] leading-none uppercase text-violet-600 dark:text-violet-300 mb-2`}
                >
                  Universal &amp; Big Ideas
                </p>
                <ul>
                  {UNIVERSAL.map((b, i) => (
                    <ItemRow key={b.label} item={b} n={i + 1} />
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom note — dialogue box */}
        <motion.div variants={item} className="mt-12">
          <div className="relative mx-[2px] pix-frame pix-bv bg-white dark:bg-black p-5 pt-7 pb-8">
            <span
              className={`${press.className} absolute -top-[9px] left-4 px-2 py-1 bg-amber-300 text-black text-[9px] leading-none`}
            >
              SAVE POINT
            </span>
            <p className="text-[14px] text-black/65 dark:text-white/65 leading-relaxed pr-8">
              Gaming sharpens my decisions under pressure, cinema feeds my
              creative side, travel widens my view, and books on the mind and
              the universe help me understand people and systems — all of it
              ends up in the software I build.
            </p>
            <PixelSprite
              name="arrowDown"
              size={3}
              className="absolute bottom-2.5 right-4 text-violet-600 dark:text-violet-300 pix-blink"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
