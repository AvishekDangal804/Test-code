import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "link";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  surface?: "light" | "dark";
  className?: string;
  arrow?: boolean;
};

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      fill="none"
      className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 ${className}`}
    >
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function buttonClasses(variant: Variant = "primary", surface: "light" | "dark" = "light") {
  if (variant === "link") {
    return `group inline-flex items-center gap-2 text-sm font-semibold ${
      surface === "dark" ? "text-white hover:text-accent-green" : "text-accent-blue hover:text-accent-blue-dark"
    } transition-colors`;
  }
  const base =
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200";
  if (variant === "primary") {
    return `${base} bg-accent-blue text-white hover:bg-accent-blue-dark`;
  }
  return `${base} ${
    surface === "dark"
      ? "border border-white/35 text-white hover:border-white hover:bg-white/10"
      : "border border-ink/25 text-ink hover:border-ink hover:bg-ink/5"
  }`;
}

export default function Button({
  href,
  children,
  variant = "primary",
  surface = "light",
  className = "",
  arrow = variant === "link",
}: ButtonProps) {
  return (
    <Link href={href} className={`${buttonClasses(variant, surface)} ${className}`}>
      {children}
      {arrow && <ArrowIcon />}
    </Link>
  );
}
