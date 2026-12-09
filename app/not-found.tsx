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
import { ArrowLeft, Home } from "lucide-react";
import ThemeToggle from "@/components/layout/ThemeToggle";

export const metadata: Metadata = {
  title: "404 — Page not found",
  description: "This page does not exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-surface text-ink px-5 py-16">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(50%_45%_at_50%_40%,var(--soft),transparent)]"
      />

      <div className="fixed top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="relative w-full max-w-xl text-center">
        <p className="eyebrow mb-6 opacity-0 animate-fadeUp delay-1">
          Error 404
        </p>

        <h1 className="font-display font-bold tracking-tight leading-none text-[clamp(5rem,22vw,10rem)] opacity-0 animate-fadeUp delay-2">
          404
        </h1>

        <p className="mt-8 font-display text-xl sm:text-2xl font-semibold opacity-0 animate-fadeUp delay-3">
          This page doesn’t exist.
        </p>
        <p className="mt-3 text-muted text-base leading-relaxed max-w-md mx-auto opacity-0 animate-fadeUp delay-3">
          The page you’re looking for was moved, renamed, or never existed in
          the first place.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 opacity-0 animate-fadeUp delay-4">
          <Link href="/" className="btn-primary">
            <Home size={16} strokeWidth={2.25} />
            Back to home
          </Link>
          <Link href="/#projects" className="btn-ghost">
            <ArrowLeft size={16} strokeWidth={2.25} />
            See projects
          </Link>
        </div>
      </div>
    </main>
  );
}
