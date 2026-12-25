import React from "react";
import { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { ArticleList } from "@/components/article-list";
import { MEDIUM_URL, WRITING_CHECKED } from "@/data/writing";
import { RESUME_DATA } from "@/data/resume-data";

export const dynamic = "force-static";

const description =
  "Technical writing by Kowshik T G on machine learning, optimization, speech recognition and sentence embeddings.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  openGraph: {
    title: `Writing | ${RESUME_DATA.name}`,
    description,
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: RESUME_DATA.name }],
  },
  twitter: { title: `Writing | ${RESUME_DATA.name}`, description },
};

export default function BlogPage() {
  return (
    <main id="main" className="container mx-auto max-w-4xl space-y-8 px-4 pb-32 pt-10 sm:px-6 md:pt-14">
      <SiteNav />
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Writing
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Technical writing
        </h1>
        <p className="max-w-[62ch] text-base leading-relaxed text-muted-foreground">
          Articles on how models work and what building with them teaches.
          Ordered by public claps, then responses, then date.
        </p>
      </header>
      <ArticleList />
      <p className="max-w-[68ch] text-xs leading-relaxed text-muted-foreground">
        Claps and responses are the public Medium counts read on{" "}
        {new Date(`${WRITING_CHECKED}T00:00:00Z`).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "UTC",
        })}
        . Views and readers are visible only in the author&rsquo;s Medium
        dashboard, so they are not shown or estimated. The order is a simple
        sort, not a Medium score.{" "}
        <a
          href={MEDIUM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 font-medium text-foreground underline underline-offset-4 hover:no-underline"
        >
          All writing on Medium
          <ArrowUpRight className="size-3" aria-hidden="true" />
        </a>
      </p>
    </main>
  );
}
