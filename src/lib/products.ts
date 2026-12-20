import { products, type Product, type ProductKind } from "@/data/products";
import { ranges, type ProductRange } from "@/data/ranges";

export function getAllProducts(kind?: ProductKind): Product[] {
  return kind ? products.filter((p) => p.kind === kind) : products;
}

export function getTyres(): Product[] {
  return getAllProducts("tyre");
}

export function getFeaturedTyres(limit = 3): Product[] {
  const tyres = getTyres();
  const featured = tyres.filter((p) => p.featured);
  return (featured.length ? featured : tyres).slice(0, limit);
}

export function getProductBySlug(slug: string, kind: ProductKind = "tyre"): Product | undefined {
  return products.find((p) => p.slug === slug && p.kind === kind);
}

export function getRanges(kind: ProductKind = "tyre"): ProductRange[] {
  return ranges.filter((r) => r.kind === kind);
}

export function getRangeBySlug(slug: string, kind: ProductKind = "tyre"): ProductRange | undefined {
  return ranges.find((r) => r.slug === slug && r.kind === kind);
}

export function getProductsInRange(rangeSlug: string): Product[] {
  return products.filter((p) => p.range === rangeSlug);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const sameRange = products.filter(
    (p) => p.kind === product.kind && p.slug !== product.slug && p.range === product.range,
  );
  const others = products.filter(
    (p) => p.kind === product.kind && p.slug !== product.slug && p.range !== product.range,
  );
  return [...sameRange, ...others].slice(0, limit);
}

/** URL helpers keep routes in one place so wheels can reuse them later. */
export function productHref(product: Pick<Product, "slug" | "kind">): string {
  return product.kind === "wheel" ? `/wheels/${product.slug}` : `/tyres/${product.slug}`;
}

export function rangeHref(range: Pick<ProductRange, "slug" | "kind">): string {
  return range.kind === "wheel" ? `/wheels/range/${range.slug}` : `/tyres/range/${range.slug}`;
}
