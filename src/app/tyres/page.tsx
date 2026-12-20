import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import Button from "@/components/Button";
import { getProductsInRange, getRanges, getTyres, rangeHref } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tyres",
  description: "Explore the BANFF tyre range by category and model, with intended applications and specifications.",
  path: "/tyres",
});

export default function TyresPage() {
  const ranges = getRanges("tyre");
  const tyres = getTyres();

  return (
    <>
      <PageHero
        eyebrow="BANFF Tyres"
        title="The BANFF tyre range"
        description="Browse BANFF tyres by range, then open any model for its overview, available sizes and technical specifications."
        image={{ src: "/images/hero/tyre-navy.jpg", alt: "Passenger tyre on a dark alloy wheel against a navy background", position: "85% 50%", full: true }}
      >
        <nav aria-label="Tyre ranges" className="mt-4 flex flex-wrap gap-2">
          {ranges.map((range) => (
            <a
              key={range.slug}
              href={`#${range.slug}`}
              className="rounded-full border border-white/25 px-4 py-2 text-sm font-medium text-white/85 transition-colors hover:border-white hover:text-white"
            >
              {range.name}
            </a>
          ))}
        </nav>
      </PageHero>

      <div id="ranges" className="scroll-mt-header" />
      {ranges.map((range, i) => {
        const models = getProductsInRange(range.slug);
        return (
          <Section
            key={range.slug}
            id={range.slug}
            tone={i % 2 === 0 ? "white" : "grey"}
            aria-labelledby={`${range.slug}-heading`}
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                id={`${range.slug}-heading`}
                eyebrow={`${models.length} ${models.length === 1 ? "model" : "models"}`}
                heading={range.name}
                description={<span className={range.confirmed ? "" : "pending"}>{range.summary}</span>}
              />
              <Button href={rangeHref(range)} variant="link" className="shrink-0">
                Range overview
              </Button>
            </div>
            {models.length > 0 ? (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {models.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            ) : (
              <p className="mt-10 text-grey-600">Models in this range will be published soon.</p>
            )}
          </Section>
        );
      })}

      {tyres.length === 0 && (
        <Section>
          <p className="text-grey-600">BANFF tyre models will be published here soon.</p>
        </Section>
      )}
    </>
  );
}
