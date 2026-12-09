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

import Link from "next/link";
import { Mail, MapPin, ArrowUp } from "lucide-react";

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Hobbies", href: "#hobbies" },
  { label: "Rabbit Holes", href: "#rabbit-holes" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    icon: GithubIcon,
    href: "https://github.com/MehadiWritesCode",
    label: "GitHub",
  },
  {
    icon: LinkedinIcon,
    href: "https://www.linkedin.com/in/mehadi-hasan-4476b1392/",
    label: "LinkedIn",
  },
  { icon: XIcon, href: "https://x.com/Mehadi_Hasan68", label: "X / Twitter" },
];

const linkClass =
  "inline-flex items-center gap-2 text-[14px] text-muted hover:text-ink transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ink/40";

const SOURCE_URL = "https://github.com/MehadiWritesCode/mehadi.hasan.cse";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="lg:ml-[240px] relative bg-soft border-t border-line">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-16 pt-16 pb-9">
        <div className="grid md:grid-cols-[1.3fr_1fr_1fr] gap-10 md:gap-8">
          {/* Brand */}
          <div>
            <p className="font-display font-bold text-[22px] text-ink mb-3 leading-none">
              Mehadi Hasan
            </p>
            <p className="text-muted text-[14px] leading-relaxed max-w-xs mb-5">
              Full-stack developer building clean, fast, and user-focused web
              apps from Dhaka, Bangladesh.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="icon-btn w-9 h-9"
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow mb-5">Get in touch</p>
            <div className="space-y-3">
              <Link
                href="mailto:mehadi.hasan.engr@gmail.com"
                className="flex items-center gap-2.5 text-[13px] text-muted hover:text-ink transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
              >
                <Mail size={14} strokeWidth={2.5} className="flex-shrink-0" />
                <span className="truncate">mehadi.hasan.engr@gmail.com</span>
              </Link>
              <div className="flex items-center gap-2.5 text-[13px] text-muted">
                <MapPin size={14} strokeWidth={2.5} className="flex-shrink-0" />
                Dhaka, Bangladesh · UTC+6
              </div>
              <div className="flex items-center gap-2.5 pt-1">
                <span className="w-2 h-2 rounded-full bg-ok animate-pulse flex-shrink-0" />
                <span className="text-[13px] text-muted">
                  Available for opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-line my-8" />

        {/* Bottom bar */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-5">
          <p className="text-[13px] text-faint text-center sm:text-left">
            © {year} Md. Mehadi Hasan. Built with Next.js &amp; Tailwind CSS.{" "}
            <Link
              href={SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ink"
            >
              Source (AGPL-3.0)
            </Link>
          </p>
          <Link
            href="#home"
            className="icon-btn gap-2 px-4 py-2 text-xs font-medium"
          >
            <ArrowUp size={12} strokeWidth={2.5} />
            Back to top
          </Link>
        </div>
      </div>
    </footer>
  );
}
