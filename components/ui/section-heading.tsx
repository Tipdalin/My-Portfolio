"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/animations/reveal";
import { RevealWords } from "@/components/animations/reveal-words";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

/** Consistent animated heading block for every section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-3 md:mb-16",
        align === "center" ? "items-center text-center" : "items-start text-left",
      )}
    >
      <Reveal>
        <span className="inline-flex items-center gap-2 rounded-sm bg-accent px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-accent-fg uppercase">
          {eyebrow}
        </span>
      </Reveal>
      <h2 className="font-display max-w-3xl text-4xl leading-[0.95] tracking-[-0.015em] uppercase sm:text-5xl lg:text-6xl">
        <RevealWords
          text={title}
          delay={0.08}
          gap={0.05}
          className={align === "center" ? "justify-center" : "justify-start"}
        />
      </h2>
      <motion.span
        aria-hidden
        className={cn(
          "h-1.5 w-24 rounded-full bg-accent",
          align === "center" ? "origin-center" : "origin-left",
        )}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        data-reveal
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      {description && (
        <Reveal delay={0.16}>
          <p className="max-w-xl text-sm text-muted sm:text-base">{description}</p>
        </Reveal>
      )}
    </div>
  );
}
