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

// components/shared/ChatLoader.tsx
//
// Loads the chat in its own chunk, only in the browser and only once the page
// is idle, so it never competes with hydration or the first paint.

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ChatWidget = dynamic(() => import("./ChatWidget"), { ssr: false });

export default function ChatLoader() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const go = () => setReady(true);
    const hasIdle = "requestIdleCallback" in window;
    // plain setTimeout (no `window.`) so TypeScript doesn't narrow `window` to never
    const id = hasIdle
      ? window.requestIdleCallback(go, { timeout: 2000 })
      : setTimeout(go, 1200);
    return () => {
      if (hasIdle) window.cancelIdleCallback(id as number);
      else clearTimeout(id as ReturnType<typeof setTimeout>);
    };
  }, []);

  return ready ? <ChatWidget /> : null;
}
