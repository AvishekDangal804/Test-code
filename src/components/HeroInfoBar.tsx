import Link from "next/link";
import { ReactNode } from "react";
import Container from "./Container";

export type InfoItem = {
  icon: "tyre" | "terrain" | "car" | "truck" | "wheel";
  title: string;
  detail: string;
  link: { label: string; href: string };
};

const icons: Record<InfoItem["icon"], ReactNode> = {
  tyre: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3.5v3M12 17.5v3M3.5 12h3M17.5 12h3" />
    </>
  ),
  terrain: <path d="M3 18l5-7 3.5 4.5L14 12l7 6H3z" />,
  car: (
    <>
      <path d="M4 15.5V12l2-4.5h12l2 4.5v3.5H4z" />
      <circle cx="7.5" cy="16.5" r="1.8" />
      <circle cx="16.5" cy="16.5" r="1.8" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6.5h11v9H3zM14 10h4l3 3v2.5h-7" />
      <circle cx="7" cy="17" r="1.8" />
      <circle cx="17" cy="17" r="1.8" />
    </>
  ),
  wheel: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 10V4M13.9 11.4l5.6-2M13.2 13.7l3.5 4.8M10.8 13.7l-3.5 4.8M10.1 11.4l-5.6-2" />
    </>
  ),
};

/** White info card that overlaps the bottom edge of the homepage hero. */
export default function HeroInfoBar({ items }: { items: InfoItem[] }) {
  return (
    <div className="relative z-10 -mt-px bg-white lg:-mt-14 lg:bg-transparent">
      <Container className="px-0 sm:px-6 md:px-10">
        <ul className="grid grid-cols-2 border-b border-grey-200 bg-white lg:grid-cols-4 lg:rounded-2xl lg:border lg:shadow-[0_24px_60px_-24px_rgba(8,22,39,0.35)]">
          {items.map((item, i) => (
            <li
              key={item.title}
              className={`flex gap-4 p-5 md:p-6 ${i % 2 === 1 ? "border-l border-grey-200" : ""} ${
                i >= 2 ? "border-t border-grey-200 lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-green/10 text-accent-green sm:flex">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  {icons[item.icon]}
                </svg>
              </span>
              <div className="flex min-w-0 flex-col">
                <span className="font-display text-base font-bold uppercase tracking-wide text-ink md:text-lg">
                  {item.title}
                </span>
                <span className="text-sm text-grey-600">{item.detail}</span>
                <Link
                  href={item.link.href}
                  className="mt-1 text-xs font-semibold text-accent-blue transition-colors hover:text-accent-blue-dark"
                >
                  {item.link.label} →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
