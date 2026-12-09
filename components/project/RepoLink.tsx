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

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Lock, Mail, X } from "lucide-react";
import { pixel, press } from "../shared/pixel-fonts";

type Props = {
  href: string;
  /** true → clicking opens the "private repo" modal instead of GitHub */
  isPrivate?: boolean;
  projectTitle: string;
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
};

/**
 * GitHub link that works for public and private repos.
 * Public: normal link to GitHub (new tab).
 * Private: button that opens a pixel-style modal asking the visitor to get in touch.
 */
export default function RepoLink({
  href,
  isPrivate = false,
  projectTitle,
  className,
  ariaLabel,
  children,
}: Props) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      trigger?.focus(); // give focus back to the button that opened the modal
    };
  }, [open]);

  if (!isPrivate) {
    return (
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </Link>
    );
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={ariaLabel ? `${ariaLabel} (private)` : undefined}
        aria-haspopup="dialog"
        className={className}
      >
        {children}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/60"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="private-repo-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md mx-[2px] pix-frame pix-bv pix-dr bg-white dark:bg-black text-black dark:text-white p-6 pt-9 sm:p-8 sm:pt-10 text-left"
          >
            <span
              className={`${press.className} absolute -top-[9px] left-4 px-2 py-1 bg-amber-300 text-black text-[9px] leading-none`}
            >
              LOCKED
            </span>

            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center pix-frame pix-soft pix-press bg-white dark:bg-black text-black/60 dark:text-white/60 outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <X size={14} strokeWidth={2.5} />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 flex items-center justify-center pix-frame pix-soft bg-violet-600 text-white">
                <Lock size={16} strokeWidth={2.5} />
              </div>
              <p
                className={`${press.className} text-[9px] leading-none text-violet-600 dark:text-violet-300`}
              >
                PRIVATE REPO
              </p>
            </div>

            <h3
              id="private-repo-title"
              className={`${pixel.className} font-bold text-xl sm:text-2xl leading-tight mb-3`}
            >
              {projectTitle} is private.
            </h3>
            <p className="text-black/60 dark:text-white/60 text-[15px] leading-relaxed mb-7">
              This repository is private. If you&apos;d like access or want to
              see the code, please contact me and I&apos;ll be happy to share
              it.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className={`${pixel.className} inline-flex items-center gap-2 mx-[2px] px-5 py-2.5 text-[15px] font-semibold uppercase tracking-wide pix-frame pix-fill pix-dr-amber pix-lift pix-press bg-violet-600 text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500`}
              >
                <Mail size={15} strokeWidth={2.5} />
                Contact me
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className={`${pixel.className} inline-flex items-center mx-[2px] px-5 py-2.5 text-[15px] font-semibold uppercase tracking-wide pix-frame pix-soft pix-hot pix-press bg-white dark:bg-black text-black dark:text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
