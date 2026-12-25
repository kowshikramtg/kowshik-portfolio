import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import { prUrl, type PullRequest } from "@/data/open-source";

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

function Meta({ pr }: { pr: PullRequest }) {
  const verb = pr.state === "merged" ? "Merged" : pr.state === "closed" ? "Closed" : "Opened";
  const date = pr.state === "open" ? pr.opened : pr.ended ?? pr.opened;
  return (
    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground">
      <StatusBadge status={pr.state} />
      <time dateTime={date}>
        {verb} {fmt(date)}
      </time>
      <span aria-hidden="true">·</span>
      <span>{pr.area}</span>
      {pr.program ? (
        <>
          <span aria-hidden="true">·</span>
          <span>{pr.program}</span>
        </>
      ) : null}
    </p>
  );
}

function Link({ pr }: { pr: PullRequest }) {
  return (
    <a
      href={prUrl(pr)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 underline-offset-4 hover:underline"
    >
      <span className="font-semibold">
        {pr.repo}#{pr.number}
      </span>
      <ArrowUpRight className="size-3.5" aria-hidden="true" />
      <span className="sr-only">(opens on GitHub)</span>
    </a>
  );
}

/** Full entry, used for merged work. */
export function PrFeatured({ pr }: { pr: PullRequest }) {
  return (
    <li className="space-y-2 py-5 first:pt-2">
      <Meta pr={pr} />
      <h3 className="text-base leading-snug">
        <Link pr={pr} />
        <span className="ml-2 font-medium text-foreground/90">{pr.title}</span>
      </h3>
      <p className="max-w-[68ch] text-sm leading-relaxed text-foreground/85">
        {pr.summary}
      </p>
      <p className="max-w-[68ch] text-xs leading-relaxed text-muted-foreground">
        {pr.evidence}
        {pr.issue ? ` ${pr.issue.relation} #${pr.issue.number}.` : ""}
      </p>
    </li>
  );
}

/** Quiet entry, used for closed and open PRs. */
export function PrCompact({ pr }: { pr: PullRequest }) {
  return (
    <li className="space-y-1 py-3">
      <Meta pr={pr} />
      <p className="text-sm">
        <Link pr={pr} />
        <span className="ml-2 text-foreground/80">{pr.title}</span>
      </p>
      <p className="max-w-[68ch] text-xs leading-relaxed text-muted-foreground">
        {pr.summary} {pr.evidence}
      </p>
    </li>
  );
}
