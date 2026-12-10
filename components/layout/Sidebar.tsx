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

// components/Sidebar.tsx
//
// Performance notes (mobile)
//  - scroll spy runs once per animation frame, with cached section elements
//  - no backdrop-blur on the fixed top bar (very expensive while scrolling)
//  - mobile menu fades with opacity only; no layoutId / scale on a full-screen layer
//  - the desktop sidebar (and its framer-motion layout animations) is not
//    rendered on mobile at all

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Home,
  Briefcase,
  User,
  Cpu,
  Mail,
  Palette,
  Telescope,
  GraduationCap,
  Award,
} from "lucide-react";
import Image from "next/image";
import {
  m,
  AnimatePresence,
  useReducedMotion,
  LayoutGroup,
  type Variants,
} from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Skills", href: "#skills", icon: Cpu },
  { label: "Projects", href: "#projects", icon: Briefcase },
  { label: "Achievements", href: "#achievements", icon: Award },
  { label: "Hobbies", href: "#hobbies", icon: Palette },
  { label: "My Rabbit Holes", href: "#rabbit-holes", icon: Telescope },
  { label: "Contact", href: "#contact", icon: Mail },
];

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const socials = [
  {
    icon: GithubIcon,
    href: "https://github.com/MehadiWritesCode",
    label: "GitHub",
  },
  {
    icon: LinkedinIcon,
    href: "https://www.linkedin.com/in/mehadi-hasan-4476b1392/",
    label: "LinkedIn",
  },
  { icon: XIcon, href: "https://x.com/Mehadi_Hasan68", label: "X / Twitter" },
];

// ─── Variants ─────────────────────────────────────────────────────────
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// Opacity only: scaling a full-screen layer forces a big repaint on phones
const mobileMenuVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.15, ease: "easeIn" },
  },
};

const mobileLinkVariants: Variants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.03 + i * 0.03, duration: 0.28, ease: EASE_EXPO },
  }),
};

const socialVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 + i * 0.05, duration: 0.3, ease: EASE_EXPO },
  }),
};

// ─── Shared classes ───────────────────────────────────────────────────
// Same focus ring as the carousel controls in RabbitHoles.tsx.
const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-ink/40";
const socialBtn = `icon-btn ${focusRing}`;

// ─── Helpers ──────────────────────────────────────────────────────────

// true on >= lg. The server snapshot is `true`, so the desktop sidebar is part
// of the SSR output (no flash on desktop); on phones it is dropped right after
// hydration so none of its motion work runs there.
const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;
const getDesktopServer = () => true;

function useIsDesktop() {
  return useSyncExternalStore(subscribeDesktop, getDesktop, getDesktopServer);
}

