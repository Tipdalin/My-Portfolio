"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import type { Locale, Localized } from "@/types/content";

/** Every supported locale, in the order the switcher cycles through them. */
export const LOCALES = ["en", "km", "ko"] as const satisfies readonly Locale[];

function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** The locale the switcher moves to next, wrapping around the list. */
export function nextLocale(current: Locale): Locale {
  return LOCALES[(LOCALES.indexOf(current) + 1) % LOCALES.length];
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Pick the string for the active locale. */
  t: (value: Localized) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

/**
 * The source of truth is the lang attribute on <html>, restored before paint
 * by the inline script in app/layout.tsx. React subscribes via a
 * MutationObserver — hydration-safe and lint-clean (no setState in effects).
 */
function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  return () => observer.disconnect();
}

function getSnapshot(): Locale {
  const lang = document.documentElement.lang;
  return isLocale(lang) ? lang : "en";
}

function getServerSnapshot(): Locale {
  return "en";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLocale = useCallback((next: Locale) => {
    document.documentElement.lang = next;
    try {
      localStorage.setItem("locale", next);
    } catch {
      // Ignore storage failures.
    }
  }, []);

  const t = useCallback((value: Localized) => value[locale], [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
