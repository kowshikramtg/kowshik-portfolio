import { cn } from "@/lib/utils";

interface CompareDatum {
  label: string;
  a: number;
  b: number;
}

interface CompareBarsProps {
  title: string;
  unit: string;
  aLabel: string;
  bLabel: string;
  data: CompareDatum[];
  /** Fixed axis maximum so related charts share a scale. */
  max?: number;
  decimals?: number;
}

/**
 * Horizontal paired bars built from HTML so they reflow on phones. The values
 * are printed on the bars, so the chart never relies on colour or length alone.
 */
export function CompareBars({
  title,
  unit,
  aLabel,
  bLabel,
  data,
  max,
  decimals = 2,
}: CompareBarsProps) {
  const top = max ?? Math.max(...data.flatMap((d) => [d.a, d.b]));
  const fmt = (n: number) => n.toFixed(decimals);
  return (
    <div role="group" aria-label={title} className="space-y-4">
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs" aria-hidden="true">
        <li className="flex items-center gap-1.5">
          <span className="size-2.5 bg-zinc-300" /> {aLabel}
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-2.5 bg-foreground" /> {bLabel}
        </li>
      </ul>
      {data.map((d) => (
        <div key={d.label} className="space-y-1.5">
          <p className="text-sm font-medium">{d.label}</p>
          {[
            { v: d.a, name: aLabel, bar: "bg-zinc-300" },
            { v: d.b, name: bLabel, bar: "bg-foreground" },
          ].map((row) => (
            <div key={row.name} className="flex items-center gap-3">
              <div className="relative h-5 flex-1 bg-muted/60">
                <div
                  className={cn("h-full", row.bar)}
                  style={{ width: `${Math.max((row.v / top) * 100, 0.4)}%` }}
                />
              </div>
              <span className="w-20 shrink-0 text-right font-mono text-xs tabular-nums">
                {fmt(row.v)} {unit}
                <span className="sr-only"> ({row.name})</span>
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

interface Point {
  x: number;
  y: number;
}

interface LineChartProps {
  title: string;
  points: Point[];
  xLabel: string;
  yLabel: string;
  yTicks: number[];
  decimals?: number;
}

/** Single-series line chart with every point labelled by a table below it. */
export function LineChart({
  title,
  points,
  xLabel,
  yLabel,
  yTicks,
  decimals = 3,
}: LineChartProps) {
  const W = 560;
  const H = 220;
  const m = { t: 14, r: 16, b: 38, l: 56 };
  const xs = points.map((p) => p.x);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...yTicks);
  const y1 = Math.max(...yTicks);
  const sx = (x: number) => m.l + ((x - x0) / (x1 - x0)) * (W - m.l - m.r);
  const sy = (y: number) => H - m.b - ((y - y0) / (y1 - y0)) * (H - m.t - m.b);
  const path = points
    .map((p, i) => `${i ? "L" : "M"}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`)
    .join(" ");
  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={title}
        className="h-auto w-full max-w-xl"
      >
        <title>{title}</title>
        {yTicks.map((t) => (
          <g key={t}>
            <line
              x1={m.l}
              x2={W - m.r}
              y1={sy(t)}
              y2={sy(t)}
              className="stroke-border"
              strokeWidth={1}
            />
            <text
              x={m.l - 8}
              y={sy(t) + 4}
              textAnchor="end"
              className="fill-muted-foreground"
              fontSize={13}
            >
              {t.toFixed(2)}
            </text>
          </g>
        ))}
        <path d={path} fill="none" className="stroke-foreground" strokeWidth={2} />
        {points.map((p) => (
          <circle
            key={p.x}
            cx={sx(p.x)}
            cy={sy(p.y)}
            r={3.5}
            className="fill-background stroke-foreground"
            strokeWidth={2}
          />
        ))}
        {points.map((p) => (
          <text
            key={`x${p.x}`}
            x={sx(p.x)}
            y={H - m.b + 18}
            textAnchor="middle"
            className="fill-muted-foreground"
            fontSize={13}
          >
            {p.x}
          </text>
        ))}
        <text
          x={(m.l + W - m.r) / 2}
          y={H - 4}
          textAnchor="middle"
          className="fill-muted-foreground"
          fontSize={13}
        >
          {xLabel}
        </text>
        <text
          x={14}
          y={(m.t + H - m.b) / 2}
          textAnchor="middle"
          transform={`rotate(-90 14 ${(m.t + H - m.b) / 2})`}
          className="fill-muted-foreground"
          fontSize={13}
        >
          {yLabel}
        </text>
      </svg>
      <p className="sr-only">
        {points.map((p) => `${xLabel} ${p.x}: ${p.y.toFixed(decimals)}`).join("; ")}
      </p>
    </div>
  );
}
