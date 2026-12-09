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

import { Mail, Send, MapPin } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { pixel, press } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const socials = [
  {
    icon: GithubIcon,
    label: "GitHub",
    handle: "@MehadiWritesCode",
    href: "https://github.com/MehadiWritesCode",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    handle: "Mehadi Hasan",
    href: "https://www.linkedin.com/in/mehadi-hasan-4476b1392/",
  },
  {
    icon: XIcon,
    label: "Twitter / X",
    handle: "@Mehadi_Hasan68",
    href: "https://x.com/Mehadi_Hasan68",
  },
];

// Shared pixel input look: soft frame, turns violet on focus
const fieldClass =
  "block w-full pix-frame pix-soft pix-bv bg-white dark:bg-black px-4 py-3 text-[14px] text-black dark:text-white placeholder:text-black/35 dark:placeholder:text-white/35 outline-none focus:[--pix-c:var(--pix-violet)] focus:[--pix-b:3px]";

const labelClass = `${press.className} block text-[8px] leading-none uppercase text-black/50 dark:text-white/50 mb-3`;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  // Honeypot: real users never see or fill this; bots usually do
  const [trap, setTrap] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    // Bot filled the hidden field: pretend success, send nothing
    if (trap) {
      setStatus("done");
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("https://formspree.io/f/xnjwdlrq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message, _gotcha: trap }),
      });

      if (res.ok) {
        setStatus("done");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      // network failure — don't leave the button stuck on "Sending..."
      setStatus("error");
    }
  }

  return (
    <section className="lg:ml-[240px] pt-20 pb-16 relative overflow-hidden bg-white dark:bg-black">
      {/* Chapter break */}
      <div className="absolute top-0 inset-x-0 h-2 pix-dither pointer-events-none" />

      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Large ghosted number */}
      <span
        className={`${pixel.className} absolute right-8 top-10 font-bold text-[200px] leading-none text-black/[0.025] dark:text-white/[0.04] select-none pointer-events-none hidden lg:block`}
      >
        07
      </span>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10 lg:mb-16">
          <span
            className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[10px] leading-none`}
          >
            STAGE 07
          </span>
          <span
            className={`${press.className} text-[10px] leading-none text-black/45 dark:text-white/45`}
          >
            CONTACT
          </span>
          <div className="flex-1 pix-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* ── Left ── */}
          <div>
            <h2
              className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-black dark:text-white leading-[1.15] mb-6`}
            >
              Let&apos;s build{" "}
              <span className="text-violet-600 dark:text-violet-300 [text-shadow:3px_3px_0_#fcd34d] dark:[text-shadow:3px_3px_0_#b45309]">
                something
              </span>
              <br />
              great together.
            </h2>
            <p className="text-black/50 dark:text-white/50 text-[1.05rem] leading-relaxed mb-10">
              Whether you have a project in mind, want to collaborate, or just
              want to say hi — my inbox is always open.
            </p>

            <Link
              href="mailto:mehedihasan6838@gmail.com"
              className={`${pixel.className} group inline-flex items-center gap-3 mx-[2px] mb-8 max-w-[calc(100%-4px)] px-5 sm:px-7 py-3.5 text-[15px] sm:text-base font-semibold break-all sm:break-normal pix-frame pix-fill pix-dr-amber pix-lift pix-press outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-black`}
            >
              <Mail size={18} strokeWidth={2.5} className="flex-shrink-0" />
              mehedihasan6838@gmail.com
              <Send
                size={14}
                strokeWidth={2.5}
                className="flex-shrink-0 group-hover:translate-x-px group-hover:-translate-y-px"
              />
            </Link>

            <div className="flex items-center gap-2.5 text-black/55 dark:text-white/55 text-sm mb-10">
              <MapPin size={14} strokeWidth={2.5} className="flex-shrink-0" />
              <span>Dhaka, Bangladesh · UTC+6</span>
            </div>

            {/* Social links */}
            <p
              className={`${press.className} text-[10px] leading-none text-violet-600 dark:text-violet-300 mb-5`}
            >
              FIND ME ON
            </p>
            <div className="space-y-4">
              {socials.map(({ icon: Icon, label, handle, href }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 mx-[2px] p-4 pix-frame pix-soft pix-bv pix-hot pix-lift pix-press bg-white dark:bg-black outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 pix-frame pix-soft bg-white dark:bg-black text-black/60 dark:text-white/60 group-hover:bg-violet-600 group-hover:text-white group-hover:[--pix-c:var(--pix-line)]">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`${pixel.className} text-[15px] font-bold leading-none text-black dark:text-white`}
                    >
                      {label}
                    </p>
                    <p className="mt-1.5 text-[12px] text-black/50 dark:text-white/50 truncate">
                      {handle}
                    </p>
                  </div>
                  <PixelSprite
                    name="arrow"
                    size={2}
                    className="ml-auto flex-shrink-0 text-black/25 dark:text-white/25 group-hover:text-violet-600 dark:group-hover:text-violet-300 group-hover:pix-blink"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* ── Right: Form ── */}
          <form
            onSubmit={handleSubmit}
            className="relative mx-[2px] pix-frame pix-bv pix-dr bg-white dark:bg-black p-5 pt-9 sm:p-8 sm:pt-10"
          >
            <span
              className={`${press.className} absolute -top-[9px] left-4 px-2 py-1 bg-amber-300 text-black text-[9px] leading-none`}
            >
              NEW MESSAGE
            </span>

            <h3
              className={`${pixel.className} font-bold text-xl text-black dark:text-white mb-1`}
            >
              Send a message
            </h3>
            <p className="text-black/50 dark:text-white/50 text-sm mb-8">
              I typically reply within 24 hours.
            </p>

            <div className="space-y-6">
              {/* Honeypot (hidden from users and screen readers) */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
              >
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  type="text"
                  name="_gotcha"
                  tabIndex={-1}
                  autoComplete="off"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Name
                </label>
                <div className="mx-[2px]">
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Email
                </label>
                <div className="mx-[2px]">
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message
                </label>
                <div className="mx-[2px]">
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    maxLength={2000}
                    placeholder="Tell me about your project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`${fieldClass} resize-none`}
                  />
                </div>
              </div>

              <div className="mx-[2px]">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`${pixel.className} w-full flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold uppercase tracking-wide pix-frame pix-fill pix-dr-amber pix-lift pix-press outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-black disabled:opacity-60 disabled:pointer-events-none`}
                >
                  {status === "sending" ? (
                    <>
                      Sending
                      <span className="pix-blink">...</span>
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={15} strokeWidth={2.5} />
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite">
                {status === "done" && (
                  <div
                    role="status"
                    className="mx-[2px] flex items-start gap-3 pix-frame [--pix-c:#10b981] bg-emerald-50 dark:bg-emerald-400/10 px-4 py-3"
                  >
                    <PixelSprite
                      name="heart"
                      size={2}
                      className="mt-[3px] flex-shrink-0 text-emerald-600 dark:text-emerald-400"
                    />
                    <div>
                      <p
                        className={`${press.className} text-[8px] leading-none text-emerald-700 dark:text-emerald-300`}
                      >
                        MESSAGE SENT
                      </p>
                      <p className="mt-2 text-sm text-black/70 dark:text-white/70">
                        Thanks! I&apos;ll reply soon.
                      </p>
                    </div>
                  </div>
                )}
                {status === "error" && (
                  <div
                    role="alert"
                    className="mx-[2px] pix-frame [--pix-c:#ef4444] bg-red-50 dark:bg-red-400/10 px-4 py-3"
                  >
                    <p
                      className={`${press.className} text-[8px] leading-none text-red-700 dark:text-red-300`}
                    >
                      GAME OVER
                    </p>
                    <p className="mt-2 text-sm text-black/70 dark:text-white/70">
                      Something went wrong. Try again.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
