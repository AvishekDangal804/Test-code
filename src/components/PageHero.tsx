import Image from "next/image";
import { ReactNode } from "react";
import Container from "./Container";
import { Eyebrow } from "./SectionHeading";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: { src: string; alt: string; position?: string; /** Image already dark: show at full strength. */ full?: boolean };
  children?: ReactNode;
  /** Content rendered above the eyebrow, e.g. breadcrumbs. */
  top?: ReactNode;
  /** Shorter header for utility pages (e.g. Contact) so content shows sooner. */
  compact?: boolean;
};

/** Shared hero for inner pages: cinematic image band with HTML copy overlay. */
export default function PageHero({ eyebrow, title, description, image, children, top, compact = false }: PageHeroProps) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-navy-950 ${
        compact
          ? "pb-8 pt-[calc(var(--spacing-header)+1.5rem)] md:pb-10 md:pt-[calc(var(--spacing-header)+2rem)]"
          : "pb-12 pt-[calc(var(--spacing-header)+2.5rem)] md:pb-14 md:pt-[calc(var(--spacing-header)+3.5rem)] lg:pb-16"
      }`}
    >
      {image && (
        <>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="100vw"
            className={`-z-10 object-cover ${image.full ? "" : "opacity-60"}`}
            style={{ objectPosition: image.position ?? "70% 50%" }}
          />
          <div
            aria-hidden
            className={`absolute inset-0 -z-10 bg-gradient-to-r ${
              image.full
                ? "from-navy-950/90 via-navy-950/40 to-transparent"
                : "from-navy-950 via-navy-950/85 to-navy-950/30"
            }`}
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/70 to-transparent" />
        </>
      )}
      <Container>
        {top && <div className="mb-8">{top}</div>}
        <div className="flex max-w-3xl flex-col gap-5">
          <Eyebrow surface="dark">{eyebrow}</Eyebrow>
          <h1
            className={`font-heading font-bold leading-[1.08] tracking-tight text-white text-balance ${
              compact ? "text-4xl md:text-5xl" : "text-4xl md:text-5xl lg:text-6xl"
            }`}
          >
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl text-base leading-relaxed text-white/70 text-pretty md:text-lg">{description}</p>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}
