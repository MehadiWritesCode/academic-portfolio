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
// A quiet dot + ring cursor. No colour of its own: both parts are white with
// `mix-blend-difference`, so they read as dark on the light surface, light on
// the dark surface, and stay visible on the black "Video Games" card and the
// ink buttons — in light and dark mode alike.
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

// Things you can click → ring grows a little (the dot stays, so you always see the pointer)
const CLICKABLE =
  'a, button, summary, label, [role="button"], [role="tab"], [data-cursor="grow"]';
// Things you type in → custom cursor hides, the native text cursor takes over
const TEXT_FIELD =
  'input, textarea, select, [contenteditable=""], [contenteditable="true"]';

const RING_REST = 1;
const RING_HOVER = 1.25;
const RING_PRESS = 0.8;
const RING_PRESS_HOVER = 1.1;

export default function Cursor() {
  // Mouse-like devices only: phones and tablets never see this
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
    let seen = false; // has the mouse moved yet?
    let inWindow = true;
    let overText = false;
    let overClickable = false;
    let pressed = false;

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
        rx = x; // first move: start the ring under the dot, don't fly in
        ry = y;
        root.classList.add("has-cursor");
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
      paint();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("blur", onUp);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onUp);
      root.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
    };
  }, [enabled, reduced]);

  if (!enabled) return null;

  return (
    <>
      {/* The native cursor is hidden only after the mouse has moved, so nothing
          is lost if this never runs. Text fields keep their native I-beam. */}
      <style>{`
        html.has-cursor,
        html.has-cursor *:not(input):not(textarea):not(select):not([contenteditable=""]):not([contenteditable="true"]) {
          cursor: none !important;
        }
      `}</style>

      {/* Ring (follows with a little lag) */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 mix-blend-difference transition-opacity duration-150"
        style={{ willChange: "transform" }}
      >
        <div
          ref={ringInnerRef}
          className="-ml-4 -mt-4 h-8 w-8 rounded-full border-[1.5px] border-white transition-transform duration-200 ease-out"
        />
      </div>

      {/* Dot (exactly on the pointer) */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 mix-blend-difference transition-opacity duration-150"
        style={{ willChange: "transform" }}
      >
        <div
          ref={dotInnerRef}
          className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white transition-transform duration-150 ease-out"
        />
      </div>
    </>
  );
}
