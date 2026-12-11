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

// components/Cursor.tsx
//
// A quiet dot + ring cursor. Both parts use the theme's `ink` colour with a
// thin `surface` outline, so they stay visible on light and dark backgrounds.
// (No `mix-blend-mode`: blending forces the browser to re-composite everything
// under the cursor on every move, which made pages with large images laggy.)
// Native-cursor hiding lives in globals.css (see `html.has-cursor` rules).
//
// Mount it once, e.g. in app/layout.tsx:  <Cursor />

import { useEffect, useRef, useSyncExternalStore } from "react";

/* ---------- media-query helper (SSR-safe, no setState in effects) ---------- */

function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/* ---------- what the pointer is over ---------- */

const CLICKABLE =
  'a, button, summary, label, [role="button"], [role="tab"], [data-cursor="grow"]';
const TEXT_FIELD =
  'input, textarea, select, [contenteditable=""], [contenteditable="true"]';

const RING_REST = 1;
const RING_HOVER = 1.25;
const RING_PRESS = 0.8;
const RING_PRESS_HOVER = 1.1;

export default function Cursor() {
  const enabled = useMedia("(hover: hover) and (pointer: fine)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");

  const dotRef = useRef<HTMLDivElement>(null);
  const dotInnerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const dotInner = dotInnerRef.current;
    const ring = ringRef.current;
    const ringInner = ringInnerRef.current;
    if (!dot || !dotInner || !ring || !ringInner) return;

    const root = document.documentElement;
    const follow = reduced ? 1 : 0.18; // 1 = no lag

    let x = -100;
    let y = -100;
    let rx = x;
    let ry = y;
    let raf = 0;
    let seen = false;
    let inWindow = true;
    let overText = false;
    let overClickable = false;
    let pressed = false;
    // After the pointer was away (left the window / tab hidden / window blurred)
    // the ring must jump to the pointer instead of gliding from its old spot.
    let snap = false;

    const paint = () => {
      const show = seen && inWindow && !overText;
      dot.style.opacity = show ? "1" : "0";
      ring.style.opacity = show ? "1" : "0";

      dotInner.style.transform = `scale(${pressed ? 0.7 : 1})`;
      const s = overClickable
        ? pressed
          ? RING_PRESS_HOVER
          : RING_HOVER
        : pressed
          ? RING_PRESS
          : RING_REST;
      ringInner.style.transform = `scale(${s})`;
    };

    const loop = () => {
      rx += (x - rx) * follow;
      ry += (y - ry) * follow;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      if (Math.abs(x - rx) + Math.abs(y - ry) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px,${y}px,0)`;

      if (!seen) {
        seen = true;
        snap = true;
        // Hide the native cursor in the same frame the custom one appears.
        // (No idle callback: on a busy page it fired late, so both cursors
        // were visible for a moment after a reload.)
        root.classList.add("has-cursor");
      }
      if (snap) {
        rx = x; // ring starts under the dot, no fly-in
        ry = y;
        snap = false;
      }
      inWindow = true;

      const t = e.target instanceof Element ? e.target : null;
      overText = !!t?.closest(TEXT_FIELD);
      overClickable = !overText && !!t?.closest(CLICKABLE);
      paint();

      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressed = true;
      paint();
    };
    const onUp = () => {
      pressed = false;
      paint();
    };
    const onLeave = () => {
      inWindow = false;
      pressed = false;
      snap = true;
      paint();
    };
    const onBlur = () => {
      snap = true;
      onUp();
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") snap = true;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onVisibility);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onVisibility);
      root.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
    };
  }, [enabled, reduced]);

  if (!enabled) return null;

  return (
    <>
      {/* Ring (follows with a little lag) */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-150"
        style={{
          willChange: "transform, opacity",
          opacity: 0,
          transform: "translate3d(-100px,-100px,0)",
        }}
      >
        <div
          ref={ringInnerRef}
          className="-ml-4 -mt-4 h-8 w-8 rounded-full border-[1.5px] border-ink shadow-[0_0_0_1px_var(--surface)] transition-transform duration-200 ease-out"
        />
      </div>

      {/* Dot (exactly on the pointer) */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-150"
        style={{
          willChange: "transform, opacity",
          opacity: 0,
          transform: "translate3d(-100px,-100px,0)",
        }}
      >
        <div
          ref={dotInnerRef}
          className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-ink shadow-[0_0_0_1.5px_var(--surface)] transition-transform duration-150 ease-out"
        />
      </div>
    </>
  );
}
