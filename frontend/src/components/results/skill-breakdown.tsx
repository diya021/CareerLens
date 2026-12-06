import { toneStyles, type SkillTone } from "./skill-badges";

interface Segment {
  label: string;
  tone: SkillTone;
  count: number;
}

/** Stacked bar plus per-state progress bars for matched, partial and missing skills. */
export function SkillBreakdown({ matched, partial, missing }: { matched: number; partial: number; missing: number }) {
  const segments: Segment[] = [
    { label: "Matched", tone: "matched", count: matched },
    { label: "Partial", tone: "partial", count: partial },
    { label: "Missing", tone: "missing", count: missing },
  ];
  const total = matched + partial + missing;
  const share = (count: number) => (total === 0 ? 0 : Math.round((count / total) * 100));

  return (
    <div className="w-full">
      <div
        className="flex h-3 w-full overflow-hidden rounded-full bg-muted"
        role="img"
        aria-label={`${matched} matched, ${partial} partially matched and ${missing} missing skills`}
      >
        {segments.map((segment) =>
          segment.count > 0 ? (
            <div
              key={segment.label}
              className={toneStyles[segment.tone].bar}
              style={{ width: `${(segment.count / total) * 100}%` }}
            />
          ) : null,
        )}
      </div>

      <dl className="mt-5 grid gap-4">
        {segments.map((segment) => (
          <div key={segment.label}>
            <div className="flex items-center justify-between text-sm">
              <dt className="flex items-center gap-2 font-medium text-foreground">
                <span className={`size-2.5 rounded-full ${toneStyles[segment.tone].dot}`} aria-hidden="true" />
                {segment.label}
              </dt>
              <dd className="text-muted-foreground">
                <span className={`font-semibold ${toneStyles[segment.tone].text}`}>{segment.count}</span> ·{" "}
                {share(segment.count)}%
              </dd>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full ${toneStyles[segment.tone].bar}`}
                style={{ width: `${share(segment.count)}%` }}
              />
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}
