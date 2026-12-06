import { CheckCircle2 } from "lucide-react";

import { EmptyNote } from "@/components/section-card";
import type { AnalysisItem } from "@/types/analysis";

import { toneStyles, type SkillTone } from "./skill-badges";

type Variant = "ranked" | "timeline" | "numbered" | "check";

function metaTone(meta: string): SkillTone {
  if (/high|critical|urgent/i.test(meta)) return "missing";
  if (/medium|moderate/i.test(meta)) return "partial";
  if (/low|optional/i.test(meta)) return "matched";
  return "neutral";
}

function Meta({ meta }: { meta: string }) {
  return (
    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${toneStyles[metaTone(meta)].badge}`}>
      {meta}
    </span>
  );
}

function Body({ item }: { item: AnalysisItem }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2">
        <p className="font-medium text-foreground">{item.title}</p>
        {item.meta ? <Meta meta={item.meta} /> : null}
      </div>
      {item.detail ? <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p> : null}
    </div>
  );
}

export function ItemList({ items, variant, empty }: { items: AnalysisItem[]; variant: Variant; empty: string }) {
  if (items.length === 0) return <EmptyNote>{empty}</EmptyNote>;

  if (variant === "timeline") {
    return (
      <ol className="relative ml-3 space-y-6 border-l border-border pl-7">
        {items.map((item, index) => (
          <li key={`${index}-${item.title}`} className="relative">
            <span className="absolute -left-[2.6rem] top-0 flex size-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-primary-foreground shadow-glow">
              {index + 1}
            </span>
            <Body item={item} />
          </li>
        ))}
      </ol>
    );
  }

  if (variant === "check") {
    return (
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={`${index}-${item.title}`} className="flex gap-3 rounded-xl bg-surface p-4">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary-glow" aria-hidden="true" />
            <Body item={item} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={`${index}-${item.title}`} className="flex gap-3 rounded-xl bg-surface p-4">
          <span
            className={
              variant === "ranked"
                ? "flex size-7 shrink-0 items-center justify-center rounded-lg bg-accent text-xs font-bold text-primary-glow"
                : "shrink-0 font-display text-sm font-semibold text-primary-glow"
            }
          >
            {variant === "ranked" ? index + 1 : `Q${index + 1}`}
          </span>
          <Body item={item} />
        </li>
      ))}
    </ol>
  );
}
