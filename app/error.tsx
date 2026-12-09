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

import { useEffect } from "react";
import Link from "next/link";
import { Home, RotateCcw } from "lucide-react";
import ThemeToggle from "@/components/layout/ThemeToggle";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-surface text-ink px-5 py-16">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(50%_45%_at_50%_40%,var(--soft),transparent)]"
      />

      <div className="fixed top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="relative w-full max-w-xl text-center" role="alert">
        <p className="eyebrow mb-6 opacity-0 animate-fadeUp delay-1">
          Unexpected error
        </p>

        <h1 className="font-display font-bold tracking-tight leading-none text-[clamp(4rem,18vw,8rem)] opacity-0 animate-fadeUp delay-2">
          Oops!
        </h1>

        <p className="mt-8 font-display text-xl sm:text-2xl font-semibold opacity-0 animate-fadeUp delay-3">
          Something went wrong.
        </p>
        <p className="mt-3 text-muted text-base leading-relaxed max-w-md mx-auto opacity-0 animate-fadeUp delay-3">
          An unexpected error happened. Try again, or head back to the home
          page.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 opacity-0 animate-fadeUp delay-4">
          <button type="button" onClick={() => reset()} className="btn-primary">
            <RotateCcw size={16} strokeWidth={2.25} />
            Try again
          </button>
          <Link href="/" className="btn-ghost">
            <Home size={16} strokeWidth={2.25} />
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
