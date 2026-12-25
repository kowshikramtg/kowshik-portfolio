import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Status } from "@/lib/status";
import { cn } from "@/lib/utils";

interface HeaderProps {
  eyebrow: string;
  title: string;
  lede: string;
  status: Status[];
  meta: { label: string; value: ReactNode }[];
  toc: { id: string; label: string }[];
}

export function CaseStudyHeader({
  eyebrow,
  title,
  lede,
  status,
  meta,
  toc,
}: HeaderProps) {
  return (
    <header className="space-y-5">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        Selected work
      </Link>
      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {eyebrow}
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-[62ch] text-pretty text-base leading-relaxed text-muted-foreground">
          {lede}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {status.map((s) => (
            <StatusBadge key={s} status={s} />
          ))}
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-y border-border py-4 text-sm sm:grid-cols-4">
        {meta.map((m) => (
          <div key={m.label} className="min-w-0">
            <dt className="text-xs text-muted-foreground">{m.label}</dt>
            <dd className="font-medium">{m.value}</dd>
          </div>
        ))}
      </dl>
      <nav aria-label="On this page" className="text-sm">
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-muted-foreground">
          {toc.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function CsSection({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className={cn("scroll-mt-8 space-y-4", className)}
    >
      <h2 id={`${id}-h`} className="text-xl font-bold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function P({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[68ch] text-pretty text-[15px] leading-relaxed text-foreground/85">
      {children}
    </p>
  );
}

export function Figure({
  caption,
  children,
  source,
}: {
  caption: string;
  children: ReactNode;
  source?: string;
}) {
  return (
    <figure className="space-y-2">
      {children}
      <figcaption className="max-w-[72ch] text-xs leading-relaxed text-muted-foreground">
        <span className="font-semibold text-foreground">{caption}</span>
        {source ? <> Source: {source}.</> : null}
      </figcaption>
    </figure>
  );
}

/** A limit or caveat that must stay next to the number it qualifies. */
export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="max-w-[72ch] border-l-2 border-foreground/70 pl-3 text-xs leading-relaxed text-muted-foreground">
      {children}
    </p>
  );
}

export function DataTable({
  caption,
  head,
  rows,
  className,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  className?: string;
}) {
  return (
    <div className={cn("overflow-x-auto", className)} tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-foreground/30">
            {head.map((h) => (
              <th
                key={h}
                scope="col"
                className="py-2 pr-4 font-mono text-[11px] font-semibold uppercase tracking-wide text-muted-foreground"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, i) => (
            <tr key={i} className="align-top">
              {row.map((cell, j) =>
                j === 0 ? (
                  <th
                    key={j}
                    scope="row"
                    className="py-2.5 pr-4 text-left font-medium"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={j} className="py-2.5 pr-4 text-foreground/85">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 underline underline-offset-4 hover:no-underline"
    >
      {children}
      <ArrowUpRight className="size-3.5" aria-hidden="true" />
    </a>
  );
}
