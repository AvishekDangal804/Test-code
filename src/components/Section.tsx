import { ReactNode } from "react";
import Container from "./Container";

export type Tone = "white" | "grey" | "navy" | "charcoal";

const toneClasses: Record<Tone, string> = {
  white: "bg-white text-ink",
  grey: "bg-grey-50 text-ink",
  navy: "bg-navy-900 text-white",
  charcoal: "bg-charcoal-900 text-white",
};

export function isDarkTone(tone: Tone) {
  return tone === "navy" || tone === "charcoal";
}

type SectionProps = {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  /** Skip the inner Container for full-bleed layouts. */
  bleed?: boolean;
  "aria-labelledby"?: string;
};

/** Consistent vertical rhythm + background for every page section. */
export default function Section({
  children,
  tone = "white",
  id,
  className = "",
  bleed = false,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-header py-section-mobile md:py-section-tablet lg:py-section ${toneClasses[tone]} ${className}`}
      {...rest}
    >
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}
