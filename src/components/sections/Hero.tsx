"use client";

import { ArrowDownRight, ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { profile } from "@/data/profile";
import { uiCopy } from "@/data/ui";

export function Hero() {
  const { locale } = usePreferences();

  return (
    <section className="px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
      {/* Top metadata row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-4 font-mono text-xs text-[var(--ink-muted)]">
        <span className="tracking-wider text-[var(--ink)]">{uiCopy.hero.kicker[locale]}</span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>
            {profile.location[locale]} ({profile.timezone})
          </span>
        </span>
      </div>

      {/* Editorial headline */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h1 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight text-[var(--ink)] sm:text-5xl md:text-6xl">
            {profile.headline[locale]}
          </h1>
        </div>
        <div className="lg:col-span-4">
          <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {profile.bio[locale]}
          </p>
        </div>
      </div>

      {/* Primary CTAs */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#featured"
          className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--ink)] px-4 py-2.5 font-mono text-xs font-medium tracking-wide text-[var(--bg)] transition-opacity hover:opacity-90"
        >
          <span>{uiCopy.hero.viewWork[locale]}</span>
          <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        <a
          href={profile.links.cv}
          download
          className="inline-flex items-center gap-2 border border-[var(--rule-strong)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs font-medium tracking-wide text-[var(--ink)] transition-colors hover:bg-[var(--subtle)]"
        >
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{uiCopy.hero.downloadCv[locale]}</span>
        </a>

        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
          <a
            href={profile.links.mailto}
            className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{uiCopy.hero.email[locale]}</span>
          </a>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>

          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
          >
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Compact Verified Impact Strip (TUI + Broadsheet ledger style) */}
      <div className="mt-12 border border-[var(--rule)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--rule)] bg-[var(--subtle)]/70 px-4 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
          <span>┌─ {uiCopy.hero.impactHeading[locale]}</span>
          <span className="hidden sm:inline">[4 VERIFIED METRICS]</span>
        </div>
        <div className="grid divide-y divide-[var(--rule)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {profile.impactMetrics.map((metric, idx) => (
            <div
              key={metric.id}
              className={`p-4 sm:p-5 ${idx >= 2 ? "sm:border-t sm:border-[var(--rule)] lg:border-t-0" : ""} ${
                idx % 2 === 1 ? "sm:border-l sm:border-[var(--rule)] lg:border-l-0" : ""
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                <span className="whitespace-nowrap font-mono text-xl font-semibold tracking-tight text-[var(--ink)]">
                  {metric.value}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  {metric.source}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs font-medium text-[var(--ink)]">
                {metric.label[locale]}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                {metric.detail[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
