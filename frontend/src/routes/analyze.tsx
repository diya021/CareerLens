import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AlertCircle, FileText, Loader2, RefreshCw, Sparkles, Type } from "lucide-react";
import { useState, type FormEvent } from "react";

import { buttonLg, primaryButton } from "@/components/button-styles";
import { UploadDropzone } from "@/components/upload-dropzone";
import { useAnalysis } from "@/context/analysis-context";
import { validateJobDescription, validateResumeFile, validateResumeText } from "@/lib/resume-validation";
import { cn } from "@/lib/utils";
import { analyzeResumePdf, analyzeResumeText, checkHealth } from "@/services/career-api";

export const Route = createFileRoute("/analyze")({
  head: () => ({
    meta: [
      { title: "Analyze your resume — CareerLens AI" },
      {
        name: "description",
        content: "Upload your resume as a PDF, paste a job description and run an AI skill gap analysis.",
      },
      { property: "og:title", content: "Analyze your resume — CareerLens AI" },
      {
        property: "og:description",
        content: "Upload your resume as a PDF, paste a job description and run an AI skill gap analysis.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnalyzePage,
});

type Mode = "pdf" | "text";

const fieldClass =
  "w-full rounded-xl border border-input bg-surface px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60";

function ServiceStatus() {
  const health = useQuery({
    queryKey: ["api-health"],
    queryFn: checkHealth,
    retry: false,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
  });
  const checking = health.isFetching;
  const online = health.isSuccess && !checking;

  return (
    <div className="flex shrink-0 items-center gap-2 text-sm" aria-live="polite">
      <span
        className={cn(
          "inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 font-medium",
          checking
            ? "border-border text-muted-foreground"
            : online
              ? "border-matched/35 bg-matched/12 text-matched"
              : "border-missing/35 bg-missing/12 text-missing",
        )}
      >
        <span
          className={cn(
            "size-2 rounded-full",
            checking ? "bg-muted-foreground" : online ? "bg-matched" : "bg-missing",
          )}
        />
        {checking ? "Checking analysis service…" : online ? "Analysis service online" : "Analysis service offline"}
      </span>
      {!checking && !online ? (
        <button
          type="button"
          onClick={() => void health.refetch()}
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-medium text-muted-foreground hover:text-foreground"
        >
          <RefreshCw className="size-3.5" aria-hidden="true" />
          Retry
        </button>
      ) : null}
    </div>
  );
}

function AnalyzePage() {
  const navigate = useNavigate();
  const { setResult } = useAnalysis();

  const [mode, setMode] = useState<Mode>("pdf");
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [jobError, setJobError] = useState<string | null>(null);

  const analysis = useMutation({
    mutationFn: () =>
      mode === "pdf" && file
        ? analyzeResumePdf(file, jobDescription.trim())
        : analyzeResumeText(resumeText.trim(), jobDescription.trim()),
    onSuccess: (result) => {
      setResult(result);
      void navigate({ to: "/results" });
    },
  });
  const busy = analysis.isPending;

  const selectFile = (chosen: File) => {
    const problem = validateResumeFile(chosen);
    setResumeError(problem);
    setFile(problem ? null : chosen);
  };

  const switchMode = (next: Mode) => {
    setMode(next);
    setResumeError(null);
    analysis.reset();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const resumeProblem =
      mode === "pdf"
        ? file
          ? validateResumeFile(file)
          : "Please upload your resume as a PDF first."
        : validateResumeText(resumeText);
    const jobProblem = validateJobDescription(jobDescription);
    setResumeError(resumeProblem);
    setJobError(jobProblem);
    if (resumeProblem || jobProblem) return;
    analysis.mutate();
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Analyze your resume</h1>
          <p className="mt-2 text-muted-foreground">
            Add your resume and the job description to see how well they match.
          </p>
        </div>
        <ServiceStatus />
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6 rounded-3xl border border-border bg-card p-5 shadow-card sm:p-8">
        <fieldset disabled={busy} className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <legend className="float-left text-base font-semibold text-foreground">1. Your resume</legend>
            <div className="inline-flex rounded-full border border-border bg-surface p-1" role="group" aria-label="Resume input type">
              {(
                [
                  { value: "pdf", label: "Upload PDF", icon: FileText },
                  { value: "text", label: "Paste text", icon: Type },
                ] as const
              ).map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={mode === value}
                  onClick={() => switchMode(value)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                    mode === value ? "bg-brand text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {mode === "pdf" ? (
            <UploadDropzone
              file={file}
              error={resumeError}
              disabled={busy}
              onSelect={selectFile}
              onRemove={() => setFile(null)}
            />
          ) : (
            <div>
              <textarea
                aria-label="Resume text"
                aria-invalid={resumeError ? true : undefined}
                aria-describedby={resumeError ? "resume-text-error" : undefined}
                rows={9}
                value={resumeText}
                onChange={(event) => {
                  setResumeText(event.target.value);
                  if (resumeError) setResumeError(null);
                }}
                placeholder="Paste the full text of your resume here…"
                className={fieldClass}
              />
              {resumeError ? (
                <p id="resume-text-error" role="alert" className="mt-2 text-sm font-medium text-missing">
                  {resumeError}
                </p>
              ) : null}
            </div>
          )}
        </fieldset>

        <div>
          <label htmlFor="job-description" className="text-base font-semibold text-foreground">
            2. Job description
          </label>
          <p className="mt-1 text-sm text-muted-foreground">
            Paste the full posting — responsibilities and requirements included.
          </p>
          <textarea
            id="job-description"
            rows={9}
            disabled={busy}
            aria-invalid={jobError ? true : undefined}
            aria-describedby={jobError ? "job-description-error" : undefined}
            value={jobDescription}
            onChange={(event) => {
              setJobDescription(event.target.value);
              if (jobError) setJobError(null);
            }}
            placeholder="Paste the job description here…"
            className={`${fieldClass} mt-3`}
          />
          <div className="mt-2 flex items-start justify-between gap-4 text-sm">
            {jobError ? (
              <p id="job-description-error" role="alert" className="font-medium text-missing">
                {jobError}
              </p>
            ) : (
              <span />
            )}
            <span className="shrink-0 text-muted-foreground">{jobDescription.trim().length} characters</span>
          </div>
        </div>

        {analysis.isError ? (
          <div role="alert" className="flex gap-3 rounded-xl border border-missing/35 bg-missing/10 p-4">
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-missing" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-semibold text-foreground">We couldn't finish the analysis</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {analysis.error instanceof Error ? analysis.error.message : "Something went wrong. Please try again."}
              </p>
            </div>
          </div>
        ) : null}

        {busy ? (
          <div role="status" className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4">
            <Loader2 className="size-6 shrink-0 animate-spin text-primary-glow" aria-hidden="true" />
            <div>
              <p className="font-semibold text-foreground">Analyzing your resume…</p>
              <p className="text-sm text-muted-foreground">
                Comparing your skills with the job description. This can take a little while.
              </p>
            </div>
          </div>
        ) : null}

        <button type="submit" disabled={busy} className={`${primaryButton} ${buttonLg} w-full`}>
          {busy ? (
            <Loader2 className="size-5 animate-spin" aria-hidden="true" />
          ) : (
            <Sparkles className="size-5" aria-hidden="true" />
          )}
          {busy ? "Analyzing…" : "Analyze"}
        </button>
      </form>
    </div>
  );
}
