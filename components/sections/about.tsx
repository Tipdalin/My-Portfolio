"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Download, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { personal } from "@/data/personal";
import { gallery } from "@/data/gallery";
import { ui } from "@/data/ui";
import { useLocale } from "@/components/providers/locale-provider";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/animations/reveal";

export function About() {
  const { t } = useLocale();

  return (
    <section id="about" className="scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={t(ui.about.eyebrow)} title={t(ui.about.title)} />

        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-12">
          {/* Left column: photo + quick facts */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <GlassCard className="p-3">
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src="/profile.jpg"
                    alt={`${personal.name} holding the Top Team Award at the KSHRD closing ceremony`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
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
                <blockquote className="font-display mt-2 text-lg font-medium">
                  “{t(personal.philosophy)}”
                </blockquote>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.28}>
              <div>
                <p className="mb-3 text-xs font-semibold tracking-widest text-muted uppercase">
                  {t(ui.about.interestsLabel)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {personal.interests.map((interest) => (
                    <Badge key={interest.en}>{t(interest)}</Badge>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.36}>
              <Button href={personal.resumeUrl} variant="glass" download>
                <Download className="h-4 w-4" aria-hidden />
                {t(ui.about.downloadResume)}
              </Button>
            </Reveal>
          </div>
        </div>

        {/* Polaroid activity gallery — see data/gallery.ts */}
        <div className="mt-16">
          <Reveal>
            <p className="mb-6 text-xs font-semibold tracking-widest text-muted uppercase">
              {t(ui.about.galleryLabel)}
            </p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {gallery.map((photo, i) => (
              <motion.figure
                key={photo.src}
                initial={{ opacity: 0, y: 28, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: photo.rotate }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  delay: i * 0.08,
                  type: "spring",
                  stiffness: 180,
                  damping: 20,
                }}
                whileHover={{ rotate: 0, scale: 1.04, y: -8 }}
                className="glass rounded-xl p-2 pb-3"
              >
                <div className="relative aspect-3/4 overflow-hidden rounded-lg">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <span className="glass absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide text-foreground">
                    {t(photo.tag)}
                  </span>
                </div>
                <figcaption className="mt-2 text-center text-xs text-muted">
                  {t(photo.caption)}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
