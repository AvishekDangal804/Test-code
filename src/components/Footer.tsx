import Image from "next/image";
import Link from "next/link";
import { mainNav, site } from "@/data/site";
import { getRanges, rangeHref } from "@/lib/products";
import Container from "./Container";

export default function Footer() {
  const year = new Date().getFullYear();
  const ranges = getRanges("tyre");
  const { email, phone, address } = site.contact;
  const hasContact = Boolean(email || phone || address);

  const columns = [
    { title: "Explore", links: mainNav },
    {
      title: "Products",
      links: [
        { href: "/tyres", label: "All tyres" },
        ...ranges.map((r) => ({ href: rangeHref(r), label: r.name })),
        { href: "/wheels", label: "BANFF Wheels (coming soon)" },
      ],
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="h-1 w-full bg-brand-swoosh" />

      {/* Tyre artwork blended into the footer: "lighten" drops the photo's dark
          backdrop into the footer navy, and the masks feather every edge so only
          the lit tyre remains — no visible frame. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full opacity-35 mix-blend-lighten md:w-[70%] md:opacity-60 lg:w-[52%] lg:opacity-80 [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_45%),linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] [-webkit-mask-composite:source-in]"
      >
        <Image
          src="/images/hero/tyre-navy.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 52vw, (min-width: 768px) 70vw, 100vw"
          className="object-cover object-[82%_50%]"
        />
      </div>
      {/* Soft navy wash keeps the footer links readable over the tyre */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_50%,rgba(8,22,39,0.85),transparent_60%)]"
      />

      <Container className="pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-12 md:gap-8">
          <div className="flex flex-col gap-5 md:col-span-5 lg:col-span-4">
            <Link href="/" aria-label="BANFF Tyres & Wheels — home" className="w-fit">
              <Image src="/logo.png" alt="BANFF Tyres & Wheels" width={1397} height={318} sizes="220px" className="h-11 w-auto" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/60">{site.footerBlurb}</p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="md:col-span-3 lg:col-span-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">{column.title}</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/75 transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="md:col-span-12 lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Contact</h2>
            {hasContact ? (
              <ul className="mt-5 flex flex-col gap-3 text-sm text-white/75">
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="hover:text-white">
                      {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-white">
                      {phone}
                    </a>
                  </li>
                )}
                {address && <li className="whitespace-pre-line">{address}</li>}
              </ul>
            ) : (
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
                Questions about a BANFF tyre? Send us a product enquiry.
              </p>
            )}
            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-11 items-center rounded-md border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Send an enquiry
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <span>© {year} BANFF Tyres. All rights reserved.</span>
          {site.social.length > 0 && (
            <ul className="flex gap-5">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </footer>
  );
}
