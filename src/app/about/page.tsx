import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import SectionHeading from "@/components/SectionHeading";
import FeatureBlock from "@/components/FeatureBlock";
import Button from "@/components/Button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About BANFF",
  description:
    "About BANFF Tyres: passenger, 4x4 & SUV and commercial tyres developed for Australian roads, with BANFF Wheels coming soon.",
  path: "/about",
});

// SAMPLE CONTENT: company story, facts and values below are placeholder copy.
// Replace with BANFF's verified details before launch (docs/CONTENT-REQUIRED.md).
const facts = [
  {
    title: "Australian owned",
    description:
      "BANFF was founded in 2019 by a team with more than 20 years' experience in Australian tyre wholesale and distribution.",
  },
  {
    title: "Design & manufacturing",
    description:
      "BANFF tyres are developed to BANFF specifications and produced by partner manufacturers on modern, high-volume production lines.",
  },
  {
    title: "Quality checked",
    description:
      "Every production batch is inspected against BANFF's quality standards before it is released to market.",
  },
];

const values = [
  { title: "Dependability", description: "Tyres that perform the same on the last kilometre as the first." },
  { title: "Honest value", description: "Quality construction at a price that makes sense for drivers and fleets." },
  { title: "Real support", description: "Straight answers and fitment advice from people who know tyres." },
  { title: "Always improving", description: "Feedback from workshops and drivers shapes every new model." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About BANFF"
        title="A tyre brand of its own."
        description="BANFF Tyres develops passenger, 4x4 & SUV and commercial tyres for Australian roads, and backs them with real, local support."
        image={{
          src: "/images/brand/warehouse.jpg",
          alt: "Warehouse aisle stocked with tyres beneath an illuminated BANFF Tyres & Wheels sign",
          position: "50% 40%",
        }}
      />

      <Section tone="white" aria-labelledby="brand-heading">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <SectionHeading id="brand-heading" eyebrow="Our story" heading="Named for country that tests everything." />
            <p className="text-base leading-relaxed text-grey-600 md:text-lg">
              The BANFF name comes from rugged alpine country, the kind of terrain that demands grip, durability and
              confidence in every condition. That is the standard every BANFF tyre is built to.
            </p>
            <p className="text-base leading-relaxed text-grey-600 md:text-lg">
              Today the BANFF line-up covers passenger touring, 4x4 & SUV and commercial tyres, supplied to workshops,
              fleets and retailers across Australia. BANFF Wheels is in development and will join the range soon.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/tyres">Explore BANFF tyres</Button>
              <Button href="/wheels" variant="secondary">
                BANFF Wheels
              </Button>
            </div>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden rounded-xl lg:col-span-6">
            <Image
              src="/images/about/workshop.jpg"
              alt="Stack of four BANFF tyres in a clean workshop with an SUV on a lift behind"
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </figure>
        </div>
      </Section>

      <Section tone="grey" aria-labelledby="facts-heading">
        <SectionHeading
          id="facts-heading"
          eyebrow="BANFF at a glance"
          heading="Experience behind every tyre."
          description="A focused Australian team, a complete range and a quality process that checks every batch."
        />
        <div className="mt-6 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {facts.map((fact, i) => (
            <FeatureBlock key={fact.title} index={i} title={fact.title} description={fact.description} />
          ))}
        </div>
      </Section>

      <Section tone="white" aria-labelledby="values-heading">
        <SectionHeading
          id="values-heading"
          eyebrow="What we stand for"
          heading="The BANFF values."
        />
        <div className="mt-6 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <FeatureBlock key={value.title} index={i} title={value.title} description={value.description} />
          ))}
        </div>
      </Section>

      <Section tone="grey" aria-labelledby="identity-heading">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 flex items-center justify-center rounded-xl bg-navy-950 p-10 md:p-16 lg:order-1 lg:col-span-6">
            <Image
              src="/logo.png"
              alt="The BANFF Tyres & Wheels logo"
              width={1397}
              height={318}
              sizes="(min-width: 1024px) 480px, 80vw"
              className="h-auto w-full max-w-md"
            />
          </div>
          <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-6">
            <SectionHeading id="identity-heading" eyebrow="Identity" heading="One mark, from logo to sidewall." />
            <p className="text-base leading-relaxed text-grey-600 md:text-lg">
              The BANFF mark pairs a tyre tread with the BANFF &ldquo;B&rdquo;, finished in the brand&apos;s navy, green
              and bright blue. The same identity appears on BANFF vehicles and on the sidewall of BANFF tyres.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
