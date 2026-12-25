import { STATUS_META, type Status } from "@/lib/status";
import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: Status;
  /** Override the visible label, e.g. "Merged · 1 Dec 2026". */
  label?: string;
  className?: string;
}

// The coloured marker is decorative; the text states the status.
export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const meta = STATUS_META[status];
  return (
    <span
      title={meta.meaning}
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-border px-1.5 py-0.5 font-mono text-[11px] font-medium leading-4 text-foreground/80",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 shrink-0 rounded-full", meta.dot)}
      />
      {label ?? meta.label}
    </span>
  );
}
