import { FileText, UploadCloud, X } from "lucide-react";
import { useId, useRef, useState, type DragEvent } from "react";

import { formatFileSize } from "@/lib/resume-validation";
import { cn } from "@/lib/utils";

interface UploadDropzoneProps {
  file: File | null;
  error: string | null;
  disabled?: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
}

export function UploadDropzone({ file, error, disabled = false, onSelect, onRemove }: UploadDropzoneProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) return;
    const dropped = event.dataTransfer.files[0];
    if (dropped) onSelect(dropped);
  };

  return (
    <div>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept="application/pdf,.pdf"
        className="peer sr-only"
        disabled={disabled}
        aria-label="Resume PDF"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => {
          const chosen = event.target.files?.[0];
          if (chosen) onSelect(chosen);
          event.target.value = "";
        }}
      />
      <label
        htmlFor={inputId}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring",
          dragging ? "border-primary-glow bg-accent" : "border-input bg-surface hover:border-primary-glow/70",
          error && "border-missing/70",
          disabled && "cursor-not-allowed opacity-60",
        )}
      >
        <span className="flex size-14 items-center justify-center rounded-2xl bg-brand text-primary-foreground shadow-glow">
          <UploadCloud className="size-7" aria-hidden="true" />
        </span>
        <span className="text-base font-semibold text-foreground">
          {dragging ? "Drop your resume here" : "Drag and drop your resume"}
        </span>
        <span className="text-sm text-muted-foreground">
          or <span className="font-semibold text-primary-glow underline underline-offset-4">browse your files</span>{" "}
          · PDF only, up to 5 MB
        </span>
      </label>

      {file ? (
        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-matched/30 bg-matched/10 px-4 py-3">
          <FileText className="size-5 shrink-0 text-matched" aria-hidden="true" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{file.name}</p>
            <p className="text-xs text-muted-foreground">{formatFileSize(file.size)} · ready to analyze</p>
          </div>
          <button
            type="button"
            onClick={onRemove}
            disabled={disabled}
            aria-label={`Remove ${file.name}`}
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-sm font-medium text-missing">
          {error}
        </p>
      ) : null}
    </div>
  );
}
