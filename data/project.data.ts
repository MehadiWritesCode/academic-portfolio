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

/** A real project category (a project can belong to more than one). */
export type Cat = "web" | "ai" | "security" | "graphics";

/** Filter tabs shown above the grid: every category plus "all". */
export type Tab = "all" | Cat;

export type Project = {
  num: string;
  title: string;
  description: string;
  tags: string[];
  github: string;
  /** true → the GitHub icon opens a "this repo is private, contact me" modal instead of linking to GitHub */
  private?: boolean;
  live: string;
  featured: boolean;
  inProgress: boolean;
  cats: Cat[];
  stars?: number;
  /** If set, the card links to /projects/[slug] (needs an entry in project.details.ts) */
  slug?: string;
  /**
   * Display order. Lower number shows first (1 = very top, then 2, 3...).
   * Projects without a priority go to the very bottom.
   * Works inside every tab, so it also controls the order within each category.
   */
  priority?: number;
};

export const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "ai", label: "AI & ML" },
  { key: "security", label: "Security & Systems" },
  { key: "graphics", label: "Graphics & Algorithms" },
];

export const ACCENT_COLORS = [
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
  "#84cc16",
  "#f97316",
];

export const projects: Project[] = [
  {
    num: "01",
    title: "CGCP",
    description:
      "A smart digital platform connecting citizens with government services in Bangladesh, enabling issue reporting, transparency, AI-powered assistance, and real-time public service insights.",
    tags: [
      "Next.js",
      "PostgreSQL",
      "Gemini API",
      "TypeScript",
      "Supabase-OAuth",
      "Supabase",
      "Leaflet.js",
      "OpenStreetMap",
      "image-verification",
      "Chatbot",
    ],
    github:
      "https://github.com/MehadiWritesCode/Citizen-Govt-Connection-Platform",
    private: false,
    live: "https://cgcp-bd.vercel.app",
    featured: true,
    slug: "cgcp",
    inProgress: false,
    cats: ["web", "ai"],
    priority: 1,
  },

  {
    num: "02",
    title: "NetSpy",
    description:
      "Advanced packet capturing, security analysis and traffic monitoring.",
    tags: [
      "Python",
      "Scapy",
      "CustomTkinter",
      "packet-sniffer",
      "traffic-monitor",
      "cyber-security",
      "networking",
    ],
    github: "https://github.com/MehadiWritesCode/NetSpy",
    private: false,
    live: "",
    featured: true,
    slug: "netspy",
    inProgress: false,
    cats: ["security"],
    priority: 1,
  },
  {
    num: "03",
    title: "Robot PathFinder",
    description:
      "Multi-floor A* pathfinding visualizer with elevators & stairs — built with Python & Pygame.",
    tags: ["Python", "Pygame", "A*-algorithm", "heuristic", "bfs"],
    github: "https://github.com/MehadiWritesCode/RobotPathFinder",
    private: false,
    live: "",
    featured: true,
    inProgress: false,
    cats: ["graphics"],
    priority: 2,
  },
  {
    num: "04",
    title: "XONEXA",
    description:
      "Full stack ecommerce website with authentication, product management, and analytics dashboard.",
    tags: [
      "React",
      "PostgreSQL",
      "MongoDB",
      "JavaScript",
      "Supabase-OAuth",
      "Supabase",
      "Vercel",
      "Google-OAuth",
      "Render",
      "REST-API",
      "Express",
      "recharts",
      "bcrypt",
      "JWT",
      "Cloudinary",
      "joi-validation",
    ],
    github: "https://github.com/MehadiWritesCode/xonexa-server",
    live: "https://xonexa-client.vercel.app",
    featured: true,
    inProgress: false,
    cats: ["web"],
  },
  {
    num: "05",
    title: "Space-Viz",
    description:
      "Easy documentation and interactive 3D models of space objects like black holes, nebulae, solar systems, cosmic web structures, and more.",
    tags: ["Next.js", "Three.js", "WebGL shader", "TypeScript"],
    github: "https://github.com/MehadiWritesCode/space-viz",
    private: false,
    live: "https://space-viz.netlify.app",
    featured: true,
    inProgress: false,
    cats: ["graphics"],
  },
  {
    num: "06",
    title: "ShiftC Compiler",
    description:
      "A metamorphic compiler built in C using Flex and Bison that transforms ShiftLang source code through lexical analysis, parsing, AST generation, IR generation, code mutation, and code generation.",
    tags: [
      "C",
      "Compiler",
      "Flex",
      "Bison",
      "Lexer",
      "Parser",
      "AST",
      "IR",
      "Code-Generation",
      "Code-Mutation",
      "CFG",
      "Linux",
      "GCC",
    ],
    github: "https://github.com/MehadiWritesCode/shiftC",
    private: false,
    live: "",
    featured: true,
    slug: "shiftc",
    inProgress: false,
    cats: ["security"],
    priority: 1,
  },

  {
    num: "07",
    title: "World Explore",
    description: "Give primary details of every country in the world",
    tags: ["HTML", "CSS", "JavaScript", "API"],
    github: "https://github.com/MehadiWritesCode/world-explore",
    live: "https://world-explore6838.netlify.app",
    featured: false,
    inProgress: false,
    cats: ["web"],
    stars: 3,
  },
  {
    num: "08",
    title: "GlobeReport",
    description:
      "A BBC-inspired modern news platform built with PHP and Supabase database integration.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "Supabase", "REST-API"],
    github: "https://github.com/MehadiWritesCode/GlobeReport-servert",
    live: "",
    featured: false,
    inProgress: false,
    cats: ["web"],
    stars: 4,
  },
  {
    num: "09",
    title: "Portfolio — Nibir Hasan",
    description:
      "Personal portfolio website designed and developed for a friend.",
    tags: ["HTML", "CSS", "JavaScript", "Netlify"],
    github: "https://github.com/MehadiWritesCode/nibir-hasan-portfolio",
    live: "https://nibir-hasan.netlify.app",
    featured: false,
    inProgress: false,
    cats: ["web"],
    stars: 3,
  },
  {
    num: "10",
    title: "Inventory Management System",
    description:
      "First-semester console-based inventory management system built with C.",
    tags: ["C", "Algorithm", "data-structures", "console-application"],
    github: "https://github.com/MehadiWritesCode/Inventory-Management-System",
    live: "",
    featured: false,
    inProgress: false,
    cats: ["graphics"],
    stars: 4,
  },
  {
    num: "11",
    title: "VaultGuard",
    description:
      "Zero-knowledge, end-to-end encrypted password manager with client-side AES-256 encryption for passwords, notes, and cards.",
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "OAuth",
      "AES-256",
      "crypto-js",
      "Tailwind-CSS",
      "Netlify",
      "RLS",
    ],
    github: "https://github.com/MehadiWritesCode/smart-password-manager",
    private: false,
    live: "https://smart-password-manager.netlify.app/auth/login",
    featured: false,
    inProgress: false,
    cats: ["security"],
  },
  {
    num: "12",
    title: "FeedGuard",
    description:
      "AI-powered Chrome extension that detects clickbait, toxic, and emotionally manipulative content on Facebook in real-time, with a weekly mental health dashboard.",
    tags: [
      "Chrome-Extension",
      "FastAPI",
      "Python",
      "Next.js",
      "TypeScript",
      "Supabase",
      "OAuth",
      "Hugging-Face",
      "transformers",
      "scikit-learn",
      "Tailwind-CSS",
      "recharts",
    ],
    github: "https://github.com/MehadiWritesCode/feed-guard",
    private: false,
    live: "",
    featured: true,
    slug: "feedguard",
    inProgress: false,
    cats: ["ai"],
    priority: 1,
  },

  {
    num: "13",
    title: "NIXBIRD",
    description: "Premium Clothing brand.",
    tags: [
      "Next.js",
      "Tailwind-CSS",
      "TypeScript",
      "Supabase",
      "OAuth",
      "Cloudinary",
      "Resend",
      "Turnstile",
      "PostgreSQL",
      "Vercel",
    ],
    github: "https://github.com/MehadiWritesCode/nixbird",
    private: false,
    live: "https://nixbird.com",
    featured: true,
    slug: "nixbird",
    inProgress: false,
    cats: ["web"],
    priority: 1,
  },

  {
    num: "14",
    title: "Repo-Explainer : Explain This Codebase",
    description:
      "AI-powered GitHub repo analyzer that generates instant architecture overviews, file maps, and step-by-step onboarding guides for any public repository, using a dual LLM provider setup (Groq with Gemini fallback).",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind-CSS",
      "GitHub-API",
      "Groq-API",
      "Gemini-API",
      "LLM",
      "Markdown",
      "Onboarding",
      "PWA",
      "React",
      "Open-Source",
    ],
    github: "https://github.com/MehadiWritesCode/repo-explainer",
    private: false,
    live: "https://repo-explainer.netlify.app",
    featured: true,
    slug: "repo-explainer",
    inProgress: false,
    cats: ["ai"],
    priority: 2,
  },
  {
    num: "15",
    title: "Filmly",
    description:
      "Full-stack movie & TV discovery app with personal watchlists, ratings, and episode tracking — built on Next.js and Supabase, powered by the TMDB API.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind-CSS",
      "Supabase",
      "TMDB-API",
      "Google-Auth",
      "PWA",
      "React",
      "Full-Stack",
      "Responsive-Design",
    ],
    github: "https://github.com/MehadiWritesCode/filmly",
    private: false,
    live: "https://filmlyz.netlify.app",
    featured: true,
    inProgress: false,
    cats: ["web"],
    priority: 3,
  },
  {
    num: "16",
    title: "Keyra",
    description:
      "Zero-knowledge password manager with client-side AES-256-GCM encryption and Argon2id key derivation — features file uploads, trash/recycle, folder organization, and full account management, built on Next.js and Supabase.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind-CSS",
      "Supabase",
      "Google-Auth",
      "Zero-Knowledge-Encryption",
      "AES-256-GCM",
      "Argon2id",
      "Zustand",
      "Full-Stack",
    ],
    github: "https://github.com/MehadiWritesCode/keyra",
    private: false,
    live: "https://keyra-vault.vercel.app",
    featured: true,
    slug: "keyra",
    inProgress: false,
    cats: ["security"],
    priority: 1,
  },

  {
    num: "17",
    title: "Doto",
    description:
      "Smart todo and productivity PWA with task management, subtasks, priorities, tags, push notifications, AI-powered task breakdown, natural language date parsing, habit tracking, and analytics — built with Next.js, TypeScript, Tailwind CSS, and Supabase.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind-CSS",
      "Supabase",
      "PWA",
      "Push-Notifications",
      "AI-Integration",
      "Task-Management",
      "Framer-Motion",
      "Full-Stack",
    ],
    github: "https://github.com/MehadiWritesCode/doto",
    private: false,
    live: "https://smart-doto.vercel.app",
    featured: true,
    inProgress: false,
    cats: ["web", "ai"],
    priority: 2,
  },

  {
    num: "18",
    title: "Snapzen",
    description:
      "Client-side AI background remover and batch image toolkit with transparent PNG exports, image resizing, compression, format conversion, and ZIP downloads — powered by Transformers.js and ONNX Runtime Web, processing images entirely in the browser without a backend.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind-CSS",
      "Transformers.js",
      "ONNX-Runtime",
      "AI",
      "Image-Processing",
      "Batch-Processing",
      "Privacy-First",
      "Full-Stack",
    ],
    github: "https://github.com/MehadiWritesCode/snapzen",
    private: false,
    live: "https://snapzen.vercel.app",
    featured: false,
    inProgress: false,
    cats: ["ai"],
    priority: 2,
  },

  {
    num: "19",
    title: "bgRemove-Model",
    description:
      "AI background remover powered by a fine-tuned BiRefNet segmentation model, served through a FastAPI endpoint that returns transparent PNG cutouts. Model weights are hosted on Hugging Face Hub.",
    tags: [
      "Python",
      "PyTorch",
      "BiRefNet",
      "Computer-Vision",
      "Image-Segmentation",
      "FastAPI",
      "Hugging-Face",
      "Transformers",
      "Pillow",
      "REST-API",
      "Vercel",
    ],
    github: "https://github.com/MehadiWritesCode/bgRemove-Model",
    live: "",
    featured: true,
    inProgress: false,
    cats: ["ai"],
    priority: 2,
  },
  {
    num: "20",
    title: "Website-Uptime-Monitor",
    description:
      "Website and API uptime monitor with per-endpoint check intervals from 1 minute to 30 days, custom status codes, timeouts and keyword checks. Sends Telegram and Discord alerts on downtime and recovery, with a dashboard showing 24h/7d/30d uptime, response-time charts and incident history.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind-CSS",
      "Radix-UI",
      "Recharts",
      "Zod",
      "OAuth",
      "pg_cron",
      "Telegram-Bot",
      "Discord-Webhook",
      "Vercel",
    ],
    github: "https://github.com/MehadiWritesCode/website-uptime-monitor",
    private: false,
    live: "https://mehadi-uptime-monitor.vercel.app",
    featured: true,
    slug: "uptime-monitor",
    inProgress: false,
    cats: ["web", "security"],
    priority: 2,
  },
  {
    num: "21",
    title: "Fair-Fare",
    description:
      "Bangla-first, mobile-friendly web app that checks whether a CNG or bus driver is overcharging you. Pick a start and destination on a map, get the fare allowed by official government rates, and compare it with the driver's ask. It also collects real trip reports from signed-in users, with an admin dashboard for moderation, CSV export and fare-rate management.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Row-Level-Security",
      "Google-OAuth",
      "Tailwind-CSS",
      "Leaflet",
      "OpenStreetMap",
      "OSRM",
      "Photon-Geocoder",
      "Vitest",
      "Vercel",
    ],
    github: "https://github.com/MehadiWritesCode/fair-fare",
    private: false,
    live: "https://rickshaw-bhara.vercel.app",
    featured: true,
    slug: "fair-fare",
    inProgress: false,
    cats: ["web"],
  },
  {
    num: "22",
    title: "Kacher-Dokan",
    description:
      "Bangla/English hyperlocal marketplace that connects neighborhood shops with nearby customers. Shopkeepers register a shop, list products and set their own delivery radius; customers pick a location and see only the shops that can deliver to them on a map. It includes single-shop cart with Cash on Delivery checkout, realtime order tracking, direct messaging with shops, an AI shopping assistant, and an admin panel to approve or reject new shops.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "PostGIS",
      "Row-Level-Security",
      "Realtime",
      "Google-OAuth",
      "Tailwind-CSS",
      "Leaflet",
      "OpenStreetMap",
      "Photon-Geocoder",
      "Groq",
      "Llama-3",
      "Cloudflare-Turnstile",
      "PWA",
    ],
    github: "https://github.com/MehadiWritesCode/kacher-dokan",
    private: false,
    live: "https://kacher-dokan.vercel.app",
    featured: true,
    slug: "kacher-dokan",
    inProgress: false,
    cats: ["web", "ai"],
    priority: 1,
  },
];
