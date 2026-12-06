"use client";

import { Compass, Sprout, Target, Telescope } from "lucide-react";
import { journeyCards } from "@/data/journey";
import { ui } from "@/data/ui";
import type { JourneyCard } from "@/types/content";
import { useLocale } from "@/components/providers/locale-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/animations/reveal";

const journeyIcons: Record<JourneyCard["icon"], typeof Sprout> = {
  sprout: Sprout,
  compass: Compass,
  telescope: Telescope,
  target: Target,
};

export function Journey() {
  const { t } = useLocale();

  return (
    <section id="journey" className="scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow={t(ui.journey.eyebrow)}
          title={t(ui.journey.title)}
          description={t(ui.journey.note)}
        />

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          {journeyCards.map((card) => {
            const Icon = journeyIcons[card.icon];
            return (
              <StaggerItem key={card.id} className="h-full">
                <GlassCard className="flex h-full flex-col p-5">
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" aria-hidden />
                  </span>
                  <h3 className="font-display mb-3 text-lg leading-tight tracking-tight uppercase">
                    {t(card.title)}
                  </h3>
                  <ul className="space-y-2.5">
                    {card.items.map((item) => (
                      <li key={item.en} className="flex items-start gap-2 text-sm text-muted">
                        <span
                          aria-hidden
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-accent to-accent-2"
                        />
                        {t(item)}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
