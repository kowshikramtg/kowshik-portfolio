/**
 * Status vocabulary used everywhere a claim is made. Each word means exactly
 * one thing, so a reader can tell a merged PR from a closed one and an
 * accepted paper from a published one. See docs/evidence-register.md.
 */
export type Status =
  | "implemented"
  | "tested"
  | "evaluated"
  | "dataset"
  | "merged"
  | "open"
  | "closed"
  | "accepted"
  | "registered"
  | "published"
  | "in-progress"
  | "proposed";

interface StatusMeta {
  label: string;
  /** What the word promises, shown as a tooltip and in the legend. */
  meaning: string;
  /** Tailwind class for the small marker; the label carries the meaning. */
  dot: string;
}

export const STATUS_META: Record<Status, StatusMeta> = {
  implemented: {
    label: "Implemented",
    meaning: "Code exists in the repository.",
    dot: "bg-slate-700",
  },
  tested: {
    label: "Tested",
    meaning: "Automated tests exist and were run.",
    dot: "bg-sky-600",
  },
  evaluated: {
    label: "Evaluated",
    meaning: "Measured under a stated protocol; limits are listed.",
    dot: "bg-cyan-600",
  },
  dataset: {
    label: "Dataset created",
    meaning: "A dataset was assembled or curated; not necessarily released.",
    dot: "bg-teal-600",
  },
  merged: {
    label: "Merged",
    meaning: "Accepted and merged by the project maintainers.",
    dot: "bg-violet-600",
  },
  open: {
    label: "Open",
    meaning: "Submitted and awaiting a decision.",
    dot: "bg-emerald-500",
  },
  closed: {
    label: "Closed, not merged",
    meaning: "Closed without being merged. Not counted as accepted work.",
    dot: "bg-zinc-400",
  },
  accepted: {
    label: "Accepted",
    meaning: "Accepted by the venue; not yet published.",
    dot: "bg-blue-600",
  },
  registered: {
    label: "Registered",
    meaning: "Registered with the issuing authority.",
    dot: "bg-emerald-600",
  },
  published: {
    label: "Published",
    meaning: "Publicly available at the linked location.",
    dot: "bg-emerald-600",
  },
  "in-progress": {
    label: "In progress",
    meaning: "Work under way; results are not final.",
    dot: "bg-amber-500",
  },
  proposed: {
    label: "Proposed",
    meaning: "A design or plan only; nothing is built or measured.",
    dot: "bg-transparent ring-1 ring-inset ring-zinc-400",
  },
};
