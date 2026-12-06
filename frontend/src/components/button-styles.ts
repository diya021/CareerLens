const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60";

export const primaryButton = `${base} bg-brand text-primary-foreground shadow-glow hover:brightness-110 active:scale-[0.98]`;
export const ghostButton = `${base} border border-border bg-card/60 text-foreground hover:bg-accent`;
export const buttonMd = "px-5 py-2.5 text-sm";
export const buttonLg = "px-7 py-3.5 text-base";
