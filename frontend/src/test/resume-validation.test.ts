import { describe, expect, it } from "vitest";

import { MAX_RESUME_BYTES, validateResumeFile } from "@/lib/resume-validation";

const pdf = (size: number) => ({ name: "resume.pdf", type: "application/pdf", size });

describe("resume upload rules", () => {
  it("accepts PDF files only", () => {
    expect(validateResumeFile(pdf(200_000))).toBeNull();
    expect(
      validateResumeFile({
        name: "resume.docx",
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        size: 200_000,
      }),
    ).toMatch(/PDF/);
    expect(validateResumeFile({ name: "resume.pdf", type: "image/png", size: 200_000 })).toMatch(/PDF/);
  });

  it("allows up to 5 MB and rejects anything larger", () => {
    expect(MAX_RESUME_BYTES).toBe(5 * 1024 * 1024);
    expect(validateResumeFile(pdf(5 * 1024 * 1024))).toBeNull();
    expect(validateResumeFile(pdf(5 * 1024 * 1024 + 1))).toMatch(/5 MB/);
  });
});
