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
import SectionHeader from "@/ui/SectionHeader";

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
      className={`w-10 h-10 flex items-center justify-center flex-shrink-0 rounded-xl ${
        featured ? "bg-surface/15 text-surface" : "bg-soft text-muted"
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
  featured = false,
}: {
  icon: ReactNode;
  title: string;
  tag: string;
  featured?: boolean;
}) {
  return (
    <div className="flex items-center gap-4">
      <IconBox featured={featured}>{icon}</IconBox>
      <div>
        <h3
          className={`font-display text-[18px] font-semibold leading-none ${
            featured ? "text-surface" : "text-ink"
          }`}
        >
          {title}
        </h3>
        <span
          className={`mt-2 block text-xs ${
            featured ? "text-surface/60" : "text-faint"
          }`}
        >
          {tag}
        </span>
      </div>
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
      className={`flex items-center justify-between gap-3 py-2.5 border-b last:border-b-0 ${
        featured ? "border-surface/15" : "border-line"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {n !== undefined ? (
          <span
            className={`w-5 flex-shrink-0 text-xs tabular-nums ${
              featured ? "text-surface/50" : "text-faint"
            }`}
          >
            {String(n).padStart(2, "0")}
          </span>
        ) : (
          <span
            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
              featured ? "bg-surface/60" : "bg-faint"
            }`}
          />
        )}
        <span
          className={`text-[14px] font-medium truncate ${
            featured ? "text-surface" : "text-ink"
          }`}
        >
          {item.label}
        </span>
      </div>
      {item.sub && (
        <span
          className={`text-xs flex-shrink-0 ${
            featured ? "text-surface/60" : "text-faint"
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
        className={`h-full p-5 sm:p-7 flex flex-col gap-5 rounded-2xl border ${
          featured ? "bg-ink text-surface border-ink" : "card"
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
    <section id="hobbies-content" className="section">
      <div className="container-x">
        <motion.div variants={item}>
          <SectionHeader
            eyebrow="Hobbies"
            title={
              <>
                When I&apos;m <span className="text-muted">not</span> coding
              </>
            }
            description="A developer is more than their stack. Stories, games, new places and big ideas — this is what keeps me curious outside the editor."
          />
        </motion.div>

        <div className="flex flex-col gap-6">
          {/* Row 1 — Movies + Games */}
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-6">
            <Card variants={item}>
              <CardHeader
                icon={<Film size={18} strokeWidth={2} />}
                title="Movies & Series"
                tag="Cinephile"
              />
              <p className="text-[13px] text-muted leading-relaxed">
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
                featured
              />
              <p className="text-[13px] text-surface/75 leading-relaxed">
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
            />
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-5 items-start">
              <p className="text-[13px] text-muted leading-relaxed">
                Nothing resets my head like a new place. Roads, rivers, hills
                and street food — travelling gives me stories no screen can.
              </p>
              <div className="flex flex-wrap gap-3">
                {TOURS.map((t) => (
                  <span
                    key={t.label}
                    className="chip gap-2 !px-3 !py-1.5 !text-[12px] bg-surface"
                  >
                    {t.label}
                    <span className="text-[11px] text-faint">{t.sub}</span>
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
            />
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-7">
              <div>
                <p className="eyebrow mb-2">Psychology</p>
                <ul>
                  {PSYCHOLOGY.map((b, i) => (
                    <ItemRow key={b.label} item={b} n={i + 1} />
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow mb-2">Universal &amp; Big Ideas</p>
                <ul>
                  {UNIVERSAL.map((b, i) => (
                    <ItemRow key={b.label} item={b} n={i + 1} />
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom note */}
        <motion.div variants={item} className="mt-10">
          <div className="card bg-soft p-6">
            <p className="text-[14px] text-muted leading-relaxed">
              Gaming sharpens my decisions under pressure, cinema feeds my
              creative side, travel widens my view, and books on the mind and
              the universe help me understand people and systems — all of it
              ends up in the software I build.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
