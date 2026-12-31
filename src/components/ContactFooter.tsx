import { useState } from "react";
import { PROFILE } from "../data/resume";
import { ArrowUpRightIcon, CheckIcon, CopyIcon, PrintIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function ContactFooter() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const copyValue = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <footer id="contact" className="bg-canvas pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 border-b border-hairline pb-14 lg:grid-cols-12 lg:gap-12">
            {/* Left statement */}
            <div className="min-w-0 lg:col-span-6">
              <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent">
                05 / Contact
              </div>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                Let&apos;s Connect
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-muted">
                Open to software engineering, applied AI/ML opportunities, and product
                conversations. Reach out directly via email, phone, or LinkedIn.
              </p>

              <div className="no-print mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-xs font-semibold tracking-[0.1em] uppercase text-canvas transition-colors hover:bg-accent-hover"
                >
                  <span>Email Me</span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-2 border border-hairline-strong bg-surface px-4 py-3 font-mono text-xs uppercase tracking-wider text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <PrintIcon className="h-3.5 w-3.5" />
                  <span>Print / Save Resume</span>
                </button>
              </div>
            </div>

            {/* Right contact ledger */}
            <div className="min-w-0 lg:col-span-6">
              <div className="divide-y divide-hairline border border-hairline bg-surface">
                {/* Email */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-ink-subtle">
                      Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1 block break-all text-sm font-medium text-ink transition-colors hover:text-accent sm:text-base"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.email, "email")}
                    className="no-print inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-hairline-strong bg-canvas px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    {copiedField === "email" ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-accent" />
                        <span className="text-accent">Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-ink-subtle">
                      Phone
                    </div>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="mt-1 block font-mono text-sm font-medium text-ink transition-colors hover:text-accent sm:text-base"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.phone, "phone")}
                    className="no-print inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-hairline-strong bg-canvas px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    {copiedField === "phone" ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-accent" />
                        <span className="text-accent">Copied</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-ink-subtle">
                      LinkedIn
                    </div>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block break-all font-mono text-sm font-medium text-ink transition-colors hover:text-accent"
                    >
                      in/{PROFILE.linkedinHandle}
                    </a>
                  </div>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex shrink-0 items-center gap-1.5 border border-hairline-strong bg-canvas px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted transition-colors hover:border-accent hover:text-ink"
                  >
                    <span>Open</span>
                    <ArrowUpRightIcon className="h-3 w-3" />
                  </a>
                </div>

                {/* Location */}
                <div className="p-5">
                  <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-ink-subtle">
                    Location
                  </div>
                  <div className="mt-1 text-sm font-medium text-ink">
                    {PROFILE.location}, India
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Colophon */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-[11px] text-ink-subtle sm:flex-row sm:items-center">
          <div>
            {PROFILE.name} — {PROFILE.location}
          </div>
          <div className="no-print flex items-center gap-6">
            <span>Personal Portfolio</span>
            <a
              href="#top"
              className="editorial-link uppercase tracking-wider text-ink hover:text-accent"
            >
              Back to Top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
