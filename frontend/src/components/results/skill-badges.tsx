import { EmptyNote } from "@/components/section-card";
import { cn } from "@/lib/utils";

export type SkillTone = "matched" | "partial" | "missing" | "neutral";

export const toneStyles: Record<SkillTone, { badge: string; dot: string; bar: string; text: string }> = {
  matched: {
    badge: "border-matched/35 bg-matched/12 text-matched",
    dot: "bg-matched",
    bar: "bg-matched",
    text: "text-matched",
  },
  partial: {
    badge: "border-partial/35 bg-partial/12 text-partial",
    dot: "bg-partial",
    bar: "bg-partial",
    text: "text-partial",
  },
  missing: {
    badge: "border-missing/35 bg-missing/12 text-missing",
    dot: "bg-missing",
    bar: "bg-missing",
    text: "text-missing",
  },
  neutral: {
    badge: "border-border bg-muted text-foreground",
    dot: "bg-muted-foreground",
    bar: "bg-muted-foreground",
    text: "text-muted-foreground",
  },
};

export function SkillBadge({ label, tone }: { label: string; tone: SkillTone }) {
  return (
    <li className={cn("rounded-full border px-3 py-1.5 text-sm font-medium", toneStyles[tone].badge)}>
      {label}
    </li>
  );
}

export function SkillBadgeList({ skills, tone, empty }: { skills: string[]; tone: SkillTone; empty: string }) {
  if (skills.length === 0) return <EmptyNote>{empty}</EmptyNote>;
  return (
    <ul className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <SkillBadge key={skill} label={skill} tone={tone} />
      ))}
    </ul>
  );
}
