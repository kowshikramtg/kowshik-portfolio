import React from "react";
import { getAllBlogPosts } from "@/lib/mdx";
import { BlogIndexUI } from "@/components/blog-index-ui";
import { Metadata } from "next"; // Import Metadata
import { RESUME_DATA } from "@/data/resume-data"; // Import resume data for base URL

export const dynamic = "force-static";

// Add generateMetadata function
export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = RESUME_DATA.personalWebsiteUrl; // Get base URL
  return {
    title: "Blog",
    description:
      "Technical writing by Kowshik T G on machine learning, optimization and speech recognition.",
    keywords: [
      "Kowshik T G",
      "blog",
      "machine learning",
      "optimization",
      "speech recognition",
    ],
    openGraph: {
      title: "Blog | Kowshik T G",
      description:
        "Technical writing on machine learning, optimization and speech recognition.",
      ...(siteUrl ? { url: `${siteUrl}/blog` } : {}),
      siteName: "Kowshik T G",
      images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Kowshik T G" }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Blog | Kowshik T G",
      description:
        "Technical writing on machine learning, optimization and speech recognition.",
      images: ["/og-image.svg"],
    },
    ...(siteUrl ? { alternates: { canonical: `${siteUrl}/blog` } } : {}),
  };
}

export default function BlogPage() {
  const blogPosts = getAllBlogPosts();

  // Pass blog posts data to the client component
  return <BlogIndexUI posts={blogPosts} />;
}
