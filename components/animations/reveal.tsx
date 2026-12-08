"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Initial vertical offset in px. */
  y?: number;
  once?: boolean;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Scroll-triggered entrance: fades and slides content in when it enters the
 * viewport. Transform + opacity only (GPU friendly); reduced-motion users get
 * a plain fade via the app-level MotionConfig.
 *
 * The `reveal` class is not styled in the normal stylesheet. Motion renders
 * `initial` as an inline `opacity: 0` during SSR, so without JavaScript every
 * section below the hero would stay invisible; the <noscript> block in the
 * root layout uses this class to force them all visible.
 */
export function Reveal({ children, className, delay = 0, y = 24, once = true }: RevealProps) {
  return (
    <motion.div
      className={cn("reveal", className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  /** Delay between each child, seconds. */
  gap?: number;
  delay?: number;
}

const containerVariants = (gap: number, delay: number) => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
});

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** Container whose StaggerItem children animate in sequence on scroll. */
export function Stagger({ children, className, gap = 0.08, delay = 0 }: StaggerProps) {
  return (
    <motion.div
      className={cn("reveal", className)}
      variants={containerVariants(gap, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={cn("reveal", className)} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
