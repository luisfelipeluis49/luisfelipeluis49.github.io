"use client";

import { Award, GraduationCap, Languages } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { education, honors } from "@/data/education";
import { profile } from "@/data/profile";
import { uiCopy } from "@/data/ui";

export function HonorsEducation() {
  const { locale } = usePreferences();
  const copy = uiCopy.sections.honors;

  return (
    <section id="honors" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <SectionHeader
        index={copy.index}
        tag={copy.tag}
        title={copy.title[locale]}
      />

      {/* Honors & Awards 3-column strip */}
      <div>
        <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--ink-muted)]">
          <Award className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{copy.awardsLabel[locale]}</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {honors.map((honor) => (
            <article
              key={honor.id}
              className="flex flex-col justify-between border border-[var(--rule)] bg-[var(--surface)] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block border border-[var(--award-border)] bg-[var(--award-bg)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--award-ink)]">
                    {honor.placement[locale]}
                  </span>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {honor.year}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-lg font-medium leading-snug text-[var(--ink)]">
                  {honor.event}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--accent)]">
                  {honor.project}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {honor.summary[locale]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Education & Spoken Languages */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--ink-muted)]">
            <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{copy.educationLabel[locale]}</span>
          </div>

          <div className="divide-y divide-[var(--rule)] border border-[var(--rule)] bg-[var(--surface)]">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-1 p-4 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <div>
                  <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)]">{edu.degree[locale]}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-[var(--ink-muted)]">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--ink-muted)]">
            <Languages className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>{copy.languagesLabel[locale]}</span>
          </div>

          <div className="divide-y divide-[var(--rule)] border border-[var(--rule)] bg-[var(--surface)]">
            {profile.spokenLanguages.map((lang) => (
              <div
                key={lang.name.en}
                className="flex items-center justify-between gap-2 px-4 py-3 text-sm"
              >
                <span className="font-medium text-[var(--ink)]">{lang.name[locale]}</span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {lang.level[locale]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
