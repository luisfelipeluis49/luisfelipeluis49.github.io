"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { profile } from "@/data/profile";
import { uiCopy } from "@/data/ui";

export function Hero() {
  const { locale } = usePreferences();

  return (
    <section className="px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10">
      {/* Monumental Broadsheet Newspaper Nameplate */}
      <div className="border-y-2 border-[var(--rule-strong)] py-4 sm:py-6">
        <div className="grid items-center gap-4 md:grid-cols-12">
          {/* Left newspaper ear box */}
          <div className="hidden border border-[var(--rule)] bg-[var(--surface)] p-2.5 font-mono text-[10px] leading-relaxed text-[var(--ink-muted)] md:col-span-3 md:block">
            <p className="font-semibold text-[var(--ink)]">VOL. V · SÃO PAULO</p>
            <p>
              {profile.location[locale]} ({profile.timezone})
            </p>
          </div>

          {/* Center Masthead */}
          <div className="text-center md:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--ink-muted)]">
              {uiCopy.hero.kicker[locale]}
            </p>
            <p className="mt-1 font-serif text-4xl font-semibold uppercase tracking-tight text-[var(--ink)] sm:text-5xl md:text-6xl">
              {profile.name}
            </p>
          </div>

          {/* Right newspaper ear box */}
          <div className="hidden border border-[var(--rule)] bg-[var(--surface)] p-2.5 text-right font-mono text-[10px] leading-relaxed text-[var(--ink-muted)] md:col-span-3 md:block">
            <p className="font-semibold text-[var(--accent)]">21M+ USERS SERVED</p>
            <p>5+ YRS · REMOTE GLOBAL</p>
          </div>
        </div>

        {/* Compact mobile ear-box strip */}
        <div className="mt-3 flex items-center justify-between border-t border-[var(--rule)] pt-2 font-mono text-[10px] text-[var(--ink-muted)] md:hidden">
          <span className="font-semibold text-[var(--ink)]">VOL. V · SÃO PAULO</span>
          <span className="font-semibold text-[var(--accent)]">21M+ USERS SERVED</span>
        </div>
      </div>

      {/* Dateline Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule-strong)] py-2 font-mono text-[11px] text-[var(--ink-muted)]">
        <span>{uiCopy.masthead.edition[locale]}</span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
          <span>
            {profile.location[locale]} · {profile.timezone}
          </span>
        </span>
      </div>

      {/* Broadsheet Front-Page 2-Column Spread */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Lead Story Column */}
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            {locale === "en" ? "FRONT PAGE // LEAD DISPATCH" : "PRIMEIRA PÁGINA // MANCHETE"}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-medium leading-[1.08] tracking-tight text-[var(--ink)] sm:text-4xl md:text-5xl">
            {profile.headline[locale]}
          </h1>

          <p className="newspaper-dropcap mt-5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {profile.bio[locale]}
          </p>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-[var(--rule)] pt-6">
            <a
              href="#featured"
              className="inline-flex w-full items-center justify-center gap-2 border border-[var(--rule-strong)] bg-[var(--ink)] px-4 py-2.5 font-mono text-xs font-medium tracking-wide text-[var(--bg)] transition-opacity hover:opacity-90 sm:w-auto"
            >
              <span>{uiCopy.hero.viewWork[locale]}</span>
              <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={profile.links.cv[locale]}
              download
              className="inline-flex w-full items-center justify-center gap-2 border border-[var(--rule-strong)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs font-medium tracking-wide text-[var(--ink)] transition-colors hover:bg-[var(--subtle)] sm:w-auto"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{uiCopy.hero.downloadCv[locale]}</span>
            </a>

            <a
              href={profile.links.mailto}
              className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--surface)] px-3 py-2.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{uiCopy.hero.email[locale]}</span>
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--surface)] px-3 py-2.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--surface)] px-3 py-2.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Lead Newspaper Plate Column */}
        <figure className="lg:col-span-5 lg:border-l lg:border-[var(--rule)] lg:pl-8">
          <div className="newspaper-plate">
            <Image
              src="/images/hero-editorial.jpg"
              alt={
                locale === "en"
                  ? "Editorial engraving of distributed systems architecture and São Paulo skyline"
                  : "Gravura editorial de arquitetura de sistemas distribuídos e horizonte de São Paulo"
              }
              width={1280}
              height={720}
              priority
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <figcaption className="mt-2.5 border-b border-[var(--rule)] pb-2.5 font-mono text-[11px] leading-snug text-[var(--ink-muted)]">
            <span className="font-semibold text-[var(--ink)]">FIG. 00 — </span>
            {locale === "en"
              ? "Production microservices, compiled Rust/Go binaries, and AI-first engineering workflows."
              : "Microsserviços em produção, binários compilados em Rust/Go e fluxos de engenharia AI-first."}
          </figcaption>
        </figure>
      </div>

      {/* Compact Verified Impact Strip (Wire-Service Ledger) */}
      <div className="mt-12 border border-[var(--rule-strong)] bg-[var(--surface)]">
        <div className="flex items-center justify-between border-b border-[var(--rule-strong)] bg-[var(--subtle)] px-4 py-2 font-mono text-[11px] text-[var(--ink)]">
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
