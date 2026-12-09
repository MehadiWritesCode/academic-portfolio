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
import { press } from "../shared/pixel-fonts";

type Item = { id: string; label: string };

/** "On this page" list that highlights the section you are reading. */
export default function TocNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.3;
      let current = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) current = it.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom && items.length) current = items[items.length - 1].id;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="pix-frame pix-soft bg-white dark:bg-black p-5"
    >
      <p
        className={`${press.className} text-[8px] leading-none text-violet-600 dark:text-violet-300 mb-4`}
      >
        ON THIS PAGE
      </p>
      <ul className="grid gap-1">
        {items.map((t) => {
          const on = t.id === active;
          return (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                aria-current={on ? "true" : undefined}
                className={`block border-l-2 pl-3 py-1.5 text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-violet-500 transition-colors ${
                  on
                    ? "border-violet-600 text-violet-700 dark:text-violet-300 font-semibold"
                    : "border-transparent text-black/55 dark:text-white/55 hover:text-black dark:hover:text-white"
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
