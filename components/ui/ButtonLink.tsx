import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
}

const base =
  "group relative isolate inline-flex min-h-11 items-center justify-center gap-2.5 overflow-hidden rounded-full text-sm font-medium tracking-wide transition-[color,border-color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] active:duration-100";

/*
 * Hover: a fill sweeps in from the left (::before), and leaves to the right.
 * Only transform is animated on the fill, so it stays on the compositor.
 */
const sweep =
  "before:absolute before:inset-0 before:-z-10 before:origin-right before:scale-x-0 before:rounded-[inherit] before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:origin-left hover:before:scale-x-100";

const variants: Record<Variant, string> = {
  primary: `bg-accent px-6 text-on-accent hover:text-paper hover:shadow-[0_10px_30px_-12px_var(--accent)] before:bg-ink ${sweep}`,
  secondary: `border border-rule-strong bg-paper px-6 text-ink hover:border-ink before:bg-paper-raised ${sweep}`,
  quiet: "px-1 text-ink hover:text-accent-text",
};

/** Anchor styled as a button. Links stay links, which is correct semantically. */
export function ButtonLink({
  href,
  variant = "primary",
  icon,
  children,
  className = "",
  ...rest
}: ButtonLinkProps) {
  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <span>{children}</span>
      {icon ? (
        <span
          aria-hidden="true"
          className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px"
        >
          {icon}
        </span>
      ) : null}
    </a>
  );
}
