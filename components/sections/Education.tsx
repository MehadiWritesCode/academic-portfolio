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

import { BookOpen, Check, GraduationCap, School } from "lucide-react";
import { pixel, press, clear } from "../shared/pixel-fonts";
import { education } from "@/data/profile.data";

// ── helpers (no data-file changes needed) ──────────────────────────────

// "Currently studying" / "Ongoing" / "In progress" → this is the active level
const isCurrent = (status?: string) =>
  /current|ongoing|studying|progress|pursuing/i.test(status ?? "");

// "3.59 / 4.00" → 0.8975 (null if it can't be read)
function gradeRatio(grade?: string) {
  if (!grade) return null;
  const m = grade.match(/([\d.]+)\s*\/\s*([\d.]+)/);
  if (!m) return null;
  const v = parseFloat(m[1]);
  const max = parseFloat(m[2]);
  if (!max || Number.isNaN(v)) return null;
  return Math.min(1, Math.max(0, v / max));
}

// pick an icon from the degree name: university / college / school
function iconFor(degree: string) {
  if (
    /b\.?\s?sc|bachelor|b\.?\s?tech|honou?rs|master|m\.?\s?sc|phd/i.test(degree)
  )
    return GraduationCap;
  if (/hsc|higher|a[- ]level|intermediate|diploma/i.test(degree))
    return BookOpen;
  return School;
}

const BAR_BLOCKS = 10;

