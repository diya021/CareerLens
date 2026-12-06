import type { AnalysisItem, AnalysisResult } from "@/types/analysis";

type Rec = Record<string, unknown>;

const TITLE_KEYS = [
  "title", "skill", "name", "question", "suggestion", "step", "phase", "topic", "goal", "week",
];
const DETAIL_KEYS = [
  "description", "detail", "details", "reason", "why", "explanation", "action", "actions",
  "tasks", "tip", "answer", "hint", "resources",
];
const META_KEYS = ["priority", "level", "importance", "duration", "timeline", "category", "type"];

const isRec = (value: unknown): value is Rec =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function text(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return value.map(text).filter(Boolean).join(", ");
  if (isRec(value)) return Object.values(value).map(text).filter(Boolean).join(" — ");
  return "";
}

function pick(rec: Rec, keys: string[]): string {
  for (const key of keys) {
    const found = text(rec[key]);
    if (found) return found;
  }
  return "";
}

function humanize(key: string): string {
  const spaced = key.replace(/[_-]+/g, " ").replace(/([a-z])([A-Z0-9])/g, "$1 $2").trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function toItem(value: unknown): AnalysisItem | null {
  if (!isRec(value)) {
    const title = text(value);
    return title ? { title } : null;
  }
  const detail = pick(value, DETAIL_KEYS);
  const meta = pick(value, META_KEYS);
  const title = pick(value, TITLE_KEYS) || detail || text(value);
  if (!title) return null;
  return {
    title,
    ...(detail && detail !== title ? { detail } : {}),
    ...(meta ? { meta } : {}),
  };
}

/** Accepts a list of strings or objects, an object keyed by step, or one string. */
export function toItems(value: unknown): AnalysisItem[] {
  if (Array.isArray(value)) {
    return value.map(toItem).filter((item): item is AnalysisItem => item !== null);
  }
  if (isRec(value)) {
    return Object.entries(value).flatMap(([key, entry]) => {
      const detail = text(entry);
      return detail ? [{ title: humanize(key), detail }] : [];
    });
  }
  const single = toItem(value);
  return single ? [single] : [];
}

export function toSkills(value: unknown): string[] {
  const raw = Array.isArray(value)
    ? value.map((entry) => (isRec(entry) ? pick(entry, ["skill", "name", "title"]) : text(entry)))
    : typeof value === "string"
      ? value.split(",").map((part) => part.trim())
      : [];
  const seen = new Set<string>();
  return raw.filter((skill) => {
    const key = skill.toLowerCase();
    if (!skill || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function toScore(value: unknown): number {
  const parsed = typeof value === "number" ? value : Number.parseFloat(text(value));
  if (!Number.isFinite(parsed)) return 0;
  return Math.min(100, Math.max(0, Math.round(parsed)));
}

/** Turns the raw API body into the shape the dashboard renders. */
export function normalizeAnalysis(raw: unknown): AnalysisResult {
  if (!isRec(raw)) throw new Error("The analysis service returned an unexpected response.");
  const nested = raw["data"];
  const body = !("matchScore" in raw) && isRec(nested) ? nested : raw;
  return {
    matchScore: toScore(body["matchScore"]),
    resumeSkills: toSkills(body["resumeSkills"]),
    jobSkills: toSkills(body["jobSkills"]),
    matchedSkills: toSkills(body["matchedSkills"]),
    partialSkills: toSkills(body["partialSkills"]),
    missingSkills: toSkills(body["missingSkills"]),
    skillGapPriority: toItems(body["skillGapPriority"]),
    roadmap: toItems(body["roadmap"]),
    interviewQuestions: toItems(body["interviewQuestions"]),
    resumeSuggestions: toItems(body["resumeSuggestions"]),
  };
}
