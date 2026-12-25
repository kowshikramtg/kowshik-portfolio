import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Row } from "@/data/recognition";

function RowLink({ row }: { row: Row }) {
  if (!row.href) return null;
  const internal = row.href.startsWith("/");
  const cls =
    "inline-flex items-center gap-0.5 text-xs font-medium underline underline-offset-4 hover:no-underline";
  return internal ? (
    <Link href={row.href} className={cls}>
      {row.linkLabel}
    </Link>
  ) : (
    <a href={row.href} target="_blank" rel="noopener noreferrer" className={cls}>
      {row.linkLabel}
      <ArrowUpRight className="size-3" aria-hidden="true" />
    </a>
  );
}

export function RecognitionGroup({
  heading,
  rows,
}: {
  heading: string;
  rows: Row[];
}) {
  return (
    <section aria-label={heading} className="space-y-1.5">
      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider">
        {heading}
      </h3>
      <ul className="divide-y divide-border border-y border-border">
        {rows.map((r) => (
          <li key={r.title} className="space-y-0.5 py-2.5">
            <p className="text-sm font-medium leading-snug">{r.title}</p>
            <p className="text-xs text-muted-foreground">
              {r.org} · {r.date}
            </p>
            <p className="text-xs text-muted-foreground">
              {r.detail}
              {r.note ? <em className="not-italic"> {r.note}</em> : null}
            </p>
            <RowLink row={r} />
          </li>
        ))}
      </ul>
    </section>
  );
}
