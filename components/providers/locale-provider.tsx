"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import type { Locale, Localized } from "@/types/content";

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
  return document.documentElement.lang === "ko" ? "ko" : "en";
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
