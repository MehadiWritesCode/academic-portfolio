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
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { press } from "../shared/pixel-fonts";

type Shot = { src: string; alt: string };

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
      {/* Masonry: every image keeps its own natural ratio */}
      <div className="columns-1 sm:columns-2 gap-5">
        {shots.map((s) => {
          if (failed.has(s.src)) return null;
          const i = visible.findIndex((v) => v.src === s.src);
          return (
            <figure
              key={s.src}
              className="pix-frame pix-soft bg-white dark:bg-black p-2 mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={`Enlarge screenshot ${i + 1}`}
                className="block w-full cursor-zoom-in outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.src}
                  alt={s.alt}
                  loading="lazy"
                  onError={() => setFailed((f) => new Set(f).add(s.src))}
                  className="w-full h-auto block"
                />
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
            className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center pix-frame pix-soft bg-white text-black outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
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
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center pix-frame pix-soft bg-white text-black outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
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
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center pix-frame pix-soft bg-white text-black outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[78vh] w-auto h-auto object-contain bg-white"
          />
          <p
            onClick={(e) => e.stopPropagation()}
            className={`${press.className} mt-4 text-center text-[9px] text-white/50`}
          >
            {(open ?? 0) + 1}/{visible.length}
          </p>
        </div>
      )}
    </>
  );
}
