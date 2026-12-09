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

import {
  Code2,
  Palette,
  Coffee,
  Gamepad2,
  Music,
  BookOpen,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import SectionHeader from "@/ui/SectionHeader";

const interests = [
  { icon: Code2, label: "Open Source" },
  { icon: Palette, label: "UI Design" },
  { icon: Coffee, label: "Coffee" },
  { icon: Gamepad2, label: "Gaming" },
  { icon: Music, label: "Music" },
  { icon: BookOpen, label: "Reading" },
];

export default function About() {
  return (
    <section className="section section-soft">
      <div className="container-x">
        <SectionHeader
          eyebrow="About"
          title={
            <>
              A developer who loves{" "}
              <span className="text-muted">solving real problems.</span>
            </>
          }
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* ── Left ── */}
          <div>
            <div className="space-y-4 text-muted text-[1.05rem] leading-relaxed">
              <p>
                I&apos;m a full-stack developer based in Dhaka, Bangladesh —
                passionate about building products that feel as good as they
                look.
              </p>
              <p>
                With a background in both design and development, I approach
                every project holistically — thinking about UX, performance, and
                scalability all at once.
              </p>
              <p>
                When I&apos;m not shipping code, I&apos;m exploring design
                trends, contributing to open-source, or brewing the perfect cup
                of coffee.
              </p>
            </div>

            {/* Quick facts */}
            <dl className="card mt-10 divide-y divide-line">
              <div className="flex items-start gap-4 p-5">
                <GraduationCap
                  size={18}
                  strokeWidth={2}
                  className="mt-0.5 flex-shrink-0 text-faint"
                />
                <div>
                  <dt className="eyebrow">Status</dt>
                  <dd className="mt-1.5 flex items-center gap-2 text-sm font-medium text-ink">
                    <span className="w-2 h-2 rounded-full bg-ok animate-pulse" />
                    Studying Computer Science
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5">
                <Sparkles
                  size={18}
                  strokeWidth={2}
                  className="mt-0.5 flex-shrink-0 text-faint"
                />
                <div>
                  <dt className="eyebrow">Looking for</dt>
                  <dd className="mt-1.5 text-sm text-muted">
                    Open to freelance &amp; internship opportunities
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* ── Right ── */}
          <div>
            <p className="eyebrow mb-5">Interests</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {interests.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="group card card-hover flex flex-col items-center gap-3 py-6 px-2 cursor-default"
                >
                  <Icon
                    size={20}
                    strokeWidth={1.75}
                    className="text-faint group-hover:text-ink transition-colors"
                  />
                  <span className="text-[13px] font-medium text-muted group-hover:text-ink text-center transition-colors">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Quote */}
            <figure className="mt-10 border-l-2 border-ink pl-5">
              <blockquote className="text-lg italic leading-relaxed text-ink">
                Good design is as little design as possible.
              </blockquote>
              <figcaption className="mt-2 text-sm text-faint">
                — Dieter Rams
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
