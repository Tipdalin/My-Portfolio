"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Enables the pointer-tracked light sheen on hover (desktop only). */
  interactive?: boolean;
}

/**
 * Frosted-glass card. When interactive, a soft radial light follows the
 * pointer — written straight to CSS variables via the ref, so moving the
 * mouse never triggers a React re-render.
 */
export function GlassCard({ interactive = true, className, children, ...rest }: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={interactive ? handlePointerMove : undefined}
      className={cn(
        "glass group relative overflow-hidden rounded-2xl",
        "transition-[border-color,box-shadow,transform] duration-300",
        interactive && "hover:-translate-y-1 hover:border-line-strong",
        className,
      )}
      {...rest}
    >
      {interactive && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), var(--glow), transparent 70%)",
          }}
        />
      )}
      <div className="relative">{children}</div>
    </div>
  );
}
