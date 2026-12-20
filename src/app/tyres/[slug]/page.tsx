import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Button from "@/components/Button";
import Container from "@/components/Container";
import FeatureBlock from "@/components/FeatureBlock";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import Section from "@/components/Section";
import SectionHeading, { Eyebrow } from "@/components/SectionHeading";
import SpecTable, { PendingData, SpecList } from "@/components/SpecTable";
import type { ProductSize } from "@/data/products";
import { site } from "@/data/site";
import {
  getProductBySlug,
  getRangeBySlug,
  getRelatedProducts,
  getTyres,
  productHref,
  rangeHref,
} from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getTyres().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const range = getRangeBySlug(product.range);
  return pageMetadata({
    title: product.name,
    description: `${product.name}${range ? ` — BANFF ${range.name} tyre` : ""}. ${product.summary}`,
    path: productHref(product),
    image: product.images.main,
  });
}

const sizeColumns: { key: keyof ProductSize & string; label: string; numeric?: boolean }[] = [
  { key: "size", label: "Size" },
  { key: "loadIndex", label: "Load index", numeric: true },
  { key: "speedRating", label: "Speed rating", numeric: true },
  { key: "construction", label: "Construction" },
  { key: "notes", label: "Notes" },
];

export default async function TyreDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const range = getRangeBySlug(product.range);
  const related = getRelatedProducts(product, 3);
  const gallery = [product.images.main, ...(product.images.gallery ?? [])].filter(
    (img): img is NonNullable<typeof img> => Boolean(img),
  );
  const enquiryHref = `/contact?product=${encodeURIComponent(product.slug)}`;
  const pending = product.placeholder ? "pending" : "";

  const productJsonLd = product.placeholder
    ? null
    : {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        brand: { "@type": "Brand", name: "BANFF" },
        category: range ? `${range.name} tyres` : "Tyres",
        description: product.summary,
        url: `${site.url}${productHref(product)}`,
        ...(product.images.main ? { image: `${site.url}${product.images.main.src}` } : {}),
      };

  return (
    <>
      {/* Title band */}
      <section className="bg-navy-950 pb-10 pt-[calc(var(--spacing-header)+2rem)] md:pb-12 md:pt-[calc(var(--spacing-header)+2.5rem)]">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tyres", href: "/tyres" },
              ...(range ? [{ label: range.name, href: rangeHref(range) }] : []),
              { label: product.name, href: productHref(product) },
            ]}
          />
          <div className="mt-8 flex max-w-3xl flex-col gap-4">
            {range && <Eyebrow surface="dark">{range.name}</Eyebrow>}
            <h1 className="font-heading text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl">
              {product.name}
            </h1>
            <p className={`max-w-2xl text-base leading-relaxed text-white/70 md:text-lg ${pending}`}>{product.summary}</p>
          </div>
        </Container>
      </section>

      {/* Gallery + overview */}
      <Section tone="white" aria-labelledby="overview-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)]">
              <ProductGallery images={gallery} />
            </div>
          </div>
          <div className="flex flex-col gap-10 lg:col-span-6">
            <div className="flex flex-col gap-5">
              <h2 id="overview-heading" className="font-heading text-2xl font-bold tracking-tight text-ink md:text-3xl">
                Overview
              </h2>
              {product.overview.map((p) => (
                <p key={p} className={`text-base leading-relaxed text-grey-600 md:text-lg ${pending}`}>
                  {p}
                </p>
              ))}
            </div>

            <dl className="grid gap-px overflow-hidden rounded-xl border border-grey-200 bg-grey-200 sm:grid-cols-2">
              {[
                { label: "Tyre category", value: range?.name ?? "—" },
                { label: "Intended vehicles", value: product.vehicleTypes.join(", ") || "—" },
                { label: "Application", value: product.application, wide: true },
              ].map((item) => (
                <div key={item.label} className={`bg-white p-5 ${item.wide ? "sm:col-span-2" : ""}`}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-grey-400">{item.label}</dt>
                  <dd className="mt-1.5 font-semibold text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-3">
              <Button href={enquiryHref}>Enquire about this tyre</Button>
              <Button href="#sizes" variant="secondary">
                Sizes &amp; specifications
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Key features */}
      <Section tone="grey" aria-labelledby="features-heading">
        <SectionHeading id="features-heading" eyebrow="Key features" heading={`Why choose the ${product.name}`} />
        {product.features.length > 0 ? (
          <div className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature, i) => (
              <FeatureBlock key={feature.title} index={i} title={feature.title} description={feature.description} />
            ))}
          </div>
        ) : (
          <div className="mt-10">
            <PendingData>Key features pending verified product information.</PendingData>
          </div>
        )}
      </Section>

      {/* Sizes + specs (with the tread close-up alongside when one exists) */}
      <Section tone="white" id="sizes" aria-labelledby="sizes-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {product.images.tread && (
            <div className="flex flex-col gap-5 lg:col-span-4 lg:row-span-2">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-ink">Tread pattern</h2>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-grey-200 bg-grey-100 sm:aspect-[16/9] lg:aspect-[3/4]">
                <Image
                  src={product.images.tread.src}
                  alt={product.images.tread.alt}
                  fill
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div
            className={`flex flex-col gap-5 ${product.images.tread ? "lg:col-span-8" : "lg:col-span-7"}`}
          >
            <h2 id="sizes-heading" className="font-heading text-2xl font-bold tracking-tight text-ink">
              Available sizes
            </h2>
            {product.sizes.length > 0 ? (
              <SpecTable caption={`${product.name} available sizes`} columns={sizeColumns} rows={product.sizes} />
            ) : (
              <PendingData>Contact us for the current size list.</PendingData>
            )}
            <p className="text-sm text-grey-600">
              Need a size that isn&apos;t listed?{" "}
              <a href={enquiryHref} className="font-semibold text-accent-blue hover:text-accent-blue-dark">
                Send us an enquiry
              </a>
              .
            </p>
          </div>

          <div
            className={`flex flex-col gap-5 ${product.images.tread ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-5"}`}
          >
            <h2 className="font-heading text-2xl font-bold tracking-tight text-ink">Technical specifications</h2>
            {product.specs.length > 0 ? (
              <SpecList rows={product.specs} />
            ) : (
              <PendingData>Contact us for full technical specifications.</PendingData>
            )}
          </div>
        </div>
      </Section>

      {/* Related */}
      {related.length > 0 && (
        <Section tone="grey" aria-labelledby="related-heading">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading id="related-heading" eyebrow="Keep exploring" heading="More BANFF tyres" />
            <Button href="/tyres" variant="link" className="shrink-0">
              View all tyres
            </Button>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} rangeName={getRangeBySlug(p.range)?.name} />
            ))}
          </div>
        </Section>
      )}

      {productJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      )}
    </>
  );
}