// ─── Component ────────────────────────────────────────────────────────
export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();

  // scroll spy: at most one pass per frame, section elements cached
  useEffect(() => {
    let raf = 0;
    const cache = new Map<string, HTMLElement | null>();
    const getEl = (id: string) => {
      let el = cache.get(id);
      if (!el) {
        el = document.getElementById(id);
        cache.set(id, el);
      }
      return el;
    };

    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let current = links[0].label;

      for (const l of links) {
        const el = getEl(l.href.slice(1));
        if (el && el.getBoundingClientRect().top <= line) current = l.label;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = links[links.length - 1].label;

      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const springTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 30 };

  return (
    <>
      {/* ─── DESKTOP SIDEBAR ──────────────────────────────────────────── */}
      {isDesktop && (
        <aside className="hidden lg:flex fixed left-0 top-0 h-screen w-[240px] flex-col bg-surface border-r border-line z-50">
          {/* Logo */}
          <div className="px-5 pt-7 pb-6 border-b border-line flex items-center justify-between gap-2">
            <Link
              href="#home"
              className={`flex items-center gap-3 min-w-0 rounded-md ${focusRing}`}
            >
              <div className="w-9 h-9 overflow-hidden flex-shrink-0 rounded-full ring-1 ring-line">
                <Image
                  src="/my_image.jpg"
                  alt="Mehadi Hasan"
                  width={36}
                  height={36}
                  className="object-cover object-top w-full h-full"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-[15px] font-bold text-ink leading-none truncate">
                  Mehadi Hasan
                </p>
                <p className="text-[11px] text-faint mt-1.5 tracking-widest uppercase">
                  Portfolio
                </p>
              </div>
            </Link>
            <ThemeToggle />
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
            <LayoutGroup id="desktop-nav">
              {links.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setActive(label)}
                  aria-current={active === label ? "true" : undefined}
                  className={`relative isolate flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-[14px] font-medium transition-colors duration-100 ${focusRing} ${
                    active === label
                      ? "text-ink"
                      : "text-muted hover:text-ink hover:bg-soft"
                  }`}
                >
                  {active === label && (
                    <m.span
                      layoutId="desktop-active-pill"
                      className="absolute inset-0 rounded-lg bg-soft ring-1 ring-line"
                      style={{ zIndex: -1 }}
                      transition={springTransition}
                    />
                  )}
                  <Icon
                    size={16}
                    strokeWidth={2}
                    className="flex-shrink-0 relative z-10"
                  />
                  <span className="relative z-10">{label}</span>
                </Link>
              ))}
            </LayoutGroup>
          </nav>

          {/* Bottom */}
          <div className="px-5 py-6 border-t border-line space-y-5">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-ok animate-pulse" />
              <span className="text-xs font-medium text-muted">
                Available for opportunities
              </span>
            </div>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }, i) => (
                <m.div
                  key={label}
                  custom={i}
                  variants={socialVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`w-9 h-9 ${socialBtn}`}
                  >
                    <Icon size={15} />
                  </Link>
                </m.div>
              ))}
            </div>
          </div>
        </aside>
      )}

      {/* ─── MOBILE TOP BAR ───────────────────────────────────────────── */}
      {/* solid background: backdrop-blur on a fixed bar janks scrolling on phones */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-surface border-b border-line">
        <div className="flex items-center justify-between px-5 py-3">
          <Link
            href="#home"
            className={`flex items-center gap-3 min-w-0 rounded-md ${focusRing}`}
          >
            <div className="w-9 h-9 overflow-hidden flex-shrink-0 rounded-full ring-1 ring-line">
              <Image
                src="/my_image.jpg"
                alt="Mehadi Hasan"
                width={36}
                height={36}
                className="object-cover object-top w-full h-full"
              />
            </div>
            <span className="font-display text-[16px] font-bold text-ink truncate">
              Mehadi Hasan
            </span>
          </Link>
          <div className="flex items-center gap-3 flex-shrink-0 ml-3">
            <ThemeToggle />
            <m.button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              whileTap={shouldReduceMotion ? {} : { scale: 0.92 }}
              className={`w-9 h-9 flex-shrink-0 ${socialBtn}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <m.span
                  key={open ? "x" : "menu"}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.15 }}
                >
                  {open ? (
                    <X size={17} strokeWidth={2} />
                  ) : (
                    <Menu size={17} strokeWidth={2} />
                  )}
                </m.span>
              </AnimatePresence>
            </m.button>
          </div>
        </div>
      </div>

      {/* ─── MOBILE FULLSCREEN MENU ───────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <m.div
            className="lg:hidden fixed inset-0 z-[60] bg-surface flex flex-col"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-line">
              <Link
                href="#home"
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-md ${focusRing}`}
              >
                <div className="w-9 h-9 overflow-hidden flex-shrink-0 rounded-full ring-1 ring-line">
                  <Image
                    src="/my_image.jpg"
                    alt="Mehadi Hasan"
                    width={36}
                    height={36}
                    className="object-cover object-top w-full h-full"
                  />
                </div>
                <span className="font-display text-[16px] font-bold text-ink">
                  Mehadi Hasan
                </span>
              </Link>
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className={`w-9 h-9 ${socialBtn}`}
                >
                  <X size={17} strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* Links */}
            <nav className="flex-1 px-5 pt-6 space-y-2 overflow-y-auto overscroll-contain">
              {links.map(({ label, href, icon: Icon }, i) => (
                <m.div
                  key={label}
                  custom={i}
                  variants={mobileLinkVariants}
                  initial="hidden"
                  animate="visible"
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                >
                  <Link
                    href={href}
                    onClick={() => {
                      setActive(label);
                      setOpen(false);
                    }}
                    aria-current={active === label ? "true" : undefined}
                    className={`flex items-center gap-4 rounded-xl px-5 py-3.5 text-lg font-medium transition-colors active:bg-soft ${focusRing} ${
                      active === label
                        ? "bg-soft text-ink ring-1 ring-line"
                        : "text-muted"
                    }`}
                  >
                    <Icon size={18} strokeWidth={2} className="flex-shrink-0" />
                    <span>{label}</span>
                  </Link>
                </m.div>
              ))}
            </nav>

            {/* Socials */}
            <div className="px-5 py-7 border-t border-line">
              <p className="eyebrow mb-4">Find me on</p>
              <div className="flex items-center gap-4">
                {socials.map(({ icon: Icon, href, label }, i) => (
                  <m.div
                    key={label}
                    custom={i}
                    variants={socialVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`w-11 h-11 ${socialBtn}`}
                    >
                      <Icon size={17} />
                    </Link>
                  </m.div>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
