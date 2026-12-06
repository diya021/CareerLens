import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BarChart3,
  Briefcase,
  CircleCheck,
  CircleDashed,
  CircleX,
  FileUser,
  ListOrdered,
  Map,
  MessagesSquare,
  PencilLine,
  RotateCcw,
  SearchX,
} from "lucide-react";

import { buttonLg, buttonMd, ghostButton, primaryButton } from "@/components/button-styles";
import { ItemList } from "@/components/results/item-list";
import { ScoreRing } from "@/components/results/score-ring";
import { SkillBadgeList } from "@/components/results/skill-badges";
import { SkillBreakdown } from "@/components/results/skill-breakdown";
import { SectionCard } from "@/components/section-card";
import { useAnalysis } from "@/context/analysis-context";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Your analysis results — CareerLens AI" },
      {
        name: "description",
        content: "Your job match score, skill gaps, learning roadmap, interview questions and resume suggestions.",
      },
      { property: "og:title", content: "Your analysis results — CareerLens AI" },
      {
        property: "og:description",
        content: "Your job match score, skill gaps, learning roadmap, interview questions and resume suggestions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResultsPage,
});

function verdict(score: number): { label: string; text: string } {
  if (score >= 75) return { label: "Strong match", text: "Your resume lines up well with this role." };
  if (score >= 50) return { label: "Moderate match", text: "A solid base, with a few gaps worth closing." };
  return { label: "Needs work", text: "Focus on the priority gaps below to improve your match." };
}

function NoAnalysis() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-accent text-primary-glow">
        <SearchX className="size-8" aria-hidden="true" />
      </span>
      <h1 className="mt-6 text-3xl font-bold text-foreground">No analysis yet</h1>
      <p className="mt-3 text-muted-foreground">
        Upload your resume and a job description to see your match score, skill gaps, learning roadmap and
        interview questions here.
      </p>
      <Link to="/analyze" className={`${primaryButton} ${buttonLg} mt-8`}>
        Analyze My Resume
      </Link>
    </div>
  );
}

function ResultsPage() {
  const { result, ready, clear } = useAnalysis();

  if (!ready) return <div className="min-h-[70vh]" />;
  if (!result) return <NoAnalysis />;

  const summary = verdict(result.matchScore);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">Your analysis results</h1>
          <p className="mt-2 text-muted-foreground">How your resume compares with the job description.</p>
        </div>
        <Link to="/analyze" onClick={clear} className={`${ghostButton} ${buttonMd} self-start sm:self-auto`}>
          <RotateCcw className="size-4" aria-hidden="true" />
          New analysis
        </Link>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <SectionCard title="Overall job match" icon={BarChart3}>
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
            <ScoreRing score={result.matchScore} />
            <div className="text-center sm:text-left">
              <p className="font-display text-2xl font-semibold text-foreground">{summary.label}</p>
              <p className="mt-2 text-muted-foreground">{summary.text}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Skill coverage" description="How the job's skills break down" icon={ListOrdered}>
          <SkillBreakdown
            matched={result.matchedSkills.length}
            partial={result.partialSkills.length}
            missing={result.missingSkills.length}
          />
        </SectionCard>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <SectionCard title="Matched skills" icon={CircleCheck} count={result.matchedSkills.length}>
          <SkillBadgeList skills={result.matchedSkills} tone="matched" empty="No fully matched skills were reported." />
        </SectionCard>
        <SectionCard title="Partially matched skills" icon={CircleDashed} count={result.partialSkills.length}>
          <SkillBadgeList skills={result.partialSkills} tone="partial" empty="No partially matched skills were reported." />
        </SectionCard>
        <SectionCard title="Missing skills" icon={CircleX} count={result.missingSkills.length}>
          <SkillBadgeList skills={result.missingSkills} tone="missing" empty="No missing skills were reported." />
        </SectionCard>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <SectionCard
          title="Skill gap priority"
          description="What to work on first"
          icon={ListOrdered}
          count={result.skillGapPriority.length}
        >
          <ItemList items={result.skillGapPriority} variant="ranked" empty="No priorities were reported." />
        </SectionCard>
        <SectionCard
          title="Personalized learning roadmap"
          description="Steps to close your gaps"
          icon={Map}
          count={result.roadmap.length}
        >
          <ItemList items={result.roadmap} variant="timeline" empty="No roadmap was reported." />
        </SectionCard>
        <SectionCard
          title="Interview questions"
          description="Practice for this role"
          icon={MessagesSquare}
          count={result.interviewQuestions.length}
        >
          <ItemList items={result.interviewQuestions} variant="numbered" empty="No interview questions were reported." />
        </SectionCard>
        <SectionCard
          title="Resume improvement suggestions"
          description="Changes that strengthen your resume"
          icon={PencilLine}
          count={result.resumeSuggestions.length}
        >
          <ItemList items={result.resumeSuggestions} variant="check" empty="No suggestions were reported." />
        </SectionCard>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <SectionCard title="Skills found in your resume" icon={FileUser} count={result.resumeSkills.length}>
          <SkillBadgeList skills={result.resumeSkills} tone="neutral" empty="No resume skills were reported." />
        </SectionCard>
        <SectionCard title="Skills the job asks for" icon={Briefcase} count={result.jobSkills.length}>
          <SkillBadgeList skills={result.jobSkills} tone="neutral" empty="No job skills were reported." />
        </SectionCard>
      </div>
    </div>
  );
}