export default function Education() {
  const levels = education.length;
  const currentCount = education.filter((e) => isCurrent(e.status)).length;
  const cleared = levels - currentCount;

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
            EDUCATION
          </span>
          <div className="flex-1 pix-divider" />
        </div>

        <h2
          className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-black dark:text-white leading-[1.15] mb-3`}
        >
          Where I&apos;m{" "}
          <span className="text-violet-600 dark:text-violet-300 [text-shadow:3px_3px_0_#fcd34d] dark:[text-shadow:3px_3px_0_#b45309]">
            levelling up
          </span>
        </h2>
        <p className="text-black/50 dark:text-white/50 mb-8 text-base">
          My academic background and what I&apos;m studying.
        </p>

        {/* Quest log HUD: one block per level */}
        <div
          className="relative inline-flex items-center gap-4 mx-[2px] mb-12 pix-frame pix-soft pix-bv bg-white dark:bg-black px-4 pt-5 pb-3.5"
          role="img"
          aria-label={`${cleared} of ${levels} levels cleared`}
        >
          <span
            className={`${press.className} absolute -top-[7px] left-3 px-2 bg-white dark:bg-black text-[8px] leading-none text-violet-600 dark:text-violet-300`}
          >
            QUEST LOG
          </span>
          <div className="flex gap-1.5">
            {Array.from({ length: levels }).map((_, k) => (
              <span
                key={k}
                className={`h-3 w-8 sm:w-10 ${
                  k < cleared
                    ? "bg-violet-600 dark:bg-violet-400"
                    : k < cleared + currentCount
                      ? "bg-amber-300 animate-pulse"
                      : "bg-black/10 dark:bg-white/10"
                }`}
              />
            ))}
          </div>
          <span
            className={`${press.className} text-[8px] leading-none text-black/55 dark:text-white/55`}
          >
            {cleared}/{levels} CLEARED
          </span>
        </div>

        {/* Timeline */}
        <ul className="relative space-y-8">
          {/* dashed rail */}
          <div
            aria-hidden
            className="absolute left-[15px] sm:left-[19px] top-6 bottom-6 w-[2px] pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, rgba(124,58,237,0.55) 0px, rgba(124,58,237,0.55) 6px, transparent 6px, transparent 12px)",
            }}
          />

          {education.map((e, i) => {
            const current = isCurrent(e.status);
            const Icon = iconFor(e.degree);
            const ratio = gradeRatio(e.grade);
            const filled = ratio === null ? 0 : Math.round(ratio * BAR_BLOCKS);

            return (
              <li
                key={`${e.institution}-${e.degree}`}
                className="relative pl-12 sm:pl-16"
              >
                {/* node on the rail */}
                <span
                  aria-hidden
                  className={`absolute left-0 top-6 w-8 h-8 sm:w-10 sm:h-10 mx-[1px] flex items-center justify-center ${
                    current
                      ? "pix-frame pix-fill pix-dr-amber text-white"
                      : "pix-frame pix-soft pix-bv bg-white dark:bg-black text-emerald-600 dark:text-emerald-400"
                  }`}
                >
                  {current ? (
                    <span className="w-2.5 h-2.5 bg-amber-300 animate-pulse" />
                  ) : (
                    <Check size={16} strokeWidth={3} />
                  )}
                </span>

                {/* card */}
                <div
                  className={`relative pix-frame pix-bv pix-dr p-5 pt-8 sm:p-6 sm:pt-8 ${
                    current
                      ? "bg-violet-50/70 dark:bg-violet-950/30"
                      : "bg-white dark:bg-black"
                  }`}
                >
                  <span
                    className={`${press.className} absolute -top-[7px] left-4 px-2 bg-white dark:bg-black text-[9px] leading-none text-violet-600 dark:text-violet-300`}
                  >
                    {`LV ${String(levels - i).padStart(2, "0")}`}
                  </span>

                  {/* state badge */}
                  {current ? (
                    <span
                      className={`${press.className} absolute -top-[9px] right-4 inline-flex items-center gap-1.5 px-2 py-1.5 bg-amber-300 text-black text-[8px] leading-none`}
                    >
                      <span className="w-1.5 h-1.5 bg-black animate-pulse" />
                      IN PROGRESS
                    </span>
                  ) : (
                    <span
                      className={`${press.className} absolute -top-[7px] right-4 px-2 bg-white dark:bg-black text-[8px] leading-none text-emerald-600 dark:text-emerald-400`}
                    >
                      CLEARED
                    </span>
                  )}

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 mx-[2px] flex items-center justify-center flex-shrink-0 pix-frame pix-soft pix-bv bg-white dark:bg-black text-violet-600 dark:text-violet-300">
                      <Icon size={22} strokeWidth={2} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                        <h3
                          className={`${clear.className} font-bold text-lg sm:text-xl tracking-tight text-black dark:text-white leading-tight`}
                        >
                          {e.degree}
                        </h3>
                        {e.period && (
                          <span
                            className={`${press.className} text-[9px] leading-none text-black/40 dark:text-white/40 pt-1.5`}
                          >
                            {e.period}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-[14px] text-black/60 dark:text-white/60">
                        {e.institution}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`w-2 h-2 flex-shrink-0 ${
                              current
                                ? "bg-emerald-500 animate-pulse"
                                : "bg-emerald-500"
                            }`}
                          />
                          <span className="text-sm text-black/60 dark:text-white/60">
                            {e.status}
                          </span>
                        </span>

                        {e.grade && (
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`${press.className} text-[8px] leading-none text-black/40 dark:text-white/40`}
                            >
                              {e.gradeLabel ?? "GPA"}
                            </span>
                            <span className="text-sm font-medium text-black/75 dark:text-white/75">
                              {e.grade}
                            </span>
                            {ratio !== null && (
                              <span
                                className="flex gap-[3px]"
                                role="img"
                                aria-label={`${e.grade}`}
                              >
                                {Array.from({ length: BAR_BLOCKS }).map(
                                  (_, b) => (
                                    <span
                                      key={b}
                                      className={`h-2.5 w-2 sm:w-2.5 ${
                                        b < filled
                                          ? "bg-violet-600 dark:bg-violet-400"
                                          : "bg-black/10 dark:bg-white/10"
                                      }`}
                                    />
                                  ),
                                )}
                              </span>
                            )}
                          </span>
                        )}
                      </div>

                      {e.coursework && e.coursework.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {e.coursework.map((c) => (
                            <span
                              key={c}
                              className="pix-frame pix-soft [--pix-b:1px] px-2.5 py-1 text-[12px] font-medium text-black/75 dark:text-white/75 bg-white dark:bg-black"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
