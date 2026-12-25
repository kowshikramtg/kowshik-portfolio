import type { ReactNode } from "react";
import { StatusBadge } from "@/components/ui/status-badge";
import type { Status } from "@/lib/status";
import { cn } from "@/lib/utils";

/* ---------- Architecture: what exists, what is only proposed ---------- */

interface NodeProps {
  title: string;
  detail: string;
  status: Status;
  proposed?: boolean;
  className?: string;
}

export function Node({ title, detail, status, proposed, className }: NodeProps) {
  return (
    <li
      className={cn(
        "space-y-1.5 border bg-background p-3",
        proposed ? "border-dashed border-foreground/40" : "border-foreground/70",
        className,
      )}
    >
      <p className="text-sm font-semibold leading-tight">{title}</p>
      <p className="text-xs leading-snug text-muted-foreground">{detail}</p>
      <StatusBadge status={status} />
    </li>
  );
}

export function Arrow({ proposed }: { proposed?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "select-none self-center text-lg leading-none text-muted-foreground",
        proposed && "opacity-60",
      )}
    >
      <span className="md:hidden">↓</span>
      <span className="hidden md:inline">→</span>
    </span>
  );
}

export function Stage({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <ul className="space-y-2">{children}</ul>
    </div>
  );
}

export function ArchitectureDiagram() {
  return (
    <div
      role="group"
      aria-label="Kannada voice pipeline: implemented input path and proposed reasoning and speech output"
      className="space-y-4"
    >
      <div className="grid gap-3 md:grid-cols-[1fr_auto_1.25fr_auto_1fr]">
        <Stage label="Capture">
          <Node
            title="Microphone or WAV"
            detail="Mono PCM16, 16 kHz."
            status="implemented"
          />
          <Node
            title="Ring buffer"
            detail="2 s, single writer, one cursor per reader. A slow reader skips ahead and reports dropped samples."
            status="implemented"
          />
        </Stage>
        <Arrow />
        <Stage label="Parallel workers">
          <Node
            title="TEN-VAD"
            detail="256-sample (16 ms) hops. Speech starts after 2 speech hops, ends after 12 silence hops."
            status="tested"
          />
          <Node
            title="SraVaani-1.0 encoder"
            detail="480 ms windows to a [1024 × T] sequence. Gated by VAD; may lag and skip."
            status="evaluated"
          />
          <Node
            title="Prosody"
            detail="Utterance-level features and SVMs for emotion and dialect. Pipeline defaults to a mock detector."
            status="in-progress"
          />
        </Stage>
        <Arrow />
        <Stage label="Signals out">
          <Node
            title="Turn events"
            detail="Confirmed start and end of speech."
            status="tested"
          />
          <Node
            title="Backchannel policy"
            detail="Timing, cooldown and cancellation rules over VAD events. Reasoner callback is an empty hook."
            status="in-progress"
          />
          <Node
            title="Embeddings and prosody"
            detail="Delivered to callbacks; nothing consumes them yet."
            status="implemented"
          />
        </Stage>
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <Node
          proposed
          title="Conversational reasoner"
          detail="Would consume embeddings, prosody and turn events."
          status="proposed"
        />
        <Arrow proposed />
        <Node
          proposed
          title="Response generation"
          detail="No LLM or speech-to-LLM adapter is connected."
          status="proposed"
        />
        <Arrow proposed />
        <Node
          title="Svara-TTS, Kannada LoRA"
          detail="Developed and evaluated separately (Module 3); not wired to the input path."
          status="evaluated"
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Solid outline: exists in the repository. Dashed outline: proposed only.
      </p>
    </div>
  );
}

/* ---------- Representation: from a 480 ms window to one 1,024-d vector ---------- */

