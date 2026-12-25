import { ArrowUpRight } from "lucide-react";
import { RANKED_ARTICLES, type Article } from "@/data/writing";

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

function Metrics({ a }: { a: Article }) {
  const parts = [
    a.claps > 0 ? `${a.claps} ${a.claps === 1 ? "clap" : "claps"}` : null,
    a.responses > 0
      ? `${a.responses} ${a.responses === 1 ? "response" : "responses"}`
      : null,
  ].filter(Boolean);
  if (parts.length === 0) return null;
  return (
    <p className="font-mono text-xs tabular-nums text-muted-foreground sm:text-right">
      {parts.join(" · ")}
    </p>
  );
}

export function ArticleList({ limit }: { limit?: number }) {
  const items = limit ? RANKED_ARTICLES.slice(0, limit) : RANKED_ARTICLES;
  return (
    <ol className="divide-y divide-border border-y border-border">
      {items.map((a) => (
        <li
          key={a.url}
          className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[1fr_auto]"
        >
          <div className="min-w-0 space-y-1">
            <h3 className="text-sm font-semibold leading-snug">
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-0.5 underline-offset-4 hover:underline"
              >
                {a.title}
                <ArrowUpRight
                  className="mt-0.5 size-3.5 shrink-0"
                  aria-hidden="true"
                />
                <span className="sr-only">(opens on Medium)</span>
              </a>
            </h3>
            <p className="text-xs text-muted-foreground">
              {a.topic} · <time dateTime={a.published}>{fmt(a.published)}</time>{" "}
              · {a.readMinutes} min read
            </p>
          </div>
          <Metrics a={a} />
        </li>
      ))}
    </ol>
  );
}
