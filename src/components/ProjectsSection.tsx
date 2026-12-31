import { useState } from "react";
import { PROJECTS, type ProjectItem } from "../data/resume";
import { Reveal } from "./Reveal";

function ProjectCaseSheet({ project }: { project: ProjectItem }) {
  const [activeStage, setActiveStage] = useState(0);
  const currentStage = project.architectureFlow[activeStage];
  const activeTechSet = new Set(currentStage?.stageTech ?? []);

  return (
    <article className="border border-hairline bg-surface">
      {/* Top specification bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-surface-elevated px-6 py-3.5 sm:px-8">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] uppercase">
          <span className="font-medium text-accent">Project {project.index}</span>
          <span className="text-hairline-strong" aria-hidden="true">
            /
          </span>
          <span className="text-ink-muted">{project.category}</span>
        </div>
        <div className="font-mono text-[11px] text-ink-subtle">
          {project.stack.slice(0, 3).join(" · ")}
          {project.stack.length > 3 ? ` +${project.stack.length - 3}` : ""}
        </div>
      </div>

      {/* Main 12-column architectural body */}
      <div className="grid grid-cols-1 divide-y divide-hairline lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        {/* Left pane: Identity, Overview, Capabilities, Tech Stack */}
        <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <h3 className="font-serif text-3xl font-normal tracking-tight text-ink sm:text-[2.15rem]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-amber-warm">
              {project.subtitle}
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-ink-muted">
              {project.overview}
            </p>

            {/* Core capabilities grid */}
            <div className="mt-7">
              <div className="mb-3 font-mono text-[10px] tracking-[0.15em] uppercase text-ink-subtle">
                Core Capabilities
              </div>
              <div className="grid grid-cols-1 gap-x-4 gap-y-2 border-t border-hairline pt-3 sm:grid-cols-2">
                {project.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="flex items-center gap-2 text-xs font-medium text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 bg-accent"
                    />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stack strip */}
          <div className="mt-8 border-t border-hairline pt-5">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-ink-subtle">
                Technology Stack
              </span>
              <span className="no-print font-mono text-[10px] text-accent">
                {currentStage?.label}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => {
                const isHighlighted = activeTechSet.has(tech);
                return (
                  <span
                    key={tech}
                    className={`border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      isHighlighted
                        ? "border-accent bg-accent font-medium text-canvas"
                        : "border-hairline bg-canvas text-ink-muted"
                    }`}
                  >
                    {tech}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right pane: Interactive System Flow Schematic + Implementation Highlights */}
        <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          {/* Interactive System Blueprint */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-ink-subtle">
                System Architecture Flow
              </span>
              <span className="no-print font-mono text-[10px] text-ink-subtle">
                Select stage to inspect
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {project.architectureFlow.map((step, idx) => {
                const isActive = activeStage === idx;
                return (
                  <button
                    key={step.label}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    aria-pressed={isActive}
                    className={`cursor-pointer border p-3.5 text-left transition-colors ${
                      isActive
                        ? "border-accent bg-surface-elevated text-ink"
                        : "border-hairline bg-canvas text-ink-muted hover:border-hairline-strong hover:text-ink"
                    }`}
                  >
                    <div
                      className={`font-mono text-[10px] tracking-wider uppercase ${
                        isActive ? "text-accent" : "text-amber-warm"
                      }`}
                    >
                      {step.label}
                    </div>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isActive ? "text-ink/90" : "text-ink-muted"
                      }`}
                    >
                      {step.detail}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Implementation Highlights */}
          <div className="mt-8 border-t border-hairline pt-6">
            <div className="mb-3.5 font-mono text-[10px] tracking-[0.15em] uppercase text-ink-subtle">
              Key Highlights
            </div>
            <ul className="space-y-2.5">
              {project.highlights.map((bullet) => (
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
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-hairline py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div>
            <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent">
              02 / Projects
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
              Selected Engineering Work
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Three academic and independent systems spanning mobile-first safety architecture,
            multilingual conversational voice AI, and Indian legal NLP.
          </p>
        </div>

        <div className="space-y-10">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delayMs={idx * 70}>
              <ProjectCaseSheet project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
