import { describe, expect, it } from "vitest";

import { normalizeAnalysis } from "@/lib/normalize-analysis";

describe("normalizeAnalysis", () => {
  it("keeps the API's values and accepts string or object list entries", () => {
    const result = normalizeAnalysis({
      success: true,
      matchScore: 72.4,
      resumeSkills: ["React", "react", "Node.js"],
      jobSkills: ["React", "Docker"],
      matchedSkills: ["React"],
      partialSkills: [{ skill: "Node.js" }],
      missingSkills: ["Docker"],
      skillGapPriority: [{ skill: "Docker", priority: "High", reason: "Listed as required" }],
      roadmap: ["Learn Docker basics"],
      interviewQuestions: [{ question: "Explain hooks" }],
      resumeSuggestions: "Add measurable results",
    });

    expect(result.matchScore).toBe(72);
    expect(result.resumeSkills).toEqual(["React", "Node.js"]);
    expect(result.partialSkills).toEqual(["Node.js"]);
    expect(result.skillGapPriority).toEqual([
      { title: "Docker", detail: "Listed as required", meta: "High" },
    ]);
    expect(result.roadmap).toEqual([{ title: "Learn Docker basics" }]);
    expect(result.interviewQuestions).toEqual([{ title: "Explain hooks" }]);
    expect(result.resumeSuggestions).toEqual([{ title: "Add measurable results" }]);
  });

  it("returns empty sections instead of inventing content", () => {
    const result = normalizeAnalysis({ success: true, matchScore: 40 });
    expect(result.missingSkills).toEqual([]);
    expect(result.roadmap).toEqual([]);
  });
});
