"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { FileDown, Hash, Languages, Mail, Moon, Search, Sun } from "lucide-react";
import type { ComponentType } from "react";
import { useTheme } from "@/components/providers/theme-provider";
import { LOCALES, useLocale } from "@/components/providers/locale-provider";
import { personal } from "@/data/personal";
import { langNames, ui } from "@/data/ui";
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

interface Command {
  id: string;
  label: string;
  /** Extra text matched by search but not displayed (e.g. the other locale). */
  keywords: string;
  icon: ComponentType<{ className?: string }>;
  group: "sections" | "actions";
  perform: () => void;
}

// Platform-aware shortcut hint, hydration-safe: the server renders ⌘K and the
// client snapshot corrects it to Ctrl K on non-Apple devices after hydration.
const noopSubscribe = () => () => {};
function useShortcutHint() {
  return useSyncExternalStore(
    noopSubscribe,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K"),
    () => "⌘K",
  );
}

/**
 * ⌘K / Ctrl+K command palette: fuzzy-search sections and quick actions
 * (theme, language, resume, email). Rendered as a fixed glass dialog with
 * full keyboard navigation (arrows, Enter, Escape) and combobox semantics.
 */
export function CommandPalette() {
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const listboxId = useId();
  const hint = useShortcutHint();

  const close = useCallback(() => {
    setOpen(false);
    restoreRef.current?.focus();
  }, []);

  const openPalette = useCallback(() => {
    restoreRef.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }, []);

  const commands = useMemo<Command[]>(() => {
    const sections: Command[] = SECTION_IDS.map((id) => ({
      id: `go-${id}`,
      label: t(ui.nav[id]),
      keywords: `${ui.nav[id].en} ${ui.nav[id].ko} ${ui.nav[id].km}`,
      icon: Hash,
      group: "sections",
      perform: () => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", `#${id}`);
      },
    }));
    // One entry per language the visitor is not already reading, so a locale
    // can be picked directly instead of cycled through.
    const languages: Command[] = LOCALES.filter((target) => target !== locale).map((target) => ({
      id: `lang-${target}`,
      label: formatLang(t(ui.command.switchLang), t(langNames[target])),
      keywords: `language 언어 ភាសា ${target} ${Object.values(langNames[target]).join(" ")}`,
      icon: Languages,
      group: "actions",
      perform: () => setLocale(target),
    }));
    const actions: Command[] = [
      {
        id: "theme",
        label: theme === "dark" ? t(ui.command.lightTheme) : t(ui.command.darkTheme),
        keywords: "theme dark light mode 테마 다크 라이트 ផ្ទាំងពណ៌ ងងឹត ស្រាល",
        icon: theme === "dark" ? Sun : Moon,
        group: "actions",
        perform: toggleTheme,
      },
      ...languages,
      {
        id: "resume",
        label: t(ui.command.resume),
        keywords: "resume cv download 이력서 다운로드 ទាញយក",
        icon: FileDown,
        group: "actions",
        perform: () => window.open(personal.resumeUrl, "_blank", "noopener"),
      },
      {
        id: "email",
        label: t(ui.command.email),
        keywords: "email contact mail 이메일 연락 메일 អ៊ីមែល ទំនាក់ទំនង",
        icon: Mail,
        group: "actions",
        perform: () => {
          window.location.href = `mailto:${personal.email}`;
        },
      },
    ];
    return [...sections, ...actions];
  }, [theme, locale, t, toggleTheme, setLocale]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.keywords.toLowerCase().includes(q),
    );
  }, [commands, query]);

  // Global shortcut: Ctrl/Cmd+K toggles the palette.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else openPalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, openPalette]);

  // While open: focus the input and lock page scroll.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  function run(command: Command) {
    close();
    command.perform();
  }

  function onInputKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(results.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const command = results[activeIndex];
      if (command) run(command);
    }
  }

  const groups: { key: Command["group"]; label: string }[] = [
    { key: "sections", label: t(ui.command.sections) },
    { key: "actions", label: t(ui.command.actions) },
  ];

  return (
    <>
      {/* Navbar trigger */}
      <button
        type="button"
        onClick={openPalette}
        aria-label={t(ui.command.open)}
        title={`${t(ui.command.open)} (${hint})`}
        className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-muted transition-colors hover:bg-foreground hover:text-background"
      >
        <Search className="h-4 w-4" aria-hidden />
        <kbd className="hidden rounded-md border border-line-strong bg-surface px-1.5 py-0.5 font-sans text-[10px] font-semibold tracking-wide lg:inline">
          {hint}
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-60 bg-[#17161a]/70"
            onClick={close}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t(ui.command.open)}
              initial={{ opacity: 0, y: -14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong mx-auto mt-[16vh] w-[min(92vw,34rem)] overflow-hidden rounded-2xl shadow-2xl"
            >
              {/* Search input */}
              <div className="flex items-center gap-3 border-b border-line px-4">
                <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={onInputKeyDown}
                  placeholder={t(ui.command.placeholder)}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={listboxId}
                  aria-activedescendant={
                    results[activeIndex] ? `${listboxId}-${results[activeIndex].id}` : undefined
                  }
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full bg-transparent py-3.5 text-sm text-foreground outline-none placeholder:text-muted"
                />
                <kbd className="shrink-0 rounded-md border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] font-semibold text-muted">
                  esc
                </kbd>
              </div>

              {/* Results */}
              <ul
                id={listboxId}
                role="listbox"
                aria-label={t(ui.command.open)}
                className="max-h-[46vh] overflow-y-auto p-2"
              >
                {results.length === 0 && (
                  <li className="px-3 py-8 text-center text-sm text-muted">
                    {t(ui.command.noResults)} “{query.trim()}”
                  </li>
                )}
                {groups.map(({ key, label }) => {
                  const items = results.filter((c) => c.group === key);
                  if (items.length === 0) return null;
                  return (
                    <li key={key}>
                      <div className="px-3 pt-2 pb-1 text-[11px] font-semibold tracking-widest text-muted uppercase">
                        {label}
                      </div>
                      <ul role="group" aria-label={label}>
                        {items.map((command) => {
                          const index = results.indexOf(command);
                          const active = index === activeIndex;
                          const Icon = command.icon;
                          return (
                            <li key={command.id} role="presentation">
                              <button
                                type="button"
                                id={`${listboxId}-${command.id}`}
                                role="option"
                                aria-selected={active}
                                onClick={() => run(command)}
                                onMouseMove={() => setActiveIndex(index)}
                                className={cn(
                                  "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                                  active
                                    ? "bg-accent text-accent-fg"
                                    : "text-muted hover:text-foreground",
                                )}
                              >
                                <Icon
                                  className={cn(
                                    "h-4 w-4 shrink-0",
                                    active ? "text-accent" : "text-muted",
                                  )}
                                  aria-hidden
                                />
                                {command.label}
                                {active && (
                                  <span className="ml-auto text-[10px] font-semibold text-muted">
                                    ↵
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                })}
              </ul>

              {/* Footer hints */}
              <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-[11px] text-muted">
                <span>
                  <kbd className="font-sans">↑↓</kbd> {t(ui.command.navigate)}
                </span>
                <span>
                  <kbd className="font-sans">↵</kbd> {t(ui.command.select)}
                </span>
                <span>
                  <kbd className="font-sans">esc</kbd> {t(ui.command.close)}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
