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

import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { inter, outfit } from "@/components/shared/fonts";
import Cursor from "@/components/shared/Cursor";
import MotionProvider from "@/components/shared/MotionProvider";

import ChatLoader from "../components/shared/ChatLoader";

export const metadata: Metadata = {
  metadataBase: new URL("https://mehadi-hasan.vercel.app"),
  title: {
    default: "Mehadi Hasan | Full Stack Developer",
    template: "%s | Mehadi Hasan",
  },
  description:
    "CSE Student & Full Stack Developer from Bangladesh. Building web apps with Next.js, React, Node.js, Supabase and more.",
  keywords: [
    "Mehadi Hasan",
    "Full Stack Developer",
    "CSE Student",
    "Next.js Developer",
    "React Developer",
    "Bangladesh Developer",
    "Web Developer Bangladesh",
  ],
  authors: [{ name: "Mehadi Hasan", url: "https://mehadi-hasan.vercel.app" }],
  creator: "Mehadi Hasan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mehadi-hasan.vercel.app",
    title: "Mehadi Hasan | Full Stack Developer",
    description: "CSE Student & Full Stack Developer from Bangladesh.",
    siteName: "Mehadi Hasan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mehadi Hasan | Full Stack Developer",
    description: "CSE Student & Full Stack Developer from Bangladesh.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://mehadi-hasan.vercel.app" },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Mehadi Hasan",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>

      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased bg-surface text-ink`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Cursor />
          <ChatLoader />
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
