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

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/data/project.data.viz";
import { projects } from "@/data/project.data";

const roles = [
  "Full Stack Developer",
  "CSE Student",
  "UI Enthusiast",
  "Open Source Builder",
];

const stats = [
  { n: "2+", label: "Years exp." },
  { n: String(projects.length), label: "Projects" },
  { n: String(PROJECTS.length), label: "Simulations" },
];

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);

  // Typewriter for the role line (writes straight to the DOM, no re-render)
  useEffect(() => {
    let i = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const cur = roles[i % roles.length];
      if (roleRef.current) {
        roleRef.current.textContent = cur.substring(0, charIdx);
      }

      let delay = deleting ? 45 : 90;
      if (!deleting) {
        charIdx++;
        if (charIdx > cur.length) {
          deleting = true;
          charIdx = cur.length;
          delay = 1800;
        }
      } else {
        charIdx--;
        if (charIdx < 0) {
          deleting = false;
          charIdx = 0;
          i++;
          delay = 300;
        }
      }
      timer = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="lg:ml-[240px] min-h-[100dvh] flex items-center relative overflow-hidden pt-16 lg:pt-0 bg-surface"
    >
      {/* soft gray glow behind the portrait */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(55%_55%_at_78%_45%,var(--soft),transparent)]"
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-16 w-full py-16">
        <div className="grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-center">
          {/* ── Text ── */}
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 mb-8 opacity-0 animate-fadeUp delay-1">
              <span className="w-2 h-2 rounded-full bg-ok animate-pulse" />
              <span className="text-xs font-medium text-muted">
                Available for opportunities
              </span>
            </div>

            <h1 className="font-display font-bold tracking-tight leading-[1.05] text-ink text-[clamp(2.6rem,5.6vw,4.5rem)] opacity-0 animate-fadeUp delay-2">
              Hi, I&apos;m
              <br />
              Mehadi Hasan.
            </h1>

            <p className="mt-4 h-8 text-xl sm:text-2xl font-medium text-muted opacity-0 animate-fadeUp delay-3">
              <span ref={roleRef} />
              <span className="inline-block w-[2px] h-[1em] bg-ink ml-1 align-middle animate-pulse" />
            </p>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted max-w-lg opacity-0 animate-fadeUp delay-4">
              CSE student from Dhaka, Bangladesh — building clean, fast, and
              user-focused web apps with a deep love for great design.
            </p>

            <div className="mt-9 flex flex-wrap gap-3 opacity-0 animate-fadeUp delay-5">
              <Link href="#projects" className="btn-primary">
                View Projects
                <ArrowUpRight size={16} strokeWidth={2.25} />
              </Link>
              <Link
                href="/resume.pdf"
                download="Mehadi-Hasan-CV.pdf"
                className="btn-ghost"
              >
                <Download size={16} strokeWidth={2.25} />
                Download CV
              </Link>
            </div>

            <dl className="mt-12 inline-flex divide-x divide-line opacity-0 animate-fadeUp delay-6">
              {stats.map((s) => (
                <div key={s.label} className="px-5 first:pl-0 last:pr-0">
                  <dt className="font-display font-bold text-2xl sm:text-3xl text-ink leading-none">
                    {s.n}
                  </dt>
                  <dd className="mt-2 text-xs text-faint">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ── Portrait ── */}
          <div className="order-1 lg:order-2 relative mx-auto lg:mx-0 opacity-0 animate-fadeUp delay-3">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-[360px] lg:h-[360px] rounded-full overflow-hidden bg-soft border-[6px] border-surface ring-1 ring-line shadow-[0_24px_60px_-20px_rgba(15,23,42,0.3)]">
              <Image
                src="/my_image.jpg"
                alt="Mehadi Hasan"
                fill
                sizes="(min-width: 1024px) 360px, 288px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 lg:left-2 lg:translate-x-0 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-muted shadow-sm whitespace-nowrap">
              <MapPin size={12} strokeWidth={2.25} />
              Dhaka, Bangladesh
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <Link
        href="#about"
        aria-label="Scroll to About"
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-12 icon-btn w-10 h-10 animate-float"
      >
        <ArrowDown size={16} />
      </Link>
    </section>
  );
}
