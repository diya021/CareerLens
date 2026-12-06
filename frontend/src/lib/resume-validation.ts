export const MAX_RESUME_BYTES = 5 * 1024 * 1024;

interface FileLike {
  name: string;
  type: string;
  size: number;
}

/** Returns a friendly message when the file can't be used, or null when it is fine. */
export function validateResumeFile(file: FileLike): string | null {
  const hasPdfName = file.name.toLowerCase().endsWith(".pdf");
  const hasPdfType = file.type === "application/pdf" || file.type === "";
  if (!hasPdfName || !hasPdfType) {
    return "That file isn't a PDF. Please upload your resume as a PDF.";
  }
  if (file.size === 0) {
    return "That PDF looks empty. Please choose another file.";
  }
  if (file.size > MAX_RESUME_BYTES) {
    return `That PDF is ${formatFileSize(file.size)}. The maximum size is 5 MB.`;
  }
  return null;
}

export function validateResumeText(value: string): string | null {
  return value.trim() ? null : "Paste your resume text so we have something to analyze.";
}

export function validateJobDescription(value: string): string | null {
  return value.trim() ? null : "Add the job description you want to be matched against.";
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
