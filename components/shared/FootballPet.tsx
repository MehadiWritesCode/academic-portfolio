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

// components/FootballPet.tsx
// A pixel football that dribbles along the bottom of the page.
// - tap / click the ball: it pops up, drops and bounces
// - drag + swipe (mouse or touch): the ball follows your finger and flies the way you swipe
// - toggle button (bottom-right) hides it; choice is remembered
// - set SHOW_GOAL = true to bring the goal (and the "kick into the goal" routine) back
// - set IGNORE_REDUCED_MOTION = false to respect the OS "reduce motion" setting

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { press } from "./pixel-fonts";

// false = no goal on screen, the ball just dribbles around (less distracting)
// true  = goal in the bottom-right corner, the ball gets kicked in every few seconds
const SHOW_GOAL = false;

// true  = ball always moves (ignores the OS "reduce motion" setting)
// false = ball respects the OS setting (just sits still)
const IGNORE_REDUCED_MOTION = true;

// ── Football sprite (28x28). D navy patches/outline · C white panel · S light-blue shade · T blue shade
const BALL = [
  "..........DDDDDDDD..........",
  "........DDCCCCCCCCDD........",
  "......DDCCCCCCCCCCCCDD......",
  ".....DCCCCCCCCCCCDCCCCD.....",
  "....DCCDCCCCCCCCCDCCCCCD....",
  "...DCCDDCCCCCCCCCCDCCCCCD...",
  "..DCCDDDCCCCCCCCDDDDCCCCCD..",
  "..DSDDDDDDDDDCCDDDDDDCCCCD..",
  ".DSSDDDCCCCCCCDDDDDDDDDDCCD.",
  ".DSDDDCCCCCCCCDDDDDDDDCCCCD.",
  "DSSDDCCCCCCCCCCDDDDDDDCCCCCD",
  "DSSSDCCCCCCCCCCDDDDDDDCCCCCD",
  "DSSSCCCCCCCCCCCDDDDDDCCCCCCD",
  "DSSSSDCCCCCCCCCDCCDDDCCCCCCD",
  "DSSSSDCCCCCCCCDCCCCCCDCCCCCD",
  "DSSSSSCCCCCCCDCCCCCCCDCCCCCD",
  "DTSSSSDCCCCCDCCCCCCCCDCCCCCD",
  "DSSSSSDDDDCDDCCCCCCCCCDCCCCD",
  ".DTSSSDDDDDDCCCCCCCCCCDCCCD.",
  ".DTTSSDDDDDDCCCCCCCCCCDDCCD.",
  "..DSDDDDDDDDDCCCCCCCCDDDCD..",
  "..DSTDDDDDDDDSCCCCCCCDDCCD..",
  "...DTTTDDDDDDDDSSSSSDDCCD...",
  "....DTTTDDDDSSSSSSSDDCCD....",
  ".....DTTTDSSSSSSSSSSSCD.....",
  "......DDTSTTTSSSSSSSDD......",
  "........DDSTTTTTTSDD........",
  "..........DDDDDDDD..........",
];

// ── Goal sprite (side view, opening on the left). Built in code so the rows always line up.
// K outline · R/W striped posts · N net · M back net
const GC = 26;
const GR = 24;
const stripe = (i: number) => (Math.floor(i / 3) % 2 === 0 ? "R" : "W");
const GOAL = Array.from({ length: GR }, (_, y) =>
  Array.from({ length: GC }, (_, x) => {
    if (y < 3) return y === 1 ? stripe(x) : "K"; // crossbar (red/white stripes)
    if (x < 3) return x === 1 ? stripe(y) : "K"; // front post
    if (x >= GC - 3) return x === GC - 2 ? stripe(y) : "K"; // back post
    if (x >= GC - 9) return (x + y) % 2 === 0 ? "M" : "."; // back net (darker)
    return (x + y) % 2 === 0 ? "N" : "."; // net
  }).join(""),
);

const COLORS: Record<string, string> = {
  // football
  D: "#12103a", // navy (patches + outline)
  C: "#f7faff", // white panel
  S: "#c5d6f0", // light-blue shade
  T: "#8eaedb", // deeper blue shade
  // goal
  K: "#111827",
  R: "#ef4444",
  W: "#ffffff",
  N: "#38bdf8",
  M: "#0284c7",
};

