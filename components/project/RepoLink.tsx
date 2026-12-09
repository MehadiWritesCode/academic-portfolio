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
 * Private: button that opens a modal asking the visitor to get in touch.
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
          className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-black/50 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="private-repo-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-line bg-surface text-ink shadow-2xl p-6 sm:p-8 text-left"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="icon-btn absolute top-4 right-4 w-8 h-8"
            >
              <X size={14} strokeWidth={2.25} />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-soft text-muted">
                <Lock size={16} strokeWidth={2.25} />
              </div>
              <p className="eyebrow">Private repository</p>
            </div>

            <h3
              id="private-repo-title"
              className="font-display font-semibold text-xl sm:text-2xl leading-tight mb-3"
            >
              {projectTitle} is private.
            </h3>
            <p className="text-muted text-[15px] leading-relaxed mb-7">
              This repository is private. If you&apos;d like access or want to
              see the code, please contact me and I&apos;ll be happy to share
              it.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                onClick={() => setOpen(false)}
                className="btn-primary !px-5 !py-2.5"
              >
                <Mail size={15} strokeWidth={2.25} />
                Contact me
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn-ghost !px-5 !py-2.5"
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
