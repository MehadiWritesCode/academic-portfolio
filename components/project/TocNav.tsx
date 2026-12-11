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

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/** "On this page" list that highlights the section you are reading. */
export default function TocNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    let raf = 0;
    // Look the section elements up once, not on every scroll event.
    const els = items.map((it) => document.getElementById(it.id));

    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.3;
      let current = items[0]?.id ?? "";
      for (let i = 0; i < items.length; i++) {
        const el = els[i];
        if (el && el.getBoundingClientRect().top <= line) current = items[i].id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom && items.length) current = items[items.length - 1].id;
      setActive(current);
    };
    // At most one pass per frame.
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="card p-5">
      <p className="eyebrow mb-4">On this page</p>
      <ul className="grid gap-1">
        {items.map((t) => {
          const on = t.id === active;
          return (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                aria-current={on ? "true" : undefined}
                className={`block border-l-2 pl-3 py-1.5 text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-ink/40 transition-colors ${
                  on
                    ? "border-ink text-ink font-semibold"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {t.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
