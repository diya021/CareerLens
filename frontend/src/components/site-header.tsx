import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { buttonMd, primaryButton } from "./button-styles";
import { Logo } from "./logo";

const linkClass =
  "rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
const activeClass = "bg-accent text-foreground";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const links = (
    <>
      <Link to="/" className={linkClass} activeProps={{ className: activeClass }} activeOptions={{ exact: true }} onClick={close}>
        Home
      </Link>
      <Link to="/analyze" className={linkClass} activeProps={{ className: activeClass }} onClick={close}>
        Analyze
      </Link>
      <Link to="/results" className={linkClass} activeProps={{ className: activeClass }} onClick={close}>
        Results
      </Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/75 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" aria-label="CareerLens AI home" onClick={close}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/analyze" className={`${primaryButton} ${buttonMd} max-sm:hidden`}>
            Analyze My Resume
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav aria-label="Mobile" className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
          {links}
        </nav>
      ) : null}
    </header>
  );
}
