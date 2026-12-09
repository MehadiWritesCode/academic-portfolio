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

import {
  Pixelify_Sans,
  Press_Start_2P,
  JetBrains_Mono,
} from "next/font/google";

/** Headings, buttons, nav labels */
export const pixel = Pixelify_Sans({
  subsets: ["latin"],
  display: "swap",
});

/** True 8-bit arcade font. Use ONLY for tiny labels (8–10px): STAGE 02, PLAYER 1, LV 9 */
export const press = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

/** Clear, highly legible font for places where the pixel font is hard to read (e.g. project card titles) */
export const clear = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
});
