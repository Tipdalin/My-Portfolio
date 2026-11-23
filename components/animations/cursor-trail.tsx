"use client";

import { useEffect, useRef } from "react";

/**
 * Stardust cursor trail: a fixed pool of spark elements is recycled and
 * animated with the Web Animations API directly from the pointermove handler —
 * no React state, no re-renders, no layout work (transform/opacity only).
 * Desktop/fine-pointer only; disabled entirely for reduced motion.
 */

const POOL_SIZE = 12;
const MIN_INTERVAL_MS = 45;

function StarSpark() {
  return (
    <svg viewBox="0 0 24 24" width={11} height={11} fill="currentColor" aria-hidden>
      <path d="M12 0 C12.8 7.2 16.8 11.2 24 12 C16.8 12.8 12.8 16.8 12 24 C11.2 16.8 7.2 12.8 0 12 C7.2 11.2 11.2 7.2 12 0 Z" />
    </svg>
  );
}

export function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sparks = Array.from(container.children) as HTMLElement[];
    let index = 0;
    let last = 0;

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < MIN_INTERVAL_MS) return;
      last = now;

      const el = sparks[index];
      index = (index + 1) % sparks.length;

      el.style.left = `${e.clientX + (Math.random() - 0.5) * 16}px`;
      el.style.top = `${e.clientY + (Math.random() - 0.5) * 16}px`;

      const drift = (Math.random() - 0.5) * 26;
      const rise = 16 + Math.random() * 20;
      const scale = 0.5 + Math.random() * 0.7;
      el.animate(
        [
          { opacity: 0.9, transform: `translate(-50%, -50%) scale(${scale}) rotate(0deg)` },
          {
            opacity: 0,
            transform: `translate(calc(-50% + ${drift}px), calc(-50% - ${rise}px)) scale(0.1) rotate(100deg)`,
          },
        ],
        {
          duration: 650 + Math.random() * 250,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        },
      );
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 hidden md:block"
    >
      {Array.from({ length: POOL_SIZE }, (_, i) => (
        <span
          key={i}
          className={
            i % 3 === 0 ? "cursor-spark text-accent-2" : "cursor-spark cursor-spark-dot text-accent"
          }
        >
          {i % 3 === 0 && <StarSpark />}
        </span>
      ))}
    </div>
  );
}
