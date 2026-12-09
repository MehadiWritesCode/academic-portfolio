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

import { Mail, Send, MapPin, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import SectionHeader from "@/ui/SectionHeader";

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
    <section className="section">
      <div className="container-x">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* ── Left ── */}
          <div>
            <SectionHeader
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build something{" "}
                  <span className="text-muted">great together.</span>
                </>
              }
              description="Whether you have a project in mind, want to collaborate, or just want to say hi — my inbox is always open."
              className="mb-10"
            />

            <Link
              href="mailto:mehedihasan6838@gmail.com"
              className="btn-primary group mb-8 max-w-full !px-6 !py-3.5 break-all sm:break-normal"
            >
              <Mail size={17} strokeWidth={2.25} className="flex-shrink-0" />
              mehedihasan6838@gmail.com
              <Send
                size={14}
                strokeWidth={2.25}
                className="flex-shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <div className="flex items-center gap-2.5 text-muted text-sm mb-10">
              <MapPin size={14} strokeWidth={2.25} className="flex-shrink-0" />
              <span>Dhaka, Bangladesh · UTC+6</span>
            </div>

            {/* Social links */}
            <p className="eyebrow mb-4">Find me on</p>
            <div className="space-y-3">
              {socials.map(({ icon: Icon, label, handle, href }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group card card-hover flex items-center gap-4 p-4 outline-none focus-visible:ring-2 focus-visible:ring-ink/40"
                >
                  <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 rounded-full bg-soft text-muted group-hover:bg-ink group-hover:text-surface transition-colors">
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-[15px] font-semibold leading-none text-ink">
                      {label}
                    </p>
                    <p className="mt-1.5 text-[12px] text-faint truncate">
                      {handle}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="ml-auto flex-shrink-0 text-faint group-hover:text-ink transition-colors"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* ── Right: Form ── */}
          <form
            onSubmit={handleSubmit}
            className="card p-6 sm:p-8 shadow-[0_10px_40px_-20px_rgba(15,23,42,0.2)]"
          >
            <h3 className="font-display font-semibold text-xl text-ink mb-1">
              Send a message
            </h3>
            <p className="text-muted text-sm mb-8">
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
                <label htmlFor="contact-name" className="field-label">
                  Name
                </label>
                <div>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="field-label">
                  Email
                </label>
                <div>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <div>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    maxLength={2000}
                    placeholder="Tell me about your project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="field resize-none"
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full !py-3.5"
                >
                  {status === "sending" ? (
                    <>
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={15} strokeWidth={2.25} />
                    </>
                  )}
                </button>
              </div>

              <div aria-live="polite">
                {status === "done" && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-400/30 dark:bg-emerald-400/10 px-4 py-3"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 flex-shrink-0 text-emerald-600 dark:text-emerald-400"
                    />
                    <div>
                      <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                        Message sent
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        Thanks! I&apos;ll reply soon.
                      </p>
                    </div>
                  </div>
                )}
                {status === "error" && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 dark:border-red-400/30 dark:bg-red-400/10 px-4 py-3"
                  >
                    <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                      Couldn&apos;t send
                    </p>
                    <p className="mt-1 text-sm text-muted">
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
