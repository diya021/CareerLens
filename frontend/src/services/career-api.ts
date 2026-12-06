/**
 * All calls to the external CareerLens analysis API live here.
 * Point the app at another server by setting VITE_API_BASE_URL.
 */
import { normalizeAnalysis } from "@/lib/normalize-analysis";
import type { AnalysisResult } from "@/types/analysis";

const configuredBase: unknown = import.meta.env["VITE_API_BASE_URL"];

export const API_BASE_URL = (
  typeof configuredBase === "string" && configuredBase ? configuredBase : "http://localhost:5000"
).replace(/\/+$/, "");

export const API_ENDPOINTS = {
  health: "/api/health",
  analyzePdf: "/api/career-analyze-pdf",
  analyzeText: "/api/career-analyze",
} as const;

export class ApiError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function messageFromBody(body: unknown): string {
  if (typeof body !== "object" || body === null) return "";
  const rec = body as Record<string, unknown>;
  for (const key of ["message", "error"]) {
    const value = rec[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return "";
}

function messageFromStatus(status: number): string {
  if (status === 413) return "That file is too large for the analysis service.";
  if (status === 404) return "The analysis service doesn't have this endpoint yet.";
  if (status >= 500) return "The analysis service ran into a problem. Please try again in a moment.";
  return "The analysis service couldn't process that request. Please check your inputs.";
}

async function request(path: string, init?: RequestInit): Promise<unknown> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, init);
  } catch {
    throw new ApiError(
      `We couldn't reach the analysis service at ${API_BASE_URL}. Make sure it is running and try again.`,
    );
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }

  const failed =
    typeof body === "object" && body !== null && (body as Record<string, unknown>)["success"] === false;
  if (!response.ok || failed) {
    throw new ApiError(messageFromBody(body) || messageFromStatus(response.status), response.status);
  }
  if (body === null) {
    throw new ApiError("The analysis service returned an unexpected response.", response.status);
  }
  return body;
}

/** GET /api/health — resolves when the service answers, rejects otherwise. */
export async function checkHealth(): Promise<true> {
  await request(API_ENDPOINTS.health);
  return true;
}

/** POST /api/career-analyze-pdf — multipart form with `resume` and `jobDescription`. */
export async function analyzeResumePdf(resume: File, jobDescription: string): Promise<AnalysisResult> {
  const form = new FormData();
  form.append("resume", resume);
  form.append("jobDescription", jobDescription);
  const body = await request(API_ENDPOINTS.analyzePdf, { method: "POST", body: form });
  return normalizeAnalysis(body);
}

/** POST /api/career-analyze — JSON with `resumeText` and `jobDescription`. */
export async function analyzeResumeText(
  resumeText: string,
  jobDescription: string,
): Promise<AnalysisResult> {
  const body = await request(API_ENDPOINTS.analyzeText, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resumeText, jobDescription }),
  });
  return normalizeAnalysis(body);
}
