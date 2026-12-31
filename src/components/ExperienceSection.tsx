import { EXPERIENCES } from "../data/resume";
import { Reveal } from "./Reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-hairline py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left rail */}
          <div className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent">
                01 / Experience
              </div>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                Work &amp; Startup Journey
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
                Bridging full-stack client engineering with early-stage product design and
                safety-focused data analytics.
              </p>
            </div>
          </div>

          {/* Right entries */}
          <div className="min-w-0 lg:col-span-8">
            <div className="divide-y divide-hairline border-t border-b border-hairline">
              {EXPERIENCES.map((exp, idx) => (
                <Reveal key={exp.id} delayMs={idx * 80}>
                  <article className="py-8 first:pt-7 last:pb-7 sm:py-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-center gap-3 font-mono text-xs text-ink-subtle">
                        <span className="text-accent">{exp.index}</span>
                        <span>{exp.period}</span>
                      </div>
                      <div className="font-mono text-xs text-ink-subtle">
                        {exp.location}
                        {exp.mode ? ` · ${exp.mode}` : ""}
                      </div>
                    </div>

                    <div className="mt-3">
                      <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 font-serif text-lg italic text-amber-warm">
                        {exp.organization}
                      </p>
                    </div>

                    <p className="mt-4 text-[15px] leading-relaxed text-ink/90">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {exp.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-3 shrink-0 bg-accent"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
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
