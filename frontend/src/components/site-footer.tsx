import { LogoMark } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:px-6">
        <span className="flex items-center gap-2">
          <LogoMark className="size-6" />
          CareerLens AI
        </span>
        <span>AI-Powered Career &amp; Skill Gap Analyzer</span>
      </div>
    </footer>
  );
}
