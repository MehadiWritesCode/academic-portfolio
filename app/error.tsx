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
import { pixel, press } from "@/components/shared/pixel-fonts";
import PixelSprite from "@/components/shared/PixelSprite";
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
    <main className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-black text-black dark:text-white px-5 py-16">
      {/* same subtle grid as the rest of the site */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="fixed top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      <div className="relative w-full max-w-xl text-center" role="alert">
        {/* lives: one left, you can still continue */}
        <div
          className="flex items-center justify-center gap-3 mb-8 opacity-0 animate-fadeUp delay-1"
          aria-label="Lives left: 1 of 3"
        >
          <span
            className={`${press.className} text-[9px] leading-none text-black/50 dark:text-white/50 mr-2`}
          >
            LIVES
          </span>
          <PixelSprite
            name="heart"
            size={4}
            className="text-red-500 dark:text-red-400"
          />
          {[0, 1].map((i) => (
            <PixelSprite
              key={i}
              name="heart"
              size={4}
              className="text-black/15 dark:text-white/20"
            />
          ))}
        </div>

        <p
          className={`${press.className} text-[10px] leading-none text-violet-600 dark:text-violet-300 mb-6 opacity-0 animate-fadeUp delay-1`}
        >
          GLITCH IN THE MATRIX
        </p>

        <h1
          className={`${pixel.className} font-bold text-[clamp(4rem,18vw,8rem)] leading-none opacity-0 animate-fadeUp delay-2 [text-shadow:6px_6px_0_#fcd34d] dark:[text-shadow:6px_6px_0_#b45309]`}
        >
          OOPS!
        </h1>

        <p
          className={`${pixel.className} mt-8 text-xl sm:text-2xl font-semibold opacity-0 animate-fadeUp delay-3`}
        >
          Something broke mid-level.
        </p>
        <p className="mt-3 text-black/55 dark:text-white/55 text-base leading-relaxed max-w-md mx-auto opacity-0 animate-fadeUp delay-3">
          An unexpected error happened. Try the level again, or head back to the
          start screen.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 opacity-0 animate-fadeUp delay-4">
          <button
            type="button"
            onClick={() => reset()}
            className={`${pixel.className} inline-flex items-center gap-2 mx-[2px] px-6 py-3 text-base font-semibold uppercase tracking-wide pix-frame pix-fill pix-dr-amber pix-lift pix-press bg-violet-600 text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500`}
          >
            <RotateCcw size={16} strokeWidth={2.5} />
            Try again
          </button>
          <Link
            href="/"
            className={`${pixel.className} inline-flex items-center gap-2 mx-[2px] px-6 py-3 text-base font-semibold uppercase tracking-wide pix-frame pix-soft pix-hot pix-press bg-white dark:bg-black text-black dark:text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500`}
          >
            <Home size={16} strokeWidth={2.5} />
            Back to home
          </Link>
        </div>

        <p
          className={`${press.className} mt-14 text-[9px] leading-none text-black/45 dark:text-white/45 pix-blink`}
        >
          PRESS START TO RETRY
        </p>
      </div>
    </main>
  );
}
