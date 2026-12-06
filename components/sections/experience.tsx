"use client";

import { Briefcase, Flag, GraduationCap } from "lucide-react";
import { timeline } from "@/data/experience";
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
