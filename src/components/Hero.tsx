import { useState } from "react";
import { PROFILE } from "../data/resume";
import { ArrowDownIcon, ArrowUpRightIcon, CheckIcon, CopyIcon, PrintIcon } from "./Icons";

export function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="border-b border-hairline pt-8 pb-14 sm:pt-12 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top personal banner strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-subtle sm:mb-12">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 bg-accent" aria-hidden="true" />
            <span>Personal Portfolio</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-muted">
            {PROFILE.roles.map((role, idx) => (
              <span key={role} className="inline-flex items-center gap-3">
                <span>{role}</span>
                {idx < PROFILE.roles.length - 1 && (
                  <span aria-hidden="true" className="text-hairline-strong">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Asymmetric 12-column editorial spread: Intro + Studio Portrait */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <h1 className="font-serif text-[2.25rem] leading-[1.04] font-normal tracking-[-0.025em] text-ink sm:text-[3.85rem] lg:text-[4.5rem]">
              {PROFILE.name}
            </h1>

            <p className="mt-6 max-w-2xl font-serif text-xl leading-[1.38] text-ink/95 sm:text-2xl">
              {PROFILE.headline}
            </p>

            <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-ink-muted sm:text-base">
              {PROFILE.bio}
            </p>

            {/* Primary action bar */}
            <div className="no-print mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 bg-accent px-5 py-3 text-xs font-semibold tracking-[0.1em] uppercase text-canvas transition-colors hover:bg-accent-hover"
              >
                <span>View Projects</span>
                <ArrowDownIcon className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex max-w-full cursor-pointer items-center gap-2 border border-hairline-strong bg-surface px-3.5 py-3 font-mono text-[11px] text-ink transition-colors hover:border-accent sm:gap-2.5 sm:px-4 sm:text-xs"
              >
                {copiedEmail ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 shrink-0 text-accent" />
                    <span className="text-accent">Copied Email</span>
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5 shrink-0 text-ink-subtle" />
                    <span className="truncate">{PROFILE.email}</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="editorial-link ml-1 font-mono text-xs tracking-wider uppercase text-ink-muted hover:text-accent"
              >
                <span>Send Mail</span>
                <ArrowUpRightIcon className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Right column: Studio Portrait Frame */}
          <aside className="min-w-0 lg:col-span-5">
            <figure className="mx-auto max-w-sm border border-hairline bg-surface p-3 lg:ml-auto lg:max-w-[390px]">
              <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] tracking-[0.14em] uppercase text-ink-subtle">
                <span className="text-accent">Portrait</span>
                <span>{PROFILE.location}</span>
              </div>

              <div className="aspect-[709/871] w-full overflow-hidden border border-hairline bg-surface-elevated">
                <img
                  src="/prabhat-portrait.jpg"
                  alt="Studio portrait of Prabhat Vinod Singh"
                  width={709}
                  height={871}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <figcaption className="mt-2.5 flex items-center justify-between px-1 font-mono text-[11px] text-ink-muted">
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="transition-colors hover:text-accent"
                >
                  Tel: {PROFILE.phone}
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex cursor-pointer items-center gap-1.5 text-[10px] tracking-wider uppercase text-ink-subtle transition-colors hover:text-accent"
                >
                  <PrintIcon className="h-3 w-3" />
                  <span>Print Resume</span>
                </button>
              </figcaption>
            </figure>
          </aside>
        </div>

        {/* Full-width compact Resume At-a-Glance bar */}
        <dl className="mt-12 grid grid-cols-1 border border-hairline bg-surface sm:grid-cols-2 lg:grid-cols-5">
          {PROFILE.dossier.map((item, idx) => (
            <div
              key={item.label}
              className={`border-hairline p-4 sm:p-5 ${
                idx < PROFILE.dossier.length - 1 ? "border-b lg:border-b-0 lg:border-r" : ""
              } ${idx % 2 === 0 && idx < 4 ? "sm:border-r" : ""} ${
                idx === 4 ? "sm:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <dt className="font-mono text-[10px] tracking-[0.14em] uppercase text-accent">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-[13px] leading-snug font-medium text-ink">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
