"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealWordsProps {
  text: string;
  /** Seconds before the first word moves. */
  delay?: number;
  /** Seconds between consecutive words. */
  gap?: number;
  /** "mount" plays straight away (the hero); "inView" waits for the scroll. */
  trigger?: "mount" | "inView";
  className?: string;
}

/**
 * Word-by-word masked slide-up. Every word sits in its own overflow-hidden
 * box, so it rises out of a hard horizontal edge the way a line of poster
 * type is revealed — the motion that suits display type, rather than a fade.
 *
 * Splitting on spaces keeps whole words intact, which matters for Khmer: the
 * translations carry spaces at phrase boundaries, never inside a cluster, so
 * no stacked vowel or subscript consonant is ever cut in half.
 *
 * Transform-only, so MotionConfig reducedMotion="user" handles it for free.
 */
export function RevealWords({
  text,
  delay = 0,
  gap = 0.08,
  trigger = "inView",
  className,
}: RevealWordsProps) {
  const reveal =
    trigger === "mount"
      ? ({ animate: { y: 0 } } as const)
      : ({ whileInView: { y: 0 }, viewport: { once: true, margin: "-60px" } } as const);

  return (
    <span className={cn("inline-flex flex-wrap gap-x-[0.28em]", className)}>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            {...reveal}
            transition={{ duration: 0.8, delay: delay + i * gap, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
