<div align="center">

# Mehadi Hasan — Portfolio

**My personal developer portfolio — a clean, minimal site with an AI assistant, built with Next.js and Tailwind CSS.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-mehadi--hasan.vercel.app-black?style=for-the-badge&logo=vercel)](https://mehadi-hasan.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)

## 📄 License

[![License: AGPL v3](https://img.shields.io/badge/License-AGPLv3-blue.svg)](https://www.gnu.org/licenses/agpl-3.0)

Copyright © 2026 **Md. Mehadi Hasan**.

Mehadi Hasan — Portfolio is licensed under the [GNU Affero General Public License v3.0](./LICENSE) (AGPL-3.0-only), with additional attribution and naming terms under Section 7 of the AGPL-3.0. See the [NOTICE.md](./NOTICE.md) file for details.

## Created by **Md. Mehadi Hasan**.

</div>

---

## About

This is my personal portfolio website where I showcase my projects, skills, and education as a Full Stack Developer and CSE student from Dhaka, Bangladesh. The design is clean and academic: white and near-black surfaces, one soft grey accent, Inter for text and Outfit for headings. It stays fast, accessible and easy to use.

---

## Features

- Clean design system built on a few CSS tokens (`surface`, `soft`, `ink`, `muted`, `faint`, `line`), with a light / dark theme toggle
- Fixed sidebar navigation on desktop and a fullscreen menu on mobile
- Typewriter role animation on the hero section
- Scroll-reveal animations (respects reduced-motion settings)
- Skills section with a marquee badge strip
- Filterable project cards (All, Web, AI & ML, Security & Systems, Graphics & Algorithms) with GitHub and live links
- Dedicated case-study page for each featured project (`/projects/[slug]`) with screenshot gallery, table of contents and reading progress bar
- **Private repo modal** — projects marked `private: true` open a "this repo is private, contact me" dialog instead of linking to GitHub
- **"Ask AI" assistant** — a small chat that answers visitors' questions about me, my projects, skills and availability (see [AI Assistant](#ai-assistant))
- Contact form powered by [Formspree](https://formspree.io), with a honeypot field and input length limits
- Custom dot-and-ring cursor on mouse devices (hidden on touch devices and when reduced motion is requested)
- Custom `404` page and `error.tsx` error page
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
- Installable PWA (web manifest and icons)
- SEO: OpenGraph, JSON-LD structured data, `sitemap.xml` and `robots.txt`

---

## Tech Stack

| Layer      | Technology                                         |
| ---------- | -------------------------------------------------- |
| Framework  | Next.js 16 (App Router)                            |
| Language   | TypeScript                                         |
| Styling    | Tailwind CSS v4                                    |
| Animation  | Framer Motion                                      |
| Theming    | next-themes                                        |
| Icons      | Lucide React                                       |
| Fonts      | Inter, Outfit (`next/font`)                        |
| Forms      | Formspree                                          |
| AI chat    | Groq API (OpenAI-compatible), `openai/gpt-oss-20b` |
| Images     | `next/image`                                       |
| Deployment | Vercel                                             |

---

## Sections

- **Home** — Introduction with typewriter animation, profile photo and quick stats
- **About** — A bit about me and what I enjoy
- **Education** — Degrees and grades
- **Skills** — My tech stack
- **Projects** — Things I have built, with case-study pages
- **Achievements** — Awards and recognition
- **Hobbies** — What I do outside of code
- **My Rabbit Holes** — Topics I like to go deep on, including interactive simulations
- **Contact** — Contact form, email and social links

---

## Getting Started

```bash
# install dependencies
npm install

# add your environment variables (see below)
cp .env.example .env.local   # or create .env.local by hand

# start the dev server at http://localhost:3000
npm run dev

# production build and run
npm run build
npm run start

# lint
npm run lint
```

### Environment variables

Create a `.env.local` file in the project root. It is git-ignored, so keys never get committed.

```dotenv
# Required for the AI assistant. Get a free key at https://console.groq.com/keys
GROQ_API_KEY=

# Optional. Defaults to openai/gpt-oss-20b
GROQ_MODEL=openai/gpt-oss-20b

# optional: shared rate limit (free Upstash Redis database, REST API)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

Without `GROQ_API_KEY` the site still works; the assistant just replies that chat is not set up.

On Vercel, add the same variables under **Project → Settings → Environment Variables** and redeploy.

---

## AI Assistant

The "Ask AI" button opens a small chat that answers questions about me. It is deliberately simple:

- **No database and no embeddings.** Everything it knows comes from `data/chat.data.ts`, which is sent as part of the system prompt. Projects, education and achievements are read from the same data files the site already uses, so the assistant stays up to date when you edit them.
- **Server-side only.** The browser talks to `app/api/chat/route.ts`, which calls Groq. The API key and the system prompt never reach the client.
- **Guard rails.** The bot is told to answer only from the profile and to say "I don't know" otherwise. The route limits history length, message length and output size, and applies a per-IP rate limit.
- **Light on performance.** The chat is loaded lazily after the page is idle (`ChatLoader.tsx`), streams replies one frame at a time, and opens with a CSS transition.

Only put things in `chat.data.ts` that you are happy for any visitor to read. Never add phone numbers, home addresses, IDs, keys or passwords.

> Without the two `UPSTASH_REDIS_REST_*` variables the rate limit is kept in memory, so on serverless hosting each instance counts separately (it only stops casual spam). Add them (free Upstash Redis database) and the limit is shared across all instances.

---

## Project Structure

```
app/
  page.tsx                 # Home page (all sections)
  projects/[slug]/page.tsx # Project case-study page
  api/chat/route.ts        # AI assistant endpoint (Groq, streaming, rate limit)
  error.tsx                # Runtime error page
  not-found.tsx            # 404 page
  layout.tsx               # Root layout, fonts, metadata
  globals.css              # Design tokens and shared component classes
  sitemap.ts, robots.ts, manifest.ts
components/
  layout/                  # Sidebar, Footer, theme provider and toggle
  sections/                # Hero, About, Education, Skills, Projects, ...
  project/                 # Gallery, repo link modal, TOC, reading progress
  shared/                  # Cursor, ChatWidget, ChatLoader, Reveal, fonts
data/
  project.data.ts          # Project list shown on the home page
  project.details.ts       # Case-study content for each slug
  project.data.viz.ts      # Interactive simulations
  profile.data.ts          # Education and achievements
  chat.data.ts             # What the AI assistant knows
ui/                        # Section header/wrapper and animation helpers
utils/                     # Small shared helpers
public/
  projects/<slug>/         # Screenshots: 1.png, 2.png, ...
  resume.pdf, my_image.jpg, icons/
```

---

## Adding or Editing a Project

1. Add an entry to `data/project.data.ts` (title, description, tags, `github`, `live`, `cats`, ...).
2. Optional: set `slug` and add matching content in `data/project.details.ts` to get a case-study page.
3. Optional: put numbered screenshots in `public/projects/<slug>/` (`1.png`, `2.png`, ...).

The AI assistant picks up new projects automatically.

### Private repositories

If a project's GitHub repository is private, add `private: true` to its entry:

```ts
{
  title: "My Project",
  github: "https://github.com/MehadiWritesCode/my-project",
  private: true, // GitHub button now opens the "private repo, contact me" modal
  // ...
}
```

The GitHub icon on the project card and the "Source" button on the project page will then open a modal asking visitors to get in touch, instead of sending them to a 404 on GitHub. The AI assistant also tells visitors that the repo is private.

---

## Contact Form Security

The form posts directly to Formspree, so there is no custom backend. Protection in place:

- Hidden honeypot field (`_gotcha`) that bots tend to fill in
- `maxLength` limits on name (80), email (120) and message (2000)
- Browser-side validation (`required`, `type="email"`)

Recommended in the Formspree dashboard: set **Allowed domains** to `mehadi-hasan.vercel.app` so the form ID cannot be used from other sites. If spam becomes a problem later, add a CAPTCHA such as Cloudflare Turnstile.

---

## Content and License

The code is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0-only)** with the additional terms in [NOTICE.md](./NOTICE.md). See the [LICENSE](./LICENSE) file for the full text.

> The project content (personal info, photos, resume and project screenshots) belongs to Mehadi Hasan and is not covered by the code license.

---

<div align="center">

Made with ❤️ by [Mehadi Hasan](https://github.com/MehadiWritesCode) · Dhaka, Bangladesh 🇧🇩

</div>
