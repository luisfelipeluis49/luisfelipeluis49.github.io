"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Locale } from "@/data/types";

type Theme = "light" | "dark";

interface PreferencesContextValue {
  theme: Theme;
  locale: Locale;
  toggleTheme: () => void;
  toggleLocale: () => void;
  setLocale: (locale: Locale) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");

    const storedLocale = window.localStorage.getItem("portfolio-locale");
    if (storedLocale === "pt" || storedLocale === "en") {
      setLocaleState(storedLocale);
      root.lang = storedLocale === "pt" ? "pt-BR" : "en";
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      const root = document.documentElement;
      root.classList.toggle("dark", next === "dark");
      window.localStorage.setItem("portfolio-theme", next);
      return next;
    });
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next === "pt" ? "pt-BR" : "en";
    window.localStorage.setItem("portfolio-locale", next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "pt" : "en");
  }, [locale, setLocale]);

  return (
    <PreferencesContext.Provider
      value={{ theme, locale, toggleTheme, toggleLocale, setLocale }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used inside PreferencesProvider");
  }
  return ctx;
}
