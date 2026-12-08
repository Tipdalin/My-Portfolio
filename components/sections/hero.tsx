"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ChevronDown, Container, GitBranch, Rocket } from "lucide-react";
import { personal } from "@/data/personal";
import { ui } from "@/data/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/animations/magnetic";
import { SocialIcon } from "@/components/ui/social-icon";
import { RevealWords } from "@/components/animations/reveal-words";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

/**
 * The portrait plate: a photo set like a press proof — an oxblood block
 * sitting off-register behind an ink-ruled frame, with crop marks on the top
 * corners. On load the block slides out from behind the frame; afterwards the
 * frame drifts a few pixels so the gap between the two keeps breathing.
 *
 * Everything animates on transform/opacity, so MotionConfig's
 * reducedMotion="user" (set in the layout) stills all of it.
 */
function PortraitPlate() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
      className="relative mx-auto w-40 sm:mx-0 sm:w-52 lg:w-full"
    >
      {/* Second colour, slightly off-register. */}
      <motion.div
        aria-hidden
        initial={{ x: 0, y: 0, opacity: 0 }}
        animate={{ x: 14, y: 14, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
        className="absolute inset-0 rounded-2xl border border-accent bg-accent/10"
      />

      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="group relative rounded-2xl border border-line-strong bg-surface p-2"
      >
        <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-surface-2">
          <Image
            src="/portrait.jpg"
            alt={personal.name}
            fill
            priority
            sizes="(max-width: 640px) 160px, (max-width: 1024px) 208px, 352px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>

        {/* Crop marks — top corners only; the offset block owns the bottom. */}
        <span
          aria-hidden
          className="absolute -top-2 -left-2 h-4 w-4 rounded-tl-md border-t border-l border-accent"
        />
        <span
          aria-hidden
          className="absolute -top-2 -right-2 h-4 w-4 rounded-tr-md border-t border-r border-accent"
        />
      </motion.div>

      {/* Stack chips, set as margin notes beside the proof. They only appear
          from xl up: that is the first breakpoint where the centred 64rem
          column leaves a real page margin for them to sit in, so they never
          have to overhang into the text. */}
      <div aria-hidden className="pointer-events-none hidden xl:block">
        <motion.div
          {...fadeUp(1.2)}
          className="glass animate-float absolute top-[8%] -right-20 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap text-muted"
        >
          <Container className="h-4 w-4 text-accent" /> Docker · Kubernetes
        </motion.div>
        <motion.div
          {...fadeUp(1.35)}
          className="glass animate-float-slow absolute top-[46%] -right-28 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap text-muted"
        >
          <Rocket className="h-4 w-4 text-accent" /> Next.js · Spring Boot
        </motion.div>
        <motion.div
          {...fadeUp(1.5)}
          className="glass animate-float absolute bottom-[6%] -right-16 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium whitespace-nowrap text-muted"
          style={{ animationDelay: "1.2s" }}
        >
          <GitBranch className="h-4 w-4 text-accent-2" /> CI/CD Pipelines
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const { t } = useLocale();

  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-9 px-4 pt-28 pb-20 sm:px-6 sm:gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16 xl:grid-cols-[1fr_22rem]">
        {/* Portrait leads on narrow screens and sits in the right column from
            lg up; the text keeps its place in the document order either way. */}
        <div className="order-first lg:order-last">
          <PortraitPlate />
        </div>

        <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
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

          <h1 className="font-display text-5xl leading-[0.9] tracking-[-0.02em] uppercase sm:text-7xl lg:text-8xl">
            <span className="text-gradient">
              <RevealWords
                text={personal.name}
                delay={0.35}
                trigger="mount"
                className="justify-center sm:justify-start"
              />
            </span>
          </h1>

          <h2 className="font-display mt-2 text-2xl leading-[0.95] tracking-tight text-foreground uppercase sm:text-4xl lg:text-5xl">
            <RevealWords
              text={t(personal.title)}
              delay={0.6}
              trigger="mount"
              className="justify-center sm:justify-start"
            />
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
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-line-strong text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
              >
                <SocialIcon name={s.icon} className="h-4.5 w-4.5" />
              </a>
            ))}
          </motion.div>
        </div>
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
