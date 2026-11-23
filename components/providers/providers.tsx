"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "./theme-provider";
import { LocaleProvider } from "./locale-provider";

/**
 * App-wide client providers.
 * MotionConfig reducedMotion="user" makes every motion/react animation respect
 * the OS-level prefers-reduced-motion setting automatically.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LocaleProvider>{children}</LocaleProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
