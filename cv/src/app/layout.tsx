import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Inter } from "next/font/google";
import { RESUME_DATA } from "@/data/resume-data";
import { PostHogProvider } from "./providers";

import "./globals.css";
import React from "react";

const siteTitle = `${RESUME_DATA.name} | ${RESUME_DATA.about}`;
const siteBaseUrl = RESUME_DATA.personalWebsiteUrl || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteBaseUrl),
  title: {
    default: siteTitle,
    template: `%s | ${RESUME_DATA.name}`,
  },
  description: RESUME_DATA.summary,
  applicationName: RESUME_DATA.name,
  authors: [
    {
      name: RESUME_DATA.name,
      ...(RESUME_DATA.personalWebsiteUrl
        ? { url: RESUME_DATA.personalWebsiteUrl }
        : {}),
    },
  ],
  creator: RESUME_DATA.name,
  publisher: RESUME_DATA.name,
  keywords: [
    RESUME_DATA.name,
    "AI/ML",
    "Software Engineering",
    "Large Language Models",
    "Agentic AI",
    "Speech AI",
    "Backend Engineering",
    "Open Source",
  ],
  openGraph: {
    title: siteTitle,
    description: RESUME_DATA.summary,
    ...(RESUME_DATA.personalWebsiteUrl ? { url: "/" } : {}),
    siteName: RESUME_DATA.name,
    locale: "en_US",
    type: "profile",
    firstName: "Kowshik",
    lastName: "T G",
    username: "kowshikramtg",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: RESUME_DATA.summary,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <PostHogProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          {children}
          <Analytics />
        </PostHogProvider>
      </body>
    </html>
  );
}
