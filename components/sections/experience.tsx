"use client";

import Image from "next/image";
import { Award, Briefcase, Flag, GraduationCap, Medal, Trophy } from "lucide-react";
import { timeline } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { certificates } from "@/data/certificates";
import { ui } from "@/data/ui";
import type { TimelineKind } from "@/types/content";
import { useLocale } from "@/components/providers/locale-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";

const kindIcons: Record<TimelineKind, typeof Briefcase> = {
  education: GraduationCap,
  work: Briefcase,
  milestone: Flag,
};

/** Podium places get a medal, everything else an award mark. */
function achievementIcon(rank?: number) {
  if (rank === 1) return Trophy;
  if (rank) return Medal;
  return Award;
}

export function Experience() {
  const { t } = useLocale();

  return (
    <section id="experience" className="scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow={t(ui.experience.eyebrow)}
          title={t(ui.experience.title)}
          description={t(ui.experience.note)}
        />

        {/* Awards, above the timeline. These are the most concrete evidence on
            the page — a ranked result in a cohort is a comparison a reader can
            actually calibrate — so they lead rather than sit buried in a list. */}
        <Reveal>
          <h3 className="mb-4 font-display text-xs tracking-[0.18em] text-muted uppercase">
            {t(ui.experience.achievements.title)}
          </h3>
          <ul className="mb-12 grid gap-3 sm:grid-cols-2">
            {achievements.map((a) => {
              const Icon = achievementIcon(a.rank);
              return (
                <li key={a.id}>
                  <GlassCard className="flex items-start gap-3 p-4">
                    <span
                      aria-hidden
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/40 text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm leading-snug font-semibold">{t(a.title)}</span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {t(a.org)} · {a.year}
                      </span>
                    </span>
                  </GlassCard>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Certificates. The awards above are a claim; these are the document
            behind it, which is the difference between telling a reader and
            letting them check. Each opens the full scan in a new tab. */}
        <Reveal>
          <h3 className="mb-1 font-display text-xs tracking-[0.18em] text-muted uppercase">
            {t(ui.experience.certificates.title)}
          </h3>
          <p className="mb-4 text-xs text-muted">{t(ui.experience.certificates.note)}</p>
          <ul className="mb-12 grid gap-4 sm:grid-cols-2">
            {certificates.map((c) => (
              <li key={c.id}>
                <a
                  href={c.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group block overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-line-strong focus-visible:-translate-y-1"
                >
                  <span className="relative block aspect-[1200/860] overflow-hidden bg-surface-2">
                    <Image
                      src={c.src}
                      alt={c.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 45vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </span>
                  <span className="block p-4">
                    <span className="block text-sm leading-snug font-semibold">{t(c.title)}</span>
                    <span className="mt-0.5 block text-xs text-accent">{t(c.detail)}</span>
                    <span className="mt-1 block text-xs text-muted">
                      {t(c.issuer)} · {t(c.date)}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <ol className="relative ml-4 space-y-8 border-l border-line-strong sm:ml-6">
          {timeline.map((entry, i) => {
            const Icon = kindIcons[entry.kind];
            return (
              <li key={entry.id} className="relative pl-8 sm:pl-10">
                {/* Node */}
                <span
                  aria-hidden
                  className="absolute top-6 -left-[13px] flex h-6 w-6 items-center justify-center rounded-full border border-accent/40 bg-background"
                >
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-accent to-accent-2" />
                </span>

                <Reveal delay={Math.min(i * 0.06, 0.25)}>
                  <GlassCard className="p-5 sm:p-6">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Badge accent>
                        <Icon className="h-3 w-3" aria-hidden />
                        {t(ui.experience.kinds[entry.kind])}
                      </Badge>
                      <span className="text-xs text-muted">{t(entry.period)}</span>
                    </div>
                    <h3 className="font-display text-lg leading-tight tracking-tight uppercase">
                      {t(entry.title)}
                    </h3>
                    <p className="mt-0.5 text-sm text-accent">{t(entry.org)}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {t(entry.description)}
                    </p>
                    {entry.tech && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {entry.tech.map((item) => (
                          <li key={item}>
                            <Badge>{item}</Badge>
                          </li>
                        ))}
                      </ul>
                    )}
                  </GlassCard>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
