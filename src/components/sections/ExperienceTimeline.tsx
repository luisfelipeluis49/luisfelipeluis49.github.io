"use client";

import { usePreferences } from "@/components/providers/PreferencesProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experiences } from "@/data/experience";
import { uiCopy } from "@/data/ui";

export function ExperienceTimeline() {
  const { locale } = usePreferences();
  const copy = uiCopy.sections.experience;

  return (
    <section id="experience" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <SectionHeader
        index={copy.index}
        tag={copy.tag}
        title={copy.title[locale]}
        subtitle={copy.subtitle[locale]}
      />

      <ol className="relative space-y-0 border-l border-[var(--rule)] pl-4 sm:pl-8">
        {experiences.map((exp, idx) => (
          <li
            key={exp.id}
            className={`relative pb-10 ${idx === experiences.length - 1 ? "pb-0" : ""}`}
          >
            {/* Timeline marker */}
            <span
              aria-hidden="true"
              className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 border border-[var(--rule-strong)] sm:-left-[37px] ${
                idx === 0 ? "bg-[var(--accent)] border-[var(--accent)]" : "bg-[var(--bg)]"
              }`}
            />

            <div className="grid gap-4 border-b border-[var(--rule)] pb-10 last:border-b-0 md:grid-cols-12">
              {/* Left metadata column */}
              <div className="md:col-span-4">
                <p className="font-mono text-xs font-medium text-[var(--ink)]">
                  {exp.period[locale]}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                  {exp.location[locale]}
                </p>
                {exp.leadNote ? (
                  <p className="mt-2 inline-block border border-[var(--rule)] bg-[var(--subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                    {exp.leadNote[locale]}
                  </p>
                ) : null}
              </div>

              {/* Right role & bullets column */}
              <div className="md:col-span-8">
                <h3 className="font-serif text-xl font-medium tracking-tight text-[var(--ink)] sm:text-2xl">
                  {exp.company}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[var(--ink-muted)]">
                  {exp.role[locale]}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 font-mono text-[10px] text-[var(--accent)]"
                      >
                        ▸
                      </span>
                      <span>{bullet[locale]}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {exp.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[var(--rule)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
