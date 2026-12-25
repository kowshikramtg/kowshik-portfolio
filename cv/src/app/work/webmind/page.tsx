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
import { WebMindDiagram } from "@/components/flow-diagrams";
import { RESUME_DATA } from "@/data/resume-data";

const REPO = "https://github.com/kowshikramtg/WebMind";
const title = "WebMind: permission-aware assistant infrastructure";
const description =
  "Self-hostable AI assistant infrastructure that enforces authorization before data reaches a model: hybrid retrieval, validated analytics, citations, audit log, SDKs, and a verified test record.";

export const metadata: Metadata = {
  title,
  description,
  ...(RESUME_DATA.personalWebsiteUrl
    ? { alternates: { canonical: "/work/webmind" } }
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
  { id: "decisions", label: "Design decisions" },
  { id: "ingestion", label: "Ingestion and retrieval" },
  { id: "security", label: "Security and tenancy" },
  { id: "sdk", label: "SDKs" },
  { id: "verification", label: "Verification" },
  { id: "limits", label: "Limits" },
];

export default function WebMindPage() {
  return (
    <main id="main" className="container mx-auto max-w-4xl space-y-14 px-4 pb-32 pt-10 sm:px-6 md:pt-14">
      <SiteNav />
      <CaseStudyHeader
        eyebrow="Engineering · AI infrastructure"
        title="WebMind"
        lede="Add an assistant to a website, dashboard or application using your own model, data and login system. The host application owns authentication; WebMind enforces authorization before anything reaches the model."
        status={["implemented", "tested"]}
        meta={[
          { label: "Role", value: "Sole author, 32 commits" },
          { label: "Period", value: "19 Nov – 9 Dec 2026" },
          { label: "Release", value: "Alpha 0.1.0" },
          { label: "Repository", value: <ExternalLink href={REPO}>kowshikramtg/WebMind</ExternalLink> },
        ]}
        toc={TOC}
      />

      <CsSection id="problem" title="Problem">
        <P>
          Adding &ldquo;chat with our data&rdquo; to a real product means building
          retrieval, sync, text-to-SQL safety, charts, exports and, hardest,
          authorization, and then finding the model can be talked into showing
          the wrong rows. WebMind packages that infrastructure around one rule:
          permissions are decided by a deterministic policy engine, never by the
          model.
        </P>
      </CsSection>

      <CsSection id="architecture" title="Architecture">
        <Figure
          caption="Request flow. Policy is applied before retrieval and before any model call."
          source="README.md and ARCHITECTURE.md in the repository"
        >
          <WebMindDiagram />
        </Figure>
      </CsSection>

      <CsSection id="decisions" title="Design decisions">
        <ul className="max-w-[72ch] list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
          <li>
            <strong>The model never decides access.</strong> Restricted text is
            removed before the prompt is built, and a model-proposed plan cannot
            add capabilities.
          </li>
          <li>
            <strong>No model-written SQL.</strong> The model picks fields from a
            listed set; WebMind compiles a parameterised read-only SELECT with
            mandatory tenant, row and date filters, timeouts and row limits.
          </li>
          <li>
            <strong>Read-only by construction.</strong> Connectors and dataset
            connections cannot modify sources.
          </li>
          <li>
            <strong>Numbers are computed, not generated.</strong> Charts,
            rankings and statistics are deterministic; the model only words the
            answer.
          </li>
        </ul>
      </CsSection>

      <CsSection id="ingestion" title="Ingestion and retrieval">
        <DataTable
          caption="Ingestion and retrieval capabilities and their verification"
          head={["Capability", "Detail", "Status"]}
          rows={[
            ["Hybrid retrieval", "Vector search plus SQLite FTS5/BM25, fused by reciprocal rank; PostgreSQL FTS with pgvector.", <StatusBadge key="1" status="tested" />],
            ["Sources", "Website crawler; filesystem (PDF, DOCX, XLSX, PPTX, Markdown, TXT, HTML); read-only SQL; REST API with pagination and retries.", <StatusBadge key="2" status="tested" />],
            ["Sync", "Versioning, deletion handling and a mass-deletion guard; database leases with heartbeat so several processes can sync safely.", <StatusBadge key="3" status="tested" />],
            ["Filesystem safety", "Symlink and junction boundaries, race-free open on POSIX, devices and alternate streams never opened.", <StatusBadge key="4" status="tested" />],
            ["Connector SDK", "Versioned public API, contract-test harness of about 40 checks, packaged example connector. Plugins are not sandboxed.", <StatusBadge key="5" status="implemented" />],
          ]}
        />
        <Note>
          The built-in hashing embedder is lexical, so retrieval quality without
          a real embedding model is a baseline, not a claim. The docs say
          sentence-transformers and cross-encoder paths are untested here.
        </Note>
      </CsSection>

      <CsSection id="security" title="Security and tenancy">
        <P>
          Role and attribute rules, resource ACLs, field-level access, row and
          date windows, and tenant isolation are enforced in the policy engine.
          Tenants can bring their own JWKS identity provider, with algorithm
          allow-lists, bounded key caches and issuer-to-tenant binding. Policy
          changes can be simulated and diffed before applying. Public aggregate
          analytics are treated as data disclosure; there is no minimum group
          size yet.
        </P>
      </CsSection>

      <CsSection id="sdk" title="SDKs and interface">
        <P>
          A Python client and token helper for the host backend, React
          components, a script widget that needs no build step, a REST and SSE
          API, and a CLI (init, serve, doctor, index, sync, token, ask, policy).
          The widget streams answers, shows citations with previews, and renders
          interactive charts and tables with exports. It was inspected in
          headless Chrome; the React components were server-rendered in tests but
          not interaction-tested in a browser.
        </P>
      </CsSection>

      <CsSection id="verification" title="Verification">
        <P>
          The earlier figures (156 Python, 35 JavaScript, 51 security tests) are
          out of date. Re-measured on 25 Dec 2026 at commit 013444a, Windows,
          Python 3.13, SQLite:
        </P>
        <DataTable
          caption="Test results, 25 December 2026"
          head={["Check", "Result", "Note"]}
          rows={[
            ["Python tests collected", "804", "pytest --collect-only"],
            ["Full Python suite", "758 passed · 46 skipped · 0 failed", "Skips are database- or platform-dependent; CI covers them."],
            ["Security gate (pytest -m security)", "259 passed · 3 skipped", "262 tests carry the marker; release-blocking in CI."],
            ["JavaScript test cases", "35", "Counted in sdk/react/test; not executed here."],
            ["CI", "ruff lint, security gate, full suite on Python 3.10–3.13 and Windows, PostgreSQL with pgvector", ".github/workflows/ci.yml"],
          ]}
        />
      </CsSection>

      <CsSection id="limits" title="Limits">
        <ul className="max-w-[72ch] list-disc space-y-1.5 pl-5 text-sm text-foreground/85">
          <li>Alpha 0.1.0; not on PyPI or npm; no stable API guarantee.</li>
          <li>Not load tested and not production-hardened; rate limits and caches are per process.</li>
          <li>
            No OpenTelemetry, Prometheus metrics, Redis or Celery. The telemetry
            setting exists but does nothing; the audit log is the observability
            surface.
          </li>
          <li>LLM adapters are tested against mocks, not live services. The Docker image is built by CI, not locally.</li>
        </ul>
      </CsSection>
    </main>
  );
}
