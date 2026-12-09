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

import { Award } from "lucide-react";
import SectionHeader from "@/ui/SectionHeader";
import { achievements } from "@/data/profile.data";

export default function Achievements() {
  return (
    <section className="section section-soft">
      <div className="container-x">
        <SectionHeader
          eyebrow="Achievements"
          title="Awards & recognition"
          description="Recognition I've earned along the way."
          className="mb-10"
        />

        <ul className="grid sm:grid-cols-2 gap-5">
          {achievements.map((a) => (
            <li key={a.title} className="group card card-hover p-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 flex items-center justify-center flex-shrink-0 rounded-xl bg-soft text-muted group-hover:text-ink transition-colors">
                  <Award size={20} strokeWidth={1.75} />
                </div>

                <div className="min-w-0">
                  <h3 className="font-display font-semibold text-lg tracking-tight text-ink leading-snug">
                    {a.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{a.issuer}</p>
                  {a.year && (
                    <span className="chip mt-3">{a.year}</span>
                  )}
                  {a.description && (
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {a.description}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
