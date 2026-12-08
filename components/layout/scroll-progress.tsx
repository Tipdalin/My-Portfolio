"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin solid bar at the very top showing reading progress (scaleX only). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-1 origin-left rounded-r-full bg-accent"
      style={{ scaleX }}
    />
  );
}
