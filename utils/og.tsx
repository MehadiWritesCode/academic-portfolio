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

// utils/og.tsx
//
// The 1200x630 link-preview card (WhatsApp, LinkedIn, X, Slack...), drawn with
// the site's own colours. Used by app/opengraph-image.tsx and app/twitter-image.tsx.

import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import path from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

const INK = "#111418";
const MUTED = "#5b6470";
const FAINT = "#8b94a1";
const LINE = "#e4e7ec";
const SOFT = "#f5f6f8";
const OK = "#10b981";

export function renderOg() {
  const photo = readFileSync(path.join(process.cwd(), "public", "my_image.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "70px 90px",
          background: `radial-gradient(60% 70% at 78% 48%, ${SOFT}, #ffffff)`,
          color: INK,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              gap: 12,
              padding: "10px 22px",
              border: `1px solid ${LINE}`,
              borderRadius: 999,
              background: "#ffffff",
              fontSize: 22,
              color: MUTED,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                background: OK,
              }}
            />
            Available for opportunities
          </div>

          <div
            style={{
              marginTop: 34,
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.05,
            }}
          >
            Mehadi Hasan
          </div>
          <div style={{ marginTop: 14, fontSize: 44, color: MUTED }}>
            Full Stack Developer
          </div>
          <div
            style={{
              marginTop: 26,
              fontSize: 28,
              lineHeight: 1.45,
              color: MUTED,
            }}
          >
            CSE student from Dhaka, Bangladesh. Building clean, fast web apps
            with Next.js, React and Node.js.
          </div>
          <div style={{ marginTop: 40, fontSize: 24, color: FAINT }}>
            mehadi-hasan-cse.netlify.app
          </div>
        </div>

        {/* radius sits on the <img> itself: satori does not clip children */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={340}
          height={340}
          style={{
            width: 340,
            height: 340,
            borderRadius: 999,
            border: "6px solid #ffffff",
            boxShadow: `0 0 0 1px ${LINE}`,
            objectFit: "cover",
            objectPosition: "top",
          }}
        />
      </div>
    ),
    { ...OG_SIZE },
  );
}
