import Link from "next/link";
import { PR_COUNTS } from "@/data/open-source";

interface Dimension {
  label: string;
  text: string;
  href?: string;
  cta?: string;
}

// Counts come from the typed PR data, so they cannot drift from the open-source page.
const DIMENSIONS: Dimension[] = [
  {
    label: "Research",
    text: "Kannada speech: voice activity detection, encoder embeddings and TTS adaptation. A diabetic-retinopathy grading paper is accepted at IEEE ACOIT 2027.",
    href: "#work",
    cta: "Kannada_SLM",
  },
  {
    label: "Engineering",
    text: "WebMind, permission-aware assistant infrastructure, and an explainable candidate-ranking engine with a published embedding model.",
    href: "#work",
    cta: "WebMind and HIE",
  },
  {
    label: "Collaboration",
    text: `${PR_COUNTS.merged} merged pull requests across ${PR_COUNTS.mergedRepositories} projects, including OneBusAway, plus GSSoC'26 and Hacktoberfest 2025 contributions.`,
    href: "/open-source",
    cta: "All contributions",
  },
];

export function IdentityStrip() {
  return (
    <dl className="grid grid-cols-1 gap-x-8 gap-y-5 border-y border-border py-5 md:grid-cols-3">
      {DIMENSIONS.map((d) => (
        <div key={d.label} className="min-w-0 space-y-1.5">
          <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
            {d.label}
          </dt>
          <dd className="space-y-1.5 text-sm leading-relaxed text-muted-foreground">
            <p>{d.text}</p>
            {d.href && d.cta ? (
              <Link
                href={d.href}
                className="inline-block text-xs font-medium text-foreground underline underline-offset-4 hover:no-underline"
              >
                {d.cta}
              </Link>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
