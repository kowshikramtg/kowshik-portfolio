import type { Metadata } from "next";
import { RESUME_DATA } from "@/data/resume-data";

const description =
  "Notes on neural networks, optimization and ongoing speech-AI research by Kowshik T G.";

export const metadata: Metadata = {
  title: "AI/ML Research & Technical Exploration",
  description,
  ...(RESUME_DATA.personalWebsiteUrl
    ? { alternates: { canonical: "/research" } }
    : {}),
  openGraph: {
    title: "AI/ML Research & Technical Exploration | Kowshik T G",
    description,
    ...(RESUME_DATA.personalWebsiteUrl ? { url: "/research" } : {}),
    images: [
      { url: "/og-image.svg", width: 1200, height: 630, alt: "Kowshik T G" },
    ],
  },
  twitter: {
    title: "AI/ML Research & Technical Exploration | Kowshik T G",
    description,
    images: ["/og-image.svg"],
  },
};

export default function AIResearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