const MOBILE_MAX = 640; // px — below this width the ball (+ goal) shrink

// Sizes in screen px. Mobile is more compact; the ball (BW) must stay a bit
// smaller than the gap under the crossbar (GH - BAR_H) so it can roll in.
// With SHOW_GOAL = false every goal dimension is 0.
function getDims(mobile: boolean) {
  const BP = mobile ? 1.5 : 2; // screen px per ball pixel
  const GP = mobile ? 2.25 : 3; // screen px per goal pixel
  return {
    BP,
    GP,
    BW: BALL[0].length * BP, // ball size (desktop 56px / mobile 42px)
    GW: SHOW_GOAL ? GC * GP : 0, // goal width (78px / 58px)
    GH: SHOW_GOAL ? GR * GP : 0, // goal height (72px / 54px)
    POST_W: SHOW_GOAL ? 3 * GP : 0, // thickness of the back post
    BAR_H: SHOW_GOAL ? 3 * GP : 0, // crossbar thickness
  };
}

const LINES = [
  "kick it!",
  "hire Mehadi ⚽",
  "offside? never.",
  "it works on my machine",
  "npm install patience",
  "git commit -m 'goal'",
  "no bugs here. only features.",
  "ask me about Next.js",
];

function Pixels({
  rows,
  px,
  underlay,
}: {
  rows: string[];
  px: number;
  /** colour painted under every filled pixel so rotation never shows pin-holes */
  underlay?: string;
}) {
  const { paths, base } = useMemo(() => {
    const byColor: Record<string, string> = {};
    let all = "";
    rows.forEach((row, y) => {
      let x = 0;
      while (x < row.length) {
        const ch = row[x];
        if (!COLORS[ch]) {
          x++;
          continue;
        }
        let x2 = x;
        while (x2 < row.length && row[x2] === ch) x2++;
        const seg = `M${x} ${y}h${x2 - x}v1h-${x2 - x}z`;
        byColor[ch] = (byColor[ch] ?? "") + seg;
        all += seg;
        x = x2;
      }
    });
    return { paths: Object.entries(byColor), base: all };
  }, [rows]);

  return (
    <svg
      width={rows[0].length * px}
      height={rows.length * px}
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges"
      style={{ display: "block" }}
      aria-hidden="true"
    >
      {underlay && <path d={base} fill={underlay} />}
      {paths.map(([ch, d]) => (
        <path key={ch} d={d} fill={COLORS[ch]} />
      ))}
    </svg>
  );
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

const GRAV = 1800; // px/s² for a tossed ball
const MAX_V = 2200; // max swipe speed (px/s)

// Layout of the portfolio: the fixed sidebar (lg+) and the fixed top bar (mobile)
// are walls, so the ball bounces off them instead of rolling behind them.
const SIDEBAR_W = 240; // components/Sidebar.tsx → w-[240px]
const TOPBAR_H = 61; // mobile top bar height
const wallLeft = () => (window.innerWidth >= 1024 ? SIDEBAR_W : 0);
const topLimit = () => (window.innerWidth >= 1024 ? 0 : TOPBAR_H);

type Phase = "roll" | "fly" | "wait" | "respawn" | "drag" | "free";

type Drag = {
  active: boolean;
  id: number;
  x0: number;
  y0: number;
  t0: number;
  cx: number;
  cy: number;
  samples: { x: number; y: number; t: number }[];
};

export default function FootballPet() {
  const systemReduce = useReducedMotion();
  const reduce = IGNORE_REDUCED_MOTION ? false : !!systemReduce;

  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [mobile, setMobile] = useState(false);
  const { BP, GP, BW, GW, GH, POST_W, BAR_H } = useMemo(
    () => getDims(mobile),
    [mobile],
  );
  const [bubble, setBubble] = useState<string | null>(null);

  const moverRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLSpanElement>(null);
  const bubbleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lineIdx = useRef(0);
  const dragRef = useRef<Drag>({
    active: false,
    id: -1,
    x0: 0,
    y0: 0,
    t0: 0,
    cx: 0,
    cy: 0,
    samples: [],
  });
  const releaseRef = useRef<{ tap: boolean; vx: number; vy: number } | null>(
    null,
  );

  // remembered on/off choice
  useEffect(() => {
    let on = true;
    try {
      on = localStorage.getItem("football") !== "off";
    } catch {}
    const mq = window.matchMedia(`(max-width: ${MOBILE_MAX - 1}px)`);
    const sync = () => setMobile(mq.matches);
    const id = setTimeout(() => {
      setEnabled(on);
      sync();
    }, 0);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(id);
      mq.removeEventListener("change", sync);
    };
  }, []);

  const toggle = () => {
    setEnabled((v) => {
      const nv = !v;
      try {
        localStorage.setItem("football", nv ? "on" : "off");
      } catch {}
      return nv;
    });
    setBubble(null);
  };

  const say = (text: string, ms = 2200) => {
    setBubble(text);
    if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    bubbleTimer.current = setTimeout(() => setBubble(null), ms);
  };

  const sayNextLine = () => {
    say(LINES[lineIdx.current % LINES.length]);
    lineIdx.current += 1;
  };

  // ── pointer handlers (mouse + touch + pen)
  const onDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduce) {
      sayNextLine();
      return;
    }
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    const t = performance.now();
    dragRef.current = {
      active: true,
      id: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
      t0: t,
      cx: e.clientX,
      cy: e.clientY,
      samples: [{ x: e.clientX, y: e.clientY, t }],
    };
  };

  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d.active || e.pointerId !== d.id) return;
    const t = performance.now();
    d.cx = e.clientX;
    d.cy = e.clientY;
    d.samples.push({ x: e.clientX, y: e.clientY, t });
    while (d.samples.length > 2 && t - d.samples[0].t > 120) d.samples.shift();
  };

  const onUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragRef.current;
    if (!d.active || e.pointerId !== d.id) return;
    d.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
    const t = performance.now();
    const moved = Math.hypot(d.cx - d.x0, d.cy - d.y0);

    // tap / click → pop up and drop
    if (moved < 10 && t - d.t0 < 350) {
      releaseRef.current = { tap: true, vx: 0, vy: 0 };
      sayNextLine();
      return;
    }

    // swipe → fly in the swipe direction
    let vx = 0;
    let vy = 0;
    const s = d.samples;
    const first = s[0];
    const last = s[s.length - 1];
    const dt = (last.t - first.t) / 1000;
    if (dt > 0.01 && t - last.t < 80) {
      vx = clamp((last.x - first.x) / dt, -MAX_V, MAX_V);
      vy = clamp(-(last.y - first.y) / dt, -MAX_V, MAX_V);
    }
    releaseRef.current = { tap: false, vx, vy };
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      releaseRef.current = { tap: true, vx: 0, vy: 0 };
      sayNextLine();
    }
  };

  // ── ball physics loop
  useEffect(() => {
    if (!enabled) return;
    const el = moverRef.current;
    const spin = spinRef.current;
    if (!el || !spin) return;

    const goalLeft = () => window.innerWidth - GW;
    const backStop = () => window.innerWidth - POST_W - BW; // ball's x when touching the back net / screen edge
    const minX = () => (window.innerWidth >= 1024 ? SIDEBAR_W + 16 : 8);
    const roamMax = () =>
      SHOW_GOAL
        ? Math.max(minX() + 40, goalLeft() - BW - 240)
        : Math.max(minX() + 40, window.innerWidth - BW - 16);

    let x = rand(minX(), roamMax());
    let y = 0; // height above the ground
    let vx = 0;
    let vy = 0;
    let g = 0; // gravity of the scripted kick
    let rot = 0;
    let dir: 1 | -1 = 1;
    let offX = 0;
    let offY = 0;
    let phase: Phase = "roll";
    let last = performance.now();
    let until = last + rand(2500, 5000);
    let raf = 0;

    const draw = () => {
      el.style.transform = `translate3d(${x}px,${-y}px,0)`;
      spin.style.transform = `rotate(${rot}deg)`;
    };

    if (reduce) {
      x = backStop() - 6;
      y = 0;
      draw();
      return;
    }
    draw();

    const show = () => {
      el.style.opacity = "1";
      el.style.transition = "";
    };

    const kick = () => {
      // parabola from the ball to a landing spot inside the goal, low enough to pass under the crossbar
      const xLand = goalLeft() + GW * 0.4;
      const xEnter = goalLeft() - BW; // x where the ball's front touches the goal line
      const d = xLand - x;
      const u = clamp((xEnter - x) / d, 0.05, 0.95);
      const H = clamp(10 / (4 * u * (1 - u)), 24, 170);
      const T = 0.65 + d / 1000;
      g = (8 * H) / (T * T);
      vy = (g * T) / 2;
      vx = d / T;
      phase = "fly";
    };

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;

      if (!document.hidden) {
        const drag = dragRef.current;

        // ── user grabbed the ball
        if (drag.active && phase !== "drag") {
          phase = "drag";
          show();
          offX = drag.cx - (x + BW / 2);
          offY = window.innerHeight - drag.cy - (y + BW / 2);
          vx = 0;
          vy = 0;
        }

        if (phase === "drag") {
          if (drag.active) {
            x = clamp(
              drag.cx - offX - BW / 2,
              wallLeft(),
              window.innerWidth - BW,
            );
            y = clamp(
              window.innerHeight - drag.cy - offY - BW / 2,
              0,
              window.innerHeight - topLimit() - BW,
            );
          } else {
            const r = releaseRef.current;
            releaseRef.current = null;
            if (r?.tap) {
              vx = rand(-70, 70);
              vy = 480; // pop up, then drop
            } else if (r) {
              vx = r.vx;
              vy = r.vy;
            }
            phase = "free";
          }
        } else if (releaseRef.current) {
          // quick tap while the ball was rolling / flying / waiting
          const r = releaseRef.current;
          releaseRef.current = null;
          if (r.tap) {
            show();
            if (phase === "roll" || phase === "wait" || phase === "respawn") {
              vx = rand(-70, 70);
            }
            vy = 480;
            phase = "free";
          }
        }

        if (phase === "roll") {
          const SPEED = 70;
          if (x <= minX()) dir = 1;
          else if (x >= roamMax()) dir = -1;
          x += dir * SPEED * dt;
          y = Math.abs(Math.sin(t / 140)) * 4; // little dribble bounce
          rot += ((dir * SPEED * dt) / (BW / 2)) * (180 / Math.PI);
          if (SHOW_GOAL && t >= until && x <= roamMax()) {
            y = 0;
            kick();
          }
        } else if (phase === "fly") {
          x += vx * dt;
          vy -= g * dt;
          y += vy * dt;

          // back net
          const stop = backStop();
          if (x >= stop) {
            x = stop;
            vx = -Math.abs(vx) * 0.3;
          }

          // ground: drop + bounce
          if (y <= 0) {
            y = 0;
            if (vy < 0) {
              vy = -vy * 0.45;
              vx *= 0.6;
              if (vy < 90) vy = 0;
            }
          }

          // rolling friction on the ground
          if (y === 0 && vy === 0) vx *= Math.max(0, 1 - 2.5 * dt);

          rot += ((vx * dt) / (BW / 2)) * (180 / Math.PI);

          if (y === 0 && vy === 0 && Math.abs(vx) < 8 && x >= goalLeft()) {
            phase = "wait";
            until = t + 1900;
            say("GOAL! ⚽", 1800);
          }
        } else if (phase === "free") {
          // tossed / swiped ball: gravity, walls, (crossbar), bounces
          const prevY = y;
          const iw = window.innerWidth;
          const ih = window.innerHeight;
          const gl = goalLeft();
          const barTop = GH;
          const barBot = GH - BAR_H;

          vy -= GRAV * dt;
          x += vx * dt;
          y += vy * dt;

          // left wall (the sidebar on desktop)
          const wl = wallLeft();
          if (x < wl) {
            x = wl;
            vx = Math.abs(vx) * 0.6;
          }

          // crossbar (top of the goal) — only when the goal is shown
          let onBar = false;
          if (SHOW_GOAL && x + BW > gl && y < barTop && y + BW > barBot) {
            if (prevY >= barTop - 1) {
              y = barTop; // lands on top
              if (vy < 0) vy = -vy * 0.45;
              if (vy < 60) vy = 0;
              onBar = true;
            } else if (prevY + BW <= barBot + 1) {
              y = barBot - BW; // hits the underside
              if (vy > 0) vy = -vy * 0.4;
            } else if (vx > 0) {
              x = gl - BW; // hits the front edge
              vx = -vx * 0.5;
            }
          }

          // right limit: back net inside the goal, screen edge above it
          if (SHOW_GOAL && y < barTop - 0.5 && x > backStop()) {
            x = backStop();
            vx = -Math.abs(vx) * 0.35;
          } else if (x > iw - BW) {
            x = iw - BW;
            vx = -Math.abs(vx) * 0.6;
          }

          // ceiling (the top bar on mobile)
          const ceil = ih - topLimit() - BW;
          if (y > ceil) {
            y = ceil;
            vy = -Math.abs(vy) * 0.5;
          }

          // ground bounce
          if (y <= 0) {
            y = 0;
            if (vy < 0) {
              vy = -vy * 0.55;
              vx *= 0.8;
              if (vy < 90) vy = 0;
            }
          }

          // rolling friction
          if ((y === 0 || onBar) && vy === 0) {
            vx *= Math.max(0, 1 - (y === 0 ? 2.2 : 1.2) * dt);
          }

          // balanced on the crossbar: nudge it off
          if (onBar && vy === 0 && Math.abs(vx) < 8) vx = -90;

          rot += ((vx * dt) / (BW / 2)) * (180 / Math.PI);

          // came to rest
          if (y === 0 && vy === 0 && Math.abs(vx) < 8) {
            if (SHOW_GOAL && x >= gl) {
              phase = "wait";
              until = t + 1900;
              say("GOAL! ⚽", 1800);
            } else {
              phase = "roll";
              dir = Math.random() < 0.5 ? -1 : 1;
              until = t + rand(2500, 5000);
            }
          }
        } else if (phase === "wait") {
          if (t >= until) {
            el.style.transition = "opacity .3s";
            el.style.opacity = "0";
            phase = "respawn";
            until = t + 350;
          }
        } else if (phase === "respawn") {
          if (t >= until) {
            x = rand(minX(), roamMax());
            y = 0;
            vx = 0;
            vy = 0;
            dir = Math.random() < 0.5 ? -1 : 1;
            show();
            phase = "roll";
            until = t + rand(2500, 5000);
          }
        }
        draw();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      show();
    };
  }, [enabled, reduce, BW, GW, GH, POST_W, BAR_H]);

  useEffect(
    () => () => {
      if (bubbleTimer.current) clearTimeout(bubbleTimer.current);
    },
    [],
  );

  if (enabled === null) return null;

  return (
    <>
      {enabled && (
        <>
          {/* goal */}
          {SHOW_GOAL && (
            <div
              className="fixed bottom-0 right-0 z-30 pointer-events-none"
              style={{ width: GW, height: GH }}
              aria-hidden="true"
            >
              <Pixels rows={GOAL} px={GP} />
            </div>
          )}

          {/* ball */}
          <div
            ref={moverRef}
            className="fixed bottom-0 left-0 z-[55] pointer-events-none"
            style={{ width: BW, height: BW }}
          >
            {bubble && (
              <div
                role="status"
                className="absolute right-0 bottom-full mb-10 whitespace-nowrap pix-frame pix-soft [--pix-b:1px] bg-white dark:bg-black text-black dark:text-white text-[12px] px-2.5 py-1.5"
              >
                {bubble}
              </div>
            )}
            <button
              type="button"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onKeyDown={onKeyDown}
              onContextMenu={(e) => e.preventDefault()}
              aria-label="Tap to drop the football, or swipe to kick it"
              className="pointer-events-auto block touch-none select-none cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              style={{ width: BW, height: BW, WebkitTouchCallout: "none" }}
            >
              <span
                ref={spinRef}
                className="block pointer-events-none"
                style={{ width: BW, height: BW }}
              >
                <Pixels rows={BALL} px={BP} underlay={COLORS.D} />
              </span>
            </button>
          </div>
        </>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-pressed={enabled}
        style={{ right: GW + 16 }}
        title={enabled ? "Hide the football" : "Bring back the football"}
        className={`${press.className} fixed bottom-3 z-50 pix-frame pix-soft pix-bv pix-hot pix-amber pix-press bg-white dark:bg-black text-black dark:text-white text-[8px] leading-none px-2.5 py-2 outline-none focus-visible:ring-2 focus-visible:ring-violet-500`}
      >
        BALL {enabled ? "ON" : "OFF"}
      </button>
    </>
  );
}
