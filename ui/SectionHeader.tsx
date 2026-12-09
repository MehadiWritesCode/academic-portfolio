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

import type { ReactNode } from "react";

/**
 * Shared heading block for every section:
 * small eyebrow label, big title, optional description and right-side action.
 */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  className = "mb-12",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex items-end justify-between gap-6 ${className}`}>
      <div className="min-w-0">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2 className="h2">{title}</h2>
        {description && (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}
