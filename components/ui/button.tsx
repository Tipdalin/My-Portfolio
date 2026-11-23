import { cn } from "@/lib/utils";

type Variant = "primary" | "glass" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-brand-2 to-brand text-white font-semibold shadow-[0_4px_20px_var(--glow)] hover:shadow-[0_6px_28px_var(--glow)] hover:brightness-110",
  glass: "glass text-foreground font-medium hover:border-line-strong hover:bg-surface-2",
  ghost: "text-muted font-medium hover:text-foreground",
};

const baseClasses =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm transition-all duration-300 focus-visible:outline-2 focus-visible:outline-accent cursor-pointer select-none";

type ButtonProps =
  | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant })
  | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant });

/** Polymorphic button — renders an <a> when href is given, <button> otherwise. */
export function Button(props: ButtonProps) {
  const { variant = "primary", className, ...rest } = props;
  const classes = cn(baseClasses, variantClasses[variant], className);

  if ("href" in props && typeof props.href === "string") {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return <a {...anchorProps} href={props.href} className={classes} />;
  }
  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return <button type="button" {...buttonProps} className={classes} />;
}
