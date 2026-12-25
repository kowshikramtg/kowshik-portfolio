import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { StatusBadge } from "@/components/ui/status-badge";
import {
  CaseStudyHeader,
  CsSection,
  DataTable,
  ExternalLink,
  Figure,
  Note,
  P,
} from "@/components/case-study";
import { HieDiagram } from "@/components/flow-diagrams";
import { RESUME_DATA } from "@/data/resume-data";

const REPO = "https://github.com/kowshikramtg/Recruiter-Engine";
const title = "Hiring Intelligence Engine: explainable candidate ranking";
const description =
  "Candidate ranking with Role DNA, MiniLM semantic alignment, evidence validation and explainable scoring, precomputed offline and served network-free from SQLite; plus a published MiniLM model.";

export const metadata: Metadata = {
  title,
  description,
  ...(RESUME_DATA.personalWebsiteUrl
    ? { alternates: { canonical: "/work/hiring-intelligence-engine" } }
    : {}),
  openGraph: {
    title: `${title} | ${RESUME_DATA.name}`,
    description,
    type: "article",
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: title }],
  },
  twitter: { title: `${title} | ${RESUME_DATA.name}`, description },
};

const TOC = [
  { id: "problem", label: "Problem" },
  { id: "architecture", label: "Architecture" },
  { id: "scoring", label: "Scoring" },
  { id: "model", label: "Published model" },
  { id: "verification", label: "What is and is not measured" },
];

export default function HiePage() {
  return (
    <main id="main" className="container mx-auto max-w-4xl space-y-14 px-4 pb-32 pt-10 sm:px-6 md:pt-14">
      <SiteNav />
      <CaseStudyHeader
        eyebrow="Engineering · Applied machine learning"
        title="Hiring Intelligence Engine"
        lede="Candidate ranking that replaces keyword matching with structured role requirements, semantic similarity and evidence checks, and explains every score. Built to run offline on a CPU."
        status={["implemented", "published"]}
        meta={[
          { label: "Role", value: "Author, 12 commits" },
          { label: "Period", value: "Jul – Sep 2026" },
          { label: "Stack", value: "Python, FastAPI, sentence-transformers, SQLite, Next.js" },
          { label: "Repository", value: <ExternalLink href={REPO}>kowshikramtg/Recruiter-Engine</ExternalLink> },
        ]}
        toc={TOC}
      />

      <CsSection id="problem" title="Problem">
        <P>
          Keyword filters reward profiles that list the right words and miss
          people who did the work. The engine scores seniority, skill depth,
          career momentum and verifiable evidence against a structured reading of
          the job description, and flags profiles whose claims cannot be true.
        </P>
      </CsSection>

      <CsSection id="architecture" title="Architecture">
        <P>
          Expensive work happens once, offline. Ranking is then a lookup and a
          sort, which is what lets it run with no network and no GPU under the
          constraints it was built for (CPU only, under five minutes, 16 GB).
        </P>
        <Figure
          caption="Two-stage design: precompute once, rank from a feature store."
          source="README.md, submission_metadata.yaml and rank.py in the repository"
        >
          <HieDiagram />
        </Figure>
      </CsSection>

      <CsSection id="scoring" title="Scoring and explainability">
        <P>
          Ten dimensions form a weighted composite, then multiplicative penalties
          apply. The weights are a documented default; the web UI lets a
          recruiter re-weight and re-rank the whole pool to see the effect.
        </P>
        <DataTable
          caption="Default scoring dimensions and penalty multipliers"
          head={["Dimension", "Weight", "Penalty", "Multiplier"]}
          rows={[
            ["Technical fit", "0.28", "Honeypot triggered", "× 0.05"],
            ["Role fit", "0.18", "No core AI skills", "× 0.40"],
            ["Behavioural composite", "0.18", "Pure outsourcing career", "× 0.60"],
            ["Domain expertise", "0.10", "Stale profile (> 6 months)", "× 0.70"],
            ["Career momentum", "0.08", "", ""],
            ["Leadership · cultural fit", "0.05 · 0.05", "", ""],
            ["Adaptability · learning", "0.04 · 0.03", "", ""],
            ["Evidence strength", "0.01", "", ""],
          ]}
        />
        <Note>
          The outsourcing and AI-skill penalties encode one job description&rsquo;s
          preferences. They are configuration, not a general judgement about
          candidates, and a real deployment would need review for fairness.
        </Note>
      </CsSection>

      <CsSection id="model" title="Published model">
        <P>
          <ExternalLink href="https://huggingface.co/kowshiktg/recruiter-engine-minilm">
            kowshiktg/recruiter-engine-minilm
          </ExternalLink>{" "}
          is all-MiniLM-L6-v2 fine-tuned with CosineSimilarityLoss on 8,500
          training pairs, producing 384-dimensional embeddings. Hugging Face
          reported 325 all-time downloads and 5 likes on 25 Dec 2026, a dated
          snapshot rather than a live figure.
        </P>
        <Note>
          The ranking code loads the base all-MiniLM-L6-v2 (see
          ai/semantic_alignment/engine.py); the fine-tuned model is published
          separately and is not what the pipeline currently calls, although the
          README describes it that way. The training pairs are not in the
          repository.
        </Note>
      </CsSection>

      <CsSection id="verification" title="What is and is not measured">
        <DataTable
          caption="Claims about the engine and their evidence"
          head={["Item", "State", "Evidence"]}
          rows={[
            ["Pipeline over 100K profiles", <StatusBadge key="1" status="implemented" />, "Described in the README and run through precompute.py."],
            ["Fine-tuned model on Hugging Face", <StatusBadge key="2" status="published" />, "Model card and file listing public."],
            ["Ranking latency", <StatusBadge key="3" status="proposed" label="Not measured" />, "No latency log in the repository; only “milliseconds from a lookup”."],
            ["Ranking quality (NDCG)", <StatusBadge key="4" status="proposed" label="Not measured" />, "No evaluation log. An older résumé figure was malformed and is not repeated."],
          ]}
        />
      </CsSection>
    </main>
  );
}
