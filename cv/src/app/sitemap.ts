import type { MetadataRoute } from "next";
import { RESUME_DATA } from "@/data/resume-data";
import { getAllBlogPosts } from "@/lib/mdx";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = RESUME_DATA.personalWebsiteUrl;
  if (!siteUrl) return [];

  const blogPosts = getAllBlogPosts();
  const latestPost = blogPosts[0]?.date;

  // Only posts hosted on this site; external posts live on their own domains
  const internalPosts = blogPosts.filter((post) => !post.externalUrl);

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: latestPost ? new Date(latestPost) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/research`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/work`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/work/kannada-slm`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/open-source`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    ...["webmind", "hiring-intelligence-engine"].map((slug) => ({
      url: `${siteUrl}/work/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...internalPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
