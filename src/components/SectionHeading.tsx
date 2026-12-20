import { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  heading: ReactNode;
  description?: ReactNode;
  surface?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

export function Eyebrow({
  children,
  surface = "light",
}: {
  children: ReactNode;
  surface?: "light" | "dark";
}) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] ${
        surface === "dark" ? "text-accent-green" : "text-accent-blue"
      }`}
    >
      <span aria-hidden className="h-px w-8 bg-brand-swoosh" />
      {children}
    </span>
  );
}

export default function SectionHeading({
  eyebrow,
  heading,
  description,
  surface = "light",
  align = "left",
  as: Tag = "h2",
  id,
  className = "",
}: SectionHeadingProps) {
  const isDark = surface === "dark";
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignClass} ${className}`}>
      {eyebrow && <Eyebrow surface={surface}>{eyebrow}</Eyebrow>}
      <Tag
        id={id}
        className={`font-heading text-3xl font-bold leading-[1.1] tracking-tight text-balance md:text-4xl lg:text-[2.75rem] ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        {heading}
      </Tag>
      {description && (
        <p
          className={`max-w-2xl text-base leading-relaxed text-pretty md:text-lg ${
            isDark ? "text-white/70" : "text-grey-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
