/** One entry of a list section (priority, roadmap step, question, suggestion). */
export interface AnalysisItem {
  title: string;
  detail?: string;
  meta?: string;
}

/** The analysis as the dashboard renders it, after normalizing the API response. */
export interface AnalysisResult {
  matchScore: number;
  resumeSkills: string[];
  jobSkills: string[];
  matchedSkills: string[];
  partialSkills: string[];
  missingSkills: string[];
  skillGapPriority: AnalysisItem[];
  roadmap: AnalysisItem[];
  interviewQuestions: AnalysisItem[];
  resumeSuggestions: AnalysisItem[];
}
