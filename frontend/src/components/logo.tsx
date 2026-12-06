import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-9", className)} aria-hidden="true">
      <defs>
        <linearGradient id="careerlens-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#careerlens-mark)" />
      <circle cx="28" cy="28" r="12" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M37 37l11 11" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M22 30l4 4 8-9"
        fill="none"
        stroke="#fff"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-lg font-semibold tracking-tight text-foreground">
        CareerLens <span className="text-brand">AI</span>
      </span>
    </span>
  );
}