export function RepresentationDiagram() {
  const frames = [1, 2, 3, 4, 5, 6, 7];
  return (
    <div
      role="group"
      aria-label="A 480 millisecond window becomes seven encoder frames of which six are valid, then one 1,024-dimensional vector after masked mean pooling"
      className="space-y-5"
    >
      <div className="space-y-2">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          Encoder output for one 480 ms window, shape [1, 1024, 7]
        </p>
        <ol className="grid grid-cols-7 gap-1" aria-label="Encoder frames">
          {frames.map((f) => {
            const valid = f <= 6;
            return (
              <li
                key={f}
                className={cn(
                  "flex h-14 flex-col items-center justify-center border text-center",
                  valid
                    ? "border-foreground/70 bg-foreground/[0.06]"
                    : "border-dashed border-foreground/40 bg-[repeating-linear-gradient(135deg,transparent_0_4px,hsl(var(--border))_4px_5px)]",
                )}
              >
                <span className="font-mono text-xs tabular-nums">t{f}</span>
                <span className="text-[10px] text-muted-foreground">
                  {valid ? "valid" : "padding"}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="text-xs text-muted-foreground">
          Valid length 6 for a 480 ms window: about 80 ms per frame. A 7.631 s
          clip produced 96 frames. Each frame is a 1,024-channel vector.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
        <div className="space-y-1 border border-foreground/70 p-3">
          <p className="text-sm font-semibold">Masked mean over time</p>
          <p className="text-xs text-muted-foreground">
            Average only the 6 valid frames along the time axis, so padding never
            contributes.
          </p>
          <StatusBadge status="implemented" label="Evaluation package" />
        </div>
        <span
          aria-hidden="true"
          className="self-center text-center text-lg text-muted-foreground"
        >
          <span className="sm:hidden">↓</span>
          <span className="hidden sm:inline">→</span>
        </span>
        <div className="space-y-1 border border-foreground/70 p-3">
          <p className="text-sm font-semibold">[B, 1024] utterance vector</p>
          <p className="text-xs text-muted-foreground">
            What the retrieval and latency evaluations compare between the
            baseline and fine-tuned encoders.
          </p>
        </div>
      </div>

      <div className="space-y-1 border border-dashed border-foreground/40 p-3">
        <p className="text-sm font-semibold">Known defect in the live wrapper</p>
        <p className="text-xs text-muted-foreground">
          <code className="font-mono">SraVaani1Encoder.encode_window</code> calls{" "}
          <code className="font-mono">mean(dim=1)</code> on a [B, channels, time]
          tensor. That averages channels, not time, and returns a vector sized by
          the frame count. Evaluation uses its own correct pooling; the live
          wrapper is not yet fixed.
        </p>
      </div>
    </div>
  );
}

/* ---------- VAD: how a hop stream becomes turn events ---------- */

type Hop = "s" | "v";

const HOPS: Hop[] = [
  ..."ssss",
  ..."vv",
  ..."vvvvvvvv",
  ..."ssssssssssss",
] as Hop[];

export function VadHopDiagram() {
  return (
    <div
      role="group"
      aria-label="Speech start is confirmed after 2 consecutive speech hops, speech end after 12 consecutive silence hops"
      className="space-y-3"
    >
      <ol className="flex flex-wrap gap-[3px]" aria-hidden="true">
        {HOPS.map((h, i) => (
          <li
            key={i}
            className={cn(
              "size-4 border sm:size-5",
              h === "v"
                ? "border-foreground bg-foreground"
                : "border-foreground/30 bg-background",
              i === 5 && "outline outline-2 outline-offset-2 outline-sky-600",
              i === HOPS.length - 1 &&
                "outline outline-2 outline-offset-2 outline-sky-600",
            )}
          />
        ))}
      </ol>
      <ul className="space-y-1 text-xs text-muted-foreground">
        <li className="flex items-center gap-2">
          <span className="size-3 shrink-0 border border-foreground bg-foreground" />
          Hop classified as speech
          <span className="size-3 shrink-0 border border-foreground/30 bg-background" />
          Hop classified as silence
        </li>
        <li>
          Start event after <strong className="text-foreground">2</strong> speech
          hops (32 ms). End event after{" "}
          <strong className="text-foreground">12</strong> silence hops (192 ms).
          Outlined squares mark the confirmation points. Schematic of the
          configured rule, not a recording.
        </li>
      </ul>
    </div>
  );
}
