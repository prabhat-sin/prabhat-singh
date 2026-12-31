import { SKILL_GROUPS } from "../data/resume";
import { Reveal } from "./Reveal";

export function SkillsMatrix() {
  return (
    <section id="capabilities" className="border-b border-hairline py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent">
              03 / Technical Skills
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
              Tools, Languages &amp; Craft
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Core languages, frameworks, speech/NLP pipelines, and leadership skills applied
            across internships, startups, and builds.
          </p>
        </div>

        <Reveal>
          <div className="border-t border-b border-hairline">
            {/* Table column header on desktop */}
            <div className="hidden grid-cols-12 gap-6 border-b border-hairline py-3 font-mono text-[10px] tracking-[0.15em] uppercase text-ink-subtle md:grid">
              <div className="col-span-3">Domain</div>
              <div className="col-span-6">Stack &amp; Proficiencies</div>
              <div className="col-span-3">Applied Context</div>
            </div>

            <div className="divide-y divide-hairline">
              {SKILL_GROUPS.map((group, index) => (
                <div
                  key={group.category}
                  className="grid grid-cols-1 gap-3 py-6 transition-colors hover:bg-surface/70 md:grid-cols-12 md:items-baseline md:gap-6 md:px-2"
                >
                  <div className="min-w-0 md:col-span-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] text-accent">
                        0{index + 1}
                      </span>
                      <h3 className="text-sm font-semibold tracking-tight text-ink">
                        {group.category}
                      </h3>
                    </div>
                  </div>

                  <div className="min-w-0 md:col-span-6">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[14.5px] font-medium text-ink">
                      {group.items.map((item, itemIdx) => (
                        <span key={item} className="inline-flex items-center gap-2.5">
                          <span>{item}</span>
                          {itemIdx < group.items.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="h-1 w-1 bg-hairline-strong"
                            />
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="min-w-0 md:col-span-3">
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {group.application}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
