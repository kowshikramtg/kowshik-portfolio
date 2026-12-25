import { CODEFORCES, LEETCODE, PRACTICE_CHECKED } from "@/data/practice";

const checked = new Date(`${PRACTICE_CHECKED}T00:00:00Z`).toLocaleDateString(
  "en-GB",
  { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
);

function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="min-w-0">
      <dd className="text-2xl font-semibold tabular-nums leading-none">
        {value}
      </dd>
      <dt className="mt-1 text-xs text-muted-foreground">{label}</dt>
    </div>
  );
}

export function ProblemSolving() {
  const total = LEETCODE.difficulty.reduce((n, d) => n + d.count, 0);
  const shade = ["bg-zinc-300", "bg-zinc-500", "bg-foreground"];
  return (
    <div className="space-y-3">
      <div className="grid gap-x-10 gap-y-6 border-y border-border py-5 md:grid-cols-2">
        <section aria-labelledby="lc-h" className="space-y-3">
          <h3 id="lc-h" className="font-mono text-xs font-semibold uppercase tracking-wider">
            LeetCode
          </h3>
          <dl className="grid grid-cols-3 gap-4">
            <Stat value={LEETCODE.solved} label="problems solved" />
            <Stat value={LEETCODE.contestRating} label="contest rating" />
            <Stat value={LEETCODE.contests} label="contests" />
          </dl>
          <div className="space-y-1.5">
            <div
              className="flex h-2 w-full overflow-hidden"
              role="img"
              aria-label={LEETCODE.difficulty
                .map((d) => `${d.label} ${d.count}`)
                .join(", ")}
            >
              {LEETCODE.difficulty.map((d, i) => (
                <span
                  key={d.label}
                  className={shade[i]}
                  style={{ width: `${(d.count / total) * 100}%` }}
                />
              ))}
            </div>
            <ul className="flex flex-wrap gap-x-4 text-xs text-muted-foreground">
              {LEETCODE.difficulty.map((d, i) => (
                <li key={d.label} className="flex items-center gap-1.5">
                  <span aria-hidden="true" className={`size-2 ${shade[i]}`} />
                  {d.label} <span className="tabular-nums">{d.count}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="cf-h" className="space-y-3">
          <h3 id="cf-h" className="font-mono text-xs font-semibold uppercase tracking-wider">
            Codeforces
          </h3>
          <dl className="grid grid-cols-3 gap-4">
            <Stat value={CODEFORCES.rating} label={`rating · ${CODEFORCES.rank}`} />
            <Stat value={CODEFORCES.solved} label="problems solved" />
            <Stat value={CODEFORCES.contests} label="rated contests" />
          </dl>
          <p className="text-xs text-muted-foreground">
            Peak rating {CODEFORCES.maxRating}. Rating is early: it started
            from the first rated contest in mid-2026.
          </p>
        </section>
      </div>
      <p className="text-xs text-muted-foreground">
        Snapshot from the platforms&rsquo; public data, checked {checked}.
      </p>
    </div>
  );
}
