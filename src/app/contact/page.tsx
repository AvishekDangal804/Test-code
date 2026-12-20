import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";
import { getTyres } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contact BANFF Tyres with a product or general enquiry.",
  path: "/contact",
});

export default function ContactPage() {
  const products = getTyres().map((p) => ({ slug: p.slug, name: p.name }));
  const { email, phone, address, hours } = site.contact;
  const details = [
    { label: "Email", value: email, href: email ? `mailto:${email}` : undefined },
    { label: "Phone", value: phone, href: phone ? `tel:${phone.replace(/\s+/g, "")}` : undefined },
    { label: "Address", value: address },
    { label: "Hours", value: hours },
  ].filter((d) => d.value);

  return (
    <>
      <PageHero
        compact
        eyebrow="Contact"
        title="Get in touch"
        description="Have a question about a BANFF tyre or the brand? Send us an enquiry using the form below."
      />

      <Section tone="white" aria-labelledby="enquiry-heading">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <aside className="flex flex-col gap-8 lg:col-span-4">
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-xl font-bold text-ink">Contact details</h2>
              {details.length > 0 ? (
                <dl className="flex flex-col gap-4 text-sm">
                  {details.map((d) => (
                    <div key={d.label}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-grey-400">{d.label}</dt>
                      <dd className="mt-1 whitespace-pre-line text-ink">
                        {d.href ? (
                          <a href={d.href} className="hover:text-accent-blue">
                            {d.value}
                          </a>
                        ) : (
                          d.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="text-sm leading-relaxed text-grey-600">
                  Use the enquiry form and the BANFF team will get back to you.
                </p>
              )}
            </div>
            <div className="rounded-xl bg-grey-50 p-6">
              <h2 className="font-heading text-base font-bold text-ink">Product enquiries</h2>
              <p className="mt-2 text-sm leading-relaxed text-grey-600">
                Include your vehicle make and model and your current tyre size so we can help with the right BANFF
                tyre.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <h2 id="enquiry-heading" className="font-heading text-2xl font-bold tracking-tight text-ink md:text-3xl">
              Send an enquiry
            </h2>
            <p className="mt-2 text-sm text-grey-600">Fields marked optional can be left blank.</p>
            <div className="mt-8 rounded-xl border border-grey-200 p-6 md:p-10">
              <Suspense fallback={<div className="h-[520px]" aria-hidden />}>
                <ContactForm products={products} />
              </Suspense>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
