"use client";

import { usePreferences } from "@/components/providers/PreferencesProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { skillGroups } from "@/data/skills";
import { uiCopy } from "@/data/ui";

export function SkillsMatrix() {
  const { locale } = usePreferences();
  const copy = uiCopy.sections.skills;

  return (
    <section id="skills" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <SectionHeader
        index={copy.index}
        tag={copy.tag}
        title={copy.title[locale]}
        subtitle={copy.subtitle[locale]}
      />

      {/* TUI-styled capability matrix (no progress bars) */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="flex flex-col border border-[var(--rule)] bg-[var(--surface)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--rule)] bg-[var(--subtle)]/70 px-4 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
              <span>┌─ {group.code}</span>
              <span className="text-[var(--ink)]">{group.title[locale]}</span>
            </div>

            <ul className="flex flex-wrap gap-1.5 p-4" aria-label={group.title[locale]}>
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border border-[var(--rule)] bg-[var(--bg)] px-2.5 py-1 font-mono text-xs text-[var(--ink)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
