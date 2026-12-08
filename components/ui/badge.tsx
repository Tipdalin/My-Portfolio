import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}

/** Small rounded tag for tech labels. */
export function Badge({ children, className, accent = false }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[11px] font-medium tracking-wide uppercase",
        accent
          ? "border-accent bg-accent text-accent-fg"
          : "border-line-strong bg-transparent text-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
