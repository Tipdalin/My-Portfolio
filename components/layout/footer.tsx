"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { personal } from "@/data/personal";
import { ui } from "@/data/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { SocialIcon } from "@/components/ui/social-icon";

const NAV_IDS = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "journey",
  "contact",
] as const;

const noopSubscribe = () => () => {};

export function Footer() {
  const { t } = useLocale();
  // Read the year on the client only — Cache Components forbids new Date()
  // during prerender. The server fallback is corrected at hydration.
  const year = useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => 2026,
  );

  return (
    <footer className="relative mt-24 border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row">
          <div className="max-w-xs">
            <p className="font-display text-lg tracking-tight uppercase">
              <span className="text-gradient">{personal.name}</span>
            </p>
            <p className="mt-2 text-sm text-muted">{t(personal.tagline)}</p>
            <div className="mt-4 flex gap-2">
              {personal.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-accent"
                >
                  <SocialIcon name={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
              {NAV_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="link-underline text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {t(ui.nav[id])}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="text-xs text-muted">
            © {year} {personal.name}. {t(ui.footer.rights)}
          </p>
          <p className="text-xs text-muted">{t(ui.footer.builtWith)}</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-accent"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            {t(ui.footer.backToTop)}
          </button>
        </div>
      </div>
    </footer>
  );
}
