"use client";

import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { profile } from "@/data/profile";
import { uiCopy } from "@/data/ui";

export function Footer() {
  const { locale } = usePreferences();

  return (
    <footer className="border-t-2 border-[var(--rule-strong)] bg-[var(--surface)]">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--ink-muted)]">
              ┌─ COLOPHON // CONTACT
            </p>
            <p className="mt-2 font-serif text-2xl font-medium tracking-tight text-[var(--ink)] sm:text-3xl">
              {profile.name}
            </p>
            <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
              {uiCopy.footer.availability[locale]}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <a
              href={profile.links.mailto}
              className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{uiCopy.hero.email[locale]}</span>
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={profile.links.cv[locale]}
              download
              className="inline-flex items-center gap-1.5 border border-[var(--rule)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)] hover:text-[var(--accent)]"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>CV (PDF)</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--rule)] pt-6 font-mono text-[11px] text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.name} · {profile.links.email}
          </span>
          <span>{uiCopy.footer.colophon[locale]}</span>
        </div>
      </div>
    </footer>
  );
}
