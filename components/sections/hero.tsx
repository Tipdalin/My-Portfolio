"use client";

import { motion } from "motion/react";
import { ChevronDown, Container, GitBranch, Rocket } from "lucide-react";
import { personal } from "@/data/personal";
import { ui } from "@/data/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/animations/magnetic";
import { SocialIcon } from "@/components/ui/social-icon";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Word-by-word masked slide-up reveal for the headline. */
function RevealWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline-flex flex-wrap justify-center gap-x-[0.28em] sm:justify-start">
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-1">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: delay + i * 0.08, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

export function Hero() {
  const { t } = useLocale();

  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden">
      {/* Floating decorative glass chips — hidden on small screens */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <motion.div
          {...fadeUp(1.2)}
          className="glass animate-float absolute top-[22%] right-[12%] flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-medium text-muted"
        >
          <Container className="h-4 w-4 text-accent" /> Docker · Kubernetes
        </motion.div>
        <motion.div
          {...fadeUp(1.35)}
          className="glass animate-float-slow absolute right-[20%] bottom-[24%] flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-medium text-muted"
        >
          <GitBranch className="h-4 w-4 text-accent-2" /> CI/CD Pipelines
        </motion.div>
        <motion.div
          {...fadeUp(1.5)}
          className="glass animate-float absolute top-[30%] left-[8%] flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-medium text-muted"
          style={{ animationDelay: "1.2s" }}
        >
          <Rocket className="h-4 w-4 text-accent" /> Next.js · Spring Boot
        </motion.div>
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-28 pb-20 text-center sm:px-6 sm:items-start sm:text-left">
        <motion.span
          {...fadeUp(0.1)}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {t(ui.hero.openToWork)}
        </motion.span>

        <motion.p
          {...fadeUp(0.25)}
          className="mb-3 text-sm font-medium tracking-widest text-accent uppercase"
        >
          {t(ui.hero.greeting)}
        </motion.p>

        <h1 className="font-display text-5xl leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="text-gradient">
            <RevealWords text={personal.name} delay={0.35} />
          </span>
        </h1>

        <h2 className="font-display mt-3 text-2xl font-semibold text-muted sm:text-3xl lg:text-4xl">
          <RevealWords text={t(personal.title)} delay={0.6} />
        </h2>

        <motion.p
          {...fadeUp(0.85)}
          className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {t(personal.heroDescription)}
        </motion.p>

        <motion.div
          {...fadeUp(1.0)}
          className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:justify-start"
        >
          <Magnetic>
            <Button href="#projects">{t(ui.hero.viewWork)}</Button>
          </Magnetic>
          <Magnetic>
            <Button href="#contact" variant="glass">
              {t(ui.hero.contactMe)}
            </Button>
          </Magnetic>
        </motion.div>

        <motion.div {...fadeUp(1.15)} className="mt-9 flex items-center gap-2">
          {personal.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={s.label}
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:text-accent"
            >
              <SocialIcon name={s.icon} className="h-4.5 w-4.5" />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        aria-label={t(ui.hero.scroll)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-muted transition-colors hover:text-accent"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">{t(ui.hero.scroll)}</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
