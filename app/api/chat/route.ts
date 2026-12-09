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

// app/api/chat/route.ts
//
// POST { messages: [{ role: "user" | "assistant", content: string }] }
// -> streams the assistant's reply back as plain text.
//
// The Groq key lives only here (GROQ_API_KEY in .env.local / Netlify env vars).
// The system prompt is added on the server, so the browser can never replace it.

import { SYSTEM_PROMPT } from "@/data/chat.data";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = process.env.GROQ_MODEL ?? "openai/gpt-oss-20b";

// gpt-oss models "think" before answering, and that thinking counts toward
// max_tokens. Keep the thinking short and leave extra room so the real answer
// is never cut off. Other models (llama, qwen...) need neither.
const IS_REASONING = MODEL.startsWith("openai/gpt-oss");

const MAX_MESSAGES = 10; // history sent to the model
const MAX_CHARS = 500; // per message
const MAX_OUTPUT_TOKENS = IS_REASONING ? 1000 : 400;

// Simple per-IP limit: 8 messages per minute.
// NOTE: in-memory, so on serverless (Vercel) each instance counts on its own.
// It stops casual spam; swap for Upstash Redis if you want a hard limit.
const WINDOW_MS = 60_000;
const LIMIT = 8;
const hits = new Map<string, number[]>();

function isLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > LIMIT;
}

const json = (error: string, status: number) =>
  Response.json({ error }, { status });

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return json("The chat is not set up yet.", 500);

  // On Vercel the visitor's IP is the first entry of x-forwarded-for
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";
  if (isLimited(ip)) {
    return json("Too many messages. Please wait a minute and try again.", 429);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json("Invalid request.", 400);
  }

  const raw = (body as { messages?: unknown })?.messages;
  const messages: ChatMessage[] = (Array.isArray(raw) ? raw : [])
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return json("Send a question to start the chat.", 400);
  }

  let upstream: Response;
  try {
    upstream = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        stream: true,
        temperature: 0.4,
        max_tokens: MAX_OUTPUT_TOKENS,
        ...(IS_REASONING ? { reasoning_effort: "low" } : {}),
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      }),
    });
  } catch {
    return json("Could not reach the assistant. Please try again.", 502);
  }

  if (upstream.status === 429) {
    // free-tier quota used up
    return json(
      "The assistant is busy right now. Please try again shortly, or email Mehadi directly.",
      429,
    );
  }
  if (!upstream.ok || !upstream.body) {
    return json("The assistant had a problem. Please try again.", 502);
  }

  // Groq sends Server-Sent Events; unwrap them into a plain text stream.
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.startsWith("data:")) continue;
            const data = line.slice(5).trim();
            if (!data || data === "[DONE]") continue;
            try {
              const text = JSON.parse(data)?.choices?.[0]?.delta?.content;
              if (text) controller.enqueue(encoder.encode(text));
            } catch {
              /* ignore a partial or malformed chunk */
            }
          }
        }
      } catch {
        /* upstream dropped: just end the stream */
      } finally {
        controller.close();
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
