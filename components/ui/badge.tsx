import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
}

/** Small pill chip for tech tags and labels. */
export function Badge({ children, className, accent = false }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        accent ? "border-accent/30 bg-accent/10 text-accent" : "border-line bg-surface text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
