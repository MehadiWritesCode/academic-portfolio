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
import SectionHeader from "@/ui/SectionHeader";
import { education } from "@/data/profile.data";

// ── helpers (no data-file changes needed) ──────────────────────────────

// "Currently studying" / "Ongoing" / "In progress" → this is the active level
const isCurrent = (status?: string) =>
  /current|ongoing|studying|progress|pursuing/i.test(status ?? "");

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

export default function Education() {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Education"
          title="Academic background"
          description="My academic path and what I'm studying now."
          className="mb-10"
        />

        {/* One card, one row per level — newest first */}
        <div className="card divide-y divide-line">
          {education.map((e) => {
            const current = isCurrent(e.status);
            const Icon = iconFor(e.degree);

            return (
              <article
                key={`${e.institution}-${e.degree}`}
                className="p-5 sm:px-7 sm:py-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                  {/* Who / what */}
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-ink/5 text-muted">
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-[17px] font-medium leading-tight text-ink sm:text-[18px]">
                        {e.degree}
                      </h3>
                      <p className="mt-1 text-[13px] leading-snug text-muted">
                        {e.institution}
                        {e.period && (
                          <span className="text-faint"> · {e.period}</span>
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Result */}
                  <div className="flex-shrink-0 pl-[60px] sm:pl-0 sm:text-right">
                    {e.status && (
                      <p className="inline-flex items-center gap-2 text-[13px] font-medium text-ink">
                        {current ? (
                          <span
                            aria-hidden
                            className="h-1.5 w-1.5 rounded-full bg-ok"
                          />
                        ) : (
                          <Check
                            aria-hidden
                            size={14}
                            strokeWidth={2.5}
                            className="text-ok"
                          />
                        )}
                        {e.status}
                      </p>
                    )}
                    {e.grade && (
                      <p className="mt-0.5 text-[13px] text-faint">
                        {e.gradeLabel ?? "GPA"}{" "}
                        <span className="font-medium text-ink">{e.grade}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Coursework (only where there is some) */}
                {e.coursework && e.coursework.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2 sm:pl-[60px]">
                    {e.coursework.map((c) => (
                      <span key={c} className="chip">
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
