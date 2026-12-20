import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { productHref } from "@/lib/products";
import { ArrowIcon } from "./Button";
import TyrePlaceholder from "./TyrePlaceholder";

type ProductCardProps = {
  product: Product;
  rangeName?: string;
  headingLevel?: "h2" | "h3";
};

export default function ProductCard({ product, rangeName, headingLevel: Heading = "h3" }: ProductCardProps) {
  const image = product.images.main;

  return (
    <Link
      href={productHref(product)}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-grey-200 bg-white transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 hover:border-grey-200 hover:shadow-[0_24px_50px_-20px_rgba(14,34,56,0.25)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-grey-100">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
            className={`transition-transform duration-500 group-hover:scale-105 ${
              image.fit === "contain" ? "object-contain p-8" : "object-cover"
            }`}
          />
        ) : (
          <TyrePlaceholder />
        )}
        {rangeName && (
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink shadow-sm backdrop-blur">
            {rangeName}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-7">
        <div className="flex flex-col gap-2">
          <Heading className="font-heading text-xl font-bold tracking-tight text-ink">{product.name}</Heading>
          <p className="text-sm leading-relaxed text-grey-600">{product.summary}</p>
        </div>
        <dl className="mt-auto border-t border-grey-200 pt-4 text-sm">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-grey-400">Application</dt>
          <dd className="mt-1 text-ink">{product.application}</dd>
        </dl>
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">
          View details
          <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}
