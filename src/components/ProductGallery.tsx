"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/data/products";
import TyrePlaceholder from "./TyrePlaceholder";

export default function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-grey-200 bg-grey-100">
        {current ? (
          <Image
            src={current.src}
            alt={current.alt}
            fill
            preload
            sizes="(min-width: 1024px) 560px, 100vw"
            className={current.fit === "contain" ? "object-contain p-8 md:p-12" : "object-cover"}
          />
        ) : (
          <TyrePlaceholder label="Photo coming soon" />
        )}
      </div>
      {images.length > 1 && (
        <ul className="grid grid-cols-4 gap-3" aria-label="Product images">
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}: ${img.alt}`}
                aria-pressed={i === active}
                className={`relative block aspect-square w-full overflow-hidden rounded-lg border bg-grey-100 transition-colors ${
                  i === active ? "border-accent-blue" : "border-grey-200 hover:border-grey-400"
                }`}
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="120px"
                  className={img.fit === "contain" ? "object-contain p-2" : "object-cover"}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
