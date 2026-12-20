import Image from "next/image";
import Link from "next/link";
import type { ProductRange } from "@/data/ranges";
import { rangeHref } from "@/lib/products";
import { ArrowIcon } from "./Button";

export default function RangeCard({
  range,
  modelCount,
  headingLevel: Heading = "h3",
}: {
  range: ProductRange;
  modelCount: number;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <Link
      href={rangeHref(range)}
      className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl bg-navy-900 p-6 text-white sm:aspect-[4/3] md:aspect-[3/4] md:p-8 lg:aspect-[4/5]"
    >
      <Image
        src={range.image.src}
        alt={range.image.alt}
        fill
        sizes="(min-width: 768px) 33vw, 100vw"
        className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/0" />
      <div className="flex flex-col gap-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent-green">
          {modelCount} {modelCount === 1 ? "model" : "models"}
        </span>
        <Heading className="font-heading text-2xl font-bold tracking-tight md:text-[1.7rem]">{range.name}</Heading>
        <p className="text-sm leading-relaxed text-white/70">{range.summary}</p>
        <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white">
          Explore range
          <ArrowIcon />
        </span>
      </div>
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-swoosh transition-transform duration-500 group-hover:scale-x-100"
      />
    </Link>
  );
}
