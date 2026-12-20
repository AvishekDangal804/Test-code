import Image from "next/image";
import HomeHero from "@/components/HomeHero";
import HeroInfoBar, { type InfoItem } from "@/components/HeroInfoBar";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import RangeCard from "@/components/RangeCard";
import ProductCard from "@/components/ProductCard";
import StepCards from "@/components/StepCards";
import Button from "@/components/Button";
import { heroEyebrow, heroSlides, intro, whyBanff } from "@/data/home";
import {
  getFeaturedTyres,
  getProductsInRange,
  getRangeBySlug,
  getRanges,
  getTyres,
  productHref,
  rangeHref,
} from "@/lib/products";

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const RANGE_ICONS: Record<string, InfoItem["icon"]> = {
  "4x4-suv": "terrain",
  "passenger-touring": "car",
  commercial: "truck",
};

const shortName = (name: string) => name.replace(/^BANFF\s+/, "");

export default function Home() {
  const ranges = getRanges("tyre");
  const featured = getFeaturedTyres(3);
  const tyres = getTyres();
  const countWord = NUMBER_WORDS[tyres.length] ?? String(tyres.length);
  const sizeCount = tyres.reduce((sum, p) => sum + p.sizes.length, 0);

  const slides = heroSlides.map((slide) => ({
    ...slide,
    titleLines: slide.titleLines.map((line) => line.replace("{count}", countWord)),
  }));

  const finder = ranges.map((range) => ({
    slug: range.slug,
    name: range.name,
    models: getProductsInRange(range.slug).map((p) => ({ slug: p.slug, name: p.name, href: productHref(p) })),
  }));

  const infoItems: InfoItem[] = [
    ...ranges.map((range) => {
      const n = getProductsInRange(range.slug).length;
      return {
        icon: RANGE_ICONS[range.slug] ?? "tyre",
        title: range.name,
        detail: `${n} BANFF ${n === 1 ? "model" : "models"}`,
        link: { label: "View range", href: rangeHref(range) },
      };
    }),
    { icon: "wheel", title: "BANFF Wheels", detail: "Coming soon", link: { label: "Learn more", href: "/wheels" } },
  ];

  return (
    <>
      <HomeHero
        eyebrow={heroEyebrow}
        slides={slides}
        primaryCta={{ label: "Explore tyres", href: "/tyres" }}
        secondaryCta={{ label: "Product enquiry", href: "/contact" }}
        finder={finder}
        chips={tyres.map((p) => ({ label: shortName(p.name), href: productHref(p) }))}
      />
      <HeroInfoBar items={infoItems} />

      {/* C. Introduction: wide image banner with a slim stats row */}
      <Section tone="white" aria-labelledby="intro-heading">
        <div className="relative isolate overflow-hidden rounded-2xl bg-navy-950">
          {/* Image: fills the right of the banner on desktop, sits on top on mobile */}
          <div className="relative aspect-[16/9] w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[68%]">
            <Image
              src={intro.image.src}
              alt={intro.image.alt}
              fill
              sizes="(min-width: 1280px) 880px, (min-width: 768px) 68vw, 100vw"
              className="object-cover saturate-[.7]"
              style={{ objectPosition: intro.image.position }}
            />
            {/* Fade into the navy text panel (bottom on mobile, left on desktop) */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent md:bg-gradient-to-r md:from-navy-950 md:from-10% md:via-navy-950/55 md:to-navy-950/10"
            />
            {/* Solid strip over the image's left edge so no seam shows against the panel */}
            <div aria-hidden className="absolute inset-y-0 -left-px hidden w-8 bg-navy-950 md:block" />
          </div>

          <div className="relative flex max-w-xl flex-col gap-5 px-6 pb-8 pt-2 md:min-h-[420px] md:justify-center md:px-12 md:py-14 lg:px-14">
            <SectionHeading id="intro-heading" surface="dark" eyebrow={intro.eyebrow} heading={intro.heading} />
            <p className="text-base leading-relaxed text-white/75 md:text-lg">{intro.paragraphs[0]}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 overflow-hidden rounded-2xl border border-grey-200 md:grid-cols-4">
          {[
            { value: tyres.length, label: "Tyre models" },
            { value: ranges.length, label: "Product ranges" },
            { value: sizeCount, label: "Sizes available" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-1 px-6 py-5 ${i % 2 === 1 ? "border-l border-grey-200" : ""} ${
                i === 2 ? "border-t border-grey-200 md:border-l md:border-t-0" : ""
              }`}
            >
              <dt className="order-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-grey-400">{stat.label}</dt>
              <dd className="order-1 font-display text-3xl font-extrabold text-ink">{stat.value}</dd>
            </div>
          ))}
          <div className="flex items-center border-l border-t border-grey-200 px-6 py-5 md:border-t-0">
            <Button href="/about" variant="link">
              More about BANFF
            </Button>
          </div>
        </dl>
      </Section>

      {/* D. Explore ranges */}
      <Section tone="grey" id="ranges" aria-labelledby="ranges-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="ranges-heading"
            eyebrow="Explore BANFF tyres"
            heading="Tyre ranges"
            description="Browse the BANFF line-up by range to find models suited to your vehicle."
          />
          <Button href="/tyres" variant="link" className="shrink-0">
            View all tyres
          </Button>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-3 md:gap-6">
          {ranges.map((range) => (
            <RangeCard key={range.slug} range={range} modelCount={getProductsInRange(range.slug).length} />
          ))}
        </div>
      </Section>

      {/* E. Featured models */}
      <Section tone="white" aria-labelledby="featured-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="featured-heading"
            eyebrow="Featured models"
            heading="Selected BANFF tyres"
            description="A closer look at models from across the BANFF range."
          />
          <Button href="/tyres" variant="link" className="shrink-0">
            Browse every model
          </Button>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} rangeName={getRangeBySlug(product.range)?.name} />
          ))}
        </div>
      </Section>

      {/* F. Why BANFF */}
      <Section tone="white" aria-labelledby="why-heading">
        <SectionHeading
          id="why-heading"
          eyebrow={whyBanff.eyebrow}
          heading={whyBanff.heading}
          description={whyBanff.description}
        />
        <StepCards steps={whyBanff.points} />
      </Section>
    </>
  );
}
