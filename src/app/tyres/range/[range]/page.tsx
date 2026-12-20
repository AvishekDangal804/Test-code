import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Breadcrumbs from "@/components/Breadcrumbs";
import Section from "@/components/Section";
import ProductCard from "@/components/ProductCard";
import RangeCard from "@/components/RangeCard";
import SectionHeading from "@/components/SectionHeading";
import { getProductsInRange, getRangeBySlug, getRanges, rangeHref } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ range: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getRanges("tyre").map((r) => ({ range: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { range: slug } = await params;
  const range = getRangeBySlug(slug);
  if (!range) return {};
  return pageMetadata({
    title: `${range.name} Tyres`,
    description: `Explore BANFF ${range.name} tyres: models, intended applications and specifications.`,
    path: rangeHref(range),
    image: range.image,
  });
}

export default async function RangePage({ params }: Props) {
  const { range: slug } = await params;
  const range = getRangeBySlug(slug);
  if (!range) notFound();

  const models = getProductsInRange(range.slug);
  const otherRanges = getRanges("tyre").filter((r) => r.slug !== range.slug);

  return (
    <>
      <PageHero
        top={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tyres", href: "/tyres" },
              { label: range.name, href: rangeHref(range) },
            ]}
          />
        }
        eyebrow="Tyre range"
        title={range.name}
        description={<span className={range.confirmed ? "" : "pending"}>{range.intro}</span>}
        image={{ src: range.image.src, alt: range.image.alt, position: "60% 55%" }}
      >
        <dl className="mt-2 flex flex-wrap gap-x-10 gap-y-3 text-sm">
          <div>
            <dt className="text-white/50">Models</dt>
            <dd className="font-heading text-lg font-semibold text-white">{models.length}</dd>
          </div>
          <div>
            <dt className="text-white/50">Vehicle types</dt>
            <dd className="font-heading text-lg font-semibold text-white">{range.vehicleTypes.join(" · ")}</dd>
          </div>
        </dl>
      </PageHero>

      <Section tone="white" aria-labelledby="models-heading">
        <SectionHeading id="models-heading" eyebrow={range.name} heading="Models in this range" />
        {models.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {models.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-grey-600">Models in this range will be published soon.</p>
        )}
      </Section>

      {otherRanges.length > 0 && (
        <Section tone="grey" aria-labelledby="other-ranges-heading">
          <SectionHeading id="other-ranges-heading" eyebrow="Keep exploring" heading="Other BANFF tyre ranges" />
          <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {otherRanges.map((r) => (
              <RangeCard key={r.slug} range={r} modelCount={getProductsInRange(r.slug).length} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
