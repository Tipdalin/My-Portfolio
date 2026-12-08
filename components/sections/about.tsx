"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Download, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { personal } from "@/data/personal";
import { gallery } from "@/data/gallery";
import type { GalleryPhoto, PhotoShape } from "@/data/gallery";
import { ui } from "@/data/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

/**
 * Frame proportions per shape. The card sets the HEIGHT and the aspect ratio
 * supplies the width, so a row of mixed shapes still sits perfectly level.
 */
const SHAPE_CLASS: Record<PhotoShape, string> = {
  portrait: "aspect-3/4",
  square: "aspect-square",
  landscape: "aspect-4/3",
};

/**
 * One photo in the Activities strip: a card whose frame matches the photo
 * orientation, with the tag chip floating top-left and the caption set over a
 * gradient scrim. Hovering lifts the card slightly and pauses the whole strip.
 */
function PhotoCard({ photo }: { photo: GalleryPhoto }) {
  const { t } = useLocale();

  return (
    <motion.figure
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="group h-56 shrink-0 sm:h-72 lg:h-80"
    >
      {/* A plain frame, not .glass: a blurred backdrop is invisible behind an
          opaque photo, and 30-odd blurred layers sliding at once is the one
          thing that would make this strip stutter. */}
      <div className="h-full rounded-2xl border border-line bg-surface p-1.5 transition-colors duration-300 group-hover:border-accent">
        <div
          className={cn(
            "relative h-full overflow-hidden rounded-xl bg-surface-2",
            SHAPE_CLASS[photo.shape],
          )}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 300px, 440px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Scrim: keeps the caption readable over any photo, in either theme. */}
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
          />
          <span className="absolute top-2 left-2 rounded-sm bg-accent px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-accent-fg uppercase">
            {t(photo.tag)}
          </span>
          <figcaption className="absolute inset-x-0 bottom-0 px-3 pb-3 text-xs leading-snug font-medium text-white">
            {t(photo.caption)}
          </figcaption>
        </div>
      </div>
    </motion.figure>
  );
}

export function About() {
  const { t } = useLocale();
  const photos = gallery.map((photo) => <PhotoCard key={photo.src} photo={photo} />);

  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow={t(ui.about.eyebrow)} title={t(ui.about.title)} />

        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
          {/* Left column: photo + quick facts */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <GlassCard className="p-3">
                <div className="relative aspect-square overflow-hidden rounded-md">
                  <Image
                    src="/profile.jpg"
                    alt={`${personal.name} holding the Top Team Award at the KSHRD closing ceremony`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.1}>
              <GlassCard className="divide-y divide-line p-5 text-sm">
                <div className="flex items-start gap-3 pb-3">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <div>
                    <p className="font-medium">{t(ui.about.educationLabel)}</p>
                    <p className="text-muted">{t(ui.about.educationValue)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <div>
                    <p className="font-medium">{t(ui.about.learningLabel)}</p>
                    <p className="text-muted">{t(ui.about.learningValue)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                  <div>
                    <p className="font-medium">{t(ui.about.locationLabel)}</p>
                    <p className="text-muted">{t(personal.location)}</p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          </div>

          {/* Right column: intro, philosophy, interests */}
          <div className="flex flex-col gap-6">
            {personal.aboutIntro.map((paragraph, i) => (
              <Reveal key={i} delay={0.05 + i * 0.08}>
                <p className="leading-relaxed text-muted">{t(paragraph)}</p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <GlassCard className="border-l-2 border-l-accent p-5">
                <p className="text-xs font-semibold tracking-widest text-accent uppercase">
                  {t(ui.about.philosophyLabel)}
                </p>
                <blockquote className="font-display mt-2 text-xl leading-tight tracking-tight uppercase sm:text-2xl">
                  “{t(personal.philosophy)}”
                </blockquote>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.28}>
              <div>
                <p className="mb-3 text-xs font-semibold tracking-widest text-muted uppercase">
                  {t(ui.about.interestsLabel)}
                </p>
                <Stagger className="flex flex-wrap gap-2" gap={0.06}>
                  {personal.interests.map((interest) => (
                    <StaggerItem key={interest.en}>
                      <Badge>{t(interest)}</Badge>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>

            <Reveal delay={0.36}>
              <Button href={personal.resumeUrl} variant="glass" download={personal.resumeFileName}>
                <Download className="h-4 w-4" aria-hidden />
                {t(ui.about.downloadResume)}
              </Button>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Activities strip — one continuous horizontal scroll of every photo in
          data/gallery.ts. Full-bleed (outside the max-w-5xl wrapper above) so
          the row runs edge to edge; it pauses on hover or keyboard focus, and
          reduced motion falls back to a static wrapped grid. */}
      <div className="mt-16">
        <div className="mx-auto mb-6 max-w-5xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest text-muted uppercase">
              {t(ui.about.galleryLabel)}
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="marquee px-4 py-2 sm:px-6">
            <div
              className="marquee-track"
              style={
                {
                  "--marquee-duration": "90s",
                  "--marquee-gap": "1.25rem",
                } as React.CSSProperties
              }
            >
              <div className="marquee-group">{photos}</div>
              {/* Duplicate makes the loop seamless; hidden from AT and reduced motion. */}
              <div className="marquee-group" aria-hidden="true">
                {photos}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
