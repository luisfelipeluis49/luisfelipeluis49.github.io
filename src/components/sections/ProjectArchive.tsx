"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderGit2 } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projects } from "@/data/projects";
import type { ProjectFilterKey } from "@/data/types";
import { uiCopy } from "@/data/ui";

export function ProjectArchive() {
  const { locale } = usePreferences();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterKey>("all");
  const copy = uiCopy.sections.archive;

  const filterCounts = useMemo(() => {
    const counts: Record<ProjectFilterKey, number> = {
      all: projects.length,
      production: 0,
      "systems-ai": 0,
      "hackathons-academic": 0,
      "client-prototypes": 0,
    };
    for (const project of projects) {
      for (const f of project.filters) {
        counts[f] += 1;
      }
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.filters.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="archive" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <SectionHeader
        index={copy.index}
        tag={copy.tag}
        title={copy.title[locale]}
        subtitle={copy.subtitle[locale]}
      />

      {/* TUI-inspired filter command bar */}
      <div className="mb-6 border border-[var(--rule)] bg-[var(--surface)] p-3 sm:p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
          <span>$ filter --category={activeFilter}</span>
          <span>
            {copy.showing[locale]} {filteredProjects.length} {copy.of[locale]} {projects.length}{" "}
            {copy.projectsWord[locale]}
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {uiCopy.filters.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.key)}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 font-mono text-xs transition-colors ${
                  isActive
                    ? "border-[var(--rule-strong)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--rule)] bg-[var(--bg)] text-[var(--ink-muted)] hover:border-[var(--rule-strong)] hover:text-[var(--ink)]"
                }`}
              >
                <span>{filter.label[locale]}</span>
                <span className="opacity-70">[{filterCounts[filter.key]}]</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial numbered index rows */}
      <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="group grid gap-4 py-5 transition-colors hover:bg-[var(--surface)]/70 sm:px-3 md:grid-cols-12 md:items-start"
          >
            {/* Number + Title + Badges */}
            <div className="md:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {project.index}
                </span>
                <h3 className="font-serif text-xl font-medium tracking-tight text-[var(--ink)] transition-transform duration-150 group-hover:translate-x-1">
                  {project.title}
                </h3>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5 pl-0 sm:pl-7">
                <CategoryBadge
                  label={project.categoryLabel[locale]}
                  tone={project.badgeTone}
                  isPrototype={project.isPrototype}
                />
              </div>

              {project.repositoryNote ? (
                <p className="mt-2 flex items-center gap-1.5 pl-0 font-mono text-[11px] text-[var(--accent)] sm:pl-7">
                  <FolderGit2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{project.repositoryNote[locale]}</span>
                </p>
              ) : null}
            </div>

            {/* Summary + Stack */}
            <div className="md:col-span-6">
              <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                {project.summary[locale]}
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-[var(--rule)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3 md:col-span-2 md:flex-col md:items-end md:gap-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
              >
                <span>
                  {project.urlType === "live"
                    ? uiCopy.sections.featured.visitLive[locale]
                    : uiCopy.sections.featured.viewRepo[locale]}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {project.featured ? (
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent)] hover:underline"
                >
                  <span>{uiCopy.sections.featured.readCaseStudy[locale]}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
