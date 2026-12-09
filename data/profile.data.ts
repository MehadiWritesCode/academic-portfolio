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

// data/profile.data.ts
//
// Education + achievements shown on the home page.
// Optional fields (marked `?`) are simply hidden when left out.

const UNIVERSITY = "Green University of Bangladesh";

export type EducationItem = {
  institution: string;
  degree: string;
  period?: string; // e.g. "2022 — 2024" (hidden when omitted)
  status: string; // e.g. "Currently studying"
  gradeLabel?: "CGPA" | "GPA";
  grade?: string; // 
  coursework?: string[];
};

export type AchievementItem = {
  title: string;
  issuer: string;
  year?: string; // e.g. "2025"
  description?: string; // one short line: what it was awarded for
};

// Latest first.
export const education: EducationItem[] = [
  {
    institution: UNIVERSITY,
    degree: "B.Sc. in Computer Science & Engineering",
    // period: "2024 — Present", 
    status: "Currently studying",
    gradeLabel: "CGPA",
    grade: ".... / 4.00",
    // coursework: ["Data Structures", "Algorithms", "Database Systems"],
  },
  {
    institution: "Cantonment College, Jessore",
    degree: "Higher Secondary Certificate (HSC)",
    // period: "2020 — 2022", 
    status: "Completed",
    gradeLabel: "GPA",
    grade: "4.92 / 5.00",
  },
  {
    institution: "Chandipur Secondary School",
    degree: "Secondary School Certificate (SSC)",
    // period: "2018 — 2020", 
    status: "Completed",
    gradeLabel: "GPA",
    grade: "5.00 / 5.00",
  },
];

export const achievements: AchievementItem[] = [
  {
    title: "Vice Chancellor's Award",
    issuer: UNIVERSITY,
    // year: "2025",
    // description: "Awarded for ...",
  },
  {
    title: "Dean's Award",
    issuer: UNIVERSITY,
    // year: "2025",
    // description: "Awarded for ...",
  },
];
