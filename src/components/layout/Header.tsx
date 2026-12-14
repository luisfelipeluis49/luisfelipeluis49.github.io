"use client";

import Link from "next/link";
import { Moon, Sun } from "lucide-react";
import { usePreferences } from "@/components/providers/PreferencesProvider";
import { profile } from "@/data/profile";
import { uiCopy } from "@/data/ui";

export function Header() {
  const { theme, locale, toggleTheme, toggleLocale } = usePreferences();

  const navItems = [
    { href: "/#featured", label: uiCopy.nav.featured[locale], code: "01" },
    { href: "/#archive", label: uiCopy.nav.archive[locale], code: "02" },
    { href: "/#experience", label: uiCopy.nav.experience[locale], code: "03" },
    { href: "/#honors", label: uiCopy.nav.honors[locale], code: "04" },
    { href: "/#skills", label: uiCopy.nav.skills[locale], code: "05" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rule)] bg-[var(--bg)]/95 backdrop-blur-sm">
      {/* Broadsheet top dateline strip */}
      <div className="border-b border-[var(--rule)] bg-[var(--subtle)]/70">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-1.5 font-mono text-[11px] tracking-wider text-[var(--ink-muted)] sm:px-8">
          <span className="truncate">{uiCopy.masthead.edition[locale]}</span>
          <span className="hidden sm:inline">{uiCopy.masthead.status[locale]}</span>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 text-[var(--ink)] no-underline"
        >
          <span className="font-serif text-xl font-semibold tracking-tight sm:text-2xl">
            {profile.name}
          </span>
          <span className="hidden font-mono text-[11px] text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent)] md:inline">
            [SWE]
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              <span className="font-mono text-[10px] text-[var(--ink-muted)]/70 group-hover:text-[var(--accent)]">
                {item.code}
              </span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === "en" ? "Switch language to Portuguese" : "Mudar idioma para Inglês"
            }
            className="inline-flex h-8 items-center gap-1 border border-[var(--rule)] bg-[var(--surface)] px-2.5 font-mono text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)]"
          >
            <span className={locale === "en" ? "text-[var(--accent)] font-semibold" : "text-[var(--ink-muted)]"}>
              EN
            </span>
            <span className="text-[var(--rule)]">/</span>
            <span className={locale === "pt" ? "text-[var(--accent)] font-semibold" : "text-[var(--ink-muted)]"}>
              PT
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] transition-colors hover:border-[var(--rule-strong)]"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile/tablet jump bar */}
      <nav
        aria-label="Mobile section navigation"
        className="border-t border-[var(--rule)] bg-[var(--bg)] lg:hidden"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-3 gap-y-1.5 px-4 py-2 font-mono text-[11px] sm:justify-start sm:gap-x-5 sm:px-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
            >
              <span className="mr-1 text-[var(--accent)]">{item.code}</span>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
