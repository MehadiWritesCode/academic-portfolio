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

// utils/imageSize.ts
//
// Server-only. Reads an image file's pixel size straight from its header
// (webp, png, jpeg, gif), so no extra package and no hand-written width/height
// list that can go stale: drop a new image into /public/projects/<slug>/ and
// the gallery already knows its size.
//
// Why it matters: next/image needs width + height so the browser reserves the
// right amount of space before the file loads (no layout shift).

import fs from "node:fs";

export type ImageSize = { width: number; height: number };

function webp(b: Buffer): ImageSize | null {
  if (b.length < 30) return null;
  if (b.toString("ascii", 0, 4) !== "RIFF") return null;
  if (b.toString("ascii", 8, 12) !== "WEBP") return null;

  const kind = b.toString("ascii", 12, 16);
  if (kind === "VP8 ") {
    // lossy: 14-bit width/height after the start code
    return {
      width: b.readUInt16LE(26) & 0x3fff,
      height: b.readUInt16LE(28) & 0x3fff,
    };
  }
  if (kind === "VP8L") {
    // lossless: 14-bit width-1 / height-1 packed in 4 bytes
    return {
      width: 1 + (b[21] | ((b[22] & 0x3f) << 8)),
      height: 1 + ((b[22] >> 6) | (b[23] << 2) | ((b[24] & 0x0f) << 10)),
    };
  }
  if (kind === "VP8X") {
    // extended: 24-bit width-1 / height-1
    return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
  }
  return null;
}

function png(b: Buffer): ImageSize | null {
  if (b.length < 24 || b.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}

function gif(b: Buffer): ImageSize | null {
  if (b.length < 10 || b.toString("ascii", 0, 3) !== "GIF") return null;
  return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) };
}

function jpeg(b: Buffer): ImageSize | null {
  if (b.length < 4 || b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    // SOF0..SOF15 hold the size (except DHT, JPG, DAC)
    if (
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc
    ) {
      return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

/** Pixel size of an image file, or null if it can't be read (e.g. avif). */
export function getImageSize(file: string): ImageSize | null {
  try {
    const b = fs.readFileSync(file);
    const s = webp(b) ?? png(b) ?? jpeg(b) ?? gif(b);
    return s && s.width > 0 && s.height > 0 ? s : null;
  } catch {
    return null;
  }
}
