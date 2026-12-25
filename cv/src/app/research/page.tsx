import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { StatusBadge } from "@/components/ui/status-badge";
import { ExternalLink } from "@/components/case-study";
import { MILESTONES } from "@/data/research";

export default function ResearchPage() {
  return (
    <main id="main" className="container mx-auto max-w-4xl space-y-12 px-4 pb-32 pt-10 sm:px-6 md:pt-14">
      <SiteNav />
      <header className="space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Research
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Research and intellectual property
        </h1>
        <p className="max-w-[62ch] text-base leading-relaxed text-muted-foreground">
          Formal milestones, kept apart from projects, with exactly what each
          status means. Accepted is not published; registered is not granted
          rights beyond registration.
        </p>
      </header>

      <section aria-labelledby="milestones-h" className="space-y-2">
        <h2 id="milestones-h" className="text-xl font-bold tracking-tight">
          Milestones
        </h2>
        <ol className="divide-y divide-border border-y border-border">
          {MILESTONES.map((m) => (
            <li key={m.id} className="space-y-3 py-6 first:pt-4">
              <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
                <StatusBadge status={m.status} />
                <span>{m.kind}</span>
              </p>
              <h3 className="max-w-[60ch] text-lg font-semibold leading-snug">
                {m.title}
              </h3>
              <p className="text-sm text-foreground/85">{m.statusNote}</p>
              <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
                {m.facts.map((f) => (
                  <div key={f.label} className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{f.label}</dt>
                    <dd className="font-medium">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="max-w-[68ch] text-xs leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Evidence: </span>
                {m.evidence}
              </p>
              <p className="max-w-[68ch] border-l-2 border-foreground/70 pl-3 text-xs leading-relaxed text-muted-foreground">
                <span className="font-semibold text-foreground">Limit: </span>
                {m.limit}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="speech-h" className="space-y-3">
        <h2 id="speech-h" className="text-xl font-bold tracking-tight">
          Research in progress
        </h2>
        <div className="space-y-2 border border-border p-4">
          <p className="flex flex-wrap items-center gap-2">
            <StatusBadge status="in-progress" />
            <span className="font-semibold">Kannada speech representations and TTS</span>
          </p>
          <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
            Voice activity detection, SraVaani encoder embeddings, prosody and
            Kannada TTS adaptation. No paper has been submitted from this work.
          </p>
          <Link
            href="/work/kannada-slm"
            className="text-sm font-medium underline underline-offset-4 hover:no-underline"
          >
            Read the case study
          </Link>
        </div>
      </section>

      <section aria-labelledby="notes-h" className="space-y-3">
        <h2 id="notes-h" className="text-xl font-bold tracking-tight">
          Technical notes
        </h2>
        <div className="space-y-2 border border-border p-4">
          <p className="font-semibold">
            Neural networks, backpropagation and optimizers
          </p>
          <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground">
            A worked example of a small two-hidden-layer network: gradients
            derived with the chain rule, then SGD, momentum, RMSProp and Adam
            compared in a notebook that plots parameter and loss changes.
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <ExternalLink href="https://kowshiktg3014.medium.com/optimizers-b313185dd432">
              Article
            </ExternalLink>
            <ExternalLink href="https://colab.research.google.com/drive/14_olwiDobgLGY2aLXZEhH20NzgEKyvbd?usp=drive_link">
              Notebook
            </ExternalLink>
          </p>
        </div>
      </section>
    </main>
  );
}
