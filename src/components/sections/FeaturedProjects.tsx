"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { featuredProjects } from "@/data/projects";
import { uiCopy } from "@/data/ui";

export function FeaturedProjects() {
  const { locale } = usePreferences();
  const copy = uiCopy.sections.featured;

  return (
    <section id="featured" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <SectionHeader
        index={copy.index}
        tag={copy.tag}
        title={copy.title[locale]}
        subtitle={copy.subtitle[locale]}
      />

      {/* Broadsheet 2-column grid with crisp newspaper borders */}
      <div className="grid gap-px border border-[var(--rule-strong)] bg-[var(--rule)] md:grid-cols-2">
        {featuredProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col justify-between bg-[var(--surface)] p-6 transition-colors hover:bg-[var(--bg)]"
          >
            <div>
              {/* Top index + category */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-3">
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  CASE // {project.index}
                </span>
                <CategoryBadge
                  label={project.categoryLabel[locale]}
                  tone={project.badgeTone}
                  isPrototype={project.isPrototype}
                />
              </div>

              {/* Newspaper ink-plate image */}
              {project.image ? (
                <figure className="mt-4">
                  <Link href={`/projects/${project.slug}`} className="block">
                    <div className="newspaper-plate overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.imageCaption ? project.imageCaption[locale] : project.title}
                        width={1280}
                        height={720}
                        className="aspect-[16/9] w-full object-cover"
                      />
                    </div>
                  </Link>
                  {project.imageCaption ? (
                    <figcaption className="mt-1.5 font-mono text-[10px] text-[var(--ink-muted)]">
                      {project.imageCaption[locale]}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}

              {/* Title + subtitle */}
              <h3 className="mt-4 font-serif text-2xl font-medium tracking-tight text-[var(--ink)] transition-transform duration-150 group-hover:translate-x-0.5 sm:text-3xl">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-[var(--accent)]"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--ink)]/85">
                {project.subtitle[locale]}
              </p>

              {/* Verified highlight metric */}
              {project.highlightMetric ? (
                <div className="mt-4 border-l-2 border-[var(--accent)] bg-[var(--subtle)] px-3 py-1.5 font-mono text-xs text-[var(--ink)]">
                  {project.highlightMetric[locale]}
                </div>
              ) : null}

              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                {project.summary[locale]}
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--rule)] pt-5">
              {/* Stack tags */}
              <ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
                {project.stack.slice(0, 6).map((tech) => (
                  <li
                    key={tech}
                    className="border border-[var(--rule)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]"
                  >
                    {tech}
                  </li>
                ))}
                {project.stack.length > 6 ? (
                  <li className="px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                    +{project.stack.length - 6}
                  </li>
                ) : null}
              </ul>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent)] hover:underline"
                >
                  <span>{copy.readCaseStudy[locale]}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
                >
                  <span>
                    {project.urlType === "live"
                      ? copy.visitLive[locale]
                      : copy.viewRepo[locale]}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
