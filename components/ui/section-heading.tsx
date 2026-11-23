"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/animations/reveal";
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
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-accent uppercase">
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="font-display max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      <motion.span
        aria-hidden
        className={cn(
          "h-1 w-16 rounded-full bg-gradient-to-r from-accent to-accent-2",
          align === "center" ? "origin-center" : "origin-left",
        )}
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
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
