import type { MetadataRoute } from "next";
import { RESUME_DATA } from "@/data/resume-data";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = RESUME_DATA.personalWebsiteUrl;

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    ...(siteUrl
      ? { sitemap: `${siteUrl}/sitemap.xml`, host: siteUrl }
      : {}),
  };
}
