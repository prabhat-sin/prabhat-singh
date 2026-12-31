import { ACHIEVEMENTS, EDUCATION, LEADERSHIP } from "../data/resume";
import { Reveal } from "./Reveal";

export function CredentialsBand() {
  return (
    <section
      id="credentials"
      className="border-b border-hairline bg-surface py-16 text-ink sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent">
              04 / Achievements, Leadership &amp; Education
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
              Recognition &amp; Foundation
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            National competition honors, campus safety leadership under UGC and Human Rights
            guidelines, and ongoing AI/ML engineering studies.
          </p>
        </div>

        {/* Achievements 4-cell architectural ledger */}
        <Reveal>
          <div className="grid grid-cols-1 border border-hairline bg-surface-elevated sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((item, idx) => (
              <div
                key={item.index}
                className={`flex flex-col justify-between border-hairline p-6 ${
                  idx < ACHIEVEMENTS.length - 1 ? "border-b lg:border-b-0 lg:border-r" : ""
                } ${idx === 0 || idx === 2 ? "sm:border-r" : ""} ${
                  idx === 2 ? "sm:border-b-0" : ""
                }`}
              >
                <div>
                  <div className="font-mono text-[11px] tracking-widest text-accent">
                    {item.index}
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-normal text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-amber-warm">
                    {item.context}
                  </p>
                </div>
                <p className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Lower two-column split: Leadership + Education */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Campus Leadership */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between border-b border-hairline pb-3">
              <h3 className="font-mono text-xs tracking-[0.14em] uppercase text-ink">
                Leadership &amp; Campus Involvement
              </h3>
              <span className="font-mono text-[11px] text-ink-subtle">
                Universal College of Engineering
              </span>
            </div>

            <div className="divide-y divide-hairline">
              {LEADERSHIP.map((item, idx) => (
                <Reveal key={item.role} delayMs={idx * 60}>
                  <article className="py-6 first:pt-2 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-lg font-semibold tracking-tight text-ink">
                        {item.role}
                      </h4>
                      <span className="font-mono text-xs text-accent">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-ink-subtle">
                      {item.organization} · {item.location}
                    </p>
                    <ul className="mt-3.5 space-y-2">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-3 shrink-0 bg-accent"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mb-6 flex items-center justify-between border-b border-hairline pb-3">
              <h3 className="font-mono text-xs tracking-[0.14em] uppercase text-ink">
                Education
              </h3>
              <span className="font-mono text-[11px] text-ink-subtle">
                2021 — 2027
              </span>
            </div>

            <div className="space-y-5">
              {EDUCATION.map((edu, idx) => (
                <Reveal key={edu.degree} delayMs={idx * 70}>
                  <article className="border border-hairline bg-surface-elevated p-6">
                    <div className="font-mono text-[11px] tracking-wider text-accent">
                      {edu.period}
                    </div>
                    <h4 className="mt-2.5 font-serif text-xl font-normal leading-snug text-ink">
                      {edu.degree}
                    </h4>
                    <p className="mt-2 text-sm font-medium text-ink/90">
                      {edu.institution}
                    </p>
                    <p className="mt-1 font-mono text-xs text-ink-subtle">
                      {edu.affiliation}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
