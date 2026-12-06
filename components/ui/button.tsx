import { cn } from "@/lib/utils";

type Variant = "primary" | "glass" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand text-accent-fg border border-brand hover:bg-foreground hover:border-foreground",
  glass: "border border-line-strong text-foreground hover:bg-foreground hover:text-background",
  ghost: "text-muted hover:text-accent",
};

// Caps, tracked out, square: a printed label rather than a soft pill.
const baseClasses =
  "inline-flex min-h-11 items-center justify-center gap-2 px-6 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent cursor-pointer select-none";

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
