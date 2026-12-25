import type { Metadata } from "next";
import { RESUME_DATA } from "@/data/resume-data";

const description =
  "Accepted IEEE paper, registered copyright and ongoing Kannada speech research by Kowshik T G, with the exact status of each.";

export const metadata: Metadata = {
  title: "Research and intellectual property",
  description,
  ...(RESUME_DATA.personalWebsiteUrl
    ? { alternates: { canonical: "/research" } }
    : {}),
  openGraph: {
    title: "Research and intellectual property | Kowshik T G",
    description,
    ...(RESUME_DATA.personalWebsiteUrl ? { url: "/research" } : {}),
    images: [
      { url: "/og-image.svg", width: 1200, height: 630, alt: "Kowshik T G" },
    ],
  },
  twitter: {
    title: "Research and intellectual property | Kowshik T G",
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
