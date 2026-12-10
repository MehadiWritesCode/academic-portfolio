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

// components/shared/MotionProvider.tsx
//
// Loads framer-motion's animation engine in its own chunk, after the first
// render, instead of shipping it in the main bundle. Components use the tiny
// `m.*` elements; `strict` makes a stray `motion.*` fail loudly in dev.
//
// domMax (not domAnimation) because the sidebar uses `layoutId`.

import { LazyMotion } from "framer-motion";

const loadFeatures = () =>
  import("./motionFeatures").then((mod) => mod.default);

// Start downloading the engine as soon as this module runs in the browser,
// in parallel with hydration, instead of waiting for LazyMotion's own effect.
// (The import is cached, so LazyMotion's later call reuses the same request.)
if (typeof window !== "undefined") void loadFeatures();

export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
