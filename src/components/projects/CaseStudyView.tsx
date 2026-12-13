"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { featuredProjects } from "@/data/projects";
import type { ProjectItem } from "@/data/types";
import { uiCopy } from "@/data/ui";

interface CaseStudyViewProps {
  project: ProjectItem;
}

export function CaseStudyView({ project }: CaseStudyViewProps) {
  const { locale } = usePreferences();
  const copy = uiCopy.caseStudy;
  const detail = project.caseStudy;

  const currentIdx = featuredProjects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx > 0 ? featuredProjects[currentIdx - 1] : featuredProjects[featuredProjects.length - 1];
  const nextProject =
    currentIdx >= 0 && currentIdx < featuredProjects.length - 1
      ? featuredProjects[currentIdx + 1]
      : featuredProjects[0];

  return (
    <article className="px-5 py-12 sm:px-8 sm:py-16">
      {/* Back navigation */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--rule)] pb-4">
        <Link
          href="/#featured"
          className="inline-flex items-center gap-2 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.backToPortfolio[locale]}</span>
        </Link>

        <span className="font-mono text-xs text-[var(--ink-muted)]">
          CASE_STUDY // {project.index}
        </span>
      </div>

      {/* Header */}
      <header>
        <CategoryBadge
          label={project.categoryLabel[locale]}
          tone={project.badgeTone}
          isPrototype={project.isPrototype}
        />

        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[var(--ink)] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
          {project.subtitle[locale]}
        </p>

        {/* TUI-style spec ledger */}
        <div className="mt-8 grid divide-y divide-[var(--rule)] border border-[var(--rule-strong)] bg-[var(--surface)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              {copy.roleLabel[locale]}
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--ink)]">
              {detail ? detail.role[locale] : "Full-Stack Software Engineer"}
            </p>
          </div>

          <div className="p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              KEY METRIC
            </p>
            <p className="mt-1 font-mono text-xs font-medium text-[var(--accent)]">
              {project.highlightMetric ? project.highlightMetric[locale] : project.categoryLabel[locale]}
            </p>
          </div>

          <div className="flex items-center justify-between p-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                EXTERNAL LINK
              </p>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <span>
                  {project.urlType === "live"
                    ? uiCopy.sections.featured.visitLive[locale]
                    : uiCopy.sections.featured.viewRepo[locale]}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Newspaper editorial plate */}
        {project.image ? (
          <figure className="mt-8">
            <div className="newspaper-plate">
              <Image
                src={project.image}
                alt={project.imageCaption ? project.imageCaption[locale] : project.title}
                width={1280}
                height={720}
                priority
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            {project.imageCaption ? (
              <figcaption className="mt-2 font-mono text-[11px] text-[var(--ink-muted)]">
                {project.imageCaption[locale]}
              </figcaption>
            ) : null}
          </figure>
        ) : null}
      </header>

      {/* Case Study Body */}
      {detail ? (
        <div className="mt-12 space-y-12">
          <section>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              {copy.problemHeading[locale]}
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--ink-muted)]">
              <p>{detail.context[locale]}</p>
              <p>{detail.problem[locale]}</p>
            </div>
          </section>

          <section className="border-t border-[var(--rule)] pt-10">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              {copy.architectureHeading[locale]}
            </h2>
            <ul className="mt-5 space-y-3 text-base leading-relaxed text-[var(--ink-muted)]">
              {detail.architecture.map((item, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="mt-1 font-mono text-xs text-[var(--accent)]">
                    0{idx + 1}
                  </span>
                  <span>{item[locale]}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-[var(--rule)] pt-10">
            <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              {copy.impactHeading[locale]}
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {detail.impact.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-[var(--rule)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--ink)]"
                >
                  {item[locale]}
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : null}

      {/* Stack */}
      <section className="mt-12 border-t border-[var(--rule)] pt-8">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
          {copy.stackLabel[locale]}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="border border-[var(--rule)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      {/* Prev / Next Flagship */}
      <nav
        aria-label="Case study pagination"
        className="mt-14 grid gap-4 border-t-2 border-[var(--rule-strong)] pt-8 sm:grid-cols-2"
      >
        {prevProject ? (
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group border border-[var(--rule)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--rule-strong)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              {copy.prevProject[locale]}
            </span>
            <p className="mt-1 font-serif text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
              {prevProject.title}
            </p>
          </Link>
        ) : null}

        {nextProject ? (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group border border-[var(--rule)] bg-[var(--surface)] p-4 text-left transition-colors hover:border-[var(--rule-strong)] sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
              {copy.nextProject[locale]}
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </span>
            <p className="mt-1 font-serif text-xl font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
              {nextProject.title}
            </p>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
