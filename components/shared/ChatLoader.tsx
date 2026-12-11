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
// Shows the "Ask my AI" button immediately (it is just a button, so it costs
// almost nothing), and loads the real chat in its own chunk:
//  - as soon as the visitor shows interest (hover / focus / touch), or
//  - when the page has finished loading and the browser is idle.
// Clicking before the chat is ready opens it the moment it has loaded.

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle } from "lucide-react";

// Must look exactly like the launcher inside ChatWidget, so swapping between
// the two is invisible.
const LAUNCHER_CLASS =
  "fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink shadow-md outline-none transition duration-150 hover:border-ink/25 hover:bg-soft hover:shadow-lg active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:bottom-6 sm:right-6";

function LauncherContent() {
  return (
    <>
      <span className="relative flex-shrink-0">
        <MessageCircle size={16} strokeWidth={2} className="text-ink" />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-surface bg-ok" />
      </span>
      Ask my AI
    </>
  );
}

// Shown while the chat chunk is downloading, so the button never disappears.
const ChatWidget = dynamic(() => import("./ChatWidget"), {
  ssr: false,
  loading: () => (
    <button
      type="button"
      aria-label="Ask the AI assistant"
      aria-busy="true"
      className={LAUNCHER_CLASS}
    >
      <LauncherContent />
    </button>
  ),
});

export default function ChatLoader() {
  const [ready, setReady] = useState(false);
  const [openFirst, setOpenFirst] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let idleId = 0;
    let timerId: ReturnType<typeof setTimeout> | undefined;

    const go = () => {
      if (!cancelled) setReady(true);
    };

    // Wait for the window `load` event first (hydration, fonts, hero
    // animation are done by then), and only then wait for an idle moment.
    const schedule = () => {
      if (cancelled) return;
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(go, { timeout: 3000 });
      } else {
        timerId = setTimeout(go, 1500);
      }
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  if (ready) return <ChatWidget defaultOpen={openFirst} />;

  const load = () => setReady(true);

  return (
    <button
      type="button"
      aria-label="Ask the AI assistant"
      onPointerEnter={load}
      onFocus={load}
      onTouchStart={load}
      onClick={() => {
        setOpenFirst(true);
        setReady(true);
      }}
      className={LAUNCHER_CLASS}
    >
      <LauncherContent />
    </button>
  );
}
