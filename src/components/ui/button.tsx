import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const variants = {
  primary:
    "bg-[linear-gradient(135deg,var(--color-primary)_0%,var(--color-primary-container)_100%)] text-white shadow-[0_20px_50px_rgba(115,92,0,0.18)]",
  secondary: "bg-[var(--color-surface-high)] text-[var(--color-ink)]",
  ghost: "bg-transparent text-[var(--color-primary)]",
};

const sizes = {
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-4 text-sm",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}) {
  return (
    <button
      className={cn(
        "rounded-sm font-semibold tracking-[0.16em] uppercase transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "md",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-sm font-semibold tracking-[0.16em] uppercase transition hover:opacity-90",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </Link>
  );
}
