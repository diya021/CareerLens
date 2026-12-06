import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileSearch, MessagesSquare, Route as RouteIcon, Target, Upload } from "lucide-react";

import { buttonLg, ghostButton, primaryButton } from "@/components/button-styles";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CareerLens AI — Discover Your Career Potential with AI" },
      {
        name: "description",
        content:
          "Upload your resume, paste a job description and get a match score, skill gap analysis, learning roadmap and interview preparation.",
      },
      { property: "og:title", content: "CareerLens AI — Discover Your Career Potential with AI" },
      {
        property: "og:description",
        content:
          "Upload your resume, paste a job description and get a match score, skill gap analysis, learning roadmap and interview preparation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Target,
    title: "Skill Gap Analysis",
    text: "See which skills from the job description you already have, which you partly cover and which are missing — ranked by priority.",
  },
  {
    icon: RouteIcon,
    title: "Career Roadmap",
    text: "Get a personalized, step-by-step learning roadmap that closes your most important gaps first.",
  },
  {
    icon: MessagesSquare,
    title: "Interview Preparation",
    text: "Practice with interview questions tailored to the role and the skills the employer cares about.",
  },
];

const steps = [
  { icon: Upload, title: "Upload your resume", text: "Drop in a PDF or paste the text." },
  { icon: FileSearch, title: "Add the job description", text: "Paste the role you are aiming for." },
  { icon: Target, title: "Get your analysis", text: "Review your match score, gaps and next steps." },
];

function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-6 rounded-[2.5rem] bg-brand opacity-25 blur-3xl" />
      <div className="relative rounded-3xl border border-border bg-card/90 p-6 shadow-card">
        <div className="flex items-center gap-5">
          <svg viewBox="0 0 120 120" className="size-28 -rotate-90">
            <circle cx="60" cy="60" r="48" fill="none" stroke="var(--muted)" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r="48"
              fill="none"
              stroke="var(--primary-glow)"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="302"
              strokeDashoffset="90"
            />
          </svg>
          <div className="flex-1 space-y-3">
            <div className="h-3 w-3/4 rounded-full bg-muted" />
            <div className="h-3 w-full rounded-full bg-muted" />
            <div className="h-3 w-1/2 rounded-full bg-muted" />
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {["bg-matched/25 w-20", "bg-matched/25 w-16", "bg-partial/25 w-24", "bg-missing/25 w-16", "bg-matched/25 w-24", "bg-missing/25 w-20"].map(
            (shape, index) => (
              <span key={index} className={`h-7 rounded-full ${shape}`} />
            ),
          )}
        </div>
        <div className="mt-6 space-y-3">
          <div className="h-2 rounded-full bg-muted">
            <div className="h-full w-4/5 rounded-full bg-matched" />
          </div>
          <div className="h-2 rounded-full bg-muted">
            <div className="h-full w-1/2 rounded-full bg-partial" />
          </div>
          <div className="h-2 rounded-full bg-muted">
            <div className="h-full w-1/4 rounded-full bg-missing" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Index() {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:pt-24">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-sm font-medium text-muted-foreground">
            <span className="size-2 rounded-full bg-primary-glow" />
            AI-Powered Career &amp; Skill Gap Analyzer
          </p>
          <h1 className="mt-6 text-4xl font-bold leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
            Discover Your Career Potential <span className="text-brand">with AI</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Upload your resume and paste the job description you are aiming for. CareerLens AI compares the
            two and shows how well you match, which skills you are missing and exactly what to learn next.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/analyze" className={`${primaryButton} ${buttonLg}`}>
              Analyze My Resume
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <a href="#features" className={`${ghostButton} ${buttonLg}`}>
              See what you get
            </a>
          </div>
        </div>
        <HeroVisual />
      </section>

      <section id="features" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">Everything you need to land the role</h2>
          <p className="mt-3 text-muted-foreground">
            One analysis gives you a clear picture of where you stand and a plan to move forward.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-2xl border border-border bg-card p-7 shadow-card transition-transform duration-200 hover:-translate-y-1"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-primary-foreground shadow-glow">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-card-foreground">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">How it works</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-semibold text-primary-glow">0{index + 1}</span>
                <Icon className="size-5 text-muted-foreground" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6">
        <div className="rounded-3xl bg-brand px-6 py-14 text-center shadow-glow sm:px-12">
          <h2 className="text-3xl font-semibold text-primary-foreground sm:text-4xl">Ready to see how you match?</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">
            It takes a resume and a job description. Your analysis appears in a single dashboard.
          </p>
          <Link
            to="/analyze"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3.5 font-semibold text-background transition-transform hover:scale-[1.03]"
          >
            Analyze My Resume
            <ArrowRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
