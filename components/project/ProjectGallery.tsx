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

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// width/height are optional: if a file's size can't be read on the server
// (e.g. avif), that shot falls back to a plain <img>.
type Shot = { src: string; alt: string; width?: number; height?: number };

// Wide (desktop) screenshots take the full article width; tall (phone)
// screenshots sit two per row. The `sizes` values are larger than the real
// on-screen width on purpose: UI screenshots have small text and need about 2x
// resolution to stay sharp.
// Quality 80 must also be listed in `images.qualities` in next.config.ts.
const WIDE_SIZES = "(min-width: 1024px) 760px, 100vw";
const TALL_SIZES = "(min-width: 640px) 400px, calc(100vw - 3.5rem)";
const QUALITY = 80;

// width / height above this counts as a "wide" screenshot.
const WIDE_RATIO = 1.15;

const isWide = (s: Shot) =>
  s.width && s.height ? s.width / s.height > WIDE_RATIO : true;

/** Screenshot grid with a click-to-enlarge viewer. Missing images are hidden. */
export default function ProjectGallery({ shots }: { shots: Shot[] }) {
  const [failed, setFailed] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const visible = shots.filter((s) => !failed.has(s.src));

  const go = useCallback(
    (dir: number) =>
      setOpen((i) =>
        i === null ? i : (i + dir + visible.length) % visible.length,
      ),
    [visible.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [open, go]);

  if (visible.length === 0 && failed.size === shots.length) return null;

  const current = open !== null ? visible[open] : null;

  return (
    <>
      {/* Wide shots span both columns; tall shots pair up. `dense` lets a tall
          shot fill the gap next to another tall shot. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 grid-flow-dense items-start gap-5">
        {shots.map((s) => {
          if (failed.has(s.src)) return null;
          const i = visible.findIndex((v) => v.src === s.src);
          const wide = isWide(s);
          return (
            <figure
              key={s.src}
              className={`card overflow-hidden p-1.5 ${
                wide ? "sm:col-span-2" : ""
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={`Enlarge screenshot ${i + 1}`}
                className="block w-full cursor-zoom-in rounded-xl overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
              >
                {s.width && s.height ? (
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={s.width}
                    height={s.height}
                    sizes={wide ? WIDE_SIZES : TALL_SIZES}
                    unoptimized
                    loading={i < 2 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    onError={() => setFailed((f) => new Set(f).add(s.src))}
                    className="w-full h-auto block"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={s.src}
                    alt={s.alt}
                    loading="lazy"
                    decoding="async"
                    onError={() => setFailed((f) => new Set(f).add(s.src))}
                    className="w-full h-auto block"
                  />
                )}
              </button>
            </figure>
          );
        })}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Screenshot ${(open ?? 0) + 1} of ${visible.length}`}
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setOpen(null)}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white text-black hover:bg-white/90 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <X size={18} />
          </button>

          {visible.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous screenshot"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white text-black hover:bg-white/90 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next screenshot"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white text-black hover:bg-white/90 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {current.width && current.height ? (
            // `unoptimized`: the lightbox shows the original file as-is, so no
            // extra resized copy has to be generated when you click a shot.
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              unoptimized
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[78vh] w-auto h-auto object-contain bg-white rounded-lg"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={current.src}
              alt={current.alt}
              decoding="async"
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[78vh] w-auto h-auto object-contain bg-white rounded-lg"
            />
          )}
          <p
            onClick={(e) => e.stopPropagation()}
            className="mt-4 text-center text-xs text-white/60 tabular-nums"
          >
            {(open ?? 0) + 1}/{visible.length}
          </p>
        </div>
      )}
    </>
  );
}
