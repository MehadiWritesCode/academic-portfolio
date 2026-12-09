<div align="center">

# Mehadi Hasan — Portfolio

**My personal developer portfolio — a pixel-art, retro-game-styled site built with Next.js and Tailwind CSS.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-mehadi--hasan--cse.netlify.app-black?style=for-the-badge&logo=netlify)](https://mehadi-hasan-cse.netlify.app)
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

This is my personal portfolio website where I showcase my projects, skills, and experience as a Full Stack Developer. It has a retro "game" feel (stages, lives, pixel frames, 8-bit fonts) while staying fast, accessible and easy to use.

---

## Features

- Pixel-art design system: pixel frames, dithered chapter breaks, pixel sprites and custom pixel cursors
- Light / dark theme toggle
- Responsive sidebar navigation with scroll spy and a mobile fullscreen menu
- Typewriter role animation on the hero section
- Scroll-reveal animations (respects reduced-motion settings)
- Skills section with a marquee badge strip
- Filterable project cards (Top Picks, Solid Builds, AI & ML, The Rest) with GitHub and live links
- Dedicated case-study page for each featured project (`/projects/[slug]`) with screenshot gallery, table of contents and reading progress bar
- **Private repo modal** — projects marked `private: true` open a "this repo is private, contact me" dialog instead of linking to GitHub
- Contact form powered by [Formspree](https://formspree.io), with a honeypot field and input length limits
- Custom `404` page and `error.tsx` error page, both in the pixel theme
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`)
- Installable PWA (web manifest and icons)
- SEO: OpenGraph, JSON-LD structured data, `sitemap.xml` and `robots.txt`
- A small interactive football pet

---

## Tech Stack

| Layer      | Technology                                                  |
| ---------- | ----------------------------------------------------------- |
| Framework  | Next.js 16 (App Router)                                     |
| Language   | TypeScript                                                  |
| Styling    | Tailwind CSS v4                                             |
| Animation  | Framer Motion                                               |
| Theming    | next-themes                                                 |
| UI         | Radix UI (Tooltip), Lucide React icons                      |
| Fonts      | Pixelify Sans, Press Start 2P, JetBrains Mono (`next/font`) |
| Forms      | Formspree                                                   |
| Images     | `next/image`                                                |
| Deployment | Netlify                                                     |

---

## Sections

- **Hero** — Introduction with typewriter animation and profile photo
- **About** — A bit about me and what I enjoy
- **Skills** — My tech stack with proficiency levels
- **Projects** — Things I have built, with case-study pages
- **Hobbies** — What I do outside of code
- **Rabbit Holes** — Topics I like to go deep on
- **Contact** — Contact form, email and social links

---

## Getting Started

```bash
# install dependencies
npm install

# start the dev server at http://localhost:3000
npm run dev

# production build and run
npm run build
npm run start

# lint
npm run lint
```

---

## Project Structure

```
app/
  page.tsx                 # Home page (all sections)
  projects/[slug]/page.tsx # Project case-study page
  error.tsx                # Runtime error page
  not-found.tsx            # 404 page
  layout.tsx               # Root layout, fonts, metadata
  sitemap.ts, robots.ts, manifest.ts
components/                # Sections and UI pieces (Hero, Projects, Contact, RepoLink, ...)
data/
  project.data.ts          # Project list shown on the home page
  project.details.ts       # Case-study content for each slug
  project.data.viz.ts      # Per-project visuals
ui/                        # Shared animation helpers
utils/                     # Small shared helpers
public/
  projects/<slug>/         # Screenshots: 1.png, 2.png, ... (picked up automatically)
  resume.pdf, icons/, cursors/
```

---

## Adding or Editing a Project

1. Add an entry to `data/project.data.ts` (title, description, tags, `github`, `live`, `cats`, ...).
2. Optional: set `slug` and add matching content in `data/project.details.ts` to get a case-study page.
3. Optional: put numbered screenshots in `public/projects/<slug>/` (`1.png`, `2.png`, ...). They are detected automatically.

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

The GitHub icon on the project card and the "Source" button on the project page will then open a modal asking visitors to get in touch, instead of sending them to a 404 on GitHub.

---

## Contact Form Security

The form posts directly to Formspree, so there is no custom backend. Protection in place:

- Hidden honeypot field (`_gotcha`) that bots tend to fill in
- `maxLength` limits on name (80), email (120) and message (2000)
- Browser-side validation (`required`, `type="email"`)

Recommended in the Formspree dashboard: set **Allowed domains** to the portfolio's domain so the form ID cannot be used from other sites. If spam becomes a problem later, add a CAPTCHA such as Cloudflare Turnstile.

---

## License

Copyright (C) 2026 Md. Mehadi Hasan

This project is licensed under the **GNU General Public License v3.0 or later (GPL-3.0-or-later)**. You are free to use, study, modify and share the code, but any distributed derivative work must also be released under the GPL with its source code available.

See the [LICENSE](./LICENSE) file for the full text.

> The project content (personal info, photos, resume and project screenshots) belongs to Mehadi Hasan and is not covered by the code license.

---

<div align="center">

Made with ❤️ by [Mehadi Hasan](https://github.com/MehadiWritesCode) · Dhaka, Bangladesh 🇧🇩

</div>
