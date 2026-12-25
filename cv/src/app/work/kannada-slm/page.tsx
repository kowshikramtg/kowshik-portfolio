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
import { CompareBars, LineChart } from "@/components/charts";
import {
  ArchitectureDiagram,
  RepresentationDiagram,
  VadHopDiagram,
} from "@/components/kannada-diagrams";
import { RESUME_DATA } from "@/data/resume-data";

const REPO = "https://github.com/Imkumar80/KannadaSLM";
const blob = (path: string) => `${REPO}/blob/main/${path}`;
const tree = (path: string) => `${REPO}/tree/main/${path}`;

const title = "Kannada_SLM: Kannada speech research";
const description =
  "Case study of Kannada voice input and TTS adaptation work: VAD, SraVaani encoder embeddings, prosody, IndicVoices data engineering and Svara-TTS LoRA, with sourced measurements and stated limits.";

export const metadata: Metadata = {
  title,
  description,
  ...(RESUME_DATA.personalWebsiteUrl
    ? { alternates: { canonical: "/work/kannada-slm" } }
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
  { id: "motivation", label: "Motivation" },
  { id: "contribution", label: "My contribution" },
  { id: "architecture", label: "Architecture" },
  { id: "modules", label: "Modules" },
  { id: "data", label: "Data" },
  { id: "representation", label: "Representation" },
  { id: "evaluation", label: "Evaluation" },
  { id: "tts", label: "TTS adaptation" },
  { id: "challenges", label: "Challenges" },
  { id: "status", label: "Status" },
  { id: "artifacts", label: "Artifacts" },
];

export default function KannadaSlmPage() {
  return (
    <main id="main" className="container mx-auto max-w-4xl space-y-14 px-4 pb-32 pt-10 sm:px-6 md:pt-14">
      <SiteNav />
      <CaseStudyHeader
        eyebrow="Research · Speech AI · Kannada"
        title="Kannada_SLM"
        lede="A modular route to a voice-first Kannada assistant: understand speech from audio representations rather than transcripts alone, then respond in speech. I worked on the input side (Module 1) and on Kannada TTS adaptation (Module 3). The pieces are built and partly measured; they are not yet connected end to end."
        status={["implemented", "evaluated", "in-progress"]}
        meta={[
          { label: "Scope", value: "Modules 1 and 3" },
          { label: "Period", value: "Sep – Nov 2026" },
          { label: "Evidence snapshot", value: "12 Nov 2026" },
          {
            label: "Repository",
            value: <ExternalLink href={REPO}>Imkumar80/KannadaSLM</ExternalLink>,
          },
        ]}
        toc={TOC}
      />

      <CsSection id="motivation" title="Research motivation">
        <P>
          Most voice assistants reduce speech to a transcript before reasoning,
          which discards pitch, emphasis and turn-taking cues. Kannada adds a
          second problem: dialect variation and little public speech data. The
          project asks whether a multilingual speech encoder can be adapted to
          align Kannada audio with text while keeping useful acoustic
          information, and what a conversational system needs around it: voice
          activity detection, interruption handling, backchannels and a Kannada
          voice for replies.
        </P>
        <P>
          The target pipeline is audio, speech representation, language-model
          reasoning, speech generation. Only the first and last stages exist
          here, and the reasoning stage is not built.
        </P>
      </CsSection>

      <CsSection id="contribution" title="My contribution">
        <P>
          The repository is collaborative and owned by{" "}
          <ExternalLink href="https://github.com/Imkumar80">Imkumar80</ExternalLink>
          . My scope is <code className="font-mono text-sm">first_module/</code>{" "}
          and <code className="font-mono text-sm">third_module/</code>. The
          language-model work in <code className="font-mono text-sm">Kannada_SLM/</code>{" "}
          (continued pre-training, SFT, tokenizer study) and the{" "}
          <code className="font-mono text-sm">paper/</code> protocol are outside
          it.
        </P>
        <ul className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          <li className="space-y-1">
            <p className="font-semibold">Module 1: voice input and representations</p>
            <p className="text-muted-foreground">
              TEN-VAD worker, shared audio ring buffer, SraVaani encoder worker,
              prosody features and classifiers, embedding fine-tuning data
              preparation, and the embedding evaluation package.
            </p>
          </li>
          <li className="space-y-1">
            <p className="font-semibold">Module 3: Kannada TTS adaptation</p>
            <p className="text-muted-foreground">
              IndicVoices-R audit and speaker-disjoint splits, SNAC token
              preprocessing, LoRA fine-tuning of Svara-TTS v1, a 12-setting
              decoding sweep and a three-model listening comparison.
            </p>
          </li>
        </ul>
        <Note>
          Git history for these directories is mixed: six of eight commits in{" "}
          <code className="font-mono">first_module/</code> are from my account;
          the <code className="font-mono">third_module/</code> commits were
          pushed from the repository owner&rsquo;s account. Svara-TTS v1 is a
          third-party base model, not my work.
        </Note>
      </CsSection>

      <CsSection id="architecture" title="Architecture">
        <P>
          Capture feeds three independent workers. The slow encoder is allowed
          to lag and skip stale windows; it must never block voice activity
          detection.
        </P>
        <Figure
          caption="Pipeline as implemented, and the proposed continuation."
          source="first_module/README.md, architecture and implementation status"
        >
          <ArchitectureDiagram />
        </Figure>
      </CsSection>

      <CsSection id="modules" title="Technical modules">
        <DataTable
          caption="Modules, what each does, and where it stands"
          head={["Module", "What it does", "Status"]}
          rows={[
            [
              "AudioRingBuffer",
              "Single-writer circular PCM buffer with a monotonic sample position and independent reader cursors. Readers that fall behind jump forward and receive a drop count.",
              <StatusBadge key="a" status="implemented" />,
            ],
            [
              "VadWorker (TEN-VAD)",
              "Reads 16 ms hops, debounces onset and offset, gates the encoder and prosody workers.",
              <StatusBadge key="b" status="tested" />,
            ],
            [
              "SraVaani encoder worker",
              "Loads the local SraVaani-1.0 TorchScript model and encodes 480 ms windows while speech is active. Skips stale windows.",
              <StatusBadge key="c" status="evaluated" />,
            ],
            [
              "Embedding evaluation",
              "Strict checkpoint loading and hashing, manifest and split integrity, masked pooling, retrieval metrics, replay harness. Writes immutable run directories. 18 unit tests reported.",
              <StatusBadge key="d" status="evaluated" />,
            ],
            [
              "Prosody",
              "Pitch, voicing, energy, spectral and MFCC statistics; SVM classifiers for emotion and dialect with speaker-grouped cross-validation. No trained real-audio artefacts yet.",
              <StatusBadge key="e" status="in-progress" />,
            ],
            [
              "Backchannel policy",
              "Pause timing, cooldown, per-turn limits, barge-in cancellation, holding phrases. 17 unit tests reported; the module is not in the public tree.",
              <StatusBadge key="f" status="in-progress" />,
            ],
            [
              "Svara-TTS Kannada LoRA",
              "SNAC 7-token frame preprocessing, prompt-masked causal LM loss, rank-32 LoRA on attention projections.",
              <StatusBadge key="g" status="evaluated" />,
            ],
          ]}
        />
        <Figure
          caption="Turn detection rule: 16 ms hops, 2 to start, 12 to stop."
          source="first_module/vad_worker.py configuration and README"
        >
          <VadHopDiagram />
        </Figure>
      </CsSection>

      <CsSection id="data" title="Dataset engineering">
        <P>
          Four separate corpora serve four separate purposes. They are kept
          apart on purpose, and their numbers are never combined.
        </P>
        <DataTable
          caption="Datasets, size, purpose and caveats"
          head={["Dataset", "Size", "Used for", "Caveat"]}
          rows={[
            [
              "IndicVoices, Kannada (prepared)",
              "313,221 train · 4,126 validation; mono 16 kHz FLAC",
              "Contrastive encoder fine-tuning",
              "218 speakers appear in both splits and 205 validation transcripts also occur in training, so retrieval on it is not a generalisation test.",
            ],
            [
              "IndicVoices-R, Kannada (curated)",
              "3,105 utterances · 6.60 h · 120 speakers · 24 districts",
              "TTS fine-tuning",
              "Speaker-disjoint split: 2,287 train / 356 validation / 462 test utterances (82 / 20 / 18 speakers). Dropped 435 duration outliers, 17 low-Kannada-density and 30 non-IndicVoices files.",
            ],
            [
              "Zenodo Kannada emotional speech",
              "468 files · 13 actors · 6 emotions",
              "Emotion-LoRA experiment",
              "Mixed 16, 44.1 and 48 kHz, 24 stereo files, and spelling errors in three prompts.",
            ],
            [
              "Own prosody recordings",
              "165 files at the last audit; five emotions; several dialects and voices",
              "Prosody classifier work",
              "A directory inventory, not an annotation or rights audit. Not published; excluded from TTS training.",
            ],
            [
              "Backchannel clips",
              "30 catalogued · 25 decode · 5 invalid",
              "Backchannel policy",
              "IDs reconciled by number; 29 CSV paths did not resolve to their file.",
            ],
          ]}
        />
        <Note>
          A target corpus of 10,000 to 15,000 utterances, 100+ speakers and
          30 to 50 hours is a plan, not a current statistic. No consent or
          redistribution terms are documented for the own recordings, so none of
          that audio appears on this site.
        </Note>
      </CsSection>

      <CsSection id="representation" title="Model representation">
        <P>
          SraVaani returns a sequence of 1,024-channel frames, not a vector. A
          decoder needs that sequence; retrieval and similarity need one vector.
          The evaluation package pools over valid frames only.
        </P>
        <Figure
          caption="From a 480 ms window to one 1,024-dimensional vector."
          source="first_module/README.md, SraVaani encoder and embeddings"
        >
          <RepresentationDiagram />
        </Figure>
        <P>
          Encoder adaptation uses a frozen multilingual E5 text teacher and a
          duplicate-aware symmetric InfoNCE loss. No projection head is added, so
          the output stays 1,024-dimensional. The recorded run is one epoch at
          batch size 32, BF16, learning rate 1e-5, 9,789 optimiser steps. It is
          an audio-text alignment experiment, not ASR training.
        </P>
      </CsSection>

      <CsSection id="evaluation" title="Evaluation and benchmarks">
        <P>
          Each measurement below is a different experiment with its own
          conditions. They are listed separately and should not be read as one
          benchmark.
        </P>

        <div className="space-y-3">
          <h3 className="text-base font-semibold">
            Paired retrieval after encoder fine-tuning{" "}
            <StatusBadge status="evaluated" className="ml-1 align-middle" />
          </h3>
          <Figure
            caption="Recall@1 on the IndicVoices validation split, baseline against fine-tuned encoder."
            source="stored benchmark.json of the full run, quoted in first_module/README.md"
          >
            <CompareBars
              title="Recall at 1, audio to text and text to audio"
              unit="%"
              aLabel="Baseline"
              bLabel="Fine-tuned"
              max={100}
              data={[
                { label: "Audio → text", a: 0.073, b: 78.6 },
                { label: "Text → audio", a: 0.024, b: 76.66 },
              ]}
            />
          </Figure>
          <Note>
            The validation split shares 218 speakers and 205 transcripts with
            training. This shows the objective was learned on its own data. It is
            not evidence of speaker-independent generalisation, of downstream
            reasoning, or of Kannada ASR quality. Two other values (78.48% and
            76.76%) circulate in notes but do not match the stored benchmark and
            are not used.
          </Note>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold">
            Encoder latency, 27-clip pilot{" "}
            <StatusBadge status="evaluated" className="ml-1 align-middle" />
          </h3>
          <Figure
            caption="Per-window encoder latency, baseline against fine-tuned: mean −12.1%, p95 −14.9%."
            source="pilot-baseline-vs-finetuned-smoke run, quoted in first_module/README.md"
          >
            <CompareBars
              title="Encoder latency, mean and 95th percentile"
              unit="ms"
              aLabel="Baseline"
              bLabel="Fine-tuned"
              max={600}
              data={[
                { label: "Mean", a: 313.97, b: 275.86 },
                { label: "95th percentile", a: 544.55, b: 463.18 },
              ]}
            />
          </Figure>
          <Note>
            27 clips from two speakers, one run. It confirms both checkpoints
            produce finite, non-zero 1,024-d vectors; it measured no semantic
            quality. The 3 of 30 candidate clips that failed to decode were
            dropped, and rights for these clips are unverified.
          </Note>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold">
            Voice activity detection and encoder backlog{" "}
            <StatusBadge status="tested" className="ml-1 align-middle" />
          </h3>
          <DataTable
            caption="Three pipeline runs, kept separate"
            head={["Run", "VAD hops", "Max VAD hop", "Encoder"]}
            rows={[
              [
                "WAV, 7.63 s speech, mock encoder",
                "476",
                "2.78 ms",
                "15 windows; 2 speech starts and 2 ends",
              ],
              [
                "Same WAV, real SraVaani",
                "not recorded",
                "18.96 ms",
                "11 windows; 125.8 ms last window. Over the 16 ms budget; the analysis attributes it to in-process model-load overhead.",
              ],
              [
                "Live microphone (reported)",
                "704",
                "0.671 ms",
                "4 windows; mean 308.0 ms, p95 984.7 ms; 2 skipped; 105,472 samples (about 6.6 s) dropped",
              ],
            ]}
          />
          <Note>
            VAD stayed fast in every run while the encoder fell behind: 11
            windows against 15 on the same clip, and 6.6 s of audio dropped
            live. Fast VAD says nothing about encoder coverage. The live run is
            quoted from the README, which says the raw log was not kept, so it
            is an observation, not reproducible evidence.
          </Note>
        </div>

        <div className="space-y-2">
          <h3 className="text-base font-semibold">Not established</h3>
          <ul className="max-w-[72ch] list-disc space-y-1 pl-5 text-sm text-foreground/85">
            <li>
              Kannada transcription accuracy. The native decoder returned
              non-Kannada script on the fixture clip and there is no reference
              transcript; CER and WER are unmeasured.
            </li>
            <li>Benefit of speech embeddings to a downstream reasoner.</li>
            <li>Speaker-disjoint semantic retrieval.</li>
            <li>Real-time readiness on target hardware, or echo cancellation.</li>
          </ul>
        </div>
      </CsSection>

      <CsSection id="tts" title="Kannada TTS adaptation (Module 3)">
        <P>
          Base model: Svara-TTS v1, a Llama-3.2-based model that emits SNAC audio
          tokens. Out of the box it ignores emotion tags (under 3.5% variation in
          mean pitch and energy across tags in a 100-sample audit). Module 3
          fine-tunes rank-32 LoRA adapters on the attention projections: 18.35 M
          trainable parameters of 3.32 B (0.553%).
        </P>
        <Figure
          caption="Validation loss of the retained adapter (Model A), 300 training and 50 validation samples, 152 steps."
          source="third_module/svara_kannada_lora/training_metrics.json"
        >
          <LineChart
            title="Validation loss falls from 4.591 at step 25 to 4.529 at step 150"
            xLabel="Training step"
            yLabel="Validation loss"
            yTicks={[4.52, 4.54, 4.56, 4.58, 4.6]}
            points={[
              { x: 25, y: 4.5911 },
              { x: 50, y: 4.5453 },
              { x: 75, y: 4.5291 },
              { x: 100, y: 4.5326 },
              { x: 125, y: 4.53 },
              { x: 150, y: 4.5294 },
            ]}
          />
        </Figure>
        <h3 className="pt-2 text-base font-semibold">
          Lower loss did not mean better speech{" "}
          <StatusBadge status="evaluated" className="ml-1 align-middle" />
        </h3>
        <DataTable
          caption="Three adapters compared on 72 matched samples (24 per model)"
          head={[
            "Model",
            "Trained on",
            "Val. loss",
            "Natural stop, long sentence",
            "Pause ratio, short sentence",
            "Listening result",
          ]}
          rows={[
            [
              "A",
              "300 clean IndicVoices-R samples",
              "4.529",
              "41.7%",
              "0.240",
              "Kept: smooth, natural tempo.",
            ],
            [
              "B",
              "All 2,287 training utterances, 1,536-token context",
              "4.071",
              "75.0%",
              "0.128",
              "Rejected: stilted gaps between words, learned from recording hesitations.",
            ],
            [
              "C",
              "Emotion LoRA on B, 270 Zenodo samples",
              "4.721",
              "83.3%",
              "0.421",
              "Rejected: pitch and energy variance came from inserted silence, not emotion.",
            ],
          ]}
        />
        <Note>
          Reported in the Module 3 dossier. The raw stage-3 CSVs are not in the
          repository, and the listening judgement is a single rater with no MOS
          study. Model A can still loop on long sentences; the runtime handles
          that with sentence chunking, and decoding with repetition penalty 1.0
          collapsed outright in the 12-setting sweep. Objective proxies alone
          would have chosen the wrong model.
        </Note>
      </CsSection>

      <CsSection id="challenges" title="Challenges that shaped the work">
        <ol className="max-w-[72ch] list-decimal space-y-3 pl-5 text-sm leading-relaxed text-foreground/85">
          <li>
            <strong>Wrong pooling axis.</strong> The live encoder wrapper averaged
            channels instead of time, producing vectors of the wrong size. The
            evaluation package pools over valid frames only, and the production
            defect is documented rather than silently comparing invalid
            vectors.
          </li>
          <li>
            <strong>A fast gate hides a slow consumer.</strong> VAD met its
            budget while the encoder skipped windows and dropped audio. The
            design keeps independent cursors so the encoder can lag without
            blocking VAD, and reports drops explicitly.
          </li>
          <li>
            <strong>Leaky splits.</strong> The prepared IndicVoices split shares
            speakers and transcripts across train and validation, so the TTS
            corpus uses speaker-disjoint splits and the caveat is written next
            to every embedding result.
          </li>
          <li>
            <strong>Training bugs found by auditing.</strong> A 768-token limit
            truncated 42.3% of utterances before the end-of-speech token, and one
            vocoder artefact produced a 1,385 Hz pitch value that skewed
            summaries. Both surfaced in the evaluation audit; context length was
            raised and pitch clamped to 50–500 Hz.
          </li>
          <li>
            <strong>Inconclusive decoder.</strong> The shared decoder ran but did
            not output Kannada script on the fixture, with no reference to score
            it. It is recorded as inconclusive, and an independent Kannada ASR
            baseline is selected for evaluation instead of claiming
            recognition.
          </li>
        </ol>
      </CsSection>

      <CsSection id="status" title="Current status">
        <DataTable
          caption="Status by component"
          head={["Component", "Status", "Evidence"]}
          rows={[
            [
              "Local SraVaani loading, temporal features",
              <StatusBadge key="1" status="implemented" />,
              "Pooling defect in the live wrapper is open.",
            ],
            [
              "Encoder embedding fine-tune",
              <StatusBadge key="2" status="evaluated" />,
              "One run; speaker overlap limits what it shows.",
            ],
            [
              "TEN-VAD input pipeline",
              <StatusBadge key="3" status="tested" />,
              "Three runs above; no recorded run manifest.",
            ],
            [
              "Prosody classifiers",
              <StatusBadge key="4" status="in-progress" />,
              "Code present; no real-audio model or cross-validation result.",
            ],
            [
              "Backchannel policy",
              <StatusBadge key="5" status="in-progress" />,
              "Tests reported; physical duplex testing pending.",
            ],
            [
              "Kannada TTS adaptation",
              <StatusBadge key="6" status="evaluated" />,
              "Single-rater listening; no MOS.",
            ],
            [
              "Kannada ASR baseline (Vaani FastConformer)",
              <StatusBadge key="7" status="proposed" />,
              "Selected; gated model not yet downloaded or run.",
            ],
            [
              "Speech → reasoner → speech integration",
              <StatusBadge key="8" status="proposed" />,
              "No reasoner is connected.",
            ],
          ]}
        />
      </CsSection>

      <CsSection id="artifacts" title="Repository and artifacts">
        <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          {[
            ["Repository", REPO],
            ["first_module/", tree("first_module")],
            ["Module 1 README and status table", blob("first_module/README.md")],
            ["Pipeline run analysis", blob("first_module/PIPELINE_ANALYSIS.md")],
            ["Embedding evaluation package", tree("first_module/embedding_evaluation")],
            ["third_module/", tree("third_module")],
            ["Module 3 technical dossier", blob("third_module/MODULE_3_TECHNICAL_AND_RESEARCH_DOSSIER.md")],
            ["IndicVoices-R dataset audit", blob("third_module/phase2_dataset_audit.md")],
            ["LoRA training metrics", blob("third_module/svara_kannada_lora/training_metrics.json")],
            ["Decoding sweep results", blob("third_module/parameter_search/ranked_results.csv")],
          ].map(([label, href]) => (
            <li key={href}>
              <ExternalLink href={href}>{label}</ExternalLink>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">
          Figures were read from these files and the repository README on 25 Dec
          2026. The full claim-by-claim record is in{" "}
          <code className="font-mono">docs/evidence-register.md</code>.
        </p>
      </CsSection>
    </main>
  );
}
