import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Flagship } from "@/data/projects";

function FlagshipItem({ item }: { item: Flagship }) {
  return (
    <article className="grid gap-x-6 gap-y-3 py-6 first:pt-3 md:grid-cols-[3rem_1fr]">
      <p
        aria-hidden="true"
        className="hidden font-mono text-sm tabular-nums text-muted-foreground md:block"
      >
        {item.index}
      </p>
      <div className="min-w-0 space-y-3">
        <header className="space-y-1.5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-lg font-semibold tracking-tight">
              {item.page ? (
                <Link href={item.page} className="hover:underline">
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </h3>
            <span className="font-mono text-xs text-muted-foreground">
              {item.dimension}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {item.status.map((s) => (
              <StatusBadge key={s} status={s} />
            ))}
          </div>
        </header>

        <p className="font-mono text-sm leading-relaxed text-muted-foreground">
          {item.summary}
        </p>

        <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
          {item.facts.map((f) => (
            <div key={f.label} className="min-w-0">
              <dd className="font-medium tabular-nums">{f.value}</dd>
              <dt className="text-xs leading-snug text-muted-foreground">
                {f.label}
              </dt>
            </div>
          ))}
        </dl>

        <p className="text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">Limit: </span>
          {item.caveat}
        </p>

        <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
          {item.page ? (
            <Link
              href={item.page}
              className="underline underline-offset-4 hover:no-underline"
            >
              Case study
            </Link>
          ) : null}
          <a
            href={item.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 underline underline-offset-4 hover:no-underline"
          >
            Repository
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </p>
      </div>
    </article>
  );
}

export function FlagshipList({ items }: { items: Flagship[] }) {
  return (
    <div className="divide-y divide-border">
      {items.map((item) => (
        <FlagshipItem key={item.slug} item={item} />
      ))}
    </div>
  );
}
