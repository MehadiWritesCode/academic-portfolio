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

// components/shared/ChatWidget.tsx
//
// "Ask AI" chat, styled with the site's own tokens and classes.
//
// Desktop: a floating card, bottom-right.
// Mobile:  a full-screen sheet sized to the *visual* viewport, so the keyboard
//          never crops or pushes the UI up.
//
// Behaviour
//  - Stop button while a reply streams, "Clear chat" to start over
//  - Copy button on every answer; "Email Mehadi" fallback on errors
//  - Conversation survives a page refresh (sessionStorage, this tab only)
//  - Auto-scroll only while you are at the bottom, so you can read upwards
//    without being yanked down by streaming text
//
// Performance
//  - open/close is a CSS opacity + transform transition (no framer-motion)
//  - the open animation only touches opacity and transform, so it runs on the
//    compositor: no layout, no paint, no JS per frame
//  - keyboard sizing writes CSS variables from requestAnimationFrame (no re-render)
//  - streamed text is flushed once per frame; finished messages are memoised
//  - loaded lazily by ChatLoader.tsx, so it never touches first paint
//
// Mount via <ChatLoader /> in app/layout.tsx, next to <Cursor />.

import { memo, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  MessageCircle,
  Square,
  X,
} from "lucide-react";
import { CONTACT_EMAIL, GREETING, SUGGESTIONS } from "@/data/chat.data";

type Msg = { role: "user" | "assistant"; content: string; error?: boolean };

const MAX_CHARS = 500;
const STORE_KEY = "portfolio-chat:v1";

/* ---------- open animation helpers ---------- */

// Content inside the panel fades up a few px, one piece after another.
// Opacity + transform only. The delay applies on open and is 0 on close,
// so closing feels instant. `translate` is listed too, so it also works if
// Tailwind emits the standalone `translate` property (v4).
const rise = (open: boolean) =>
  `transition-[opacity,transform,translate] duration-300 ease-out motion-reduce:transition-none ${
    open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
  }`;
const riseDelay = (open: boolean, ms: number) => ({
  transitionDelay: open ? `${ms}ms` : "0ms",
});

/* ---------- persistence (this tab only) ---------- */

function loadMessages(): Msg[] {
  if (typeof window === "undefined") return [];
  try {
    const data = JSON.parse(sessionStorage.getItem(STORE_KEY) ?? "[]");
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (m): m is Msg =>
          !!m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.length > 0,
      )
      .slice(-20);
  } catch {
    return [];
  }
}

/* ---------- message bubbles ---------- */

/* Make links and emails in the bot's plain-text replies clickable. */
const LINK_RE = /(https?:\/\/[^\s)]*[^\s).,;!?]|[\w.+-]+@[\w-]+\.[\w.-]*\w)/g;

function renderText(text: string) {
  return text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return part;
    const isWeb = part.startsWith("http");
    return (
      <a
        key={i}
        href={isWeb ? part : `mailto:${part}`}
        target={isWeb ? "_blank" : undefined}
        rel="noopener noreferrer"
        className="underline underline-offset-2 break-all hover:opacity-70"
      >
        {part}
      </a>
    );
  });
}

