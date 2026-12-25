import { ArrowUpRight } from "lucide-react";
import type { OtherProject } from "@/data/projects";

export function MoreWork({ projects }: { projects: OtherProject[] }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {projects.map((p) => (
        <li
          key={p.title}
          className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[13rem_1fr]"
        >
          <div className="min-w-0">
            <h3 className="text-sm font-semibold">{p.title}</h3>
            <p className="mt-0.5 flex flex-wrap gap-x-3 text-xs">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-muted-foreground underline underline-offset-4 hover:text-foreground hover:no-underline"
                >
                  {l.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ))}
            </p>
          </div>
          <div className="min-w-0 space-y-1">
            <p className="font-mono text-xs leading-relaxed text-muted-foreground">
              {p.description}
            </p>
            <p className="text-[11px] text-muted-foreground/80">
              {p.stack.join(" · ")}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
