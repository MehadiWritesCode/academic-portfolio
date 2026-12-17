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

// data/project.details.ts
//
// Case-study content for /projects/[slug].
// A page exists for every key here. To add one:
//   1. add `slug: "xyz"` to the project in project.data.ts
//   2. add an entry below with the same key
//
// Screenshots: put image files in /public/projects/<slug>/ and list them in
// `screenshots` (src is relative to /public). Pages without screenshots simply
// skip that section.

export type ProjectDetail = {
  /** One-line pitch under the title */
  tagline: string;
  /** What kind of project this is, e.g. "Full-stack web app" */
  kind: string;
  /** Year / status line */
  status: string;
  /** The problem it solves */
  problem: string;
  /** Short list of what it does */
  features: string[];
  /** Layer → tech */
  stack: { layer: string; tech: string }[];
  /** Numbered steps explaining how it works */
  howItWorks?: string[];
  /** Notable engineering / security decisions */
  decisions?: string[];
  /** Honest list of limits or what is next */
  next?: { title: string; items: string[] };
  screenshots?: { src: string; alt: string; caption: string }[];
  /** Optional diagram text (monospace block) */
  diagram?: string;
};

export const projectDetails: Record<string, ProjectDetail> = {
  keyra: {
    tagline:
      "A zero-knowledge password manager — the server only ever sees encrypted data.",
    kind: "Full-stack web app · PWA",
    status: "Live",
    problem:
      "Most password managers ask you to trust the server. Keyra follows a Bitwarden-style model: your master password never leaves the browser, so even the database admins cannot read your vault.",
    features: [
      "Zero-knowledge encryption — master password never leaves the browser",
      "AES-256-GCM for every vault item, folder name and file attachment",
      "Two-step auth: Google sign-in for identity, a separate master password for the vault",
      "Folders, trash with restore / permanent delete, and JSON vault export",
      "Encrypted file attachments stored in Supabase Storage",
      "Offline support: cached vault in IndexedDB with a queue that syncs when back online",
      "Installable PWA with offline app-shell caching",
    ],
    stack: [
      {
        layer: "Frontend",
        tech: "Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS 4",
      },
      { layer: "Auth", tech: "Supabase Auth (Google OAuth)" },
      {
        layer: "Database",
        tech: "Supabase PostgreSQL with Row Level Security",
      },
      { layer: "Encryption", tech: "Web Crypto API (AES-256-GCM)" },
      { layer: "Key derivation", tech: "Argon2id via hash-wasm (WASM)" },
      {
        layer: "Offline / PWA",
        tech: "IndexedDB (idb), Serwist service worker",
      },
      {
        layer: "State",
        tech: "Zustand (in-memory only — the vault key is never persisted)",
      },
    ],
    howItWorks: [
      "Sign in with Google — this only proves who you are and creates a Supabase session.",
      "Enter your master password — an encryption key is derived from it entirely in your browser.",
      "A random vault key is generated and wrapped (encrypted) with that derived key.",
      "Items, folder names and attachments are encrypted client-side before anything is stored.",
      "The server and database only ever receive encrypted blobs.",
    ],
    decisions: [
      "A wrong master password simply fails decryption — no separate “check password” API call is needed.",
      "Row Level Security ensures each user can only reach their own rows.",
      "The vault key lives only in memory and is dropped when the tab closes.",
    ],
    next: {
      title: "In progress",
      items: ["Import from Chrome / Bitwarden / LastPass"],
    },
  },

  cgcp: {
    tagline:
      "A platform that connects citizens with government services in Bangladesh.",
    kind: "Full-stack web app · AI",
    status: "Live",
    problem:
      "Reporting a local issue to the right authority is slow and opaque. CGCP lets citizens report issues directly, verifies each report with AI, tracks it publicly and routes it through a structured workflow to the right department.",
    features: [
      "Report submission with photo / video evidence, anonymous and emergency options",
      "AI image verification (Google Gemini) checks the media matches the reported category",
      "Real-time status tracking, upvotes on community reports and in-app notifications",
      "AI law chatbot with voice input / output for accessibility",
      "Role-based dashboards for Admin, Police, Urban Local, Fire Service, Health and Education",
      "Public transparency dashboard — no login needed",
      "Interactive map with search, routing, nearby reports and a crime heatmap",
      "Direct 1-to-1 chat between a citizen and department staff",
    ],
    stack: [
      { layer: "Frontend", tech: "Next.js (App Router), TypeScript" },
      { layer: "Styling", tech: "Tailwind CSS, shadcn/ui" },
      {
        layer: "Auth + DB",
        tech: "Supabase (Email + Google OAuth, PostgreSQL, pgvector)",
      },
      {
        layer: "AI",
        tech: "Google Gemini (image verification), Groq Llama 3 (chatbot)",
      },
      { layer: "Maps", tech: "Leaflet.js + React-Leaflet, OpenStreetMap" },
      { layer: "Rate limiting", tech: "Upstash Redis (sliding window)" },
      { layer: "Forms", tech: "React Hook Form + Zod" },
      { layer: "Deployment", tech: "Vercel" },
    ],
    howItWorks: [
      "A citizen submits a report with evidence.",
      "Gemini checks whether the image matches the chosen category and returns a confidence score.",
      "The report is assigned to the right department.",
      "Department staff update the status with notes; the citizen is notified at each change.",
      "Resolved and open reports feed the public statistics dashboard.",
    ],
    decisions: [
      "Law chatbot uses RAG: laws from minlaw.gov.bd are stored as pgvector embeddings and passed to Groq as context.",
      "Server-side Zod validation on all actions; Row Level Security on every Supabase table.",
      "Login is rate limited (5 attempts / 15 min) and protected against credential enumeration.",
      "Role checks happen in middleware, not just in the UI.",
    ],
    next: {
      title: "Known gaps",
      items: [
        "A weather widget is built but not yet mounted to a route.",
        "The exam-results page is referenced but not built yet.",
      ],
    },
  },

  nixbird: {
    tagline:
      "A full-stack fashion e-commerce platform built for the Bangladesh market.",
    kind: "Full-stack e-commerce",
    status: "Live",
    problem:
      "Local fashion shops need more than a catalogue: Cash on Delivery, bKash, district-based shipping, order tracking and tools to run the store. NIXBIRD is a complete storefront and admin dashboard built around those needs.",
    features: [
      "Catalogue routed by department → gender → category → product, with size / colour variants and stock tracking",
      "Cart and wishlist with persisted state",
      "Checkout with saved addresses, COD and bKash (transaction-ID verification)",
      "Coupon system validated through Supabase RPC; shipping fee calculated by district",
      "PDF invoice generation and order-confirmation emails",
      "Admin dashboard: orders, products (Cloudinary upload), categories, users, coupons",
      "Marketing: Meta Pixel + server-side Conversions API, Google Analytics 4, Facebook catalogue feed",
    ],
    stack: [
      { layer: "Framework", tech: "Next.js 16 (App Router), TypeScript 5" },
      {
        layer: "Database + Auth",
        tech: "Supabase (PostgreSQL, magic link + Google OAuth)",
      },
      { layer: "Styling + motion", tech: "Tailwind CSS 4, Framer Motion" },
      { layer: "State", tech: "Zustand, TanStack Query, SWR" },
      { layer: "Media + email", tech: "Cloudinary, Resend" },
      { layer: "Hosting", tech: "Vercel" },
    ],
    decisions: [
      "Cloudflare Turnstile on checkout and auth to stop bots.",
      "Upstash Redis rate limiting on all API routes.",
      "IPQualityScore IP fraud checks on checkout and orders.",
      "Zod validation on every form and API, role-based guard on all admin routes.",
      "Disposable-email blocking at registration.",
    ],
  },

  netspy: {
    tagline: "A real-time network packet sniffer and security analyzer.",
    kind: "Desktop security tool",
    status: "Completed",
    problem:
      "Seeing what your network is actually doing — and spotting data leaks or DNS tunnelling — usually means juggling command-line tools. NetSpy puts live capture, packet inspection and threat detection in one GUI.",
    features: [
      "Live capture from any interface; packets categorised by TCP, UDP, ICMP and ARP with colour-coded logging",
      "Deep packet inspection: layer-by-layer view from Ethernet to application protocols, plus a hex dump",
      "Data leakage detection: any IP sending more than 5 MB is flagged CRITICAL",
      "DNS tunnelling alerts on suspicious spikes in query frequency",
      "Threat dashboard showing LOW / CRITICAL risk for every device",
      "Monitor-mode support for capturing nearby Wi-Fi traffic on compatible hardware",
    ],
    stack: [
      { layer: "Language", tech: "Python 3.10+" },
      { layer: "Packet capture", tech: "Scapy" },
      { layer: "GUI", tech: "CustomTkinter" },
      { layer: "Platform", tech: "Linux (Ubuntu / Kali / Debian)" },
    ],
    next: {
      title: "In development",
      items: ["Basic desktop alert system"],
    },
    screenshots: [
      {
        src: "/projects/netspy/main_dashboard.png",
        alt: "NetSpy main dashboard",
        caption: "Main dashboard",
      },
      {
        src: "/projects/netspy/packet_details.png",
        alt: "NetSpy packet inspection",
        caption: "Packet inspection",
      },
      {
        src: "/projects/netspy/security_analyzer.png",
        alt: "NetSpy security analyzer",
        caption: "Security analyzer",
      },
      {
        src: "/projects/netspy/advance_monitor.png",
        alt: "NetSpy advanced monitor mode",
        caption: "Advanced monitor mode",
      },
    ],
  },

  feedguard: {
    tagline:
      "An AI Chrome extension that warns you about harmful posts on your Facebook feed.",
    kind: "Chrome extension · ML",
    status: "Working · scam detection in progress",
    problem:
      "Scrolling a feed exposes you to clickbait, toxic language, fake news and negative content without any warning. FeedGuard scans posts as you scroll and shows a badge on harmful ones, then gives you a weekly report.",
    features: [
      "Scans Facebook posts in real time and flags harmful ones with a badge inside the feed",
      "Works in English and Bangla — the backend detects the language and picks the right model",
      "Five signals per post: toxicity, clickbait, emotion, sentiment and fake news",
      "Weekly dashboard: posts analysed, harmful count, screen time and mood trend",
      "Google sign-in so data is tied to your account",
    ],
    stack: [
      { layer: "Extension", tech: "JavaScript (Manifest V3)" },
      { layer: "Backend", tech: "Python + FastAPI" },
      { layer: "ML", tech: "HuggingFace Transformers, scikit-learn" },
      { layer: "Database + Auth", tech: "Supabase (Postgres + Google OAuth)" },
      {
        layer: "Dashboard",
        tech: "Next.js 16, TypeScript, Tailwind, Recharts",
      },
    ],
    howItWorks: [
      "The content script collects posts as you scroll and sends them to the FastAPI backend.",
      "The backend checks the script of the text to pick the English or Bangla model.",
      "Each post is scored on toxicity, clickbait, emotion and fake news; sentiment is derived from emotion.",
      "Harmful posts get a warning badge in the feed; sessions are stored for the dashboard.",
    ],
    decisions: [
      "A solo student project: no paid APIs and no GPU — every model runs on CPU with free tools.",
      "Each signal has a separate English and Bangla model.",
    ],
    next: {
      title: "Status",
      items: [
        "Scam detection — in progress (training in Google Colab)",
        "Political bias / echo chamber — planned",
      ],
    },
    screenshots: [
      {
        src: "/projects/feedguard/dashboard.png",
        alt: "FeedGuard dashboard",
        caption: "Dashboard",
      },
      {
        src: "/projects/feedguard/after-analyze.png",
        alt: "FeedGuard recent sessions",
        caption: "Recent sessions after browsing",
      },
      {
        src: "/projects/feedguard/console-analyze.png",
        alt: "FeedGuard analysing a post",
        caption: "A post analysed live",
      },
      {
        src: "/projects/feedguard/terminal-analyze.png",
        alt: "FeedGuard backend logging analysed posts",
        caption: "Backend analysing posts",
      },
    ],
  },

  "fair-fare": {
    tagline:
      "Check whether a CNG or bus driver is overcharging you, using official fare rates.",
    kind: "Full-stack web app · civic tech",
    status: "Live",
    problem:
      "In Dhaka, CNG auto-rickshaws and buses have government-set fares, but passengers have no quick way to check what a trip should cost. Fair Fare lets you pick a start and a destination on a map, shows the allowed fare and compares it with what the driver asked.",
    features: [
      "Fare calculator for CNG, bus and minibus based on official rates stored with effective dates and source links",
      "Place search (Photon) and map tap; the real road route is drawn with OSRM",
      "Driver comparison with a clear verdict: fair, slightly high or overcharged",
      "Trip reports from signed-in users, with location rounded to about 110 m for privacy",
      "Admin dashboard: moderation, CSV export and a form to add new fare rates without touching code",
      "Bangla, mobile-first UI with Bangla numerals; accepts Bangla and English digits",
      "Accessible: keyboard-navigable search, visible focus states, reduced-motion support",
    ],
    stack: [
      {
        layer: "Framework",
        tech: "Next.js (App Router, Cache Components), React, TypeScript",
      },
      { layer: "Styling", tech: "Tailwind CSS, custom CSS design tokens" },
      {
        layer: "Database + Auth",
        tech: "Supabase (Postgres, Row Level Security, Google OAuth)",
      },
      { layer: "Maps", tech: "Leaflet, react-leaflet, OpenStreetMap" },
      { layer: "Geo services", tech: "Photon (geocoding), OSRM (routing)" },
      { layer: "Testing", tech: "Vitest" },
      { layer: "Hosting", tech: "Vercel" },
    ],
    decisions: [
      "Fare rules are database rows, not code: a new gazette rate is a new row with an effective date.",
      "calculateFare is a pure function with unit tests for base distance, minimum fare, waiting charge and invalid input.",
      "Security lives in the database: RLS on every table and an is_admin() check re-verified in every admin server action.",
    ],
    next: {
      title: "Roadmap",
      items: [
        "Installable PWA with offline fare calculation",
        "Fare estimate for rickshaws and vans, trained on community reports",
        "Rate limiting on report submission",
        "More cities and fare areas",
      ],
    },
    diagram: `Browser
  |  pick places (Photon) -> route + distance (OSRM)
  v
Next.js server components -- fare_rules (Supabase) --> calculateFare()
  |                                                         |
  |  reports (RLS: users see only their own)                v
  v                                                 fair fare + verdict
Admin area (is_admin() checked in the DB and every server action)`,
  },

  "uptime-monitor": {
    tagline:
      "A website and API uptime monitor with Telegram and Discord alerts.",
    kind: "Full-stack web app · monitoring",
    status: "Live",
    problem:
      "You want to know when a site goes down — and when it recovers — without false alarms. Add a site, pick the paths to watch, set an interval per endpoint, and get one alert when it fails and one when it is back.",
    features: [
      "Sign in with Google or GitHub; many endpoints per site (GET or HEAD)",
      "Check interval per endpoint, from 1 minute to 30 days",
      "Expected status code, timeout (1–30 s) and optional keyword that must appear in the body",
      "Failure threshold: DOWN only after N failures in a row, so no false alarms",
      "Alerts to Telegram and Discord, sent once on down and once on recovery",
      "Dashboard: 24h / 7d / 30d uptime, average response time, chart and incident history",
    ],
    stack: [
      { layer: "Framework", tech: "Next.js (App Router), React, TypeScript" },
      { layer: "Styling", tech: "Tailwind CSS 4, Radix UI" },
      { layer: "Charts", tech: "Recharts" },
      { layer: "Database + Auth", tech: "Supabase (Postgres, RLS, OAuth)" },
      { layer: "Scheduler", tech: "Supabase pg_cron + pg_net" },
      { layer: "Validation", tech: "Zod" },
      { layer: "Hosting", tech: "Vercel" },
    ],
    howItWorks: [
      "pg_cron calls the app's /api/cron/check route every minute with a secret.",
      "The route finds endpoints whose interval has passed and checks them, 10 at a time.",
      "Results are stored and a state machine decides whether each endpoint is up or down.",
      "When the state really changes, an incident is opened or closed and an alert is sent.",
      "Check history older than 30 days is deleted every night.",
    ],
    decisions: [
      "SSRF protection: localhost, private IP ranges and cloud-metadata addresses are blocked, and re-checked on every redirect.",
      "Row Level Security on every table; users cannot edit status columns, only the checker can.",
      "Cron route is protected by a secret compared in constant time; the service key is used only in server-only code.",
      "Discord alerts can never ping @everyone.",
    ],
    next: {
      title: "Known limitations",
      items: [
        "Only GET and HEAD checks; keyword matching works with GET only.",
        "Alerts use one shared Telegram chat / Discord channel, not one per user.",
        "DNS is resolved before the request, so DNS rebinding is theoretically possible.",
      ],
    },
  },

  shiftc: {
    tagline: "A metamorphic compiler written in C with Flex and Bison.",
    kind: "Systems · compiler",
    status: "Completed",
    problem:
      "A compiler that does more than translate: ShiftC reads programs written in its own language, ShiftLang (.sc), and transforms the code through lexical analysis, parsing, IR generation and code mutation before emitting C.",
    features: [
      "Lexical analysis with Flex and parsing with Bison, building an AST",
      "Intermediate representation with semantic checks and a symbol table",
      "Code mutation: variable renaming and junk-code insertion",
      "C code generation from the AST",
      "Full documentation for every stage in a Z_DOCS folder",
    ],
    stack: [
      { layer: "Language", tech: "C" },
      { layer: "Lexer / parser", tech: "Flex 2.6+, Bison 3.8+" },
      { layer: "Build", tech: "GCC 15+, Make" },
      { layer: "Platform", tech: "Linux" },
    ],
    howItWorks: [
      "Lexer — tokenises the .sc source.",
      "Parser — applies the grammar and builds the AST.",
      "IR — semantic checks and symbol table.",
      "Mutate — renames variables and inserts junk code.",
      "CodeGen — turns the tree back into C code that can be compiled and run.",
    ],
    diagram: `set x = 10
set y = x + 5
if (x > y) {
    print (x)
}`,
    screenshots: [
      {
        src: "/projects/shiftc/input.png",
        alt: "ShiftLang input",
        caption: "Input (.sc)",
      },
      {
        src: "/projects/shiftc/output.png",
        alt: "ShiftC output",
        caption: "Parsing → AST → semantic check → generated C → run",
      },
    ],
  },

  "repo-explainer": {
    tagline:
      "Paste any public GitHub repo and get an architecture overview and onboarding guide.",
    kind: "AI web app · developer tool",
    status: "Live",
    problem:
      "Opening an unfamiliar codebase is slow: where do you even start? Repo-Explainer reads a repository and generates an architecture overview, a file map and a step-by-step onboarding guide.",
    features: [
      "Architecture overview: project type, main components and how they relate",
      "Auto-generated file map of the repository",
      "Onboarding guide: which files to read first, and why",
      "Export the full analysis as Markdown, or copy it to the clipboard",
      "Two LLM providers: tries Groq first and falls back to Gemini automatically",
      "Responsive, installable PWA",
    ],
    stack: [
      { layer: "Framework", tech: "Next.js (App Router), TypeScript" },
      { layer: "Styling", tech: "Tailwind CSS" },
      { layer: "AI", tech: "Groq (Llama 3.3 70B) → Gemini fallback" },
      { layer: "Repo data", tech: "GitHub REST API" },
      { layer: "Rendering", tech: "react-markdown + remark-gfm" },
      { layer: "Hosting", tech: "Netlify" },
    ],
    howItWorks: [
      "You submit a GitHub repository URL.",
      "The app fetches metadata and the file tree through the GitHub API.",
      "Files are filtered and the most relevant ones are prioritised: entry points, configs, core modules.",
      "A repo map is built and sent, with key file contents, to the LLM with a structured prompt.",
      "The formatted result is rendered as Markdown with copy and download options.",
    ],
    decisions: [
      "Very large repos are filtered down to the most relevant files before being sent to the model.",
      "API keys stay server-side and are never exposed to the client.",
    ],
    next: {
      title: "Limits",
      items: ["Only public repositories are supported."],
    },
  },
  "kacher-dokan": {
    tagline:
      "A hyperlocal marketplace where shops set their own delivery radius and customers see only the shops that can reach them.",
    kind: "Marketplace web app · hyperlocal commerce",
    status: "Live",
    problem:
      "Neighborhood shops are where people buy daily essentials, but most have no online presence, and big delivery platforms don't cover every area and charge high commissions. Kacher-Dokan lets a shopkeeper open a shop, list products and decide how far they will deliver, while customers pick a location and instantly see only the shops that can deliver to them.",
    features: [
      "Map discovery: GPS, map pin or place search, showing only shops whose delivery radius covers you",
      "Shopkeeper tools: shop registration with map location and photo, custom delivery radius, opening hours and an open / closed toggle",
      "Product management with images, categories, units, stock count and in / out of stock",
      "Single-shop cart and Cash on Delivery checkout with saved delivery addresses",
      "Order workflow: Accept / Reject → Out for Delivery → Delivered, with live status tracking and cancel while pending",
      "Realtime new-order badge and sound alert for shopkeepers",
      "Direct messaging between customers and shops, with unread counters and per-side chat clearing",
      "AI shopping assistant that finds products and nearby shops in Bangla and English",
      "Admin panel to approve or reject new shops with a review note",
      "Bangla / English switch, light / dark theme, installable PWA",
    ],
    stack: [
      { layer: "Framework", tech: "Next.js (App Router), React, TypeScript" },
      { layer: "Styling", tech: "Tailwind CSS" },
      { layer: "Database", tech: "Supabase PostgreSQL + PostGIS" },
      {
        layer: "Auth & security",
        tech: "Supabase Auth (email + Google), Row-Level-Security, Cloudflare Turnstile",
      },
      { layer: "Realtime", tech: "Supabase Realtime (orders and messages)" },
      { layer: "Maps", tech: "Leaflet, OpenStreetMap, Photon geocoder" },
      { layer: "AI", tech: "Groq (Llama 3.3 70B) with tool calling" },
      { layer: "Storage", tech: "Supabase Storage (shop and product images)" },
      { layer: "Hosting", tech: "Vercel" },
    ],
    howItWorks: [
      "A shopkeeper registers a shop with a map location and delivery radius; an admin reviews and approves it.",
      "A customer shares a location through GPS, a map pin or place search.",
      "A PostGIS query (nearby_shops) returns only approved shops whose delivery radius contains that point, nearest first.",
      "The customer fills a single-shop cart and places the order through a server-side place_order function.",
      "The shop gets a realtime alert, then moves the order through Accept → Out for Delivery → Delivered while the customer watches live.",
      "The AI assistant uses tool calls (search products, list nearby shops, list a shop's products) to answer from real data.",
    ],
    decisions: [
      "Delivery coverage is checked in the database with PostGIS ST_DWithin, both for discovery and again when the order is placed.",
      "Orders go through a security-definer Postgres function that re-checks stock, availability, quantity limits and prices, so the client can never set its own price.",
      "Each order item stores the price at order time, so later price edits don't change past orders.",
      "Row-Level-Security on every table, and a signup hook that blocks disposable email domains.",
      "The AI assistant only answers from tool results and the Groq key stays server-side, with input length limits and rate-limit handling.",
    ],
    next: {
      title: "Next",
      items: [
        "Reviews and ratings",
        "Sales analytics dashboard for shopkeepers",
        "Offline support and push notifications",
      ],
    },
  },
  mysh: {
    tagline:
      "A smart custom shell in pure Bash with command suggestions and job control.",
    kind: "Systems · Linux shell",
    status: "Completed",
    problem:
      "A plain terminal gives little help when you mistype a command or delete the wrong file, and small daily tasks often need separate tools. MySH runs normal Linux commands and adds typo suggestions, safe delete with undo, background jobs and built-in productivity tools in one shell.",
    features: [
      '"Did you mean?" suggestions for mistyped commands (e.g. sysinf → sysinfo)',
      "Background jobs with &, listed with jobs and waited on with fg",
      "Pipes between commands, built on named pipes (mkfifo)",
      "Safe delete: del moves files to a trash folder and undo restores them",
      "System tools: CPU / RAM info, top processes by memory, disk usage bars and most used commands",
      "Daily tools: todo list, notes, expense tracker, countdown timer, calculator, unit converter and password generator",
      "Folder backup to a timestamped .tar.gz archive",
      "Command history with arrow keys, !! and !n, plus a prompt that turns red when a command fails",
    ],
    stack: [
      { layer: "Language", tech: "Bash 4+" },
      { layer: "Text processing", tech: "awk, sed" },
      { layer: "System data", tech: "Linux /proc filesystem, df" },
      {
        layer: "IPC / jobs",
        tech: "Named pipes (mkfifo), background processes, wait",
      },
      { layer: "Storage", tech: "Plain text files in the home directory" },
      { layer: "Platform", tech: "Linux" },
    ],
    howItWorks: [
      "mysh.sh loads the modules from lib/ and shows the welcome banner.",
      "Each input line is trimmed, expanded if it is !! or !n, and saved to history.",
      "A dispatcher matches the first word against the built-in commands.",
      "Anything else is treated as an external command: foreground, background or pipeline.",
      "If the command does not exist, the closest known names are suggested.",
    ],
    decisions: [
      "Split into small modules (UI, suggestions, built-ins, jobs, pipes and more) instead of one large script.",
      "Suggestions use a Levenshtein edit distance written in Bash, with a stricter limit for short words and a prefix-match fallback.",
      "The pipe splitter does not split on a | inside quotes, or on the || operator.",
      "Process information is read directly from /proc.",
    ],
    next: {
      title: "Known limitations",
      items: [
        "Built-in MySH commands cannot be used in pipes or redirected to files.",
        "del does not handle file names that contain spaces.",
      ],
    },
    screenshots: [
      {
        src: "/projects/mysh/1.webp",
        alt: "MySH welcome help menu",
        caption: "Help menu",
      },
      {
        src: "/projects/mysh/2.webp",
        alt: "MySH suggesting a command after a typo",
        caption: "Command suggestion",
      },
      {
        src: "/projects/mysh/3.webp",
        alt: "MySH system information commands",
        caption: "System information",
      },
      {
        src: "/projects/mysh/4.webp",
        alt: "MySH todo, note, expense and timer commands",
        caption: "Productivity tools",
      },
      {
        src: "/projects/mysh/5.webp",
        alt: "MySH background jobs and pipes",
        caption: "Background jobs and pipes",
      },
      {
        src: "/projects/mysh/6.webp",
        alt: "MySH safe delete and undo",
        caption: "Safe delete and undo",
      },
      {
        src: "/projects/mysh/7.webp",
        alt: "MySH calculator, converter and stats",
        caption: "Calculator, converter and stats",
      },
    ],
  },
};