const Bubble = memo(function Bubble({ m }: { m: Msg }) {
  const [copied, setCopied] = useState(false);

  if (m.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[88%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-sm leading-relaxed text-surface">
          {m.content}
        </div>
      </div>
    );
  }

  const copy = () => {
    navigator.clipboard
      ?.writeText(m.content)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => {});
  };

  return (
    <div className="group max-w-[88%]">
      <div
        className={`whitespace-pre-wrap break-words rounded-2xl rounded-bl-md border border-line bg-soft px-4 py-2.5 text-sm leading-relaxed ${
          m.error ? "text-muted" : "text-ink"
        }`}
      >
        {m.content ? (
          renderText(m.content)
        ) : (
          <span
            className="inline-flex items-center gap-1 py-1"
            aria-label="Typing"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-faint animate-pulse" />
            <span className="h-1.5 w-1.5 rounded-full bg-faint animate-pulse [animation-delay:150ms]" />
            <span className="h-1.5 w-1.5 rounded-full bg-faint animate-pulse [animation-delay:300ms]" />
          </span>
        )}
      </div>

      {m.error ? (
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-muted underline-offset-2 hover:text-ink hover:underline"
        >
          Email Mehadi instead
          <ArrowUpRight size={12} strokeWidth={2.25} />
        </a>
      ) : (
        m.content && (
          <button
            type="button"
            onClick={copy}
            aria-label="Copy answer"
            className="mt-1 inline-flex items-center gap-1 rounded-md px-1 py-0.5 text-xs text-faint opacity-0 transition duration-150 hover:text-ink focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
          >
            {copied ? (
              <Check size={12} strokeWidth={2.25} />
            ) : (
              <Copy size={12} strokeWidth={2} />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        )
      )}
    </div>
  );
});

/* ---------- widget ---------- */

export default function ChatWidget({
  defaultOpen = false,
}: {
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const [messages, setMessages] = useState<Msg[]>(loadMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const rafRef = useRef(0);
  const pendingRef = useRef("");
  const stickRef = useRef(true); // is the reader at the bottom?

  // remember the conversation for this tab (never while a reply is streaming)
  useEffect(() => {
    if (loading) return;
    try {
      sessionStorage.setItem(
        STORE_KEY,
        JSON.stringify(messages.filter((m) => !m.error && m.content)),
      );
    } catch {
      /* storage can be blocked: ignore */
    }
  }, [messages, loading]);

  // follow new text, but only while the reader is already at the bottom
  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickRef.current) el.scrollTop = el.scrollHeight;
  }, [messages]);

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  };

  // open / close side effects
  useEffect(() => {
    if (!open) return;

    const isDesktop = window.matchMedia("(min-width: 640px)").matches;

    // start at the latest message
    stickRef.current = true;
    const first = scrollRef.current;
    if (first) first.scrollTop = first.scrollHeight;

    // Desktop: focus the input. Mobile: don't, or the keyboard pops up before
    // the person has even read the greeting.
    if (isDesktop) inputRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    // Mobile: the chat is a full-screen sheet. Pin it to the visual viewport so
    // the on-screen keyboard never covers or crops it, and stop the page
    // behind it from scrolling.
    let teardown = () => {};
    if (!isDesktop) {
      const html = document.documentElement;
      const prevHtml = html.style.overflow;
      const prevBody = document.body.style.overflow;
      html.style.overflow = "hidden";
      document.body.style.overflow = "hidden";

      const el = panelRef.current;
      const vv = window.visualViewport;
      let raf = 0;
      let wantBottom = false;

      const apply = () => {
        if (!el || !vv) return;
        el.style.setProperty("--chat-h", `${Math.round(vv.height)}px`);
        el.style.setProperty("--chat-top", `${Math.round(vv.offsetTop)}px`);
      };
      const schedule = (toBottom: boolean) => {
        wantBottom ||= toBottom;
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          apply();
          if (wantBottom) {
            wantBottom = false;
            const s = scrollRef.current;
            if (s) s.scrollTop = s.scrollHeight;
          }
        });
      };
      const onResize = () => schedule(true); // keyboard opened or closed
      const onVvScroll = () => schedule(false); // iOS shifts the viewport

      apply();
      vv?.addEventListener("resize", onResize);
      vv?.addEventListener("scroll", onVvScroll);

      teardown = () => {
        cancelAnimationFrame(raf);
        vv?.removeEventListener("resize", onResize);
        vv?.removeEventListener("scroll", onVvScroll);
        html.style.overflow = prevHtml;
        document.body.style.overflow = prevBody;
        el?.style.removeProperty("--chat-h");
        el?.style.removeProperty("--chat-top");
      };
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      teardown();
    };
  }, [open]);

  // stop any in-flight reply on unmount
  useEffect(
    () => () => {
      abortRef.current?.abort();
      cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  const setLast = (patch: Msg) =>
    setMessages((prev) => [...prev.slice(0, -1), patch]);

  const cancelStream = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = 0;
    setLoading(false);
  };

  const clearChat = () => {
    cancelStream();
    pendingRef.current = "";
    setMessages([]);
    setInput("");
    stickRef.current = true;
  };

  // stop generating: keep what has arrived so far, drop an empty bubble
  const stop = () => {
    const partial = pendingRef.current;
    cancelStream();
    setMessages((prev) => {
      const last = prev[prev.length - 1];
      if (last?.role !== "assistant" || last.error) return prev;
      const text = partial || last.content;
      return text
        ? [...prev.slice(0, -1), { role: "assistant", content: text }]
        : prev.slice(0, -1);
    });
  };

  const send = async (raw: string) => {
    const content = raw.trim().slice(0, MAX_CHARS);
    if (!content || loading) return;

    // error bubbles are UI only: never send them back to the model
    const outgoing: Msg[] = [
      ...messages.filter((m) => !m.error),
      { role: "user", content },
    ];

    stickRef.current = true;
    setMessages((prev) => [
      ...prev,
      { role: "user", content },
      { role: "assistant", content: "" },
    ]);
    setInput("");
    setLoading(true);

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const stale = () => abortRef.current !== ctrl;

    // at most one state update per frame while text streams in
    const flush = () => {
      rafRef.current = 0;
      if (stale()) return;
      setLast({ role: "assistant", content: pendingRef.current });
    };

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: outgoing }),
        signal: ctrl.signal,
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        throw new Error(
          data?.error ?? "Something went wrong. Please try again.",
        );
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      pendingRef.current = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        pendingRef.current = reply;
        if (!rafRef.current) rafRef.current = requestAnimationFrame(flush);
      }

      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      if (stale()) return;
      if (!reply.trim())
        throw new Error("No reply came back. Please try again.");
      setLast({ role: "assistant", content: reply });
    } catch (err) {
      if (stale() || ctrl.signal.aborted) return;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      setLast({
        role: "assistant",
        error: true,
        content:
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      // a stopped or cleared chat already reset `loading`; don't touch a newer request
      if (!stale()) setLoading(false);
    }
  };

  const hasText = input.trim().length > 0;

  return (
    <>
      {/*
        Panel: always mounted, toggled with opacity/transform only.
        Mobile  = full-screen sheet that slides up from the bottom
                  (sized by --chat-top / --chat-h, the visual viewport)
        Desktop = 390px card that grows out of the launcher, bottom-right

        Opening is slower with a soft ease-out curve; closing is quicker with
        ease-in, so the panel gets out of the way fast.
      */}
      <div
        ref={panelRef}
        role="dialog"
        aria-label="Chat with Mehadi's AI assistant"
        inert={!open}
        className={`card fixed inset-x-0 top-[var(--chat-top,0px)] z-[65] flex h-[var(--chat-h,100dvh)] origin-bottom-right flex-col overflow-hidden !rounded-none !border-0 transition-[opacity,transform,translate,scale,visibility] motion-reduce:transition-none sm:inset-x-auto sm:bottom-[5.5rem] sm:right-6 sm:top-auto sm:z-40 sm:h-[min(560px,calc(100dvh-8rem))] sm:w-[390px] sm:!rounded-2xl sm:!border sm:shadow-[0_8px_24px_-12px_rgba(15,23,42,0.25)] ${
          open
            ? "visible translate-y-0 scale-100 opacity-100 duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            : "invisible opacity-0 duration-150 ease-in max-sm:translate-y-full sm:translate-y-3 sm:scale-95"
        }`}
      >
        {/* header */}
        <div className="flex flex-shrink-0 items-center gap-3 border-b border-line px-4 py-3.5">
          <div className="relative flex-shrink-0">
            <Image
              src="/my_image.jpg"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover object-top ring-1 ring-line"
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-surface bg-ok" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 font-display text-[15px] font-bold leading-tight tracking-tight text-ink">
              <span className="truncate">Ask about Mehadi</span>
              <span className="chip !px-2 !py-0.5 text-[10px] font-semibold">
                AI
              </span>
            </p>
            <p className="mt-0.5 truncate text-xs text-faint">
              Answers come from his portfolio
            </p>
          </div>

          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearChat}
              aria-label="Clear chat"
              className="chip flex-shrink-0 transition duration-150 hover:border-ink/25 hover:bg-surface hover:text-ink"
            >
              Clear
            </button>
          )}

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="icon-btn h-9 w-9 flex-shrink-0"
          >
            <X size={15} strokeWidth={2.25} />
          </button>
        </div>

        {/* messages */}
        <div
          ref={scrollRef}
          onScroll={onScroll}
          className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-surface px-4 py-5"
          aria-live="polite"
        >
          <div
            style={riseDelay(open, 80)}
            className={`max-w-[88%] rounded-2xl rounded-bl-md border border-line bg-soft px-4 py-2.5 text-sm leading-relaxed text-ink ${rise(open)}`}
          >
            {GREETING}
          </div>

          {messages.length === 0 && (
            <div style={riseDelay(open, 160)} className={`pt-2 ${rise(open)}`}>
              <p className="mb-2 text-xs text-faint">Try asking</p>
              <div className="flex flex-col gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5 text-left text-sm text-muted transition duration-150 hover:border-ink/25 hover:bg-soft hover:text-ink active:scale-[0.99]"
                  >
                    {s}
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2}
                      className="flex-shrink-0 text-faint transition-colors group-hover:text-ink"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <Bubble key={i} m={m} />
          ))}
        </div>

        {/* input */}
        <div className="flex-shrink-0 border-t border-line bg-surface px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
          <div className="flex items-center gap-2">
            {/* text-base on mobile: iOS zooms the page if an input is under 16px */}
            <input
              ref={inputRef}
              type="text"
              value={input}
              maxLength={MAX_CHARS}
              enterKeyHint="send"
              autoComplete="off"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Ask a question"
              aria-label="Your question"
              className="field !rounded-full !py-2.5 !text-base sm:!text-sm"
            />
            <button
              type="button"
              onClick={loading ? stop : () => send(input)}
              disabled={!loading && !hasText}
              aria-label={loading ? "Stop generating" : "Send message"}
              className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-ink text-surface transition duration-150 hover:opacity-85 active:scale-[0.96] disabled:pointer-events-none disabled:opacity-40"
            >
              {loading ? (
                <Square size={12} strokeWidth={0} fill="currentColor" />
              ) : (
                <ArrowUp size={16} strokeWidth={2.5} />
              )}
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-faint">
            {input.length > 400
              ? `${input.length}/${MAX_CHARS}`
              : "AI can make mistakes. For anything important, email Mehadi."}
          </p>
        </div>
      </div>

      {/* launcher: pill style matching the "Available for opportunities" badge.
          Chat icon + green "online" dot + "AI" label so it reads as a chatbot.
          Hidden on mobile while the full-screen chat is open (it has its own close button). */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Ask the AI assistant"}
        aria-expanded={open}
        className={`fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink shadow-md outline-none transition duration-150 hover:border-ink/25 hover:bg-soft hover:shadow-lg active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-ink/40 focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:bottom-6 sm:right-6 ${
          open ? "max-sm:hidden" : ""
        }`}
      >
        {open ? (
          <>
            <X size={14} strokeWidth={2.25} className="text-muted" />
            Close
          </>
        ) : (
          <>
            <span className="relative flex-shrink-0">
              <MessageCircle size={16} strokeWidth={2} className="text-ink" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-surface bg-ok" />
            </span>
            Ask my AI
          </>
        )}
      </button>
    </>
  );
}
