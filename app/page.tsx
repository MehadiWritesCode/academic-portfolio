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

// app/page.tsx
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import Sidebar from "@/components/layout/Sidebar";
import Hobbies from "@/components/sections/Hobbies";
import SectionWrapper from "@/ui/SectionWrapper";
import RabbitHoles from "@/components/sections/RabbitHoles";
import Education from "@/components/sections/Education";
import Achievements from "@/components/sections/Achievements";
import { projects } from "@/data/project.data";
import { PROJECTS } from "@/data/project.data.viz";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mehadi Hasan",
    url: "https://mehadi-hasan-cse.netlify.app",
    jobTitle: "Full Stack Developer",
    description: "CSE Student & Full Stack Developer from Bangladesh",
    knowsAbout: [
      "Next.js",
      "React",
      "Node.js",
      "C",
      "C++",
      "Java",
      "Python",
      "PostgreSQL",
      "Supabase",
    ],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Green University of Bangladesh",
      },
    ],
    award: ["Vice Chancellor's Award", "Dean's Award"],

    sameAs: [
      "https://github.com/MehadiWritesCode",
      "https://www.linkedin.com/in/mehadi-hasan-4476b1392/",
      "https://x.com/Mehadi_Hasan68",
    ],
  };

  return (
    <main className="bg-surface text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Sidebar />

      <Hero
        projectCount={projects.length}
        simulationCount={PROJECTS.length}
      />

      <SectionWrapper id="about">
        <About />
      </SectionWrapper>
      <SectionWrapper id="education">
        <Education />
      </SectionWrapper>

      <SectionWrapper id="skills">
        <Skills />
      </SectionWrapper>

      <SectionWrapper id="projects">
        <Projects />
      </SectionWrapper>

      <SectionWrapper id="achievements">
        <Achievements />
      </SectionWrapper>

      <SectionWrapper id="hobbies">
        <Hobbies />
      </SectionWrapper>

      <SectionWrapper id="rabbit-holes">
        <RabbitHoles />
      </SectionWrapper>

      <SectionWrapper id="contact">
        <Contact />
      </SectionWrapper>

      <Footer />
    </main>
  );
}
