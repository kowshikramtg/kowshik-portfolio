import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { PrCompact, PrFeatured } from "@/components/pr-entry";
import { ExternalLink } from "@/components/case-study";
import {
  OPEN_SOURCE_PROGRAMS,
  PR_COUNTS,
  PULL_REQUESTS,
  prUrl,
} from "@/data/open-source";
import { RESUME_DATA } from "@/data/resume-data";

const description = `${PR_COUNTS.total} pull requests to existing projects: ${PR_COUNTS.merged} merged, ${PR_COUNTS.closed} closed without merging, ${PR_COUNTS.open} open. Each links to the original PR.`;

export const metadata: Metadata = {
  title: "Open-source contributions",
  description,
  ...(RESUME_DATA.personalWebsiteUrl
    ? { alternates: { canonical: "/open-source" } }
    : {}),
  openGraph: {
    title: `Open-source contributions | ${RESUME_DATA.name}`,
    description,
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: "Open source" }],
  },
  twitter: { title: `Open-source contributions | ${RESUME_DATA.name}`, description },
};

const byEnd = (a: { ended?: string; opened: string }, b: { ended?: string; opened: string }) =>
  (b.ended ?? b.opened).localeCompare(a.ended ?? a.opened);

export default function OpenSourcePage() {
  const merged = PULL_REQUESTS.filter((p) => p.state === "merged").sort(byEnd);
  const open = PULL_REQUESTS.filter((p) => p.state === "open");
  const closed = PULL_REQUESTS.filter((p) => p.state === "closed").sort(byEnd);

  return (
    <main id="main" className="container mx-auto max-w-4xl space-y-12 px-4 pb-32 pt-10 sm:px-6 md:pt-14">
      <SiteNav />
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Collaboration
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Open-source contributions
        </h1>
        <p className="max-w-[62ch] text-base leading-relaxed text-muted-foreground">
          Changes to codebases I did not start, reviewed by their maintainers.
          Only merged pull requests count as accepted work; the rest are listed
          below with what happened to them.
        </p>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-y border-border py-4 sm:grid-cols-4">
          {[
            ["Merged", PR_COUNTS.merged],
            ["Open", PR_COUNTS.open],
            ["Closed, not merged", PR_COUNTS.closed],
            ["Repositories", PR_COUNTS.repositories],
          ].map(([label, n]) => (
            <div key={label}>
              <dd className="text-2xl font-semibold tabular-nums">{n}</dd>
              <dt className="text-xs text-muted-foreground">{label}</dt>
            </div>
          ))}
        </dl>
        <p className="text-xs text-muted-foreground">
          Retrieved from the GitHub API on 25 Dec 2026. Source list:{" "}
          <ExternalLink href="https://github.com/pulls?q=is%3Apr+author%3Akowshikramtg">
            all authored PRs
          </ExternalLink>
          .
        </p>
      </header>

      <section aria-labelledby="merged-h" className="space-y-2">
        <h2 id="merged-h" className="text-xl font-bold tracking-tight">
          Merged ({merged.length})
        </h2>
        <ol className="divide-y divide-border border-y border-border">
          {merged.map((pr) => (
            <PrFeatured key={pr.repo + pr.number} pr={pr} />
          ))}
        </ol>
      </section>

      <section aria-labelledby="programs-h" className="space-y-3">
        <h2 id="programs-h" className="text-xl font-bold tracking-tight">
          Programmes
        </h2>
        <p className="max-w-[62ch] text-sm text-muted-foreground">
          Participation is shown by what maintainers recorded on merged work,
          not by enrolment.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {OPEN_SOURCE_PROGRAMS.map((p) => (
            <li key={p.name} className="space-y-1.5 border border-border p-3">
              <p className="font-semibold">{p.name}</p>
              <p className="text-sm text-muted-foreground">{p.detail}</p>
              <p className="flex flex-wrap gap-x-3 text-xs">
                {p.evidence.map((n) => (
                  <a
                    key={n}
                    href={prUrl({ repo: p.repo, number: n })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:no-underline"
                  >
                    {p.repo}#{n}
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {open.length > 0 && (
        <section aria-labelledby="open-h" className="space-y-1">
          <h2 id="open-h" className="text-xl font-bold tracking-tight">
            Open ({open.length})
          </h2>
          <ul className="divide-y divide-border border-y border-border">
            {open.map((pr) => (
              <PrCompact key={pr.repo + pr.number} pr={pr} />
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="closed-h" className="space-y-1">
        <h2 id="closed-h" className="text-xl font-bold tracking-tight">
          Closed, not merged ({closed.length})
        </h2>
        <p className="max-w-[62ch] pb-1 text-sm text-muted-foreground">
          Shown for completeness. These were not accepted and are not counted
          above.
        </p>
        <ul className="divide-y divide-border border-y border-border">
          {closed.map((pr) => (
            <PrCompact key={pr.repo + pr.number} pr={pr} />
          ))}
        </ul>
      </section>
    </main>
  );
}
