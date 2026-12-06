"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import { SoundToggle } from "@/components/layout/sound-toggle";
import { CommandPalette } from "@/components/ui/command-palette";
import { nextLocale, useLocale } from "@/components/providers/locale-provider";
import { useActiveSection } from "@/hooks/use-active-section";
import { langCodes, langNames, ui } from "@/data/ui";
import { cn, formatLang } from "@/lib/utils";

const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "journey",
  "contact",
] as const;

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const active = useActiveSection(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const links = SECTION_IDS.map((id) => ({ id, label: t(ui.nav[id]) }));

  // One button cycles English → Khmer → Korean → English, labelled with the
  // language it switches TO.
  const upcoming = nextLocale(locale);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-5">
      <nav
        aria-label="Main navigation"
        className={cn(
          "mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-full px-4 py-2 transition-all duration-300 sm:px-5",
          scrolled || menuOpen ? "glass-strong" : "border border-transparent",
        )}
      >
        {/* Logo / name */}
        <a
          href="#home"
          className="font-display shrink-0 text-base tracking-tight uppercase sm:text-lg"
        >
          <span className="text-gradient">TD</span>
          <span className="ml-1.5 hidden text-foreground lg:inline">Tip Dalin</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {links.map(({ id, label }) => (
            <li key={id} className="relative">
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "relative z-10 block px-3 py-1.5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 lg:px-3.5",
                  active === id ? "text-accent-fg" : "text-muted hover:text-accent",
                )}
              >
                {label}
              </a>
              {active === id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-1">
          <CommandPalette />
          <SoundToggle />
          <button
            type="button"
            onClick={() => setLocale(upcoming)}
            aria-label={formatLang(t(ui.a11y.switchLang), t(langNames[upcoming]))}
            title={formatLang(t(ui.command.switchLang), t(langNames[upcoming]))}
            className="flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full px-2 text-xs font-bold tracking-wide text-muted transition-colors hover:bg-foreground hover:text-background"
          >
            {langCodes[upcoming]}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t(ui.a11y.toggleTheme)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-foreground hover:text-background"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? t(ui.a11y.closeMenu) : t(ui.a11y.openMenu)}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-foreground hover:text-background md:hidden"
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="glass-strong mx-auto mt-2 max-w-5xl rounded-2xl p-2 md:hidden"
          >
            <ul className="flex flex-col">
              {links.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === id ? "true" : undefined}
                    className={cn(
                      "block px-4 py-3 text-xs font-semibold tracking-[0.1em] uppercase transition-colors",
                      active === id
                        ? "bg-accent text-accent-fg"
                        : "text-muted hover:bg-foreground hover:text-background",
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
