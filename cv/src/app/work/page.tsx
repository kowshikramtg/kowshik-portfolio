import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { MoreWork } from "@/components/more-work";
import { FLAGSHIP, OTHER_PROJECTS } from "@/data/projects";
import { RESUME_DATA } from "@/data/resume-data";

const description =
  "Three flagship projects with dedicated case studies, and further projects with links to their code or live deployments.";

export const metadata: Metadata = {
  title: "All work",
  description,
  ...(RESUME_DATA.personalWebsiteUrl
    ? { alternates: { canonical: "/work" } }
    : {}),
  openGraph: { title: `All work | ${RESUME_DATA.name}`, description },
  twitter: { title: `All work | ${RESUME_DATA.name}`, description },
};

export default function WorkPage() {
  return (
    <main id="main" className="container mx-auto max-w-4xl space-y-12 px-4 pb-32 pt-10 sm:px-6 md:pt-14">
      <SiteNav />
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Engineering
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          All work
        </h1>
        <p className="max-w-[62ch] text-base leading-relaxed text-muted-foreground">
          The three flagship projects first, each with a full case study. Below
          them, smaller projects and team work, each linked to its code or live
          deployment.
        </p>
      </header>

      <section aria-labelledby="flagship-h" className="space-y-2">
        <h2 id="flagship-h" className="text-xl font-bold tracking-tight">
          Flagship projects
        </h2>
        <ol className="divide-y divide-border border-y border-border">
          {FLAGSHIP.map((f) => (
            <li
              key={f.slug}
              className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[13rem_1fr]"
            >
              <div>
                <h3 className="text-sm font-semibold">
                  <Link
                    href={f.page ?? "/work"}
                    className="underline-offset-4 hover:underline"
                  >
                    {f.title}
                  </Link>
                </h3>
                <p className="font-mono text-xs text-muted-foreground">
                  {f.dimension}
                </p>
              </div>
              <div className="min-w-0 space-y-1">
                <p className="font-mono text-xs leading-relaxed text-muted-foreground">
                  {f.summary}
                </p>
                <Link
                  href={f.page ?? "/work"}
                  className="inline-block text-xs font-medium underline underline-offset-4 hover:no-underline"
                >
                  Read the case study
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="more-h" className="space-y-2">
        <h2 id="more-h" className="text-xl font-bold tracking-tight">
          More projects
        </h2>
        <MoreWork projects={OTHER_PROJECTS} />
        <p className="pt-2 text-xs text-muted-foreground">
          Contributions to other people&rsquo;s projects, such as TourEase and
          OneBusAway wayfinder, are on the{" "}
          <Link
            href="/open-source"
            className="underline underline-offset-4 hover:no-underline"
          >
            open-source page
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
