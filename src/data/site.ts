/**
 * Site-wide configuration.
 *
 * SAMPLE CONTENT: the contact details below are placeholders so the layout
 * is complete. The phone number uses an ACMA range reserved for fictional
 * use, so it can never reach a real person. Replace with BANFF's real details
 * before launch. Setting a value to `null` hides it everywhere.
 */

export type NavLink = { href: string; label: string };

export const site = {
  name: "BANFF Tyres",
  shortName: "BANFF",
  url: "https://banfftyres.com.au",
  /** Short, factual description used for default meta tags and the footer. */
  description:
    "BANFF Tyres: passenger, 4x4 & SUV and commercial tyres developed for Australian roads. Explore every model, its sizes and specifications.",
  footerBlurb:
    "BANFF Tyres develops passenger, 4x4 & SUV and commercial tyres for Australian roads, with BANFF Wheels coming soon.",
  ogImage: {
    src: "/images/social/og-banff.jpg",
    width: 1200,
    height: 630,
    alt: "BANFF Tyres & Wheels logo beside a line-up of BANFF tyres",
  },
  contact: {
    email: "sales@banfftyres.com.au" as string | null,
    phone: "(03) 5550 4120" as string | null,
    address: "Melbourne, Victoria\nAustralia" as string | null,
    hours: "Monday – Friday, 8:00am – 5:00pm AEST" as string | null,
  },
  social: [] as { label: string; href: string }[],
} as const;

export const mainNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/tyres", label: "Tyres" },
  { href: "/about", label: "About BANFF" },
  { href: "/contact", label: "Contact" },
];
