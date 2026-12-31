import { useState } from "react";
import { PROFILE } from "../data/resume";
import { ArrowUpRightIcon } from "./Icons";

const NAV_ITEMS = [
  { id: "experience", num: "01", label: "Experience" },
  { id: "projects", num: "02", label: "Projects" },
  { id: "capabilities", num: "03", label: "Skills" },
  { id: "credentials", num: "04", label: "Credentials" },
  { id: "contact", num: "05", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="group flex items-center gap-3 text-ink">
          <span
            aria-hidden="true"
            className="relative flex h-8 w-8 items-center justify-center border border-hairline-strong bg-surface-elevated font-serif text-sm font-medium tracking-tight text-ink transition-colors group-hover:border-accent"
          >
            {PROFILE.monogram}
            <span className="absolute right-1 bottom-1 h-1.5 w-1.5 bg-accent" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-xs font-semibold tracking-[0.14em] uppercase">
              {PROFILE.shortName}
            </span>
            <span className="mt-1 font-mono text-[11px] text-ink-subtle">
              Mumbai, India
            </span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="editorial-link text-xs font-medium tracking-wide text-ink-muted transition-colors hover:text-ink"
            >
              <span className="font-mono text-[10px] text-accent">{item.num}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 border border-hairline-strong bg-surface px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider uppercase text-ink transition-colors hover:border-accent hover:text-accent sm:inline-flex"
          >
            <span>LinkedIn</span>
            <ArrowUpRightIcon className="h-3 w-3" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="border border-hairline-strong bg-surface px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase text-ink transition-colors hover:border-accent md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-hairline bg-surface px-5 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-hairline">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-accent">{item.num}</span>
              </a>
            ))}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between py-3 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
