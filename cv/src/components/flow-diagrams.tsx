import { Arrow, Node, Stage } from "@/components/kannada-diagrams";

export function WebMindDiagram() {
  return (
    <div
      role="group"
      aria-label="WebMind request flow: host application signs a token, WebMind verifies identity, applies policy before retrieval, answers with citations and logs the decision"
      className="space-y-3"
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1.5fr_auto_1fr]">
        <Stage label="Your application">
          <Node
            title="Login, sessions, roles"
            detail="The host app owns authentication and sends a signed JWT. Chat UI is a React component or a script widget."
            status="implemented"
          />
        </Stage>
        <Arrow />
        <Stage label="WebMind server (self-hosted)">
          <Node
            title="1. Verify identity"
            detail="JWT checked per tenant; issuer and audience bound to a tenant."
            status="tested"
          />
          <Node
            title="2. Policy engine"
            detail="Capabilities, ACLs, fields, rows, date windows, tenants. Computed before any text reaches the model."
            status="tested"
          />
          <Node
            title="3. Retrieval and validated analytics"
            detail="Vector + BM25 fused by reciprocal rank. Analytics compile to parameterised read-only SELECTs; the model never writes SQL."
            status="tested"
          />
          <Node
            title="4. Grounded answer"
            detail="Citations, charts, expiring owner-only exports."
            status="tested"
          />
          <Node
            title="5. Audit log"
            detail="Every allow or deny with user, reason, row count and the SQL that ran."
            status="tested"
          />
        </Stage>
        <Arrow />
        <Stage label="Your systems">
          <Node
            title="Content"
            detail="Crawled website; PDF, DOCX, XLSX, PPTX, Markdown, HTML files."
            status="tested"
          />
          <Node
            title="Databases and APIs"
            detail="Read-only SQL sources and a REST connector."
            status="tested"
          />
          <Node
            title="Your LLM"
            detail="Ollama, OpenAI-compatible, Anthropic. Tested against mocks, not live services."
            status="implemented"
          />
        </Stage>
      </div>
    </div>
  );
}

export function HieDiagram() {
  return (
    <div
      role="group"
      aria-label="Hiring Intelligence Engine: offline precomputation into SQLite, then network-free online ranking"
      className="space-y-3"
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
        <Stage label="Offline: precompute.py">
          <Node
            title="Role DNA"
            detail="Job description to structured must-haves, seniority and priorities; rules, optional LLM."
            status="implemented"
          />
          <Node
            title="Candidate intelligence"
            detail="50+ features per profile from 100K records: timeline, momentum, company type, skill depth."
            status="implemented"
          />
          <Node
            title="Semantic alignment"
            detail="MiniLM cosine similarity on CPU across skills, seniority and domain."
            status="implemented"
          />
          <Node
            title="Evidence validation"
            detail="Honeypot screening, timeline cross-checks, production-keyword audit."
            status="implemented"
          />
        </Stage>
        <Arrow />
        <Stage label="Feature store">
          <Node
            title="SQLite"
            detail="Scores for every candidate: ten dimensions, penalties, risk, recruitability, explanation text."
            status="implemented"
          />
        </Stage>
        <Arrow />
        <Stage label="Online: rank.py">
          <Node
            title="Ranking"
            detail="Load precomputed scores, sort by final score, write CSV. No network, no GPU."
            status="implemented"
          />
          <Node
            title="Explain and simulate"
            detail="Per-candidate rationale; what-if reweighting in the web UI."
            status="implemented"
          />
        </Stage>
      </div>
    </div>
  );
}
